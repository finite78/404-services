/* 404 SERVICES — staff.js
   Local staff tools. The code is a convenience lock, not real security:
   this file is public, so anyone can read it. Do not put secrets here. */
(() => {
  "use strict";

  const CODE = "404-STAFF";
  const SESSION_KEY = "staffUnlocked";
  const CHECK_KEY = "staffChecklistV1";
  const STATUS_KEY = "staffStatusV1";
  const STATUSES = ["Available", "Updating", "Out of stock"];

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const list = (typeof products !== "undefined" && Array.isArray(products)) ? products : [];
  const cfg = (typeof CONFIG !== "undefined") ? CONFIG : {};

  const lock = $("#staff-lock");
  const app = $("#staff-app");
  const form = $("#staff-form");
  const input = $("#staff-code");
  const error = $("#staff-error");
  const state = new Map(list.map((p) => [p.name, STATUSES.includes(p.status) ? p.status : "Available"]));
  const savedStatus = readStatus();
  list.forEach((p) => { if (STATUSES.includes(savedStatus[p.name])) state.set(p.name, savedStatus[p.name]); });
  let built = false;

  const showApp = () => {
    lock.hidden = true;
    app.hidden = false;
    build();
    $("#staff-title").focus();
  };

  const showLock = () => {
    app.hidden = true;
    lock.hidden = false;
    input.value = "";
    error.hidden = true;
    input.focus();
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (input.value.trim().toUpperCase() === CODE) {
      try { sessionStorage.setItem(SESSION_KEY, "1"); } catch {}
      showApp();
    } else {
      error.hidden = false;
      input.select();
    }
  });

  $("#staff-logout").addEventListener("click", () => {
    try { sessionStorage.removeItem(SESSION_KEY); } catch {}
    showLock();
  });

  function build() {
    if (built) return;
    built = true;
    renderStats();
    renderRows();
    renderTemplates();
    renderChecklist();
    renderLinks();
    $("#staff-copy-status").addEventListener("click", (e) => copy($("#staff-json").value, e.currentTarget));
    $("#staff-reset-check").addEventListener("click", resetChecklist);
  }

  function renderStats() {
    const counts = { Available: 0, Updating: 0, "Out of stock": 0 };
    state.forEach((s) => { counts[s] = (counts[s] || 0) + 1; });
    const rows = [
      ["Products", list.length, ""],
      ["Available", counts.Available, "ok"],
      ["Updating", counts.Updating, "warn"],
      ["Out of stock", counts["Out of stock"], "off"],
    ];
    $("#staff-stats").innerHTML = rows
      .map(([label, n, cls]) => `<div class="staff-stat${cls ? " staff-stat--" + cls : ""}"><b>${n}</b><span>${label}</span></div>`)
      .join("");
  }

  function renderRows() {
    $("#staff-rows").innerHTML = list.map((p, i) => `
      <div class="staff-row">
        <span class="staff-row-name">${esc(p.name)}<span class="staff-row-cat">${esc(p.category || "")}</span></span>
        <select class="staff-select" data-i="${i}" aria-label="Status for ${esc(p.name)}">
          ${STATUSES.map((s) => `<option${state.get(p.name) === s ? " selected" : ""}>${s}</option>`).join("")}
        </select>
      </div>`).join("");

    $("#staff-rows").addEventListener("change", (e) => {
      const sel = e.target.closest(".staff-select");
      if (!sel) return;
      const p = list[+sel.dataset.i];
      state.set(p.name, sel.value);
      saveStatus();
      renderStats();
      updateJson();
    });
    updateJson();
  }

  function updateJson() {
    $("#staff-json").value = list
      .map((p) => `// ${p.name}\nstatus: "${state.get(p.name)}",`)
      .join("\n");
  }

  function readStatus() {
    try { return JSON.parse(localStorage.getItem(STATUS_KEY)) || {}; } catch { return {}; }
  }

  function saveStatus() {
    const obj = {};
    state.forEach((v, k) => { obj[k] = v; });
    try { localStorage.setItem(STATUS_KEY, JSON.stringify(obj)); } catch {}
  }

  const TEMPLATES = [
    { title: "Delivery", text: "Thanks for your order! Your key is ready. Please follow the setup guide in your private channel. If you need help, reply here." },
    { title: "Key not working", text: "Sorry about that. Please send a screenshot of the error and confirm that you followed the setup guide. We will fix it or replace the key under the Working Key Guarantee." },
    { title: "Refund", text: "We can help under the Working Key Guarantee. Send your invoice ID and a short description of the problem. Bans and change of mind are not covered." },
    { title: "Out of stock", text: "This product is out of stock right now. Open a ticket on Discord and we will tell you when it is back." },
  ];

  function renderTemplates() {
    $("#staff-tpls").innerHTML = TEMPLATES.map((t, i) => `
      <div class="staff-tpl">
        <b>${esc(t.title)}</b>
        <p>${esc(t.text)}</p>
        <button class="btn btn--dark" type="button" data-tpl="${i}">Copy</button>
      </div>`).join("");

    $("#staff-tpls").addEventListener("click", (e) => {
      const b = e.target.closest("[data-tpl]");
      if (b) copy(TEMPLATES[+b.dataset.tpl].text, b);
    });
  }

  const CHECKS = [
    "Check new Discord tickets",
    "Check new orders",
    "Check product statuses",
    "Reply to open tickets",
    "Post an update if a product changed",
  ];

  function readChecks() {
    try { return JSON.parse(localStorage.getItem(CHECK_KEY)) || {}; } catch { return {}; }
  }

  function renderChecklist() {
    const saved = readChecks();
    $("#staff-check").innerHTML = CHECKS.map((t, i) => `
      <li><label><input type="checkbox" data-check="${i}"${saved[i] ? " checked" : ""}><span>${esc(t)}</span></label></li>`).join("");

    $("#staff-check").addEventListener("change", (e) => {
      const box = e.target.closest("[data-check]");
      if (!box) return;
      const data = readChecks();
      data[box.dataset.check] = box.checked;
      try { localStorage.setItem(CHECK_KEY, JSON.stringify(data)); } catch {}
    });
  }

  function resetChecklist() {
    try { localStorage.removeItem(CHECK_KEY); } catch {}
    $("#staff-check").querySelectorAll("input").forEach((b) => { b.checked = false; });
  }

  function renderLinks() {
    const links = [
      ["Discord", cfg.discordUrl || ""],
      ["Status page", "status.html"],
      ["Products", "products.html"],
      ["Free tools", "free-tools.html"],
      ["Guides", "guides.html"],
    ].filter(([, href]) => href);
    $("#staff-links").innerHTML = links
      .map(([label, href]) => `<a href="${esc(href)}"${/^https?:/i.test(href) ? ' target="_blank" rel="noopener"' : ""}>${esc(label)}</a>`)
      .join("");
  }

  async function copy(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch {}
      ta.remove();
    }
    if (btn) {
      if (!btn.dataset.label) btn.dataset.label = btn.textContent;
      btn.textContent = "Copied";
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => { btn.textContent = btn.dataset.label; }, 1200);
    }
  }

  // Auto-unlock only after every constant above is initialised.
  let unlocked = false;
  try { unlocked = sessionStorage.getItem(SESSION_KEY) === "1"; } catch {}
  if (unlocked) showApp();
})();
