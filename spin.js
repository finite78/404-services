/* ==========================================================================
   404 SERVICES — Welcome Spin
   Tragaperras 1x3 que aparece a los visitantes nuevos y regala un cupón.
   Los códigos existen en Komerza → Discounts (globales):
     SPIN5 (5%), SPIN10 (10%), SPIN15 (15%), SPIN20 (20%, limitado a 25 usos)
   Para cambiar premios o probabilidades, edita PRIZES (w = peso).
   ========================================================================== */
(() => {
  "use strict";
  if (document.body.classList.contains("vf-page")) return;

  const PRIZES = [
    { pct: 5, code: "SPIN5", w: 45 },
    { pct: 10, code: "SPIN10", w: 35 },
    { pct: 15, code: "SPIN15", w: 17 },
    { pct: 20, code: "SPIN20", w: 3 },
  ];
  const OPEN_AFTER = 4500;               // ms antes de mostrarla
  const KEEP_DAYS = 14;                  // días que se recuerda el premio
  const KEY = "rb_spin", KEY_MUTE = "rb_spin_mute", KEY_LATER = "rb_spin_later";
  const LOGO = "assets/logo.png";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const store = {
    get(k, s = localStorage) { try { return JSON.parse(s.getItem(k)); } catch { return null; } },
    set(k, v, s = localStorage) { try { s.setItem(k, JSON.stringify(v)); } catch {} },
  };
  let saved = store.get(KEY);
  if (saved && Date.now() - saved.t > KEEP_DAYS * 864e5) saved = null;

  const css = document.createElement("link");
  css.rel = "stylesheet"; css.href = "spin.css";
  // la ruleta no se muestra hasta que su CSS ha cargado (si no, se ve un instante sin estilo)
  let cssReady = false;
  const ready = new Promise((r) => css.addEventListener("load", () => { cssReady = true; r(); }));
  document.head.appendChild(css);
  if (!document.querySelector('link[href*="Anybody"]')) {
    const f = document.createElement("link");
    f.rel = "stylesheet"; f.href = "https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@150,800&display=swap";
    document.head.appendChild(f);
  }

  /* ---------- Símbolos ---------- */
  const SYMS = ["5", "10", "15", "20", "R"];
  const symHtml = (s) => s === "R" ? `<img src="${LOGO}" alt="">` : `<span><b>${s}</b><small>%</small></span>`;
  const rand = (a) => a[Math.floor(Math.random() * a.length)];
  const pickPrize = () => {
    let r = Math.random() * PRIZES.reduce((n, p) => n + p.w, 0);
    for (const p of PRIZES) { if ((r -= p.w) < 0) return p; }
    return PRIZES[0];
  };

  /* ---------- Sonido (WebAudio, sin archivos) ---------- */
  let ac = null, muted = store.get(KEY_MUTE) === true;
  const audio = () => { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch {} } return ac; };
  function tone(freq, dur, type = "sine", vol = 0.05, when = 0, slide = 0) {
    const a = audio(); if (!a || muted) return;
    const t = a.currentTime + when, o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  const sfx = {
    tick: (i) => tone(1500 + i * 180, 0.028, "square", 0.018),
    stop: () => { tone(140, 0.18, "sine", 0.14, 0, 60); tone(2400, 0.03, "square", 0.02); },
    lever: () => tone(320, 0.25, "sawtooth", 0.03, 0, 90),
    near: () => tone(880, 0.5, "triangle", 0.025, 0, 1320),
    win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => { tone(f, 0.32, "triangle", 0.07, i * 0.085); tone(f * 2, 0.2, "sine", 0.02, i * 0.085 + 0.02); }),
  };

  /* ---------- Marcado ---------- */
  const ic = {
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    on: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
    off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m23 9-6 6M17 9l6 6"/></svg>',
  };
  const bulbs = (cls) => `<div class="sp-bulbs ${cls}">${Array.from({ length: 16 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>`;
  const ov = document.createElement("div");
  ov.className = "sp-overlay";
  ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-labelledby", "sp-title");
  ov.innerHTML = `
    <canvas aria-hidden="true"></canvas>
    <div class="sp-machine">
      <button class="sp-lever" type="button" aria-label="Pull the lever"><span class="base"></span><span class="arm"><span class="knob"></span></span></button>
      <div class="sp-inner">
        <button class="sp-close sp-mute${muted ? " off" : ""}" type="button" aria-label="Sound">${muted ? ic.off : ic.on}</button>
        <button class="sp-close" type="button" aria-label="Close">${ic.x}</button>
        <div class="sp-head">
          <span class="sp-kicker"><img src="${LOGO}" alt="">Welcome spin</span>
          <h2 class="sp-title" id="sp-title">Spin to <span>win</span></h2>
          <p class="sp-sub">New here? You get one free spin for a discount on any product.</p>
        </div>
        <div class="sp-frame">
          ${bulbs("top")}${bulbs("bot")}
          <div class="sp-reels">
            ${[0, 1, 2].map(() => `<div class="sp-reel"><div class="sp-strip"></div></div>`).join("")}
            <div class="sp-line" aria-hidden="true"></div>
          </div>
        </div>
        <div class="sp-actions">
          <div class="sp-pre">
            <button class="sp-spin" type="button">Spin</button>
            <div class="sp-odds">${PRIZES.map((p) => `<span${p.pct >= 20 ? ' class="j"' : ""}>${p.pct}% OFF</span>`).join("")}</div>
            <p class="sp-note">One spin per visitor · Works on every product</p>
          </div>
          <div class="sp-prize" aria-live="polite">
            <p class="sp-won">You won</p>
            <p class="sp-amount"></p>
            <div class="sp-code"><output></output><button class="sp-copy" type="button">Copy</button></div>
            <a class="btn btn--accent btn--block" href="products.html">Use it now</a>
            <p class="sp-hint">Show this code in your Discord ticket to claim it.</p>
          </div>
        </div>
      </div>
    </div>`;
  ov.style.display = "none";
  document.body.appendChild(ov);

  const $ = (s) => ov.querySelector(s);
  const machine = $(".sp-machine"), strips = [...ov.querySelectorAll(".sp-strip")], reels = [...ov.querySelectorAll(".sp-reel")];
  const spinBtn = $(".sp-spin"), lever = $(".sp-lever"), muteBtn = $(".sp-mute"), canvas = $("canvas");
  const th = () => reels[0].clientHeight / 3;

  const fill = (strip, syms) => { strip.innerHTML = syms.map((s) => `<div class="sp-sym${s === "R" ? "" : " hot"}">${symHtml(s)}</div>`).join(""); };
  strips.forEach((s) => fill(s, [rand(SYMS), rand(SYMS), rand(SYMS)]));

  /* ---------- Abrir / cerrar ---------- */
  let spinning = false, lastFocus = null;
  function open() {
    if (!cssReady) return void ready.then(open);
    if (ov.classList.contains("open")) return;
    lastFocus = document.activeElement;
    ov.classList.add("open"); document.documentElement.style.overflow = "hidden";
    chip.classList.remove("show");
    setTimeout(() => (saved ? $(".sp-copy") : spinBtn).focus({ preventScroll: true }), 400);
  }
  function close() {
    if (spinning) return;
    ov.classList.remove("open"); document.documentElement.style.overflow = "";
    if (!saved) store.set(KEY_LATER, 1, sessionStorage);
    lastFocus?.focus?.({ preventScroll: true });
    setTimeout(updateChip, 500);
  }
  ov.querySelectorAll(".sp-close:not(.sp-mute)").forEach((b) => b.addEventListener("click", close));
  ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && ov.classList.contains("open")) close(); });
  muteBtn.addEventListener("click", () => {
    muted = !muted; store.set(KEY_MUTE, muted);
    muteBtn.classList.toggle("off", muted); muteBtn.innerHTML = muted ? ic.off : ic.on;
  });

  /* ---------- Giro ---------- */
  const ty = (el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).m42;

  function spinReel(i, target, dur) {
    const strip = strips[i], h = th();
    const len = 22 + i * 7;
    const syms = [...strip.children].slice(-3).map((n) => n.querySelector("img") ? "R" : n.querySelector("b").textContent);
    while (syms.length < len) syms.push(rand(SYMS));
    syms[len - 2] = target;                                   // fila central final
    syms[len - 3] = rand(SYMS.filter((s) => s !== target));
    syms[len - 1] = rand(SYMS.filter((s) => s !== target));
    fill(strip, syms);
    strip.style.transform = "translateY(0)";
    const end = -(len - 3) * h, over = end - h * 0.16;
    return new Promise((res) => {
      const a = strip.animate([
        { transform: "translateY(0)", filter: "blur(0)" },
        { transform: `translateY(${h * 0.22}px)`, filter: "blur(0)", offset: 0.06, easing: "cubic-bezier(.5,0,.75,0)" },
        { transform: `translateY(${end * 0.18}px)`, filter: "blur(2.6px)", offset: 0.24 },
        { transform: `translateY(${over}px)`, filter: "blur(0)", offset: 0.9, easing: "cubic-bezier(.2,.8,.3,1)" },
        { transform: `translateY(${end}px)`, filter: "blur(0)" },
      ], { duration: dur, easing: "linear", fill: "forwards" });
      let last = 0, lastT = 0;
      const loop = (t) => {
        const row = Math.floor(-ty(strip) / h);
        if (row !== last && t - lastT > 32) { sfx.tick(i); lastT = t; }
        last = row;
        if (a.playState === "running") requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
      a.onfinish = () => {
        strip.style.transform = `translateY(${end}px)`; a.cancel();
        sfx.stop(); reels[i].classList.remove("near");
        reels[i].animate([{ transform: "translateY(0)" }, { transform: "translateY(3px)" }, { transform: "translateY(0)" }], { duration: 180 });
        res(strip.children[len - 2]);
      };
    });
  }

  async function spin() {
    if (spinning || saved) return;
    spinning = true; audio()?.resume?.();
    spinBtn.disabled = true; lever.disabled = true;
    lever.classList.add("pull"); sfx.lever();
    setTimeout(() => lever.classList.remove("pull"), 420);
    machine.classList.add("spinning");
    const prize = pickPrize(), sym = String(prize.pct);
    const k = reduce ? 0.35 : 1;
    const durs = [2100 * k, 2800 * k, 4100 * k];
    const wins = [];
    const jobs = durs.map((d, i) => spinReel(i, sym, d).then((el) => {
      wins[i] = el;
      if (i === 1) { reels[2].classList.add("near"); sfx.near(); }
    }));
    await Promise.all(jobs);
    machine.classList.remove("spinning"); machine.classList.add("won");
    wins.forEach((el) => el.classList.add("win"));
    sfx.win(); if (!reduce) confetti();
    saved = { code: prize.code, pct: prize.pct, t: Date.now() };
    store.set(KEY, saved);
    setTimeout(() => { reveal(true); spinning = false; }, 1100);
  }
  spinBtn.addEventListener("click", spin);
  lever.addEventListener("click", spin);

  function reveal(animate) {
    $(".sp-amount").textContent = `${saved.pct}% OFF`;
    $(".sp-title").innerHTML = "You <span>won</span>";
    $(".sp-sub").textContent = "Your discount is ready. It works on every product in the store.";
    const out = $(".sp-code output");
    machine.classList.add("revealed");
    if (!animate) {                                   // al reabrir: los rodillos muestran el premio ganado
      strips.forEach((st) => { fill(st, [rand(SYMS), String(saved.pct), rand(SYMS)]); st.style.transform = "translateY(0)"; st.children[1].classList.add("win"); });
      machine.classList.add("won");
    }
    if (!animate || reduce) { out.textContent = saved.code; return; }
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789", code = saved.code;
    let f = 0;
    const iv = setInterval(() => {
      f++;
      out.textContent = [...code].map((c, i) => (f > 6 + i * 3 ? c : rand([...chars]))).join("");
      if (f > 6 + code.length * 3) { clearInterval(iv); out.textContent = code; }
    }, 40);
    $(".sp-copy").focus({ preventScroll: true });
  }

  /* ---------- Copiar ---------- */
  async function copy(btn) {
    try { await navigator.clipboard.writeText(saved.code); }
    catch {
      const t = document.createElement("textarea"); t.value = saved.code; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); } catch {} t.remove();
    }
    if (btn) {
      const old = btn.textContent; btn.textContent = "Copied"; btn.classList.add("ok");
      setTimeout(() => { btn.textContent = old; btn.classList.remove("ok"); }, 1600);
    }
    tone(1320, 0.12, "triangle", 0.05);
  }
  $(".sp-copy").addEventListener("click", (e) => copy(e.currentTarget));

  /* ---------- Confeti ---------- */
  function confetti() {
    const ctx = canvas.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2);
    const W = (canvas.width = innerWidth * dpr), H = (canvas.height = innerHeight * dpr);
    const r = machine.getBoundingClientRect(), cx = (r.left + r.width / 2) * dpr, cy = (r.top + r.height * 0.45) * dpr;
    const cols = ["#e11d48", "#f43f5e", "#fb7185", "#ffc4cf", "#ffffff"];
    const ps = Array.from({ length: 170 }, () => {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4, v = (7 + Math.random() * 12) * dpr;
      return { x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, s: (4 + Math.random() * 6) * dpr, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: rand(cols), o: Math.random() < 0.3, life: 1 };
    });
    const t0 = performance.now();
    const draw = (t) => {
      ctx.clearRect(0, 0, W, H);
      const age = (t - t0) / 1000;
      for (const p of ps) {
        p.vy += 0.32 * dpr; p.vx *= 0.985; p.vy *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.globalAlpha = Math.max(0, 1 - age / 3.2);
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        if (p.o) { ctx.beginPath(); ctx.arc(0, 0, p.s / 2.4, 0, 7); ctx.fill(); }
        else ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2 * (0.4 + Math.abs(Math.sin(p.r * 2))));
        ctx.restore();
      }
      if (age < 3.3) requestAnimationFrame(draw); else ctx.clearRect(0, 0, W, H);
    };
    requestAnimationFrame(draw);
  }

  /* ---------- Píldora flotante ---------- */
  const chip = document.createElement("button");
  chip.type = "button"; chip.className = "sp-chip";
  chip.style.display = "none";
  document.body.appendChild(chip);
  ready.then(() => { ov.style.display = ""; chip.style.display = ""; });
  function updateChip() {
    if (ov.classList.contains("open") || store.get(KEY_LATER + "_x", sessionStorage)) return chip.classList.remove("show");
    if (saved) chip.innerHTML = `<span class="dot"><img src="${LOGO}" alt=""></span><span>${saved.pct}% OFF · <b>${saved.code}</b></span><span class="x" aria-label="Hide">${ic.x}</span>`;
    else if (store.get(KEY_LATER, sessionStorage)) chip.innerHTML = `<span class="dot"><img src="${LOGO}" alt=""></span><span>Free spin</span><span class="x" aria-label="Hide">${ic.x}</span>`;
    else return chip.classList.remove("show");
    chip.querySelector(".x").style.width = "28px";
    requestAnimationFrame(() => chip.classList.add("show"));
  }
  chip.addEventListener("click", (e) => {
    if (e.target.closest(".x")) { store.set(KEY_LATER + "_x", 1, sessionStorage); chip.classList.remove("show"); return; }
    if (saved) { reveal(false); }
    open();
  });

  /* ---------- Cuándo aparece ---------- */
  const checkoutOpen = () => [...document.querySelectorAll("iframe")].some((f) => /komerza/.test(f.src) && f.offsetParent !== null);
  function autoOpen() {
    if (saved || store.get(KEY_LATER, sessionStorage)) return;
    if (checkoutOpen() || document.hidden) return setTimeout(autoOpen, 4000);
    open();
  }
  if (saved) { reveal(false); setTimeout(updateChip, 1200); }
  else if (store.get(KEY_LATER, sessionStorage)) setTimeout(updateChip, 1200);
  else {
    setTimeout(autoOpen, OPEN_AFTER);
    document.addEventListener("mouseout", (e) => { if (!e.relatedTarget && e.clientY < 8) autoOpen(); });
  }
})();
