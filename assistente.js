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
  // O assistente fica no menu do site; no lugar do botão flutuante
  // entra a figurinha animada do Messias (abaixo, neste arquivo).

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
    var nav = document.querySelector("header nav");
    if (nav && !nav.querySelector('a[href="assistente.html"]')) {
      var linkAssistente = document.createElement("a");
      linkAssistente.href = "assistente.html";
      linkAssistente.textContent = "💬 Assistente";
      nav.appendChild(linkAssistente);
    }
    var img = document.createElement("img");
    img.className = "figurinha-messias";
    img.src = "imagens/figurinha-messias.svg";
    img.alt = "Figurinha animada do Messias";
    img.style.cssText = "position:fixed;right:14px;bottom:82px;width:86px;height:86px;z-index:9999;filter:drop-shadow(0 6px 14px rgba(0,0,0,.5));";
    document.body.appendChild(img);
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
        if (saudacao.indexOf("Feliz Natal") !== -1) {
          new Audio("data:audio/mpeg;base64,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4uGi62c9wQEF4qAl2IqTfWQFQllI4kypqkCv9yXggNv20ZZDT9TQBi60mCyybkTpukr/+1LEwgIKMLkxTDBrCWceJYmEDmFeV78Ou0wCCAc6D6a1i1TRdc7vg/I83/tNdlITitEZe8W3yhyvjX8/6GAWBQHSDgl3gq5Ed5G0cFE9hjl2X5ZdGGsv5au0UYimTuSraFRM1EcR//bObIqIQUiLUyk+3diMOCFp2i2jE/P/z8iOlc31v0us/yFgsVIYcisyxVhZAAAKAFosALnECxQYoRwEREsXSY615UrY0fG4vA0iWN2BNAkBsrJI7TUpHe1qR8zYbS5n/8pOOKECsd7fFP/7UsTKAAo0uywsJG9JaB6maYGa6c44m59trKqS5ksmWJXtdHf3bKRXiY/m564nay0gTxL8HUAAAAho9iMVCsRhMAAABasOZQEsV14o6stW52f8eEWpLU9f2lYPgROcPfpGAJjQ0ALSWC//v+78XawzKda0////qlV03B8o+7UroojO///77u/QZyjB9qj/SuNTP///9PSUOV+WXqKU3qaal0d/////dr8N8v5cppTKIjYtVrUz/u3ohIJAYClf9leISJ4aMLAb/t//GjFRUoqq//tSxNIDCqDDLEwkcQlXH2YNhA5YTM3QwEBGFARMAlL/6VARJBgIVQoEBCjCgKwCKN1S4oCJIMBBUFn6Sx4SuEJ2///llhpQKnQaHnfER4FToMnZ4qtxZUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LE2oAL1OUvVYWAClidpjczgABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsS+A8jQeJpcMYAAAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV").play();
          throw { vozDoMessias: true };
        }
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
