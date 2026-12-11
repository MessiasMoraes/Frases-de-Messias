const CONFIG = {
  story: { width: 1080, height: 1920, label: "1080 × 1920 — Full HD" },
  feed: { width: 1080, height: 1080, label: "1080 × 1080 — Full HD" }
};

const TEMPLATES = {
  editorial: { colors: ["#102a43", "#4f9da6"], overlay: "rgba(7,24,39,.22)", accent: "#e9fbf5", fundos: ["imagens/categorias/bom-dia.png", "imagens/categorias/fe.png", "imagens/categorias/reflexao.png"] },
  aurora: { colors: ["#0d54c9", "#d59b54"], overlay: "rgba(7,25,69,.28)", accent: "#ffe2a2", fundos: ["imagens/categorias/motivacao.png", "imagens/categorias/sucesso.png", "imagens/categorias/bom-dia.png"] },
  noite: { colors: ["#071126", "#244d86"], overlay: "rgba(3,8,22,.52)", accent: "#b9d4ff", fundos: ["imagens/categorias/boa-noite.png", "imagens/categorias/fe.png", "imagens/categorias/reflexao.png"] },
  dourado: { colors: ["#7b3f18", "#e7ad56"], overlay: "rgba(45,18,5,.34)", accent: "#fff0bd", fundos: ["imagens/categorias/amor.png", "imagens/categorias/gratidao.png", "imagens/categorias/familia.png"] },
  natal: { colors: ["#3c0c12", "#17634e"], overlay: "rgba(60,12,18,.42)", accent: "#f4c96b", fundos: ["imagens/categorias/familia.png", "imagens/categorias/fe.png", "imagens/categorias/bom-dia.png"] },
  "ano-novo": { colors: ["#0a1432", "#d4a017"], overlay: "rgba(10,20,50,.44)", accent: "#ffd071", fundos: ["imagens/categorias/esperanca.png", "imagens/categorias/bom-dia.png", "imagens/categorias/sucesso.png"] }
};

const FONTES = {
  elegante: (size) => `italic 700 ${size}px Georgia, "Times New Roman", serif`,
  moderna: (size) => `800 ${size}px Manrope, Arial, sans-serif`,
  classica: (size) => `700 ${size}px Georgia, "Times New Roman", serif`
};

const DEFAULT_IMAGE = "imagens/categorias/bom-dia.png";
const TRANSITION_TIME = .18;

const canvas = document.getElementById("videoCanvas");
const context = canvas.getContext("2d");
context.imageSmoothingEnabled = true;
context.imageSmoothingQuality = "high";
const frase = document.getElementById("videoFrase");
const autor = document.getElementById("videoAutor");
const fundoInput = document.getElementById("videoFundo");
const musicaInput = document.getElementById("videoMusica");
const status = document.getElementById("videoStatus");
const exportar = document.getElementById("exportarVideo");
const compartilhar = document.getElementById("compartilharVideo");
const publicarFeed = document.getElementById("publicarFeedVideo");
const reproduzir = document.getElementById("reproduzirVideo");
const duracao = document.getElementById("videoDuracao");
const animacao = document.getElementById("videoAnimacao");
const contador = document.getElementById("videoContador");
const duracaoValor = document.getElementById("duracaoValor");
const dimensao = document.getElementById("videoDimensao");
const cenasEl = document.getElementById("videoCenas");
const novaCenaBtn = document.getElementById("novaCena");
const transicao = document.getElementById("videoTransicao");
const formatoExportacao = document.getElementById("videoFormatoExportacao");
const formatoStatus = document.getElementById("videoFormatoStatus");
const fonteSelect = document.getElementById("videoFonte");
const tamanhoTextoInput = document.getElementById("videoTamanhoTexto");
const tamanhoTextoValor = document.getElementById("tamanhoTextoValor");
const escurecerInput = document.getElementById("videoEscurecer");
const escurecerValor = document.getElementById("escurecerValor");
const volumeInput = document.getElementById("videoVolume");
const volumeValor = document.getElementById("volumeValor");
const progressoBarraInput = document.getElementById("videoProgressoBarra");
const trocarFundoBtn = document.getElementById("trocarFundoVideo");

let formato = "story";
let template = "editorial";
let fundo = null;
let fundoUrl = null;
let fundoVideo = null;
let musicaFile = null;
let animacaoAtual = "fade";
let transitionAtual = "crossfade";
let previewStart = 0;
let previewFrame = 0;
let previewPlaying = false;
let nextSceneId = 2;
let cenas = [{ id: 1, quote: "", author: "— Messias" }];
let ffmpegInstance = null;
let ffmpegLoading = null;
let ultimoVideoBlob = null;
let ultimoVideoNome = "";
let fonteAtual = "elegante";
let escalaTexto = 1;
let escurecerFundo = .35;
let volumeMusica = .8;
let mostrarProgresso = true;
let progressoGeral = .4;
let fundoCategoriaAtual = "";

function salvarVideoParaPublicacao(blob, nome) {
  return new Promise((resolve, reject) => {
    const pedido = indexedDB.open("frases-de-messias-midias", 1);
    pedido.onupgradeneeded = () => pedido.result.createObjectStore("videos");
    pedido.onerror = () => reject(pedido.error);
    pedido.onsuccess = () => {
      const banco = pedido.result;
      const transacao = banco.transaction("videos", "readwrite");
      transacao.objectStore("videos").put({ blob, nome, duracao: Number(duracao.value) || 0 }, "ultimo-video");
      transacao.oncomplete = resolve;
      transacao.onerror = () => reject(transacao.error);
    };
  });
}
const parametrosEntrada = new URLSearchParams(window.location.search);
const MODELOS_VIDEO = {
  "boa-noite": "noite",
  "reflexao": "noite",
  "amor": "dourado",
  "gratidao": "dourado",
  "motivacao": "aurora",
  "familia": "aurora",
  "amizade": "aurora",
  "esperanca": "aurora",
  "sucesso": "aurora",
  "vida": "editorial",
  "bom-dia": "editorial",
  "fe": "editorial",
  "natal": "natal",
  "ano-novo": "ano-novo"
};

function carregarDadosDoCriadorDeImagens(){
  const quote=textoLimpo(parametrosEntrada.get("texto"),220);
  const author=textoLimpo(parametrosEntrada.get("assinatura"),80);
  const incomingFormat=parametrosEntrada.get("formato");
  if(quote) frase.value=quote;
  if(author) autor.value=author;
  if(CONFIG[incomingFormat]) formato=incomingFormat;
  const incomingTemplate=MODELOS_VIDEO[parametrosEntrada.get("modelo")];
  if(incomingTemplate) template=incomingTemplate;
  const fundoEntrada=parametrosEntrada.get("fundo");
  if(fundoEntrada && /^imagens\/categorias\/[a-z-]+\.png$/.test(fundoEntrada)){
    carregarImagem(fundoEntrada).then((image)=>{ fundo=image; document.getElementById("videoFundoNome").textContent="Fundo do modelo selecionado"; atualizarPrevia(); }).catch(()=>{});
  }
  document.querySelectorAll("[data-format]").forEach((button)=>{const active=button.dataset.format===formato;button.classList.toggle("is-active",active);button.setAttribute("aria-pressed",String(active));});
  document.querySelectorAll("[data-template]").forEach((button)=>{const active=button.dataset.template===template;button.classList.toggle("is-active",active);button.setAttribute("aria-pressed",String(active));});
}


function clamp(value, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value));
}

function easeOutCubic(value) {
  const t = clamp(value);
  return 1 - Math.pow(1 - t, 3);
}

function easeInOut(value) {
  const t = clamp(value);
  return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function textoLimpo(valor, limite) {
  return String(valor || "").replace(/[\u0000-\u001F\u007F]/g, "").replace(/\s+/g, " ").trim().slice(0, limite);
}

function wrapText(text, maxWidth, font) {
  context.font = font;
  const words = text.split(" ").filter(Boolean);
  const lines = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (context.measureText(candidate).width <= maxWidth || !line) line = candidate;
    else { lines.push(line); line = word; }
  }
  if (line) lines.push(line);
  return lines.slice(0, 8);
}

function drawCover(source, width, height, focus = .5) {
  if (!source || !source.width || !source.height) return;
  const scale = Math.max(width / source.width, height / source.height);
  const sw = source.width * scale;
  const sh = source.height * scale;
  const x = (width - sw) * focus;
  const y = (height - sh) / 2;
  context.drawImage(source, x, y, sw, sh);
}

function drawBackground(progress, clear = true) {
  const cfg = CONFIG[formato];
  const style = TEMPLATES[template];
  if (clear) context.clearRect(0, 0, cfg.width, cfg.height);
  context.fillStyle = style.colors[0];
  context.fillRect(0, 0, cfg.width, cfg.height);
  const source = fundoVideo && fundoVideo.readyState >= 2 ? fundoVideo : fundo;
  if (source) {
    const zoom = 1 + clamp(progress) * .08;
    context.save();
    context.translate(cfg.width / 2, cfg.height / 2);
    context.scale(zoom, zoom);
    context.translate(-cfg.width / 2, -cfg.height / 2);
    drawCover(source, cfg.width, cfg.height, .5);
    context.restore();
  }
  const gradient = context.createLinearGradient(0, 0, cfg.width, cfg.height);
  gradient.addColorStop(0, style.colors[0] + "e6");
  gradient.addColorStop(.55, style.colors[1] + "80");
  gradient.addColorStop(1, "#00000055");
  context.fillStyle = gradient;
  context.fillRect(0, 0, cfg.width, cfg.height);
  context.fillStyle = style.overlay;
  context.fillRect(0, 0, cfg.width, cfg.height);
  // Controle "Escurecer fundo": véu preto ajustável para o texto respirar.
  if (escurecerFundo > 0) {
    context.fillStyle = `rgba(0,0,0,${escurecerFundo})`;
    context.fillRect(0, 0, cfg.width, cfg.height);
  }
  // Vinheta cinematográfica: escurece as bordas e concentra o olhar no centro.
  const vinheta = context.createRadialGradient(cfg.width / 2, cfg.height / 2, Math.min(cfg.width, cfg.height) * .32, cfg.width / 2, cfg.height / 2, Math.max(cfg.width, cfg.height) * .72);
  vinheta.addColorStop(0, "rgba(0,0,0,0)");
  vinheta.addColorStop(1, "rgba(0,0,0,.42)");
  context.fillStyle = vinheta;
  context.fillRect(0, 0, cfg.width, cfg.height);
}

function sceneText(scene) {
  return textoLimpo(scene?.quote, 220) || "Uma nova inspiração para o seu dia.";
}

function drawText(scene, progress, opacity = 1) {
  const cfg = CONFIG[formato];
  const style = TEMPLATES[template];
  const quote = sceneText(scene);
  const signature = textoLimpo(scene?.author, 80) || "— Messias";
  const p = clamp(progress);
  const entrance = easeOutCubic(Math.min(1, p * 1.8));
  let alpha = opacity;
  let offsetX = 0;
  let offsetY = 0;
  let scale = 1;
  let filter = "none";
  let visibleQuote = quote;

  if (animacaoAtual === "fade") alpha *= Math.min(1, p * 4 + .08);
  if (animacaoAtual === "slide-up") { alpha *= Math.min(1, p * 3); offsetY = (1 - entrance) * 42; }
  if (animacaoAtual === "slide-left") { alpha *= Math.min(1, p * 3); offsetX = -(1 - entrance) * 56; }
  if (animacaoAtual === "typewriter") visibleQuote = quote.slice(0, Math.max(1, Math.ceil(quote.length * Math.min(1, p * 1.55))));
  if (animacaoAtual === "word-by-word") {
    const words = quote.split(" ");
    visibleQuote = words.slice(0, Math.max(1, Math.ceil(words.length * Math.min(1, p * 1.55)))).join(" ");
  }
  if (animacaoAtual === "blur-in") { alpha *= Math.min(1, p * 2.8); filter = `blur(${Math.max(0, (1 - entrance) * 7)}px)`; }
  if (animacaoAtual === "bounce") { alpha *= Math.min(1, p * 3); offsetY = Math.sin(entrance * Math.PI * 1.25) * (1 - entrance) * -18; scale = .94 + entrance * .06; }
  if (animacaoAtual === "static") { alpha = opacity; }

  // Tamanho automático: frase curta ganha presença, frase longa encolhe
  // até caber na área segura, sem cortar nem estourar a tela.
  const fonte = FONTES[fonteAtual] || FONTES.elegante;
  let quoteSize = (formato === "feed" ? 68 : 82) * escalaTexto;
  let lines = wrapText(visibleQuote, cfg.width * .8, fonte(quoteSize));
  while ((lines.length > 6 || lines.length * quoteSize * 1.22 > cfg.height * .5) && quoteSize > 34) {
    quoteSize -= 4;
    lines = wrapText(visibleQuote, cfg.width * .8, fonte(quoteSize));
  }
  const quoteFont = fonte(quoteSize);
  const lineHeight = quoteSize * 1.22;
  const quoteY = cfg.height * .48 - ((lines.length - 1) * lineHeight) / 2;

  context.save();
  context.globalAlpha = clamp(alpha);
  context.filter = filter;
  context.translate(cfg.width / 2 + offsetX, cfg.height / 2 + offsetY);
  context.scale(scale, scale);
  context.translate(-cfg.width / 2, -cfg.height / 2);
  context.textAlign = "center";
  context.textBaseline = "middle";
  // Sombra suave em todo o texto: legibilidade sobre qualquer foto.
  context.shadowColor = "rgba(0,0,0,.55)";
  context.shadowBlur = 18;
  context.shadowOffsetY = 4;
  context.fillStyle = style.accent;
  context.font = `800 ${formato === "feed" ? 34 : 36}px Manrope, Arial`;
  try { context.letterSpacing = "6px"; } catch (_) {}
  context.fillText("FRASES DE MESSIAS", cfg.width / 2, cfg.height * .13);
  try { context.letterSpacing = "0px"; } catch (_) {}
  // Linha dourada sob a marca, como assinatura editorial.
  context.shadowBlur = 0;
  context.shadowOffsetY = 0;
  context.fillStyle = style.accent;
  context.globalAlpha = clamp(alpha) * .9;
  context.fillRect(cfg.width / 2 - 70, cfg.height * .13 + 34, 140, 4);
  context.globalAlpha = clamp(alpha);
  context.shadowBlur = 18;
  context.shadowOffsetY = 4;
  context.font = quoteFont;
  context.fillStyle = "#fffdf7";
  lines.forEach((line, index) => context.fillText(line, cfg.width / 2, quoteY + index * lineHeight));
  // A autoria fica abaixo da última linha; não desenhar faixa sobre a frase.
  const quoteBottom = quoteY + (lines.length - 1) * lineHeight;
  context.font = `600 ${formato === "feed" ? 40 : 46}px Manrope, Arial`;
  context.fillStyle = "#ffffffee";
  context.fillText(signature, cfg.width / 2, quoteBottom + lineHeight * .78);
  // Rodapé discreto com o endereço do site, dentro da área segura.
  context.font = `700 ${formato === "feed" ? 28 : 30}px Manrope, Arial`;
  context.fillStyle = "rgba(255,255,255,.82)";
  context.fillText("frasesdemessias.com.br", cfg.width / 2, cfg.height * (formato === "feed" ? .93 : .9));
  context.restore();

  // Barra de progresso fina no rodapé, como nos vídeos profissionais.
  if (mostrarProgresso) {
    context.save();
    context.globalAlpha = clamp(opacity);
    context.fillStyle = "rgba(255,255,255,.25)";
    context.fillRect(0, cfg.height - 10, cfg.width, 10);
    context.fillStyle = style.accent;
    context.fillRect(0, cfg.height - 10, cfg.width * clamp(progressoGeral), 10);
    context.restore();
  }
}

function drawScene(scene, progress = 1, { clear = true, opacity = 1 } = {}) {
  drawBackground(progress, clear);
  drawText(scene, progress, opacity);
}

function drawTransition(current, next, progress) {
  const cfg = CONFIG[formato];
  const p = easeInOut(progress);
  const type = transitionAtual;
  if (type === "none") {
    drawScene(next, p);
    return;
  }
  if (type === "wipe") {
    drawScene(current, 1);
    context.save();
    context.beginPath();
    context.rect(0, 0, cfg.width * p, cfg.height);
    context.clip();
    drawScene(next, p, { clear: false });
    context.restore();
    return;
  }
  if (type === "slide") {
    context.clearRect(0, 0, cfg.width, cfg.height);
    context.save();
    context.translate(-cfg.width * p, 0);
    drawScene(current, 1, { clear: false });
    context.restore();
    context.save();
    context.translate(cfg.width * (1 - p), 0);
    drawScene(next, p, { clear: false });
    context.restore();
    return;
  }
  if (type === "zoom-transition") {
    drawScene(current, 1);
    context.save();
    context.globalAlpha = p;
    context.translate(cfg.width / 2, cfg.height / 2);
    context.scale(.86 + p * .14, .86 + p * .14);
    context.translate(-cfg.width / 2, -cfg.height / 2);
    drawScene(next, p, { clear: false });
    context.restore();
    return;
  }
  drawScene(current, 1, { opacity: 1 - p });
  drawScene(next, p, { clear: false, opacity: p });
  if (type === "flash") {
    context.fillStyle = `rgba(255,255,255,${Math.sin(p * Math.PI) * .7})`;
    context.fillRect(0, 0, cfg.width, cfg.height);
  }
}

function drawTimeline(progress = .4) {
  const p = clamp(progress);
  progressoGeral = p;
  if (cenas.length === 1) {
    drawScene(cenas[0], p);
    return;
  }
  const position = p * cenas.length;
  const index = Math.min(cenas.length - 1, Math.floor(position));
  const local = position - index;
  if (index >= cenas.length - 1) {
    drawScene(cenas[cenas.length - 1], local);
    return;
  }
  const transitionStart = 1 - TRANSITION_TIME;
  if (local >= transitionStart) {
    drawTransition(cenas[index], cenas[index + 1], (local - transitionStart) / TRANSITION_TIME);
  } else {
    drawScene(cenas[index], local / transitionStart);
  }
}

function syncFirstScene() {
  cenas[0].quote = textoLimpo(frase.value, 220);
  cenas[0].author = textoLimpo(autor.value, 80) || "— Messias";
  const firstQuote = cenasEl?.querySelector('[data-scene-quote="0"]');
  const firstAuthor = cenasEl?.querySelector('[data-scene-author="0"]');
  if (firstQuote && document.activeElement !== firstQuote) firstQuote.value = cenas[0].quote;
  if (firstAuthor && document.activeElement !== firstAuthor) firstAuthor.value = cenas[0].author;
}

function renderCenas() {
  if (!cenasEl) return;
  cenasEl.replaceChildren();
  cenas.forEach((scene, index) => {
    const card = document.createElement("article");
    card.className = "video-scene-card";
    card.innerHTML = `<div class="video-scene-card-head"><strong>Cena ${index + 1}</strong>${cenas.length > 1 ? '<button type="button" class="video-remove-scene" aria-label="Remover cena">×</button>' : ""}</div><label>Frase<textarea data-scene-quote="${index}" rows="2" maxlength="220" placeholder="Digite a frase desta cena"></textarea></label><label>Autoria<input data-scene-author="${index}" type="text" maxlength="80" placeholder="— Messias"></label>`;
    card.querySelector(`[data-scene-quote="${index}"]`).value = scene.quote;
    card.querySelector(`[data-scene-author="${index}"]`).value = scene.author;
    card.querySelector(`[data-scene-quote="${index}"]`).addEventListener("input", (event) => { cenas[index].quote = textoLimpo(event.target.value, 220); atualizarPrevia(); });
    card.querySelector(`[data-scene-author="${index}"]`).addEventListener("input", (event) => { cenas[index].author = textoLimpo(event.target.value, 80); atualizarPrevia(); });
    card.querySelector(".video-remove-scene")?.addEventListener("click", () => { cenas.splice(index, 1); renderCenas(); atualizarPrevia(); });
    cenasEl.appendChild(card);
  });
}

function atualizarPrevia() {
  contador.textContent = `${frase.value.length}/220`;
  duracaoValor.textContent = `${duracao.value} s`;
  dimensao.textContent = CONFIG[formato].label;
  canvas.width = CONFIG[formato].width;
  canvas.height = CONFIG[formato].height;
  canvas.style.aspectRatio = `${canvas.width}/${canvas.height}`;
  syncFirstScene();
  drawTimeline(previewPlaying ? Math.min(1, (performance.now() - previewStart) / 1000 / Number(duracao.value)) : .4);
}

function setStatus(message, error = false) {
  status.textContent = message;
  status.classList.toggle("is-error", error);
}

function carregarImagem(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = url;
  });
}

async function carregarFundo(file) {
  if (fundoUrl) URL.revokeObjectURL(fundoUrl);
  fundoUrl = URL.createObjectURL(file);
  document.getElementById("videoFundoNome").textContent = file.name;
  if (file.type.startsWith("video/")) {
    fundo = null;
    fundoVideo = document.createElement("video");
    fundoVideo.src = fundoUrl;
    fundoVideo.muted = true;
    fundoVideo.loop = true;
    fundoVideo.playsInline = true;
    await fundoVideo.play().catch(() => {});
    fundoVideo.addEventListener("loadeddata", atualizarPrevia, { once: true });
  } else {
    fundoVideo = null;
    fundo = await carregarImagem(fundoUrl);
  }
  setStatus("Fundo carregado somente neste aparelho.");
  atualizarPrevia();
}

function escolherFormato(button) {
  formato = button.dataset.format;
  document.querySelectorAll("[data-format]").forEach((item) => {
    const active = item === button;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  atualizarPrevia();
}

function escolherTemplate(button) {
  template = button.dataset.template;
  document.querySelectorAll("[data-template]").forEach((item) => {
    const active = item === button;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  trocarFundoCategoria();
}

async function trocarFundoCategoria() {
  const fundos = TEMPLATES[template]?.fundos || [];
  if (!fundos.length) { atualizarPrevia(); return; }
  const disponiveis = fundos.filter((f) => f !== fundoCategoriaAtual);
  const lista = disponiveis.length ? disponiveis : fundos;
  const escolhido = lista[Math.floor(Math.random() * lista.length)];
  try {
    fundoVideo = null;
    fundo = await carregarImagem(escolhido);
    fundoCategoriaAtual = escolhido;
    document.getElementById("videoFundoNome").textContent = "Fundo da categoria";
    setStatus("Fundo trocado. Cada troca usa uma foto diferente do estilo.");
  } catch (_) {
    setStatus("Não foi possível carregar o fundo da categoria.", true);
  }
  atualizarPrevia();
}

function escolherMime(preferido = "webm") {
  const mp4 = ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1"];
  const webm = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"];
  const opcoes = preferido === "mp4" ? [...mp4, ...webm] : [...webm, ...mp4];
  return opcoes.find((tipo) => window.MediaRecorder?.isTypeSupported(tipo)) || "";
}

function suportaMp4Nativo() {
  return Boolean(window.MediaRecorder && ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1"].some((tipo) => MediaRecorder.isTypeSupported(tipo)));
}

function atualizarFormatoExportacao() {
  if (!formatoStatus || !formatoExportacao) return;
  const mp4 = formatoExportacao.value === "mp4";
  const fallback = mp4 && !suportaMp4Nativo();
  formatoStatus.textContent = mp4
    ? (fallback ? "MP4 será convertido no navegador antes do download." : "MP4 nativo disponível neste navegador.")
    : "WebM é mais rápido e funciona como alternativa leve.";
  formatoExportacao.closest(".video-export-format")?.classList.toggle("is-fallback", fallback);
}

async function carregarConversorMp4() {
  if (ffmpegInstance) return ffmpegInstance;
  if (ffmpegLoading) return ffmpegLoading;
  ffmpegLoading = (async () => {
    const [{ FFmpeg }, { toBlobURL }] = await Promise.all([
      import("https://cdn.jsdelivr.net/npm/@ffmpeg/ffmpeg@0.12.10/+esm"),
      import("https://cdn.jsdelivr.net/npm/@ffmpeg/util@0.12.1/+esm")
    ]);
    const ffmpeg = new FFmpeg();
    const baseURL = "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/esm";
    await ffmpeg.load({
      classWorkerURL: new URL("./ffmpeg-worker.js", window.location.href).href,
      coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, "text/javascript"),
      wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, "application/wasm")
    });
    ffmpegInstance = ffmpeg;
    return ffmpeg;
  })().catch((error) => {
    ffmpegLoading = null;
    throw error;
  });
  return ffmpegLoading;
}

async function converterWebmParaMp4(webmBlob) {
  setStatus("Carregando conversor MP4 no navegador...", false);
  const ffmpeg = await carregarConversorMp4();
  const baseName = `frases-${Date.now()}`;
  const inputName = `${baseName}.webm`;
  const outputName = `${baseName}.mp4`;
  const { fetchFile } = await import("https://cdn.jsdelivr.net/npm/@ffmpeg/util@0.12.1/+esm");
  const progresso = ({ progress }) => setStatus(`Convertendo para MP4... ${Math.round(Math.max(0, Math.min(1, progress)) * 100)}%`);
  ffmpeg.on("progress", progresso);
  try {
    await ffmpeg.writeFile(inputName, await fetchFile(webmBlob));
      await ffmpeg.exec(["-i", inputName, "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", "-shortest", outputName]);
    const data = await ffmpeg.readFile(outputName);
    return new Blob([data.buffer], { type: "video/mp4" });
  } finally {
    ffmpeg.off?.("progress", progresso);
    await ffmpeg.deleteFile(inputName).catch(() => {});
    await ffmpeg.deleteFile(outputName).catch(() => {});
  }
}

function baixarBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

async function exportarVideo() {
  if (!window.MediaRecorder || !canvas.captureStream) {
    setStatus("Seu navegador não oferece exportação de vídeo local. Tente Chrome ou Safari atualizado.", true);
    return;
  }
  const seconds = Number(duracao.value);
  const solicitado = formatoExportacao?.value === "mp4" ? "mp4" : "webm";
  const mime = escolherMime(solicitado);
  if (!mime) { setStatus("Este navegador não encontrou um formato de vídeo compatível.", true); return; }
  exportar.disabled = true;
  reproduzir.disabled = true;
  if (compartilhar) compartilhar.disabled = true;
  setStatus(`Renderizando ${cenas.length} ${cenas.length === 1 ? "cena" : "cenas"} no aparelho... 0%`);
  let audioContext;
  let audioElement;
  try {
    if (fundoVideo) { fundoVideo.currentTime = 0; await fundoVideo.play().catch(() => {}); }
    const videoStream = canvas.captureStream(30);
    let stream = videoStream;
    if (musicaFile) {
      audioContext = new AudioContext();
      audioElement = new Audio(URL.createObjectURL(musicaFile));
      audioElement.loop = true;
      audioElement.crossOrigin = "anonymous";
      const source = audioContext.createMediaElementSource(audioElement);
      const destination = audioContext.createMediaStreamDestination();
      const ganho = audioContext.createGain();
      ganho.gain.value = volumeMusica;
      // Fade-out suave no último segundo, sem corte seco da música.
      ganho.gain.setValueAtTime(volumeMusica, audioContext.currentTime + Math.max(0, seconds - 1));
      ganho.gain.linearRampToValueAtTime(0, audioContext.currentTime + seconds);
      source.connect(ganho);
      ganho.connect(destination);
      ganho.connect(audioContext.destination);
      stream = new MediaStream([...videoStream.getVideoTracks(), ...destination.stream.getAudioTracks()]);
      await audioContext.resume();
      await audioElement.play();
    }
    const chunks = [];
    const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 8_000_000 });
    const done = new Promise((resolve, reject) => {
      recorder.ondataavailable = (event) => event.data.size && chunks.push(event.data);
      recorder.onerror = () => reject(new Error("Falha no gravador local."));
      recorder.onstop = resolve;
    });
    const started = performance.now();
    let ultimoPercentual = -1;
    const draw = () => {
      const elapsed = (performance.now() - started) / 1000;
      drawTimeline(Math.min(1, elapsed / seconds));
      const percentual = Math.min(100, Math.round(elapsed / seconds * 100));
      if (percentual !== ultimoPercentual) {
        ultimoPercentual = percentual;
        setStatus(`Renderizando vídeo profissional... ${percentual}%`);
      }
      if (elapsed < seconds) requestAnimationFrame(draw);
    };
    recorder.start(200);
    draw();
    await new Promise((resolve) => setTimeout(resolve, seconds * 1000 + 250));
    if (recorder.state !== "inactive") recorder.stop();
    await done;
    let blob = new Blob(chunks, { type: mime });
    let extensao = mime.startsWith("video/mp4") ? "mp4" : "webm";
    if (solicitado === "mp4" && extensao !== "mp4") {
      blob = await converterWebmParaMp4(blob);
      extensao = "mp4";
    }
    ultimoVideoNome = `frases-de-messias-${formato}-${Date.now()}.${extensao}`;
    ultimoVideoBlob = blob;
    await salvarVideoParaPublicacao(blob, ultimoVideoNome);
    baixarBlob(blob, ultimoVideoNome);
    if (compartilhar) compartilhar.disabled = false;
    if (publicarFeed) publicarFeed.hidden = false;
    setStatus(`Vídeo ${extensao.toUpperCase()} pronto. O download foi iniciado. Toque em Compartilhar para enviar às redes sociais.`);
  } catch (error) {
    console.error(error);
    setStatus(solicitado === "mp4" ? "Não foi possível converter para MP4 neste navegador. Escolha WebM ou tente Chrome atualizado." : "Não foi possível exportar agora. Verifique se o navegador permite áudio e vídeo.", true);
  } finally {
    audioElement?.pause();
    audioContext?.close();
    exportar.disabled = false;
    reproduzir.disabled = false;
    atualizarPrevia();
  }
}

async function compartilharVideo() {
  const quote = textoLimpo(frase.value, 220) || "Uma nova inspiração para o seu dia.";
  const author = textoLimpo(autor.value, 80) || "— Messias";
  const text = `"${quote}"\n${author}\n\nCriado em Frases de Messias`;
  const shareData = { title: "Frases de Messias", text, url: window.location.href };
  try {
    if (ultimoVideoBlob && navigator.share) {
      const file = new File([ultimoVideoBlob], ultimoVideoNome || "frases-de-messias.mp4", { type: ultimoVideoBlob.type || "video/mp4" });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({ ...shareData, files: [file] });
        setStatus("Vídeo e frase compartilhados com sucesso.");
        return;
      }
    }
    if (navigator.share) {
      await navigator.share(shareData);
      setStatus("Frase compartilhada com sucesso.");
      return;
    }
    await navigator.clipboard?.writeText(`${text}\n${window.location.href}`);
    setStatus("Frase copiada. Agora cole em sua rede social.");
  } catch (error) {
    if (error?.name === "AbortError") return;
    try {
      await navigator.clipboard?.writeText(`${text}\n${window.location.href}`);
      setStatus("O compartilhamento de arquivo não está disponível. Frase copiada para você enviar.");
    } catch {
      setStatus("Não foi possível abrir o compartilhamento neste navegador.", true);
    }
  }
}

function alternarPreview() {
  if (previewPlaying) {
    previewPlaying = false;
    cancelAnimationFrame(previewFrame);
    reproduzir.textContent = "Reproduzir";
    atualizarPrevia();
    return;
  }
  previewPlaying = true;
  previewStart = performance.now();
  reproduzir.textContent = "■ Parar prévia";
  const loop = () => {
    const progress = (performance.now() - previewStart) / 1000 / Number(duracao.value);
    if (progress >= 1 || !previewPlaying) {
      previewPlaying = false;
      reproduzir.textContent = "Reproduzir";
      drawTimeline(.4);
      return;
    }
    drawTimeline(progress);
    previewFrame = requestAnimationFrame(loop);
  };
  loop();
}

document.querySelectorAll("[data-format]").forEach((button) => button.addEventListener("click", () => escolherFormato(button)));
document.querySelectorAll("[data-template]").forEach((button) => button.addEventListener("click", () => escolherTemplate(button)));
frase.addEventListener("input", () => { syncFirstScene(); atualizarPrevia(); });
autor.addEventListener("input", () => { syncFirstScene(); atualizarPrevia(); });
duracao.addEventListener("input", atualizarPrevia);
animacao.addEventListener("change", () => { animacaoAtual = animacao.value; atualizarPrevia(); });
transicao?.addEventListener("change", () => { transitionAtual = transicao.value; atualizarPrevia(); });
formatoExportacao?.addEventListener("change", atualizarFormatoExportacao);
novaCenaBtn?.addEventListener("click", () => { cenas.push({ id: nextSceneId++, quote: "", author: "— Messias" }); renderCenas(); atualizarPrevia(); setStatus("Nova cena adicionada à timeline."); });
fundoInput.addEventListener("change", () => fundoInput.files[0] && carregarFundo(fundoInput.files[0]));
musicaInput.addEventListener("change", () => { musicaFile = musicaInput.files[0] || null; document.getElementById("videoMusicaNome").textContent = musicaFile ? musicaFile.name : "Sem música"; setStatus(musicaFile ? "Música pronta para a exportação local." : "Música removida."); });
reproduzir.addEventListener("click", alternarPreview);
exportar.addEventListener("click", exportarVideo);
compartilhar?.addEventListener("click", compartilharVideo);
if (compartilhar) compartilhar.disabled = true;
document.getElementById("temaBtn")?.addEventListener("click", () => { document.body.classList.toggle("dark"); document.getElementById("temaBtn").textContent = document.body.classList.contains("dark") ? "Modo Claro" : "Modo Escuro"; });

fonteSelect?.addEventListener("change", () => { fonteAtual = fonteSelect.value; atualizarPrevia(); });
tamanhoTextoInput?.addEventListener("input", () => { escalaTexto = Number(tamanhoTextoInput.value) / 100; if (tamanhoTextoValor) tamanhoTextoValor.textContent = `${tamanhoTextoInput.value}%`; atualizarPrevia(); });
escurecerInput?.addEventListener("input", () => { escurecerFundo = Number(escurecerInput.value) / 100; if (escurecerValor) escurecerValor.textContent = `${escurecerInput.value}%`; atualizarPrevia(); });
volumeInput?.addEventListener("input", () => { volumeMusica = Number(volumeInput.value) / 100; if (volumeValor) volumeValor.textContent = `${volumeInput.value}%`; });
progressoBarraInput?.addEventListener("change", () => { mostrarProgresso = progressoBarraInput.checked; atualizarPrevia(); });
trocarFundoBtn?.addEventListener("click", trocarFundoCategoria);

renderCenas();
carregarDadosDoCriadorDeImagens();
atualizarFormatoExportacao();
if (!parametrosEntrada.get("fundo")) carregarImagem(DEFAULT_IMAGE).then((image) => { fundo = image; atualizarPrevia(); }).catch(() => { atualizarPrevia(); setStatus("Escolha uma imagem ou vídeo para personalizar o fundo."); });
atualizarPrevia();
