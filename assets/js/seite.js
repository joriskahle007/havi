// Großansicht für Galerie-Fotos und Filter im Tagebuch. Kein Framework nötig.
(function () {
  "use strict";

  /* ---------- Großansicht ---------- */
  var dialog = document.querySelector(".gross");
  if (dialog && typeof dialog.showModal === "function") {
    var img = dialog.querySelector("img");
    var text = dialog.querySelector("figcaption");
    var gruppe = [];
    var pos = 0;

    function zeige(i) {
      pos = (i + gruppe.length) % gruppe.length;
      var a = gruppe[pos];
      img.src = a.getAttribute("href");
      img.alt = a.dataset.text || "";
      text.textContent = a.dataset.text || "";
      var mehrere = gruppe.length > 1;
      dialog.querySelector(".gross__zurueck").hidden = !mehrere;
      dialog.querySelector(".gross__weiter").hidden = !mehrere;
    }

    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[data-gross]");
      if (!a) return;
      e.preventDefault();
      var galerie = a.closest(".galerie");
      gruppe = Array.prototype.slice.call((galerie || document).querySelectorAll("a[data-gross]"));
      zeige(gruppe.indexOf(a));
      dialog.showModal();
    });

    dialog.querySelector(".gross__zurueck").addEventListener("click", function () { zeige(pos - 1); });
    dialog.querySelector(".gross__weiter").addEventListener("click", function () { zeige(pos + 1); });
    dialog.querySelector(".gross__zu").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog || e.target.tagName === "FIGURE") dialog.close(); });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") zeige(pos - 1);
      if (e.key === "ArrowRight") zeige(pos + 1);
    });

    // Wischen auf dem Handy
    var startX = null;
    dialog.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    dialog.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) zeige(pos + (dx < 0 ? 1 : -1));
      startX = null;
    });
  }

  /* ---------- Tagebuch-Filter ---------- */
  var filter = document.querySelector(".filter");
  if (filter) {
    var eintraege = document.querySelectorAll(".liste__eintrag");
    var leer = document.querySelector(".filter__leer");
    filter.addEventListener("click", function (e) {
      var knopf = e.target.closest("button[data-filter]");
      if (!knopf) return;
      var wert = knopf.dataset.filter;
      var wurf = knopf.dataset.wurf;
      filter.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b === knopf ? "true" : "false"); });
      var sichtbar = 0;
      eintraege.forEach(function (li) {
        var daten = li.dataset.filter || "";
        var an = wert === "alle" || daten.indexOf("|" + wert + "|") !== -1 || (wurf && daten.indexOf("|" + wurf + "|") !== -1);
        li.hidden = !an;
        if (an) sichtbar++;
      });
      if (leer) leer.hidden = sichtbar > 0;
    });
    var start = decodeURIComponent(location.hash.slice(1));
    if (start) {
      var knopf = Array.prototype.find.call(filter.querySelectorAll("button[data-filter]"), function (b) { return b.dataset.filter === start; });
      if (knopf) knopf.click();
    }
  }
})();
