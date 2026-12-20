// Visual de fim de ano do Frases de Messias
// 1 a 25 de dezembro: clima de Natal (neve, luzinhas coloridas, banner de Natal)
// 26 de dezembro a 6 de janeiro: clima de Ano Novo (brilhos dourados, banner de Ano Novo)
// Fora desse periodo o script nao faz nada, entao o visual some sozinho em janeiro.
(function () {
  "use strict";

  var agora = new Date();
  var mes = agora.getMonth() + 1; // 1-12
  var dia = agora.getDate();

  var tema = null;
  if (mes === 12 && dia <= 25) tema = "natal";
  else if ((mes === 12 && dia >= 26) || (mes === 1 && dia <= 6)) tema = "ano-novo";
  if (!tema) return;

  var reduzirMovimento = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.documentElement.classList.add("fim-de-ano", "fim-de-ano-" + tema);

  var estilo = document.createElement("style");
  estilo.textContent = [
    ".fim-de-ano-luzes{position:fixed;top:0;left:0;right:0;height:26px;z-index:9998;pointer-events:none;display:flex;justify-content:space-around;align-items:flex-start;overflow:hidden}",
    ".fim-de-ano-luzes i{width:9px;height:9px;border-radius:50%;margin-top:7px;flex:0 0 auto;animation:fimDeAnoPisca 1.6s ease-in-out infinite alternate}",
    ".fim-de-ano-luzes i:nth-child(4n+1){background:#e63946;box-shadow:0 0 10px 3px rgba(230,57,70,.75)}",
    ".fim-de-ano-luzes i:nth-child(4n+2){background:#f4c96b;box-shadow:0 0 10px 3px rgba(244,201,107,.8)}",
    ".fim-de-ano-luzes i:nth-child(4n+3){background:#2a9d5c;box-shadow:0 0 10px 3px rgba(42,157,92,.75)}",
    ".fim-de-ano-luzes i:nth-child(4n+4){background:#4cc9f0;box-shadow:0 0 10px 3px rgba(76,201,240,.75)}",
    ".fim-de-ano-ano-novo .fim-de-ano-luzes i{background:#f4c96b;box-shadow:0 0 10px 3px rgba(244,201,107,.85)}",
    ".fim-de-ano-ano-novo .fim-de-ano-luzes i:nth-child(3n){background:#fff3d6;box-shadow:0 0 10px 3px rgba(255,243,214,.9)}",
    "@keyframes fimDeAnoPisca{from{opacity:.35;transform:translateY(0)}to{opacity:1;transform:translateY(3px)}}",
    "#fimDeAnoNeve{position:fixed;inset:0;z-index:9997;pointer-events:none}",
    "html.fim-de-ano header{border-bottom:3px solid #f4c96b}",
    ".fim-de-ano-banner{max-width:960px;margin:18px auto 6px;padding:22px 18px;border-radius:18px;text-align:center;color:#fff;background:linear-gradient(135deg,#071936 0%,#8f2438 55%,#b93645 100%);box-shadow:0 10px 28px rgba(7,25,54,.35);border:2px solid #f4c96b}",
    ".fim-de-ano-ano-novo .fim-de-ano-banner{background:linear-gradient(135deg,#071936 0%,#103b72 55%,#8a6a1f 130%)}",
    ".fim-de-ano-banner h2{margin:0 0 6px;font-size:1.55rem;color:#f4c96b}",
    ".fim-de-ano-banner p{margin:0 0 14px;font-size:1rem;line-height:1.45}",
    ".fim-de-ano-banner .fim-de-ano-botoes{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}",
    ".fim-de-ano-banner a{display:inline-block;padding:11px 18px;border-radius:999px;background:#f4c96b;color:#071936;font-weight:700;text-decoration:none}",
    ".fim-de-ano-banner a.secundario{background:transparent;color:#fff;border:2px solid #f4c96b}",
    ".fim-de-ano-faixa{overflow:hidden;background:linear-gradient(90deg,#8f2438,#b93645,#17634e,#8f2438);border-bottom:2px solid #f4c96b;padding:7px 0}",
    ".fim-de-ano-ano-novo .fim-de-ano-faixa{background:linear-gradient(90deg,#071936,#103b72,#8a6a1f,#071936)}",
    ".fim-de-ano-faixa-trilho{display:inline-flex;white-space:nowrap;animation:fimDeAnoFaixa 22s linear infinite;will-change:transform}",
    ".fim-de-ano-faixa-trilho span{font-weight:800;font-size:1.05rem;letter-spacing:.06em;color:#fffaf0;text-shadow:0 1px 6px rgba(0,0,0,.45);padding-right:14px}",
    ".fim-de-ano-faixa-trilho b{color:#f4c96b}",
    "@keyframes fimDeAnoFaixa{from{transform:translateX(0)}to{transform:translateX(-50%)}}",
    "@media (prefers-reduced-motion: reduce){.fim-de-ano-luzes i{animation:none}.fim-de-ano-faixa-trilho{animation:none}}"
  ].join("\n");
  document.head.appendChild(estilo);


  // Faixa animada "Feliz Natal" passando no topo do cabecalho
  var cabecalhoFaixa = document.querySelector("header");
  if (cabecalhoFaixa) {
    var faixa = document.createElement("div");
    faixa.className = "fim-de-ano-faixa";
    faixa.setAttribute("aria-hidden", "true");
    var saudacao = tema === "natal"
      ? "<span>🎄 <b>Feliz Natal</b> 🎅</span><span>✨ <b>Feliz Natal</b> 🎄</span><span>🎁 <b>Feliz Natal</b> ✨</span><span>⭐ <b>Feliz Natal</b> 🎅</span>"
      : "<span>🎆 <b>Feliz Ano Novo</b> ✨</span><span>🥂 <b>Feliz Ano Novo</b> 🎆</span><span>⭐ <b>Feliz Ano Novo</b> 🎇</span><span>✨ <b>Feliz Ano Novo</b> 🥂</span>";
    var trilho = document.createElement("div");
    trilho.className = "fim-de-ano-faixa-trilho";
    trilho.innerHTML = saudacao + saudacao + saudacao + saudacao;
    faixa.appendChild(trilho);
    cabecalhoFaixa.insertBefore(faixa, cabecalhoFaixa.firstChild);
  }

  // Luzinhas no topo
  var luzes = document.createElement("div");
  luzes.className = "fim-de-ano-luzes";
  luzes.setAttribute("aria-hidden", "true");
  var quantidade = Math.max(14, Math.min(42, Math.floor(window.innerWidth / 34)));
  for (var i = 0; i < quantidade; i++) {
    var bolinha = document.createElement("i");
    bolinha.style.animationDelay = (i % 8) * 0.18 + "s";
    luzes.appendChild(bolinha);
  }
  document.body.appendChild(luzes);

  // Neve (Natal) ou brilhos dourados subindo (Ano Novo)
  if (!reduzirMovimento) {
    var canvas = document.createElement("canvas");
    canvas.id = "fimDeAnoNeve";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    var particulas = [];
    var total = window.innerWidth < 600 ? 55 : 90;

    function dimensionar() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    dimensionar();
    window.addEventListener("resize", dimensionar);

    for (var p = 0; p < total; p++) {
      particulas.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.2 + Math.random() * 2.6,
        velocidade: 0.35 + Math.random() * 0.9,
        balanco: Math.random() * Math.PI * 2,
        opacidade: 0.35 + Math.random() * 0.6
      });
    }

    (function animar() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var j = 0; j < particulas.length; j++) {
        var floco = particulas[j];
        floco.balanco += 0.008;
        floco.x += Math.sin(floco.balanco) * 0.45;
        if (tema === "natal") {
          floco.y += floco.velocidade;
          if (floco.y > canvas.height + 6) { floco.y = -6; floco.x = Math.random() * canvas.width; }
          ctx.fillStyle = "rgba(255,255,255," + floco.opacidade + ")";
        } else {
          floco.y -= floco.velocidade * 0.8;
          if (floco.y < -6) { floco.y = canvas.height + 6; floco.x = Math.random() * canvas.width; }
          ctx.fillStyle = "rgba(244,201,107," + floco.opacidade + ")";
        }
        ctx.beginPath();
        ctx.arc(floco.x, floco.y, floco.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(animar);
    })();
  }

  // Banner festivo so na pagina inicial
  var caminho = window.location.pathname;
  var paginaInicial = caminho === "/" || caminho.endsWith("/index.html") || caminho.endsWith("frasesdemessias.com.br");
  if (!paginaInicial) return;

  function diasAte(alvo) {
    var hoje = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
    return Math.round((alvo - hoje) / 86400000);
  }

  var banner = document.createElement("section");
  banner.className = "fim-de-ano-banner";
  if (tema === "natal") {
    var faltamNatal = diasAte(new Date(agora.getFullYear(), 11, 25));
    var contagem = faltamNatal === 0 ? "Hoje é Natal! 🎄"
      : faltamNatal === 1 ? "Falta 1 dia para o Natal 🎄"
      : "Faltam " + faltamNatal + " dias para o Natal 🎄";
    banner.innerHTML =
      "<h2>🎄 Feliz Natal!</h2>" +
      "<p>" + contagem + "<br>Palavras que inspiram. Fé que transforma. Compartilhe uma frase de Natal com quem você ama.</p>" +
      '<div class="fim-de-ano-botoes">' +
      '<a href="frases-de-natal.html">🎄 Frases de Natal</a>' +
      '<a class="secundario" href="criar-imagem.html">✦ Criar imagem de Natal</a>' +
      "</div>";
  } else {
    var anoNovo = mes === 12
      ? new Date(agora.getFullYear() + 1, 0, 1)
      : new Date(agora.getFullYear(), 0, 1);
    var faltamAnoNovo = diasAte(anoNovo);
    var contagemAno = faltamAnoNovo <= 0 ? "Feliz Ano Novo! 🎆"
      : faltamAnoNovo === 1 ? "Falta 1 dia para o Ano Novo 🎆"
      : "Faltam " + faltamAnoNovo + " dias para o Ano Novo 🎆";
    banner.innerHTML =
      "<h2>🎆 Feliz Ano Novo!</h2>" +
      "<p>" + contagemAno + "<br>Comece o ano com fé, esperança e palavras que inspiram.</p>" +
      '<div class="fim-de-ano-botoes">' +
      '<a href="frases-de-ano-novo.html">🎆 Frases de Ano Novo</a>' +
      '<a class="secundario" href="frases-de-reveillon.html">🎇 Frases de Réveillon</a>' +
      "</div>";
  }

  var cabecalho = document.querySelector("header");
  if (cabecalho && cabecalho.parentNode) {
    cabecalho.parentNode.insertBefore(banner, cabecalho.nextSibling);
  } else {
    document.body.insertBefore(banner, document.body.firstChild);
  }
})();
