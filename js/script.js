/* =====================================================================
   script.js : le seul script du site (aucune dépendance)
   Rôle : lightbox. Cliquer sur n'importe quelle image portant la classe
   "zoomable" l'ouvre en grand ; clic, bouton × ou touche Échap pour fermer.
   Pour activer la lightbox sur une nouvelle image : <img class="zoomable" ...>
   ===================================================================== */
(function () {
  "use strict";

  // Création de la fenêtre (une seule fois, cachée par défaut)
  var box = document.createElement("div");
  box.className = "lightbox";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Image agrandie");
  box.innerHTML = '<button type="button" aria-label="Fermer">&times;</button><img alt="">';
  document.body.appendChild(box);

  var bigImg = box.querySelector("img");
  var closeBtn = box.querySelector("button");
  var lastFocus = null;

  function open(img) {
    lastFocus = document.activeElement;
    bigImg.src = img.currentSrc || img.src;
    bigImg.alt = img.alt;
    box.hidden = false;
    closeBtn.focus();
  }
  function close() {
    box.hidden = true;
    bigImg.removeAttribute("src");
    if (lastFocus) lastFocus.focus();
  }

  // Délégation : fonctionne aussi pour les images ajoutées plus tard
  document.addEventListener("click", function (e) {
    var img = e.target.closest("img.zoomable");
    if (img) open(img);
  });
  box.addEventListener("click", close);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !box.hidden) close();
  });
})();
