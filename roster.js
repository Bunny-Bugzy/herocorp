const WARBANDS = {
  lizardmen: {
    name: "Hommes-lézards",
    note: "Défenseurs de Lustrie, rapides, écailleux et disciplinés.",
    units: [
      { id: "skink-priest", name: "Prêtre Skink", type: "Héros", cost: 60, max: 1, stats: { M: 6, CC: 3, CT: 4, F: 3, E: 3, PV: 1, I: 5, A: 1, Cd: 7 }, xp: 20, skills: ["Chef", "Sorcier"] },
      { id: "saurus-totem", name: "Guerrier Totem Saurus", type: "Héros", cost: 60, max: 1, stats: { M: 4, CC: 4, CT: 0, F: 4, E: 4, PV: 1, I: 2, A: "1+1", Cd: 8 }, xp: 11, skills: ["Morsure", "Peau écailleuse"] },
      { id: "skink-crest", name: "Grand Crête Skink", type: "Héros", cost: 30, max: 2, stats: { M: 6, CC: 3, CT: 3, F: 3, E: 2, PV: 1, I: 4, A: 1, Cd: 7 }, xp: 8, skills: ["Éclaireur"] },
      { id: "skink-brave", name: "Brave Skink", type: "Homme de main", cost: 20, max: 99, stats: { M: 6, CC: 2, CT: 3, F: 3, E: 2, PV: 1, I: 4, A: 1, Cd: 6 }, xp: 0, skills: ["Aquatique"] },
      { id: "saurus-brave", name: "Brave Saurus", type: "Homme de main", cost: 40, max: 4, stats: { M: 4, CC: 3, CT: 0, F: 4, E: 4, PV: 1, I: 1, A: "1+1", Cd: 7 }, xp: 0, skills: ["Morsure"] },
      { id: "kroxigor", name: "Kroxigor", type: "Homme de main", cost: 200, max: 1, stats: { M: 6, CC: 3, CT: 0, F: 5, E: 4, PV: 3, I: 1, A: 3, Cd: 8 }, xp: 0, skills: ["Peur", "Grand", "Animal"] }
    ],
    equipment: [
      { name: "Dague", cost: 2 }, { name: "Hache de pierre", cost: 3 }, { name: "Hache", cost: 5 }, { name: "Épée", cost: 10 },
      { name: "Lance", cost: 10 }, { name: "Hallebarde", cost: 10 }, { name: "Bolas", cost: 5 }, { name: "Javelot", cost: 10 },
      { name: "Arc court", cost: 5 }, { name: "Sarbacane", cost: 25 }, { name: "Bouclier", cost: 5 }, { name: "Casque d'os", cost: 10 }, { name: "Armure légère", cost: 50 }
    ]
  },
  bretonnians: {
    name: "Bretonniens",
    note: "Chevaliers errants, écuyers et hommes d'armes en quête de gloire.",
    units: [
      { id: "questing-knight", name: "Chevalier Quêteux", type: "Héros", cost: 80, max: 1, stats: { M: 4, CC: 4, CT: 3, F: 3, E: 3, PV: 1, I: 4, A: 1, Cd: 8 }, xp: 20, skills: ["Chef", "Noble"] },
      { id: "young-knight", name: "Jeune Chevalier", type: "Héros", cost: 50, max: 2, stats: { M: 4, CC: 3, CT: 3, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 7 }, xp: 8, skills: ["Serment"] },
      { id: "squire", name: "Écuyer", type: "Héros", cost: 25, max: 3, stats: { M: 4, CC: 2, CT: 3, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 6 }, xp: 0, skills: ["Soutien"] },
      { id: "man-at-arms", name: "Homme d'armes", type: "Homme de main", cost: 25, max: 99, stats: { M: 4, CC: 3, CT: 2, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 7 }, xp: 0, skills: [] },
      { id: "bowman", name: "Archer paysan", type: "Homme de main", cost: 20, max: 99, stats: { M: 4, CC: 2, CT: 3, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 6 }, xp: 0, skills: ["Tir"] }
    ],
    equipment: [
      { name: "Dague", cost: 2 }, { name: "Masse", cost: 3 }, { name: "Épée", cost: 10 }, { name: "Lance", cost: 10 },
      { name: "Arc", cost: 10 }, { name: "Arc long", cost: 15 }, { name: "Bouclier", cost: 5 }, { name: "Casque", cost: 10 }, { name: "Armure légère", cost: 20 }
    ]
  },
  carnival: {
    name: "Kermesse du Chaos",
    note: "Une procession malade, grotesque et dangereuse au service du Chaos.",
    units: [
      { id: "carnival-master", name: "Maître de Kermesse", type: "Héros", cost: 70, max: 1, stats: { M: 4, CC: 4, CT: 3, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 8 }, xp: 20, skills: ["Chef", "Dévotion impie"] },
      { id: "brute", name: "Brute du Chaos", type: "Héros", cost: 60, max: 2, stats: { M: 4, CC: 4, CT: 0, F: 4, E: 4, PV: 1, I: 2, A: 1, Cd: 7 }, xp: 8, skills: ["Résistant"] },
      { id: "tainted-one", name: "Contaminé", type: "Héros", cost: 35, max: 2, stats: { M: 4, CC: 3, CT: 3, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 7 }, xp: 0, skills: ["Mutation"] },
      { id: "carnival-brother", name: "Frère de Kermesse", type: "Homme de main", cost: 25, max: 99, stats: { M: 4, CC: 3, CT: 3, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 7 }, xp: 0, skills: [] },
      { id: "nurglings", name: "Nurglings", type: "Homme de main", cost: 15, max: 5, stats: { M: 4, CC: 2, CT: 0, F: 2, E: 2, PV: 1, I: 3, A: 1, Cd: 10 }, xp: 0, skills: ["Démon"] }
    ],
    equipment: [
      { name: "Dague rouillée", cost: 2 }, { name: "Gourdin", cost: 3 }, { name: "Hache", cost: 5 }, { name: "Épée", cost: 10 },
      { name: "Arme à deux mains", cost: 15 }, { name: "Fronde", cost: 2 }, { name: "Armure légère", cost: 20 }, { name: "Bouclier", cost: 5 }
    ]
  },
  undead: {
    name: "Morts-vivants",
    note: "Vampire, nécromancien, goules et créatures relevées pour hanter Mordheim.",
    units: [
      { id: "vampire", name: "Vampire", type: "Héros", cost: 110, max: 1, stats: { M: 6, CC: 4, CT: 4, F: 4, E: 4, PV: 2, I: 5, A: 2, Cd: 8 }, xp: 20, skills: ["Chef", "Peur"] },
      { id: "necromancer", name: "Nécromancien", type: "Héros", cost: 35, max: 1, stats: { M: 4, CC: 3, CT: 3, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 7 }, xp: 8, skills: ["Sorcier"] },
      { id: "dreg", name: "Paria", type: "Héros", cost: 20, max: 3, stats: { M: 4, CC: 2, CT: 2, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 7 }, xp: 0, skills: [] },
      { id: "ghoul", name: "Goule", type: "Homme de main", cost: 40, max: 99, stats: { M: 4, CC: 2, CT: 2, F: 3, E: 4, PV: 1, I: 3, A: 2, Cd: 5 }, xp: 0, skills: ["Peur"] },
      { id: "zombie", name: "Zombie", type: "Homme de main", cost: 15, max: 99, stats: { M: 4, CC: 2, CT: 0, F: 3, E: 3, PV: 1, I: 1, A: 1, Cd: 5 }, xp: 0, skills: ["Mort-vivant"] },
      { id: "dire-wolf", name: "Loup funeste", type: "Homme de main", cost: 50, max: 5, stats: { M: 9, CC: 3, CT: 0, F: 4, E: 3, PV: 1, I: 2, A: 1, Cd: 4 }, xp: 0, skills: ["Rapide"] }
    ],
    equipment: [
      { name: "Dague", cost: 2 }, { name: "Masse", cost: 3 }, { name: "Hache", cost: 5 }, { name: "Épée", cost: 10 },
      { name: "Arme à deux mains", cost: 15 }, { name: "Arc", cost: 10 }, { name: "Armure légère", cost: 20 }, { name: "Bouclier", cost: 5 }
    ]
  }
};

const STORAGE_KEY = "herocorp-mordheim-roster";
const statusOptions = ["Disponible", "À terre", "Sonné", "Hors combat", "Blessé", "Mort"];

const state = loadRoster() ?? {
  budget: 500,
  warbandId: "lizardmen",
  members: [],
  validated: false
};

const profile = JSON.parse(localStorage.getItem("herocorp-profile") || "{}");
const el = (id) => document.getElementById(id);

function loadRoster() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch { return null; }
}

function saveRoster() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

async function syncRosterToSupabase() {
  const syncLine = el("sync-line");
  const client = window.heroCorpSupabase;
  if (!client) {
    if (syncLine) syncLine.textContent = "Supabase n'est pas encore configuré ou le script distant n'est pas chargé.";
    return;
  }

  const { data: userData, error: userError } = await client.auth.getUser();
  const user = userData?.user;
  if (userError || !user) {
    if (syncLine) syncLine.textContent = "Connecte-toi d'abord avec le bouton Connexion en haut du site.";
    return;
  }

  const warbandPayload = {
    owner_id: user.id,
    name: selectedWarband().name,
    faction: state.warbandId,
    budget: state.budget,
    spent: spentTotal(),
    validated: state.validated
  };

  let warbandId = state.cloudWarbandId;
  if (warbandId) {
    const { error } = await client.from("warbands").update(warbandPayload).eq("id", warbandId);
    if (error) throw error;
  } else {
    const { data, error } = await client.from("warbands").insert(warbandPayload).select("id").single();
    if (error) throw error;
    warbandId = data.id;
    state.cloudWarbandId = warbandId;
    saveRoster();
  }

  const { error: deleteError } = await client.from("warband_members").delete().eq("warband_id", warbandId);
  if (deleteError) throw deleteError;

  if (state.members.length) {
    const memberRows = state.members.map((member) => ({
      warband_id: warbandId,
      unit_id: member.unitId,
      name: member.name,
      type: member.type,
      cost: member.cost,
      stats: member.stats,
      xp: member.xp,
      level: member.level,
      skills: member.skills,
      equipment: member.equipment,
      combat_status: member.status,
      notes: member.notes || ""
    }));
    const { error: insertError } = await client.from("warband_members").insert(memberRows);
    if (insertError) throw insertError;
  }

  if (syncLine) syncLine.textContent = "Bande sauvegardée en ligne.";
}

async function syncRosterSafely() {
  const syncLine = el("sync-line");
  try {
    if (syncLine) syncLine.textContent = "Sauvegarde en ligne en cours...";
    await syncRosterToSupabase();
  } catch (error) {
    if (syncLine) syncLine.textContent = `Sauvegarde en ligne impossible : ${error.message}`;
  }
}

function spentTotal() {
  return state.members.reduce((total, member) => total + member.cost + member.equipment.reduce((sum, item) => sum + item.cost, 0), 0);
}

function budgetLeft() {
  return state.budget - spentTotal();
}

function selectedWarband() {
  return WARBANDS[state.warbandId];
}

function countUnit(unitId) {
  return state.members.filter((member) => member.unitId === unitId).length;
}

function canSpend(cost) {
  return budgetLeft() >= cost;
}

function addMember(unit) {
  if (countUnit(unit.id) >= unit.max || !canSpend(unit.cost)) return;
  state.members.push({
    id: `${unit.id}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    unitId: unit.id,
    name: unit.name,
    type: unit.type,
    cost: unit.cost,
    stats: unit.stats,
    xp: unit.xp,
    level: 1,
    skills: [...unit.skills],
    equipment: [],
    status: "Disponible",
    notes: ""
  });
  saveRoster();
  render();
}

function removeMember(memberId) {
  state.members = state.members.filter((member) => member.id !== memberId);
  saveRoster();
  render();
}

function buyEquipment() {
  const memberId = el("member-select")?.value;
  const equipmentName = el("equipment-select")?.value;
  const member = state.members.find((item) => item.id === memberId);
  const equipment = selectedWarband().equipment.find((item) => item.name === equipmentName);
  if (!member || !equipment || !canSpend(equipment.cost)) return;
  member.equipment.push({ ...equipment });
  saveRoster();
  render();
}

function changeWarband(id) {
  if (state.warbandId === id) return;
  const hasRoster = state.members.length > 0;
  if (hasRoster && !confirm("Changer de bande va vider la fiche actuelle. Continuer ?")) return;
  state.warbandId = id;
  state.members = [];
  state.validated = false;
  saveRoster();
  render();
}

function renderProfile() {
  if (profile.name) {
    el("player-name").value = profile.name;
    el("player-email").value = profile.email || "";
    el("session-line").textContent = `Connecté : ${profile.name}`;
  }
}

function renderBudget() {
  el("budget-total").textContent = `${state.budget} PO`;
  el("budget-spent").textContent = `${spentTotal()} PO`;
  el("budget-left").textContent = `${budgetLeft()} PO`;
  el("budget-left").classList.toggle("over-budget", budgetLeft() < 0);
}

function renderWarbands() {
  const container = el("warband-options");
  container.innerHTML = Object.entries(WARBANDS).map(([id, warband]) => `
    <button class="warband-option ${state.warbandId === id ? "active" : ""}" type="button" data-warband="${id}">
      <strong>${warband.name}</strong>
      <span>${warband.note}</span>
    </button>
  `).join("");
}

function renderShop() {
  const container = el("unit-shop");
  container.innerHTML = selectedWarband().units.map((unit) => {
    const owned = countUnit(unit.id);
    const maxLabel = unit.max > 20 ? "Illimité" : `0-${unit.max}`;
    const disabled = owned >= unit.max || !canSpend(unit.cost) ? "disabled" : "";
    return `
      <div class="shop-row">
        <div>
          <strong>${unit.name}</strong>
          <span>${unit.type} · ${unit.cost} PO · Limite ${maxLabel} · Achetés ${owned}</span>
        </div>
        <button class="button secondary" type="button" data-unit="${unit.id}" ${disabled}>Acheter</button>
      </div>
    `;
  }).join("");
}

function renderEquipmentControls() {
  const memberSelect = el("member-select");
  const equipmentSelect = el("equipment-select");
  memberSelect.innerHTML = state.members.length
    ? state.members.map((member) => `<option value="${member.id}">${member.name}</option>`).join("")
    : `<option>Aucun membre</option>`;
  equipmentSelect.innerHTML = selectedWarband().equipment.map((item) => `<option value="${item.name}">${item.name} - ${item.cost} PO</option>`).join("");
  el("buy-equipment").disabled = state.members.length === 0;
}

function statsTable(stats) {
  const keys = ["M", "CC", "CT", "F", "E", "PV", "I", "A", "Cd"];
  return `<table class="mini-stats"><tbody><tr>${keys.map((key) => `<th>${key}</th>`).join("")}</tr><tr>${keys.map((key) => `<td>${stats[key]}</td>`).join("")}</tr></tbody></table>`;
}

function renderMembers() {
  const container = el("member-list");
  el("active-warband-label").textContent = `${selectedWarband().name} · ${state.members.length} membre(s) · ${state.validated ? "validée" : "brouillon"}`;
  if (!state.members.length) {
    container.innerHTML = `<p class="empty-state">Aucun membre acheté pour le moment.</p>`;
    return;
  }
  container.innerHTML = state.members.map((member) => `
    <article class="member-card">
      <div class="member-main">
        <div>
          <input class="member-name" data-member-name="${member.id}" value="${member.name}" aria-label="Nom du membre" />
          <p>${member.type} · Niveau ${member.level} · XP ${member.xp} · Coût ${member.cost} PO</p>
        </div>
        <select data-status="${member.id}" aria-label="Statut en combat">
          ${statusOptions.map((status) => `<option value="${status}" ${member.status === status ? "selected" : ""}>${status}</option>`).join("")}
        </select>
      </div>
      ${statsTable(member.stats)}
      <div class="member-meta">
        <label>XP <input type="number" min="0" data-xp="${member.id}" value="${member.xp}" /></label>
        <label>Niveau <input type="number" min="1" data-level="${member.id}" value="${member.level}" /></label>
      </div>
      <div class="equipment-tags">${member.equipment.length ? member.equipment.map((item) => `<span>${item.name}</span>`).join("") : "<em>Aucun équipement</em>"}</div>
      <textarea data-notes="${member.id}" placeholder="Notes, blessures, compétences à venir...">${member.notes || ""}</textarea>
      <div class="member-actions">
        <button class="button danger" type="button" data-remove="${member.id}">Retirer</button>
      </div>
    </article>
  `).join("");
}

function bindDynamicActions() {
  document.querySelectorAll("[data-warband]").forEach((button) => button.addEventListener("click", () => changeWarband(button.dataset.warband)));
  document.querySelectorAll("[data-unit]").forEach((button) => button.addEventListener("click", () => {
    const unit = selectedWarband().units.find((item) => item.id === button.dataset.unit);
    addMember(unit);
  }));
  document.querySelectorAll("[data-remove]").forEach((button) => button.addEventListener("click", () => removeMember(button.dataset.remove)));
  document.querySelectorAll("[data-member-name]").forEach((input) => input.addEventListener("input", () => updateMember(input.dataset.memberName, { name: input.value })));
  document.querySelectorAll("[data-status]").forEach((select) => select.addEventListener("change", () => updateMember(select.dataset.status, { status: select.value })));
  document.querySelectorAll("[data-xp]").forEach((input) => input.addEventListener("change", () => updateMember(input.dataset.xp, { xp: Number(input.value) || 0 })));
  document.querySelectorAll("[data-level]").forEach((input) => input.addEventListener("change", () => updateMember(input.dataset.level, { level: Number(input.value) || 1 })));
  document.querySelectorAll("[data-notes]").forEach((textarea) => textarea.addEventListener("input", () => updateMember(textarea.dataset.notes, { notes: textarea.value })));
}

function updateMember(memberId, patch) {
  const member = state.members.find((item) => item.id === memberId);
  if (!member) return;
  Object.assign(member, patch);
  saveRoster();
  renderBudget();
}

function render() {
  renderProfile();
  renderBudget();
  renderWarbands();
  renderShop();
  renderEquipmentControls();
  renderMembers();
  bindDynamicActions();
}

el("save-profile")?.addEventListener("click", () => {
  const nextProfile = { name: el("player-name").value.trim(), email: el("player-email").value.trim() };
  localStorage.setItem("herocorp-profile", JSON.stringify(nextProfile));
  Object.assign(profile, nextProfile);
  renderProfile();
  window.dispatchEvent(new CustomEvent("herocorp:profile", { detail: nextProfile }));
});

window.addEventListener("herocorp:profile", (event) => {
  Object.assign(profile, event.detail || {});
  renderProfile();
});

el("buy-equipment")?.addEventListener("click", buyEquipment);
el("validate-roster")?.addEventListener("click", () => {
  state.validated = true;
  saveRoster();
  render();
  syncRosterSafely();
});
el("sync-roster")?.addEventListener("click", syncRosterSafely);
el("reset-roster")?.addEventListener("click", () => {
  if (!confirm("Supprimer la bande actuelle ?")) return;
  state.members = [];
  state.validated = false;
  saveRoster();
  render();
});

if (document.body.classList.contains("roster-page")) render();
