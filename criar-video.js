const CONFIG = {
  story: { width: 1080, height: 1920, label: "1080 × 1920 — Full HD" },
  feed: { width: 1080, height: 1080, label: "1080 × 1080 — Full HD" }
};

const TEMPLATES = {
  editorial: { colors: ["#102a43", "#4f9da6"], overlay: "rgba(7,24,39,.22)", accent: "#e9fbf5" },
  aurora: { colors: ["#0d54c9", "#d59b54"], overlay: "rgba(7,25,69,.28)", accent: "#ffe2a2" },
  noite: { colors: ["#071126", "#244d86"], overlay: "rgba(3,8,22,.52)", accent: "#b9d4ff" },
  dourado: { colors: ["#7b3f18", "#e7ad56"], overlay: "rgba(45,18,5,.34)", accent: "#fff0bd" },
  cinema: { colors: ["#17151f", "#6f2948"], overlay: "rgba(12,7,17,.5)", accent: "#f6c875" }
};

const DEFAULT_IMAGE = "imagens/categorias/bom-dia.png";
const FUNDOS_EDITOR = [
  { nome: "Amanhecer dourado", categoria: "video", estilo: "cinema", orientacao: "vertical", clima: "inspirador", cor: "dourado", animado: "amanhecer", gradiente: ["#1b2a52", "#b85c38", "#f6c875"] },
  { nome: "Céu estrelado", categoria: "video", estilo: "cinema", orientacao: "vertical", clima: "sereno", cor: "azul", animado: "estrelas", gradiente: ["#030712", "#102a56", "#3b5b9a"] },
  { nome: "Ondas do mar", categoria: "video", estilo: "natural", orientacao: "vertical", clima: "sereno", cor: "azul", animado: "mar", gradiente: ["#062a4a", "#0e6e8c", "#7fd1c0"] },
  { nome: "Luzes douradas", categoria: "video", estilo: "editorial", orientacao: "quadrado", clima: "acolhedor", cor: "dourado", animado: "luzes", gradiente: ["#1a1206", "#7b4a16", "#f6c875"] },
  { nome: "Pétalas ao vento", categoria: "video", estilo: "natural", orientacao: "vertical", clima: "acolhedor", cor: "quente", animado: "petalas", gradiente: ["#2a1030", "#8e3a63", "#f2b8c6"] },
  { nome: "Nuvens do céu", categoria: "video", estilo: "natural", orientacao: "paisagem", clima: "inspirador", cor: "azul", animado: "nuvens", gradiente: ["#0d3a6e", "#3f83c4", "#bfe3ff"] },
  { nome: "Café da manhã", categoria: "cafe", estilo: "editorial", orientacao: "quadrado", clima: "acolhedor", cor: "dourado", arquivo: "imagens/categorias/bom-dia.png" },
  { nome: "Café e esperança", categoria: "cafe", estilo: "natural", orientacao: "paisagem", clima: "inspirador", cor: "verde", arquivo: "imagens/categorias/gratidao.png" },
  { nome: "Verde natural", categoria: "natureza", estilo: "natural", orientacao: "vertical", clima: "sereno", cor: "verde", arquivo: "imagens/categorias/vida.png" },
  { nome: "Horizonte aberto", categoria: "natureza", estilo: "cinema", orientacao: "paisagem", clima: "inspirador", cor: "azul", arquivo: "imagens/categorias/esperanca.png" },
  { nome: "Luz do entardecer", categoria: "por-do-sol", estilo: "cinema", orientacao: "paisagem", clima: "sereno", cor: "quente", arquivo: "imagens/categorias/amor.png" },
  { nome: "Caminho e viagem", categoria: "viagens", estilo: "cinema", orientacao: "vertical", clima: "inspirador", cor: "dourado", arquivo: "imagens/categorias/sucesso.png" },
  { nome: "Conquista", categoria: "conquistas", estilo: "cinema", orientacao: "vertical", clima: "vibrante", cor: "quente", arquivo: "imagens/categorias/motivacao.png" },
  { nome: "Caderno e foco", categoria: "estudos", estilo: "minimalista", orientacao: "quadrado", clima: "sereno", cor: "azul", arquivo: "imagens/categorias/reflexao.png" },
  { nome: "Trabalho e sucesso", categoria: "trabalho", estilo: "editorial", orientacao: "paisagem", clima: "inspirador", cor: "dourado", arquivo: "imagens/categorias/sucesso.png" },
  { nome: "Saúde e equilíbrio", categoria: "saude", estilo: "natural", orientacao: "vertical", clima: "sereno", cor: "verde", arquivo: "imagens/categorias/vida.png" },
  { nome: "Paz interior", categoria: "paz", estilo: "minimalista", orientacao: "quadrado", clima: "sereno", cor: "azul", arquivo: "imagens/categorias/boa-noite.png" },
  { nome: "Espiritualidade e luz", categoria: "espiritualidade", estilo: "cinema", orientacao: "vertical", clima: "inspirador", cor: "dourado", arquivo: "imagens/categorias/fe.png" },
  { nome: "Aniversário especial", categoria: "aniversario", estilo: "festivo", orientacao: "quadrado", clima: "celebracao", cor: "quente", arquivo: "imagens/categorias/amor.png" },
  { nome: "Celebração de amor", categoria: "casamento", estilo: "festivo", orientacao: "paisagem", clima: "celebracao", cor: "quente", arquivo: "imagens/categorias/familia.png" },
  { nome: "Dias de férias", categoria: "ferias", estilo: "natural", orientacao: "paisagem", clima: "vibrante", cor: "verde", arquivo: "imagens/categorias/amizade.png" },
  { nome: "Fé e luz", categoria: "fe", estilo: "cinema", orientacao: "vertical", clima: "inspirador", cor: "azul", arquivo: "imagens/categorias/fe.png" },
  { nome: "Amor", categoria: "amor", estilo: "cinema", orientacao: "quadrado", clima: "acolhedor", cor: "quente", arquivo: "imagens/categorias/amor.png" },
  { nome: "Laços de família", categoria: "familia", estilo: "natural", orientacao: "paisagem", clima: "acolhedor", cor: "quente", arquivo: "imagens/categorias/familia.png" },
  { nome: "Natal acolhedor", categoria: "natal", estilo: "festivo", orientacao: "vertical", clima: "celebracao", cor: "quente", arquivo: "imagens/categorias/familia.png" },
  { nome: "Novo começo", categoria: "ano-novo", estilo: "festivo", orientacao: "quadrado", clima: "celebracao", cor: "dourado", arquivo: "imagens/categorias/esperanca.png" },
  { nome: "Reisado e tradição", categoria: "reisado", estilo: "festivo", orientacao: "vertical", clima: "celebracao", cor: "quente", arquivo: "imagens/categorias/familia.png" },
  { nome: "Fundo sereno", categoria: "paz", estilo: "minimalista", orientacao: "paisagem", clima: "sereno", cor: "azul", arquivo: "imagens/categorias/reflexao.png" },
  { nome: "Aurora azul", categoria: "abstratos", estilo: "cinema", orientacao: "vertical", clima: "inspirador", cor: "azul", gradiente: ["#071126", "#1769e8", "#4f9da6"] },
  { nome: "Neon magenta", categoria: "gradientes", estilo: "cinema", orientacao: "quadrado", clima: "vibrante", cor: "quente", gradiente: ["#09051e", "#6c1f78", "#ef5da8"] },
  { nome: "Dourado premium", categoria: "gradientes", estilo: "editorial", orientacao: "paisagem", clima: "inspirador", cor: "dourado", gradiente: ["#2b1608", "#a96721", "#f6c875"] },
  { nome: "Papel creme", categoria: "minimalista", estilo: "minimalista", orientacao: "quadrado", clima: "acolhedor", cor: "quente", gradiente: ["#f4e7c5", "#fffaf0", "#d7b779"] },
  { nome: "Lavanda serena", categoria: "abstratos", estilo: "natural", orientacao: "vertical", clima: "sereno", cor: "azul", gradiente: ["#1a1637", "#6e6cb4", "#d8c8ef"] },
  { nome: "Céu noturno", categoria: "abstratos", estilo: "cinema", orientacao: "paisagem", clima: "sereno", cor: "azul", gradiente: ["#030712", "#102a56", "#3b5b9a"] }
];
const TRANSITION_TIME = .18;

const canvas = document.getElementById("videoCanvas");
const context = canvas.getContext("2d");
context.imageSmoothingEnabled = true;
context.imageSmoothingQuality = "high";
const frase = document.getElementById("videoFrase");
const autor = document.getElementById("videoAutor");
const fundoInput = document.getElementById("videoFundo");
const musicaInput = document.getElementById("videoMusica");
const vozSelect = document.getElementById("videoVoz");
const ouvirVozBtn = document.getElementById("ouvirVoz");
const vozStatus = document.getElementById("videoVozStatus");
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
const fonte = document.getElementById("videoFonte");
const alinhamento = document.getElementById("videoAlinhamento");
const posicao = document.getElementById("videoPosicao");
const posicaoValor = document.getElementById("posicaoValor");
const sombra = document.getElementById("videoSombra");
const sombraValor = document.getElementById("sombraValor");
const textoEstilo = document.getElementById("videoTextoEstilo");
const tamanhoTexto = document.getElementById("videoTamanhoTexto");
const tamanhoTextoValor = document.getElementById("tamanhoTextoValor");
const espacamentoTexto = document.getElementById("videoEspacamento");
const espacamentoValor = document.getElementById("espacamentoValor");
const saidaTexto = document.getElementById("videoSaida");
const formatoExportacao = document.getElementById("videoFormatoExportacao");
const formatoStatus = document.getElementById("videoFormatoStatus");
const fundoGaleria = document.getElementById("videoFundosGaleria");
const fundoFiltro = document.getElementById("fundoFiltro");
const fundoBusca = document.getElementById("fundoBusca");
const fundoEstilo = document.getElementById("fundoEstilo");
const fundoOrientacao = document.getElementById("fundoOrientacao");
const fundoClima = document.getElementById("fundoClima");
const fundoAleatorio = document.getElementById("fundoAleatorio");
const fundoGaleriaStatus = document.getElementById("fundoGaleriaStatus");

let formato = "story";
let template = "editorial";
let fundo = null;
let fundoUrl = null;
let fundoVideo = null;
let fundoGradient = null;
let fundoAnimado = null;
let fundoAnimadoInicio = 0;
let previaAnimadaFrame = 0;
let previaAnimadaUltimo = 0;
let musicaFile = null;
let animacaoAtual = "fade";
let transitionAtual = "crossfade";
let fonteAtual = "playfair";
let alinhamentoAtual = "center";
let posicaoAtual = .48;
let sombraAtual = .42;
let textoEstiloAtual = "sombra";
let tamanhoTextoAtual = 76;
let espacamentoAtual = 1.22;
let saidaAtual = "fade-up";
let previewStart = 0;
let previewFrame = 0;
let previewPlaying = false;
let nextSceneId = 2;
let cenas = [{ id: 1, quote: "", author: "— Messias" }];
let ffmpegInstance = null;
let ffmpegLoading = null;
let ultimoVideoBlob = null;
let ultimoVideoNome = "";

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
const FONTES = {
  cormorant: '"Cormorant Garamond", Georgia, serif',
  playfair: '"Playfair Display", Georgia, serif',
  "dm-serif": '"DM Serif Display", Georgia, serif',
  manrope: 'Manrope, Arial, sans-serif',
  bebas: '"Bebas Neue", Impact, sans-serif'
};

const PRESETS_PRO = {
  cafe: { template: "editorial", font: "playfair", animation: "fade", transition: "crossfade", align: "center", position: .48, shadow: .42, textStyle: "sombra", exit: "fade-up" },
  fe: { template: "aurora", font: "cormorant", animation: "blur-in", transition: "color-wash", align: "center", position: .46, shadow: .48, textStyle: "brilho", exit: "fade" },
  cinema: { template: "cinema", font: "dm-serif", animation: "cinematic", transition: "blur-transition", align: "center", position: .5, shadow: .58, textStyle: "caixa", exit: "zoom-out" },
  neon: { template: "noite", font: "bebas", animation: "glow", transition: "light-leak", align: "left", position: .56, shadow: .38, textStyle: "brilho", exit: "fade" }
};

const MODELOS_VIDEO = {
  "boa-noite": "noite",
  "reflexao": "noite",
  "amor": "dourado",
  "gratidao": "dourado",
  "motivacao": "aurora",
  "familia": "aurora",
  "bom-dia": "editorial",
  "fe": "editorial"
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
  const urlFundo = prepararUrlFundo(fundoEntrada);
  if(urlFundo){
    carregarImagem(urlFundo).then((image)=>{ fundoAnimado=null; fundo=image; document.getElementById("videoFundoNome").textContent="Imagem recebida da frase"; atualizarPrevia(); }).catch(()=>{ setStatus("Não foi possível carregar a imagem recebida. Escolha outro fundo na galeria.", true); });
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
  const larguraFonte = source?.videoWidth || source?.width;
  const alturaFonte = source?.videoHeight || source?.height;
  if (!source || !larguraFonte || !alturaFonte) return;
  const scale = Math.max(width / larguraFonte, height / alturaFonte);
  const sw = larguraFonte * scale;
  const sh = alturaFonte * scale;
  const x = (width - sw) * focus;
  const y = (height - sh) / 2;
  context.drawImage(source, x, y, sw, sh);
}


// Fundos em vídeo sem frases: animação desenhada no próprio canvas, sem
// arquivos externos. A frase editada entra por cima na prévia e na
// exportação, que gravam o mesmo canvas.
const PARTICULAS_FUNDO = Array.from({ length: 90 }, (_, i) => {
  const pseudo = (n) => { const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return x - Math.floor(x); };
  return { x: pseudo(1), y: pseudo(2), tamanho: .6 + pseudo(3) * 1.9, velocidade: .012 + pseudo(4) * .035, fase: pseudo(5) * Math.PI * 2 };
});

function gradienteVertical(cores) {
  const cfg = CONFIG[formato];
  const g = context.createLinearGradient(0, 0, 0, cfg.height);
  cores.forEach((cor, i) => g.addColorStop(i / (cores.length - 1), cor));
  context.fillStyle = g;
  context.fillRect(0, 0, cfg.width, cfg.height);
}

function desenharFundoAnimado(tipo, t) {
  const cfg = CONFIG[formato];
  const W = cfg.width, H = cfg.height;
  if (tipo === "amanhecer") {
    gradienteVertical(["#16264e", "#7a3b5e", "#d97742", "#f6c875"]);
    const solY = H * (.72 - Math.min(1, t / 14) * .1);
    const brilho = context.createRadialGradient(W / 2, solY, 10, W / 2, solY, W * .75);
    brilho.addColorStop(0, "rgba(255,224,150,.95)");
    brilho.addColorStop(.18, "rgba(246,180,90,.55)");
    brilho.addColorStop(1, "rgba(246,180,90,0)");
    context.fillStyle = brilho;
    context.fillRect(0, 0, W, H);
    context.fillStyle = "#ffe9b0";
    context.beginPath(); context.arc(W / 2, solY, W * .085, 0, Math.PI * 2); context.fill();
    context.fillStyle = "rgba(10,18,40,.55)";
    context.beginPath();
    context.moveTo(0, H);
    for (let x = 0; x <= W; x += 24) context.lineTo(x, H * .86 + Math.sin(x / W * 5.2 + 1.3) * H * .022);
    context.lineTo(W, H); context.closePath(); context.fill();
    PARTICULAS_FUNDO.slice(0, 45).forEach((p) => {
      const y = ((p.y - t * p.velocidade) % 1 + 1) % 1;
      context.globalAlpha = .35 + .4 * Math.abs(Math.sin(t * 1.6 + p.fase));
      context.fillStyle = "#ffd98a";
      context.beginPath(); context.arc(p.x * W + Math.sin(t + p.fase) * 14, y * H, p.tamanho * 2.2, 0, Math.PI * 2); context.fill();
    });
    context.globalAlpha = 1;
    return;
  }
  if (tipo === "estrelas") {
    gradienteVertical(["#02040d", "#0a1c40", "#1d3a6e"]);
    PARTICULAS_FUNDO.forEach((p) => {
      context.globalAlpha = .25 + .75 * Math.abs(Math.sin(t * (0.7 + p.velocidade * 12) + p.fase));
      context.fillStyle = "#ffffff";
      context.beginPath(); context.arc(p.x * W, p.y * H * .92, p.tamanho * 1.7, 0, Math.PI * 2); context.fill();
    });
    context.globalAlpha = 1;
    const luaX = W * .78, luaY = H * .16, luaR = W * .07;
    const halo = context.createRadialGradient(luaX, luaY, luaR * .4, luaX, luaY, luaR * 3.4);
    halo.addColorStop(0, "rgba(220,232,255,.5)"); halo.addColorStop(1, "rgba(220,232,255,0)");
    context.fillStyle = halo; context.fillRect(0, 0, W, H);
    context.fillStyle = "#f4f7ff";
    context.beginPath(); context.arc(luaX, luaY, luaR, 0, Math.PI * 2); context.fill();
    context.fillStyle = "#0a1c40";
    context.beginPath(); context.arc(luaX + luaR * .42, luaY - luaR * .22, luaR * .86, 0, Math.PI * 2); context.fill();
    const estrelaCadente = (t % 7) / 7;
    if (estrelaCadente < .16) {
      const sx = W * (.15 + estrelaCadente * 3.4), sy = H * (.1 + estrelaCadente * 1.5);
      const rastro = context.createLinearGradient(sx, sy, sx - W * .16, sy - H * .05);
      rastro.addColorStop(0, "rgba(255,255,255,.95)"); rastro.addColorStop(1, "rgba(255,255,255,0)");
      context.strokeStyle = rastro; context.lineWidth = 4; context.lineCap = "round";
      context.beginPath(); context.moveTo(sx, sy); context.lineTo(sx - W * .16, sy - H * .05); context.stroke();
    }
    return;
  }
  if (tipo === "mar") {
    gradienteVertical(["#7fc4de", "#2e7fa8", "#0b4a6e", "#062a4a"]);
    const sol = context.createRadialGradient(W * .5, H * .2, 10, W * .5, H * .2, W * .6);
    sol.addColorStop(0, "rgba(255,240,190,.8)"); sol.addColorStop(1, "rgba(255,240,190,0)");
    context.fillStyle = sol; context.fillRect(0, 0, W, H);
    for (let camada = 0; camada < 5; camada++) {
      const baseY = H * (.42 + camada * .125);
      context.fillStyle = `rgba(${8 + camada * 6},${70 + camada * 16},${105 + camada * 14},${.5 + camada * .11})`;
      context.beginPath(); context.moveTo(0, H);
      for (let x = 0; x <= W; x += 18) {
        context.lineTo(x, baseY + Math.sin(x / W * 6.5 + t * (0.7 + camada * .22) + camada * 1.7) * H * .014 + Math.sin(x / W * 13 - t * 1.1) * H * .006);
      }
      context.lineTo(W, H); context.closePath(); context.fill();
      context.strokeStyle = "rgba(255,255,255,.35)"; context.lineWidth = 2.5;
      context.beginPath();
      for (let x = 0; x <= W; x += 18) {
        const y = baseY + Math.sin(x / W * 6.5 + t * (0.7 + camada * .22) + camada * 1.7) * H * .014 + Math.sin(x / W * 13 - t * 1.1) * H * .006;
        x === 0 ? context.moveTo(x, y) : context.lineTo(x, y);
      }
      context.stroke();
    }
    PARTICULAS_FUNDO.slice(0, 36).forEach((p) => {
      context.globalAlpha = .2 + .5 * Math.abs(Math.sin(t * 2 + p.fase));
      context.fillStyle = "#dff6ff";
      context.beginPath(); context.arc(p.x * W, H * (.45 + p.y * .5), p.tamanho * 1.6, 0, Math.PI * 2); context.fill();
    });
    context.globalAlpha = 1;
    return;
  }
  if (tipo === "luzes") {
    gradienteVertical(["#140d04", "#33200c", "#1a1206"]);
    PARTICULAS_FUNDO.slice(0, 42).forEach((p, i) => {
      const y = ((p.y - t * p.velocidade * .7) % 1 + 1) % 1;
      const x = p.x * W + Math.sin(t * .7 + p.fase) * 26;
      const raio = (10 + p.tamanho * 26) * (0.85 + .15 * Math.sin(t + p.fase));
      const g = context.createRadialGradient(x, y * H, 0, x, y * H, raio);
      const cor = i % 4 === 0 ? "255,214,140" : "246,180,90";
      g.addColorStop(0, `rgba(${cor},${.5 + .3 * Math.abs(Math.sin(t * 1.3 + p.fase))})`);
      g.addColorStop(1, `rgba(${cor},0)`);
      context.fillStyle = g;
      context.beginPath(); context.arc(x, y * H, raio, 0, Math.PI * 2); context.fill();
    });
    return;
  }
  if (tipo === "petalas") {
    gradienteVertical(["#24102e", "#5e2750", "#a04a72"]);
    PARTICULAS_FUNDO.slice(0, 40).forEach((p) => {
      const y = ((p.y + t * p.velocidade * 1.15) % 1 + 1) % 1;
      const x = p.x * W + Math.sin(t * 1.1 + p.fase) * 46;
      context.save();
      context.translate(x, y * H);
      context.rotate(t * .8 + p.fase);
      context.globalAlpha = .55 + .35 * Math.abs(Math.sin(t + p.fase));
      context.fillStyle = p.tamanho > 1.7 ? "#f7cdd9" : "#ef9db8";
      const r = 7 + p.tamanho * 8;
      context.beginPath();
      context.moveTo(0, -r);
      context.quadraticCurveTo(r * .9, -r * .2, 0, r);
      context.quadraticCurveTo(-r * .9, -r * .2, 0, -r);
      context.fill();
      context.restore();
    });
    context.globalAlpha = 1;
    return;
  }
  // nuvens
  gradienteVertical(["#0d3a6e", "#2f6fb2", "#7db6e4"]);
  const sol = context.createRadialGradient(W * .82, H * .14, 10, W * .82, H * .14, W * .55);
  sol.addColorStop(0, "rgba(255,242,196,.9)"); sol.addColorStop(1, "rgba(255,242,196,0)");
  context.fillStyle = sol; context.fillRect(0, 0, W, H);
  PARTICULAS_FUNDO.slice(0, 14).forEach((p, i) => {
    const velocidade = .008 + p.velocidade * .5;
    const x = (((p.x + t * velocidade) % 1.35) - .18) * W;
    const y = H * (.08 + p.y * .72);
    const escala = .55 + p.tamanho * .5;
    context.fillStyle = `rgba(255,255,255,${.34 + (i % 3) * .16})`;
    [[0, 0, 62], [52, 10, 46], [-54, 12, 44], [8, -22, 48]].forEach(([dx, dy, r]) => {
      context.beginPath(); context.arc(x + dx * escala * 1.6, y + dy * escala * 1.6, r * escala * 1.6, 0, Math.PI * 2); context.fill();
    });
  });
}

function garantirPreviaAnimada() {
  const precisa = Boolean(fundoAnimado || fundoVideo);
  if (!precisa) {
    if (previaAnimadaFrame) cancelAnimationFrame(previaAnimadaFrame);
    previaAnimadaFrame = 0;
    return;
  }
  if (previaAnimadaFrame) return;
  const passo = (agora) => {
    previaAnimadaFrame = requestAnimationFrame(passo);
    if (previewPlaying || document.hidden) return;
    if (agora - previaAnimadaUltimo < 40) return;
    previaAnimadaUltimo = agora;
    drawTimeline(.4);
  };
  previaAnimadaFrame = requestAnimationFrame(passo);
}

function drawBackground(progress, clear = true) {
  const cfg = CONFIG[formato];
  const style = TEMPLATES[template];
  if (clear) context.clearRect(0, 0, cfg.width, cfg.height);
  context.fillStyle = style.colors[0];
  context.fillRect(0, 0, cfg.width, cfg.height);
  if (fundoGradient?.length >= 2) {
    const custom = context.createLinearGradient(0, 0, cfg.width, cfg.height);
    fundoGradient.forEach((color, index) => custom.addColorStop(index / (fundoGradient.length - 1), color));
    context.fillStyle = custom;
    context.fillRect(0, 0, cfg.width, cfg.height);
  }
  if (fundoAnimado) {
    desenharFundoAnimado(fundoAnimado, Math.max(0, (performance.now() - fundoAnimadoInicio) / 1000));
  }
  const source = fundoAnimado ? null : fundoVideo && fundoVideo.readyState >= 2 ? fundoVideo : fundo;
  if (source) {
    const zoom = 1 + clamp(progress) * .08;
    context.save();
    context.translate(cfg.width / 2, cfg.height / 2);
    context.scale(zoom, zoom);
    context.translate(-cfg.width / 2, -cfg.height / 2);
    drawCover(source, cfg.width, cfg.height, .5);
    context.restore();
  }
  const fundoEmMovimento = Boolean(fundoAnimado || fundoVideo);
  const gradient = context.createLinearGradient(0, 0, cfg.width, cfg.height);
  gradient.addColorStop(0, style.colors[0] + (fundoEmMovimento ? "59" : "e6"));
  gradient.addColorStop(.55, style.colors[1] + (fundoEmMovimento ? "2e" : "80"));
  gradient.addColorStop(1, fundoEmMovimento ? "#00000038" : "#00000055");
  context.fillStyle = gradient;
  context.fillRect(0, 0, cfg.width, cfg.height);
  context.fillStyle = style.overlay;
  context.fillRect(0, 0, cfg.width, cfg.height);
  const vignette = context.createRadialGradient(cfg.width / 2, cfg.height * .42, cfg.width * .16, cfg.width / 2, cfg.height * .5, Math.max(cfg.width, cfg.height) * .72);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(.72, "rgba(0,0,0,.08)");
  vignette.addColorStop(1, "rgba(0,0,0,.48)");
  context.fillStyle = vignette;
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
  let rotate = 0;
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
  if (animacaoAtual === "glow") { alpha *= Math.min(1, p * 3); }
  if (animacaoAtual === "rotate-in") { alpha *= Math.min(1, p * 3); offsetY = (1 - entrance) * 28; rotate = (1 - entrance) * -.08; }
  if (animacaoAtual === "cinematic") { alpha *= Math.min(1, p * 2.5); offsetY = (1 - entrance) * 34; scale = .92 + entrance * .08; filter = `blur(${Math.max(0, (1 - entrance) * 5)}px)`; }
  if (animacaoAtual === "static") { alpha = opacity; }

  const exitProgress = clamp((p - .82) / .18);
  if (saidaAtual !== "static" && exitProgress > 0) {
    alpha *= 1 - exitProgress;
    if (saidaAtual === "fade-up") offsetY -= exitProgress * 28;
    if (saidaAtual === "zoom-out") scale *= 1 - exitProgress * .06;
  }

  const baseQuoteSize = formato === "feed" ? tamanhoTextoAtual * .84 : tamanhoTextoAtual;
  const quoteSize = visibleQuote.length > 150 ? baseQuoteSize * .78 : visibleQuote.length > 105 ? baseQuoteSize * .88 : baseQuoteSize;
  const italic = fonteAtual === "manrope" || fonteAtual === "bebas" ? "" : "italic ";
  const weight = fonteAtual === "bebas" ? "400" : fonteAtual === "dm-serif" ? "400" : "700";
  const quoteFont = `${italic}${weight} ${quoteSize}px ${FONTES[fonteAtual] || FONTES.cormorant}`;
  const lines = wrapText(visibleQuote, cfg.width * .78, quoteFont);
  const lineHeight = quoteSize * espacamentoAtual;
  const quoteY = cfg.height * posicaoAtual - ((lines.length - 1) * lineHeight) / 2;
  const textX = alinhamentoAtual === "left" ? cfg.width * .14 : alinhamentoAtual === "right" ? cfg.width * .86 : cfg.width / 2;

  context.save();
  context.globalAlpha = clamp(alpha);
  context.filter = filter;
  context.translate(cfg.width / 2 + offsetX, cfg.height / 2 + offsetY);
  context.scale(scale, scale);
  context.rotate(rotate);
  context.translate(-cfg.width / 2, -cfg.height / 2);
  context.textAlign = alinhamentoAtual;
  context.textBaseline = "middle";
  context.fillStyle = style.accent;
  context.font = `800 ${formato === "feed" ? 30 : 32}px Manrope, Arial`;
  context.fillText("FRASES DE MESSIAS", textX, cfg.height * .12);
  context.strokeStyle = style.accent + "99";
  context.lineWidth = 4;
  context.beginPath();
  const lineStart = alinhamentoAtual === "left" ? cfg.width * .14 : alinhamentoAtual === "right" ? cfg.width * .68 : cfg.width * .39;
  const lineEnd = alinhamentoAtual === "left" ? cfg.width * .32 : alinhamentoAtual === "right" ? cfg.width * .86 : cfg.width * .61;
  context.moveTo(lineStart, cfg.height * .155);
  context.lineTo(lineEnd, cfg.height * .155);
  context.stroke();
  const brilhoAtivo = textoEstiloAtual === "brilho" || animacaoAtual === "glow";
  const shadowAlpha = textoEstiloAtual === "limpo" && !brilhoAtivo ? 0 : brilhoAtivo ? .72 : sombraAtual;
  context.shadowColor = brilhoAtivo ? style.accent : `rgba(0,0,0,${shadowAlpha})`;
  context.shadowBlur = textoEstiloAtual === "limpo" && !brilhoAtivo ? 0 : brilhoAtivo ? 28 : 12 + sombraAtual * 24;
  context.shadowOffsetY = brilhoAtivo ? 0 : 8;
  context.font = quoteFont;
  if (textoEstiloAtual === "caixa") {
    const boxX = alinhamentoAtual === "left" ? cfg.width * .08 : alinhamentoAtual === "right" ? cfg.width * .16 : cfg.width * .1;
    context.shadowColor = "transparent";
    context.fillStyle = "rgba(5,18,34,.34)";
    context.fillRect(boxX, quoteY - lineHeight * .78, cfg.width * .82, lines.length * lineHeight + lineHeight * .9);
  }
  context.fillStyle = "#fffdf7";
  lines.forEach((line, index) => {
    const y = quoteY + index * lineHeight;
    if (textoEstiloAtual === "contorno") {
      context.strokeStyle = "rgba(255,255,255,.8)";
      context.lineWidth = Math.max(2, quoteSize * .025);
      context.strokeText(line, textX, y);
    }
    context.fillText(line, textX, y);
  });
  context.shadowColor = "transparent";
  context.shadowBlur = 0;
  context.shadowOffsetY = 0;
  // A autoria fica abaixo da última linha; não desenhar faixa sobre a frase.
  const quoteBottom = quoteY + (lines.length - 1) * lineHeight;
  context.font = `600 ${formato === "feed" ? 40 : 46}px Manrope, Arial`;
  context.fillStyle = "#ffffffee";
  context.fillText(signature, textX, quoteBottom + lineHeight * .78);
  context.restore();
}

function drawChrome(progress) {
  const cfg = CONFIG[formato];
  const style = TEMPLATES[template];
  const p = clamp(progress);
  const left = cfg.width * .11;
  const right = cfg.width * .89;
  const y = cfg.height * .92;
  context.save();
  context.globalAlpha = .88;
  context.fillStyle = "rgba(255,255,255,.24)";
  context.fillRect(left, y, right - left, 5);
  context.fillStyle = style.accent;
  context.fillRect(left, y, (right - left) * p, 5);
  context.fillStyle = "rgba(255,255,255,.86)";
  context.font = `700 ${formato === "feed" ? 20 : 24}px Manrope, Arial`;
  context.textAlign = "right";
  context.textBaseline = "bottom";
  context.fillText(`${Math.round(p * 100)}%`, right, y - 14);
  context.restore();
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
  if (type === "blur-transition") {
    drawScene(current, 1 - p);
    context.save();
    context.globalAlpha = p;
    context.filter = `blur(${Math.max(0, 9 - p * 9)}px)`;
    drawScene(next, p, { clear: false });
    context.restore();
    return;
  }
  if (type === "curtain") {
    drawScene(current, 1);
    context.save();
    context.beginPath();
    context.rect(cfg.width * p, 0, cfg.width * (1 - p), cfg.height);
    context.clip();
    drawScene(next, p, { clear: false });
    context.restore();
    return;
  }
  if (type === "color-wash") {
    drawScene(current, 1 - p);
    context.save();
    context.globalAlpha = p;
    context.fillStyle = TEMPLATES[template].colors[0];
    context.fillRect(0, 0, cfg.width, cfg.height);
    context.globalAlpha = Math.max(0, p - .18) / .82;
    drawScene(next, p, { clear: false });
    context.restore();
    return;
  }
  if (type === "circle-reveal") {
    drawScene(current, 1);
    context.save();
    context.beginPath();
    context.arc(cfg.width / 2, cfg.height / 2, Math.max(cfg.width, cfg.height) * p, 0, Math.PI * 2);
    context.clip();
    drawScene(next, p, { clear: false });
    context.restore();
    return;
  }
  if (type === "diagonal") {
    drawScene(current, 1);
    context.save();
    context.beginPath();
    context.moveTo(0, 0);
    context.lineTo(cfg.width * p, 0);
    context.lineTo(0, cfg.height * p);
    context.closePath();
    context.clip();
    drawScene(next, p, { clear: false });
    context.restore();
    return;
  }
  if (type === "light-leak") {
    drawScene(current, 1 - p);
    const leak = context.createLinearGradient(0, 0, cfg.width, cfg.height);
    leak.addColorStop(0, `rgba(246,200,117,${Math.sin(p * Math.PI) * .75})`);
    leak.addColorStop(.5, `rgba(255,255,255,${Math.sin(p * Math.PI) * .18})`);
    leak.addColorStop(1, "rgba(246,200,117,0)");
    context.fillStyle = leak;
    context.fillRect(0, 0, cfg.width, cfg.height);
    context.globalAlpha = p;
    drawScene(next, p, { clear: false });
    context.globalAlpha = 1;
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
  if (cenas.length === 1) {
    drawScene(cenas[0], p);
    drawChrome(p);
    return;
  }
  const position = p * cenas.length;
  const index = Math.min(cenas.length - 1, Math.floor(position));
  const local = position - index;
  if (index >= cenas.length - 1) {
    drawScene(cenas[cenas.length - 1], local);
    drawChrome(p);
    return;
  }
  const transitionStart = 1 - TRANSITION_TIME;
  if (local >= transitionStart) {
    drawTransition(cenas[index], cenas[index + 1], (local - transitionStart) / TRANSITION_TIME);
  } else {
    drawScene(cenas[index], local / transitionStart);
  }
  drawChrome(p);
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
  garantirPreviaAnimada();
  drawTimeline(previewPlaying ? Math.min(1, (performance.now() - previewStart) / 1000 / Number(duracao.value)) : .4);
}

function fundosFiltrados() {
  const busca = textoLimpo(fundoBusca?.value, 80).toLowerCase();
  const filtros = {
    categoria: fundoFiltro?.value || "todos",
    estilo: fundoEstilo?.value || "todos",
    orientacao: fundoOrientacao?.value || "todos",
    clima: fundoClima?.value || "todos"
  };
  return FUNDOS_EDITOR.filter((item) => {
    const texto = `${item.nome} ${item.categoria} ${item.estilo} ${item.clima} ${item.cor} ${item.animado ? "video animado sem frase fundo em movimento" : ""}`.toLowerCase();
    return (!busca || texto.includes(busca))
      && (filtros.categoria === "todos" || item.categoria === filtros.categoria)
      && (filtros.estilo === "todos" || item.estilo === filtros.estilo)
      && (filtros.orientacao === "todos" || item.orientacao === filtros.orientacao)
      && (filtros.clima === "todos" || item.clima === filtros.clima);
  });
}

function renderizarGaleriaFundos() {
  if (!fundoGaleria) return;
  const itens = fundosFiltrados();
  fundoGaleria.replaceChildren();
  itens.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "video-fundo-card";
    button.dataset.fundo = item.arquivo || "gradient";
    button.dataset.nome = item.nome;
    const visual = item.gradiente
      ? `<span class="video-fundo-gradient" style="background:linear-gradient(135deg,${item.gradiente.join(",")})" aria-hidden="true"></span>`
      : `<img src="${item.arquivo}" alt="" loading="lazy">`;
    button.innerHTML = `${visual}${item.animado ? '<em class="video-fundo-badge">▶ Vídeo sem frase</em>' : ""}<span>${item.nome}</span><small>${item.animado ? "animado · edite sua frase" : `${item.categoria.replace("-", " ")} · ${item.estilo}`}</small>`;
    button.addEventListener("click", () => selecionarFundoGaleria(item, button));
    fundoGaleria.appendChild(button);
  });
  fundoGaleriaStatus.textContent = `${itens.length} ${itens.length === 1 ? "fundo encontrado" : "fundos encontrados"}`;
  if (!itens.length) fundoGaleria.innerHTML = '<p class="video-fundos-empty">Nenhum fundo corresponde aos filtros. Tente outra combinação.</p>';
}

async function selecionarFundoGaleria(item, button) {
  try {
    if (fundoUrl) { URL.revokeObjectURL(fundoUrl); fundoUrl = null; }
    fundoVideo?.pause();
    fundoVideo = null;
    fundoAnimado = item.animado || null;
    fundoAnimadoInicio = performance.now();
    if (item.animado) {
      fundo = null;
      fundoGradient = null;
    } else if (item.gradiente) {
      fundo = null;
      fundoGradient = item.gradiente;
    } else {
      fundoGradient = null;
      fundo = await carregarImagem(item.arquivo);
    }
    document.getElementById("videoFundoNome").textContent = item.nome;
    document.querySelectorAll(".video-fundo-card").forEach((card) => card.classList.toggle("is-active", card === button));
    setStatus(item.animado ? `Vídeo sem frase “${item.nome}” aplicado. Edite a frase por cima e exporte.` : `Fundo ${item.nome} aplicado à prévia.`);
    atualizarPrevia();
  } catch (_) {
    setStatus("Não foi possível carregar este fundo local.", true);
  }
}

function escolherFundoAleatorio() {
  const itens = fundosFiltrados();
  if (!itens.length) return;
  const item = itens[Math.floor(Math.random() * itens.length)];
  const button = [...(fundoGaleria?.querySelectorAll(".video-fundo-card") || [])].find((card) => card.dataset.nome === item.nome);
  selecionarFundoGaleria(item, button);
}

function setStatus(message, error = false) {
  status.textContent = message;
  status.classList.toggle("is-error", error);
}

let ultimaImagemCarregadaUrl = "";

function carregarImagem(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    // Sem crossOrigin, a foto de fundo vinda do proxy de imagens (outro
    // domínio) "contamina" o canvas: a prévia aparece, mas o navegador
    // bloqueia captureStream() com "Canvas is not origin-clean" e a
    // exportação do vídeo falha em MP4 e em WebM. O proxy já responde
    // Access-Control-Allow-Origin: *, então pedir a imagem em modo CORS
    // mantém o canvas limpo e gravável.
    if (!/^(blob|data):/i.test(url)) image.crossOrigin = "anonymous";
    image.onload = () => { ultimaImagemCarregadaUrl = url; resolve(image); };
    image.onerror = reject;
    image.src = url;
  });
}

function canvasContaminado() {
  try {
    context.getImageData(0, 0, 1, 1);
    return false;
  } catch (_) {
    return true;
  }
}

// Rede de segurança na exportação: se algum fundo tiver contaminado o
// canvas, recarrega a foto em modo CORS e redesenha antes de gravar.
async function garantirCanvasLimpo() {
  drawTimeline(.4);
  if (!canvasContaminado()) return;
  if (fundo && !fundoVideo && ultimaImagemCarregadaUrl) {
    fundo = await carregarImagem(ultimaImagemCarregadaUrl);
    drawTimeline(.4);
  }
  if (canvasContaminado()) {
    throw new Error("A foto de fundo bloqueou a gravação do vídeo. Escolha outra foto na galeria de fundos e tente de novo.");
  }
}

function prepararUrlFundo(valor = "") {
  const entrada = String(valor || "").trim();
  if (!entrada) return "";
  try {
    const endereco = new URL(entrada, window.location.href);
    if (endereco.protocol !== "https:") return "";
    if (endereco.origin === window.location.origin || /^imagens\/categorias\/[a-z0-9-]+\.png$/i.test(entrada)) return endereco.href;
    const proxyBase = window.location.hostname.endsWith(".vercel.app") ? window.location.origin : "https://frasesdemessiascombr.vercel.app";
    return `${proxyBase}/api/image?url=${encodeURIComponent(endereco.href)}`;
  } catch (_) {
    return "";
  }
}

async function carregarFundo(file) {
  if (fundoUrl) URL.revokeObjectURL(fundoUrl);
  fundoUrl = URL.createObjectURL(file);
  fundoGradient = null;
  fundoAnimado = null;
  document.getElementById("videoFundoNome").textContent = file.name;
  document.querySelectorAll(".video-fundo-card").forEach((card) => card.classList.remove("is-active"));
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
  setStatus(file.type.startsWith("video/") ? "Vídeo sem frase carregado. Ele toca em loop atrás da sua frase." : "Fundo carregado somente neste aparelho.");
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
  atualizarPrevia();
}

function escolherMime(preferido = "webm", comAudio = false) {
  const mp4 = comAudio
    ? ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=h264,aac", "video/mp4;codecs=avc1", "video/mp4"]
    : ["video/mp4;codecs=avc1", "video/mp4", "video/mp4;codecs=avc1.42E01E,mp4a.40.2"];
  const webm = comAudio
    ? ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"]
    : ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"];
  const opcoes = preferido === "mp4" ? [...mp4, ...webm] : [...webm, ...mp4];
  return opcoes.find((tipo) => window.MediaRecorder?.isTypeSupported(tipo)) || "";
}

function suportaMp4Nativo() {
  return Boolean(window.MediaRecorder && ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4;codecs=h264,aac", "video/mp4"].some((tipo) => MediaRecorder.isTypeSupported(tipo)));
}

function obterPerfilExportacao() {
  const memoria = Number(navigator.deviceMemory || 4);
  const bitrateBase = formato === "feed" ? 7_000_000 : 8_000_000;
  const videoBitsPerSecond = memoria <= 2 ? 5_000_000 : memoria <= 4 ? Math.min(bitrateBase, 7_000_000) : bitrateBase;
  return { videoBitsPerSecond, audioBitsPerSecond: 128_000, memoria };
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

// ===== Correção da duração do MP4 nativo, sem conversor =====
// O MediaRecorder do Android grava MP4 fragmentado: mvhd com duração 0 e
// vários moof/mdat. A galeria e o WhatsApp leem o cabeçalho/primeiro
// fragmento e mostram só 3-4 segundos de um vídeo de 15s. A correção
// anterior dependia do FFmpeg.wasm (download de ~31 MB + memória), que
// não completa em todo celular e o arquivo saía cru. Aqui o MP4 é
// reescrito em JavaScript puro: as amostras dos fragmentos viram um
// moov completo (stts/stsz/stsc/co64, mvhd/tkhd/mdhd com a duração
// real) antes de um único mdat (faststart), sem re-codificar nada.
// [inicio-defrag-mp4]
function desfragmentarMp4(buffer) {
  const dados = new Uint8Array(buffer);
  const vista = new DataView(buffer);
  const u32 = (p) => vista.getUint32(p);
  const u64 = (p) => Number(vista.getBigUint64(p));
  const tipoEm = (p) => String.fromCharCode(dados[p], dados[p + 1], dados[p + 2], dados[p + 3]);
  function* caixas(inicio, fim) {
    let p = inicio;
    while (p + 8 <= fim) {
      let tamanho = u32(p);
      const tipo = tipoEm(p + 4);
      let cabecalho = 8;
      if (tamanho === 1) { tamanho = u64(p + 8); cabecalho = 16; }
      else if (tamanho === 0) tamanho = fim - p;
      if (tamanho < cabecalho || p + tamanho > fim) throw new Error(`Caixa ${tipo} inválida no MP4.`);
      yield { tipo, inicio: p, tamanho, corpo: p + cabecalho, fim: p + tamanho };
      p += tamanho;
    }
  }
  const achar = (inicio, fim, tipo) => [...caixas(inicio, fim)].find((c) => c.tipo === tipo) || null;

  const topo = [...caixas(0, dados.length)];
  const ftyp = topo.find((c) => c.tipo === "ftyp");
  const moov = topo.find((c) => c.tipo === "moov");
  const fragmentos = topo.filter((c) => c.tipo === "moof");
  if (!moov) throw new Error("MP4 sem moov.");
  if (!fragmentos.length) {
    // Já é MP4 comum: só aceita se a duração do cabeçalho estiver certa.
    const mvhd = achar(moov.corpo, moov.fim, "mvhd");
    if (mvhd) {
      const versao = dados[mvhd.corpo];
      const escala = versao === 1 ? u32(mvhd.corpo + 20) : u32(mvhd.corpo + 12);
      const duracao = versao === 1 ? u64(mvhd.corpo + 24) : u32(mvhd.corpo + 16);
      if (escala > 0 && duracao > 0) return { buffer, duracaoSegundos: duracao / escala, jaEstavaCerto: true };
    }
    throw new Error("MP4 sem fragmentos e sem duração no cabeçalho.");
  }

  // Trilhas declaradas no moov (codec, escala de tempo, dimensões).
  const trilhas = new Map();
  const trexPadrao = new Map();
  const mvex = achar(moov.corpo, moov.fim, "mvex");
  if (mvex) for (const trex of caixas(mvex.corpo, mvex.fim)) {
    if (trex.tipo !== "trex") continue;
    trexPadrao.set(u32(trex.corpo + 4), {
      descricao: u32(trex.corpo + 8), duracao: u32(trex.corpo + 12),
      tamanho: u32(trex.corpo + 16), flags: u32(trex.corpo + 20)
    });
  }
  for (const trak of caixas(moov.corpo, moov.fim)) {
    if (trak.tipo !== "trak") continue;
    const tkhd = achar(trak.corpo, trak.fim, "tkhd");
    const mdia = achar(trak.corpo, trak.fim, "mdia");
    if (!tkhd || !mdia) continue;
    const versaoTk = dados[tkhd.corpo];
    const id = versaoTk === 1 ? u32(tkhd.corpo + 20) : u32(tkhd.corpo + 12);
    const mdhd = achar(mdia.corpo, mdia.fim, "mdhd");
    const hdlr = achar(mdia.corpo, mdia.fim, "hdlr");
    const minf = achar(mdia.corpo, mdia.fim, "minf");
    if (!mdhd || !hdlr || !minf) continue;
    const versaoMd = dados[mdhd.corpo];
    const escala = versaoMd === 1 ? u32(mdhd.corpo + 20) : u32(mdhd.corpo + 12);
    const stbl = achar(minf.corpo, minf.fim, "stbl");
    const stsd = stbl && achar(stbl.corpo, stbl.fim, "stsd");
    if (!escala || !stsd) continue;
    const cabecalhoMinf = [...caixas(minf.corpo, minf.fim)].find((c) => ["vmhd", "smhd", "nmhd"].includes(c.tipo));
    const dinf = achar(minf.corpo, minf.fim, "dinf");
    trilhas.set(id, {
      id, escala,
      largura: u32(tkhd.fim - 8), altura: u32(tkhd.fim - 4),
      idioma: vista.getUint16(versaoMd === 1 ? mdhd.corpo + 32 : mdhd.corpo + 20),
      hdlr: dados.slice(hdlr.inicio, hdlr.fim),
      cabecalhoMinf: cabecalhoMinf ? dados.slice(cabecalhoMinf.inicio, cabecalhoMinf.fim) : null,
      dinf: dinf ? dados.slice(dinf.inicio, dinf.fim) : null,
      stsd: dados.slice(stsd.inicio, stsd.fim),
      amostras: [], pedacos: [], duracaoUnidades: 0
    });
  }
  if (!trilhas.size) throw new Error("MP4 sem trilhas legíveis.");

  // Amostras de cada fragmento, na ordem em que aparecem no arquivo
  // (mantém o entrelaçamento áudio/vídeo no mdat novo).
  const ordemPedacos = [];
  for (const moof of fragmentos) {
    for (const traf of caixas(moof.corpo, moof.fim)) {
      if (traf.tipo !== "traf") continue;
      const tfhd = achar(traf.corpo, traf.fim, "tfhd");
      if (!tfhd) continue;
      const flagsTf = u32(tfhd.corpo) & 0xffffff;
      let p = tfhd.corpo + 4;
      const id = u32(p); p += 4;
      const trilha = trilhas.get(id);
      if (!trilha) continue;
      const padrao = { ...(trexPadrao.get(id) || { duracao: 0, tamanho: 0, flags: 0 }) };
      let baseDados = null;
      if (flagsTf & 0x000001) { baseDados = u64(p); p += 8; }
      if (flagsTf & 0x000002) p += 4;
      if (flagsTf & 0x000008) { padrao.duracao = u32(p); p += 4; }
      if (flagsTf & 0x000010) { padrao.tamanho = u32(p); p += 4; }
      if (flagsTf & 0x000020) { padrao.flags = u32(p); p += 4; }
      if (baseDados === null) baseDados = (flagsTf & 0x020000) ? moof.inicio : null;
      let cursor = baseDados;
      for (const trun of caixas(traf.corpo, traf.fim)) {
        if (trun.tipo !== "trun") continue;
        const flagsTr = u32(trun.corpo) & 0xffffff;
        let q = trun.corpo + 4;
        const quantidade = u32(q); q += 4;
        let deslocamento = null;
        if (flagsTr & 0x000001) { deslocamento = vista.getInt32(q); q += 4; }
        let flagsPrimeira = null;
        if (flagsTr & 0x000004) { flagsPrimeira = u32(q); q += 4; }
        if (deslocamento !== null && baseDados !== null) cursor = baseDados + deslocamento;
        if (cursor === null) throw new Error("Fragmento sem posição das amostras.");
        const pedaco = { trilha, inicioDados: cursor, amostras: [] };
        for (let i = 0; i < quantidade; i++) {
          const amostra = { duracao: padrao.duracao, tamanho: padrao.tamanho, flags: i === 0 && flagsPrimeira !== null ? flagsPrimeira : padrao.flags, cto: 0 };
          if (flagsTr & 0x000100) { amostra.duracao = u32(q); q += 4; }
          if (flagsTr & 0x000200) { amostra.tamanho = u32(q); q += 4; }
          if (flagsTr & 0x000400) { amostra.flags = u32(q); q += 4; }
          if (flagsTr & 0x000800) { amostra.cto = dados[trun.corpo] === 1 ? vista.getInt32(q) : u32(q); q += 4; }
          amostra.duracao = Math.max(1, amostra.duracao);
          if (!amostra.tamanho || cursor + amostra.tamanho > dados.length) throw new Error("Amostra fora do arquivo.");
          amostra.posicao = cursor;
          cursor += amostra.tamanho;
          pedaco.amostras.push(amostra);
          trilha.amostras.push(amostra);
          trilha.duracaoUnidades += amostra.duracao;
        }
        if (pedaco.amostras.length) { trilha.pedacos.push(pedaco); ordemPedacos.push(pedaco); }
      }
    }
  }
  const listaTrilhas = [...trilhas.values()].filter((t) => t.amostras.length);
  if (!listaTrilhas.length) throw new Error("Nenhuma amostra encontrada nos fragmentos.");
  const duracaoSegundos = Math.max(...listaTrilhas.map((t) => t.duracaoUnidades / t.escala));
  if (!(duracaoSegundos > 0)) throw new Error("Duração calculada inválida.");

  // Montagem das caixas novas.
  const caixa = (tipo, ...partes) => {
    const corpo = partes.reduce((soma, parte) => soma + parte.length, 0);
    const saida = new Uint8Array(8 + corpo);
    new DataView(saida.buffer).setUint32(0, saida.length);
    saida.set([...tipo].map((c) => c.charCodeAt(0)), 4);
    let p = 8;
    for (const parte of partes) { saida.set(parte, p); p += parte.length; }
    return saida;
  };
  const cheia = (versao, flags, tamanhoCorpo) => {
    const corpo = new Uint8Array(tamanhoCorpo);
    corpo[0] = versao;
    corpo[1] = (flags >> 16) & 255; corpo[2] = (flags >> 8) & 255; corpo[3] = flags & 255;
    return corpo;
  };
  const gravar32 = (corpo, posicao, valor) => new DataView(corpo.buffer, corpo.byteOffset).setUint32(posicao, valor >>> 0);
  const agrupar = (valores) => {
    const grupos = [];
    for (const valor of valores) {
      const ultimo = grupos[grupos.length - 1];
      if (ultimo && ultimo.valor === valor) ultimo.quantidade++;
      else grupos.push({ quantidade: 1, valor });
    }
    return grupos;
  };

  const agora = Math.floor(Date.now() / 1000) + 2082844800; // época MP4 (1904)
  const mvhdCorpo = cheia(0, 0, 100);
  gravar32(mvhdCorpo, 4, agora); gravar32(mvhdCorpo, 8, agora);
  gravar32(mvhdCorpo, 12, 1000);
  gravar32(mvhdCorpo, 16, Math.round(duracaoSegundos * 1000));
  gravar32(mvhdCorpo, 20, 0x00010000); // rate 1.0
  mvhdCorpo[24] = 0x01; // volume 1.0
  gravar32(mvhdCorpo, 36, 0x00010000); gravar32(mvhdCorpo, 52, 0x00010000); gravar32(mvhdCorpo, 84, 0x40000000);
  gravar32(mvhdCorpo, 96, Math.max(...listaTrilhas.map((t) => t.id)) + 1);

  // O tamanho do moov depende só das contagens (co64 tem tamanho fixo),
  // então os deslocamentos do mdat são calculados antes de montar.
  const montarTrak = (trilha, deslocamentos) => {
    const tkhdCorpo = cheia(0, 3, 84);
    gravar32(tkhdCorpo, 4, agora); gravar32(tkhdCorpo, 8, agora);
    gravar32(tkhdCorpo, 12, trilha.id);
    gravar32(tkhdCorpo, 20, Math.round(trilha.duracaoUnidades / trilha.escala * 1000));
    gravar32(tkhdCorpo, 40, 0x00010000); gravar32(tkhdCorpo, 56, 0x00010000); gravar32(tkhdCorpo, 72, 0x40000000);
    gravar32(tkhdCorpo, 76, trilha.largura); gravar32(tkhdCorpo, 80, trilha.altura);
    const mdhdCorpo = cheia(0, 0, 24);
    gravar32(mdhdCorpo, 4, agora); gravar32(mdhdCorpo, 8, agora);
    gravar32(mdhdCorpo, 12, trilha.escala);
    gravar32(mdhdCorpo, 16, trilha.duracaoUnidades);
    new DataView(mdhdCorpo.buffer).setUint16(20, trilha.idioma || 0x55c4);
    const tabela = (tipo, entradas, bytesPorEntrada, gravar) => {
      const corpo = cheia(0, 0, 8 + entradas.length * bytesPorEntrada);
      gravar32(corpo, 4, entradas.length);
      entradas.forEach((entrada, i) => gravar(corpo, 8 + i * bytesPorEntrada, entrada));
      return caixa(tipo, corpo);
    };
    const stts = tabela("stts", agrupar(trilha.amostras.map((a) => a.duracao)), 8, (c, p, e) => { gravar32(c, p, e.quantidade); gravar32(c, p + 4, e.valor); });
    const temCto = trilha.amostras.some((a) => a.cto !== 0);
    const ctts = temCto ? tabela("ctts", agrupar(trilha.amostras.map((a) => a.cto)), 8, (c, p, e) => { gravar32(c, p, e.quantidade); gravar32(c, p + 4, e.valor); }) : null;
    if (ctts) ctts[8] = 1; // versão 1: deslocamentos com sinal
    const sincronas = trilha.amostras.map((a, i) => ((a.flags & 0x00010000) ? 0 : i + 1)).filter(Boolean);
    const stss = sincronas.length && sincronas.length < trilha.amostras.length
      ? tabela("stss", sincronas, 4, (c, p, e) => gravar32(c, p, e)) : null;
    const stscEntradas = [];
    trilha.pedacos.forEach((pedaco, i) => {
      const ultimo = stscEntradas[stscEntradas.length - 1];
      if (!ultimo || ultimo.porPedaco !== pedaco.amostras.length) stscEntradas.push({ primeiro: i + 1, porPedaco: pedaco.amostras.length });
    });
    const stsc = tabela("stsc", stscEntradas, 12, (c, p, e) => { gravar32(c, p, e.primeiro); gravar32(c, p + 4, e.porPedaco); gravar32(c, p + 8, 1); });
    const stszCorpo = cheia(0, 0, 12 + trilha.amostras.length * 4);
    gravar32(stszCorpo, 8, trilha.amostras.length);
    trilha.amostras.forEach((a, i) => gravar32(stszCorpo, 12 + i * 4, a.tamanho));
    const co64Corpo = cheia(0, 0, 8 + trilha.pedacos.length * 8);
    gravar32(co64Corpo, 4, trilha.pedacos.length);
    trilha.pedacos.forEach((pedaco, i) => {
      new DataView(co64Corpo.buffer).setBigUint64(8 + i * 8, BigInt(deslocamentos.get(pedaco) || 0));
    });
    const stbl = caixa("stbl", trilha.stsd, stts, ...(ctts ? [ctts] : []), ...(stss ? [stss] : []), stsc, caixa("stsz", stszCorpo), caixa("co64", co64Corpo));
    const minf = caixa("minf", ...(trilha.cabecalhoMinf ? [trilha.cabecalhoMinf] : []), ...(trilha.dinf ? [trilha.dinf] : []), stbl);
    const mdia = caixa("mdia", caixa("mdhd", mdhdCorpo), trilha.hdlr, minf);
    return caixa("trak", caixa("tkhd", tkhdCorpo), mdia);
  };

  const ftypNovo = ftyp ? dados.slice(ftyp.inicio, ftyp.fim) : caixa("ftyp", new TextEncoder().encode("isom"), new Uint8Array([0, 0, 2, 0]), new TextEncoder().encode("isomiso2avc1mp41"));
  const moovProvisorio = caixa("moov", caixa("mvhd", mvhdCorpo), ...listaTrilhas.map((t) => montarTrak(t, new Map())));
  const inicioMdat = ftypNovo.length + moovProvisorio.length + 8;
  const deslocamentos = new Map();
  let cursorSaida = inicioMdat;
  for (const pedaco of ordemPedacos) {
    deslocamentos.set(pedaco, cursorSaida);
    cursorSaida += pedaco.amostras.reduce((soma, a) => soma + a.tamanho, 0);
  }
  const moovNovo = caixa("moov", caixa("mvhd", mvhdCorpo), ...listaTrilhas.map((t) => montarTrak(t, deslocamentos)));
  if (moovNovo.length !== moovProvisorio.length) throw new Error("Tamanho do moov mudou na montagem.");
  const totalDados = cursorSaida - inicioMdat;
  const saida = new Uint8Array(inicioMdat + totalDados);
  saida.set(ftypNovo, 0);
  saida.set(moovNovo, ftypNovo.length);
  const vistaSaida = new DataView(saida.buffer);
  vistaSaida.setUint32(ftypNovo.length + moovNovo.length, 8 + totalDados);
  saida.set([109, 100, 97, 116], ftypNovo.length + moovNovo.length + 4); // "mdat"
  for (const pedaco of ordemPedacos) {
    let destino = deslocamentos.get(pedaco);
    for (const amostra of pedaco.amostras) {
      saida.set(dados.subarray(amostra.posicao, amostra.posicao + amostra.tamanho), destino);
      destino += amostra.tamanho;
    }
  }
  return { buffer: saida.buffer, duracaoSegundos, jaEstavaCerto: false };
}
// [fim-defrag-mp4]


async function converterWebmParaMp4(webmBlob, duracaoSegundos = 0) {
  const entradaMp4 = webmBlob.type.includes("mp4");
  if (entradaMp4) {
    // Primeiro caminho, sem conversor: reescreve o MP4 fragmentado em
    // JavaScript puro. O FFmpeg.wasm não completava no celular (download
    // grande + memória) e o arquivo saía cru, com 3-4s na galeria.
    try {
      setStatus("Ajustando a duração do MP4...");
      const corrigido = desfragmentarMp4(await webmBlob.arrayBuffer());
      return { blob: new Blob([corrigido.buffer], { type: "video/mp4" }), duracaoSegundos: corrigido.duracaoSegundos };
    } catch (erroDefrag) {
      console.warn("Correção da duração em JavaScript falhou; tentando o conversor.", erroDefrag);
    }
  }
  setStatus("Carregando conversor MP4 no navegador...", false);
  const ffmpeg = await carregarConversorMp4();
  const baseName = `frases-${Date.now()}`;
  const inputName = `${baseName}.${entradaMp4 ? "mp4" : "webm"}`;
  const outputName = `${baseName}.mp4`;
  const { fetchFile } = await import("https://cdn.jsdelivr.net/npm/@ffmpeg/util@0.12.1/+esm");
  const progresso = ({ progress }) => setStatus(`Convertendo para MP4... ${Math.round(Math.max(0, Math.min(1, progress)) * 100)}%`);
  ffmpeg.on("progress", progresso);
  const executar = async (argumentos) => {
    const codigo = await ffmpeg.exec([...argumentos, outputName]);
    if (codigo !== 0) throw new Error(`Conversor retornou código ${codigo}.`);
    const data = await ffmpeg.readFile(outputName);
    if (!data?.length || data.length < 1024) throw new Error("Conversor gerou arquivo vazio.");
    return new Blob([data.buffer], { type: "video/mp4" });
  };
  try {
    await ffmpeg.writeFile(inputName, await fetchFile(webmBlob));
    if (entradaMp4) {
      // O MP4 nativo do Android vem fragmentado (mvhd com duração 0) e a
      // galeria/WhatsApp mostra só o primeiro fragmento (~3s). Reembalar
      // sem re-codificar (-c copy) grava a duração real no cabeçalho em
      // menos de um segundo e sem estourar a memória do celular, que era
      // o que fazia a re-codificação completa falhar em silêncio.
      setStatus("Ajustando a duração do MP4...");
      try {
        return { blob: await executar(["-fflags", "+genpts", "-i", inputName, "-map", "0:v:0", "-map", "0:a:0?", "-c", "copy", "-movflags", "+faststart"]), duracaoSegundos };
      } catch (erroRemux) {
        console.warn("Remux MP4 falhou; tentando re-codificar.", erroRemux);
        await ffmpeg.deleteFile(outputName).catch(() => {});
      }
    }
    const argumentos = ["-fflags", "+genpts", "-i", inputName, "-map", "0:v:0", "-map", "0:a:0?", "-c:v", "libx264", "-preset", "ultrafast", "-crf", "23", "-threads", "1", "-pix_fmt", "yuv420p", "-profile:v", "high", "-level", "4.1", "-r", "30", "-fps_mode", "cfr", "-c:a", "aac", "-b:a", "128k", "-ar", "44100", "-ac", "2", "-movflags", "+faststart"];
    if (Number.isFinite(Number(duracaoSegundos)) && Number(duracaoSegundos) > 0) argumentos.push("-t", String(Number(duracaoSegundos)));
    return { blob: await executar(argumentos), duracaoSegundos };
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

// ===== Voz lendo a frase =====
// A narração vem como MP3 do proxy /api/voz (voz em português, gratuita),
// porque a voz do próprio aparelho (speechSynthesis) não pode ser gravada
// dentro do vídeo exportado. Com o arquivo em mãos, a voz entra na prévia
// e é mixada na gravação, junto com a música mais baixinha ao fundo.
const cacheVoz = new Map();
let previewAudioContext = null;

// Cada voz combina o gênero do serviço gratuito com tom (pitch), ritmo
// (rate) e um ajuste fino de altura na reprodução (detune, em cents),
// para as opções soarem diferentes de verdade na prévia e no vídeo.
const VOZES = {
  "feminina": { genero: "female", pitch: 0.5, rate: 0.5, detune: 0 },
  "feminina-suave": { genero: "female", pitch: 0.42, rate: 0.42, detune: -150 },
  "feminina-jovem": { genero: "female", pitch: 0.68, rate: 0.56, detune: 250 },
  "masculina": { genero: "male", pitch: 0.5, rate: 0.5, detune: 0 },
  "masculina-grave": { genero: "male", pitch: 0.34, rate: 0.44, detune: -300 },
  "masculina-jovem": { genero: "male", pitch: 0.62, rate: 0.56, detune: 200 },
  "narrador": { genero: "male", pitch: 0.4, rate: 0.38, detune: -200 },
  "infantil": { genero: "female", pitch: 0.85, rate: 0.55, detune: 500 },
};

function vozEscolhida() {
  return VOZES[vozSelect?.value] || null;
}

function vozLigada() {
  return Boolean(vozEscolhida());
}

function generoVoz() {
  return vozEscolhida()?.genero || "female";
}

function dividirTextoVoz(texto, limite = 180) {
  const partes = [];
  let resto = textoLimpo(texto, 220);
  while (resto.length > limite) {
    let corte = resto.lastIndexOf(" ", limite);
    if (corte < 40) corte = limite;
    partes.push(resto.slice(0, corte).trim());
    resto = resto.slice(corte).trim();
  }
  if (resto) partes.push(resto);
  return partes;
}

async function baixarParteVoz(parte, voz) {
  const proxyBase = window.location.hostname.endsWith(".vercel.app") ? window.location.origin : "https://frasesdemessiascombr.vercel.app";
  const ttsGoogle = `https://translate.google.com/translate_tts?ie=UTF-8&tl=pt-BR&client=tw-ob&q=${encodeURIComponent(parte)}`;
  // Primeiro a voz escolhida (feminina ou masculina) no serviço gratuito;
  // se ele não responder, os caminhos reserva buscam a voz em português
  // do site e a do Google, para o vídeo nunca ficar sem narração.
  const enderecos = [
    `https://code.responsivevoice.org/getvoice.php?t=${encodeURIComponent(parte)}&tl=pt-BR&sv=g1&vn=&pitch=${voz.pitch}&rate=${voz.rate}&vol=1&gender=${voz.genero}`,
    `${proxyBase}/api/voz?texto=${encodeURIComponent(parte)}`,
    `https://api.allorigins.win/raw?url=${encodeURIComponent(ttsGoogle)}`,
  ];
  for (const endereco of enderecos) {
    try {
      const resposta = await fetch(endereco, { mode: "cors" });
      const tipo = resposta.headers.get("content-type") || "";
      if (resposta.ok && tipo.toLowerCase().startsWith("audio/")) {
        return await resposta.arrayBuffer();
      }
    } catch (erro) {
      // Tenta o próximo endereço; o erro só aparece se todos falharem.
    }
  }
  throw new Error("A voz não pôde ser gerada agora.");
}

function buscarAudioVoz(texto) {
  const voz = vozEscolhida() || VOZES.feminina;
  const chave = `${vozSelect?.value || "feminina"}:${texto}`;
  if (!cacheVoz.has(chave)) {
    const promessa = (async () => {
      const buffers = [];
      for (const parte of dividirTextoVoz(texto)) {
        buffers.push(await baixarParteVoz(parte, voz));
      }
      return buffers;
    })().catch((erro) => {
      cacheVoz.delete(chave);
      throw erro;
    });
    cacheVoz.set(chave, promessa);
  }
  return cacheVoz.get(chave);
}

// Devolve, por cena, os trechos de áudio já decodificados e a duração total
// da leitura daquela cena. syncFirstScene garante a frase atual na cena 1.
async function prepararNarracao(audioContext) {
  syncFirstScene();
  const narracoes = [];
  for (const cena of cenas) {
    const buffers = [];
    let duracaoCena = 0;
    for (const dados of await buscarAudioVoz(sceneText(cena))) {
      // decodeAudioData consome o ArrayBuffer; a cópia preserva o cache.
      const buffer = await audioContext.decodeAudioData(dados.slice(0));
      buffers.push(buffer);
      duracaoCena += buffer.duration;
    }
    narracoes.push({ buffers, duracao: duracaoCena });
  }
  return narracoes;
}

// Agenda a leitura de cada cena no começo da sua parte do vídeo.
function agendarNarracao(audioContext, narracoes, destinos, inicio, duracaoTotal) {
  const fatia = duracaoTotal / Math.max(1, narracoes.length);
  narracoes.forEach((narracao, indice) => {
    let quando = inicio + indice * fatia + .4;
    narracao.buffers.forEach((buffer) => {
      const fonteAudio = audioContext.createBufferSource();
      fonteAudio.buffer = buffer;
      if (fonteAudio.detune) fonteAudio.detune.value = vozEscolhida()?.detune || 0;
      destinos.forEach((destino) => fonteAudio.connect(destino));
      fonteAudio.start(quando);
      quando += buffer.duration;
    });
  });
}

function pararVozPrevia() {
  previewAudioContext?.close().catch(() => {});
  previewAudioContext = null;
}

async function ouvirVoz() {
  if (previewAudioContext) {
    pararVozPrevia();
    if (ouvirVozBtn) ouvirVozBtn.textContent = "▶ Ouvir a voz";
    return;
  }
  try {
    if (ouvirVozBtn) { ouvirVozBtn.disabled = true; ouvirVozBtn.textContent = "Gerando a voz..."; }
    previewAudioContext = new AudioContext();
    const narracoes = await prepararNarracao(previewAudioContext);
    await previewAudioContext.resume();
    agendarNarracao(previewAudioContext, narracoes, [previewAudioContext.destination], previewAudioContext.currentTime, narracoes.reduce((total, n) => total + n.duracao + .8, 0));
    if (vozStatus) vozStatus.textContent = "É assim que a voz lê a sua frase.";
    if (ouvirVozBtn) ouvirVozBtn.textContent = "■ Parar a voz";
    const totalMs = narracoes.reduce((total, n) => total + n.duracao + .8, 0) * 1000 + 600;
    window.setTimeout(() => {
      if (!previewPlaying) pararVozPrevia();
      if (ouvirVozBtn) ouvirVozBtn.textContent = "▶ Ouvir a voz";
    }, totalMs);
  } catch (erro) {
    console.error("Erro ao gerar a voz:", erro);
    pararVozPrevia();
    if (vozStatus) vozStatus.textContent = "Não foi possível gerar a voz agora. Confira a internet e tente de novo.";
    if (ouvirVozBtn) ouvirVozBtn.textContent = "▶ Ouvir a voz";
  } finally {
    if (ouvirVozBtn) ouvirVozBtn.disabled = false;
  }
}

async function exportarVideo() {
  if (!window.MediaRecorder || !canvas.captureStream) {
    setStatus("Seu navegador não oferece exportação de vídeo local. Tente Chrome ou Safari atualizado.", true);
    return;
  }
  let seconds = Number(duracao.value);
  const solicitado = formatoExportacao?.value === "mp4" ? "mp4" : "webm";
  exportar.disabled = true;
  reproduzir.disabled = true;
  setStatus(vozLigada() ? "Gerando a voz que lê a frase..." : `Renderizando ${cenas.length} ${cenas.length === 1 ? "cena" : "cenas"} no aparelho...`);
  let audioContext;
  let audioElement;
  let audioUrl;
  let videoStream;
  let stream;
  let narracoes = [];
  let avisoVoz = "";
  try {
    if (fundoVideo) { fundoVideo.currentTime = 0; await fundoVideo.play().catch(() => {}); }
    if (fundoAnimado) fundoAnimadoInicio = performance.now();
    await garantirCanvasLimpo();
    if (musicaFile || vozLigada()) audioContext = new AudioContext();
    if (vozLigada()) {
      try {
        narracoes = await prepararNarracao(audioContext);
        const leituraMaisLonga = Math.max(...narracoes.map((n) => n.duracao));
        const necessario = Math.ceil((leituraMaisLonga + 1.2) * cenas.length);
        if (necessario > seconds) {
          seconds = Math.min(60, necessario);
          avisoVoz = ` A duração foi ajustada para ${seconds}s para a voz caber inteira.`;
        }
      } catch (erroVoz) {
        // Nunca perder o vídeo por causa da voz: exporta sem narração e avisa.
        console.error("Voz indisponível; exportando sem narração.", erroVoz);
        narracoes = [];
        avisoVoz = " A voz não pôde ser gerada agora, então o vídeo saiu sem narração.";
      }
    }
    const temAudio = Boolean(musicaFile || narracoes.length);
    const mime = escolherMime(solicitado, temAudio);
    if (!mime) { setStatus("Este navegador não encontrou um formato de vídeo compatível.", true); return; }
    setStatus(`Renderizando ${cenas.length} ${cenas.length === 1 ? "cena" : "cenas"} no aparelho...`);
    const perfil = obterPerfilExportacao();
    videoStream = canvas.captureStream(30);
    stream = videoStream;
    let destination;
    if (temAudio) {
      destination = audioContext.createMediaStreamDestination();
      stream = new MediaStream([...videoStream.getVideoTracks(), ...destination.stream.getAudioTracks()]);
      await audioContext.resume();
    }
    if (musicaFile) {
      audioUrl = URL.createObjectURL(musicaFile);
      audioElement = new Audio(audioUrl);
      audioElement.loop = true;
      audioElement.crossOrigin = "anonymous";
      const source = audioContext.createMediaElementSource(audioElement);
      const ganhoMusica = audioContext.createGain();
      ganhoMusica.gain.value = narracoes.length ? .3 : 1;
      source.connect(ganhoMusica);
      ganhoMusica.connect(destination);
      ganhoMusica.connect(audioContext.destination);
      await audioElement.play();
    }
    const chunks = [];
    let recorder;
    try {
      recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: perfil.videoBitsPerSecond, ...(temAudio ? { audioBitsPerSecond: perfil.audioBitsPerSecond } : {}) });
    } catch (_) {
      try {
        recorder = new MediaRecorder(stream, { mimeType: mime });
      } catch (_) {
        recorder = new MediaRecorder(stream);
      }
    }
    const done = new Promise((resolve, reject) => {
      recorder.ondataavailable = (event) => event.data.size && chunks.push(event.data);
      recorder.onerror = () => reject(new Error("Falha no gravador local."));
      recorder.onstop = resolve;
    });
    const started = performance.now();
    const draw = () => {
      const elapsed = (performance.now() - started) / 1000;
      drawTimeline(Math.min(1, elapsed / seconds));
      if (elapsed < seconds) requestAnimationFrame(draw);
    };
    if (narracoes.length) {
      const ganhoVoz = audioContext.createGain();
      ganhoVoz.gain.value = 1;
      ganhoVoz.connect(destination);
      ganhoVoz.connect(audioContext.destination);
      agendarNarracao(audioContext, narracoes, [ganhoVoz], audioContext.currentTime, seconds);
    }
    recorder.start(1000);
    draw();
    await new Promise((resolve) => setTimeout(resolve, seconds * 1000 + 350));
    drawTimeline(1);
    if (recorder.state !== "inactive") recorder.stop();
    await done;
    let blob = new Blob(chunks, { type: mime });
    let extensao = mime.startsWith("video/mp4") ? "mp4" : "webm";
    let avisoConversao = "";
    if (solicitado === "mp4") {
      // Sempre normalizar: o MP4 gravado direto pelo aparelho pode vir com
      // a marca de tempo errada e os players mostram só poucos segundos.
      // A conversão fixa 30 FPS e a duração escolhida; se falhar, entrega
      // o arquivo original para o vídeo nunca se perder.
      try {
        const convertido = await converterWebmParaMp4(blob, seconds);
        blob = convertido.blob;
        extensao = "mp4";
        if (convertido.duracaoSegundos > 0) avisoConversao = ` Duração final do arquivo: ${Math.round(convertido.duracaoSegundos)}s.`;
      } catch (erroConversao) {
        console.error("Conversão para MP4 falhou; entregando o original.", erroConversao);
        avisoConversao = extensao !== "mp4"
          ? " O MP4 não converteu neste aparelho, então baixei em WebM para você não perder o vídeo."
          : " Não consegui ajustar a duração neste aparelho, então baixei o arquivo original: se a galeria mostrar poucos segundos, tente exportar de novo.";
        if (erroConversao?.message) avisoConversao += ` (${erroConversao.message})`;
      }
    }
    ultimoVideoNome = `frases-de-messias-${formato}-${Date.now()}.${extensao}`;
    ultimoVideoBlob = blob;
    baixarBlob(blob, ultimoVideoNome);
    salvarVideoParaPublicacao(blob, ultimoVideoNome).catch((erroSalvar) => console.warn("Não foi possível guardar o vídeo para publicação.", erroSalvar));
    if (compartilhar) compartilhar.disabled = false;
    if (publicarFeed) publicarFeed.hidden = false;
    setStatus(`Vídeo ${extensao.toUpperCase()} pronto em 30 FPS. O download foi iniciado. Toque em Compartilhar para enviar às redes sociais.${avisoConversao}${avisoVoz}`);
    chunks.length = 0;
  } catch (error) {
    console.error(error);
    if (/origin-clean|tainted|insecure/i.test(error?.message || "")) {
      // Trocar para WebM não resolve: os dois formatos gravam do mesmo canvas.
      setStatus("A foto de fundo bloqueou a gravação do vídeo. Escolha outra foto na galeria de fundos e tente de novo.", true);
    } else {
      const detalhe = error?.message ? ` (${error.message})` : "";
      setStatus(`Não foi possível exportar agora.${detalhe} Tente de novo ou escolha WebM.`, true);
    }
  } finally {
    audioElement?.pause();
    audioContext?.close();
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    stream?.getTracks().forEach((track) => track.stop());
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

async function alternarPreview() {
  if (previewPlaying) {
    previewPlaying = false;
    cancelAnimationFrame(previewFrame);
    pararVozPrevia();
    reproduzir.textContent = "Reproduzir";
    atualizarPrevia();
    return;
  }
  let duracaoPrevia = Number(duracao.value);
  let narracoes = [];
  if (vozLigada()) {
    try {
      reproduzir.disabled = true;
      reproduzir.textContent = "Gerando a voz...";
      pararVozPrevia();
      previewAudioContext = new AudioContext();
      narracoes = await prepararNarracao(previewAudioContext);
      const leituraMaisLonga = Math.max(...narracoes.map((n) => n.duracao));
      duracaoPrevia = Math.min(60, Math.max(duracaoPrevia, Math.ceil((leituraMaisLonga + 1.2) * cenas.length)));
    } catch (erroVoz) {
      console.error("Voz indisponível na prévia.", erroVoz);
      pararVozPrevia();
      narracoes = [];
      setStatus("A voz não pôde ser gerada agora; a prévia vai sem narração.", true);
    } finally {
      reproduzir.disabled = false;
    }
  }
  previewPlaying = true;
  previewStart = performance.now();
  reproduzir.textContent = "■ Parar prévia";
  if (narracoes.length && previewAudioContext) {
    await previewAudioContext.resume().catch(() => {});
    agendarNarracao(previewAudioContext, narracoes, [previewAudioContext.destination], previewAudioContext.currentTime, duracaoPrevia);
  }
  const loop = () => {
    const progress = (performance.now() - previewStart) / 1000 / duracaoPrevia;
    if (progress >= 1 || !previewPlaying) {
      previewPlaying = false;
      pararVozPrevia();
      reproduzir.textContent = "Reproduzir";
      drawTimeline(.4);
      return;
    }
    drawTimeline(progress);
    previewFrame = requestAnimationFrame(loop);
  };
  loop();
}

function aplicarPresetPro(nome) {
  const preset = PRESETS_PRO[nome];
  if (!preset) return;
  template = preset.template;
  fonteAtual = preset.font;
  animacaoAtual = preset.animation;
  transitionAtual = preset.transition;
  alinhamentoAtual = preset.align;
  posicaoAtual = preset.position;
  sombraAtual = preset.shadow;
  textoEstiloAtual = preset.textStyle || "sombra";
  saidaAtual = preset.exit || "fade-up";
  document.querySelectorAll("[data-template]").forEach((item) => { const active = item.dataset.template === template; item.classList.toggle("is-active", active); item.setAttribute("aria-pressed", String(active)); });
  if (fonte) fonte.value = fonteAtual;
  if (animacao) animacao.value = animacaoAtual;
  if (transicao) transicao.value = transitionAtual;
  if (alinhamento) alinhamento.value = alinhamentoAtual;
  if (posicao) posicao.value = Math.round(posicaoAtual * 100);
  if (sombra) sombra.value = Math.round(sombraAtual * 100);
  if (textoEstilo) textoEstilo.value = textoEstiloAtual;
  if (saidaTexto) saidaTexto.value = saidaAtual;
  
// BUSCA DE VÍDEO SEM FRASE — Pixabay via proxy (chave no servidor) com
// reserva Wikimedia Commons sem chave, direto do navegador.
const buscaVideoInput = document.getElementById("buscaVideoOnline");
const buscaVideoBtn = document.getElementById("buscarVideoOnlineBtn");
const buscaVideoStatus = document.getElementById("buscaVideoStatus");
const buscaVideoResultados = document.getElementById("buscaVideoResultados");
const API_VIDEOS_BASE = window.location.hostname.endsWith(".vercel.app") ? window.location.origin : "https://frasesdemessiascombr.vercel.app";

function escaparHtml(texto) {
  return String(texto || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

async function buscarVideosPixabay(termo) {
  const resposta = await fetch(`${API_VIDEOS_BASE}/api/buscar-videos?q=${encodeURIComponent(termo)}`);
  const dados = await resposta.json().catch(() => ({}));
  if (resposta.status === 503 && dados.semChave) return null; // usa a reserva
  if (!resposta.ok) throw new Error(dados.error || "A busca não respondeu agora.");
  return dados.videos || [];
}

async function buscarVideosWikimedia(termo) {
  const params = new URLSearchParams({
    action: "query", format: "json", formatversion: "2", origin: "*",
    generator: "search", gsrnamespace: "6", gsrlimit: "24",
    gsrsearch: `filetype:video ${termo}`,
    prop: "imageinfo", iiprop: "url|size|mime|extmetadata", iiurlwidth: "400",
    iiextmetadatafilter: "LicenseShortName|Artist"
  });
  const resposta = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
  if (!resposta.ok) throw new Error("A busca não respondeu agora.");
  const dados = await resposta.json();
  const paginas = dados.query?.pages || [];
  return paginas.map((pagina) => {
    const info = pagina.imageinfo?.[0] || {};
    const meta = info.extmetadata || {};
    const licenca = meta.LicenseShortName?.value || "";
    const autor = (meta.Artist?.value || "").replace(/<[^>]*>/g, "").trim();
    return {
      id: pagina.pageid,
      titulo: (pagina.title || "Vídeo sem frase").replace(/^File:/, "").replace(/\.[a-z0-9]+$/i, ""),
      miniatura: info.thumburl || "",
      url: info.url || "",
      largura: info.width || 0,
      altura: info.height || 0,
      tamanho: info.size || 0,
      mime: info.mime || "",
      autor,
      licenca,
      pagina: info.descriptionurl || "",
      fonte: "Wikimedia Commons"
    };
  }).filter((v) => v.url
    && /video\/(webm|mp4)/.test(v.mime)
    && v.tamanho > 0 && v.tamanho <= 45 * 1024 * 1024
    && !/NC|ND/i.test(v.licenca)
    && v.largura >= 480)
    .slice(0, 12);
}

function renderizarResultadosVideo(videos, fonte) {
  buscaVideoResultados.replaceChildren();
  videos.forEach((video) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "video-fundo-card";
    const credito = [video.autor, video.licenca].filter(Boolean).join(" · ");
    button.innerHTML = `${video.miniatura ? `<img src="${escaparHtml(video.miniatura)}" alt="" loading="lazy">` : '<span class="video-fundo-gradient" aria-hidden="true"></span>'}<em class="video-fundo-badge">▶ ${escaparHtml(video.fonte)}</em><span>${escaparHtml(video.titulo)}</span><small>${escaparHtml(credito || "grátis · edite sua frase")}</small>`;
    button.addEventListener("click", () => aplicarVideoOnline(video, button));
    buscaVideoResultados.appendChild(button);
  });
  buscaVideoStatus.textContent = videos.length
    ? `${videos.length} vídeos sem frase do ${fonte}. Toque num deles para usar como fundo e editar sua frase por cima.`
    : "Nenhum vídeo encontrado para essa busca. Tente outra palavra, como mar, nuvens ou flores — os fundos animados abaixo continuam disponíveis.";
}

async function buscarVideosOnline(termoBruto) {
  const termo = textoLimpo(termoBruto ?? buscaVideoInput?.value, 80);
  if (!termo) { buscaVideoStatus.textContent = "Digite o que você procura, como amanhecer, mar ou nuvens."; return; }
  buscaVideoBtn.disabled = true;
  buscaVideoStatus.textContent = `Buscando vídeos de “${termo}”...`;
  try {
    let videos = await buscarVideosPixabay(termo);
    let fonte = "Pixabay";
    if (videos === null) {
      videos = await buscarVideosWikimedia(termo);
      fonte = "Wikimedia Commons";
    }
    renderizarResultadosVideo(videos, fonte);
  } catch (erro) {
    buscaVideoResultados.replaceChildren();
    buscaVideoStatus.textContent = `${erro.message || "Não foi possível buscar agora."} Os fundos animados abaixo continuam disponíveis.`;
  } finally {
    buscaVideoBtn.disabled = false;
  }
}

async function aplicarVideoOnline(video, button) {
  try {
    setStatus(`Carregando o vídeo “${video.titulo}”...`);
    // Passa pelo proxy para o canvas ficar limpo e a exportação funcionar.
    const resposta = await fetch(`${API_VIDEOS_BASE}/api/buscar-videos?arquivo=${encodeURIComponent(video.url)}`);
    if (!resposta.ok) throw new Error("proxy");
    const blob = await resposta.blob();
    const arquivo = new File([blob], "fundo-video.mp4", { type: blob.type || "video/mp4" });
    await carregarFundo(arquivo);
    document.getElementById("videoFundoNome").textContent = `${video.titulo} (${video.fonte}${video.autor ? ` · ${video.autor}` : ""})`;
    document.querySelectorAll(".video-fundo-card").forEach((card) => card.classList.toggle("is-active", card === button));
    setStatus(`Vídeo sem frase do ${video.fonte} aplicado${video.autor ? ` (autor: ${video.autor}${video.licenca ? `, ${video.licenca}` : ""})` : ""}. Edite a frase por cima e exporte.`);
  } catch (_) {
    setStatus("Não foi possível carregar este vídeo agora. Tente outro resultado ou um fundo animado abaixo.", true);
  }
}

buscaVideoBtn?.addEventListener("click", () => buscarVideosOnline());
buscaVideoInput?.addEventListener("keydown", (event) => { if (event.key === "Enter") { event.preventDefault(); buscarVideosOnline(); } });
document.querySelectorAll("[data-busca-video]").forEach((chip) => chip.addEventListener("click", () => {
  if (buscaVideoInput) buscaVideoInput.value = chip.textContent.trim();
  buscarVideosOnline(chip.dataset.buscaVideo);
}));

document.querySelectorAll("[data-pro-preset]").forEach((item) => item.classList.toggle("is-active", item.dataset.proPreset === nome));
  atualizarPrevia();
  setStatus(`Preset ${nome === "cafe" ? "Café editorial" : nome === "fe" ? "Fé serena" : nome === "cinema" ? "Cinema dourado" : "Neon moderno"} aplicado.`);
}

function atualizarControlesPro() {
  if (posicaoValor) posicaoValor.textContent = `${Math.round(posicaoAtual * 100)}%`;
  if (sombraValor) sombraValor.textContent = `${Math.round(sombraAtual * 100)}%`;
  if (tamanhoTextoValor) tamanhoTextoValor.textContent = Math.round(tamanhoTextoAtual);
  if (espacamentoValor) espacamentoValor.textContent = `${Math.round(espacamentoAtual * 100)}%`;
}

document.querySelectorAll("[data-pro-preset]").forEach((button) => button.addEventListener("click", () => aplicarPresetPro(button.dataset.proPreset)));
document.querySelectorAll("[data-format]").forEach((button) => button.addEventListener("click", () => escolherFormato(button)));
document.querySelectorAll("[data-template]").forEach((button) => button.addEventListener("click", () => escolherTemplate(button)));
frase.addEventListener("input", () => { syncFirstScene(); atualizarPrevia(); });
autor.addEventListener("input", () => { syncFirstScene(); atualizarPrevia(); });
duracao.addEventListener("input", atualizarPrevia);
animacao.addEventListener("change", () => { animacaoAtual = animacao.value; atualizarPrevia(); });
fonte?.addEventListener("change", () => { fonteAtual = fonte.value; atualizarPrevia(); });
alinhamento?.addEventListener("change", () => { alinhamentoAtual = alinhamento.value; atualizarPrevia(); });
posicao?.addEventListener("input", () => { posicaoAtual = Number(posicao.value) / 100; atualizarControlesPro(); atualizarPrevia(); });
sombra?.addEventListener("input", () => { sombraAtual = Number(sombra.value) / 100; atualizarControlesPro(); atualizarPrevia(); });
textoEstilo?.addEventListener("change", () => { textoEstiloAtual = textoEstilo.value; atualizarPrevia(); });
tamanhoTexto?.addEventListener("input", () => { tamanhoTextoAtual = Number(tamanhoTexto.value); atualizarControlesPro(); atualizarPrevia(); });
espacamentoTexto?.addEventListener("input", () => { espacamentoAtual = Number(espacamentoTexto.value) / 100; atualizarControlesPro(); atualizarPrevia(); });
saidaTexto?.addEventListener("change", () => { saidaAtual = saidaTexto.value; atualizarPrevia(); });
transicao?.addEventListener("change", () => { transitionAtual = transicao.value; atualizarPrevia(); });
formatoExportacao?.addEventListener("change", atualizarFormatoExportacao);
novaCenaBtn?.addEventListener("click", () => { cenas.push({ id: nextSceneId++, quote: "", author: "— Messias" }); renderCenas(); atualizarPrevia(); setStatus("Nova cena adicionada à timeline."); });
fundoInput.addEventListener("change", () => fundoInput.files[0] && carregarFundo(fundoInput.files[0]));
[fundoFiltro, fundoEstilo, fundoOrientacao, fundoClima].forEach((controle) => controle?.addEventListener("change", renderizarGaleriaFundos));
fundoBusca?.addEventListener("input", renderizarGaleriaFundos);
fundoAleatorio?.addEventListener("click", escolherFundoAleatorio);
musicaInput.addEventListener("change", () => { musicaFile = musicaInput.files[0] || null; document.getElementById("videoMusicaNome").textContent = musicaFile ? musicaFile.name : "Sem música"; setStatus(musicaFile ? "Música pronta para a exportação local." : "Música removida."); });
vozSelect?.addEventListener("change", () => {
  if (vozStatus) vozStatus.textContent = vozLigada() ? "Voz ligada: ela lê a frase na prévia e no vídeo exportado." : "A voz lê a frase na prévia e no vídeo exportado.";
  setStatus(vozLigada() ? "Voz ligada. Toque em Reproduzir para ouvir junto com a prévia." : "Voz desligada.");
});
ouvirVozBtn?.addEventListener("click", ouvirVoz);
reproduzir.addEventListener("click", alternarPreview);
exportar.addEventListener("click", exportarVideo);
compartilhar?.addEventListener("click", compartilharVideo);
if (compartilhar) compartilhar.disabled = true;
document.getElementById("temaBtn")?.addEventListener("click", () => { document.body.classList.toggle("dark"); document.getElementById("temaBtn").textContent = document.body.classList.contains("dark") ? "Modo Claro" : "Modo Escuro"; });

renderCenas();
renderizarGaleriaFundos();
atualizarControlesPro();
carregarDadosDoCriadorDeImagens();
atualizarFormatoExportacao();
if (!parametrosEntrada.get("fundo")) carregarImagem(DEFAULT_IMAGE).then((image) => { if (!fundoAnimado && !fundoVideo) fundo = image; atualizarPrevia(); }).catch(() => { atualizarPrevia(); setStatus("Escolha uma imagem ou vídeo para personalizar o fundo."); });
atualizarPrevia();
