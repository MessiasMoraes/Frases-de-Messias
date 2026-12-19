// Criador de Imagens Aurora v3 — fundos alternados e exportação local em alta definição.
const MODELOS = {
  "bom-dia": {
    categoria: "Bom Dia",
    frase: "Que a luz de hoje encontre o seu coração.",
    assinatura: "Uma mensagem para compartilhar",
    imagem: "imagens/categorias/bom-dia.png",
    fundos: ["imagens/categorias/bom-dia.png", "imagens/categorias/gratidao.png", "imagens/categorias/familia.png"],
    corTexto: "#493016",
    corSelo: "#a65f12",
    sobreposicao: ["rgba(255,248,225,.82)", "rgba(255,238,184,.48)", "rgba(90,58,26,.12)"]
  },
  fe: {
    categoria: "Fé",
    frase: "A fé ilumina caminhos que os olhos ainda não veem.",
    assinatura: "Uma mensagem para compartilhar",
    imagem: "imagens/categorias/fe.png",
    fundos: ["imagens/categorias/fe.png", "imagens/categorias/reflexao.png", "imagens/categorias/boa-noite.png"],
    corTexto: "#fffdf7",
    corSelo: "#e7ad56",
    sobreposicao: ["rgba(12,32,60,.78)", "rgba(12,32,60,.62)", "rgba(12,32,60,.08)"]
  },
  amor: {
    categoria: "Amor",
    frase: "O amor transforma pequenos momentos em memórias eternas.",
    assinatura: "Com carinho, Messias",
    imagem: "imagens/categorias/amor.png",
    fundos: ["imagens/categorias/amor.png", "imagens/categorias/familia.png", "imagens/categorias/amizade.png"],
    corTexto: "#fff8f4",
    corSelo: "#f0b091",
    sobreposicao: ["rgba(75,24,34,.72)", "rgba(103,34,49,.48)", "rgba(30,12,20,.12)"]
  },
  gratidao: {
    categoria: "Gratidão",
    frase: "A gratidão revela beleza até nos dias mais simples.",
    assinatura: "Um coração agradecido",
    imagem: "imagens/categorias/gratidao.png",
    fundos: ["imagens/categorias/gratidao.png", "imagens/categorias/bom-dia.png", "imagens/categorias/familia.png"],
    corTexto: "#fffdf4",
    corSelo: "#f3c76e",
    sobreposicao: ["rgba(38,48,26,.72)", "rgba(79,80,38,.45)", "rgba(22,27,16,.10)"]
  },
  reflexao: {
    categoria: "Reflexão",
    frase: "Algumas respostas chegam quando aprendemos a silenciar.",
    assinatura: "Pausa para sentir",
    imagem: "imagens/categorias/reflexao.png",
    fundos: ["imagens/categorias/reflexao.png", "imagens/categorias/fe.png", "imagens/categorias/boa-noite.png"],
    corTexto: "#fffdf8",
    corSelo: "#c9d9db",
    sobreposicao: ["rgba(22,35,43,.78)", "rgba(47,67,72,.52)", "rgba(10,18,24,.10)"]
  },
  "boa-noite": {
    categoria: "Boa Noite",
    frase: "Que a noite acalme o coração e renove suas forças.",
    assinatura: "Durma em paz",
    imagem: "imagens/categorias/boa-noite.png",
    fundos: ["imagens/categorias/boa-noite.png", "imagens/categorias/fe.png", "imagens/categorias/reflexao.png"],
    corTexto: "#fffaf0",
    corSelo: "#e9c47b",
    sobreposicao: ["rgba(18,25,55,.82)", "rgba(36,45,86,.58)", "rgba(8,12,29,.12)"]
  },
  motivacao: {
    categoria: "Motivação",
    frase: "Você não precisa correr: precisa continuar.",
    assinatura: "Siga com coragem",
    imagem: "imagens/categorias/motivacao.png",
    fundos: ["imagens/categorias/motivacao.png", "imagens/categorias/sucesso.png", "imagens/categorias/bom-dia.png"],
    corTexto: "#fffdf4",
    corSelo: "#ffd071",
    sobreposicao: ["rgba(55,31,16,.74)", "rgba(120,66,19,.48)", "rgba(28,16,8,.10)"]
  },
  familia: {
    categoria: "Família",
    frase: "Onde existe cuidado, sempre existe um lugar para voltar.",
    assinatura: "Laços que acolhem",
    imagem: "imagens/categorias/familia.png",
    fundos: ["imagens/categorias/familia.png", "imagens/categorias/amor.png", "imagens/categorias/gratidao.png"],
    corTexto: "#fffdf7",
    corSelo: "#f0c887",
    sobreposicao: ["rgba(38,35,25,.74)", "rgba(92,76,42,.46)", "rgba(22,18,12,.10)"]
  },
  natal: {
    categoria: "Natal",
    frase: "Que o Natal acenda em você a mesma luz que guia quem nunca desiste de amar.",
    assinatura: "Feliz Natal · Frases de Messias",
    imagem: "imagens/categorias/familia.png",
    fundos: ["imagens/categorias/familia.png", "imagens/categorias/fe.png", "imagens/categorias/bom-dia.png"],
    corTexto: "#fffdf7",
    corSelo: "#e7ad56",
    sobreposicao: ["rgba(60,12,18,.78)", "rgba(90,20,28,.55)", "rgba(20,8,12,.10)"]
  },
  "ano-novo": {
    categoria: "Ano Novo",
    frase: "O ano termina, mas a fé recomeça: que o novo ano te encontre de coração aberto.",
    assinatura: "Feliz Ano Novo · Frases de Messias",
    imagem: "imagens/categorias/esperanca.png",
    fundos: ["imagens/categorias/esperanca.png", "imagens/categorias/bom-dia.png", "imagens/categorias/sucesso.png"],
    corTexto: "#fffdf7",
    corSelo: "#ffd071",
    sobreposicao: ["rgba(10,20,50,.78)", "rgba(20,40,90,.55)", "rgba(8,12,30,.10)"]
  },
  amizade: {
    categoria: "Amizade",
    frase: "Amigos são a família que a vida nos permite escolher.",
    assinatura: "Com carinho, Messias",
    imagem: "imagens/categorias/amizade.png",
    fundos: ["imagens/categorias/amizade.png", "imagens/categorias/familia.png", "imagens/categorias/amor.png"],
    corTexto: "#fffdf7",
    corSelo: "#f0b091",
    sobreposicao: ["rgba(18,52,48,.78)", "rgba(38,90,82,.52)", "rgba(10,28,26,.10)"]
  },
  esperanca: {
    categoria: "Esperança",
    frase: "Enquanto há vida, há esperança.",
    assinatura: "Uma mensagem para compartilhar",
    imagem: "imagens/categorias/esperanca.png",
    fundos: ["imagens/categorias/esperanca.png", "imagens/categorias/fe.png", "imagens/categorias/bom-dia.png"],
    corTexto: "#fffdf7",
    corSelo: "#c9d9db",
    sobreposicao: ["rgba(16,44,40,.78)", "rgba(34,84,72,.52)", "rgba(8,24,20,.10)"]
  },
  sucesso: {
    categoria: "Sucesso",
    frase: "O sucesso é a consequência de um trabalho árduo e dedicação.",
    assinatura: "Siga com coragem",
    imagem: "imagens/categorias/sucesso.png",
    fundos: ["imagens/categorias/sucesso.png", "imagens/categorias/motivacao.png", "imagens/categorias/bom-dia.png"],
    corTexto: "#fffdf7",
    corSelo: "#ffd071",
    sobreposicao: ["rgba(48,28,12,.78)", "rgba(104,62,20,.52)", "rgba(24,14,6,.10)"]
  },
  vida: {
    categoria: "Vida",
    frase: "A vida é um presente, celebre cada momento.",
    assinatura: "Uma mensagem para compartilhar",
    imagem: "imagens/categorias/vida.png",
    fundos: ["imagens/categorias/vida.png", "imagens/categorias/gratidao.png", "imagens/categorias/bom-dia.png"],
    corTexto: "#fffdf7",
    corSelo: "#f3c76e",
    sobreposicao: ["rgba(30,48,28,.78)", "rgba(66,92,52,.52)", "rgba(16,26,14,.10)"]
  }
};

const FUNDOS_EXTRAS = [
  "imagens/categorias/amizade.png",
  "imagens/categorias/amor.png",
  "imagens/categorias/boa-noite.png",
  "imagens/categorias/bom-dia.png",
  "imagens/categorias/esperanca.png",
  "imagens/categorias/familia.png",
  "imagens/categorias/fe.png",
  "imagens/categorias/gratidao.png",
  "imagens/categorias/motivacao.png",
  "imagens/categorias/reflexao.png",
  "imagens/categorias/sucesso.png",
  "imagens/categorias/vida.png"
];

const FUNDOS_ILUSTRADOS = [
  "imagens/ilustracoes/bom-dia.svg",
  "imagens/ilustracoes/fe.svg",
  "imagens/ilustracoes/amor.svg",
  "imagens/ilustracoes/gratidao.svg",
  "imagens/ilustracoes/reflexao.svg",
  "imagens/ilustracoes/boa-noite.svg",
  "imagens/ilustracoes/motivacao.svg",
  "imagens/ilustracoes/familia.svg",
  "imagens/ilustracoes/natal.svg",
  "imagens/ilustracoes/ano-novo.svg",
  "imagens/ilustracoes/amizade.svg",
  "imagens/ilustracoes/esperanca.svg",
  "imagens/ilustracoes/sucesso.svg",
  "imagens/ilustracoes/vida.svg"
];

Object.entries(MODELOS).forEach(([modelo, dados]) => {
  dados.fundos = [...new Set([
    ...(dados.fundos || []),
    `imagens/ilustracoes/${modelo}.svg`,
    ...FUNDOS_EXTRAS,
    ...FUNDOS_ILUSTRADOS
  ])];
});

// Ilustração decorativa de cada frase: automática por categoria ou
// escolhida pela pessoa no seletor "Ilustração da frase".
const ILUSTRACOES = {
  nenhuma: "",
  pomba: "🕊️",
  coracao: "❤️",
  flor: "🌸",
  sol: "☀️",
  lua: "🌙",
  estrela: "⭐",
  folha: "🍃",
  cruz: "✝️",
  borboleta: "🦋",
  arcoiris: "🌈"
};

const ILUSTRACAO_POR_MODELO = {
  "bom-dia": "sol",
  fe: "pomba",
  amor: "coracao",
  gratidao: "flor",
  reflexao: "lua",
  "boa-noite": "lua",
  motivacao: "estrela",
  familia: "coracao",
  natal: "estrela",
  "ano-novo": "estrela",
  amizade: "flor",
  esperanca: "arcoiris",
  sucesso: "estrela",
  vida: "borboleta"
};

let ilustracaoAtual = "automatica";

function ilustracaoDaFrase() {
  const chave = ilustracaoAtual === "automatica" ? ILUSTRACAO_POR_MODELO[modeloAtual] : ilustracaoAtual;
  return ILUSTRACOES[chave] || "";
}

const FORMATOS = {
  paisagem: { label: "1200 × 630 px", largura: 1200, altura: 630 },
  feed: { label: "1080 × 1080 px", largura: 1080, altura: 1080 },
  story: { label: "1080 × 1920 px", largura: 1080, altura: 1920 },
  retrato: { label: "1080 × 1350 px", largura: 1080, altura: 1350 },
  whatsapp: { label: "1080 × 1440 px", largura: 1080, altura: 1440 },
  pinterest: { label: "1000 × 1500 px", largura: 1000, altura: 1500 }
};

const LIMITES_TAMANHO = { minimo: 320, maximo: 2400 };
let tamanhoPersonalizado = { largura: 1200, altura: 630 };

const PALETAS_ILUSTRATIVAS = {
  "bom-dia": ["#fff1bd", "#f2b46a", "#24758a"],
  fe: ["#102b52", "#315d86", "#e7ad56"],
  amor: ["#6e263f", "#bc5b67", "#f0b091"],
  gratidao: ["#344d34", "#78934d", "#f3c76e"],
  reflexao: ["#172b3a", "#466878", "#c9d9db"],
  "boa-noite": ["#111936", "#3d4c87", "#e9c47b"],
  motivacao: ["#432417", "#b66b24", "#ffd071"],
  familia: ["#304238", "#8c7350", "#f0c887"],
  natal: ["#123f3e", "#9b2639", "#e7ad56"],
  "ano-novo": ["#111e4b", "#376b9e", "#ffd071"],
  amizade: ["#164b50", "#4e8a7e", "#f0b091"],
  esperanca: ["#174b42", "#4c9273", "#c9d9db"],
  sucesso: ["#3d2817", "#a66b25", "#ffd071"],
  vida: ["#25452d", "#69935a", "#f3c76e"]
};

const modeloInicial = "bom-dia";
let modeloAtual = modeloInicial;
let formatoAtual = "paisagem";
let estiloAtual = "fotografico";
let ultimaFraseComFundo = "";
let temporizadorTrocaFundo;

const quadroPrevia = document.getElementById("quadroPrevia");
const textoImagem = document.getElementById("textoImagem");
const assinaturaImagem = document.getElementById("assinaturaImagem");
const frasePrevia = document.getElementById("frasePrevia");
const assinaturaPrevia = document.getElementById("assinaturaPrevia");
const categoriaPrevia = document.getElementById("categoriaPrevia");
const contadorCaracteres = document.getElementById("contadorCaracteres");
const statusCriador = document.getElementById("statusCriador");
const botaoBaixar = document.getElementById("baixarImagem");
const dimensaoPrevia = document.getElementById("dimensaoPrevia");
const botoesEstilo = document.querySelectorAll(".opcao-estilo");
const ilustracaoPrevia = document.getElementById("ilustracaoPrevia");
const botoesIlustracao = document.querySelectorAll(".opcao-ilustracao");
const tamanhoPersonalizadoEl = document.getElementById("tamanhoPersonalizado");
const larguraPersonalizada = document.getElementById("larguraPersonalizada");
const alturaPersonalizada = document.getElementById("alturaPersonalizada");
const aplicarTamanhoPersonalizado = document.getElementById("aplicarTamanhoPersonalizado");
const listaHistoricoImagens = document.getElementById("listaHistoricoImagens");
const limparHistoricoBtn = document.getElementById("limparHistorico");
const HISTORICO_DB = "frases-de-messias-imagens";
const HISTORICO_STORE = "imagens";
const HISTORICO_LIMITE = 12;
let historicoDbPromise;
let urlsHistorico = [];

function abrirBancoHistorico() {
  if (!window.indexedDB) return Promise.reject(new Error("Histórico local indisponível"));
  if (historicoDbPromise) return historicoDbPromise;
  historicoDbPromise = new Promise((resolve, reject) => {
    const requisicao = window.indexedDB.open(HISTORICO_DB, 1);
    requisicao.onupgradeneeded = () => {
      if (!requisicao.result.objectStoreNames.contains(HISTORICO_STORE)) {
        requisicao.result.createObjectStore(HISTORICO_STORE, { keyPath: "id" });
      }
    };
    requisicao.onsuccess = () => resolve(requisicao.result);
    requisicao.onerror = () => reject(requisicao.error);
  });
  return historicoDbPromise;
}

function executarNoHistorico(modo, valor) {
  return abrirBancoHistorico().then((db) => new Promise((resolve, reject) => {
    const transacao = db.transaction(HISTORICO_STORE, modo);
    const loja = transacao.objectStore(HISTORICO_STORE);
    const requisicao = modo === "readonly" ? loja.getAll() : loja.put(valor);
    requisicao.onsuccess = () => resolve(requisicao.result);
    requisicao.onerror = () => reject(requisicao.error);
  }));
}

async function lerHistoricoImagens() {
  const imagens = await executarNoHistorico("readonly");
  return imagens.sort((a, b) => b.criadoEm - a.criadoEm).slice(0, HISTORICO_LIMITE);
}

async function salvarNoHistorico(blob, dados) {
  await executarNoHistorico("readwrite", {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    blob,
    criadoEm: Date.now(),
    frase: dados.frase,
    categoria: dados.categoria,
    formato: dados.formato,
    estilo: dados.estilo
  });
  const imagens = await lerHistoricoImagens();
  if (imagens.length >= HISTORICO_LIMITE) {
    const todos = await executarNoHistorico("readonly");
    const antigos = todos.sort((a, b) => a.criadoEm - b.criadoEm).slice(0, Math.max(0, todos.length - HISTORICO_LIMITE));
    const db = await abrirBancoHistorico();
    await Promise.all(antigos.map((item) => new Promise((resolve, reject) => {
      const transacao = db.transaction(HISTORICO_STORE, "readwrite");
      const requisicao = transacao.objectStore(HISTORICO_STORE).delete(item.id);
      requisicao.onsuccess = resolve; requisicao.onerror = () => reject(requisicao.error);
    })));
  }
  renderizarHistorico();
}

function baixarItemHistorico(item) {
  const url = URL.createObjectURL(item.blob);
  const link = document.createElement("a");
  link.download = `frases-de-messias-historico-${item.id}.png`;
  link.href = url;
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function excluirItemHistorico(id) {
  const db = await abrirBancoHistorico();
  await new Promise((resolve, reject) => {
    const requisicao = db.transaction(HISTORICO_STORE, "readwrite").objectStore(HISTORICO_STORE).delete(id);
    requisicao.onsuccess = resolve; requisicao.onerror = () => reject(requisicao.error);
  });
  renderizarHistorico();
}

async function limparHistorico() {
  const db = await abrirBancoHistorico();
  await new Promise((resolve, reject) => {
    const requisicao = db.transaction(HISTORICO_STORE, "readwrite").objectStore(HISTORICO_STORE).clear();
    requisicao.onsuccess = resolve; requisicao.onerror = () => reject(requisicao.error);
  });
  renderizarHistorico();
}

async function renderizarHistorico() {
  if (!listaHistoricoImagens) return;
  urlsHistorico.forEach((url) => URL.revokeObjectURL(url));
  urlsHistorico = [];
  try {
    const imagens = await lerHistoricoImagens();
    limparHistoricoBtn.hidden = !imagens.length;
    listaHistoricoImagens.replaceChildren();
    if (!imagens.length) {
      const vazio = document.createElement("p"); vazio.className = "estado-historico"; vazio.textContent = "Suas imagens baixadas aparecerão aqui neste aparelho."; listaHistoricoImagens.appendChild(vazio); return;
    }
    imagens.forEach((item) => {
      const cartao = document.createElement("article"); cartao.className = "item-historico";
      const imagem = document.createElement("img"); const url = URL.createObjectURL(item.blob); urlsHistorico.push(url); imagem.src = url; imagem.alt = `Prévia: ${item.frase}`; imagem.loading = "lazy";
      const detalhes = document.createElement("div"); detalhes.className = "detalhes-historico";
      const frase = document.createElement("strong"); frase.textContent = item.frase;
      const meta = document.createElement("small"); meta.textContent = `${item.categoria} · ${item.formato} · ${new Date(item.criadoEm).toLocaleDateString("pt-BR")}`;
      const acoes = document.createElement("div"); acoes.className = "acoes-historico";
      const baixar = document.createElement("button"); baixar.type = "button"; baixar.textContent = "Baixar novamente"; baixar.addEventListener("click", () => baixarItemHistorico(item));
      const excluir = document.createElement("button"); excluir.type = "button"; excluir.className = "btn-excluir-historico"; excluir.textContent = "Excluir"; excluir.addEventListener("click", () => excluirItemHistorico(item.id));
      acoes.append(baixar, excluir); detalhes.append(frase, meta, acoes); cartao.append(imagem, detalhes); listaHistoricoImagens.appendChild(cartao);
    });
  } catch (erro) {
    console.warn("Histórico local indisponível:", erro);
    limparHistoricoBtn.hidden = true;
  }
}

function textoSeguro(valor, limite) {
  return String(valor || "").replace(/\s+/g, " ").trim().slice(0, limite);
}

function escolherFundo(dados, fundoAnterior = "") {
  const fundos = Array.isArray(dados.fundos) && dados.fundos.length ? dados.fundos : [dados.imagem];
  const disponiveis = fundos.filter((fundo) => fundo !== fundoAnterior);
  const lista = disponiveis.length ? disponiveis : fundos;
  return lista[Math.floor(Math.random() * lista.length)];
}

function aplicarFundoPrevia(dados) {
  quadroPrevia.dataset.estilo = estiloAtual;
  if (estiloAtual !== "fotografico") {
    const [base, meio, detalhe] = PALETAS_ILUSTRATIVAS[modeloAtual] || ["#123d68", "#4d80ad", "#e7ad56"];
    quadroPrevia.style.setProperty("--ilustracao-base", base);
    quadroPrevia.style.setProperty("--ilustracao-meio", meio);
    quadroPrevia.style.setProperty("--ilustracao-detalhe", detalhe);
    const fundosArtistico = {
      ilustrativo: `linear-gradient(135deg, ${base}, ${meio} 52%, ${detalhe})`,
      aquarela: `radial-gradient(circle at 18% 20%, rgba(255,255,255,.48), transparent 30%), linear-gradient(135deg, ${base}, ${meio} 55%, ${detalhe})`,
      neon: `radial-gradient(circle at 78% 20%, ${detalhe} 0, transparent 28%), linear-gradient(135deg, #080b22, ${base} 55%, #160b2e)`,
      vintage: `linear-gradient(135deg, #ead7ad, ${meio} 55%, #774b35)`,
      minimalista: `linear-gradient(135deg, ${base}, #f7f0df 62%, ${detalhe})`,
      geometrico: `linear-gradient(135deg, ${base} 0 38%, ${detalhe} 38% 68%, ${meio} 68%)`
    };
    quadroPrevia.style.backgroundImage = fundosArtistico[estiloAtual] || fundosArtistico.ilustrativo;
    quadroPrevia.style.backgroundPosition = "center";
    quadroPrevia.style.backgroundSize = "cover";
    return;
  }
  const fundo = dados.fundoAtual || dados.imagem;
  const [primeiraCamada, segundaCamada, terceiraCamada] = dados.sobreposicao;
  quadroPrevia.style.backgroundImage = `linear-gradient(105deg, ${primeiraCamada} 0%, ${segundaCamada} 49%, ${terceiraCamada} 100%), url("${fundo}")`;
  quadroPrevia.style.backgroundPosition = "center";
  quadroPrevia.style.backgroundSize = "cover";
}

function programarTrocaFundoPorFrase() {
  clearTimeout(temporizadorTrocaFundo);
  temporizadorTrocaFundo = setTimeout(() => {
    const fraseAtual = textoSeguro(textoImagem.value, 180);
    if (!fraseAtual || fraseAtual === ultimaFraseComFundo) return;
    ultimaFraseComFundo = fraseAtual;
    const dados = MODELOS[modeloAtual];
    dados.fundoAtual = escolherFundo(dados, dados.fundoAtual);
    if (estiloAtual === "fotografico") aplicarFundoPrevia(dados);
    statusCriador.textContent = estiloAtual === "fotografico"
      ? "Nova frase detectada. Um novo fundo foi escolhido automaticamente."
      : "Nova frase detectada. A composição está pronta para edição.";
  }, 520);
}

function atualizarContador() {
  contadorCaracteres.textContent = `${textoImagem.value.length}/180`;
}

function formatoSelecionado() {
  if (formatoAtual === "personalizado") {
    return { ...tamanhoPersonalizado, label: `${tamanhoPersonalizado.largura} × ${tamanhoPersonalizado.altura} px` };
  }
  return FORMATOS[formatoAtual];
}

function atualizarPainelTamanho() {
  const visivel = formatoAtual === "personalizado";
  tamanhoPersonalizadoEl.hidden = !visivel;
  if (visivel) {
    larguraPersonalizada.value = tamanhoPersonalizado.largura;
    alturaPersonalizada.value = tamanhoPersonalizado.altura;
  }
}

function atualizarPrevia() {
  const frase = textoSeguro(textoImagem.value, 180) || MODELOS[modeloAtual].frase;
  const assinatura = textoSeguro(assinaturaImagem.value, 48) || "Frases de Messias";
  const formato = formatoSelecionado();
  quadroPrevia.dataset.comprimento = frase.length > 110 ? "longo" : frase.length > 62 ? "medio" : "curto";
  quadroPrevia.dataset.formato = formatoAtual;
  quadroPrevia.style.aspectRatio = `${formato.largura} / ${formato.altura}`;
  quadroPrevia.style.width = formato.altura / formato.largura > 1.45 ? "min(100%, 430px)" : "100%";
  quadroPrevia.style.marginInline = formato.altura / formato.largura > 1.45 ? "auto" : "0";
  frasePrevia.textContent = frase;
  assinaturaPrevia.textContent = assinatura;
  if (ilustracaoPrevia) ilustracaoPrevia.textContent = ilustracaoDaFrase();
  dimensaoPrevia.textContent = formato.label;
  atualizarPainelTamanho();
  atualizarContador();
}

function carregarParametrosEntrada() {
  const params = new URLSearchParams(window.location.search);
  const modeloEntrada = params.get("modelo");
  if (modeloEntrada && MODELOS[modeloEntrada]) selecionarModelo(modeloEntrada);
  const textoEntrada = textoSeguro(params.get("texto"), 180);
  const assinaturaEntrada = textoSeguro(params.get("assinatura"), 48);
  if (textoEntrada) textoImagem.value = textoEntrada;
  if (assinaturaEntrada) assinaturaImagem.value = assinaturaEntrada;
  const formatoEntrada = params.get("formato");
  if (formatoEntrada && FORMATOS[formatoEntrada]) selecionarFormato(formatoEntrada);
  const fundoEntrada = params.get("fundo");
  if (fundoEntrada && /^imagens\/(categorias|ilustracoes)\/[a-z0-9-]+\.(png|svg)$/i.test(fundoEntrada)) {
    const dados = MODELOS[modeloAtual];
    if (dados && dados.fundos.includes(fundoEntrada)) {
      dados.fundoAtual = fundoEntrada;
      aplicarFundoPrevia(dados);
    }
  }
  if (textoEntrada || assinaturaEntrada || formatoEntrada || fundoEntrada) {
    atualizarPrevia();
    statusCriador.textContent = "Frase recebida do cartão. Escolha um estilo e personalize sua imagem.";
  }
}

function selecionarModelo(modelo) {
  if (!MODELOS[modelo]) return;
  modeloAtual = modelo;
  const dados = MODELOS[modelo];
  dados.fundoAtual = escolherFundo(dados, dados.fundoAtual);
  quadroPrevia.dataset.modelo = modelo;
  if (categoriaPrevia) categoriaPrevia.textContent = dados.categoria;
  textoImagem.value = dados.frase;
  ultimaFraseComFundo = dados.frase;
  assinaturaImagem.value = dados.assinatura;
  document.querySelectorAll(".opcao-modelo").forEach((botao) => {
    const ativo = botao.dataset.modelo === modelo;
    botao.classList.toggle("ativo", ativo);
    botao.setAttribute("aria-pressed", String(ativo));
  });
  aplicarFundoPrevia(dados);
  statusCriador.textContent = `Modelo ${dados.categoria} selecionado.`;
  atualizarPrevia();
}

function trocarFundo() {
  const dados = MODELOS[modeloAtual];
  dados.fundoAtual = escolherFundo(dados, dados.fundoAtual);
  aplicarFundoPrevia(dados);
  statusCriador.textContent = `Fundo trocado. Cada download usa um fundo diferente do modelo ${dados.categoria}.`;
}

function selecionarEstilo(estilo) {
  const estilosDisponiveis = ["fotografico", "ilustrativo", "aquarela", "neon", "vintage", "minimalista", "geometrico"];
  if (!estilosDisponiveis.includes(estilo)) return;
  estiloAtual = estilo;
  botoesEstilo.forEach((botao) => {
    const ativo = botao.dataset.estilo === estilo;
    botao.classList.toggle("ativo", ativo);
    botao.setAttribute("aria-pressed", String(ativo));
  });
  aplicarFundoPrevia(MODELOS[modeloAtual]);
  const nomes = { fotografico: "Fotográfico", ilustrativo: "Ilustrativo", aquarela: "Aquarela", neon: "Neon", vintage: "Vintage", minimalista: "Minimalista", geometrico: "Geométrico" };
  statusCriador.textContent = `Estilo ${nomes[estilo]} selecionado. A arte será criada no seu aparelho.`;
}

function selecionarIlustracao(ilustracao) {
  if (ilustracao !== "automatica" && !(ilustracao in ILUSTRACOES)) return;
  ilustracaoAtual = ilustracao;
  botoesIlustracao.forEach((botao) => {
    const ativo = botao.dataset.ilustracao === ilustracao;
    botao.classList.toggle("ativo", ativo);
    botao.setAttribute("aria-pressed", String(ativo));
  });
  atualizarPrevia();
  statusCriador.textContent = ilustracao === "nenhuma"
    ? "Ilustração removida. A arte fica só com a frase."
    : "Ilustração aplicada à frase. Ela sai também na imagem baixada.";
}

function corTextoDaArte(dados) {
  const cores = { neon: "#fff7d6", vintage: "#4a2c22", minimalista: "#26333d", geometrico: "#fffdf7" };
  return cores[estiloAtual] || dados.corTexto;
}

function selecionarFormato(formato) {
  if (formato !== "personalizado" && !FORMATOS[formato]) return;
  formatoAtual = formato;
  document.querySelectorAll(".opcao-formato").forEach((botao) => {
    const ativo = botao.dataset.formato === formato;
    botao.classList.toggle("ativo", ativo);
    botao.setAttribute("aria-pressed", String(ativo));
  });
  atualizarPrevia();
  statusCriador.textContent = formato === "personalizado"
    ? "Defina a largura e a altura da sua imagem."
    : `Formato ${FORMATOS[formato].label} selecionado.`;
}

function limitarTamanho(valor) {
  const numero = Number.parseInt(valor, 10);
  if (!Number.isFinite(numero)) return LIMITES_TAMANHO.minimo;
  return Math.min(LIMITES_TAMANHO.maximo, Math.max(LIMITES_TAMANHO.minimo, numero));
}

function aplicarTamanho() {
  tamanhoPersonalizado = {
    largura: limitarTamanho(larguraPersonalizada.value),
    altura: limitarTamanho(alturaPersonalizada.value)
  };
  larguraPersonalizada.value = tamanhoPersonalizado.largura;
  alturaPersonalizada.value = tamanhoPersonalizado.altura;
  selecionarFormato("personalizado");
  statusCriador.textContent = `Tamanho personalizado aplicado: ${tamanhoPersonalizado.largura} × ${tamanhoPersonalizado.altura} px.`;
}

function quebrarLinhas(ctx, texto, max) {
  const linhas = [];
  let linha = "";
  texto.split(" ").forEach((palavra) => {
    const tentativa = linha ? `${linha} ${palavra}` : palavra;
    if (ctx.measureText(tentativa).width > max && linha) {
      linhas.push(linha);
      linha = palavra;
    } else {
      linha = tentativa;
    }
  });
  if (linha) linhas.push(linha);
  return linhas;
}

function desenharImagemCobrindo(ctx, img, largura, altura) {
  const escala = Math.max(largura / img.naturalWidth, altura / img.naturalHeight);
  const larguraRenderizada = img.naturalWidth * escala;
  const alturaRenderizada = img.naturalHeight * escala;
  ctx.drawImage(img, (largura - larguraRenderizada) / 2, (altura - alturaRenderizada) / 2, larguraRenderizada, alturaRenderizada);
}

function carregarImagem(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Não foi possível carregar o fundo do modelo."));
    img.src = url;
  });
}

function abrirCriadorVideo() {
  const dados = MODELOS[modeloAtual];
  const params = new URLSearchParams({
    texto: textoSeguro(textoImagem.value, 180) || dados.frase,
    assinatura: textoSeguro(assinaturaImagem.value, 48) || "Frases de Messias",
    modelo: modeloAtual,
    fundo: dados.fundoAtual || dados.imagem,
    formato: formatoAtual === "story" ? "story" : "feed"
  });
  window.location.href = `criar-video.html?${params.toString()}`;
}

function desenharFundoArtistico(ctx, largura, altura) {
  const [base, meio, detalhe] = PALETAS_ILUSTRATIVAS[modeloAtual] || ["#123d68", "#4d80ad", "#e7ad56"];
  const gradiente = ctx.createLinearGradient(0, 0, largura, altura);
  if (estiloAtual === "neon") {
    gradiente.addColorStop(0, "#080b22"); gradiente.addColorStop(.55, base); gradiente.addColorStop(1, "#160b2e");
  } else if (estiloAtual === "vintage") {
    gradiente.addColorStop(0, "#ead7ad"); gradiente.addColorStop(.55, meio); gradiente.addColorStop(1, "#774b35");
  } else if (estiloAtual === "minimalista") {
    gradiente.addColorStop(0, base); gradiente.addColorStop(.62, "#f7f0df"); gradiente.addColorStop(1, detalhe);
  } else {
    gradiente.addColorStop(0, base); gradiente.addColorStop(.55, meio); gradiente.addColorStop(1, detalhe);
  }
  ctx.fillStyle = gradiente;
  ctx.fillRect(0, 0, largura, altura);

  const escala = largura / 1200;
  ctx.save();
  if (estiloAtual === "geometrico") {
    ctx.globalAlpha = .72;
    ctx.fillStyle = detalhe;
    ctx.fillRect(largura * .62, 0, largura * .38, altura * .42);
    ctx.fillStyle = base;
    ctx.beginPath(); ctx.moveTo(0, altura); ctx.lineTo(largura * .48, altura); ctx.lineTo(0, altura * .5); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 5 * escala;
    for (let indice = 0; indice < 7; indice += 1) { ctx.beginPath(); ctx.moveTo(largura * (.58 + indice * .07), 0); ctx.lineTo(largura * (.18 + indice * .07), altura); ctx.stroke(); }
  } else if (estiloAtual === "neon") {
    ctx.shadowBlur = 30 * escala; ctx.shadowColor = detalhe; ctx.strokeStyle = detalhe; ctx.lineWidth = 6 * escala;
    for (let indice = 0; indice < 4; indice += 1) { ctx.beginPath(); ctx.arc(largura * (.2 + indice * .22), altura * (.2 + (indice % 2) * .55), Math.min(largura, altura) * .12, 0, Math.PI * 2); ctx.stroke(); }
  } else if (estiloAtual === "aquarela") {
    ctx.globalAlpha = .25;
    for (let indice = 0; indice < 9; indice += 1) { ctx.fillStyle = indice % 2 ? "#fff" : detalhe; ctx.beginPath(); ctx.arc(largura * (.08 + indice * .12), altura * (.18 + (indice % 3) * .29), Math.min(largura, altura) * (.12 + (indice % 2) * .06), 0, Math.PI * 2); ctx.fill(); }
  } else {
    ctx.globalAlpha = estiloAtual === "vintage" ? .12 : .25;
    ctx.fillStyle = estiloAtual === "vintage" ? "#4b2b1d" : "#fff";
    for (let indice = 0; indice < 5; indice += 1) { ctx.beginPath(); ctx.arc(largura * (.14 + indice * .2), altura * (.2 + (indice % 2) * .55), Math.min(largura, altura) * (.12 + (indice % 3) * .04), 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.restore();
}

async function criarDownload() {
  const dados = MODELOS[modeloAtual];
  const formato = formatoSelecionado();
  const frase = textoSeguro(textoImagem.value, 180) || dados.frase;
  const assinatura = textoSeguro(assinaturaImagem.value, 48) || "Frases de Messias";
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = formato.largura;
  canvas.height = formato.altura;
  botaoBaixar.disabled = true;
  botaoBaixar.textContent = "Preparando imagem...";
  statusCriador.textContent = `Gerando seu arquivo em ${formato.label}...`;

  try {
    if (estiloAtual !== "fotografico") {
      desenharFundoArtistico(ctx, canvas.width, canvas.height);
      aplicarFundoPrevia(dados);
    } else {
      dados.fundoAtual = escolherFundo(dados, dados.fundoAtual);
      aplicarFundoPrevia(dados);
      const img = await carregarImagem(dados.fundoAtual);
      desenharImagemCobrindo(ctx, img, canvas.width, canvas.height);

      const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
      grad.addColorStop(0, dados.sobreposicao[0]);
      grad.addColorStop(.52, dados.sobreposicao[1]);
      grad.addColorStop(1, dados.sobreposicao[2]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    const escala = canvas.width / 1200;
    const margem = 82 * escala;
    const formatoVertical = formato.altura / formato.largura > 1.45;
    const maxTexto = (formatoVertical ? 760 : 650) * escala;
    ctx.fillStyle = corTextoDaArte(dados);
    ctx.font = `700 ${30 * escala}px Georgia`;
    ctx.fillText("Frases de Messias", margem, 90 * escala);

    let tamanho = (formatoAtual === "story" ? 76 : 74) * escala;
    let linhas = [];
    do {
      ctx.font = `italic 600 ${tamanho}px Georgia`;
      linhas = quebrarLinhas(ctx, frase, maxTexto);
      tamanho -= 2 * escala;
    } while ((linhas.length > 5 || linhas.some((linha) => ctx.measureText(linha).width > maxTexto)) && tamanho > 34 * escala);

    ctx.font = `italic 600 ${Math.max(tamanho, 34 * escala)}px Georgia`;
    const alturaLinha = Math.max(tamanho, 34 * escala) * 1.08;
    const alturaBloco = linhas.length * alturaLinha;
    let y = (formatoVertical ? canvas.height * .48 : canvas.height * .51) - alturaBloco / 2;
    linhas.forEach((linha) => {
      ctx.fillText(linha, margem, y);
      y += alturaLinha;
    });

    ctx.globalAlpha = .62;
    ctx.fillRect(margem, Math.min(y + 14 * escala, canvas.height - 120 * escala), 115 * escala, 3 * escala);
    ctx.globalAlpha = .82;
    ctx.font = `700 ${18 * escala}px Arial`;
    ctx.fillText(assinatura, margem, Math.min(y + 56 * escala, canvas.height - 60 * escala));
    ctx.globalAlpha = 1;

    const ilustracao = ilustracaoDaFrase();
    if (ilustracao) {
      const tamanhoIlustracao = Math.min(canvas.width, canvas.height) * .16;
      ctx.save();
      ctx.font = `${tamanhoIlustracao}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
      ctx.textAlign = "right";
      ctx.textBaseline = "bottom";
      ctx.shadowColor = "rgba(0,0,0,.35)";
      ctx.shadowBlur = 18 * escala;
      ctx.shadowOffsetY = 6 * escala;
      ctx.fillText(ilustracao, canvas.width - margem * .7, canvas.height - margem * .55);
      ctx.restore();
    }

    const blob = await new Promise((resolve, reject) => canvas.toBlob((resultado) => resultado ? resolve(resultado) : reject(new Error("Não foi possível preparar a imagem.")), "image/png"));
    try {
      await salvarNoHistorico(blob, { frase, categoria: dados.categoria, formato: formato.label, estilo: estiloAtual });
    } catch (erroHistorico) {
      console.warn("Imagem baixada sem salvar no histórico local:", erroHistorico);
    }
    const link = document.createElement("a");
    link.download = `frases-de-messias-${modeloAtual}-${formatoAtual}-${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    link.remove();
    statusCriador.textContent = "Imagem pronta. O download foi iniciado com um novo fundo.";
  } catch (erro) {
    console.error(erro);
    statusCriador.textContent = "Não foi possível gerar a imagem agora. Tente novamente.";
  } finally {
    botaoBaixar.disabled = false;
    botaoBaixar.innerHTML = '<span aria-hidden="true">↓</span> Baixar imagem';
  }
}

function aplicarInspiracao(card) {
  selecionarModelo(card.dataset.modelo);
  selecionarEstilo(card.dataset.estilo);
  selecionarFormato(card.dataset.formato);
  textoImagem.value = textoSeguro(card.dataset.texto, 180);
  assinaturaImagem.value = textoSeguro(card.dataset.assinatura, 48);
  atualizarPrevia();
  document.querySelectorAll(".card-inspiracao").forEach((item) => item.classList.toggle("ativo", item === card));
  statusCriador.textContent = `Modelo ${card.querySelector("strong")?.textContent || "pronto"} aplicado. Você pode editar antes de baixar.`;
}

document.querySelectorAll(".card-inspiracao").forEach((card) => card.addEventListener("click", () => aplicarInspiracao(card)));

document.querySelectorAll(".opcao-modelo").forEach((botao) => botao.addEventListener("click", () => selecionarModelo(botao.dataset.modelo)));
document.querySelectorAll(".opcao-formato").forEach((botao) => botao.addEventListener("click", () => selecionarFormato(botao.dataset.formato)));
aplicarTamanhoPersonalizado?.addEventListener("click", aplicarTamanho);
larguraPersonalizada?.addEventListener("keydown", (evento) => { if (evento.key === "Enter") aplicarTamanho(); });
alturaPersonalizada?.addEventListener("keydown", (evento) => { if (evento.key === "Enter") aplicarTamanho(); });
limparHistoricoBtn?.addEventListener("click", limparHistorico);
botoesEstilo.forEach((botao) => botao.addEventListener("click", () => selecionarEstilo(botao.dataset.estilo)));
botoesIlustracao.forEach((botao) => botao.addEventListener("click", () => selecionarIlustracao(botao.dataset.ilustracao)));
textoImagem.addEventListener("input", () => {
  atualizarPrevia();
  programarTrocaFundoPorFrase();
});
assinaturaImagem.addEventListener("input", atualizarPrevia);
botaoBaixar.addEventListener("click", criarDownload);
document.getElementById("restaurarModelo").addEventListener("click", () => selecionarModelo(modeloAtual));
document.getElementById("trocarFundo")?.addEventListener("click", trocarFundo);
document.getElementById("criarVideoComFrase")?.addEventListener("click", abrirCriadorVideo);
document.getElementById("temaBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.getElementById("temaBtn").textContent = document.body.classList.contains("dark") ? "Modo Claro" : "Modo Escuro";
});
selecionarModelo(modeloInicial);
carregarParametrosEntrada();
renderizarHistorico();
