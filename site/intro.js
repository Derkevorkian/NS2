/* Animation d'ouverture : affichée une fois par visite (onglet), jamais si
   l'utilisateur a demandé à réduire les animations. Chargé dans <head> pour
   éviter tout flash du contenu avant l'animation. */
(function () {
  "use strict";
  var root = document.documentElement;
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.sessionStorage.getItem("yerguir-intro")) return;
    window.sessionStorage.setItem("yerguir-intro", "1");
  } catch (e) { /* stockage indisponible : on montre l'animation */ }
  root.classList.add("intro-on");
})();
