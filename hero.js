/* 404 SERVICES — hero.js
   Entrada de la portada: parallax con el ratón, fantasma ASCII y barra superior en movimiento. */
(() => {
  "use strict";
  const root = document.querySelector("[data-rx]");
  if (!root) return;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");

  /* ---------- Barra superior en movimiento ---------- */
  function initMarquee() {
    const bar = document.querySelector(".topbar");
    if (!bar) return;
    const discord = typeof CONFIG !== "undefined" && CONFIG.discordUrl ? CONFIG.discordUrl : "";
    const items = [
      ["Instant delivery on every order", "products.html", false],
      ["Questions? Open a ticket on our Discord", discord, true],
      ["Premium software, zero hassle", "products.html", false],
    ];
    const track = (hidden) =>
      `<div class="rx-track"${hidden ? ' aria-hidden="true"' : ""}>` +
      items.map(([t, h, ext]) => h
        ? `<a href="${h}"${ext ? ' target="_blank" rel="noopener"' : ""}${hidden ? ' tabindex="-1"' : ""}>${t}</a>`
        : `<span${hidden ? ' aria-hidden="true"' : ""}>${t}</span>`).join("") +
      `</div>`;
    bar.classList.add("rx-marquee");
    bar.innerHTML = track(false) + track(true);
  }

  /* ---------- Parallax con el ratón (muelle) ---------- */
  function initParallax() {
    if (!finePointer.matches) return;
    const layers = [...root.querySelectorAll("[data-depth]")].map((n) => ({ n, d: +n.dataset.depth, x: 0, y: 0, vx: 0, vy: 0 }));
    const K = 60, C = 14;
    let tx = 0, ty = 0, raf = 0, last = 0, onScreen = true;
    const tick = (now) => {
      const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
      last = now;
      let moving = false;
      for (const l of layers) {
        const gx = tx * l.d, gy = ty * l.d;
        l.vx += ((gx - l.x) * K - l.vx * C) * dt;
        l.vy += ((gy - l.y) * K - l.vy * C) * dt;
        l.x += l.vx * dt;
        l.y += l.vy * dt;
        if (Math.abs(gx - l.x) + Math.abs(gy - l.y) + Math.abs(l.vx) + Math.abs(l.vy) > 0.02) moving = true;
        l.n.style.translate = `${l.x.toFixed(2)}px ${l.y.toFixed(2)}px`;
      }
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || reduced.matches) return;
      tx = onScreen ? e.clientX - innerWidth / 2 : 0;
      ty = onScreen ? e.clientY - innerHeight / 2 : 0;
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }, { passive: true });
    new IntersectionObserver(([en]) => { onScreen = en.isIntersecting; if (!onScreen) { tx = ty = 0; } }).observe(root);
  }

  /* ---------- Fantasma ASCII del logo ---------- */
  function initGhost() {
    const pre = root.querySelector(".rx-ghost");
    if (!pre || reduced.matches) return;
    const RAMP = " .,:;=+*x%#@";
    const img = new Image();
    img.src = "assets/logo.png";
    img.onload = () => {
      const cols = 44, rows = Math.round(cols * (img.height / img.width) * 0.55);
      const c = document.createElement("canvas");
      c.width = cols; c.height = rows;
      const g = c.getContext("2d", { willReadFrequently: true });
      g.drawImage(img, 0, 0, cols, rows);
      const px = g.getImageData(0, 0, cols, rows).data;
      const base = [];
      for (let y = 0; y < rows; y++) {
        const row = [];
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const v = (px[i + 3] / 255) * ((px[i] + px[i + 1] + px[i + 2]) / 765);
          row.push(Math.min(RAMP.length - 1, Math.round(v * (RAMP.length - 1))));
        }
        base.push(row);
      }
      // borde difuso alrededor de la silueta, como en el original
      const glyph = base.map((r, y) => r.map((v, x) => {
        if (v) return v;
        const near = [[0, 1], [0, -1], [1, 0], [-1, 0]].some(([dy, dx]) => (base[y + dy] || [])[x + dx] > 2);
        return near && Math.random() < 0.6 ? 1 + Math.floor(Math.random() * 2) : 0;
      }));
      const render = () => glyph.map((r) => r.map((v) => {
        if (!v) return " ";
        const j = Math.random() < 0.06 ? Math.max(1, Math.min(RAMP.length - 1, v + (Math.random() < 0.5 ? -1 : 1))) : v;
        return RAMP[j];
      }).join("")).join("\n");

      let visible = true, life = null, timer = 0, lastDraw = 0, raf = 0;
      const spawn = () => {
        if (innerWidth < 1100 || !visible || document.hidden) { timer = setTimeout(spawn, 2000); return; }
        pre.textContent = render();
        const w = pre.offsetWidth, h = pre.offsetHeight;
        const gutter = Math.max(0, (innerWidth - 980) / 2 - w - 24);
        const left = Math.random() < 0.5;
        const x = left ? 24 + Math.random() * gutter : innerWidth - w - 24 - Math.random() * gutter;
        const y = innerHeight * (0.22 + Math.random() * 0.4);
        life = { x, y, t0: performance.now(), dur: 9000 + Math.random() * 3000, rot: (Math.random() - 0.5) * 4, h };
        raf = requestAnimationFrame(frame);
      };
      const frame = (now) => {
        if (!life) return;
        const p = (now - life.t0) / life.dur;
        if (p >= 1) {
          pre.style.opacity = 0; life = null;
          timer = setTimeout(spawn, 3200 + Math.random() * 1600);
          return;
        }
        const fade = Math.min(1, p / 0.18, (1 - p) / 0.22);
        pre.style.opacity = (0.11 * fade).toFixed(3);
        pre.style.transform = `translate3d(${life.x.toFixed(1)}px, ${(life.y - p * 60).toFixed(1)}px, 0) rotate(${life.rot}deg)`;
        if (now - lastDraw > 83) { pre.textContent = render(); lastDraw = now; } // 12 fps, a propósito
        raf = requestAnimationFrame(frame);
      };
      new IntersectionObserver(([en]) => { visible = en.intersectionRatio >= 0.25; }, { threshold: [0, 0.25] }).observe(root);
      timer = setTimeout(spawn, 3000); // después de la intro del logo
    };
  }

  initMarquee();
  initParallax();
  initGhost();
})();
