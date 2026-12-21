// Assistente do Frases de Messias
// Conversa com o visitante, entende como ele esta se sentindo e sugere
// uma frase do acervo do site. Gratuito, sem chave e sem custo.
(function () {
  "use strict";
  if (window.__assistenteMessias) return;
  window.__assistenteMessias = true;

  var CATEGORIAS = {
    "Fé": "frases-de-fe.html",
    "Motivação": "frases-de-motivacao.html",
    "Esperança": "frases-de-esperanca.html",
    "Gratidão": "frases-de-gratidao.html",
    "Amor": "frases-de-amor.html",
    "Amizade": "frases-de-amizade.html",
    "Reflexão": "frases-de-reflexao.html",
    "Bom Dia": "frases-de-bom-dia.html",
    "Boa Noite": "frases-de-boa-noite.html",
    "Família": "frases-de-familia.html",
    "Sucesso": "frases-de-sucesso.html",
    "Vida": "frases-de-vida.html",
    "Humor": "frases-de-humor.html",
    "Natal": "frases-de-natal.html",
    "Ano Novo": "frases-de-ano-novo.html",
    "Réveillon": "frases-de-reveillon.html",
    "Reisado": "frases-de-reisado.html"
  };

  // Palavras que o visitante pode escrever -> categoria sugerida
  var SENTIMENTOS = [
    { categoria: "Esperança", palavras: ["triste", "tristeza", "chorando", "deprimido", "desanimado", "sozinho", "solidão", "luto", "perdi", "dor", "sofrendo", "difícil", "esperança"] },
    { categoria: "Fé", palavras: ["fé", "deus", "oração", "orar", "igreja", "ansioso", "ansiedade", "preocupado", "medo", "aflito", "doente", "doença", "cura", "milagre", "jesus"] },
    { categoria: "Motivação", palavras: ["motivação", "desistir", "cansado", "força", "trabalho", "estudo", "estudar", "prova", "concurso", "sonho", "meta", "foco", "coragem"] },
    { categoria: "Gratidão", palavras: ["gratidão", "grato", "grata", "agradecer", "obrigado", "obrigada", "bênção", "benção"] },
    { categoria: "Amor", palavras: ["amor", "namorada", "namorado", "esposa", "marido", "paixão", "coração", "romântico", "casal"] },
    { categoria: "Amizade", palavras: ["amizade", "amigo", "amiga", "amigos"] },
    { categoria: "Família", palavras: ["família", "mãe", "pai", "filho", "filha", "irmão", "irmã", "avó", "avô"] },
    { categoria: "Bom Dia", palavras: ["bom dia", "manhã", "acordei", "amanhecer"] },
    { categoria: "Boa Noite", palavras: ["boa noite", "dormir", "sono", "descansar", "noite"] },
    { categoria: "Sucesso", palavras: ["sucesso", "vitória", "conquista", "vencer", "prosperidade"] },
    { categoria: "Vida", palavras: ["vida", "viver", "aniversário", "parabéns"] },
    { categoria: "Humor", palavras: ["humor", "engraçado", "rir", "piada", "alegria", "feliz"] },
    { categoria: "Reflexão", palavras: ["reflexão", "pensar", "pensamento", "sabedoria", "calma", "paz"] },
    { categoria: "Natal", palavras: ["natal", "jesus nasceu", "dezembro"] },
    { categoria: "Ano Novo", palavras: ["ano novo", "virada", "réveillon", "reveillon", "janeiro"] },
    { categoria: "Reisado", palavras: ["reisado", "reis magos", "folia de reis"] }
  ];

  var RESPOSTAS = {
    "Esperança": "Sinto muito que você esteja assim. Que esta frase abrace seu coração:",
    "Fé": "Que Deus fortaleça você. Separei esta frase de fé:",
    "Motivação": "Você consegue! Olha esta frase para te dar força:",
    "Gratidão": "Coração grato é coração abençoado. Esta é para você:",
    "Amor": "O amor merece palavras bonitas. Que tal esta?",
    "Amizade": "Amizade de verdade é tesouro. Separei esta:",
    "Família": "Família é presente de Deus. Esta frase é para você:",
    "Bom Dia": "Bom dia! Que seu dia comece com esta palavra:",
    "Boa Noite": "Boa noite! Descanse com esta frase no coração:",
    "Sucesso": "Rumo à vitória! Esta frase é para você:",
    "Vida": "A vida é um presente. Olha esta frase:",
    "Humor": "Vamos sorrir um pouco? Esta é para você:",
    "Reflexão": "Para acalmar a mente, separei esta reflexão:",
    "Natal": "Feliz Natal! Esta frase é para você:",
    "Ano Novo": "Feliz Ano Novo! Comece bem com esta frase:",
    "Réveillon": "Boa virada! Esta frase é para você:",
    "Reisado": "Viva a tradição! Separei esta frase de Reisado:"
  };

  function normalizar(texto) {
    return String(texto || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  var estilo = document.createElement("style");
  estilo.textContent = [
    "#assistenteBotao{position:fixed;right:16px;bottom:84px;z-index:9999;border:0;border-radius:999px;padding:14px 20px;background:linear-gradient(135deg,#2563eb,#1d4ed8);color:#fff;font-weight:800;font-size:15px;box-shadow:0 10px 24px rgba(37,99,235,.4);cursor:pointer}",
    "#assistenteBotao:hover{transform:translateY(-2px)}",
    "#assistenteJanela{position:fixed;right:16px;bottom:150px;z-index:9999;width:min(370px,calc(100vw - 32px));max-height:min(560px,calc(100vh - 178px));display:none;flex-direction:column;background:#fff;border-radius:20px;box-shadow:0 18px 44px rgba(7,25,54,.35);overflow:hidden;font-family:inherit}",
    "#assistenteJanela.aberta{display:flex}",
    "#assistenteJanela.pagina{position:static;width:100%;max-height:none;height:100%;display:flex;border-radius:20px}",
    "#assistenteJanela.pagina #assistenteMensagens{flex:1}",
    "a#assistenteBotao{text-decoration:none;display:inline-block}",
    ".assistente-topo{background:linear-gradient(135deg,#071936,#103b72);color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px}",
    ".assistente-topo .avatar{width:40px;height:40px;border-radius:50%;background:#f4c96b;color:#071936;display:flex;align-items:center;justify-content:center;font-size:20px;flex:0 0 auto}",
    ".assistente-topo strong{display:block;font-size:15px}",
    ".assistente-topo small{opacity:.85;font-size:12px}",
    ".assistente-fechar{margin-left:auto;background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer}",
    "#assistenteMensagens{padding:14px;overflow-y:auto;background:#f4f7fb;display:flex;flex-direction:column;gap:10px}",
    ".assistente-msg{max-width:88%;padding:10px 13px;border-radius:16px;font-size:14.5px;line-height:1.45}",
    ".assistente-msg.bot{background:#fff;color:#1e293b;border-bottom-left-radius:4px;box-shadow:0 2px 8px rgba(7,25,54,.08);align-self:flex-start}",
    ".assistente-msg.eu{background:#2563eb;color:#fff;border-bottom-right-radius:4px;align-self:flex-end}",
    ".assistente-frase{background:linear-gradient(135deg,#071936,#8f2438);color:#fff;border-radius:16px;padding:16px;text-align:center;align-self:stretch}",
    ".assistente-frase p{margin:0 0 8px;font-size:17px;line-height:1.5;font-weight:600}",
    ".assistente-frase small{color:#f4c96b;font-weight:700}",
    ".assistente-acoes{display:flex;flex-wrap:wrap;gap:8px;align-self:stretch}",
    ".assistente-acoes a,.assistente-acoes button{flex:1 1 auto;text-align:center;padding:10px 8px;border-radius:999px;border:0;background:#e8effa;color:#1d4ed8;font-weight:700;font-size:13px;text-decoration:none;cursor:pointer}",
    ".assistente-rapidos{display:flex;flex-wrap:wrap;gap:8px;align-self:stretch;padding:2px 0}",
    ".assistente-canal{display:block;text-align:center;padding:12px;border-radius:14px;background:linear-gradient(135deg,#25d366,#128c7e);color:#fff;font-weight:800;font-size:14px;text-decoration:none;align-self:stretch;box-shadow:0 6px 14px rgba(18,140,126,.35)}",
    ".assistente-rapidos button{border:1px solid #c9d9f2;background:#fff;color:#1d4ed8;border-radius:999px;padding:7px 12px;font-size:13px;font-weight:700;cursor:pointer}",
    ".assistente-envio{display:flex;gap:8px;padding:12px 14px;background:#fff;border-top:1px solid #e5e7eb}",
    ".assistente-envio input{flex:1;border:1px solid #cbd5e1;border-radius:999px;padding:11px 15px;font-size:14.5px;outline:none}",
    ".assistente-envio input:focus{border-color:#2563eb}",
    ".assistente-envio button{border:0;border-radius:50%;width:44px;height:44px;background:#2563eb;color:#fff;font-size:18px;cursor:pointer;flex:0 0 auto}"
  ].join("\n");
  document.head.appendChild(estilo);

  var recipientePagina = document.getElementById("assistentePagina");
  var botao = null;
  if (!recipientePagina) {
    botao = document.createElement("a");
    botao.id = "assistenteBotao";
    botao.href = "assistente.html";
    botao.textContent = "💬 Precisa de uma frase?";
    botao.setAttribute("aria-label", "Abrir a página do assistente do Frases de Messias");
    document.body.appendChild(botao);
  }

  var janela = document.createElement("section");
  janela.id = "assistenteJanela";
  janela.setAttribute("aria-label", "Assistente do Frases de Messias");
  janela.innerHTML =
    '<div class="assistente-topo"><div class="avatar">✦</div>' +
    "<div><strong>Assistente Frases de Messias</strong><small>Palavras que inspiram. Fé que transforma.</small></div>" +
    '<button type="button" class="assistente-fechar" aria-label="Fechar assistente">×</button></div>' +
    '<div id="assistenteMensagens"></div>' +
    '<form class="assistente-envio"><input type="text" placeholder="Como você está se sentindo?" aria-label="Escreva como você está se sentindo" maxlength="140">' +
    '<button type="submit" aria-label="Enviar">➤</button></form>';
  if (recipientePagina) {
    janela.classList.add("pagina");
    recipientePagina.appendChild(janela);
  } else {
    document.body.appendChild(janela);
  }

  var mensagens = janela.querySelector("#assistenteMensagens");
  var entrada = janela.querySelector("input");
  var frases = null;
  var ultimaCategoria = null;
  var saudou = false;

  function rolar() { mensagens.scrollTop = mensagens.scrollHeight; }

  function mostrarCanal() {
    var antigos = mensagens.querySelectorAll(".assistente-canal");
    antigos.forEach(function (el) { el.remove(); });
    var link = document.createElement("a");
    link.className = "assistente-canal";
    link.href = "https://whatsapp.com/channel/0029Va94RaR3bbV779wzFL1J";
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "💚 Siga nosso canal no WhatsApp e receba a frase do dia";
    mensagens.appendChild(link);
  }

  function mostrarRapidos() {
    var antigos = mensagens.querySelectorAll(".assistente-rapidos");
    antigos.forEach(function (el) { el.remove(); });
    var barra = document.createElement("div");
    barra.className = "assistente-rapidos";
    ["🙏 Fé", "💪 Motivação", "🎄 Natal", "🌞 Bom Dia", "❤️ Amor", "😢 Estou triste"].forEach(function (r) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = r;
      b.addEventListener("click", function () {
        falar(r, "eu");
        responder(r.replace(/^[^\p{L}]+/u, ""));
      });
      barra.appendChild(b);
    });
    mensagens.appendChild(barra);
    rolar();
  }

  function falar(texto, quem) {
    var div = document.createElement("div");
    div.className = "assistente-msg " + (quem || "bot");
    div.textContent = texto;
    mensagens.appendChild(div);
    rolar();
  }

  function carregarFrases() {
    if (frases) return Promise.resolve(frases);
    return fetch("dados/frases-expansao-publica.json", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (dados) { frases = Array.isArray(dados) ? dados : []; return frases; })
      .catch(function () { frases = []; return frases; });
  }

  function sortear(categoria) {
    var opcoes = (frases || []).filter(function (f) { return f.categoria === categoria; });
    if (!opcoes.length) return null;
    return opcoes[Math.floor(Math.random() * opcoes.length)];
  }

  function mostrarFrase(categoria) {
    ultimaCategoria = categoria;
    carregarFrases().then(function () {
      var frase = sortear(categoria);
      if (!frase) {
        falar("Separei as frases de " + categoria + " para você. Toque no botão abaixo para ver todas.");
      } else {
        falar(RESPOSTAS[categoria] || "Separei esta frase para você:");
        var cartao = document.createElement("div");
        cartao.className = "assistente-frase";
        var p = document.createElement("p");
        p.textContent = "“" + frase.texto + "”";
        var autor = document.createElement("small");
        autor.textContent = "— " + (frase.autor || "Messias");
        cartao.appendChild(p);
        cartao.appendChild(autor);
        mensagens.appendChild(cartao);

        var modelo = normalizar(categoria).replace(/\s+/g, "-");
        var paramsImagem = new URLSearchParams({ texto: frase.texto.slice(0, 180), assinatura: frase.autor || "Messias", modelo: modelo, formato: "feed" });
        var paramsVideo = new URLSearchParams({ texto: frase.texto.slice(0, 220), assinatura: frase.autor || "Messias", modelo: modelo, formato: "story" });
        var acoes = document.createElement("div");
        acoes.className = "assistente-acoes";
        acoes.innerHTML =
          '<button type="button" data-outra>🔄 Outra frase</button>' +
          '<a href="' + CATEGORIAS[categoria] + '">📂 Ver ' + categoria + "</a>" +
          '<a href="criar-imagem.html?' + paramsImagem.toString() + '">✦ Criar imagem</a>' +
          '<a href="criar-video.html?' + paramsVideo.toString() + '">🎬 Criar vídeo</a>';
        mensagens.appendChild(acoes);
        acoes.querySelector("[data-outra]").addEventListener("click", function () {
          falar("Outra frase de " + categoria, "eu");
          mostrarFrase(categoria);
        });
      }
      mostrarCanal();
      mostrarRapidos();
    });
  }

  function responder(texto) {
    var limpo = normalizar(texto);
    if (/^(oi|ola|bom dia|boa tarde|boa noite)\b/.test(limpo) && limpo.length < 22 && !/frase/.test(limpo)) {
      // saudacao simples cai nas categorias de bom dia/boa noite quando for o caso
      if (limpo.indexOf("boa noite") === 0) return mostrarFrase("Boa Noite");
      if (limpo.indexOf("bom dia") === 0) return mostrarFrase("Bom Dia");
      falar("Olá! Que bom te ver por aqui. Como você está se sentindo hoje? Posso separar uma frase de fé, motivação, amor e muito mais.");
      mostrarCanal();
      mostrarRapidos();
      return;
    }
    if (/obrigad|valeu|amei|gostei|linda/.test(limpo)) {
      falar("Fico feliz que tenha tocado seu coração! ❤️ Quer outra frase? É só escrever como está se sentindo ou tocar em um dos botões abaixo.");
      mostrarCanal();
      mostrarRapidos();
      return;
    }
    for (var i = 0; i < SENTIMENTOS.length; i++) {
      var grupo = SENTIMENTOS[i];
      for (var j = 0; j < grupo.palavras.length; j++) {
        if (limpo.indexOf(normalizar(grupo.palavras[j])) !== -1) {
          return mostrarFrase(grupo.categoria);
        }
      }
    }
    if (/outra|mais uma|de novo/.test(limpo) && ultimaCategoria) return mostrarFrase(ultimaCategoria);
    falar("Entendi. Para te ajudar melhor, me conta: você quer uma frase de fé, motivação, amor, gratidão, bom dia ou boa noite? Também pode tocar em um dos botões abaixo. 🙏");
    mostrarCanal();
    mostrarRapidos();
  }

  if (recipientePagina) {
    saudou = true;
    falar("Olá! Eu sou o assistente do Frases de Messias. 🙏 Como você está se sentindo hoje? Escreva aqui ou toque em um botão, e eu separo uma frase especial para você.");
    mostrarRapidos();
    carregarFrases();
  }

  janela.querySelector(".assistente-fechar").addEventListener("click", function () {
    if (recipientePagina) { window.location.href = "index.html"; return; }
    janela.classList.remove("aberta");
  });

  janela.querySelector("form").addEventListener("submit", function (evento) {
    evento.preventDefault();
    var texto = entrada.value.trim();
    if (!texto) return;
    entrada.value = "";
    falar(texto, "eu");
    setTimeout(function () { responder(texto); }, 350);
  });
})();

// Figurinha animada do Messias no cabeçalho, ao lado do nome do site.
(function () {
  function colocarFigurinha() {
    if (document.querySelector(".figurinha-messias")) return;
    var marca = document.querySelector("header .marca-site") || document.querySelector(".marca-site-link") || document.querySelector("header h1");
    if (!marca) return;
    var img = document.createElement("img");
    img.className = "figurinha-messias";
    img.src = "imagens/figurinha-messias.svg";
    img.alt = "Figurinha animada do Messias";
    img.style.cssText = "display:block;width:76px;height:76px;margin:8px auto 2px;filter:drop-shadow(0 4px 10px rgba(0,0,0,.45));";
    marca.insertAdjacentElement("afterend", img);
    img.style.cursor = "pointer";
    img.title = "Toque para uma surpresa";
    img.addEventListener("click", function () {
      var agora = new Date();
      var mes = agora.getMonth() + 1;
      var dia = agora.getDate();
      var hora = agora.getHours();
      var saudacao, emojis;
      if (mes === 12 && dia <= 25) {
        saudacao = "🎄 Feliz Natal! 🎅";
        emojis = ["✨", "⭐", "❄️", "🎄"];
      } else if ((mes === 12 && dia >= 26) || (mes === 1 && dia <= 6)) {
        saudacao = "🎆 Feliz Ano Novo! ✨";
        emojis = ["✨", "⭐", "🎆", "🥂"];
      } else if (hora < 12) {
        saudacao = "☀️ Bom dia! Que Deus abençoe seu dia! 🙏";
        emojis = ["✨", "⭐", "☀️", "🙏"];
      } else if (hora < 18) {
        saudacao = "🌤️ Boa tarde! Que Deus abençoe seu dia! 🙏";
        emojis = ["✨", "⭐", "🌤️", "🙏"];
      } else {
        saudacao = "🌙 Boa noite! Que Deus abençoe seu descanso! 🙏";
        emojis = ["✨", "⭐", "🌙", "🙏"];
      }
      var balao = document.createElement("div");
      balao.textContent = saudacao;
      balao.style.cssText = "position:fixed;left:50%;top:32%;transform:translate(-50%,-50%) scale(.6);background:linear-gradient(135deg,#8f1d2c,#14532d);color:#fdf6e0;font:700 30px Georgia,serif;padding:18px 30px;border:2px solid #d4a94e;border-radius:999px;box-shadow:0 12px 40px rgba(0,0,0,.5);z-index:99999;opacity:0;transition:all .35s ease;pointer-events:none;text-align:center;max-width:86vw;";
      document.body.appendChild(balao);
      requestAnimationFrame(function () { balao.style.opacity = "1"; balao.style.transform = "translate(-50%,-50%) scale(1)"; });
      for (var i = 0; i < 36; i++) {
        var estrela = document.createElement("div");
        estrela.textContent = emojis[i % 4];
        var angulo = Math.random() * Math.PI * 2;
        var distancia = 90 + Math.random() * 190;
        estrela.style.cssText = "position:fixed;left:50%;top:32%;font-size:" + (16 + Math.random() * 18) + "px;z-index:99999;pointer-events:none;transition:all 1.4s ease-out;opacity:1;";
        document.body.appendChild(estrela);
        (function (el, x, y) {
          requestAnimationFrame(function () {
            el.style.transform = "translate(" + x + "px," + y + "px) rotate(" + (Math.random() * 360) + "deg)";
            el.style.opacity = "0";
          });
          setTimeout(function () { el.remove(); }, 1500);
        })(estrela, Math.cos(angulo) * distancia, Math.sin(angulo) * distancia + 60);
      }
      try {
        var fala = new SpeechSynthesisUtterance(saudacao.replace(/[^\p{L}\p{N} !.,]/gu, "").trim());
        fala.lang = "pt-BR";
        fala.pitch = 0.75;
        fala.rate = 0.92;
        var vozes = speechSynthesis.getVoices().filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf("pt") === 0; });
        var masculina = vozes.find(function (v) { return /male|masculin|daniel|ricardo|felipe|thiago|lucas|paulo|carlos|jo[aã]o|antonio|antônio/i.test(v.name) && !/female|feminin/i.test(v.name); });
        if (masculina) fala.voice = masculina;
        speechSynthesis.speak(fala);
      } catch (e) {}
      setTimeout(function () {
        balao.style.opacity = "0";
        balao.style.transform = "translate(-50%,-70%) scale(.85)";
        setTimeout(function () { balao.remove(); }, 400);
      }, 2600);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", colocarFigurinha);
  else colocarFigurinha();
})();
