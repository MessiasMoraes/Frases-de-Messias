// Voz que lê as respostas do robô de conversa (botão "🔊 Ouvir").
//
// Ordem de tentativa, do melhor para a reserva:
// 1. Voz clonada do Messias, quando o servidor dela existir: basta
//    cadastrar VOZ_MESSIAS_URL (e, se o servidor pedir, VOZ_MESSIAS_TOKEN)
//    nas variáveis de ambiente da Vercel. O servidor esperado é o pacote
//    já preparado (Coqui XTTS): POST {texto} -> MP3, cabeçalho opcional
//    X-Voz-Token. Nenhuma conta foi criada para isso ainda: foi adiado
//    pelo Messias, então hoje esta etapa simplesmente é pulada.
// 2. Voz masculina do Gemini (Charon) com a mesma GEMINI_API_KEY do
//    robô de conversa. Não é a voz do Messias. A cota gratuita desta
//    voz é pequena (poucas leituras por dia); quando acaba, cai para
//    a reserva sem gerar cobrança (projeto sem faturamento vinculado).
// 3. Sem voz daqui: responde 503 {semVoz:true} e a janela de conversa
//    usa a reserva no aparelho do visitante (api/voz.js, a voz atual
//    do criador de vídeo, e depois a voz do próprio navegador).
//
// A chave nunca vai para o site público: tudo passa por este proxy.

const MODELO_VOZ = "gemini-3.8-flash-lite-tts";
const VOZ_GEMINI = "Charon"; // masculina, grave e calma
const MAX_TEXTO = 600;
const ORIGENS_PERMITIDAS = [
  "https://frasesdemessias.com.br",
  "https://www.frasesdemessias.com.br"
];

function cors(req, res) {
  const origem = req.headers.origin || "";
  if (ORIGENS_PERMITIDAS.includes(origem)) {
    res.setHeader("Access-Control-Allow-Origin", origem);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  return ORIGENS_PERMITIDAS.includes(origem);
}

function limparParaFalar(valor) {
  return String(valor || "")
    .replace(/frasesdemessias\.com\.br/gi, "frases de messias ponto com ponto br")
    .replace(/https?:\/\/\S+/gi, "")
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, " ")
    .replace(/[#*_`>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_TEXTO);
}

function enviarAudio(res, buffer, tipo, fonte) {
  res.setHeader("Content-Type", tipo);
  res.setHeader("Content-Length", String(buffer.length));
  res.setHeader("X-Voz-Fonte", fonte);
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).send(buffer);
}

// O Gemini devolve PCM cru (16 bits, 24 kHz, mono); o navegador toca
// melhor com um cabeçalho WAV na frente.
function pcmParaWav(pcm) {
  const cabecalho = Buffer.alloc(44);
  cabecalho.write("RIFF", 0);
  cabecalho.writeUInt32LE(36 + pcm.length, 4);
  cabecalho.write("WAVE", 8);
  cabecalho.write("fmt ", 12);
  cabecalho.writeUInt32LE(16, 16);
  cabecalho.writeUInt16LE(1, 20); // PCM
  cabecalho.writeUInt16LE(1, 22); // mono
  cabecalho.writeUInt32LE(24000, 24);
  cabecalho.writeUInt32LE(48000, 28);
  cabecalho.writeUInt16LE(2, 32);
  cabecalho.writeUInt16LE(16, 34);
  cabecalho.write("data", 36);
  cabecalho.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([cabecalho, pcm]);
}

async function vozClonada(texto) {
  const endereco = process.env.VOZ_MESSIAS_URL;
  if (!endereco) return null;
  const cabecalhos = { "Content-Type": "application/json" };
  if (process.env.VOZ_MESSIAS_TOKEN) {
    cabecalhos["X-Voz-Token"] = process.env.VOZ_MESSIAS_TOKEN;
  }
  const resposta = await fetch(endereco, {
    method: "POST",
    headers: cabecalhos,
    body: JSON.stringify({ texto: texto.slice(0, 300) })
  });
  if (!resposta.ok) return null;
  const tipo = resposta.headers.get("content-type") || "";
  if (!tipo.toLowerCase().startsWith("audio/")) return null;
  const buffer = Buffer.from(await resposta.arrayBuffer());
  return buffer.length ? { buffer, tipo } : null;
}

async function vozGemini(texto) {
  const chave = process.env.GEMINI_API_KEY;
  if (!chave) return null;
  // Neste modelo, o campo "text" é a transcrição literal: tudo que vai
  // nele é falado em voz alta. Por isso ele leva SOMENTE o texto da
  // resposta, e a orientação de tom vai em speechMetadata.style, que
  // dirige a leitura sem ser falado. (Antes a instrução ia junto no
  // texto e a voz lia "Leia o texto a seguir..." antes da frase.)
  function pedido(comEstilo) {
    const parte = { text: texto };
    if (comEstilo) {
      parte.speechMetadata = { style: "calm, warm and welcoming, in Brazilian Portuguese" };
    }
    return fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/" + MODELO_VOZ + ":generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": chave },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [parte] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: { prebuiltVoiceConfig: { voiceName: VOZ_GEMINI } },
              languageCode: "pt-BR"
            }
          }
        })
      }
    );
  }
  let resposta = await pedido(true);
  if (resposta.status === 400) {
    // Se o campo de estilo for recusado, tenta só com o texto puro.
    resposta = await pedido(false);
  }
  if (!resposta.ok) return null; // inclui 429: cota do dia acabou, cai para a reserva
  const dados = await resposta.json().catch(function () { return null; });
  const partes = dados && dados.candidates && dados.candidates[0] &&
    dados.candidates[0].content && dados.candidates[0].content.parts;
  const inline = Array.isArray(partes)
    ? partes.map(function (p) { return p && p.inlineData; }).filter(Boolean)[0]
    : null;
  if (!inline || !inline.data) return null;
  const bruto = Buffer.from(inline.data, "base64");
  if (!bruto.length) return null;
  const mime = String(inline.mimeType || "").toLowerCase();
  if (mime.startsWith("audio/wav") || mime.startsWith("audio/x-wav")) {
    return { buffer: bruto, tipo: "audio/wav" };
  }
  return { buffer: pcmParaWav(bruto), tipo: "audio/wav" };
}

module.exports = async function handler(req, res) {
  const origemOk = cors(req, res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ erro: "Método não permitido." });
  }
  if (!origemOk) return res.status(403).json({ erro: "Origem não permitida." });

  let corpo = req.body;
  if (typeof corpo === "string") {
    try { corpo = JSON.parse(corpo); } catch (_) { corpo = null; }
  }
  const texto = limparParaFalar(corpo && corpo.texto);
  if (!texto) return res.status(400).json({ erro: "Informe o texto para ler." });

  try {
    const clonada = await vozClonada(texto).catch(function () { return null; });
    if (clonada) return enviarAudio(res, clonada.buffer, clonada.tipo, "messias");

    const gemini = await vozGemini(texto).catch(function () { return null; });
    if (gemini) return enviarAudio(res, gemini.buffer, gemini.tipo, "gemini");
  } catch (_) {
    // Nunca devolver erro do provedor; a janela usa a reserva.
  }
  return res.status(503).json({
    semVoz: true,
    erro: "A voz principal não está disponível agora; usando a voz de reserva."
  });
};
