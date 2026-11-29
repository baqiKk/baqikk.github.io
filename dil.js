// TR / EN dil seçimi.
// İlk ziyarette tarayıcı dili Türkçeyse Türkçe, değilse İngilizce açılır; bu karar <head>'deki
// küçük satır içi betikle sayfa boyanmadan önce <html lang> üzerine yazılır.
// Ziyaretçi #langBtn ile değiştirirse seçim "baqikk_lang" anahtarında saklanır ve sonraki
// ziyaretlerde otomatik algılamanın önüne geçer.
// Çevrilecek öğeler Türkçe metni içerir ve İngilizcesini data-en özniteliğinde taşır.
// Dil değişince "langchange" olayı yayınlanır (kartlar ve tema düğmesi buna göre yenilenir).
(function () {
  const KEY = "baqikk_lang";
  const root = document.documentElement;
  const current = () => (root.lang === "en" ? "en" : "tr");

  function apply(l) {
    root.lang = l;
    document.querySelectorAll("[data-en]").forEach(el => {
      if (el.dataset.tr == null) el.dataset.tr = el.textContent;
      el.textContent = l === "en" ? el.dataset.en : el.dataset.tr;
    });
    const t = document.querySelector("title[data-en]");
    if (t) document.title = l === "en" ? t.dataset.en : t.dataset.tr;
    const b = document.getElementById("langBtn");
    if (b) {
      b.textContent = l === "en" ? "TR" : "EN";
      const tip = l === "en" ? "Türkçeye geç" : "Switch to English";
      b.title = tip; b.setAttribute("aria-label", tip);
    }
    const lb = document.getElementById("langLabel");
    if (lb) lb.textContent = l === "en" ? "Language" : "Dil";
    document.dispatchEvent(new Event("langchange"));
  }

  apply(current());
  const b = document.getElementById("langBtn");
  if (b) b.onclick = () => {
    const l = current() === "en" ? "tr" : "en";
    try { localStorage.setItem(KEY, l); } catch (e) {}
    apply(l);
  };
})();
