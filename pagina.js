(function () {
  function converter() {
    if (window.gtag && ADS.rotulo) gtag("event", "conversion", { send_to: ADS.id + "/" + ADS.rotulo });
  }

  var form = document.getElementById("formulario");
  var nome = document.getElementById("f-nome");
  var leitura = document.getElementById("f-leitura");
  var pergunta = document.getElementById("f-pergunta");

  document.querySelectorAll("a[data-leitura]").forEach(function (a) {
    a.addEventListener("click", function () { leitura.value = a.dataset.leitura; });
  });

  document.querySelectorAll("[data-tema]").forEach(function (b) {
    b.addEventListener("click", function () {
      leitura.value = b.dataset.tema;
      pergunta.value = b.textContent;
      pergunta.focus();
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var n = nome.value.trim(), p = pergunta.value.trim();
    var msg = "Oi, Kei!" + (n ? " Aqui é " + n + "." : "") +
      (leitura.value ? " Quero a leitura: " + leitura.value + "." : " Quero ajuda para escolher a leitura.") +
      (p ? "\nMinha pergunta: " + p : "");
    converter();
    window.open("https://wa.me/5511999395714?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  document.querySelectorAll("a[data-wpp]").forEach(function (a) {
    a.href = "https://wa.me/5511999395714?text=" + encodeURIComponent(a.dataset.wpp);
    a.target = "_blank";
    a.rel = "noopener";
    a.addEventListener("click", converter);
  });

  if (!ADS.id) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" });

  var aviso = document.getElementById("consentimento");
  var escolha = null;
  try { escolha = localStorage.getItem("consentimento"); } catch (e) {}

  function carregar() {
    // a tag só é baixada depois do aceite
    gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted" });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ADS.id);
    document.head.appendChild(s);
    gtag("js", new Date());
    gtag("config", ADS.id);
  }

  if (escolha === "sim") carregar();
  else if (!escolha) aviso.hidden = false;

  aviso.addEventListener("click", function (e) {
    var v = e.target.dataset.consent;
    if (!v) return;
    try { localStorage.setItem("consentimento", v); } catch (err) {}
    aviso.hidden = true;
    if (v === "sim") carregar();
  });
})();
