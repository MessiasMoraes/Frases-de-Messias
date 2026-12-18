const crypto = require("node:crypto");

const MAX_TEXT_LENGTH = 500;
const MAX_AUTHOR_LENGTH = 120;
const MAX_IMAGE_URL_LENGTH = 2048;
const RENDER_SECONDS = 15;
const FPS = 30;
const rateLimit = new Map();

module.exports.config = { maxDuration: 300 };

function sendJson(res, status, payload) {
  res.status(status).setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

function clientIp(req) {
  return String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown").split(",")[0].trim();
}

function checkRateLimit(req) {
  const ip = clientIp(req);
  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  const limit = 10;
  const previous = rateLimit.get(ip) || { startedAt: now, count: 0 };
  if (now - previous.startedAt >= windowMs) {
    rateLimit.set(ip, { startedAt: now, count: 1 });
    return true;
  }
  if (previous.count >= limit) return false;
  previous.count += 1;
  rateLimit.set(ip, previous);
  return true;
}

function normalizeText(value, fallback) {
  return String(value ?? fallback)
    .replace(/[\r\v\f\x00-\x1F\x7F-\x9F\u00AD\u200B-\u200F\u202A-\u202E]/g, "") // Remove CR, controles e invisíveis
    .replace(/[^\x20-\x7E\u00A0-\u00FF]/g, "") // Apenas ASCII e Latin-1
    .replace(/\s+/g, " ")
    .trim();
}

function wrapText(text, maxChars, maxLines) {
  const words = text.replace(/\s+/g, " ").split(" ").filter(Boolean);
  const lines = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars || !current) current = candidate;
    else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  if (lines.length <= maxLines) return lines.join("\n");
  const kept = lines.slice(0, maxLines);
  kept[maxLines - 1] = `${kept[maxLines - 1].slice(0, Math.max(1, maxChars - 3)).trim()}...`;
  return kept.join("\n");
}


// Larguras dos caracteres da LiberationSans-Bold (fracao do tamanho da fonte),
// para posicionar cada pedaco da frase na animacao maquina de escrever.
const LARGURAS_FONTE = {" ": 0.2778, "!": 0.333, "\"": 0.4741, "#": 0.5562, "$": 0.5562, "%": 0.8892, "&": 0.7222, "'": 0.2378, "(": 0.333, ")": 0.333, "*": 0.3892, "+": 0.584, ",": 0.2778, "-": 0.333, ".": 0.2778, "/": 0.2778, "0": 0.5562, "1": 0.5562, "2": 0.5562, "3": 0.5562, "4": 0.5562, "5": 0.5562, "6": 0.5562, "7": 0.5562, "8": 0.5562, "9": 0.5562, ":": 0.333, ";": 0.333, "<": 0.584, "=": 0.584, ">": 0.584, "?": 0.6108, "@": 0.9751, "A": 0.7222, "B": 0.7222, "C": 0.7222, "D": 0.7222, "E": 0.667, "F": 0.6108, "G": 0.7778, "H": 0.7222, "I": 0.2778, "J": 0.5562, "K": 0.7222, "L": 0.6108, "M": 0.833, "N": 0.7222, "O": 0.7778, "P": 0.667, "Q": 0.7778, "R": 0.7222, "S": 0.667, "T": 0.6108, "U": 0.7222, "V": 0.667, "W": 0.9438, "X": 0.667, "Y": 0.667, "Z": 0.6108, "[": 0.333, "\\": 0.2778, "]": 0.333, "^": 0.584, "_": 0.5562, "`": 0.333, "a": 0.5562, "b": 0.6108, "c": 0.5562, "d": 0.6108, "e": 0.5562, "f": 0.333, "g": 0.6108, "h": 0.6108, "i": 0.2778, "j": 0.2778, "k": 0.5562, "l": 0.2778, "m": 0.8892, "n": 0.6108, "o": 0.6108, "p": 0.6108, "q": 0.6108, "r": 0.3892, "s": 0.5562, "t": 0.333, "u": 0.6108, "v": 0.5562, "w": 0.7778, "x": 0.5562, "y": 0.5562, "z": 0.5, "{": 0.3892, "|": 0.2798, "}": 0.3892, "~": 0.584, " ": 0.2778, "¡": 0.333, "¢": 0.5562, "£": 0.5562, "¤": 0.5562, "¥": 0.5562, "¦": 0.2798, "§": 0.5562, "¨": 0.333, "©": 0.7368, "ª": 0.3701, "«": 0.5562, "¬": 0.584, "­": 0.333, "®": 0.7368, "¯": 0.5522, "°": 0.3999, "±": 0.5488, "²": 0.333, "³": 0.333, "´": 0.333, "µ": 0.5762, "¶": 0.5562, "·": 0.333, "¸": 0.333, "¹": 0.333, "º": 0.3652, "»": 0.5562, "¼": 0.834, "½": 0.834, "¾": 0.834, "¿": 0.6108, "À": 0.7222, "Á": 0.7222, "Â": 0.7222, "Ã": 0.7222, "Ä": 0.7222, "Å": 0.7222, "Æ": 1.0, "Ç": 0.7222, "È": 0.667, "É": 0.667, "Ê": 0.667, "Ë": 0.667, "Ì": 0.2778, "Í": 0.2778, "Î": 0.2778, "Ï": 0.2778, "Ð": 0.7222, "Ñ": 0.7222, "Ò": 0.7778, "Ó": 0.7778, "Ô": 0.7778, "Õ": 0.7778, "Ö": 0.7778, "×": 0.584, "Ø": 0.7778, "Ù": 0.7222, "Ú": 0.7222, "Û": 0.7222, "Ü": 0.7222, "Ý": 0.667, "Þ": 0.667, "ß": 0.6108, "à": 0.5562, "á": 0.5562, "â": 0.5562, "ã": 0.5562, "ä": 0.5562, "å": 0.5562, "æ": 0.8892, "ç": 0.5562, "è": 0.5562, "é": 0.5562, "ê": 0.5562, "ë": 0.5562, "ì": 0.2778, "í": 0.2778, "î": 0.2778, "ï": 0.2778, "ð": 0.6108, "ñ": 0.6108, "ò": 0.6108, "ó": 0.6108, "ô": 0.6108, "õ": 0.6108, "ö": 0.6108, "÷": 0.5488, "ø": 0.6108, "ù": 0.6108, "ú": 0.6108, "û": 0.6108, "ü": 0.6108, "ý": 0.5562, "þ": 0.6108, "ÿ": 0.5562};

function escaparDrawtext(texto) {
  return texto
    .replace(/\\/g, "\\\\")
    .replace(/:/g, "\\:")
    .replace(/'/g, "\\'")
    .replace(/%/g, "\\%")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;")
    .replace(/\[/g, "\\[")
    .replace(/\]/g, "\\]");
}

// Animacao maquina de escrever: a frase aparece de 2 em 2 letras,
// na posicao final de cada pedaco, como se estivesse sendo digitada.
function filtrosMaquinaDeEscrever({ quoteText, fontDir, quoteSize, width, height }) {
  const linhas = quoteText.split("\n");
  const alturaLinha = quoteSize + 16;
  const alturaTexto = linhas.length * quoteSize + (linhas.length - 1) * 16;
  const topo = (height - alturaTexto) / 2 - 80;
  const totalCaracteres = Math.max(1, quoteText.replace(/\n/g, "").length);
  const inicio = 0.5;
  const duracaoDigitacao = Math.min(7, Math.max(2.5, totalCaracteres * 0.045));
  const filtros = [];
  let indice = 0;
  linhas.forEach((linha, numeroLinha) => {
    const larguraLinha = [...linha].reduce((soma, caractere) => soma + (LARGURAS_FONTE[caractere] ?? 0.5562), 0) * quoteSize;
    let x = (width - larguraLinha) / 2;
    const baseY = topo + quoteSize + numeroLinha * alturaLinha;
    for (const palavra of linha.split(" ")) {
      for (let i = 0; i < palavra.length; i += 2) {
        const pedaco = palavra.slice(i, i + 2);
        const tempo = inicio + duracaoDigitacao * (indice / totalCaracteres);
        filtros.push(
          `drawtext=fontfile=${fontDir}/LiberationSans-Bold.ttf:text='${escaparDrawtext(pedaco)}':fontcolor=white:fontsize=${quoteSize}:x=${x.toFixed(1)}:y='${baseY.toFixed(1)}-ascent':shadowcolor=black@0.65:shadowx=2:shadowy=2:enable='gte(t,${tempo.toFixed(3)})'`
        );
        x += [...pedaco].reduce((soma, caractere) => soma + (LARGURAS_FONTE[caractere] ?? 0.5562), 0) * quoteSize;
        indice += pedaco.length;
      }
      x += (LARGURAS_FONTE[" "] ?? 0.2778) * quoteSize;
      indice += 1;
    }
  });
  return { filtros, fimDigitacao: inicio + duracaoDigitacao };
}

function validateImageUrl(value) {
  const parsed = new URL(value);
  if (parsed.protocol !== "https:") throw new Error("A imagem precisa usar uma URL HTTPS.");
  return parsed.toString();
}

function normalizeFocus(value) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return 0.5;
  return Math.min(0.92, Math.max(0.08, parsed));
}

async function parseBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body);
  let raw = "";
  for await (const chunk of req) raw += chunk;
  return raw ? JSON.parse(raw) : {};
}

async function runCommand(sandbox, cmd, args, label) {
  const result = await sandbox.runCommand({ cmd, args });
  if (result.exitCode !== 0) {
    const errorText = (await result.stderr()).slice(-1200);
    throw new Error(`${label} falhou: ${errorText || `código ${result.exitCode}`}`);
  }
  return result;
}

module.exports = async function renderVideo(req, res) {
  if (req.method === "OPTIONS") {
    res.status(204)
      .setHeader("Access-Control-Allow-Origin", "*")
      .setHeader("Access-Control-Allow-Methods", "POST, OPTIONS")
      .setHeader("Access-Control-Allow-Headers", "Content-Type")
      .end();
    return;
  }
  if (req.method === "GET") {
    sendJson(res, 200, { ok: true, message: "Endpoint de renderização de vídeo online. Envie um POST com { imageUrl, texto, autor, formato }." });
    return;
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST, OPTIONS");
    sendJson(res, 405, { error: "Método não permitido. Use POST para gerar o vídeo." });
    return;
  }
  if (!checkRateLimit(req)) {
    sendJson(res, 429, { error: "Limite temporário atingido. Tente novamente em alguns minutos." });
    return;
  }

  let sandbox;
  try {
    const body = await parseBody(req);
    const formato = body.formato === "feed" ? "feed" : "story";
    const texto = normalizeText(body.texto, "Uma nova inspiração para o seu dia.").slice(0, MAX_TEXT_LENGTH);
    const autor = normalizeText(body.autor, "— Messias").slice(0, MAX_AUTHOR_LENGTH);
    const imageUrl = validateImageUrl(String(body.imageUrl || "").slice(0, MAX_IMAGE_URL_LENGTH));
    const focoX = normalizeFocus(body.focoX);
    const focoY = normalizeFocus(body.focoY);
    if (!texto) throw new Error("A frase não pode ficar vazia.");

    const snapshotId = String(process.env.SANDBOX_SNAPSHOT_ID || "").trim();
    if (!snapshotId) {
      sendJson(res, 503, {
        ok: false,
        error: "Configuração pendente: adicione SANDBOX_SNAPSHOT_ID nas variáveis da Vercel após preparar o snapshot com FFmpeg.",
      });
      return;
    }

    // O SDK atual do Sandbox possui dependências ESM; o carregamento dinâmico evita incompatibilidade com esta função CommonJS.
    const { Sandbox } = await import("@vercel/sandbox");
    const { put } = require("@vercel/blob");
    const { selecionarTrilha, caminhoDaTrilha } = require("./trilhas.js");
    const width = 1080;
    const height = formato === "feed" ? 1080 : 1920;
    const quoteSize = formato === "feed" ? 48 : 56;
    const authorSize = formato === "feed" ? 29 : 34;
    const quoteText = wrapText(texto, formato === "feed" ? 27 : 31, formato === "feed" ? 6 : 8);
    const authorText = wrapText(autor, 28, 2);
    const trilha = selecionarTrilha({ quote: quoteText, author: authorText, category: body.category });
    const arquivoTrilha = caminhoDaTrilha(trilha.arquivo);

    sandbox = await Sandbox.create({
      name: `frases-video-${crypto.randomUUID()}`,
      source: { type: "snapshot", snapshotId },
      resources: { vcpus: 2 },
      timeout: 4 * 60 * 1000,
      persistent: false,
      networkPolicy: "allow-all",
    });
    // Garante que o arquivo use apenas LF (\n) e nenhum CR (\r) que causa as caixinhas no FFmpeg
    const cleanQuote = quoteText.replace(/\r/g, "");
    const cleanAuthor = authorText.replace(/\r/g, "");
    await sandbox.writeFiles([
      { path: "/tmp/quote.txt", content: Buffer.from(cleanQuote, "utf8") },
      { path: "/tmp/author.txt", content: Buffer.from(cleanAuthor, "utf8") },
    ]);
    await runCommand(sandbox, "curl", ["-L", "--fail", "--max-time", "30", "--connect-timeout", "10", "-o", "/tmp/input.jpg", imageUrl], "Download da imagem");
    await sandbox.writeFiles([{ path: "/tmp/trilha.mp3", content: await require("node:fs").promises.readFile(arquivoTrilha) }]);

    const ffmpegPath = String(process.env.FFMPEG_PATH || "/vercel/sandbox/ffmpeg");
    const fontDir = String(process.env.FFMPEG_FONT_DIR || "/vercel/sandbox/fonts");
    const maquina = filtrosMaquinaDeEscrever({ quoteText: cleanQuote, fontDir, quoteSize, width, height });
    const vf = [
      `scale=${Math.round(width * 1.08)}:${Math.round(height * 1.08)}:force_original_aspect_ratio=increase`,
      `crop=${Math.round(width * 1.08)}:${Math.round(height * 1.08)}:(in_w-out_w)*${focoX.toFixed(4)}:(in_h-out_h)*${focoY.toFixed(4)}`,
      `zoompan=z='min(zoom+0.00035,1.08)':d=${RENDER_SECONDS * FPS}:s=${width}x${height}:fps=${FPS}`,
      "drawbox=x=0:y=0:w=iw:h=ih:color=black@0.43:t=fill",
      ...maquina.filtros,
      `drawtext=fontfile=${fontDir}/LiberationSans-Regular.ttf:textfile=/tmp/author.txt:fontcolor=white:fontsize=${authorSize}:line_spacing=10:text_align=center:x=(w-text_w)/2:y=(h*0.68):shadowcolor=black@0.65:shadowx=2:shadowy=2:alpha='min(1,max(0,(t-${(maquina.fimDigitacao + 0.2).toFixed(2)})*1.25))'`,
      `drawtext=fontfile=${fontDir}/LiberationSans-Regular.ttf:text='Frases de Messias':fontcolor=white@0.9:fontsize=30:x=(w-text_w)/2:y=h-75:shadowcolor=black@0.6:shadowx=2:shadowy=2`,
      // O primeiro quadro é usado como miniatura por muitos players Android; ele precisa manter a capa visível.
      `fade=t=out:st=${RENDER_SECONDS - 1}:d=1`,
    ].join(",");
    const audioFilter = `atrim=duration=${RENDER_SECONDS},volume=${trilha.volumeFundoDb}dB,afade=t=in:st=0:d=0.35,afade=t=out:st=${RENDER_SECONDS - 1}:d=1,alimiter=limit=0.95[a]`;
    await runCommand(sandbox, ffmpegPath, [
      "-y", "-loop", "1", "-i", "/tmp/input.jpg", "-stream_loop", "-1", "-i", "/tmp/trilha.mp3",
      "-filter_complex", `[0:v]${vf}[v];[1:a]${audioFilter}`,
      "-map", "[v]", "-map", "[a]", "-t", String(RENDER_SECONDS),
      "-frames:v", String(RENDER_SECONDS * FPS), "-c:v", "libx264", "-c:a", "aac", "-b:a", "128k",
      "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p",
      "-g", String(FPS), "-keyint_min", String(FPS), "-sc_threshold", "0",
      "-movflags", "+faststart", "-shortest", "/tmp/frases-de-messias.mp4",
    ], "Renderização FFmpeg");

    const video = await sandbox.readFileToBuffer({ path: "/tmp/frases-de-messias.mp4" });
    const identificadorArquivo = Date.now();
    const nomeArquivo = `frases-de-messias-${formato}-${identificadorArquivo}.mp4`;
    const blob = await put(`videos/${identificadorArquivo}-${formato}.mp4`, video, {
      access: "public",
      addRandomSuffix: true,
      contentType: "video/mp4",
      cacheControlMaxAge: 3600,
    });

    res.setHeader("Access-Control-Allow-Origin", "*");
    sendJson(res, 200, {
      ok: true,
      // A URL padrão permite a prévia no player; downloadUrl força attachment no Blob.
      url: blob.url,
      downloadUrl: blob.downloadUrl || `${blob.url}?download=1`,
      formato,
      filename: nomeArquivo,
      trilha: { id: trilha.id, rotulo: trilha.rotulo },
    });
  } catch (error) {
    console.error("[render-video]", error);
    const sdkError = error && typeof error === "object" ? error : null;
    const serializeDetail = (value) => {
      if (typeof value === "string" && value.trim()) return value;
      if (value && typeof value === "object") {
        try { return JSON.stringify(value); } catch { return ""; }
      }
      return "";
    };
    const details = [
      serializeDetail(sdkError?.json?.error),
      serializeDetail(sdkError?.json?.message),
      serializeDetail(sdkError?.json),
      serializeDetail(sdkError?.text),
    ].find((value) => value);
    const message = String(details || (error instanceof Error ? error.message : "Falha desconhecida.")).slice(0, 1200);
    sendJson(res, 500, {
      ok: false,
      error: message,
    });
  } finally {
    if (sandbox) {
      try { await sandbox.delete(); }
      catch (cleanupError) { console.warn("[render-video] Falha ao limpar Sandbox", cleanupError); }
    }
  }
};
