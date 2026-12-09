/* 404 SERVICES — account.js
   Customer accounts with Supabase Auth. The page is public; the account
   data loads only after sign-in. The publishable key below is public by
   design. Never put a secret key here. */
(() => {
  "use strict";

  const SUPABASE_URL = "https://revaqphykwrawrdhbhpt.supabase.co";
  const SUPABASE_KEY = "sb_publishable_t4kwllt0l6GkzXYZltiMdA_h_zGcRn1";

  const $ = (sel) => document.querySelector(sel);
  const authView = $("#acc-auth");
  const appView = $("#acc-app");
  const form = $("#acc-form");
  const emailInput = $("#acc-email");
  const passInput = $("#acc-password");
  const nameField = $("#acc-name-field");
  const displayInput = $("#acc-display");
  const submitBtn = $("#acc-submit");
  const error = $("#acc-error");
  const msg = $("#acc-msg");
  const tabs = [...document.querySelectorAll(".acc-tab")];

  const userEmail = $("#acc-user-email");
  const hello = $("#acc-hello");
  const nameInput = $("#acc-name");
  const profileForm = $("#acc-profile-form");
  const profileMsg = $("#acc-profile-msg");
  const passForm = $("#acc-pass-form");
  const newPass = $("#acc-new-pass");
  const newPass2 = $("#acc-new-pass2");
  const passMsg = $("#acc-pass-msg");
  const signOutBtn = $("#acc-signout");

  let mode = "in";
  let sb = null;

  if (window.supabase && typeof window.supabase.createClient === "function") {
    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
    });
  }

  const showError = (text) => { error.textContent = text; error.hidden = false; };
  const clearError = () => { error.hidden = true; error.textContent = ""; };
  const showMsg = (text) => { msg.textContent = text; };

  function setMode(next) {
    mode = next;
    const signup = next === "up";
    tabs.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.mode === next)));
    nameField.hidden = !signup;
    submitBtn.textContent = signup ? "Create account" : "Sign in";
    passInput.setAttribute("autocomplete", signup ? "new-password" : "current-password");
    passInput.placeholder = signup ? "Password (10+ characters)" : "Password";
    clearError();
    showMsg("");
  }

  function setBusy(busy) {
    submitBtn.disabled = busy;
    emailInput.disabled = busy;
    passInput.disabled = busy;
    displayInput.disabled = busy;
    submitBtn.textContent = busy ? "Please wait…" : (mode === "up" ? "Create account" : "Sign in");
  }

  function showAuth() {
    appView.hidden = true;
    authView.hidden = false;
    form.reset();
    clearError();
    showMsg("");
    setMode("in");
    emailInput.focus();
  }

  function showApp(user) {
    const wasHidden = appView.hidden;
    authView.hidden = true;
    appView.hidden = false;
    userEmail.textContent = user.email || "";
    const name = (user.user_metadata && user.user_metadata.display_name) || "";
    hello.textContent = name ? `Signed in as ${name}.` : "Manage your account details below.";
    if (wasHidden) nameInput.value = name;
    profileMsg.textContent = "";
    passMsg.textContent = "";
  }

  const authError = (text) => {
    if (/already registered/i.test(text)) return "An account with this email already exists. Sign in instead.";
    if (/password should be at least/i.test(text)) return "Use at least 10 characters for the password.";
    if (/invalid email/i.test(text)) return "Enter a valid email address.";
    if (/rate limit/i.test(text)) return "Too many attempts. Wait a minute and try again.";
    if (/invalid login credentials/i.test(text)) return "Wrong email or password. Try again.";
    return text || "Something went wrong. Try again.";
  };

  tabs.forEach((tab) => tab.addEventListener("click", () => {
    if (tab.dataset.mode !== mode) setMode(tab.dataset.mode);
  }));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!sb) { showError("Could not load the login service. Reload the page."); return; }
    clearError();
    showMsg("");
    const email = emailInput.value.trim();
    const password = passInput.value;
    if (!email || !emailInput.checkValidity()) { showError("Enter a valid email address."); return; }
    if (password.length < 10) { showError("Use at least 10 characters for the password."); return; }
    setBusy(true);
    let result;
    try {
      if (mode === "up") {
        result = await sb.auth.signUp({
          email,
          password,
          options: { data: { display_name: displayInput.value.trim().slice(0, 40) } }
        });
      } else {
        result = await sb.auth.signInWithPassword({ email, password });
      }
    } catch {
      setBusy(false);
      showError("Could not reach the login service. Check your connection.");
      return;
    }
    setBusy(false);
    if (result.error) { showError(authError(result.error.message)); return; }
    if (mode === "up" && !result.data.session) {
      form.reset();
      setMode("in");
      showMsg("Account created. Check your email to confirm it, then sign in.");
      return;
    }
    showApp(result.data.user);
  });

  profileForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!sb) return;
    profileMsg.textContent = "";
    const name = nameInput.value.trim().slice(0, 40);
    let result;
    try {
      result = await sb.auth.updateUser({ data: { display_name: name } });
    } catch {
      profileMsg.textContent = "Could not save the name. Check your connection.";
      return;
    }
    if (result.error) { profileMsg.textContent = authError(result.error.message); return; }
    showApp(result.data.user);
    profileMsg.textContent = "Name saved.";
  });

  passForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!sb) return;
    passMsg.textContent = "";
    if (newPass.value.length < 10) { passMsg.textContent = "Use at least 10 characters."; return; }
    if (newPass.value !== newPass2.value) { passMsg.textContent = "The passwords do not match."; return; }
    let result;
    try {
      result = await sb.auth.updateUser({ password: newPass.value });
    } catch {
      passMsg.textContent = "Could not update the password. Check your connection.";
      return;
    }
    if (result.error) { passMsg.textContent = authError(result.error.message); return; }
    passForm.reset();
    passMsg.textContent = "Password updated.";
  });

  signOutBtn.addEventListener("click", async () => {
    if (sb) { try { await sb.auth.signOut(); } catch {} }
    showAuth();
  });

  if (sb) {
    sb.auth.onAuthStateChange((event, session) => {
      if (session && session.user) showApp(session.user);
      else if (event === "SIGNED_OUT") showAuth();
    });
    (async () => {
      try {
        const { data: { session } } = await sb.auth.getSession();
        if (session && session.user) showApp(session.user);
        else showAuth();
      } catch {
        showAuth();
        showError("Could not check your session. Reload the page.");
      }
    })();
  } else {
    showAuth();
    showError("Could not load the login service. Reload the page.");
  }
})();
