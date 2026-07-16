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
const ROSTER_PROFILE_KEY = "herocorp-profile";
const statusOptions = ["Disponible", "À terre", "Sonné", "Hors combat", "Blessé", "Mort"];
const el = (id) => document.getElementById(id);
const profile = JSON.parse(localStorage.getItem(ROSTER_PROFILE_KEY) || "{}");
let activeEquipmentMemberId = null;

const state = normalizeRoster(loadRoster() ?? {
  budget: 500,
  warbandId: "lizardmen",
  members: [],
  validated: false
});

function loadRoster() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch { return null; }
}

function normalizeRoster(roster) {
  roster.members = (roster.members || []).map((member) => ({
    group: member.group || (member.type === "Homme de main" ? "Groupe 1" : ""),
    equipment: member.equipment || [],
    skills: member.skills || [],
    notes: member.notes || "",
    status: member.status || "Disponible",
    level: calcLevel(member.xp || 0),
    ...member
  }));
  return roster;
}

function saveRoster() {
  state.members.forEach((member) => {
    member.level = calcLevel(member.xp || 0);
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function selectedWarband() {
  return WARBANDS[state.warbandId] || WARBANDS.lizardmen;
}

function spentTotal() {
  return state.members.reduce((total, member) => total + member.cost + member.equipment.reduce((sum, item) => sum + item.cost, 0), 0);
}

function budgetLeft() {
  return state.budget - spentTotal();
}

function calcLevel(xp) {
  return Math.max(1, Math.floor(Number(xp || 0) / 5) + 1);
}

function countUnit(unitId) {
  return state.members.filter((member) => member.unitId === unitId).length;
}

function canSpend(cost) {
  return budgetLeft() >= cost;
}

function roleClass(member) {
  if (member.skills?.includes("Chef")) return "role-leader";
  if (member.type === "Héros") return "role-hero";
  return "role-henchman";
}

function roleLabel(member) {
  if (member.skills?.includes("Chef")) return "👑 Chef";
  if (member.type === "Héros") return "⭐ Héros";
  return "👥 Homme de main";
}

function addMember(unit) {
  if (countUnit(unit.id) >= unit.max || !canSpend(unit.cost)) return;
  const groupNumber = state.members.filter((member) => member.type === "Homme de main").length + 1;
  state.members.push({
    id: `${unit.id}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    unitId: unit.id,
    name: unit.name,
    type: unit.type,
    group: unit.type === "Homme de main" ? `Groupe ${groupNumber}` : "",
    cost: unit.cost,
    stats: unit.stats,
    xp: unit.xp,
    level: calcLevel(unit.xp),
    skills: [...unit.skills],
    equipment: [],
    status: "Disponible",
    notes: ""
  });
  saveRoster();
  renderBuilder();
}

function removeMember(memberId) {
  state.members = state.members.filter((member) => member.id !== memberId);
  saveRoster();
  renderAll();
}

function buyEquipmentFor(memberId, equipmentName) {
  const member = state.members.find((item) => item.id === memberId);
  const equipment = selectedWarband().equipment.find((item) => item.name === equipmentName);
  if (!member || !equipment || !canSpend(equipment.cost)) return false;
  member.equipment.push({ ...equipment });
  saveRoster();
  return true;
}

function buyEquipment() {
  const memberId = el("member-select")?.value;
  const equipmentName = el("equipment-select")?.value;
  if (buyEquipmentFor(memberId, equipmentName)) renderBuilder();
}

function changeWarband(id) {
  if (state.warbandId === id) return;
  const hasRoster = state.members.length > 0;
  if (hasRoster && !confirm("Changer de bande va vider la fiche actuelle. Continuer ?")) return;
  state.warbandId = id;
  state.members = [];
  state.validated = false;
  delete state.cloudWarbandId;
  saveRoster();
  renderBuilder();
}

function statsTable(stats) {
  const keys = ["M", "CC", "CT", "F", "E", "PV", "I", "A", "Cd"];
  return `<table class="mini-stats"><tbody><tr>${keys.map((key) => `<th>${key}</th>`).join("")}</tr><tr>${keys.map((key) => `<td>${stats[key]}</td>`).join("")}</tr></tbody></table>`;
}

function equipmentTags(member) {
  return member.equipment.length
    ? member.equipment.map((item) => `<span>${item.name}</span>`).join("")
    : "<em>Aucun équipement</em>";
}

function renderProfile() {
  if (!el("player-name")) return;
  if (profile.name) {
    el("player-name").value = profile.name;
    el("player-email").value = profile.email || "";
    el("session-line").textContent = `Connecté : ${profile.name}`;
  } else {
    el("session-line").textContent = "Connecte-toi pour retrouver tes bandes en ligne.";
  }
}

function renderSavedRosters() {
  const container = el("saved-rosters");
  if (!container) return;
  const hasRoster = state.members.length > 0;
  container.innerHTML = hasRoster
    ? `<a class="saved-roster-link" href="mordheim-ma-bande.html">📜 Bande en cours : ${selectedWarband().name} · ${state.members.length} membre(s)</a>`
    : `<p class="empty-state small">📭 Aucune bande locale pour le moment.</p>`;
}

function renderBudget() {
  if (!el("budget-total")) return;
  el("budget-total").textContent = `${state.budget} PO`;
  el("budget-spent").textContent = `${spentTotal()} PO`;
  el("budget-left").textContent = `${budgetLeft()} PO`;
  el("budget-left").classList.toggle("over-budget", budgetLeft() < 0);
}

function renderWarbands() {
  const container = el("warband-options");
  if (!container) return;
  container.innerHTML = Object.entries(WARBANDS).map(([id, warband]) => `
    <button class="warband-option ${state.warbandId === id ? "active" : ""}" type="button" data-warband="${id}">
      <strong>${warband.name}</strong>
      <span>${warband.note}</span>
    </button>
  `).join("");
}

function renderShop() {
  const container = el("unit-shop");
  if (!container) return;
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
  if (!memberSelect || !equipmentSelect) return;
  memberSelect.innerHTML = state.members.length
    ? state.members.map((member) => `<option value="${member.id}">${member.name}</option>`).join("")
    : `<option>Aucun membre</option>`;
  equipmentSelect.innerHTML = selectedWarband().equipment.map((item) => `<option value="${item.name}">${item.name} - ${item.cost} PO</option>`).join("");
  el("buy-equipment").disabled = state.members.length === 0;
}

function renderBuilderMembers() {
  const container = el("member-list");
  if (!container) return;
  el("active-warband-label").textContent = `${selectedWarband().name} · ${state.members.length} membre(s) · ${state.validated ? "validée" : "brouillon"}`;
  if (!state.members.length) {
    container.innerHTML = `<p class="empty-state">Aucun membre acheté pour le moment.</p>`;
    return;
  }
  container.innerHTML = state.members.map((member) => `
    <article class="member-card ${roleClass(member)}">
      <div class="member-main">
        <div>
          <input class="member-name" data-member-name="${member.id}" value="${member.name}" aria-label="Nom du membre" />
          <p>${roleLabel(member)} · Niv. ${member.level} · XP ${member.xp} · Coût ${member.cost} PO</p>
        </div>
        <select data-status="${member.id}" aria-label="Statut en combat">
          ${statusOptions.map((status) => `<option value="${status}" ${member.status === status ? "selected" : ""}>${status}</option>`).join("")}
        </select>
      </div>
      <div class="equipment-tags">${equipmentTags(member)}</div>
      <div class="member-actions">
        <button class="button danger" type="button" data-remove="${member.id}">Retirer</button>
      </div>
    </article>
  `).join("");
}

function renderBuilder() {
  renderProfile();
  renderSavedRosters();
  renderBudget();
  renderWarbands();
  renderShop();
  renderEquipmentControls();
  renderBuilderMembers();
  bindDynamicActions();
}

function renderDetail() {
  if (!document.body.classList.contains("band-page")) return;
  const warband = selectedWarband();
  el("detail-warband").textContent = warband.name;
  el("detail-money").textContent = `${budgetLeft()} PO`;
  el("detail-status").textContent = state.validated ? "Validée ✅" : "Brouillon";
  el("detail-count").textContent = `${state.members.length} unité(s), ${spentTotal()} PO dépensés.`;

  const table = el("quick-member-table");
  const list = el("detail-member-list");
  if (!state.members.length) {
    table.innerHTML = `<tr><td colspan="7">Aucune unité. Commence par créer ta bande.</td></tr>`;
    list.innerHTML = `<p class="empty-state">📭 Aucune fiche à afficher.</p>`;
    return;
  }

  table.innerHTML = state.members.map((member) => `
    <tr class="${roleClass(member)}">
      <td>${member.name}</td>
      <td>${roleLabel(member)}</td>
      <td>${member.group || "-"}</td>
      <td>${member.xp}</td>
      <td>${member.level}</td>
      <td>${member.status}</td>
      <td>${member.equipment.length}</td>
    </tr>
  `).join("");

  list.innerHTML = state.members.map((member) => `
    <article class="member-card ${roleClass(member)}">
      <div class="member-main">
        <div>
          <input class="member-name" data-member-name="${member.id}" value="${member.name}" aria-label="Nom du membre" />
          <p>${roleLabel(member)} · Niveau ${member.level} · ${member.cost} PO</p>
        </div>
        <select data-status="${member.id}" aria-label="Statut en combat">
          ${statusOptions.map((status) => `<option value="${status}" ${member.status === status ? "selected" : ""}>${status}</option>`).join("")}
        </select>
      </div>
      ${statsTable(member.stats)}
      <div class="member-meta detail-meta">
        <label>XP <input type="number" min="0" data-xp="${member.id}" value="${member.xp}" /></label>
        <label>Niveau auto <input type="number" min="1" value="${member.level}" readonly /></label>
        ${member.type === "Homme de main" ? `<label>Groupe <input data-group="${member.id}" value="${member.group || ""}" /></label>` : ""}
      </div>
      <div class="equipment-tags">${equipmentTags(member)}</div>
      <button class="button secondary" type="button" data-open-equipment="${member.id}">Acheter un équipement</button>
      <textarea data-notes="${member.id}" placeholder="Notes, blessures, compétences à venir...">${member.notes || ""}</textarea>
    </article>
  `).join("");
  bindDynamicActions();
}

function renderAll() {
  if (document.body.classList.contains("roster-page")) renderBuilder();
  if (document.body.classList.contains("band-page")) renderDetail();
}

function updateGroupMembers(group, patch, exceptId = null) {
  state.members
    .filter((member) => member.type === "Homme de main" && member.group === group && member.id !== exceptId)
    .forEach((member) => Object.assign(member, patch, { level: calcLevel(patch.xp ?? member.xp) }));
}

function updateMember(memberId, patch) {
  const member = state.members.find((item) => item.id === memberId);
  if (!member) return;
  if (patch.xp !== undefined) {
    patch.xp = Number(patch.xp) || 0;
    patch.level = calcLevel(patch.xp);
    if (member.type === "Homme de main" && member.group) {
      const applyToGroup = confirm(`Appliquer XP ${patch.xp} à tout le groupe "${member.group}" ?`);
      if (applyToGroup) updateGroupMembers(member.group, { xp: patch.xp, level: patch.level }, member.id);
    }
  }
  Object.assign(member, patch);
  saveRoster();
  renderAll();
}

function openEquipmentModal(memberId) {
  activeEquipmentMemberId = memberId;
  const member = state.members.find((item) => item.id === memberId);
  if (!member) return;
  el("equipment-target").textContent = `Pour : ${member.name} · Trésor restant ${budgetLeft()} PO`;
  el("detail-equipment-select").innerHTML = selectedWarband().equipment
    .map((item) => `<option value="${item.name}">${item.name} - ${item.cost} PO</option>`)
    .join("");
  el("equipment-modal").hidden = false;
}

function closeEquipmentModal() {
  activeEquipmentMemberId = null;
  if (el("equipment-modal")) el("equipment-modal").hidden = true;
}

function bindDynamicActions() {
  document.querySelectorAll("[data-warband]").forEach((button) => button.onclick = () => changeWarband(button.dataset.warband));
  document.querySelectorAll("[data-unit]").forEach((button) => button.onclick = () => {
    const unit = selectedWarband().units.find((item) => item.id === button.dataset.unit);
    addMember(unit);
  });
  document.querySelectorAll("[data-remove]").forEach((button) => button.onclick = () => removeMember(button.dataset.remove));
  document.querySelectorAll("[data-member-name]").forEach((input) => input.onchange = () => updateMember(input.dataset.memberName, { name: input.value }));
  document.querySelectorAll("[data-status]").forEach((select) => select.onchange = () => updateMember(select.dataset.status, { status: select.value }));
  document.querySelectorAll("[data-xp]").forEach((input) => input.onchange = () => updateMember(input.dataset.xp, { xp: input.value }));
  document.querySelectorAll("[data-group]").forEach((input) => input.onchange = () => updateMember(input.dataset.group, { group: input.value }));
  document.querySelectorAll("[data-notes]").forEach((textarea) => textarea.onchange = () => updateMember(textarea.dataset.notes, { notes: textarea.value }));
  document.querySelectorAll("[data-open-equipment]").forEach((button) => button.onclick = () => openEquipmentModal(button.dataset.openEquipment));
}

async function syncRosterToSupabase(lineId = "sync-line") {
  const syncLine = el(lineId) || el("detail-sync-line");
  const client = window.heroCorpSupabase;
  if (!client) {
    if (syncLine) syncLine.textContent = "Supabase n'est pas encore actif ici. Sauvegarde locale OK.";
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
      group_name: member.group || "",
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
  if (syncLine) syncLine.textContent = "Bande sauvegardée en ligne ✅";
}

async function syncRosterSafely(lineId) {
  const syncLine = el(lineId) || el("sync-line") || el("detail-sync-line");
  try {
    if (syncLine) syncLine.textContent = "Sauvegarde en ligne en cours...";
    await syncRosterToSupabase(lineId);
  } catch (error) {
    if (syncLine) syncLine.textContent = `Sauvegarde en ligne impossible : ${error.message}`;
  }
}

el("save-profile")?.addEventListener("click", () => {
  const nextProfile = { name: el("player-name").value.trim(), email: el("player-email").value.trim() };
  localStorage.setItem(ROSTER_PROFILE_KEY, JSON.stringify(nextProfile));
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
  syncRosterSafely("sync-line");
  window.location.href = "mordheim-ma-bande.html";
});
el("sync-roster")?.addEventListener("click", () => syncRosterSafely("sync-line"));
el("detail-sync")?.addEventListener("click", () => syncRosterSafely("detail-sync-line"));
el("reset-roster")?.addEventListener("click", () => {
  if (!confirm("Supprimer la bande actuelle ?")) return;
  state.members = [];
  state.validated = false;
  delete state.cloudWarbandId;
  saveRoster();
  renderAll();
});
el("equipment-close")?.addEventListener("click", closeEquipmentModal);
el("detail-buy-equipment")?.addEventListener("click", () => {
  const equipmentName = el("detail-equipment-select")?.value;
  if (buyEquipmentFor(activeEquipmentMemberId, equipmentName)) {
    closeEquipmentModal();
    renderDetail();
  }
});
el("equipment-modal")?.addEventListener("click", (event) => {
  if (event.target === el("equipment-modal")) closeEquipmentModal();
});

renderAll();
