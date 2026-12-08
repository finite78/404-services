/* 404 SERVICES — bg.js
   Fondo común de todas las páginas: letras gigantes a los lados (el rótulo de hero-logo.js en contorno),
   líneas tipo pantalla, barrido de luz, grano y viñeta. En la portada el fondo ya viene en el HTML. */
(() => {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const LOGO = window.RX_LOGO;

  let bg = document.querySelector(".rx-bg");
  if (!bg) {
    bg = document.createElement("div");
    bg.className = "rx-bg";
    bg.setAttribute("aria-hidden", "true");
    bg.innerHTML =
      '<div class="rx-type rx-type--l" data-glitch><div class="rx-type-scroll"><div class="rx-type-drift"></div></div></div>' +
      '<div class="rx-type rx-type--r" data-glitch><div class="rx-type-scroll"><div class="rx-type-drift"></div></div></div>' +
      '<div class="rx-lines"></div><div class="rx-sweep"></div><div class="rx-grain"></div><div class="rx-vignette"></div>';
    document.body.prepend(bg);
  }
  document.documentElement.classList.add("has-rx-bg");

  // letras gigantes en contorno
  if (LOGO) {
    const vb = LOGO.viewBox;
    bg.querySelectorAll(".rx-type-drift").forEach((d, i) => {
      if (d.firstChild) return;
      const line = LOGO.lines[i] || LOGO.lines[0];
      const s = document.createElementNS(NS, "svg");
      s.setAttribute("viewBox", `${vb[0]} ${line.y0 - 4} ${vb[2]} ${line.y1 - line.y0 + 8}`);
      s.setAttribute("focusable", "false");
      const g = document.createElementNS(NS, "g");
      line.letters.forEach((dd) => {
        const p = document.createElementNS(NS, "path");
        p.setAttribute("d", dd);
        g.appendChild(p);
      });
      s.appendChild(g);
      d.appendChild(s);
    });
  }

  // glitch de vez en cuando (en la portada ya lo hace hero.js)
  if (!document.querySelector("[data-rx]")) {
    const targets = [...bg.querySelectorAll("[data-glitch]")];
    const fire = () => {
      if (!document.hidden && !reduced.matches) {
        const t = targets[Math.floor(Math.random() * targets.length)];
        t.classList.add("is-glitch");
        setTimeout(() => t.classList.remove("is-glitch"), 420);
      }
      setTimeout(fire, 7000 + Math.random() * 11000);
    };
    setTimeout(fire, 5000);
  }
})();
