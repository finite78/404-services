/* 404 SERVICES — staff.js
   Staff portal with Supabase Auth. The page is public, but the tools and
   their data load only for a signed-in staff account. RLS protects the data.
   The publishable key below is public by design. Never put a secret key here. */
(() => {
  "use strict";

  const SUPABASE_URL = "https://revaqphykwrawrdhbhpt.supabase.co";
  const SUPABASE_KEY = "sb_publishable_t4kwllt0l6GkzXYZltiMdA_h_zGcRn1";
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
  const emailInput = $("#staff-email");
  const passInput = $("#staff-password");
  const submitBtn = $("#staff-submit");
  const error = $("#staff-error");
  const banner = $("#staff-banner");
  const passForm = $("#staff-pass-form");
  const newPass = $("#staff-new-pass");
  const newPass2 = $("#staff-new-pass2");
  const passMsg = $("#staff-pass-msg");
  const prodForm = $("#staff-prod-form");
  const prodName = $("#prod-name");
  const prodCategory = $("#prod-category");
  const prodStatus = $("#prod-status");
  const prodImage = $("#prod-image");
  const prodLink = $("#prod-link");
  const prodFeatured = $("#prod-featured");
  const prodPlans = $("#prod-plans");
  const prodError = $("#prod-error");
  const prodMsg = $("#prod-msg");
  const prodSubmit = $("#prod-submit");
  const prodCancel = $("#prod-cancel");
  const prodList = $("#staff-prod-list");
  const prodCount = $("#staff-product-count");
  const tplEdit = $("#tpl-edit");
  const checkEdit = $("#check-edit");
  const manageError = $("#manage-error");
  const manageMsg = $("#manage-msg");
  const manageSave = $("#manage-save");

  let sb = null;
  let currentUser = null;
  let built = false;
  let statusMap = new Map();
  let checkMap = {};
  let templates = [];
  let checks = [];
  let saveTimer = null;
  let saving = false;
  let saveAgain = false;
  let siteProducts = [];
  let editingProduct = null;

  if (window.supabase && typeof window.supabase.createClient === "function") {
    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
    });
  }

  function showError(msg) { error.textContent = msg; error.hidden = false; }
  function clearError() { error.hidden = true; error.textContent = ""; }
  function showBanner(msg) { banner.textContent = msg; banner.hidden = false; }
  function hideBanner() { banner.hidden = true; banner.textContent = ""; }

  function setBusy(busy) {
    submitBtn.disabled = busy;
    emailInput.disabled = busy;
    passInput.disabled = busy;
    submitBtn.textContent = busy ? "Signing in..." : "Sign in";
  }

  function showLock() {
    app.hidden = true;
    lock.hidden = false;
    built = false;
    currentUser = null;
    clearTimeout(saveTimer);
    saveTimer = null;
    saving = false;
    saveAgain = false;
    statusMap = new Map();
    checkMap = {};
    templates = [];
    checks = [];
    $("#staff-stats").innerHTML = "";
    $("#staff-rows").innerHTML = "";
    $("#staff-tpls").innerHTML = "";
    $("#staff-check").innerHTML = "";
    $("#staff-links").innerHTML = "";
    $("#staff-json").value = "";
    banner.hidden = true;
    banner.textContent = "";
    passForm.reset();
    passMsg.textContent = "";
    $("#staff-copy-status").textContent = "Copy status lines";
    $("#staff-copy-status").removeAttribute("data-label");
    siteProducts = [];
    editingProduct = null;
    prodList.innerHTML = "";
    prodCount.textContent = "";
    prodForm.reset();
    prodSubmit.textContent = "Add product";
    prodCancel.hidden = true;
    prodError.hidden = true;
    prodMsg.textContent = "";
    tplEdit.innerHTML = "";
    checkEdit.innerHTML = "";
    manageError.hidden = true;
    manageMsg.textContent = "";
    manageSave.disabled = false;
    $("#staff-manage").open = false;
    form.reset();
    clearError();
    setBusy(false);
    emailInput.focus();
  }

  async function enterApp(user) {
    currentUser = user;
    hideBanner();
    let verified = false;
    try {
      const { data: staff, error: staffError } = await sb.rpc("is_staff");
      if (staffError) throw staffError;
      if (staff !== true) {
        try { await sb.auth.signOut(); } catch {}
        showLock();
        showError("This account is not a staff account.");
        return;
      }
      verified = true;
      lock.hidden = true;
      app.hidden = false;
      await loadData();
      await loadProducts();
      build();
      $("#staff-title").focus();
    } catch {
      if (!verified) {
        showLock();
        showError("Could not verify your staff access. Reload the page.");
        return;
      }
      lock.hidden = true;
      app.hidden = false;
      built = false;
      showBanner("Could not load staff data. Check your connection and reload the page.");
    }
  }

  function readLocal(key) {
    try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; }
  }

  function clearLocal() {
    try { localStorage.removeItem(CHECK_KEY); localStorage.removeItem(STATUS_KEY); } catch {}
  }

  async function loadData() {
    if (!sb || !currentUser) return;
    const [{ data: content, error: contentError }, { data: state, error: stateError }] = await Promise.all([
      sb.from("staff_content").select("templates, checklist").eq("id", "default").single(),
      sb.from("staff_state").select("statuses, checks").eq("user_id", currentUser.id).maybeSingle()
    ]);
    if (contentError) throw contentError;
    if (stateError) throw stateError;

    templates = Array.isArray(content.templates) ? content.templates : [];
    checks = Array.isArray(content.checklist) ? content.checklist : [];

    const savedStatus = state && state.statuses && typeof state.statuses === "object" ? state.statuses : {};
    const savedChecks = state && state.checks && typeof state.checks === "object" ? state.checks : {};
    const localStatus = readLocal(STATUS_KEY);
    const localChecks = readLocal(CHECK_KEY);
    const hasLocal = Object.keys(localStatus).length > 0 || Object.keys(localChecks).length > 0;

    statusMap = new Map(list.map((p) => {
      const fromSupabase = savedStatus[p.name];
      const fromLocal = hasLocal ? localStatus[p.name] : "";
      const value = STATUSES.includes(fromSupabase) ? fromSupabase : (STATUSES.includes(fromLocal) ? fromLocal : "");
      return [p.name, value || (STATUSES.includes(p.status) ? p.status : "Available")];
    }));

    checkMap = {};
    checks.forEach((text, i) => {
      if (savedChecks[text]) checkMap[text] = true;
      else if (!state && localChecks[i]) checkMap[text] = true;
    });

    if (!state && hasLocal) {
      const migrated = await saveState();
      if (migrated) clearLocal();
    }
  }

  async function saveState() {
    if (!sb || !currentUser) return false;
    if (saving) { saveAgain = true; return false; }
    saving = true;
    let ok = false;
    const payload = {
      user_id: currentUser.id,
      statuses: Object.fromEntries(statusMap),
      checks: checkMap,
      updated_at: new Date().toISOString()
    };
    try {
      const { error: saveError } = await sb.from("staff_state").upsert(payload, { onConflict: "user_id" });
      if (saveError) {
        showBanner("Could not save. Check your connection.");
      } else {
        hideBanner();
        ok = true;
      }
    } catch {
      showBanner("Could not save. Check your connection.");
    } finally {
      saving = false;
      if (saveAgain) { saveAgain = false; saveState(); }
    }
    return ok;
  }

  function queueSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveTimer = null;
      saveState();
    }, 250);
  }

  async function flushSave() {
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
      await saveState();
    }
    const start = Date.now();
    while (saving && Date.now() - start < 2000) {
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
  }

  function build() {
    if (built) return;
    built = true;
    renderStats();
    renderRows();
    renderTemplates();
    renderChecklist();
    renderLinks();
    renderManage();
  }

  function renderStats() {
    const counts = { Available: 0, Updating: 0, "Out of stock": 0 };
    statusMap.forEach((s) => { counts[s] = (counts[s] || 0) + 1; });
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
          ${STATUSES.map((s) => `<option${statusMap.get(p.name) === s ? " selected" : ""}>${s}</option>`).join("")}
        </select>
      </div>`).join("");
    updateJson();
  }

  function updateJson() {
    $("#staff-json").value = list
      .map((p) => `// ${p.name}\nstatus: "${statusMap.get(p.name)}",`)
      .join("\n");
  }

  function renderTemplates() {
    const box = $("#staff-tpls");
    if (!templates.length) {
      box.innerHTML = '<p class="staff-hint">No templates yet.</p>';
      return;
    }
    box.innerHTML = templates.map((t, i) => `
      <div class="staff-tpl">
        <b>${esc(t.title)}</b>
        <p>${esc(t.text)}</p>
        <button class="btn btn--dark" type="button" data-tpl="${i}">Copy</button>
      </div>`).join("");
  }

  function renderChecklist() {
    const box = $("#staff-check");
    if (!checks.length) {
      box.innerHTML = '<li class="staff-hint">No checklist items yet.</li>';
      return;
    }
    box.innerHTML = checks.map((t, i) => `
      <li><label><input type="checkbox" data-check="${i}"${checkMap[t] ? " checked" : ""}><span>${esc(t)}</span></label></li>`).join("");
  }

  function resetChecklist() {
    checkMap = {};
    $("#staff-check").querySelectorAll("input").forEach((b) => { b.checked = false; });
    queueSave();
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

  /* ---------- Products (Supabase site_products) ---------- */
  const slugify = (name) => String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  async function loadProducts() {
    if (!sb || !currentUser) return;
    try {
      const { data, error: productError } = await sb.from("site_products")
        .select("id,slug,name,category,data,sort,active")
        .order("sort", { ascending: true })
        .order("created_at", { ascending: true });
      if (productError) {
        prodError.textContent = "Could not load products.";
        prodError.hidden = false;
        return;
      }
      siteProducts = data || [];
      renderProductAdmin();
    } catch {
      prodError.textContent = "Could not load products. Check your connection.";
      prodError.hidden = false;
    }
  }

  function renderProductAdmin() {
    prodCount.textContent = siteProducts.length ? `${siteProducts.length} added` : "";
    if (!siteProducts.length) {
      prodList.innerHTML = '<p class="staff-hint">No added products yet.</p>';
      return;
    }
    prodList.innerHTML = siteProducts.map((row) => {
      const p = row.data || {};
      const plans = Array.isArray(p.plans) ? p.plans : [];
      const from = plans.length ? Math.min(...plans.map((x) => Number(x.price) || 0)) : 0;
      return `<div class="staff-prod-row">
        <div><b>${esc(row.name)}</b><small>${esc(row.category)} · ${plans.length} plan${plans.length === 1 ? "" : "s"} · from €${from.toFixed(2)}</small></div>
        <div class="staff-prod-row-actions">
          <button type="button" data-edit="${row.id}">Edit</button>
          <button type="button" data-del="${row.id}">Delete</button>
        </div>
      </div>`;
    }).join("");
  }

  function resetProductForm() {
    editingProduct = null;
    prodForm.reset();
    prodSubmit.textContent = "Add product";
    prodCancel.hidden = true;
    prodError.hidden = true;
    prodMsg.textContent = "";
  }

  function editProduct(id) {
    const row = siteProducts.find((p) => p.id === id);
    if (!row) return;
    const p = row.data || {};
    editingProduct = id;
    prodName.value = row.name || p.name || "";
    prodCategory.value = row.category || p.category || "Windows";
    prodStatus.value = p.status || "Available";
    prodImage.value = p.image || "";
    prodLink.value = p.link || "";
    prodFeatured.checked = !!p.featured;
    prodPlans.value = (Array.isArray(p.plans) ? p.plans : []).map((x) => `${x.label} | ${x.price}`).join("\n");
    prodSubmit.textContent = "Save changes";
    prodCancel.hidden = false;
    prodError.hidden = true;
    prodMsg.textContent = "";
    $("#staff-products-h").scrollIntoView({ behavior: "smooth", block: "start" });
    prodName.focus();
  }

  async function saveProduct(e) {
    e.preventDefault();
    if (!sb || !currentUser) return;
    prodError.hidden = true;
    prodMsg.textContent = "";
    const name = prodName.value.trim();
    const category = prodCategory.value.trim();
    const status = prodStatus.value;
    const image = prodImage.value.trim();
    const link = prodLink.value.trim();
    const featured = prodFeatured.checked;
    const fail = (msg) => { prodError.textContent = msg; prodError.hidden = false; };
    if (!name) return fail("Enter a product name.");
    if (!category) return fail("Enter a category.");
    const raw = prodPlans.value.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!raw.length) return fail("Add at least one plan.");
    const plans = [];
    for (const line of raw) {
      const [label, price] = line.split("|").map((s) => s.trim());
      const n = Number(price);
      if (!label || !Number.isFinite(n) || n <= 0) return fail(`Invalid plan: "${line}". Use: 1 Day Key | 9.99`);
      plans.push({ label, price: Math.round(n * 100) / 100, variant: "" });
    }
    const slug = slugify(name);
    if (!slug) return fail("Use letters or numbers in the name.");
    const isUrl = (v) => { try { const u = new URL(v); return u.protocol === "https:" || u.protocol === "http:"; } catch { return false; } };
    if (image && !isUrl(image)) return fail("Enter a valid image URL (https://…).");
    if (link && !isUrl(link)) return fail("Enter a valid buy link (https://…).");
    const clash = list.some((p) => slugify(p.name) === slug && (!editingProduct || p.name !== name))
      || siteProducts.some((p) => p.slug === slug && p.id !== editingProduct);
    if (clash) return fail("A product with this name already exists.");
    const data = {
      name, category, status, image, link, komerza: "", featured,
      systems: typeof SYSTEMS !== "undefined" ? SYSTEMS : ["Windows 10 & 11 (All Winver)", "AMD & Intel Processors"],
      features: [],
      plans
    };
    prodSubmit.disabled = true;
    const now = new Date().toISOString();
    let error;
    try {
      if (editingProduct) {
        ({ error } = await sb.from("site_products").update({ name, category, slug, data, updated_at: now }).eq("id", editingProduct));
      } else {
        const sort = siteProducts.reduce((m, p) => Math.max(m, p.sort || 0), 100) + 1;
        ({ error } = await sb.from("site_products").insert({ name, category, slug, data, sort, active: true }));
      }
    } catch {
      prodSubmit.disabled = false;
      return fail("Could not save the product. Check your connection.");
    }
    prodSubmit.disabled = false;
    if (error) return fail(error.message || "Could not save the product.");
    prodMsg.textContent = "Saved. Reloading…";
    setTimeout(() => location.reload(), 900);
  }

  async function deleteProduct(id) {
    const row = siteProducts.find((p) => p.id === id);
    if (!row) return;
    if (!confirm(`Delete "${row.name}"? This removes it from the site.`)) return;
    let error;
    try {
      ({ error } = await sb.from("site_products").delete().eq("id", id));
    } catch {
      prodError.textContent = "Could not delete the product. Check your connection.";
      prodError.hidden = false;
      return;
    }
    if (error) {
      prodError.textContent = error.message || "Could not delete the product.";
      prodError.hidden = false;
      return;
    }
    location.reload();
  }

  /* ---------- Templates and checklist editor ---------- */
  function renderManage() {
    tplEdit.innerHTML = templates.length ? templates.map((t) => `
      <div class="staff-manage-row">
        <input class="manage-title" type="text" value="${esc(t.title)}" placeholder="Template title" aria-label="Template title">
        <textarea class="manage-text" rows="3" placeholder="Template text" aria-label="Template text">${esc(t.text)}</textarea>
        <button class="staff-manage-remove" type="button" data-remove-tpl="1">Remove</button>
      </div>`).join("") : '<p class="staff-hint">No templates.</p>';
    checkEdit.innerHTML = checks.length ? checks.map((t) => `
      <div class="staff-manage-row staff-manage-row--check">
        <input class="manage-check-text" type="text" value="${esc(t)}" placeholder="Checklist item" aria-label="Checklist item">
        <button class="staff-manage-remove" type="button" data-remove-check="1">Remove</button>
      </div>`).join("") : '<p class="staff-hint">No checklist items.</p>';
  }

  function addTemplateRow() {
    const row = document.createElement("div");
    row.className = "staff-manage-row";
    row.innerHTML = `<input class="manage-title" type="text" placeholder="Template title" aria-label="Template title">
      <textarea class="manage-text" rows="3" placeholder="Template text" aria-label="Template text"></textarea>
      <button class="staff-manage-remove" type="button" data-remove-tpl="1">Remove</button>`;
    tplEdit.querySelector(".staff-hint")?.remove();
    tplEdit.appendChild(row);
    row.querySelector(".manage-title").focus();
  }

  function addCheckRow() {
    const row = document.createElement("div");
    row.className = "staff-manage-row staff-manage-row--check";
    row.innerHTML = `<input class="manage-check-text" type="text" placeholder="Checklist item" aria-label="Checklist item">
      <button class="staff-manage-remove" type="button" data-remove-check="1">Remove</button>`;
    checkEdit.querySelector(".staff-hint")?.remove();
    checkEdit.appendChild(row);
    row.querySelector(".manage-check-text").focus();
  }

  async function saveContent() {
    if (!sb || !currentUser) return;
    manageError.hidden = true;
    manageMsg.textContent = "";
    const tpls = [...tplEdit.querySelectorAll(".staff-manage-row")].map((row) => ({
      title: row.querySelector(".manage-title").value.trim(),
      text: row.querySelector(".manage-text").value.trim()
    })).filter((t) => t.title && t.text);
    const items = [...checkEdit.querySelectorAll(".staff-manage-row")].map((row) => row.querySelector(".manage-check-text").value.trim()).filter(Boolean);
    if (!tpls.length) { manageError.textContent = "Add at least one template."; manageError.hidden = false; return; }
    if (!items.length) { manageError.textContent = "Add at least one checklist item."; manageError.hidden = false; return; }
    manageSave.disabled = true;
    let error;
    try {
      ({ error } = await sb.from("staff_content").update({ templates: tpls, checklist: items, updated_at: new Date().toISOString() }).eq("id", "default"));
    } catch {
      manageSave.disabled = false;
      manageError.textContent = "Could not save the content. Check your connection.";
      manageError.hidden = false;
      return;
    }
    manageSave.disabled = false;
    if (error) {
      manageError.textContent = error.message || "Could not save the content.";
      manageError.hidden = false;
      return;
    }
    templates = tpls;
    checks = items;
    renderTemplates();
    renderChecklist();
    renderManage();
    manageMsg.textContent = "Saved.";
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

  $("#staff-rows").addEventListener("change", (e) => {
    const sel = e.target.closest(".staff-select");
    if (!sel) return;
    const p = list[+sel.dataset.i];
    if (!p) return;
    statusMap.set(p.name, sel.value);
    queueSave();
    renderStats();
    updateJson();
  });

  $("#staff-tpls").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tpl]");
    if (!b) return;
    const t = templates[+b.dataset.tpl];
    if (t) copy(t.text, b);
  });

  $("#staff-check").addEventListener("change", (e) => {
    const box = e.target.closest("[data-check]");
    if (!box) return;
    const text = checks[+box.dataset.check];
    if (!text) return;
    if (box.checked) checkMap[text] = true;
    else delete checkMap[text];
    queueSave();
  });

  $("#staff-copy-status").addEventListener("click", (e) => copy($("#staff-json").value, e.currentTarget));
  $("#staff-reset-check").addEventListener("click", resetChecklist);

  prodForm.addEventListener("submit", saveProduct);
  prodCancel.addEventListener("click", resetProductForm);
  prodList.addEventListener("click", (e) => {
    const edit = e.target.closest("[data-edit]");
    const del = e.target.closest("[data-del]");
    if (edit) editProduct(edit.dataset.edit);
    else if (del) deleteProduct(del.dataset.del);
  });
  $("#tpl-add").addEventListener("click", addTemplateRow);
  $("#check-add").addEventListener("click", addCheckRow);
  tplEdit.addEventListener("click", (e) => {
    if (e.target.closest("[data-remove-tpl]")) e.target.closest(".staff-manage-row").remove();
  });
  checkEdit.addEventListener("click", (e) => {
    if (e.target.closest("[data-remove-check]")) e.target.closest(".staff-manage-row").remove();
  });
  manageSave.addEventListener("click", saveContent);

  passForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!sb || !currentUser) return;
    const value = newPass.value;
    if (value.length < 10) {
      passMsg.textContent = "Use at least 10 characters.";
      return;
    }
    if (value !== newPass2.value) {
      passMsg.textContent = "The passwords do not match.";
      return;
    }
    passMsg.textContent = "Updating...";
    let result;
    try {
      result = await sb.auth.updateUser({ password: value });
    } catch {
      passMsg.textContent = "Could not update the password. Check your connection.";
      return;
    }
    if (result.error) {
      passMsg.textContent = result.error.message;
      return;
    }
    passMsg.textContent = "Password updated.";
    passForm.reset();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!sb) { showError("Could not load the login service. Reload the page."); return; }
    const email = emailInput.value.trim();
    const password = passInput.value;
    if (!email || !password) { showError("Enter your email and password."); return; }
    clearError();
    setBusy(true);
    let result;
    try {
      result = await sb.auth.signInWithPassword({ email, password });
    } catch {
      setBusy(false);
      showError("Could not sign in. Check your connection.");
      return;
    }
    setBusy(false);
    if (result.error) {
      showError("Wrong email or password. Try again.");
      passInput.select();
      return;
    }
    await enterApp(result.data.user);
  });

  $("#staff-logout").addEventListener("click", async () => {
    await flushSave();
    if (sb) { try { await sb.auth.signOut(); } catch {} }
    showLock();
  });

  if (sb) {
    sb.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") showLock();
    });
    (async () => {
      try {
        const { data: { session } } = await sb.auth.getSession();
        if (session && session.user) await enterApp(session.user);
        else showLock();
      } catch {
        showLock();
        showError("Could not check your session. Reload the page.");
      }
    })();
  } else {
    showLock();
    showError("Could not load the login service. Reload the page.");
  }
})();
