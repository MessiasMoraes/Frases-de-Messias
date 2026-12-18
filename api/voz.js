// Voz que lê a frase no criador de vídeo.
//
// O navegador não consegue gravar a voz do próprio aparelho
// (speechSynthesis) dentro do vídeo exportado, então a narração vem
// como arquivo de áudio: este proxy busca a leitura em português no
// Google Tradutor (gratuito, sem chave e sem cartão) e devolve o MP3
// com CORS liberado, igual ao proxy de imagens (api/image.js).
// Sem este proxy o navegador bloquearia a leitura do áudio, pois o
// Google não envia Access-Control-Allow-Origin.

const LIMITE_TEXTO = 220;

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }

  const valor = Array.isArray(req.query?.texto) ? req.query.texto[0] : req.query?.texto;
  const texto = String(valor || "").replace(/\s+/g, " ").trim().slice(0, LIMITE_TEXTO);
  if (!texto) {
    return res.status(400).json({ error: "Informe o parâmetro texto." });
  }

  try {
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=pt-BR&client=tw-ob&q=${encodeURIComponent(texto)}`;
    const upstream = await fetch(url, {
      headers: {
        Accept: "audio/mpeg,audio/*;q=0.8",
        "User-Agent": "Mozilla/5.0 (compatible; Frases-de-Messias-Voz/1.0)"
      }
    });

    if (!upstream.ok) {
      return res.status(502).json({ error: "A voz não pôde ser gerada agora." });
    }

    const tipo = upstream.headers.get("content-type") || "";
    if (!tipo.toLowerCase().startsWith("audio/")) {
      return res.status(502).json({ error: "A origem não retornou um áudio." });
    }

    const buffer = Buffer.from(await upstream.arrayBuffer());
    if (!buffer.length) {
      return res.status(502).json({ error: "A voz retornou vazia." });
    }

    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Content-Length", String(buffer.length));
    res.setHeader("Cache-Control", "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800");
    res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    return res.status(200).send(buffer);
  } catch (error) {
    console.error("Erro no proxy de voz:", error);
    return res.status(502).json({ error: "Não foi possível gerar a voz agora." });
  }
};
