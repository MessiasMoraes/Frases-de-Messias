// Imagem gerada dentro do robô de conversa ("cria uma imagem de...").
//
// Pesquisa de 02/01/2027: a API do Gemini NÃO gera imagem no plano
// grátis — todos os modelos de imagem (Nano Banana) mostram "Free Tier:
// Not available" e chave sem faturamento recebe 429 com limite zero.
// Por isso a geração usa o Pollinations (grátis, sem conta e sem
// cartão): modelo Sana, imagem quadrada até 768x768, com uma pequena
// marca do Pollinations no canto e limite de 1 imagem a cada ~45
// segundos por endereço. Como este proxy sai pelo endereço da Vercel,
// visitantes ao mesmo tempo dividem esse ritmo; quando ele estoura,
// respondemos 429 e a janela de conversa tenta direto do aparelho do
// visitante (endereço dele) antes de mostrar a mensagem de espera.
//
// Se um dia o Messias ativar faturamento no Google, basta cadastrar
// IMAGEM_GEMINI_ATIVA=1 na Vercel: aí tentamos primeiro o modelo de
// imagem do Gemini com a mesma GEMINI_API_KEY, sem mudar o site.

const MODELO_GEMINI_IMAGEM = "gemini-3.1-flash-lite-image";
const MAX_PROMPT = 300;
const ORIGENS_PERMITIDAS = [
  "https://frasesdemessias.com.br",
  "https://www.frasesdemessias.com.br"
];

// Filtro simples de conteúdo impróprio (o Pollinations também filtra
// com safe=true, mas barramos aqui antes de gastar a geração).
const TERMOS_BLOQUEADOS = [
  "nudez", "nu ", "nua", "pelad", "sexo", "sexual", "erotic", "erótic",
  "porn", "genital", "seios", "bunda", "criança nu", "menor de idade",
  "sangue", "gore", "morte violenta", "arma de fogo", "nude", "naked",
  "nsfw", "sexy", "lingerie", "bikini", "biquíni"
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

function limparPrompt(valor) {
  return String(valor || "")
    .replace(/https?:\/\/\S+/gi, "")
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_PROMPT);
}

function promptFinal(prompt) {
  // Sem texto dentro da imagem: letra gerada por IA costuma sair
  // errada em português. A frase entra depois no Criar imagem do site.
  return prompt +
    ", beautiful inspirational image, warm golden light, high quality, " +
    "no text, no words, no letters, no watermark";
}

async function imagemGemini(prompt) {
  if (process.env.IMAGEM_GEMINI_ATIVA !== "1") return null;
  const chave = process.env.GEMINI_API_KEY;
  if (!chave) return null;
  const resposta = await buscarComPrazo(
    "https://generativelanguage.googleapis.com/v1beta/models/" +
      MODELO_GEMINI_IMAGEM + ":generateContent",
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": chave },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: promptFinal(prompt) }] }],
        generationConfig: { responseModalities: ["IMAGE"] }
      })
    }, 20000
  );
  if (!resposta.ok) return null;
  const dados = await resposta.json().catch(function () { return null; });
  const partes = dados && dados.candidates && dados.candidates[0] &&
    dados.candidates[0].content && dados.candidates[0].content.parts;
  const inline = Array.isArray(partes)
    ? partes.map(function (p) { return p && p.inlineData; }).filter(Boolean)[0]
    : null;
  if (!inline || !inline.data) return null;
  const buffer = Buffer.from(inline.data, "base64");
  return buffer.length
    ? { buffer, tipo: inline.mimeType || "image/png", fonte: "gemini" }
    : null;
}

async function buscarComPrazo(endereco, opcoes, prazoMs) {
  const controle = new AbortController();
  const relogio = setTimeout(function () { controle.abort(); }, prazoMs);
  try {
    return await fetch(endereco, Object.assign({}, opcoes, { signal: controle.signal }));
  } finally {
    clearTimeout(relogio);
  }
}

async function imagemPollinations(prompt) {
  const seed = Math.floor(Math.random() * 1000000);
  const endereco =
    "https://image.pollinations.ai/prompt/" +
    encodeURIComponent(promptFinal(prompt)) +
    "?width=768&height=768&safe=true&seed=" + seed;
  // Prazo curto: sem ele o Pollinations lento segurava a função até
  // o limite da Vercel e o visitante só via "não consegui gerar"
  // (aconteceu no celular do Messias em 02/01/2027). Estourando o
  // prazo, respondemos como limite para a janela tentar direto do
  // aparelho do visitante, que tem endereço e ritmo próprios.
  let resposta;
  try {
    resposta = await buscarComPrazo(endereco, {
      headers: { Accept: "image/jpeg,image/png" }
    }, 25000);
  } catch (_) {
    return { limite: true };
  }
  if (resposta.status === 402 || resposta.status === 429) {
    return { limite: true, retryAfter: resposta.headers.get("retry-after") };
  }
  if (!resposta.ok) return { limite: true };
  const tipo = resposta.headers.get("content-type") || "";
  if (!tipo.toLowerCase().startsWith("image/")) return { limite: true };
  const buffer = Buffer.from(await resposta.arrayBuffer());
  return buffer.length ? { buffer, tipo, fonte: "pollinations" } : { limite: true };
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
  const prompt = limparPrompt(corpo && corpo.prompt);
  if (prompt.length < 3) {
    return res.status(400).json({
      erro: "Descreva a imagem que você quer, por exemplo: cria uma imagem de pôr do sol sobre o rio. 🙏"
    });
  }
  const minusculo = " " + prompt.toLowerCase() + " ";
  if (TERMOS_BLOQUEADOS.some(function (t) { return minusculo.includes(t); })) {
    return res.status(400).json({
      erro: "Não consigo gerar esse tipo de imagem. Peça uma imagem de natureza, fé, família ou bom dia, por exemplo. 🙏"
    });
  }

  try {
    const gemini = await imagemGemini(prompt).catch(function () { return null; });
    if (gemini) {
      res.setHeader("Content-Type", gemini.tipo);
      res.setHeader("Content-Length", String(gemini.buffer.length));
      res.setHeader("X-Imagem-Fonte", gemini.fonte);
      res.setHeader("Cache-Control", "no-store");
      return res.status(200).send(gemini.buffer);
    }

    const imagem = await imagemPollinations(prompt).catch(function () { return null; });
    if (imagem && imagem.limite) {
      if (imagem.retryAfter) res.setHeader("Retry-After", imagem.retryAfter);
      return res.status(429).json({
        limite: true,
        erro: "Muitas imagens geradas agora há pouco. Aguarde um minutinho e peça de novo. 🙏"
      });
    }
    if (imagem) {
      res.setHeader("Content-Type", imagem.tipo);
      res.setHeader("Content-Length", String(imagem.buffer.length));
      res.setHeader("X-Imagem-Fonte", imagem.fonte);
      res.setHeader("Cache-Control", "no-store");
      return res.status(200).send(imagem.buffer);
    }
  } catch (_) {
    // Nunca devolver erro do provedor ao visitante.
  }
  return res.status(503).json({
    erro: "Não consegui gerar a imagem agora. Tente de novo em instantes ou use o Criar imagem do site. 🙏"
  });
};
