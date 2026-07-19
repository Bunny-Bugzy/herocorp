const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const PROFILE_KEY = "herocorp-profile";
const JDR_PREFS_KEY = "herocorp-jdr-preferences";
const JDR_LABELS = {
  "adjin": "ADJIN",
  "battle-royale": "Battle Royale",
  "hero-leveling": "Hero Leveling",
  "lost-memories": "Lost Memories",
  "zombia": "Zombia"
};

navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    siteNav.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const panelName = tab.getAttribute("data-panel");
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((panel) => panel.classList.remove("active"));
    tab.classList.add("active");
    document.querySelector(`#panel-${panelName}`)?.classList.add("active");
  });
});

const supabaseSettings = window.HEROCORP_SUPABASE || {};
const canUseSupabase = Boolean(
  window.location.protocol !== "file:" &&
  supabaseSettings.url &&
  supabaseSettings.publishableKey &&
  window.supabase?.createClient
);
const supabaseClient = canUseSupabase
  ? window.supabase.createClient(supabaseSettings.url, supabaseSettings.publishableKey)
  : null;
window.heroCorpSupabase = supabaseClient;

function getLocalProfile() {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveLocalProfile(profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  window.dispatchEvent(new CustomEvent("herocorp:profile", { detail: profile }));
}

function readJdrPrefs() {
  try {
    return JSON.parse(localStorage.getItem(JDR_PREFS_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveJdrPrefs(prefs) {
  localStorage.setItem(JDR_PREFS_KEY, JSON.stringify(prefs || {}));
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function showSiteToast(message) {
  const toast = document.createElement("div");
  toast.className = "site-toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.remove(), 3600);
}

async function getProfileRow(user) {
  if (!supabaseClient || !user?.id) return null;
  const { data } = await supabaseClient
    .from("profiles")
    .select("display_name,email,created_at")
    .eq("id", user.id)
    .maybeSingle();
  return data || null;
}

async function getProfileExtras(user) {
  if (!supabaseClient || !user?.id) return {};
  let { data, error } = await supabaseClient
    .from("profiles")
    .select("jdr_interest,is_premium,bio")
    .eq("id", user.id)
    .maybeSingle();
  if (error) {
    const fallback = await supabaseClient
      .from("profiles")
      .select("jdr_interest,is_premium")
      .eq("id", user.id)
      .maybeSingle();
    data = fallback.data;
    error = fallback.error;
  }
  if (error) return {};
  return data || {};
}

async function currentProfile() {
  if (supabaseClient) {
    const { data } = await supabaseClient.auth.getUser();
    let user = data?.user;
    if (!user) {
      const { data: sessionData } = await supabaseClient.auth.getSession();
      user = sessionData?.session?.user;
    }
    if (user) {
      const row = await getProfileRow(user);
      const extras = await getProfileExtras(user);
      const metadataName = user.user_metadata?.display_name || "";
      const rowName = row?.display_name || "";
      const displayName = rowName && !rowName.includes("@") ? rowName : metadataName;
      return {
        id: user.id,
        name: displayName || user.email,
        email: row?.email || user.email,
        createdAt: row?.created_at || user.created_at,
        jdrInterest: extras.jdr_interest || readJdrPrefs(),
        isPremium: Boolean(extras.is_premium),
        bio: extras.bio || "",
        mode: "supabase"
      };
    }
    return { mode: "supabase" };
  }
  return { mode: "offline" };
}

function refreshAuthUi(profile = getLocalProfile()) {
  const trigger = document.querySelector(".auth-trigger");
  const dropdown = document.querySelector(".account-menu");
  const sessionLine = document.querySelector("#global-session");
  const accountEmail = document.querySelector("#account-email");
  const connectedName = profile.name || profile.email;

  if (trigger) {
    trigger.textContent = connectedName ? `${connectedName} v` : "Connexion";
    trigger.classList.toggle("connected", Boolean(connectedName));
    trigger.setAttribute("aria-expanded", "false");
  }
  if (dropdown) dropdown.hidden = true;
  if (accountEmail) accountEmail.textContent = profile.email || "Email non renseigne";
  if (sessionLine) {
    sessionLine.textContent = connectedName
      ? `Connecte : ${connectedName}`
      : "Aucun joueur connecte.";
  }
}

function setAuthMode(mode) {
  const nextMode = mode === "signup" ? "signup" : "login";
  document.querySelectorAll("[data-auth-mode]").forEach((button) => {
    button.classList.toggle("active", button.dataset.authMode === nextMode);
    button.setAttribute("aria-selected", String(button.dataset.authMode === nextMode));
  });
  document.querySelectorAll("[data-auth-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.authPanel !== nextMode;
  });
}

async function hydrateAuthForm() {
  const profile = await currentProfile();
  document.querySelectorAll(".auth-dialog input[type='password']").forEach((input) => {
    input.value = "";
  });
  const loginInput = document.querySelector("#auth-login-id");
  const signupName = document.querySelector("#auth-signup-name");
  const signupEmail = document.querySelector("#auth-signup-email");
  if (loginInput) loginInput.value = profile.email || profile.name || "";
  if (signupName) signupName.value = profile.name || "";
  if (signupEmail) signupEmail.value = profile.email || "";
  refreshAuthUi(profile);
}

function openAuthModal(message = "", mode = "login") {
  const modal = document.querySelector(".auth-modal");
  if (!modal) return;
  document.querySelector(".account-menu")?.setAttribute("hidden", "");
  setAuthMode(mode);
  hydrateAuthForm();
  modal.hidden = false;
  if (message) {
    const sessionLine = document.querySelector("#global-session");
    if (sessionLine) sessionLine.textContent = message;
  }
}

function closeAuthModal() {
  const modal = document.querySelector(".auth-modal");
  if (modal) modal.hidden = true;
}

async function resolveLoginEmail(loginValue) {
  const login = loginValue.trim();
  if (!login || login.includes("@") || !supabaseClient) return login;
  const { data, error } = await supabaseClient
    .from("profiles")
    .select("email")
    .ilike("display_name", login)
    .limit(1)
    .maybeSingle();
  if (error || !data?.email) return "";
  return data.email;
}

async function findProfileConflict(name, email) {
  if (!supabaseClient) return null;
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const { data: emailMatches } = await supabaseClient
    .from("profiles")
    .select("email")
    .ilike("email", cleanEmail)
    .limit(1);
  if (emailMatches?.length) return "email";
  const { data: nameMatches } = await supabaseClient
    .from("profiles")
    .select("display_name")
    .ilike("display_name", cleanName)
    .limit(1);
  if (nameMatches?.length) return "pseudo";
  return null;
}

async function ensureProfile(name, email) {
  if (!supabaseClient || !email) return;
  const { data } = await supabaseClient.auth.getUser();
  const user = data?.user;
  if (!user) return;
  const existing = await getProfileRow(user);
  await supabaseClient.from("profiles").upsert({
    id: user.id,
    display_name: name && !name.includes("@") ? name : existing?.display_name || email,
    email
  });
}

function createAuthShell() {
  const topbar = document.querySelector(".topbar");
  if (!topbar || document.querySelector(".account-shell")) return;

  const shell = document.createElement("div");
  shell.className = "account-shell";
  shell.innerHTML = `
    <button class="auth-trigger" type="button" aria-haspopup="menu" aria-expanded="false">Connexion</button>
    <div class="account-menu" role="menu" hidden>
      <strong id="account-name">Compte HeroCorp</strong>
      <span id="account-email">Email non renseigne</span>
      <a href="profil.html" role="menuitem">&#128100; Profil</a>
      <button type="button" data-account-action="settings" role="menuitem">&#9881; Parametres</button>
      <button type="button" data-account-action="logout" role="menuitem">&#128682; Se deconnecter</button>
    </div>
  `;
  topbar.appendChild(shell);

  const modal = document.createElement("div");
  modal.className = "auth-modal";
  modal.hidden = true;
  modal.innerHTML = `
    <div class="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <button class="auth-close" type="button" aria-label="Fermer">&times;</button>
      <h2 id="auth-title">Compte HeroCorp</h2>
      <div class="auth-switch" role="tablist" aria-label="Compte HeroCorp">
        <button class="active" type="button" role="tab" aria-selected="true" data-auth-mode="login">Connexion</button>
        <button type="button" role="tab" aria-selected="false" data-auth-mode="signup">Creer un compte</button>
      </div>
      <section class="auth-panel-mode" data-auth-panel="login">
        <p class="auth-copy">Retrouve tes bandes sauvegardees avec ton email ou ton pseudo.</p>
        <label for="auth-login-id">Email ou pseudo</label>
        <input id="auth-login-id" type="text" autocomplete="username" placeholder="seb ou nom@exemple.fr" />
        <label for="auth-login-password">Mot de passe</label>
        <input id="auth-login-password" type="password" autocomplete="current-password" placeholder="Ton mot de passe" />
        <button class="button primary auth-submit" type="button" id="global-login">Se connecter</button>
      </section>
      <section class="auth-panel-mode" data-auth-panel="signup" hidden>
        <p class="auth-copy">Cree ton compte pour garder tes bandes en ligne. Utilise un vrai email et un mot de passe solide, 8 caracteres minimum.</p>
        <label for="auth-signup-name">Pseudo</label>
        <input id="auth-signup-name" type="text" autocomplete="nickname" placeholder="Nom visible en jeu" />
        <label for="auth-signup-email">Email</label>
        <input id="auth-signup-email" type="email" autocomplete="email" placeholder="nom@exemple.fr" />
        <label for="auth-signup-password">Mot de passe</label>
        <input id="auth-signup-password" type="password" autocomplete="new-password" minlength="8" placeholder="8 caracteres minimum" />
        <button class="button primary auth-submit" type="button" id="global-signup">Creer mon compte</button>
      </section>
      <p class="session-line" id="global-session">Aucun joueur connecte.</p>
    </div>
  `;
  document.body.appendChild(modal);

  shell.querySelector(".auth-trigger").addEventListener("click", async () => {
    const profile = await currentProfile();
    const connectedName = profile.name || profile.email;
    if (!connectedName) {
      openAuthModal();
      return;
    }
    const dropdown = shell.querySelector(".account-menu");
    const isOpen = dropdown.hidden;
    dropdown.hidden = !isOpen;
    shell.querySelector(".auth-trigger").setAttribute("aria-expanded", String(isOpen));
    shell.querySelector("#account-name").textContent = connectedName;
    shell.querySelector("#account-email").textContent = profile.email || "Email non renseigne";
  });
  shell.querySelector("[data-account-action='settings']").addEventListener("click", () => {
    showSiteToast("Parametres du compte : bientot disponible.");
  });
  shell.querySelector("[data-account-action='logout']").addEventListener("click", logout);

  modal.querySelector(".auth-close").addEventListener("click", closeAuthModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeAuthModal();
  });
  modal.querySelectorAll("[data-auth-mode]").forEach((modeButton) => {
    modeButton.addEventListener("click", () => setAuthMode(modeButton.dataset.authMode));
  });
  modal.querySelector("#global-login").addEventListener("click", login);
  modal.querySelector("#global-signup").addEventListener("click", signup);

  document.addEventListener("click", (event) => {
    if (!shell.contains(event.target)) {
      shell.querySelector(".account-menu").hidden = true;
      shell.querySelector(".auth-trigger").setAttribute("aria-expanded", "false");
    }
  });

  currentProfile().then((profile) => {
    if (profile.mode === "supabase" && !profile.email) localStorage.removeItem(PROFILE_KEY);
    refreshAuthUi(profile);
    renderProfilePage(profile);
  });
  if (supabaseClient) {
    supabaseClient.auth.onAuthStateChange(async () => {
      const profile = await currentProfile();
      if (profile.name || profile.email) {
        await ensureProfile(profile.name, profile.email);
        saveLocalProfile(profile);
      } else {
        localStorage.removeItem(PROFILE_KEY);
      }
      refreshAuthUi(profile);
      renderProfilePage(profile);
      renderJdrCommunity(profile);
    });
  }
}

function setAuthLoading(button, loading, label) {
  if (!button) return;
  button.disabled = loading;
  button.classList.toggle("is-loading", loading);
  button.textContent = loading ? `⏳ ${label}` : label;
}

async function login() {
  const loginValue = document.querySelector("#auth-login-id")?.value.trim() || "";
  const password = document.querySelector("#auth-login-password")?.value || "";
  const sessionLine = document.querySelector("#global-session");
  const loginButton = document.querySelector("#global-login");
  if (!loginValue || !password) {
    if (sessionLine) sessionLine.textContent = "Entre ton email ou ton pseudo, puis ton mot de passe.";
    return;
  }

  if (!supabaseClient) {
    if (sessionLine) sessionLine.textContent = "Connexion en ligne indisponible. Lance le site via http://localhost ou GitHub Pages.";
    return;
  }

  try {
    setAuthLoading(loginButton, true, "Connexion...");
    if (sessionLine) sessionLine.textContent = "Connexion en cours, verification du compte...";
    const email = await resolveLoginEmail(loginValue);
    if (!email) {
      if (sessionLine) sessionLine.textContent = "Pseudo introuvable. Essaie avec ton email pour cette connexion.";
      return;
    }
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) {
      if (sessionLine) sessionLine.textContent = `Connexion refusee : ${error.message}`;
      return;
    }
    await ensureProfile(data.user?.user_metadata?.display_name || loginValue, email);
    const profile = await currentProfile();
    saveLocalProfile(profile);
    refreshAuthUi(profile);
    renderProfilePage(profile);
    closeAuthModal();
    showSiteToast(`OK - Connecte : ${profile.name || profile.email}`);
  } catch {
    if (sessionLine) sessionLine.textContent = "Connexion impossible pour le moment. Reessaie dans quelques secondes.";
  } finally {
    setAuthLoading(loginButton, false, "Se connecter");
  }
  window.dispatchEvent(new CustomEvent("herocorp:auth-changed"));
}

async function signup() {
  const name = document.querySelector("#auth-signup-name")?.value.trim() || "";
  const email = document.querySelector("#auth-signup-email")?.value.trim() || "";
  const password = document.querySelector("#auth-signup-password")?.value || "";
  const sessionLine = document.querySelector("#global-session");
  const signupButton = document.querySelector("#global-signup");
  if (!name || !email || !password) {
    if (sessionLine) sessionLine.textContent = "Pour creer le compte, remplis le pseudo, l'email et le mot de passe.";
    return;
  }
  if (password.length < 8) {
    if (sessionLine) sessionLine.textContent = "Choisis un mot de passe de 8 caracteres minimum.";
    return;
  }

  if (!supabaseClient) {
    if (sessionLine) sessionLine.textContent = "Creation de compte indisponible hors connexion en ligne.";
    return;
  }

  try {
    setAuthLoading(signupButton, true, "Creation...");
    if (sessionLine) sessionLine.textContent = "Creation du compte en cours...";
    const conflict = await findProfileConflict(name, email);
    if (conflict === "email") {
      if (sessionLine) sessionLine.textContent = "Cet email est deja utilise.";
      return;
    }
    if (conflict === "pseudo") {
      if (sessionLine) sessionLine.textContent = "Ce pseudo est deja utilise.";
      return;
    }
    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: name },
        emailRedirectTo: window.location.href
      }
    });
    if (error) {
      if (sessionLine) sessionLine.textContent = `Creation refusee : ${error.message}`;
      return;
    }
    if (data.session) {
      await ensureProfile(name, email);
      const profile = await currentProfile();
      saveLocalProfile(profile);
      refreshAuthUi(profile);
      renderProfilePage(profile);
    }
    closeAuthModal();
    showSiteToast(`OK - Enregistrement termine pour ${name}.`);
    if (sessionLine && !data.session) sessionLine.textContent = "Compte cree. Verifie tes emails si Supabase demande une confirmation.";
  } catch {
    if (sessionLine) sessionLine.textContent = "Creation impossible pour le moment. Reessaie dans quelques secondes.";
  } finally {
    setAuthLoading(signupButton, false, "Creer mon compte");
  }
  window.dispatchEvent(new CustomEvent("herocorp:auth-changed"));
}

async function logout() {
  if (supabaseClient) await supabaseClient.auth.signOut({ scope: "local" });
  localStorage.removeItem(PROFILE_KEY);
  window.dispatchEvent(new CustomEvent("herocorp:profile", { detail: {} }));
  window.dispatchEvent(new CustomEvent("herocorp:auth-changed"));
  refreshAuthUi({});
  renderProfilePage({});
  showSiteToast("Deconnecte.");
}

function protectMemberLinks() {
  document.querySelectorAll(".member-only").forEach((link) => {
    link.addEventListener("click", async (event) => {
      const profile = await currentProfile();
      if (profile.mode === "supabase" && (profile.name || profile.email)) return;
      event.preventDefault();
      openAuthModal("Connecte-toi ou cree un compte pour ouvrir ce lien membre.");
    });
  });
}

function accessLabel(level) {
  if (Number(level) === 1) return "accès public";
  if (Number(level) === 2) return "compte HeroCorp requis";
  return "accès premium";
}

function interestLabel(value) {
  const pref = normalizeJdrPreference(value);
  const parts = [];
  if (pref.liked) parts.push("Like");
  if (pref.player) parts.push("Joueur");
  if (pref.gm) parts.push("MJ");
  return parts.join(" + ") || "Rien";
}

function interestBadge(value) {
  const pref = normalizeJdrPreference(value);
  const icons = [];
  if (pref.liked) icons.push("👍");
  if (pref.player) icons.push("👤");
  if (pref.gm) icons.push("👑");
  return icons.join(" ");
}

function profileJdrBadge(value) {
  const pref = normalizeJdrPreference(value);
  const icons = [];
  if (pref.player) icons.push("👤");
  if (pref.gm) icons.push("👑");
  if (!icons.length && pref.liked) icons.push("👍");
  return icons.join(" ");
}

function isHeroCorpAdmin(profile = {}) {
  const name = String(profile.name || "").trim().toLowerCase();
  return name === "herocorp";
}

function normalizeJdrPreference(value) {
  if (!value) return { liked: false, player: false, gm: false, comment: "" };
  if (typeof value === "string") {
    return {
      liked: value === "interested",
      player: value === "player",
      gm: false,
      comment: ""
    };
  }
  return {
    liked: Boolean(value.liked || value.interested),
    player: Boolean(value.player),
    gm: Boolean(value.gm),
    comment: String(value.comment || "")
  };
}

function hasJdrPreference(pref) {
  const normalized = normalizeJdrPreference(pref);
  return Boolean(normalized.liked || normalized.player || normalized.gm || normalized.comment.trim());
}

async function profileCanAccess(level) {
  const profile = await currentProfile();
  if (Number(level) <= 1) return { ok: true, profile };
  if (!(profile.mode === "supabase" && (profile.name || profile.email))) {
    return { ok: false, profile, reason: "login" };
  }
  if (Number(level) >= 3 && !profile.isPremium) {
    return { ok: false, profile, reason: "premium" };
  }
  return { ok: true, profile };
}

async function saveJdrPreference(jdrId, value) {
  const profile = await currentProfile();
  const prefs = { ...(profile.jdrInterest || readJdrPrefs()) };
  const normalized = normalizeJdrPreference(value);
  if (!hasJdrPreference(normalized)) delete prefs[jdrId];
  else prefs[jdrId] = normalized;
  saveJdrPrefs(prefs);

  if (supabaseClient && profile.mode === "supabase" && profile.id) {
    try {
      await supabaseClient.from("profiles").update({ jdr_interest: prefs }).eq("id", profile.id);
    } catch {
      // La colonne jdr_interest peut ne pas encore exister dans Supabase.
    }
  }

  const updated = { ...profile, jdrInterest: prefs };
  saveLocalProfile(updated);
  renderJdrCommunity(updated);
  renderProfilePage(updated);
  showSiteToast(hasJdrPreference(normalized) ? `Profil JDR mis à jour pour ${JDR_LABELS[jdrId] || jdrId}.` : "Préférence retirée.");
}

async function loadPublicJdrProfiles(jdrId) {
  if (!supabaseClient) return [];
  const { data, error } = await supabaseClient
    .from("profiles")
    .select("display_name,jdr_interest,is_premium")
    .not("jdr_interest", "is", null)
    .limit(80);
  if (error) return [];
  return (data || [])
    .map((row) => ({
      name: row.display_name || "Joueur HeroCorp",
      interest: normalizeJdrPreference(row.jdr_interest?.[jdrId]),
      isPremium: Boolean(row.is_premium)
    }))
    .filter((row) => hasJdrPreference(row.interest));
}

function openJdrStatusDialog(jdrId, profile) {
  const prefs = { ...(profile.jdrInterest || readJdrPrefs()) };
  const current = normalizeJdrPreference(prefs[jdrId]);
  const label = JDR_LABELS[jdrId] || jdrId;
  const modal = document.createElement("div");
  modal.className = "jdr-status-modal";
  modal.innerHTML = `
    <div class="jdr-status-dialog" role="dialog" aria-modal="true" aria-labelledby="jdr-status-title">
      <button class="auth-close" type="button" aria-label="Fermer">×</button>
      <h2 id="jdr-status-title">${escapeHtml(label)}</h2>
      <p>Choisis ton lien avec ce JDR. Tu peux activer plusieurs badges en même temps.</p>
      <div class="jdr-status-choices">
        <button class="${current.liked ? "active" : ""}" type="button" data-jdr-role="liked"><strong>👍</strong><span>J'aime</span></button>
        <button class="${current.player ? "active" : ""}" type="button" data-jdr-role="player"><strong>👤</strong><span>Joueur</span></button>
        <button class="${current.gm ? "active" : ""}" type="button" data-jdr-role="gm"><strong>👑</strong><span>MJ</span></button>
      </div>
    </div>
  `;
  const close = () => modal.remove();
  modal.querySelector(".auth-close")?.addEventListener("click", close);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) close();
  });
  modal.querySelectorAll("[data-jdr-role]").forEach((button) => {
    button.addEventListener("click", async () => {
      const role = button.dataset.jdrRole;
      if (!role) return;
      const next = normalizeJdrPreference(readJdrPrefs()[jdrId] || (profile.jdrInterest || {})[jdrId]);
      next[role] = !next[role];
      await saveJdrPreference(jdrId, next);
      button.classList.toggle("active", Boolean(next[role]));
    });
  });
  document.body.appendChild(modal);
}

function renderStars(value = 0) {
  const rating = Number(value || 0);
  if (!rating) return "";
  return `<span class="jdr-rating" title="${rating}/5">${"★".repeat(rating)}${"☆".repeat(5 - rating)}</span>`;
}

async function loadJdrComments(jdrId) {
  if (!supabaseClient) return { comments: [], available: false };
  const { data, error } = await supabaseClient
    .from("jdr_comments")
    .select("id,jdr_id,user_id,parent_id,body,rating,created_at,profiles(display_name,is_premium)")
    .eq("jdr_id", jdrId)
    .order("created_at", { ascending: true })
    .limit(160);
  if (error) return { comments: [], available: false };
  return {
    available: true,
    comments: (data || []).map((comment) => ({
      id: comment.id,
      userId: comment.user_id,
      parentId: comment.parent_id,
      body: comment.body || "",
      rating: Number(comment.rating || 0),
      createdAt: comment.created_at,
      name: comment.profiles?.display_name || "Joueur HeroCorp",
      isPremium: Boolean(comment.profiles?.is_premium)
    }))
  };
}

async function saveJdrComment(jdrId, profile, options = {}) {
  const body = String(options.body || "").trim().slice(0, 900);
  const rating = Math.max(0, Math.min(5, Number(options.rating || 0)));
  const parentId = options.parentId || null;
  if (!body) {
    showSiteToast("Ecris un commentaire avant d'enregistrer.");
    return;
  }
  if (!supabaseClient || profile.mode !== "supabase" || !profile.id) {
    showSiteToast("Connecte-toi pour commenter.");
    return;
  }
  const { error } = await supabaseClient.from("jdr_comments").insert({
    jdr_id: jdrId,
    user_id: profile.id,
    parent_id: parentId,
    body,
    rating: parentId ? 0 : rating
  });
  if (error) {
    showSiteToast("Commentaires indisponibles : lance le SQL Editor a jour.");
    return;
  }
  showSiteToast(parentId ? "Réponse ajoutée." : "Commentaire ajouté.");
  renderJdrComments(jdrId, profile);
}

async function deleteJdrComment(jdrId, profile, commentId) {
  if (!supabaseClient || profile.mode !== "supabase" || !profile.id) return;
  if (!confirm("Supprimer ce commentaire et ses réponses ?")) return;
  const { error } = await supabaseClient.from("jdr_comments").delete().eq("id", commentId);
  if (error) {
    showSiteToast("Suppression refusée : seuls l'auteur et le compte HeroCorp peuvent supprimer.");
    return;
  }
  showSiteToast("Commentaire supprimé.");
  renderJdrComments(jdrId, profile);
}

async function renderJdrComments(jdrId, profile) {
  let section = document.querySelector("[data-jdr-comments]");
  const connected = profile.mode === "supabase" && (profile.name || profile.email);
  if (!connected) {
    section?.remove();
    return;
  }
  if (!section) {
    section = document.createElement("section");
    section.className = "section jdr-comments";
    section.dataset.jdrComments = "true";
    document.querySelector("main")?.appendChild(section);
  }
  const loaded = await loadJdrComments(jdrId);
  const roots = loaded.comments.filter((comment) => !comment.parentId);
  const repliesByParent = loaded.comments.reduce((groups, comment) => {
    if (comment.parentId) {
      groups[comment.parentId] = groups[comment.parentId] || [];
      groups[comment.parentId].push(comment);
    }
    return groups;
  }, {});
  const canAdmin = isHeroCorpAdmin(profile);
  const commentMarkup = roots.map((comment) => {
    const canDelete = canAdmin || comment.userId === profile.id;
    const replies = repliesByParent[comment.id] || [];
    return `
      <article class="jdr-comment-card">
        <div class="jdr-comment-head">
          <strong>${comment.isPremium ? "💎" : "👤"} ${escapeHtml(comment.name)}</strong>
          <span>${renderStars(comment.rating)}</span>
        </div>
        <p>${escapeHtml(comment.body)}</p>
        <div class="jdr-comment-actions">
          <button type="button" data-reply-comment="${comment.id}">Répondre</button>
          ${canDelete ? `<button class="danger-text" type="button" data-delete-comment="${comment.id}">Supprimer</button>` : ""}
        </div>
        <div class="jdr-reply-box" data-reply-box="${comment.id}" hidden>
          <textarea rows="3" maxlength="700" placeholder="Ta réponse..."></textarea>
          <button class="button secondary" type="button" data-send-reply="${comment.id}">Envoyer la réponse</button>
        </div>
        ${replies.length ? `<div class="jdr-replies">${replies.map((reply) => {
          const canDeleteReply = canAdmin || reply.userId === profile.id;
          return `
            <article class="jdr-comment-card reply">
              <div class="jdr-comment-head">
                <strong>${reply.isPremium ? "💎" : "👤"} ${escapeHtml(reply.name)}</strong>
              </div>
              <p>${escapeHtml(reply.body)}</p>
              ${canDeleteReply ? `<div class="jdr-comment-actions"><button class="danger-text" type="button" data-delete-comment="${reply.id}">Supprimer</button></div>` : ""}
            </article>
          `;
        }).join("")}</div>` : ""}
      </article>
    `;
  }).join("");
  section.innerHTML = `
    <div class="section-heading">
      <h2>💬 Commentaires membres</h2>
      <p>Un petit mot public entre membres : avis, recherche de table, question, retour de partie ou réponse à un autre joueur.</p>
    </div>
    <article class="jdr-comment-editor">
      <label for="jdr-comment-text">Ton commentaire</label>
      <div class="jdr-rating-picker" data-rating-picker>
        ${[1, 2, 3, 4, 5].map((star) => `<button type="button" data-rating="${star}" title="${star}/5">☆</button>`).join("")}
        <button type="button" data-rating="0">Sans note</button>
      </div>
      <textarea id="jdr-comment-text" rows="4" maxlength="900" placeholder="Exemple : dispo comme joueur le week-end, intéressé par une campagne courte..."></textarea>
      <button class="button primary" type="button" data-save-jdr-comment>Enregistrer le commentaire</button>
    </article>
    <div class="jdr-comment-list">
      ${loaded.available ? commentMarkup || "<p class=\"empty-state small\">Aucun commentaire membre pour le moment.</p>" : "<p class=\"empty-state small\">Commentaires indisponibles : lance le SQL Editor a jour.</p>"}
    </div>
  `;
  let selectedRating = 0;
  const updateRating = (rating) => {
    selectedRating = rating;
    section.querySelectorAll("[data-rating]").forEach((button) => {
      const value = Number(button.dataset.rating || 0);
      button.classList.toggle("active", value > 0 && value <= selectedRating);
      if (value > 0) button.textContent = value <= selectedRating ? "★" : "☆";
    });
  };
  section.querySelectorAll("[data-rating]").forEach((button) => {
    button.addEventListener("click", () => updateRating(Number(button.dataset.rating || 0)));
  });
  section.querySelector("[data-save-jdr-comment]")?.addEventListener("click", async () => {
    await saveJdrComment(jdrId, profile, {
      body: section.querySelector("#jdr-comment-text")?.value || "",
      rating: selectedRating
    });
  });
  section.querySelectorAll("[data-reply-comment]").forEach((button) => {
    button.addEventListener("click", () => {
      const box = section.querySelector(`[data-reply-box="${button.dataset.replyComment}"]`);
      if (box) box.hidden = !box.hidden;
    });
  });
  section.querySelectorAll("[data-send-reply]").forEach((button) => {
    button.addEventListener("click", async () => {
      const box = section.querySelector(`[data-reply-box="${button.dataset.sendReply}"]`);
      await saveJdrComment(jdrId, profile, {
        parentId: button.dataset.sendReply,
        body: box?.querySelector("textarea")?.value || ""
      });
    });
  });
  section.querySelectorAll("[data-delete-comment]").forEach((button) => {
    button.addEventListener("click", () => deleteJdrComment(jdrId, profile, button.dataset.deleteComment));
  });
}

async function renderJdrCommunity(profile = null) {
  const jdrId = document.body.dataset.jdrId;
  if (!jdrId) return;
  const hero = document.querySelector(".jdr-hero");
  if (!hero) return;
  const current = profile || await currentProfile();
  const connected = current.mode === "supabase" && (current.name || current.email);
  let panel = document.querySelector("[data-jdr-member-panel]");
  if (!connected) {
    panel?.remove();
    return;
  }
  if (!panel) {
    panel = document.createElement("section");
    panel.className = "jdr-member-panel section";
    panel.dataset.jdrMemberPanel = "true";
    hero.insertAdjacentElement("afterend", panel);
  }
  const prefs = current.jdrInterest || readJdrPrefs();
  const value = normalizeJdrPreference(prefs[jdrId]);
  const players = await loadPublicJdrProfiles(jdrId);
  const publicWithoutMe = players.filter((item) => item.name !== current.name);
  const visiblePlayers = hasJdrPreference(value)
    ? [{ name: current.name || "Moi", interest: value, isPremium: current.isPremium, self: true }, ...publicWithoutMe]
    : publicWithoutMe;
  const likedCount = visiblePlayers.filter((item) => normalizeJdrPreference(item.interest).liked).length;
  const playerCount = visiblePlayers.filter((item) => normalizeJdrPreference(item.interest).player).length;
  const gmCount = visiblePlayers.filter((item) => normalizeJdrPreference(item.interest).gm).length;
  const statusText = interestBadge(value) ? `Ton profil : ${interestBadge(value)}` : "Clique sur le badge pour liker, jouer ou te déclarer MJ.";
  panel.innerHTML = `
    <div class="jdr-member-inner">
      <button class="jdr-count-chip" type="button" data-open-jdr-status title="Choisir tes badges et voir les profils publics">
        <span>${document.body.dataset.jdrName || JDR_LABELS[jdrId]}</span>
        <strong>👍 ${likedCount}</strong>
        <strong>👤 ${playerCount}</strong>
        <strong>👑 ${gmCount}</strong>
      </button>
      <button class="jdr-comment-chip" type="button" data-go-jdr-comments title="Aller aux commentaires membres">💬</button>
      <small>${statusText}</small>
    </div>
    <div class="jdr-player-list" data-jdr-player-list hidden>
      ${visiblePlayers.length ? visiblePlayers.map((player) => `<span>${player.self ? "⭐" : player.isPremium ? "💎" : "👤"} ${escapeHtml(player.name)}${player.self ? " (toi)" : ""} · ${interestBadge(player.interest) || "Profil JDR"}</span>`).join("") : "<em>Aucun joueur affiché pour le moment.</em>"}
    </div>
  `;
  panel.querySelector("[data-open-jdr-status]")?.addEventListener("click", () => {
    openJdrStatusDialog(jdrId, current);
    const list = panel.querySelector("[data-jdr-player-list]");
    if (list) list.hidden = false;
  });
  panel.querySelector("[data-go-jdr-comments]")?.addEventListener("click", () => {
    const comments = document.querySelector("[data-jdr-comments]");
    comments?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  renderJdrComments(jdrId, current);
}

function initJdrAccess() {
  document.querySelectorAll(".jdr-access-link").forEach((link) => {
    link.addEventListener("click", async (event) => {
      const level = Number(link.dataset.accessLevel || document.body.dataset.jdrAccess || 1);
      const access = await profileCanAccess(level);
      if (access.ok) return;
      event.preventDefault();
      if (access.reason === "login") {
        openAuthModal(`Connecte-toi pour accéder à ce JDR (${accessLabel(level)}).`);
        return;
      }
      showSiteToast("Accès premium bientôt disponible : abonnement prévu à 3,99 € / mois.");
    });
  });
}

async function loadProfileStats(profile = {}) {
  const client = window.heroCorpSupabase;
  if (!client || profile.mode !== "supabase") {
    return { bands: 0, wins: 0, routs: 0, members: 0, value: 0 };
  }
  try {
    const { data: userData } = await client.auth.getUser();
    const user = userData?.user;
    if (!user) return { bands: 0, wins: 0, routs: 0, members: 0, value: 0 };
    const { data: bands } = await client
      .from("warbands")
      .select("id,wins,routs,spent")
      .eq("owner_id", user.id);
    const ids = (bands || []).map((band) => band.id);
    let members = [];
    if (ids.length) {
      const { data } = await client
        .from("warband_members")
        .select("warband_id,xp,skills,name")
        .in("warband_id", ids);
      members = data || [];
    }
    return {
      bands: bands?.length || 0,
      wins: (bands || []).reduce((sum, band) => sum + Number(band.wins || 0), 0),
      routs: (bands || []).reduce((sum, band) => sum + Number(band.routs || 0), 0),
      members: members.length,
      value: members.reduce((sum, member) => {
        const large = Array.isArray(member.skills) && (member.skills.includes("Grand") || String(member.name || "").toLowerCase().includes("kroxigor"));
        return sum + (large ? 20 : 5) + Number(member.xp || 0);
      }, 0)
    };
  } catch {
    return { bands: 0, wins: 0, routs: 0, members: 0, value: 0 };
  }
}

async function saveProfileBio(value) {
  const profile = await currentProfile();
  const cleanBio = String(value || "").trim().slice(0, 600);
  if (supabaseClient && profile.mode === "supabase" && profile.id) {
    try {
      await supabaseClient.from("profiles").update({ bio: cleanBio }).eq("id", profile.id);
    } catch {
      showSiteToast("La bio n'a pas pu être enregistrée. Vérifie que la colonne bio existe dans Supabase.");
      return;
    }
  }
  const updated = { ...profile, bio: cleanBio };
  saveLocalProfile(updated);
  renderProfilePage(updated);
  showSiteToast("Bio enregistrée.");
}

async function renderProfilePage(profile = {}) {
  const panel = document.querySelector("[data-profile-page]");
  if (!panel) return;
  if (!(profile.name || profile.email)) {
    panel.innerHTML = `
      <article class="profile-card">
        <h2>Connexion requise</h2>
        <p>Connecte-toi pour voir ton profil HeroCorp, ton email et tes futures informations de joueur.</p>
        <button class="button primary" type="button" data-profile-login>Se connecter</button>
      </article>
    `;
    panel.querySelector("[data-profile-login]")?.addEventListener("click", () => openAuthModal("Connecte-toi pour voir ton profil."));
    return;
  }
  const stats = await loadProfileStats(profile);
  const jdrBadges = Object.entries(profile.jdrInterest || readJdrPrefs())
    .filter(([, value]) => profileJdrBadge(value))
    .map(([id, value]) => `<span class="profile-jdr-badge">${escapeHtml(JDR_LABELS[id] || id)} ${profileJdrBadge(value)}</span>`)
    .join("");
  const pseudo = escapeHtml(profile.name || "-");
  const email = escapeHtml(profile.email || "-");
  const createdAt = profile.createdAt ? new Date(profile.createdAt).toLocaleDateString("fr-FR") : "-";
  panel.innerHTML = `
    <article class="profile-card">
      <span class="profile-avatar">${escapeHtml(String(profile.name || "H").slice(0, 1).toUpperCase())}</span>
      <div>
        <h2>${pseudo || "Joueur HeroCorp"}</h2>
        <p>${email || "Email non renseigné"}</p>
      </div>
    </article>
    <section class="profile-grid profile-account-grid">
      <div><span>Pseudo</span><strong>${pseudo}</strong></div>
      <div><span>Email</span><strong>${email}</strong></div>
      <div><span>Compte</span><strong>${profile.mode === "supabase" ? "En ligne" : "Hors ligne"}</strong></div>
      <div><span>Création</span><strong>${createdAt}</strong></div>
    </section>
    <article class="profile-card profile-bio-card">
      <div>
        <h2>Bio</h2>
        <p>Présente rapidement ton style de jeu, tes disponibilités ou les univers qui t'intéressent.</p>
      </div>
      <textarea id="profile-bio" rows="4" maxlength="600" placeholder="Exemple : MJ sur Mordheim, joueur sur Hero Leveling, dispo surtout le soir...">${escapeHtml(profile.bio || "")}</textarea>
      <button class="button secondary" type="button" data-save-profile-bio>Valider la bio</button>
    </article>
    <article class="profile-card profile-mordheim-card">
      <div>
        <h2>⚔️ Mordheim</h2>
        <p>Résumé de tes bandes et de tes campagnes enregistrées.</p>
      </div>
      <section class="profile-grid profile-stats-grid">
      <div><span>Bandes Mordheim</span><strong>${stats.bands}</strong></div>
      <div><span>Unités suivies</span><strong>${stats.members}</strong></div>
      <div><span>Victoires</span><strong>${stats.wins}</strong></div>
      <div><span>Déroutes</span><strong>${stats.routs}</strong></div>
      <div><span>Valeur totale</span><strong>${stats.value}</strong></div>
      <div><span>Campagnes</span><strong>À venir</strong></div>
      </section>
    </article>
    <article class="profile-card profile-banner">
      <h2>🎖️ Dossier joueur</h2>
      <p>Ce profil rassemble progressivement tes bandes, tes statistiques de campagne et les futurs outils HeroCorp liés à ton compte.</p>
      <div class="profile-jdr-badges">${jdrBadges || "<span class=\"profile-jdr-badge muted\">Aucun badge JDR choisi</span>"}</div>
    </article>
  `;
  panel.querySelector("[data-save-profile-bio]")?.addEventListener("click", () => {
    saveProfileBio(panel.querySelector("#profile-bio")?.value || "");
  });
}

function initDiceTool() {
  const tool = document.querySelector("[data-dice-tool]");
  if (!tool) return;
  const pool = [];
  const poolEl = document.querySelector("#dice-pool");
  const modifierInput = document.querySelector("#dice-modifier");
  const formula = document.querySelector("#dice-formula");
  const total = document.querySelector("#dice-total");
  const detail = document.querySelector("#dice-detail");
  const history = document.querySelector("#dice-history");
  const rollButton = document.querySelector("#roll-dice");
  const clearButton = document.querySelector("#clear-dice-pool");

  function renderPool() {
    poolEl.innerHTML = pool.length
      ? pool.map((sides, index) => `<button type="button" class="pool-die" data-remove-die="${index}">D${sides}</button>`).join("")
      : `<p>Ajoute des des au pool en cliquant sur les boutons.</p>`;
    const counts = pool.reduce((acc, sides) => {
      acc[sides] = (acc[sides] || 0) + 1;
      return acc;
    }, {});
    const formulaText = Object.entries(counts).map(([sides, count]) => `${count}D${sides}`).join(" + ") || "Pool vide";
    const modifier = Number(modifierInput?.value) || 0;
    formula.textContent = modifier ? `${formulaText} ${modifier > 0 ? "+" : "-"} ${Math.abs(modifier)}` : formulaText;
    poolEl.querySelectorAll("[data-remove-die]").forEach((button) => {
      button.addEventListener("click", () => {
        pool.splice(Number(button.dataset.removeDie), 1);
        renderPool();
      });
    });
  }

  function rollDice() {
    if (!pool.length) {
      showSiteToast("Ajoute au moins un de dans le pool.");
      return;
    }
    const modifier = Number(modifierInput?.value) || 0;
    const rolls = pool.map((sides) => ({ sides, value: Math.floor(Math.random() * sides) + 1 }));
    const sum = rolls.reduce((value, roll) => value + roll.value, 0);
    const result = sum + modifier;
    total.classList.remove("rolling");
    void total.offsetWidth;
    total.classList.add("rolling");
    total.textContent = result;
    detail.textContent = rolls.map((roll) => `D${roll.sides}:${roll.value}`).join(" | ");
    const item = document.createElement("span");
    item.textContent = `${formula.textContent} = ${result}`;
    history.prepend(item);
    while (history.children.length > 8) history.lastElementChild.remove();
  }

  document.querySelectorAll("[data-add-die]").forEach((button) => {
    button.addEventListener("click", () => {
      pool.push(Number(button.dataset.addDie));
      renderPool();
    });
  });
  modifierInput?.addEventListener("input", renderPool);
  rollButton?.addEventListener("click", rollDice);
  clearButton?.addEventListener("click", () => {
    pool.length = 0;
    total.textContent = "-";
    detail.textContent = "Pool vide.";
    renderPool();
  });
  renderPool();
}

function initNameGenerator() {
  const tool = document.querySelector("[data-name-generator]");
  if (!tool) return;

  const raceInput = document.querySelector("#name-race");
  const kindInput = document.querySelector("#name-kind");
  const genderInput = document.querySelector("#name-gender");
  const toneInput = document.querySelector("#name-tone");
  const lengthInput = document.querySelector("#name-length");
  const countInput = document.querySelector("#name-count");
  const resultsEl = document.querySelector("#name-results");
  const favoritesEl = document.querySelector("#name-favorites");
  const generateButton = document.querySelector("#generate-names");
  const copyButton = document.querySelector("#copy-names");
  const clearFavoritesButton = document.querySelector("#clear-favorites");
  const favorites = [];
  let latestNames = [];

  const banks = {
    human: {
      male: ["Armand", "Cedric", "Garran", "Lucan", "Marius", "Roderic", "Tristan", "Valen"],
      female: ["Aline", "Celiane", "Daria", "Elise", "Mirelle", "Nora", "Sybille", "Ysane"],
      parts: ["mar", "val", "dor", "bel", "ran", "cor", "lis", "tan"],
      endings: ["mont", "val", "cour", "brac", "terre", "rive"]
    },
    bretonnian: {
      male: ["Baudry", "Ganelon", "Leonce", "Perceval", "Roland", "Theobald", "Yvain"],
      female: ["Alienor", "Brunehilde", "Isabeau", "Jehanne", "Melisande", "Oriane"],
      parts: ["beau", "lys", "graal", "mont", "fau", "clair", "preux"],
      endings: ["de Valombre", "du Lac", "de Montclaire", "de Rochelys", "d'Apreval"]
    },
    elf: {
      male: ["Aelar", "Caelion", "Erevan", "Faelar", "Lorien", "Theren", "Vaelis"],
      female: ["Aeloria", "Elanil", "Lirael", "Maerwen", "Naeris", "Sylwen", "Yllia"],
      parts: ["ael", "sil", "tha", "lor", "riel", "wyn", "ith", "eol"],
      endings: ["feuille", "lune", "etoile", "brume", "argent", "aurore"]
    },
    dwarf: {
      male: ["Borin", "Durgan", "Fargrim", "Korgan", "Thrain", "Ulrik", "Varrik"],
      female: ["Brynna", "Dagna", "Hilda", "Kara", "Sigrun", "Tora", "Ylva"],
      parts: ["bar", "dur", "grim", "kar", "thar", "run", "khaz", "grom"],
      endings: ["marteau", "enclume", "fer", "pierre", "barbe", "forge"]
    },
    orc: {
      male: ["Brak", "Gorbad", "Grubnak", "Morg", "Skarn", "Ugrok", "Zog"],
      female: ["Brakka", "Gasha", "Morga", "Rukka", "Shara", "Ugla", "Zagra"],
      parts: ["gruk", "zug", "morg", "brak", "skab", "gash", "krump"],
      endings: ["casse-crane", "dent-noire", "brise-os", "poing-vert", "gros-kikoup"]
    },
    goblin: {
      male: ["Bik", "Glib", "Nizz", "Skrit", "Snag", "Tik", "Zib"],
      female: ["Bikka", "Glimi", "Nizza", "Skrita", "Snaga", "Tikka"],
      parts: ["sn", "gl", "kr", "tik", "zib", "skrit", "nib"],
      endings: ["nez-pointu", "cache-trou", "doigts-vifs", "petit-croc", "sac-d'os"]
    },
    lizardman: {
      male: ["Itzak", "Kroq", "Tiqtak", "Xili", "Zlatok", "Kaxu", "Sotek"],
      female: ["Izza", "Kaxa", "Tiqua", "Xila", "Zlata", "Soteka"],
      parts: ["xil", "tzak", "kroq", "sot", "itza", "qol", "tlan"],
      endings: ["de Sotek", "de Chotec", "des Ruines", "Queue-bleue", "Ecaille-verte"]
    },
    undead: {
      male: ["Abhoran", "Corvin", "Drahek", "Mordren", "Nekar", "Vladek", "Zorvan"],
      female: ["Aveline", "Drusilla", "Morna", "Nerissa", "Selena", "Vespera"],
      parts: ["mor", "nek", "vhar", "dusk", "sang", "noct", "crypt"],
      endings: ["le Pale", "sang-froid", "de la Crypte", "tombe-nuit", "cendrecoeur"]
    },
    demon: {
      male: ["Azrakh", "Belgor", "Drazhul", "Kharvox", "Malgor", "Vexar"],
      female: ["Azraka", "Belzara", "Drazha", "Khalia", "Morzara", "Vexia"],
      parts: ["az", "vhar", "kha", "zhul", "gor", "nurg", "mal"],
      endings: ["le Souille", "des Sept Plaies", "brise-ame", "fiel-noir", "corne-pale"]
    },
    nordic: {
      male: ["Arvid", "Bjorn", "Eirik", "Halvar", "Ragnar", "Sten", "Ulf"],
      female: ["Astrid", "Freya", "Helga", "Ingrid", "Kari", "Signe", "Yrsa"],
      parts: ["ulf", "bjorn", "sten", "frost", "skald", "hrafn", "var"],
      endings: ["brise-glace", "corbeau", "du Fjord", "loup-gris", "neige-fer"]
    }
  };

  const tonePrefixes = {
    balanced: ["", "", ""],
    dark: ["Noir ", "Sombre ", "Cendre-"],
    noble: ["Sir ", "Dame ", "Haut-"],
    wild: ["Griffe-", "Crocs-", "Rage-"],
    ancient: ["Ancien ", "Vieux ", "Premier "]
  };

  const placeWords = ["Tour", "Val", "Fort", "Temple", "Portail", "Marais", "Crypte", "Bois", "Pic", "Citadelle"];
  const clanWords = ["Maison", "Clan", "Ordre", "Meute", "Lignee", "Cercle", "Bande", "Serment"];

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function titleCase(value) {
    return value
      .split(/([\s-]+)/)
      .map((part) => part.match(/^[a-z]/i) ? part.charAt(0).toUpperCase() + part.slice(1) : part)
      .join("");
  }

  function buildInventedName(bank, length) {
    const size = length === "short" ? 2 : length === "long" ? 4 : 3;
    let name = "";
    for (let index = 0; index < size; index += 1) name += pick(bank.parts);
    return titleCase(name);
  }

  function buildName() {
    const race = raceInput?.value || "human";
    const kind = kindInput?.value || "character";
    const gender = genderInput?.value || "any";
    const tone = toneInput?.value || "balanced";
    const length = lengthInput?.value || "medium";
    const bank = banks[race] || banks.human;
    const prefix = pick(tonePrefixes[tone] || tonePrefixes.balanced);
    const genderKey = gender === "any" ? (Math.random() > 0.5 ? "male" : "female") : gender;
    const base = Math.random() > 0.35 ? pick(bank[genderKey]) : buildInventedName(bank, length);
    const suffix = pick(bank.endings);

    if (kind === "place") return titleCase(`${pick(placeWords)} ${prefix}${suffix}`);
    if (kind === "clan") return titleCase(`${pick(clanWords)} ${prefix}${suffix}`);
    if (kind === "hero") return titleCase(`${prefix}${base} ${suffix}`);
    if (kind === "villain") return titleCase(`${prefix}${base} ${pick(["le Cruel", "l'Exile", "sans-pitie", "le Maudit", suffix])}`);
    return titleCase(`${prefix}${base}`);
  }

  function renderList(target, names, emptyText) {
    target.innerHTML = names.length
      ? names.map((name) => `<button type="button" class="name-chip" data-name="${name}">${name}</button>`).join("")
      : `<p class="empty-state small">${emptyText}</p>`;
    target.querySelectorAll("[data-name]").forEach((button) => {
      button.addEventListener("click", () => {
        const name = button.dataset.name;
        if (!favorites.includes(name)) favorites.unshift(name);
        renderFavorites();
        showSiteToast(`${name} ajoute aux favoris.`);
      });
    });
  }

  function renderFavorites() {
    renderList(favoritesEl, favorites, "Clique sur un nom pour l'ajouter ici.");
  }

  function generateNames() {
    const wanted = Math.max(4, Math.min(24, Number(countInput?.value) || 12));
    const names = new Set();
    let guard = 0;
    while (names.size < wanted && guard < 200) {
      names.add(buildName());
      guard += 1;
    }
    latestNames = [...names].sort((a, b) => a.localeCompare(b, "fr"));
    renderList(resultsEl, latestNames, "Aucun nom genere.");
  }

  generateButton?.addEventListener("click", generateNames);
  copyButton?.addEventListener("click", async () => {
    const text = latestNames.join("\n");
    if (!text) return showSiteToast("Genere d'abord quelques noms.");
    try {
      await navigator.clipboard.writeText(text);
      showSiteToast("Noms copies dans le presse-papiers.");
    } catch {
      showSiteToast("Copie impossible depuis ce navigateur.");
    }
  });
  clearFavoritesButton?.addEventListener("click", () => {
    favorites.length = 0;
    renderFavorites();
  });

  renderFavorites();
  generateNames();
}

function initNewsLikes() {
  const posts = document.querySelectorAll("[data-like-post]");
  if (!posts.length) return;
  posts.forEach((post) => {
    const id = post.dataset.likePost;
    const button = post.querySelector("[data-like-button]");
    const count = post.querySelector("[data-like-count]");
    const key = `herocorp-like-${id}`;
    const base = Number(post.dataset.baseLikes || 0);
    const liked = localStorage.getItem(key) === "1";
    function render() {
      const isLiked = localStorage.getItem(key) === "1";
      button?.classList.toggle("liked", isLiked);
      if (count) count.textContent = String(base + (isLiked ? 1 : 0));
    }
    button?.addEventListener("click", () => {
      if (localStorage.getItem(key) === "1") {
        localStorage.removeItem(key);
        showSiteToast("Like retiré.");
      } else {
        localStorage.setItem(key, "1");
        showSiteToast("Merci pour le like !");
      }
      render();
    });
    if (liked) button?.classList.add("liked");
    render();
  });
}

window.heroCorpAuth = {
  currentProfile,
  open: openAuthModal
};

createAuthShell();
protectMemberLinks();
currentProfile().then(renderProfilePage);
initDiceTool();
initNameGenerator();
initNewsLikes();
initJdrAccess();
currentProfile().then(renderJdrCommunity);





