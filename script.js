const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const PROFILE_KEY = "herocorp-profile";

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

const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const panelName = tab.getAttribute("data-panel");
    tabs.forEach((item) => item.classList.remove("active"));
    panels.forEach((panel) => panel.classList.remove("active"));
    tab.classList.add("active");
    document.querySelector(`#panel-${panelName}`)?.classList.add("active");
  });
});

const supabaseSettings = window.HEROCORP_SUPABASE || {};
const isLocalFile = window.location.protocol === "file:";
const canUseSupabase = Boolean(
  !isLocalFile &&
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

function createAuthShell() {
  const topbar = document.querySelector(".topbar");
  if (!topbar || document.querySelector(".auth-trigger")) return;

  const button = document.createElement("button");
  button.className = "auth-trigger";
  button.type = "button";
  button.textContent = "Connexion";
  topbar.appendChild(button);

  const modal = document.createElement("div");
  modal.className = "auth-modal";
  modal.hidden = true;
  modal.innerHTML = `
    <div class="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <button class="auth-close" type="button" aria-label="Fermer">&times;</button>
      <h2 id="auth-title">Connexion HeroCorp</h2>
      <p class="auth-copy">Connecte-toi ou crée ton compte pour retrouver tes bandes, fiches et futurs outils HeroCorp.</p>
      <label for="global-player-name">Nom du joueur</label>
      <input id="global-player-name" type="text" autocomplete="name" placeholder="Ex : Seb" />
      <label for="global-player-email">Email</label>
      <input id="global-player-email" type="email" autocomplete="email" placeholder="nom@exemple.fr" />
      <div class="auth-actions">
        <button class="button primary" type="button" id="global-login">Se connecter</button>
        <button class="button secondary" type="button" id="global-signup">Créer un compte</button>
        <button class="button secondary" type="button" id="global-logout">Se déconnecter</button>
      </div>
      <p class="session-line" id="global-session">Aucun joueur connecté.</p>
    </div>
  `;
  document.body.appendChild(modal);

  button.addEventListener("click", () => {
    hydrateAuthForm();
    modal.hidden = false;
  });
  modal.querySelector(".auth-close").addEventListener("click", () => {
    modal.hidden = true;
  });
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.hidden = true;
  });
  modal.querySelector("#global-login").addEventListener("click", login);
  modal.querySelector("#global-signup").addEventListener("click", signup);
  modal.querySelector("#global-logout").addEventListener("click", logout);

  refreshAuthUi();
}

async function hydrateAuthForm() {
  const profile = await currentProfile();
  const nameInput = document.querySelector("#global-player-name");
  const emailInput = document.querySelector("#global-player-email");
  if (nameInput) nameInput.value = profile.name || "";
  if (emailInput) emailInput.value = profile.email || "";
  refreshAuthUi(profile);
}

async function currentProfile() {
  if (supabaseClient) {
    const { data } = await supabaseClient.auth.getUser();
    if (data?.user) {
      return {
        name: data.user.user_metadata?.display_name || data.user.email,
        email: data.user.email,
        mode: "supabase"
      };
    }
  }
  return { ...getLocalProfile(), mode: "local" };
}

function refreshAuthUi(profile = getLocalProfile()) {
  const trigger = document.querySelector(".auth-trigger");
  const sessionLine = document.querySelector("#global-session");
  const connectedName = profile.name || profile.email;
  if (trigger) trigger.textContent = connectedName ? connectedName : "Connexion";
  if (sessionLine) {
    const mode = supabaseClient ? "Supabase" : "local";
    sessionLine.textContent = connectedName
      ? `Connecté : ${connectedName} (${mode})`
      : `Aucun joueur connecté. Mode ${mode}.`;
  }
}

async function login() {
  const name = document.querySelector("#global-player-name")?.value.trim() || "";
  const email = document.querySelector("#global-player-email")?.value.trim() || "";
  if (!name && !email) {
    refreshAuthUi({});
    return;
  }

  if (supabaseClient && email) {
    try {
      const { error } = await supabaseClient.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: window.location.href,
          data: { display_name: name || email }
        }
      });
      const sessionLine = document.querySelector("#global-session");
      if (sessionLine) {
        sessionLine.textContent = error
          ? `Erreur Supabase : ${error.message}`
          : "Email envoyé. Clique le lien magique pour te connecter.";
      }
    } catch {
      const sessionLine = document.querySelector("#global-session");
      if (sessionLine) sessionLine.textContent = "Supabase est indisponible ici. Connexion locale activée.";
    }
    saveLocalProfile({ name: name || email, email });
    refreshAuthUi({ name: name || email, email });
    return;
  }

  saveLocalProfile({ name: name || email, email });
  refreshAuthUi({ name: name || email, email });
}

async function signup() {
  const name = document.querySelector("#global-player-name")?.value.trim() || "";
  const email = document.querySelector("#global-player-email")?.value.trim() || "";
  const sessionLine = document.querySelector("#global-session");
  if (!email) {
    if (sessionLine) sessionLine.textContent = "Entre ton email pour créer un compte.";
    return;
  }

  if (supabaseClient) {
    try {
      const { error } = await supabaseClient.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: true,
          emailRedirectTo: window.location.href,
          data: { display_name: name || email }
        }
      });
      if (sessionLine) {
        sessionLine.textContent = error
          ? `Erreur Supabase : ${error.message}`
          : "Compte demandé. Vérifie tes emails pour confirmer la connexion.";
      }
    } catch {
      if (sessionLine) sessionLine.textContent = "Mode local : compte créé sur ce navigateur.";
    }
  }

  saveLocalProfile({ name: name || email, email });
  refreshAuthUi({ name: name || email, email });
}

async function logout() {
  if (supabaseClient) await supabaseClient.auth.signOut();
  localStorage.removeItem(PROFILE_KEY);
  window.dispatchEvent(new CustomEvent("herocorp:profile", { detail: {} }));
  refreshAuthUi({});
}

function protectMemberLinks() {
  document.querySelectorAll(".member-only").forEach((link) => {
    link.addEventListener("click", (event) => {
      const profile = getLocalProfile();
      if (profile.name || profile.email) return;
      event.preventDefault();
      document.querySelector(".auth-trigger")?.click();
      const sessionLine = document.querySelector("#global-session");
      if (sessionLine) {
        sessionLine.textContent = "Connecte-toi ou crée un compte pour ouvrir ce lien membre.";
      }
    });
  });
}

createAuthShell();
protectMemberLinks();
