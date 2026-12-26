// Busca de vídeos de fundo sem frase (Pixabay) para o criador de vídeo.
//
// A chave da Pixabay fica só aqui, no servidor (variável de ambiente
// PIXABAY_API_KEY no Vercel), nunca no site público: se a chave ficasse
// no JavaScript da página, qualquer visitante poderia copiá-la e gastar
// a cota (100 buscas/minuto). Conta e chave são gratuitas, sem cartão:
// pixabay.com → criar conta → pixabay.com/api/docs mostra a chave.
//
// Sem a chave configurada, responde 503 {semChave:true} e a página usa
// a reserva gratuita sem chave (Wikimedia Commons, direto no navegador).
//
// Também serve de proxy do arquivo do vídeo (?arquivo=URL) para o canvas
// não ser "contaminado" por vídeo de outro domínio sem CORS, o que
// bloquearia a gravação/exportação. Só aceita domínios conhecidos.

const DOMINIOS_VIDEO = [
  "cdn.pixabay.com",
  "upload.wikimedia.org"
];

function cors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
}

async function proxyArquivo(req, res, valor) {
  let endereco;
  try {
    endereco = new URL(String(valor || ""));
  } catch (_) {
    return res.status(400).json({ error: "Arquivo inválido." });
  }
  if (endereco.protocol !== "https:" || !DOMINIOS_VIDEO.includes(endereco.hostname)) {
    return res.status(400).json({ error: "Origem de vídeo não permitida." });
  }
  const upstream = await fetch(endereco.href, {
    headers: { "User-Agent": "Frases-de-Messias/1.0 (https://frasesdemessias.com.br)" }
  });
  if (!upstream.ok) return res.status(502).json({ error: "Vídeo não pôde ser carregado agora." });
  const tipo = upstream.headers.get("content-type") || "";
  if (!tipo.toLowerCase().startsWith("video/")) {
    return res.status(502).json({ error: "A origem não retornou um vídeo." });
  }
  const buffer = Buffer.from(await upstream.arrayBuffer());
  if (!buffer.length || buffer.length > 60 * 1024 * 1024) {
    return res.status(502).json({ error: "Vídeo grande demais para fundo." });
  }
  res.setHeader("Content-Type", tipo);
  res.setHeader("Content-Length", String(buffer.length));
  res.setHeader("Cache-Control", "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800");
  return res.status(200).send(buffer);
}

module.exports = async function handler(req, res) {
  cors(res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }

  const arquivo = Array.isArray(req.query?.arquivo) ? req.query.arquivo[0] : req.query?.arquivo;
  if (arquivo) {
    try {
      return await proxyArquivo(req, res, arquivo);
    } catch (error) {
      console.error("Erro no proxy de vídeo:", error);
      return res.status(502).json({ error: "Não foi possível carregar o vídeo agora." });
    }
  }

  const chave = process.env.PIXABAY_API_KEY;
  if (!chave) {
    return res.status(503).json({ semChave: true, error: "Busca Pixabay ainda não configurada." });
  }

  const bruto = Array.isArray(req.query?.q) ? req.query.q[0] : req.query?.q;
  const termo = String(bruto || "").replace(/\s+/g, " ").trim().slice(0, 80);
  if (!termo) return res.status(400).json({ error: "Informe o que buscar." });

  try {
    const url = "https://pixabay.com/api/videos/?key=" + encodeURIComponent(chave)
      + "&q=" + encodeURIComponent(termo)
      + "&lang=pt&per_page=12&safesearch=true&order=popular";
    const upstream = await fetch(url, {
      headers: { Accept: "application/json", "User-Agent": "Frases-de-Messias/1.0" }
    });
    if (upstream.status === 429) {
      return res.status(429).json({ error: "Muitas buscas agora. Tente de novo em um minuto." });
    }
    if (!upstream.ok) return res.status(502).json({ error: "A busca não respondeu agora." });
    const dados = await upstream.json();
    const videos = (dados.hits || []).map((hit) => {
      const formatos = hit.videos || {};
      const escolhido = [formatos.medium, formatos.small, formatos.large, formatos.tiny]
        .find((f) => f && f.url && f.width >= 640) || formatos.medium || formatos.small || {};
      return {
        id: hit.id,
        titulo: (hit.tags || "Vídeo sem frase").split(",")[0].trim(),
        miniatura: hit.picture_id ? `https://i.vimeocdn.com/video/${hit.picture_id}_295x166.jpg` : "",
        url: escolhido.url || "",
        largura: escolhido.width || 0,
        altura: escolhido.height || 0,
        duracao: hit.duration || 0,
        autor: hit.user || "",
        pagina: hit.pageURL || "",
        fonte: "Pixabay"
      };
    }).filter((v) => v.url);
    // Cache de 24h: exigência dos termos da API da Pixabay.
    res.setHeader("Cache-Control", "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800");
    return res.status(200).json({ fonte: "Pixabay", videos });
  } catch (error) {
    console.error("Erro na busca Pixabay:", error);
    return res.status(502).json({ error: "Não foi possível buscar vídeos agora." });
  }
};
