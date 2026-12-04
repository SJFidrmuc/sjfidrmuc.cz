// Vložený kontaktní formulář: z Googlu se nic nenačte, dokud návštěvník neklikne na tlačítko.
(function () {
  "use strict";
  document.querySelectorAll("[data-formular]").forEach(function (obal) {
    var tlacitko = obal.querySelector("[data-formular-tlacitko]");
    if (!tlacitko) return;
    tlacitko.hidden = false;
    tlacitko.addEventListener("click", function () {
      var ramec = document.createElement("iframe");
      ramec.src = obal.getAttribute("data-formular");
      ramec.title = "Kontaktní formulář";
      ramec.className = "formular-ramec";
      ramec.loading = "lazy";
      ramec.setAttribute("referrerpolicy", "no-referrer");
      obal.innerHTML = "";
      obal.appendChild(ramec);
    });
  });
})();
