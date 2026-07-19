const WARBANDS = {
  lizardmen: {
    name: "Hommes-lézards",
    note: "Défenseurs de Lustrie, rapides, écailleux et disciplinés.",
    maxSize: 20,
    units: [
      { id: "skink-priest", name: "Prêtre Skink", type: "Héros", cost: 60, max: 1, stats: { M: 6, CC: 3, CT: 4, F: 3, E: 3, PV: 1, I: 5, A: 1, Cd: 7 }, xp: 20, skills: ["Chef", "Sorcier", "Peau écailleuse 6+"] },
      { id: "saurus-totem", name: "Guerrier Totem Saurus", type: "Héros", cost: 60, max: 1, stats: { M: 4, CC: 4, CT: 0, F: 4, E: 4, PV: 1, I: 2, A: "1+1", Cd: 8 }, xp: 11, skills: ["Morsure", "Peau écailleuse 5+"] },
      { id: "skink-crest", name: "Grand Crête Skink", type: "Héros", cost: 30, max: 2, stats: { M: 6, CC: 3, CT: 3, F: 3, E: 2, PV: 1, I: 4, A: 1, Cd: 7 }, xp: 8, skills: ["Éclaireur", "Peau écailleuse 6+"] },
      { id: "skink-brave", name: "Brave Skink", type: "Homme de main", cost: 20, max: 99, stats: { M: 6, CC: 2, CT: 3, F: 3, E: 2, PV: 1, I: 4, A: 1, Cd: 6 }, xp: 0, skills: ["Aquatique", "Peau écailleuse 6+"] },
      { id: "saurus-brave", name: "Brave Saurus", type: "Homme de main", cost: 40, max: 4, stats: { M: 4, CC: 3, CT: 0, F: 4, E: 4, PV: 1, I: 1, A: "1+1", Cd: 7 }, xp: 0, skills: ["Morsure", "Peau écailleuse 5+"] },
      { id: "kroxigor", name: "Kroxigor", type: "Homme de main", cost: 200, max: 1, stats: { M: 6, CC: 3, CT: 0, F: 5, E: 4, PV: 3, I: 1, A: 3, Cd: 8 }, xp: 0, skills: ["Peur", "Grand", "Animal", "Peau écailleuse 5+"] }
    ],
    equipment: [
      { name: "Dague", cost: 2 }, { name: "Hache de pierre", cost: 3 }, { name: "Hache", cost: 5 }, { name: "Épée", cost: 10 },
      { name: "Lance", cost: 10 }, { name: "Hallebarde", cost: 10 }, { name: "Bolas", cost: 5 }, { name: "Javelot", cost: 5 },
      { name: "Arc court", cost: 5 }, { name: "Sarbacane", cost: 25 }, { name: "Bouclier", cost: 5 }, { name: "Casque d'os", cost: 10 }, { name: "Armure légère", cost: 50 }
    ]
  },
  bretonnians: {
    name: "Bretonniens",
    note: "Chevaliers errants, écuyers et hommes d'armes en quête de gloire.",
    maxSize: 12,
    units: [
      { id: "questing-knight", name: "Chevalier Quêteux", type: "Héros", cost: 80, max: 1, stats: { M: 4, CC: 4, CT: 3, F: 4, E: 3, PV: 1, I: 4, A: 1, Cd: 8 }, xp: 20, skills: ["Chef", "Vertu chevaleresque"] },
      { id: "young-knight", name: "Jeune Chevalier", type: "Héros", cost: 50, max: 2, stats: { M: 4, CC: 3, CT: 3, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 7 }, xp: 8, skills: ["Serment"] },
      { id: "squire", name: "Écuyer", type: "Héros", cost: 15, max: 3, stats: { M: 4, CC: 2, CT: 2, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 6 }, xp: 0, skills: ["Soutien"] },
      { id: "man-at-arms", name: "Homme d'armes", type: "Homme de main", cost: 25, max: 8, stats: { M: 4, CC: 3, CT: 3, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 7 }, xp: 0, skills: [] },
      { id: "bowman", name: "Archer paysan", type: "Homme de main", cost: 20, max: 99, stats: { M: 4, CC: 3, CT: 3, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 6 }, xp: 0, skills: ["Tir"] }
    ],
    equipment: [
      { name: "Dague", cost: 2 }, { name: "Marteau", cost: 3 }, { name: "Masse", cost: 3 }, { name: "Hache", cost: 5 }, { name: "Épée", cost: 10 },
      { name: "Lance", cost: 10 }, { name: "Hallebarde", cost: 10 }, { name: "Arme à deux mains", cost: 15 },
      { name: "Arc", cost: 10 }, { name: "Arc long", cost: 15 }, { name: "Bouclier", cost: 5 }, { name: "Targe", cost: 5 }, { name: "Casque", cost: 10 },
      { name: "Armure légère", cost: 20 }, { name: "Armure lourde", cost: 50 }, { name: "Cheval", cost: 40 }, { name: "Cheval de guerre", cost: 80 }
    ]
  },
  carnival: {
    name: "Kermesse du Chaos",
    note: "Une procession malade, grotesque et dangereuse au service du Chaos.",
    maxSize: 15,
    units: [
      { id: "carnival-master", name: "Maître de Kermesse", type: "Héros", cost: 70, max: 1, stats: { M: 4, CC: 4, CT: 4, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 8 }, xp: 20, skills: ["Chef", "Sorcier", "Rituels de Nurgle"] },
      { id: "brute", name: "Brute du Chaos", type: "Héros", cost: 60, max: 2, stats: { M: 4, CC: 4, CT: 0, F: 4, E: 4, PV: 1, I: 2, A: 2, Cd: 7 }, xp: 8, skills: ["Homme fort"] },
      { id: "tainted-one", name: "Contaminé", type: "Héros", cost: 25, max: 2, stats: { M: 4, CC: 3, CT: 3, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 7 }, xp: 0, skills: ["Bénédiction de Nurgle"] },
      { id: "carnival-brother", name: "Frère de Kermesse", type: "Homme de main", cost: 25, max: 99, stats: { M: 4, CC: 3, CT: 3, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 7 }, xp: 0, skills: [] },
      { id: "plague-bearer", name: "Porte-peste", type: "Homme de main", cost: 50, max: 2, stats: { M: 4, CC: 4, CT: 3, F: 4, E: 4, PV: 1, I: 4, A: 2, Cd: 10 }, xp: 0, skills: ["Démon", "Nuage de mouches", "Aura démoniaque 5+", "Peur"] },
      { id: "nurglings", name: "Nurglings", type: "Homme de main", cost: 15, max: 99, stats: { M: 4, CC: 3, CT: 0, F: 3, E: 2, PV: 1, I: 3, A: 1, Cd: 10 }, xp: 0, skills: ["Démon", "Nuée", "Aura démoniaque 5+"] }
    ],
    equipment: [
      { name: "Dague rouillée", cost: 2 }, { name: "Masse", cost: 3 }, { name: "Marteau", cost: 3 }, { name: "Hache", cost: 5 }, { name: "Épée", cost: 10 },
      { name: "Morgenstern", cost: 15 }, { name: "Arme à deux mains", cost: 15 }, { name: "Fléau", cost: 10 }, { name: "Lance", cost: 10 }, { name: "Hallebarde", cost: 10 },
      { name: "Arc court", cost: 10 }, { name: "Arc", cost: 15 }, { name: "Pistolet", cost: 15 }, { name: "Armure légère", cost: 20 }, { name: "Armure lourde", cost: 50 }, { name: "Bouclier", cost: 5 }, { name: "Casque", cost: 10 }
    ]
  },
  undead: {
    name: "Morts-vivants",
    note: "Vampire, nécromancien, goules et créatures relevées pour hanter Mordheim.",
    maxSize: 15,
    units: [
      { id: "vampire", name: "Vampire", type: "Héros", cost: 110, max: 1, stats: { M: 6, CC: 4, CT: 4, F: 4, E: 4, PV: 2, I: 5, A: 2, Cd: 8 }, xp: 20, skills: ["Chef", "Peur"] },
      { id: "necromancer", name: "Nécromancien", type: "Héros", cost: 35, max: 1, stats: { M: 4, CC: 3, CT: 3, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 7 }, xp: 8, skills: ["Sorcier"] },
      { id: "dreg", name: "Paria", type: "Héros", cost: 20, max: 3, stats: { M: 4, CC: 2, CT: 2, F: 3, E: 3, PV: 1, I: 3, A: 1, Cd: 7 }, xp: 0, skills: [] },
      { id: "ghoul", name: "Goule", type: "Homme de main", cost: 40, max: 99, stats: { M: 4, CC: 2, CT: 2, F: 3, E: 4, PV: 1, I: 3, A: 2, Cd: 5 }, xp: 0, skills: ["Peur"] },
      { id: "zombie", name: "Zombie", type: "Homme de main", cost: 15, max: 99, stats: { M: 4, CC: 2, CT: 0, F: 3, E: 3, PV: 1, I: 1, A: 1, Cd: 5 }, xp: 0, skills: ["Mort-vivant"] },
      { id: "dire-wolf", name: "Loup funeste", type: "Homme de main", cost: 50, max: 5, stats: { M: 9, CC: 3, CT: 0, F: 4, E: 3, PV: 1, I: 2, A: 1, Cd: 4 }, xp: 0, skills: ["Rapide"] }
    ],
    equipment: [
      { name: "Dague", cost: 2 }, { name: "Masse", cost: 3 }, { name: "Marteau", cost: 3 }, { name: "Hache", cost: 5 }, { name: "Épée", cost: 10 },
      { name: "Arme à deux mains", cost: 15 }, { name: "Lance", cost: 10 }, { name: "Hallebarde", cost: 10 }, { name: "Arc court", cost: 5 }, { name: "Arc", cost: 10 },
      { name: "Armure légère", cost: 20 }, { name: "Armure lourde", cost: 50 }, { name: "Bouclier", cost: 5 }, { name: "Casque", cost: 10 }, { name: "Livre des morts", cost: 200 }
    ]
  }
};

const STORAGE_KEY = "herocorp-mordheim-rosters";
const LEGACY_STORAGE_KEY = "herocorp-mordheim-roster";
const ACTIVE_ROSTER_KEY = "herocorp-active-roster";
const ROSTER_PROFILE_KEY = "herocorp-profile";
const statusOptions = ["Disponible", "À terre", "Sonné", "Hors combat", "Blessé", "Mort"];
const statusIcons = {
  "Disponible": "✅",
  "À terre": "🛡️",
  "Sonné": "💫",
  "Hors combat": "☠️",
  "Blessé": "🩸",
  "Mort": "🪦"
};
const statKeys = ["M", "CC", "CT", "F", "E", "PV", "I", "A", "Cd"];
const el = (id) => document.getElementById(id);
const profile = JSON.parse(localStorage.getItem(ROSTER_PROFILE_KEY) || "{}");
let activeEquipmentMemberId = null;
let activeTraitMemberId = null;
let activeTraitType = "skill";
let activeSellMemberId = null;
let activeSellEquipmentIndex = null;
let activeRemoveMemberId = null;
let pendingRecruits = [];

const SKILL_RULES = {
  "Chef": "Passive : les guerriers alliés proches peuvent utiliser son Commandement pour les tests autorisés. Info numérique : test de Cd avec la valeur du chef.",
  "Sorcier": "Passive : ce personnage peut lancer des sorts ou rituels selon sa liste de magie.",
  "Morsure": "Passive : attaque naturelle supplémentaire indiquée dans son profil. Info numérique : +1 attaque naturelle quand le profil affiche 1+1.",
  "Peau écailleuse": "Passive : protection naturelle des Hommes-lézards, souvent combinée avec l'équipement autorisé.",
  "Peau écailleuse 6+": "Passive : sauvegarde d'armure naturelle de 6+. Jet numérique : réussit sur 6+.",
  "Peau écailleuse 5+": "Passive : sauvegarde d'armure naturelle de 5+. Jet numérique : réussit sur 5+.",
  "Éclaireur": "Passive : profil rapide et mobile, idéal pour objectifs, tir léger et placement.",
  "Aquatique": "Passive : à l'aise dans l'eau et les terrains humides selon les règles de scénario.",
  "Peur": "Passive : les ennemis peuvent devoir tester leur courage avant de charger ou combattre. Info numérique : test de Cd ennemi.",
  "Grand": "Passive : grande créature, plus visible et plus difficile à cacher.",
  "Animal": "Passive : suit les restrictions de créature/animal de sa bande.",
  "Noble": "Passive : statut de chevalier, utile pour le thème et certaines restrictions de bande.",
  "Vertu chevaleresque": "Passive : le chevalier ne panique pas et ne teste pas pour combattre seul.",
  "Serment": "Passive : suit les contraintes et devoirs chevaleresques de la bande.",
  "Soutien": "Passive : profil pensé pour accompagner les héros et renforcer la ligne.",
  "Tir": "Passive : profil orienté armes de tir.",
  "Dévotion impie": "Passive : dévotion au Chaos et aux règles spéciales de la Kermesse.",
  "Rituels de Nurgle": "Passive : sorcier de Nurgle, peut utiliser les rituels impies de la Kermesse.",
  "Résistant": "Passive : profil solide, meilleur pour encaisser les mauvais coups.",
  "Homme fort": "Passive : commence avec la compétence Homme fort, très utile avec les armes lourdes.",
  "Mutation": "Passive : peut recevoir ou représenter des mutations selon la campagne.",
  "Bénédiction de Nurgle": "Passive : doit commencer avec une ou plusieurs bénédictions de Nurgle achetées au recrutement.",
  "Démon": "Passive : créature démoniaque, suit les règles spéciales de sa bande.",
  "Nuage de mouches": "Passive : les ennemis au corps à corps subissent -1 pour toucher.",
  "Aura démoniaque 5+": "Passive : sauvegarde démoniaque de 5+, annulée par les armes magiques et sorts selon les règles.",
  "Nuée": "Passive : peut former des groupes très nombreux de Nurglings.",
  "Mort-vivant": "Passive : immunités et restrictions des morts-vivants selon les règles de bande.",
  "Rapide": "Passive : très bon mouvement pour menacer, contourner et charger."
};

const EQUIPMENT_RULES = {
  "Dague": { icon: "🗡️", category: "Corps à corps", range: "CàC", strength: "Utilisateur", save: "+1 sauvegarde ennemie", rules: ["Arme de base", "Dague gratuite au recrutement"], effect: "La première dague est gratuite. Une dague achetée sert d'arme supplémentaire, mais elle aide l'armure adverse : +1 à la sauvegarde ennemie, ou 6+ si la cible n'en a pas." },
  "Dague rouillée": { icon: "🗡️", category: "Corps à corps", range: "CàC", strength: "Utilisateur", save: "+1 sauvegarde ennemie", rules: ["Arme de base", "Dague gratuite au recrutement"], effect: "Même logique qu'une dague, avec un thème plus sale pour la Kermesse. La première est gratuite, les suivantes comptent comme équipement acheté." },
  "Masse": { icon: "🔨", category: "Corps à corps", range: "CàC", strength: "Utilisateur", save: "-", rules: ["Contondant", "Sonné plus facilement"], effect: "Arme économique. Sur les jets de blessures graves de combat, elle favorise les résultats qui sonnent l'adversaire." },
  "Marteau": { icon: "🔨", category: "Corps à corps", range: "CàC", strength: "Utilisateur", save: "-", rules: ["Contondant", "Sonné plus facilement"], effect: "Fonctionne comme une masse : arme simple, bon marché, utile pour assommer." },
  "Gourdin": { icon: "🪵", category: "Corps à corps", range: "CàC", strength: "Utilisateur", save: "-", rules: ["Contondant", "Sonné plus facilement"], effect: "Fonctionne comme une masse/club : pas chère, utile pour assommer plutôt que percer l'armure." },
  "Hache de pierre": { icon: "🪓", category: "Corps à corps", range: "CàC", strength: "Utilisateur", save: "-1 sauvegarde ennemie", rules: ["Tranchant", "Arme primitive"], effect: "Version hommes-lézards de la hache. Elle est bon marché et applique l'idée de coupe : l'armure adverse est moins efficace." },
  "Hache": { icon: "🪓", category: "Corps à corps", range: "CàC", strength: "Utilisateur", save: "-1 sauvegarde ennemie", rules: ["Tranchant"], effect: "Bonne arme simple contre les cibles protégées : l'adversaire subit un malus supplémentaire de -1 à sa sauvegarde d'armure." },
  "Épée": { icon: "⚔️", category: "Corps à corps", range: "CàC", strength: "Utilisateur", save: "-", rules: ["Parade"], effect: "Arme fiable et défensive. La parade permet de tenter d'annuler une touche adverse selon les règles de corps à corps." },
  "Lance": { icon: "🔱", category: "Corps à corps", range: "CàC", strength: "Utilisateur", save: "-", rules: ["Frappe en premier contre une charge"], effect: "Utile pour tenir une ligne : lorsqu'un ennemi charge, la lance peut permettre de frapper en premier au premier tour du combat." },
  "Hallebarde": { icon: "⚔️", category: "Corps à corps", range: "CàC", strength: "Utilisateur +1", save: "selon Force finale", rules: ["Arme à deux mains"], effect: "Ajoute +1 en Force au corps à corps. Elle occupe les deux mains, donc pas de bouclier ni d'arme additionnelle en même temps." },
  "Arme à deux mains": { icon: "🪓", category: "Corps à corps", range: "CàC", strength: "Utilisateur +2", save: "selon Force finale", rules: ["Arme à deux mains", "Frappe en dernier"], effect: "Très puissante mais lente : +2 en Force, utilisée à deux mains, et frappe généralement en dernier." },
  "Fléau": { icon: "⛓️", category: "Corps à corps", range: "CàC", strength: "Utilisateur +2 au premier tour", save: "selon Force finale", rules: ["Arme à deux mains"], effect: "Très violent au premier tour de combat, puis redevient moins impressionnant après l'élan initial." },
  "Morgenstern": { icon: "⛓️", category: "Corps à corps", range: "CàC", strength: "Utilisateur +1 au premier tour", save: "selon Force finale", rules: ["Impact initial"], effect: "Donne un bonus de Force au premier tour de combat, bon pour une charge brutale." },
  "Bolas": { icon: "🪢", category: "Tir", range: "16ps", strength: "4", save: "-", rules: ["Une fois par bataille", "Dangereux", "Entrave"], effect: "Arme de Skink faite pour immobiliser. Sur un 1 pour toucher, le lanceur subit une touche de Force 3. Une cible touchée est entravée, ne bouge plus et subit -2 CC jusqu'à se libérer." },
  "Javelot": { icon: "🎯", category: "Tir", range: "8ps", strength: "Utilisateur", save: "selon Force", rules: ["Arme de lancer"], effect: "Arme de jet courte. Le lanceur ne subit pas le malus habituel pour tirer après s'être déplacé." },
  "Arc court": { icon: "🏹", category: "Tir", range: "16ps", strength: "3", save: "-", rules: ["Commun"], effect: "Arc léger et bon marché. Portée courte, mais très pratique sur des profils mobiles ou peu coûteux." },
  "Arc": { icon: "🏹", category: "Tir", range: "24ps", strength: "3", save: "-", rules: ["Commun"], effect: "Arme de tir standard : portée correcte, Force 3, fiable pour appuyer la bande." },
  "Arc long": { icon: "🏹", category: "Tir", range: "30ps", strength: "3", save: "-", rules: ["Commun"], effect: "Même Force qu'un arc, mais meilleure portée. Très bon pour garder une menace longue distance." },
  "Pistolet": { icon: "🔫", category: "Tir", range: "6ps", strength: "4", save: "-2 sauvegarde ennemie", rules: ["Poudre noire", "Recharge"], effect: "Arme courte et percutante. La Kermesse peut y accéder via sa liste générale." },
  "Fronde": { icon: "🎯", category: "Tir", range: "18ps", strength: "3", save: "-", rules: ["Tir double à courte portée"], effect: "Très économique. Selon les règles de fronde, elle peut permettre deux tirs à courte portée avec les pénalités associées." },
  "Sarbacane": { icon: "🪈", category: "Tir", range: "8ps", strength: "3", save: "-", rules: ["Tir multiple", "Poison selon bande"], effect: "Arme skink courte et discrète. Elle devient surtout intéressante avec les poisons et les règles spéciales de Lustrie." },
  "Bouclier": { icon: "🛡️", category: "Armure", range: "-", strength: "-", save: "+1 sauvegarde", rules: ["Protection", "Main occupée"], effect: "Ajoute +1 à la sauvegarde d'armure. Une arme à deux mains empêche de l'utiliser au corps à corps, mais il peut encore aider contre les tirs selon les cas." },
  "Targe": { icon: "🛡️", category: "Armure", range: "-", strength: "-", save: "Parade", rules: ["Parade"], effect: "Petite protection de main. Sert surtout à parer plutôt qu'à améliorer fortement l'armure." },
  "Casque": { icon: "⛑️", category: "Armure", range: "-", strength: "-", save: "4+ contre sonné", rules: ["Protection de tête"], effect: "Quand le porteur devrait être sonné, le casque peut transformer le résultat en à terre sur 4+." },
  "Casque d'os": { icon: "⛑️", category: "Armure", range: "-", strength: "-", save: "4+ contre sonné", rules: ["Protection de tête", "Hommes-lézards"], effect: "Heaume tribal des Hommes-lézards. Il suit la logique du casque : protection contre les résultats sonné sur 4+." },
  "Armure légère": { icon: "🥋", category: "Armure", range: "-", strength: "-", save: "6+", rules: ["Armure"], effect: "Donne une sauvegarde d'armure de 6+. Avec un bouclier, la sauvegarde totale s'améliore de +1." },
  "Armure lourde": { icon: "🛡️", category: "Armure", range: "-", strength: "-", save: "5+", rules: ["Armure", "Peut ralentir avec bouclier"], effect: "Donne une sauvegarde d'armure de 5+. Avec un bouclier, la sauvegarde s'améliore, mais certaines combinaisons peuvent réduire le mouvement." },
  "Armure en gromril": { icon: "🛡️", category: "Armure", range: "-", strength: "-", save: "4+", rules: ["Rare", "Ne ralentit pas"], effect: "Armure de grande qualité : sauvegarde 4+, très rare, et ne ralentit pas le porteur comme une armure lourde classique." },
  "Armure en ithilmar": { icon: "🛡️", category: "Armure", range: "-", strength: "-", save: "5+", rules: ["Rare", "Ne ralentit pas"], effect: "Armure légère de qualité elfique : sauvegarde 5+, rare, et ne ralentit pas le porteur." },
  "Cheval": { icon: "🐎", category: "Monture", range: "-", strength: "-", save: "-", rules: ["Monture"], effect: "Monture pour certains profils bretonniens selon restrictions de bande." },
  "Cheval de guerre": { icon: "🐎", category: "Monture", range: "-", strength: "-", save: "-", rules: ["Monture de chevalier"], effect: "Monture de guerre bretonnienne. Les chevaliers errants suivent les restrictions liées au chevalier quêteux." },
  "Livre des morts": { icon: "📖", category: "Spécial", range: "-", strength: "-", save: "-", rules: ["Rare 12", "Vampire/Nécromancien"], effect: "Objet rare des Morts-vivants : permet d'améliorer l'accès à la nécromancie selon les règles de campagne." }
};

const SKILL_CATALOG = {
  lizardmen: {
    "Combat": [
      { name: "Frappe puissante", effect: "+1 Force au corps à corps pour une attaque clé selon la progression choisie." },
      { name: "Expert à l'épée", effect: "Meilleure maîtrise des armes de contact. À noter selon le jet d'avancement." },
      { name: "Dur à cuire", effect: "Résiste mieux aux blessures et reste dangereux même après de mauvais jets." }
    ],
    "Vitesse": [
      { name: "Sprint", effect: "Permet de couvrir plus vite les objectifs et de mieux exploiter le mouvement élevé des Skinks." },
      { name: "Réflexes éclairs", effect: "Améliore la survie dans les charges et les combats serrés." }
    ],
    "Spécial Hommes-lézards": [
      { name: "Chasseur des jungles", effect: "Bonus narratif et tactique pour terrain dense, embuscade et scénarios de Lustrie." },
      { name: "Sang-froid", effect: "Aide à garder la ligne malgré la pression. Note le bonus exact selon ta campagne." }
    ]
  },
  bretonnians: {
    "Combat": [
      { name: "Charge dévastatrice", effect: "Compétence de chevalier : meilleure charge, idéale pour lancer un héros dans le duel." },
      { name: "Maître d'armes", effect: "Améliore la fiabilité au corps à corps avec les armes nobles." }
    ],
    "Tir": [
      { name: "Tireur d'élite", effect: "Compétence utile aux écuyers et archers pour fiabiliser les tirs importants." },
      { name: "Oeil de faucon", effect: "Aide au tir longue portée. Note la portée ou le bonus exact de ta table." }
    ],
    "Chevalerie": [
      { name: "Vertu de bravoure", effect: "Le héros inspire les paysans et tient mieux face aux tests de Commandement." },
      { name: "Honneur du Graal", effect: "Badge de campagne pour représenter un serment, une quête ou une faveur." }
    ]
  },
  carnival: {
    "Combat": [
      { name: "Homme fort", effect: "Permet de mieux manier les armes lourdes et de frapper avec violence." },
      { name: "Frénésie impie", effect: "Le héros devient plus agressif, parfait pour un profil de Kermesse brutal." }
    ],
    "Spécial Nurgle": [
      { name: "Résistant", effect: "Meilleure résistance aux dégâts et à la pression de campagne." },
      { name: "Bénédiction purulente", effect: "Mutation ou bénédiction à détailler selon le jet obtenu." },
      { name: "Nuage malsain", effect: "Aura gênante autour du porteur. Note le malus exact choisi dans ta campagne." }
    ],
    "Ruse": [
      { name: "Discrétion grotesque", effect: "Permet de jouer les scénarios et objectifs avec un contaminé ou frère de kermesse." }
    ]
  },
  undead: {
    "Combat": [
      { name: "Soif de sang", effect: "Compétence de vampire pour accentuer l'agression et la chasse aux héros adverses." },
      { name: "Terreur nocturne", effect: "Renforce le côté intimidant du héros. Note les tests concernés selon ta campagne." }
    ],
    "Magie": [
      { name: "Nécromancie renforcée", effect: "Le lanceur canalise mieux les sorts de morts-vivants." },
      { name: "Main du tombeau", effect: "Badge de sort/compétence pour représenter une emprise magique ou un contrôle." }
    ],
    "Spécial Morts-vivants": [
      { name: "Serviteur fidèle", effect: "Un paria ou serviteur devient plus fiable au service du vampire." },
      { name: "Instinct de prédateur", effect: "Idéal pour goules, vampire ou loups funestes promus/narratifs." }
    ]
  }
};

let rosterCollection = loadRosterCollection();
let state = selectInitialRoster();
let readOnlyMode = new URLSearchParams(window.location.search).has("public");
let rosterAuthUser = null;

async function getRosterAuthUser() {
  const client = window.heroCorpSupabase;
  if (!client) return null;
  const { data: userData } = await client.auth.getUser();
  if (userData?.user) return userData.user;
  const { data: sessionData } = await client.auth.getSession();
  return sessionData?.session?.user || null;
}

function requireRosterLogin(message = "Connecte-toi pour gerer tes bandes.") {
  window.heroCorpAuth?.open(message);
}

function createDefaultRoster() {
  return normalizeRoster({
    id: `band-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name: "Nouvelle bande",
    budget: 500,
    warbandId: "lizardmen",
    raceConfirmed: false,
    members: [],
    wins: 0,
    routs: 0,
    battleLog: [],
    inventory: [],
    sunkCost: 0,
    validated: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
}

function readJson(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}

function loadRosterCollection() {
  const collection = readJson(STORAGE_KEY);
  if (Array.isArray(collection)) return collection.map(normalizeRoster);
  return [];
}

function selectInitialRoster() {
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("band");
  const wantsNew = params.has("new");
  if (wantsNew) {
    const roster = createDefaultRoster();
    return roster;
  }
  const activeId = requestedId || localStorage.getItem(ACTIVE_ROSTER_KEY);
  const active = rosterCollection.find((roster) => roster.id === activeId);
  if (active) {
    localStorage.setItem(ACTIVE_ROSTER_KEY, active.id);
    return active;
  }
  if (rosterCollection.length) {
    localStorage.setItem(ACTIVE_ROSTER_KEY, rosterCollection[0].id);
    return rosterCollection[0];
  }
  const roster = createDefaultRoster();
  return roster;
}

function normalizeRoster(roster) {
  roster.raceConfirmed = Boolean(roster.raceConfirmed || roster.members?.length || roster.validated);
  roster.wins = Number(roster.wins || 0);
  roster.routs = Number(roster.routs || 0);
  const extracted = extractCampaignData(roster.battleLog);
  roster.battleLog = extracted.battleLog;
  roster.inventory = normalizeEquipment(roster.inventory || extracted.inventory || [], roster.warbandId).filter((item) => !item.free);
  roster.sunkCost = Number(roster.sunkCost ?? extracted.sunkCost ?? 0);
  roster.members = (roster.members || []).map((member) => ({
    ...member,
    group: member.group || (member.type === "Homme de main" ? "Groupe 1" : ""),
    equipment: normalizeEquipment(member.equipment || [], roster.warbandId),
    spells: member.spells || [],
    customSkills: member.customSkills || member.custom_skills || [],
    skills: member.skills || [],
    notes: member.notes || "",
    status: member.status || "Disponible",
    baseStats: member.baseStats || findUnit(member.unitId)?.stats || member.stats,
    level: calcLevel(member.xp || 0)
  }));
  return roster;
}

function extractCampaignData(battleLog) {
  const list = Array.isArray(battleLog) ? battleLog : [];
  const meta = list.find((entry) => entry?.type === "campaign-meta") || {};
  return {
    inventory: Array.isArray(meta.inventory) ? meta.inventory : [],
    sunkCost: Number(meta.sunkCost || 0),
    battleLog: list.filter((entry) => entry?.type !== "campaign-meta")
  };
}

function serializedBattleLog() {
  const meta = {
    type: "campaign-meta",
    inventory: state.inventory || [],
    sunkCost: Number(state.sunkCost || 0),
    updatedAt: new Date().toISOString()
  };
  return [meta, ...(state.battleLog || [])];
}

function autoSyncRoster(lineId = "detail-sync-line") {
  if (readOnlyMode || !state.cloudWarbandId || !window.heroCorpSupabase) return;
  syncRosterSafely(lineId);
}

function ensureFreeDagger(equipment, warbandId) {
  const hasDagger = equipment.some((item) => item.name?.includes("Dague"));
  return hasDagger ? equipment : [freeDaggerForWarband(warbandId), ...equipment];
}

function normalizeEquipment(equipment, warbandId) {
  const seen = new Map();
  const clean = [];
  ensureFreeDagger(equipment || [], warbandId).forEach((item) => {
    const name = item.name || "Équipement";
    const cost = Number(item.free ? 0 : item.cost || 0);
    const key = `${name}|${cost}|${item.free ? "free" : "paid"}`;
    if (item.free && seen.has(key)) return;
    if (!item.free && seen.has(key)) return;
    seen.set(key, true);
    clean.push({ ...item, cost });
  });
  const firstDaggerIndex = clean.findIndex((item) => item.name?.includes("Dague"));
  return clean.map((item, index) => item.name?.includes("Dague") && index === firstDaggerIndex
    ? { ...item, cost: 0, free: true }
    : item);
}

function saveRoster() {
  state.members.forEach((member) => {
    member.level = calcLevel(member.xp || 0);
    member.equipment = normalizeEquipment(member.equipment || [], state.warbandId);
  });
  state.members = sortedMembers();
  state.name = state.name === "Nouvelle bande" || !state.name ? selectedWarband().name : state.name;
  state.updatedAt = new Date().toISOString();
  const index = rosterCollection.findIndex((roster) => roster.id === state.id);
  if (index >= 0) rosterCollection[index] = state;
  else rosterCollection.push(state);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rosterCollection));
  localStorage.setItem(ACTIVE_ROSTER_KEY, state.id);
  localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(state));
}

function selectedWarband() {
  return WARBANDS[state.warbandId] || WARBANDS.lizardmen;
}

function equipmentForMember(member) {
  const all = selectedWarband().equipment;
  const byName = (names) => all.filter((item) => names.includes(item.name));
  if (!member) return all;
  if (state.warbandId === "lizardmen") {
    if (member.unitId === "kroxigor") return byName(["Hallebarde"]);
    if (member.unitId?.includes("saurus")) return byName(["Dague", "Hache de pierre", "Hache", "Épée", "Lance", "Hallebarde", "Bouclier", "Casque d'os", "Armure légère"]);
    return byName(["Dague", "Hache de pierre", "Hache", "Épée", "Lance", "Bolas", "Javelot", "Arc court", "Sarbacane", "Bouclier", "Casque d'os"]);
  }
  if (state.warbandId === "bretonnians") {
    if (member.unitId === "questing-knight" || member.unitId === "young-knight") return byName(["Dague", "Marteau", "Masse", "Hache", "Épée", "Lance", "Arme à deux mains", "Bouclier", "Casque", "Armure légère", "Armure lourde", "Cheval de guerre"]);
    if (member.unitId === "squire") return byName(["Dague", "Marteau", "Masse", "Hache", "Épée", "Lance", "Arc", "Arc long", "Bouclier", "Targe", "Casque", "Armure légère", "Cheval"]);
    if (member.unitId === "man-at-arms") return byName(["Dague", "Marteau", "Masse", "Hache", "Épée", "Lance", "Hallebarde", "Arme à deux mains", "Bouclier", "Casque", "Armure légère"]);
    if (member.unitId === "bowman") return byName(["Dague", "Hache", "Épée", "Arc", "Arc long", "Casque", "Armure légère"]);
  }
  if (state.warbandId === "carnival") {
    if (["plague-bearer", "nurglings"].includes(member.unitId)) return [];
    if (member.unitId === "brute") return byName(["Dague rouillée", "Arme à deux mains", "Fléau"]);
  }
  if (state.warbandId === "undead") {
    if (["ghoul", "zombie", "dire-wolf"].includes(member.unitId)) return [];
    if (member.unitId === "vampire" || member.unitId === "necromancer") return all;
    if (member.unitId === "dreg") return byName(["Dague", "Masse", "Marteau", "Hache", "Épée", "Arme à deux mains", "Lance", "Hallebarde", "Arc court", "Arc", "Armure légère", "Armure lourde", "Bouclier", "Casque"]);
  }
  return all;
}

function freeDaggerForWarband(warbandId = state.warbandId) {
  const warband = WARBANDS[warbandId] || WARBANDS.lizardmen;
  const dagger = warband.equipment.find((item) => item.name === "Dague")
    || warband.equipment.find((item) => item.name.includes("Dague"))
    || { name: "Dague", cost: 0 };
  return { ...dagger, cost: 0, free: true };
}

function findUnit(unitId) {
  return Object.values(WARBANDS).flatMap((warband) => warband.units).find((unit) => unit.id === unitId);
}

function spentTotal() {
  const members = state.members.reduce((total, member) => total + member.cost + member.equipment.reduce((sum, item) => sum + item.cost, 0), 0);
  const inventory = (state.inventory || []).reduce((sum, item) => sum + Number(item.cost || 0), 0);
  return Number(state.sunkCost || 0) + members + inventory;
}

function memberEquipmentCost(member) {
  return member.equipment.reduce((sum, item) => sum + item.cost, 0);
}

function memberTotalCost(member) {
  return member.cost + memberEquipmentCost(member);
}

function warbandRating() {
  return state.members.reduce((total, member) => {
    const large = member.skills?.includes("Grand") || member.name.toLowerCase().includes("kroxigor");
    return total + (large ? 20 : 5) + Number(member.xp || 0);
  }, 0);
}

function rosterSpentTotal(roster) {
  const extracted = extractCampaignData(roster.battleLog);
  const inventory = (roster.inventory || extracted.inventory || []).reduce((sum, item) => sum + Number(item.cost || 0), 0);
  const sunk = Number(roster.sunkCost ?? extracted.sunkCost ?? 0);
  const members = (roster.members || []).reduce((total, member) => total + member.cost + (member.equipment || []).reduce((sum, item) => sum + item.cost, 0), 0);
  return sunk + inventory + members;
}

function rosterRating(roster) {
  return (roster.members || []).reduce((total, member) => {
    const large = member.skills?.includes("Grand") || member.name.toLowerCase().includes("kroxigor");
    return total + (large ? 20 : 5) + Number(member.xp || 0);
  }, 0);
}

function groupOptions(selected = "") {
  return Array.from({ length: 8 }, (_, index) => {
    const value = `Groupe ${index + 1}`;
    return `<option value="${value}" ${selected === value ? "selected" : ""}>${value}</option>`;
  }).join("");
}

function equipmentRule(item) {
  return EQUIPMENT_RULES[item.name] || { icon: "🎒", category: "Équipement", range: "-", strength: "-", save: "-", rules: ["Liste de bande"], effect: "Équipement de bande. Vérifie les restrictions exactes de la liste de bande." };
}

function equipmentDetail(item) {
  const rule = equipmentRule(item);
  const cost = item.free ? "0 CO, dague gratuite" : `${item.cost} CO`;
  const rules = rule.rules?.length ? rule.rules.join(", ") : "-";
  return `${rule.category} | Prix: ${cost} | Portée: ${rule.range || "-"} | Force: ${rule.strength || "-"} | Sauvegarde: ${rule.save || "-"} | Règles: ${rules} | ${rule.effect}`;
}

function equipmentOptionLabel(item) {
  const rule = equipmentRule(item);
  const stats = [
    rule.range && rule.range !== "-" ? `Portée ${rule.range}` : "",
    rule.strength && rule.strength !== "-" ? `F ${rule.strength}` : "",
    rule.save && rule.save !== "-" ? `Svg ${rule.save}` : ""
  ].filter(Boolean).join(" · ");
  return `${rule.icon} ${item.name} - ${item.cost} CO · ${rule.category}${stats ? ` · ${stats}` : ""}`;
}

function skillRule(skill) {
  return SKILL_RULES[skill] || "Compétence ou règle spéciale de base du profil.";
}

function skillCatalogOptions() {
  const catalog = SKILL_CATALOG[state.warbandId] || {};
  const options = [`<option value="">Personnalisée / écrire moi-même</option>`];
  Object.entries(catalog).forEach(([group, skills]) => {
    options.push(`<optgroup label="${group}">`);
    skills.forEach((skill) => {
      options.push(`<option value="${skill.name}" data-effect="${skill.effect}">${skill.name}</option>`);
    });
    options.push("</optgroup>");
  });
  return options.join("");
}

function findCatalogSkill(name) {
  const catalog = SKILL_CATALOG[state.warbandId] || {};
  return Object.values(catalog).flat().find((skill) => skill.name === name);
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

function rosterSizeAfterPending(extra = 0) {
  return state.members.length + pendingRecruits.length + extra;
}

function canSpend(cost) {
  return budgetLeft() >= cost;
}

function pendingTotal() {
  return pendingRecruits.reduce((total, recruit) => total + memberTotalCost(recruit), 0);
}

function availableAfterPending(extra = 0) {
  return budgetLeft() - pendingTotal() - extra;
}

function roleClass(member) {
  if (member.skills?.includes("Chef")) return "role-leader";
  if (member.type === "Héros") return "role-hero";
  const match = String(member.group || "").match(/(\d+)/);
  const groupClass = match ? ` group-${((Number(match[1]) - 1) % 6) + 1}` : "";
  return `role-henchman${groupClass}`;
}

function roleLabel(member) {
  if (member.skills?.includes("Chef")) return "👑 Chef";
  if (member.type === "Héros") return "⭐ Héros";
  return "👥 Homme de main";
}

function roleChip(member) {
  const group = member.type === "Homme de main" && member.group ? ` · ${member.group}` : "";
  return `<span class="role-chip">${roleLabel(member)}${group}</span>`;
}

function memberSortRank(member) {
  if (member.skills?.includes("Chef")) return 0;
  if (member.type === "Héros") return 1;
  return 2;
}

function sortedMembers(members = state.members) {
  return [...members].sort((a, b) => {
    const rankDiff = memberSortRank(a) - memberSortRank(b);
    if (rankDiff) return rankDiff;
    if (memberSortRank(a) <= 1) return Number(b.xp || 0) - Number(a.xp || 0);
    return String(a.group || "").localeCompare(String(b.group || ""), "fr") || String(a.name).localeCompare(String(b.name), "fr");
  });
}

function quickEquipmentIcons(member) {
  if (!member.equipment.length) return `<span title="Aucun équipement">-</span>`;
  return member.equipment.map((item) => {
    const rule = equipmentRule(item);
    return `<span class="quick-equip-icon" title="${equipmentDetail(item)}">${rule.icon}</span>`;
  }).join("");
}

async function loadPublicRosterIfNeeded() {
  const params = new URLSearchParams(window.location.search);
  const publicId = params.get("public");
  if (!publicId) return;
  const client = window.heroCorpSupabase;
  if (!client) return;
  const { data: band, error } = await client.from("warbands").select("*").eq("id", publicId).single();
  if (error || !band) return;
  const { data: members } = await client.from("warband_members").select("*").eq("warband_id", publicId);
  state = normalizeRoster({
    id: `public-${band.id}`,
    cloudWarbandId: band.id,
    name: band.name,
    warbandId: band.faction,
    budget: band.budget,
    wins: band.wins,
    routs: band.routs,
    battleLog: band.battle_log,
    inventory: extractCampaignData(band.battle_log).inventory,
    sunkCost: extractCampaignData(band.battle_log).sunkCost,
    validated: band.validated,
    members: (members || []).map((member) => ({
      id: member.id,
      unitId: member.unit_id,
      name: member.name,
      type: member.type,
      group: member.group_name || "",
      cost: member.cost,
      stats: member.stats,
      baseStats: findUnit(member.unit_id)?.stats || member.stats,
      xp: member.xp,
      level: member.level,
      skills: member.skills || [],
      equipment: member.equipment || [],
      spells: member.spells || [],
      customSkills: member.custom_skills || member.customSkills || [],
      status: member.combat_status,
      notes: member.notes || ""
    }))
  });
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "site-toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.remove(), 3200);
}

function startRecruit(unit) {
  if (!state.raceConfirmed) {
    showToast("🛡️ Valide d'abord la race de ta bande.");
    return;
  }
  const pendingSameUnit = pendingRecruits.filter((member) => member.unitId === unit.id).length;
  if (countUnit(unit.id) + pendingSameUnit >= unit.max || availableAfterPending(unit.cost) < 0) return;
  const groupNumber = Math.min(8, state.members.filter((member) => member.type === "Homme de main").length + 1);
  const recruit = {
    id: `${unit.id}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    unitId: unit.id,
    name: unit.name,
    type: unit.type,
    group: unit.type === "Homme de main" ? `Groupe ${groupNumber}` : "",
    cost: unit.cost,
    stats: { ...unit.stats },
    baseStats: { ...unit.stats },
    xp: unit.xp,
    level: calcLevel(unit.xp),
    skills: [...unit.skills],
    spells: [],
    customSkills: [],
    equipment: [freeDaggerForWarband()],
    status: "Disponible",
    notes: ""
  };
  pendingRecruits.push(recruit);
  showToast(`➕ ${unit.name} ajouté aux recrues : ${unit.cost} CO, avec une dague gratuite.`);
  renderBuilder();
}

function confirmRecruits() {
  if (!pendingRecruits.length) return;
  const total = pendingTotal();
  if (state.members.length + pendingRecruits.length > (selectedWarband().maxSize || 20)) {
    showToast(`❌ Taille maximale dépassée : ${selectedWarband().name} est limitée à ${selectedWarband().maxSize || 20} figurines.`);
    return false;
  }
  if (budgetLeft() - total < 0) {
    showToast(`❌ Pas assez de CO : il manque ${Math.abs(budgetLeft() - total)} CO.`);
    return false;
  }
  state.members.push(...pendingRecruits);
  showToast(`✅ ${pendingRecruits.length} recrue(s) ajoutée(s) à la bande pour ${total} CO.`);
  pendingRecruits = [];
  saveRoster();
  autoSyncRoster("sync-line");
  renderBuilder();
  return true;
}

function removeMember(memberId) {
  openMemberActionModal(memberId);
}

function memberPaidEquipment(member) {
  return (member.equipment || []).filter((item) => !item.free && Number(item.cost || 0) > 0);
}

function storeEquipmentItems(items, from = "Inventaire") {
  state.inventory = state.inventory || [];
  items.forEach((item) => {
    state.inventory.push({
      ...item,
      storedFrom: from,
      storedAt: new Date().toISOString()
    });
  });
}

function openMemberActionModal(memberId) {
  const member = state.members.find((item) => item.id === memberId);
  if (!member) return;
  activeRemoveMemberId = memberId;
  const equipmentValue = memberPaidEquipment(member).reduce((sum, item) => sum + Number(item.cost || 0), 0);
  if (el("member-action-title")) el("member-action-title").textContent = `✖ ${member.name}`;
  if (el("member-action-target")) {
    el("member-action-target").textContent = `${roleLabel(member)} · recrutement ${member.cost} CO · équipement payé ${equipmentValue} CO`;
  }
  if (el("member-action-modal")) el("member-action-modal").hidden = false;
}

function closeMemberActionModal() {
  if (el("member-action-modal")) el("member-action-modal").hidden = true;
  activeRemoveMemberId = null;
}

function applyMemberAction(mode) {
  const member = state.members.find((item) => item.id === activeRemoveMemberId);
  if (!member) return;
  const paidEquipment = memberPaidEquipment(member);
  const equipmentValue = paidEquipment.reduce((sum, item) => sum + Number(item.cost || 0), 0);
  const total = member.cost + equipmentValue;
  const labels = {
    restart: "Recommencer ce personnage ? Il sera supprimé et ses CO de recrutement + équipement seront récupérées par annulation.",
    dismiss: "Renvoyer ce personnage ? Son équipement payé sera stocké dans l'inventaire, mais son coût de recrutement ne sera pas remboursé.",
    dead: "Mort définitive ? Le personnage et tout son équipement seront supprimés sans remboursement."
  };
  if (!confirm(labels[mode])) return;

  if (mode === "dismiss") {
    storeEquipmentItems(paidEquipment, member.name);
    state.sunkCost = Number(state.sunkCost || 0) + Number(member.cost || 0);
    showToast(`📦 ${member.name} renvoyé : équipement stocké, recrutement non remboursé.`);
  } else if (mode === "dead") {
    state.sunkCost = Number(state.sunkCost || 0) + total;
    showToast(`🪦 ${member.name} mort définitivement : aucune CO remboursée.`);
  } else {
    showToast(`↩️ ${member.name} recommencé : ${total} CO récupérées par annulation.`);
  }
  state.members = state.members.filter((item) => item.id !== member.id);
  saveRoster();
  closeMemberActionModal();
  renderAll();
  autoSyncRoster();
}

function buyEquipmentFor(memberId, equipmentName) {
  const pendingMember = pendingRecruits.find((item) => item.id === memberId);
  const member = pendingMember || state.members.find((item) => item.id === memberId);
  const equipment = equipmentForMember(member).find((item) => item.name === equipmentName);
  if (!member || !equipment) return false;
  if (availableAfterPending(equipment.cost) < 0) return false;
  member.equipment.push({ ...equipment });
  showToast(`🛒 ${equipment.name} acheté : ${equipment.cost} CO ajoutées à ${member.name}.`);
  if (pendingMember) {
    renderBuilder();
    return true;
  }
  saveRoster();
  autoSyncRoster();
  return true;
}

function buyEquipment() {
  const memberId = el("member-select")?.value;
  const equipmentName = el("equipment-select")?.value;
  if (buyEquipmentFor(memberId, equipmentName)) renderBuilder();
}

function openEquipmentActionModal(memberId, equipmentIndex) {
  const member = state.members.find((item) => item.id === memberId);
  if (!member || !Array.isArray(member.equipment)) return false;
  const index = Number(equipmentIndex);
  const item = member.equipment[index];
  if (!item) return false;
  if (item.free || Number(item.cost || 0) <= 0) {
    showToast("La dague gratuite ne peut pas être remboursée.");
    return false;
  }
  activeSellMemberId = memberId;
  activeSellEquipmentIndex = index;
  const sellValue = Math.floor(Number(item.cost || 0) / 2);
  if (el("equipment-action-title")) el("equipment-action-title").textContent = `🎒 ${item.name}`;
  if (el("equipment-action-target")) el("equipment-action-target").textContent = `${member.name} · valeur ${item.cost} CO · vente officielle ${sellValue} CO`;
  if (el("equipment-action-remove")) el("equipment-action-remove").textContent = `Retirer et rembourser ${item.cost} CO`;
  if (el("equipment-action-store")) el("equipment-action-store").textContent = `Stocker dans l'inventaire`;
  if (el("equipment-action-sell")) el("equipment-action-sell").textContent = `Vendre ${sellValue} CO`;
  if (el("equipment-action-modal")) el("equipment-action-modal").hidden = false;
  return true;
}

function closeEquipmentActionModal() {
  if (el("equipment-action-modal")) el("equipment-action-modal").hidden = true;
  activeSellMemberId = null;
  activeSellEquipmentIndex = null;
}

function applyEquipmentAction(mode) {
  const member = state.members.find((item) => item.id === activeSellMemberId);
  if (!member || !Array.isArray(member.equipment)) return false;
  const item = member.equipment[Number(activeSellEquipmentIndex)];
  if (!item) return false;
  const cost = Number(item.cost || 0);
  if (item.free || cost <= 0) {
    showToast("La dague gratuite ne peut pas être remboursée.");
    closeEquipmentActionModal();
    return false;
  }
  const index = Number(activeSellEquipmentIndex);
  member.equipment.splice(index, 1);
  let message = `↩️ ${item.name} retiré : ${cost} CO remboursées par annulation.`;
  if (mode === "sell") {
    const refund = Math.floor(cost / 2);
    state.sunkCost = Number(state.sunkCost || 0) + (cost - refund);
    message = `↩️ ${item.name} vendu : ${refund} CO ajoutées au trésor.`;
  }
  if (mode === "store") {
    storeEquipmentItems([item], member.name);
    message = `📦 ${item.name} stocké dans l'inventaire de bande.`;
  }
  showToast(message);
  saveRoster();
  closeEquipmentActionModal();
  renderDetail();
  autoSyncRoster();
  return true;
}

function changeWarband(id) {
  if (state.warbandId === id) return;
  const hasRoster = state.members.length > 0;
  if (hasRoster && !confirm("Changer de bande va vider la fiche actuelle. Continuer ?")) return;
  state.warbandId = id;
  state.raceConfirmed = false;
  state.members = [];
  pendingRecruits = [];
  state.validated = false;
  delete state.cloudWarbandId;
  saveRoster();
  renderBuilder();
}

function confirmWarbandChoice() {
  state.raceConfirmed = true;
  saveRoster();
  showToast(`🛡️ Race validée : ${selectedWarband().name}. Tu peux recruter.`);
  renderBuilder();
}

function statsTable(stats) {
  return `<table class="mini-stats"><tbody><tr>${statKeys.map((key) => `<th>${key}</th>`).join("")}</tr><tr>${statKeys.map((key) => `<td>${stats[key]}</td>`).join("")}</tr></tbody></table>`;
}

function statClass(value, baseValue) {
  const current = Number(value);
  const base = Number(baseValue);
  if (Number.isNaN(current) || Number.isNaN(base)) return "";
  if (current > base) return "stat-up";
  if (current < base) return "stat-down";
  return "";
}

function memberStatsTable(member) {
  return `<table class="mini-stats"><tbody><tr>${statKeys.map((key) => `<th>${key}</th>`).join("")}</tr><tr>${statKeys.map((key) => `<td class="${statClass(member.stats[key], member.baseStats?.[key])}">${member.stats[key]}</td>`).join("")}</tr></tbody></table>`;
}

function statInputs(member) {
  return statKeys.map((key) => `
    <label>${key}
      <input class="${statClass(member.stats[key], member.baseStats?.[key])}" data-stat="${member.id}" data-stat-key="${key}" value="${member.stats[key]}" />
    </label>
  `).join("");
}

function equipmentTags(member, removable = false) {
  return member.equipment.length
    ? member.equipment.map((item, index) => {
        const rule = equipmentRule(item);
        const costLabel = item.free ? "gratuite" : `${item.cost} CO`;
        const title = equipmentDetail(item);
        const canSell = removable && !item.free && Number(item.cost || 0) > 0;
        return `<span class="equip-badge" tabindex="0" title="${title}">${rule.icon} ${item.name}<small>${costLabel}</small>${canSell ? `<button class="equipment-sell" type="button" data-sell-equipment="${member.id}" data-equipment-index="${index}" title="Retirer et rembourser ${item.cost} CO">×</button>` : ""}</span>`;
      }).join("")
    : "<em>Aucun équipement</em>";
}

function spellTags(member) {
  return member.spells?.length
    ? member.spells.map((spell) => {
        const title = `Difficulté: ${spell.difficulty || "-"} | ${spell.effect || "Effet à compléter."}`;
        return `<span class="spell-badge" tabindex="0" title="${title}">🔮 ${spell.name}<small>${spell.difficulty || "-"}</small></span>`;
      }).join("")
    : "<em>Aucun sort</em>";
}

function customSkillTags(member) {
  return member.customSkills?.length
    ? member.customSkills.map((skill) => `<span class="skill-badge custom-skill" tabindex="0" title="${skill.effect || "Texte à compléter."}">💡 ${skill.name}</span>`).join("")
    : "";
}

function skillTags(member) {
  const base = member.skills?.length
    ? member.skills.map((skill) => `<span class="skill-badge passive" tabindex="0" title="${skillRule(skill)}">✨ ${skill}</span>`).join("")
    : "";
  const custom = customSkillTags(member);
  return base || custom ? `${base}${custom}` : "<em>Aucune compétence passive</em>";
}

function inventoryTags() {
  return (state.inventory || []).length
    ? state.inventory.map((item, index) => {
        const rule = equipmentRule(item);
        const title = `${equipmentDetail(item)} | Stocké depuis: ${item.storedFrom || "bande"}`;
        return `<span class="equip-badge inventory-item" tabindex="0" title="${title}">${rule.icon} ${item.name}<small>${item.cost} CO</small></span>`;
      }).join("")
    : `<span class="equip-badge empty">📦 Aucun équipement stocké</span>`;
}

function renderProfile() {
  if (el("session-line")) el("session-line").textContent = "Compte HeroCorp requis pour les bandes.";
}

function renderWarbandName() {
  const input = el("warband-name");
  if (!input) return;
  input.value = state.name || selectedWarband().name;
}

function renderSavedRosters() {
  const container = el("saved-rosters");
  if (!container) return;
  const hasRoster = state.members.length > 0;
  container.innerHTML = hasRoster
    ? `<a class="saved-roster-link" href="mordheim-fiche-bande.html?band=${state.id}">📜 Bande en cours : ${selectedWarband().name} · ${state.members.length} membre(s)</a>`
    : `<p class="empty-state small">📭 Aucune bande en cours pour ce compte.</p>`;
}

function renderBandIndex() {
  const container = el("band-index-list");
  if (!container) return;
  if (!rosterAuthUser) {
    rosterCollection = [];
    container.innerHTML = `
      <div class="empty-state small">
        <strong>🔐 Connexion nécessaire</strong>
        <p>Connecte-toi pour voir les bandes rattachees a ton compte.</p>
        <button class="button secondary" type="button" data-open-auth>Se connecter</button>
      </div>
    `;
    container.querySelector("[data-open-auth]")?.addEventListener("click", () => requireRosterLogin("Connecte-toi pour voir tes bandes."));
    return;
  }
  const rosters = rosterCollection.filter((roster) => roster.members?.length || roster.validated);
  container.innerHTML = rosters.length
    ? rosters.map((roster) => {
        const warband = WARBANDS[roster.warbandId] || WARBANDS.lizardmen;
        const left = Number(roster.budget || 500) - rosterSpentTotal(roster);
        return `<a class="saved-roster-link band-link" href="mordheim-fiche-bande.html?band=${roster.id}">
          <strong>📜 ${roster.name || warband.name}</strong>
          <span>${warband.name} · ${roster.members.length} unité(s) · ${left} CO restantes · valeur ${rosterRating(roster)}</span>
        </a>`;
      }).join("")
    : `<p class="empty-state small">📭 Aucune bande sauvegardée pour le moment.</p>`;
}

async function loadCloudRosters() {
  const client = window.heroCorpSupabase;
  rosterCollection = [];
  if (!client) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    return;
  }
  const user = await getRosterAuthUser();
  rosterAuthUser = user || null;
  if (!user) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    return;
  }
  const { data: bands, error } = await client.from("warbands").select("*").eq("owner_id", user.id).order("updated_at", { ascending: false });
  if (error || !bands?.length) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    return;
  }
  const ids = bands.map((band) => band.id);
  const { data: members } = await client.from("warband_members").select("*").in("warband_id", ids);
  bands.forEach((band) => {
    const roster = normalizeRoster({
      id: `cloud-${band.id}`,
      cloudWarbandId: band.id,
      name: band.name,
      warbandId: band.faction,
      budget: band.budget,
      wins: band.wins,
      routs: band.routs,
      battleLog: band.battle_log,
      inventory: extractCampaignData(band.battle_log).inventory,
      sunkCost: extractCampaignData(band.battle_log).sunkCost,
      validated: band.validated,
      members: (members || []).filter((member) => member.warband_id === band.id).map((member) => ({
        id: member.id,
        unitId: member.unit_id,
        name: member.name,
        type: member.type,
        group: member.group_name || "",
        cost: member.cost,
        stats: member.stats,
        baseStats: findUnit(member.unit_id)?.stats || member.stats,
        xp: member.xp,
        level: member.level,
        skills: member.skills || [],
        equipment: member.equipment || [],
        spells: member.spells || [],
        customSkills: member.custom_skills || member.customSkills || [],
        status: member.combat_status,
        notes: member.notes || ""
      }))
    });
    rosterCollection.push(roster);
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rosterCollection));
}

async function renderPublicBandIndex() {
  const container = el("public-band-list");
  if (!container) return;
  const client = window.heroCorpSupabase;
  if (!client) {
    container.innerHTML = `<p class="empty-state small">Connecte-toi pour consulter les bandes partagees par les autres joueurs.</p>`;
    return;
  }
  const user = await getRosterAuthUser();
  if (!user) {
    container.innerHTML = `
      <div class="empty-state small">
        <strong>🔐 Connexion nécessaire</strong>
        <p>Connecte-toi pour voir les bandes sauvegardées en ligne par les autres joueurs.</p>
        <button class="button secondary" type="button" data-open-auth>Se connecter</button>
      </div>
    `;
    container.querySelector("[data-open-auth]")?.addEventListener("click", () => {
      window.heroCorpAuth?.open("Connecte-toi pour voir les bandes des autres joueurs.");
    });
    return;
  }
  const { data: bands, error } = await client.from("warbands").select("*").neq("owner_id", user.id).order("updated_at", { ascending: false }).limit(20);
  if (error) {
    container.innerHTML = `<p class="empty-state small">Lecture impossible : ${error.message}</p>`;
    return;
  }
  if (!bands?.length) {
    container.innerHTML = `<p class="empty-state small">Aucune bande d'autre joueur visible pour le moment.</p>`;
    return;
  }
  const ids = bands.map((band) => band.id);
  const { data: members } = await client.from("warband_members").select("warband_id").in("warband_id", ids);
  const memberCounts = (members || []).reduce((counts, member) => {
    counts[member.warband_id] = (counts[member.warband_id] || 0) + 1;
    return counts;
  }, {});
  container.innerHTML = bands.map((band) => {
    const warband = WARBANDS[band.faction] || { name: band.faction };
    return `<a class="saved-roster-link band-link readonly-band" href="mordheim-fiche-bande.html?public=${band.id}">
      <strong>👀 ${band.name}</strong>
      <span>${warband.name} · ${memberCounts[band.id] || 0} unité(s) · coût total ${band.spent || 0} CO · lecture seule</span>
    </a>`;
  }).join("");
}

function renderBudget() {
  renderWarbandName();
  if (!el("budget-total")) return;
  el("budget-total").textContent = `${state.budget} CO`;
  el("budget-spent").textContent = `${spentTotal()} CO`;
  if (el("budget-pending")) el("budget-pending").textContent = `${pendingTotal()} CO`;
  el("budget-left").textContent = `${budgetLeft() - pendingTotal()} CO`;
  el("budget-left").classList.toggle("over-budget", budgetLeft() - pendingTotal() < 0);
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
  if (!state.raceConfirmed) {
    container.innerHTML = `<p class="empty-state small">🔒 Valide d'abord la race à l'étape 1 pour débloquer les recrues.</p>`;
    return;
  }
  container.innerHTML = selectedWarband().units.map((unit) => {
    const owned = countUnit(unit.id);
    const maxLabel = unit.max > 20 ? "Illimité" : `0-${unit.max}`;
    const pendingSameUnit = pendingRecruits.filter((member) => member.unitId === unit.id).length;
    const warbandFull = rosterSizeAfterPending(1) > (selectedWarband().maxSize || 20);
    const disabled = owned + pendingSameUnit >= unit.max || warbandFull || availableAfterPending(unit.cost) < 0 ? "disabled" : "";
    return `
      <div class="shop-row">
        <div>
          <strong>${unit.name}</strong>
          <span>${unit.type} · <strong class="co-price">💰 ${unit.cost} CO</strong> · Limite ${maxLabel} · Bande ${rosterSizeAfterPending()}/${selectedWarband().maxSize || 20} · Achetés ${owned} · En attente ${pendingSameUnit}</span>
        </div>
        <button class="button secondary" type="button" data-unit="${unit.id}" ${disabled}>➕ Ajouter</button>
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
  const selectedMember = state.members.find((member) => member.id === memberSelect.value) || state.members[0];
  const availableEquipment = equipmentForMember(selectedMember);
  equipmentSelect.innerHTML = availableEquipment.length ? availableEquipment.map((item) => {
    return `<option value="${item.name}">${equipmentOptionLabel(item)}</option>`;
  }).join("") : `<option value="">Aucun équipement autorisé</option>`;
  el("buy-equipment").disabled = !state.raceConfirmed || state.members.length === 0 || !availableEquipment.length || availableAfterPending(0) <= 0;
  memberSelect.onchange = renderEquipmentControls;
}

function renderPendingRecruit() {
  const container = el("pending-recruit");
  if (!container) return;
  if (!state.raceConfirmed) {
    container.innerHTML = `<p class="empty-state small">🔒 La fiche de recrue se débloque après validation de la race.</p>`;
    return;
  }
  if (!pendingRecruits.length) {
    container.innerHTML = `<p class="empty-state small">➕ Clique sur Ajouter pour placer une ou plusieurs recrues ici avant validation.</p>`;
    return;
  }
  container.innerHTML = `
    <div class="pending-head">
      <strong>${pendingRecruits.length} recrue(s) en attente · <span class="co-price">💰 ${pendingTotal()} CO</span></strong>
      <button class="button primary" type="button" id="confirm-recruits">✅ Valider toutes les recrues</button>
    </div>
    ${pendingRecruits.map((recruit) => `
    <article class="member-card recruit-draft ${roleClass(recruit)}">
      <div class="member-main">
        <div>
          <input class="member-name" data-pending-name="${recruit.id}" value="${recruit.name}" aria-label="Nom de la recrue" />
          <p>${roleLabel(recruit)} · <strong class="co-price">💰 ${recruit.cost} CO</strong> recrutement · ${memberEquipmentCost(recruit)} CO équipement · Total <strong class="co-price">💰 ${memberTotalCost(recruit)} CO</strong></p>
        </div>
        ${recruit.type === "Homme de main" ? `<label class="inline-label">Groupe <select data-pending-group="${recruit.id}">${groupOptions(recruit.group)}</select></label>` : ""}
      </div>
      ${memberStatsTable(recruit)}
      <div class="skill-tags">${skillTags(recruit)}</div>
      <div class="equipment-tags">${equipmentTags(recruit)}</div>
      <div class="draft-equip-controls">
        <select data-pending-equipment="${recruit.id}" aria-label="Équipement de la recrue">
          ${equipmentForMember(recruit).length ? equipmentForMember(recruit).map((item) => {
            return `<option value="${item.name}">${equipmentOptionLabel(item)}</option>`;
          }).join("") : `<option value="">Aucun équipement autorisé</option>`}
        </select>
        <button class="button secondary" type="button" data-pending-buy="${recruit.id}" ${equipmentForMember(recruit).length ? "" : "disabled"}>🛒 Ajouter l'objet</button>
      </div>
      <div class="member-actions">
        <button class="button secondary" type="button" data-cancel-recruit="${recruit.id}">Retirer</button>
      </div>
    </article>
  `).join("")}`;
}

function renderBuilderMembers() {
  const container = el("member-list");
  if (!container) return;
  el("active-warband-label").textContent = `${selectedWarband().name} · ${state.members.length} membre(s) · ${state.validated ? "validée" : "brouillon"}`;
  if (!state.members.length) {
    container.innerHTML = `<p class="empty-state">Aucun membre acheté pour le moment.</p>`;
    return;
  }
  container.innerHTML = sortedMembers().map((member) => `
    <article class="member-card ${roleClass(member)}">
      <div class="member-main">
        <div>
          <input class="member-name" data-member-name="${member.id}" value="${member.name}" aria-label="Nom du membre" />
          <p>${roleLabel(member)} · Niv. ${member.level} · XP ${member.xp} · Recrutement <strong class="co-price">💰 ${member.cost} CO</strong></p>
        </div>
        <select data-status="${member.id}" aria-label="Statut en combat">
          ${statusOptions.map((status) => `<option value="${status}" ${member.status === status ? "selected" : ""}>${statusIcons[status]} ${status}</option>`).join("")}
        </select>
      </div>
      <div class="equipment-tags">${equipmentTags(member)}</div>
      <div class="skill-tags">${skillTags(member)}</div>
      <div class="member-actions">
        <button class="button danger" type="button" data-remove="${member.id}">Retirer</button>
      </div>
    </article>
  `).join("");
}

function renderBuilder() {
  renderProfile();
  if (!rosterAuthUser) {
    const panel = document.querySelector(".builder-panel");
    if (panel) {
      panel.innerHTML = `
        <article class="roster-card account-required">
          <h2>🔐 Connexion requise</h2>
          <p>Les bandes sont maintenant rattachees au compte HeroCorp. Connecte-toi avant de creer ou modifier une equipe.</p>
          <button class="button primary" type="button" data-open-auth>Se connecter</button>
        </article>
      `;
      panel.querySelector("[data-open-auth]")?.addEventListener("click", () => requireRosterLogin("Connecte-toi pour creer une bande."));
    }
    return;
  }
  renderSavedRosters();
  renderBudget();
  renderWarbands();
  renderBuilderSteps();
  renderShop();
  renderEquipmentControls();
  renderPendingRecruit();
  renderBuilderMembers();
  bindDynamicActions();
}

function renderBuilderSteps() {
  document.querySelectorAll(".builder-step").forEach((step) => {
    step.classList.toggle("step-locked", !state.raceConfirmed);
  });
  const confirmButton = el("confirm-warband");
  if (confirmButton) {
    confirmButton.textContent = state.raceConfirmed ? `✅ Race validée : ${selectedWarband().name}` : "Valider cette race";
    confirmButton.disabled = Boolean(state.raceConfirmed);
  }
  const validateButton = el("validate-roster");
  if (validateButton) validateButton.disabled = !state.raceConfirmed || (!state.members.length && !pendingRecruits.length);
}

function renderDetail() {
  if (!document.body.classList.contains("band-page")) return;
  document.body.classList.toggle("readonly-band-page", readOnlyMode);
  const warband = selectedWarband();
  if (el("add-members-link")) {
    el("add-members-link").href = `mordheim-bande.html?band=${state.id}`;
    el("add-members-link").style.display = readOnlyMode ? "none" : "";
  }
  if (el("detail-sync")) el("detail-sync").style.display = readOnlyMode ? "none" : "";
  if (el("battle-report")) el("battle-report").style.display = readOnlyMode ? "none" : "";
  if (el("treasure-report")) el("treasure-report").style.display = readOnlyMode ? "none" : "";
  el("detail-warband").textContent = warband.name;
  if (el("detail-warband-name")) {
    el("detail-warband-name").value = state.name || warband.name;
    el("detail-warband-name").disabled = readOnlyMode;
  }
  el("detail-money").textContent = `${budgetLeft()} CO`;
  el("detail-status").textContent = state.validated ? "Validée ✅" : "Brouillon";
  if (el("detail-spent")) el("detail-spent").textContent = `${spentTotal()} CO`;
  if (el("detail-recruits")) el("detail-recruits").textContent = `${state.members.length}`;
  if (el("detail-rating")) el("detail-rating").textContent = `${warbandRating()}`;
  if (el("detail-wins")) el("detail-wins").textContent = `${state.wins || 0}`;
  if (el("detail-routs")) el("detail-routs").textContent = `${state.routs || 0}`;
  if (el("detail-battles")) el("detail-battles").textContent = `${(state.battleLog || []).filter((entry) => entry.result === "Victoire" || entry.result === "Déroute").length}`;
  el("detail-count").textContent = `${state.members.length} unité(s), ${spentTotal()} CO dépensés.`;
  if (readOnlyMode && document.querySelector(".campaign-actions-card")) {
    document.querySelector(".campaign-actions-card h2").textContent = "Mode lecture joueur";
    document.querySelector(".campaign-actions-card p").textContent = "Compare, regarde et inspire-toi de cette bande pour améliorer ta propre stratégie.";
  }
  if (el("my-warband-entry")) {
    el("my-warband-entry").innerHTML = state.members.length
      ? `<a class="saved-roster-link" href="mordheim-fiche-bande.html?band=${state.id}">📜 ${warband.name} · ${state.members.length} unité(s) · ${budgetLeft()} CO restantes · cliquer pour continuer</a>`
      : `<p class="empty-state small">📭 Aucune bande enregistrée pour le moment. Crée ta première bande avec 500 CO.</p>`;
  }

  const table = el("quick-member-table");
  const list = el("detail-member-list");
  if (!state.members.length) {
    table.innerHTML = `<tr><td colspan="8">Aucune unité. Commence par créer ta bande.</td></tr>`;
    list.innerHTML = `<div class="empty-state start-band"><strong>🛡️ Tu n'as pas encore de bande.</strong><p>Crée ta bande Mordheim avec 500 CO, choisis une faction, achète tes unités et reviens ici pour continuer la campagne.</p><a class="button primary" href="mordheim-bande.html">Créer une bande</a></div>`;
    return;
  }

  const displayMembers = sortedMembers();
  table.innerHTML = displayMembers.map((member) => `
    <tr class="${roleClass(member)}">
      <td><a class="quick-name" href="#unit-${member.id}">${member.name}</a></td>
      <td>${roleChip(member)}</td>
      <td>${member.group || "-"}</td>
      <td>${member.xp}</td>
      <td>${member.level}</td>
      <td>${statusIcons[member.status] || "•"} ${member.status}</td>
      <td>${quickEquipmentIcons(member)}</td>
      <td><button class="icon-button stat-button" type="button" title="Voir les stats" data-toggle-stats="${member.id}">📊</button></td>
    </tr>
    <tr class="quick-stat-row" id="quick-stats-${member.id}" hidden><td colspan="8">${statsTable(member.stats)}</td></tr>
  `).join("");

  const publicOverview = readOnlyMode ? `
    <article class="roster-card public-overview-card">
      <h2>👀 Bande consultable</h2>
      <div class="public-overview-grid">
        <div><span>Nom</span><strong>${state.name || warband.name}</strong></div>
        <div><span>Faction</span><strong>${warband.name}</strong></div>
        <div><span>Valeur</span><strong>${warbandRating()}</strong></div>
        <div><span>CO restantes</span><strong>${budgetLeft()}</strong></div>
        <div><span>Victoires</span><strong>${state.wins || 0}</strong></div>
        <div><span>Déroutes</span><strong>${state.routs || 0}</strong></div>
      </div>
    </article>
  ` : "";

  list.innerHTML = publicOverview + displayMembers.map((member) => `
    <article class="member-card detail-unit-card ${roleClass(member)}" id="unit-${member.id}" data-role="${roleLabel(member)}${member.group ? ` · ${member.group}` : ""}">
      <div class="member-main">
        <div>
          <h3 class="unit-title">${member.name}</h3>
          <p>${roleLabel(member)} · Niveau ${member.level} · Recrutement ${member.cost} CO · Total ${memberTotalCost(member)} CO</p>
        </div>
        ${readOnlyMode ? "" : `<div class="unit-card-actions"><button class="icon-button edit-toggle" type="button" title="Modifier la fiche" data-edit-member="${member.id}">✏️</button><button class="icon-button remove-toggle" type="button" title="Retirer ce membre" data-member-action="${member.id}">×</button></div>`}
      </div>
      <p class="status-pill">${statusIcons[member.status] || "•"} ${member.status}</p>
      ${memberStatsTable(member)}
      <div class="member-meta detail-meta read-meta">
        <span>XP <strong>${member.xp}</strong></span>
        <span>Valeur <strong>${(member.skills?.includes("Grand") || member.name.toLowerCase().includes("kroxigor")) ? 20 + Number(member.xp || 0) : 5 + Number(member.xp || 0)}</strong></span>
        ${member.group ? `<span>Groupe <strong>${member.group}</strong></span>` : ""}
      </div>
      <section class="edit-panel" id="edit-${member.id}" hidden>
        <div class="member-meta detail-meta">
          <label>Nom <input data-member-name="${member.id}" value="${member.name}" /></label>
          <label>Statut <select data-status="${member.id}" aria-label="Statut en combat">
            ${statusOptions.map((status) => `<option value="${status}" ${member.status === status ? "selected" : ""}>${statusIcons[status]} ${status}</option>`).join("")}
          </select></label>
        <label>XP <input type="number" min="0" data-xp="${member.id}" value="${member.xp}" /></label>
        <label>Niveau auto <input type="number" min="1" value="${member.level}" readonly /></label>
        <label>CO dépensées <input type="number" min="0" value="${memberTotalCost(member)}" readonly /></label>
          ${member.type === "Homme de main" ? `<label>Groupe <select data-group="${member.id}">${groupOptions(member.group)}</select></label>` : ""}
        </div>
        <div class="stat-editor">${statInputs(member)}</div>
        <label class="notes-editor">Notes
          <textarea data-notes="${member.id}" placeholder="Notes, blessures, compétences à venir...">${member.notes || ""}</textarea>
        </label>
        <h3>🎒 Équipement équipé</h3>
        <div class="equipment-tags editable-equipment">${equipmentTags(member, true)}</div>
        <button class="button secondary" type="button" data-open-equipment="${member.id}">🛒 Acheter un équipement</button>
        ${member.type === "Homme de main" && member.level >= 2 ? `<button class="button primary" type="button" data-promote="${member.id}">⭐ Passer en héros</button>` : ""}
        <button class="button primary" type="button" data-save-edit="${member.id}">✅ Valider les changements</button>
      </section>
      <div class="unit-section-head"><h3>✨ Compétences passives</h3>${readOnlyMode ? "" : `<button class="mini-add-button" type="button" data-add-skill="${member.id}">+ compétence</button>`}</div>
      <div class="skill-tags">${skillTags(member)}</div>
      <h3>🎒 Équipement</h3>
      <div class="equipment-tags">${equipmentTags(member)}</div>
      ${(member.skills?.includes("Sorcier") || member.spells?.length) ? `<div class="unit-section-head"><h3>🔮 Sorts</h3>${readOnlyMode ? "" : `<button class="mini-add-button" type="button" data-add-spell="${member.id}">+ sort</button>`}</div><div class="spell-tags">${spellTags(member)}</div>` : ""}
      ${member.notes ? `<p class="unit-notes">📝 ${member.notes}</p>` : ""}
    </article>
  `).join("") + `
    <article class="roster-card inventory-card">
      <div class="unit-section-head">
        <h2>📦 Inventaire de bande</h2>
        <span class="co-price">${(state.inventory || []).reduce((sum, item) => sum + Number(item.cost || 0), 0)} CO stockées</span>
      </div>
      <p class="hint">Les objets stockés restent dans la bande pour être redistribués plus tard. Ils comptent encore comme matériel possédé.</p>
      <div class="equipment-tags">${inventoryTags()}</div>
    </article>
  ` + (readOnlyMode ? "" : `
    <article class="roster-card danger-zone">
      <div>
        <h2>🗑️ Supprimer cette bande</h2>
        <p>Cette action supprime la bande de ton compte HeroCorp apres confirmation.</p>
      </div>
      <button class="button danger" type="button" id="delete-current-roster">Supprimer la bande</button>
    </article>
  `);
  bindDynamicActions();
}

function renderAll() {
  if (document.body.classList.contains("roster-page")) renderBuilder();
  if (document.body.classList.contains("band-page")) renderDetail();
  if (document.body.classList.contains("band-index-page")) renderBandIndex();
}

function updateWarbandName(value) {
  state.name = value.trim() || selectedWarband().name;
  saveRoster();
  showToast(`✅ Nom de bande validé : ${state.name}.`);
  if (state.cloudWarbandId) syncRosterSafely("detail-sync-line");
  renderAll();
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
  autoSyncRoster();
}

function updateMemberStat(memberId, key, value) {
  const member = state.members.find((item) => item.id === memberId);
  if (!member) return;
  member.stats = { ...member.stats, [key]: value };
  saveRoster();
  renderAll();
  const panel = el(`edit-${memberId}`);
  if (panel) panel.hidden = false;
}

function saveMemberEdit(memberId) {
  const panel = el(`edit-${memberId}`);
  const member = state.members.find((item) => item.id === memberId);
  if (!panel || !member) return;
  const patch = {
    name: panel.querySelector(`[data-member-name="${memberId}"]`)?.value || member.name,
    status: panel.querySelector(`[data-status="${memberId}"]`)?.value || member.status,
    xp: Number(panel.querySelector(`[data-xp="${memberId}"]`)?.value || member.xp) || 0,
    notes: panel.querySelector(`[data-notes="${memberId}"]`)?.value || ""
  };
  if (member.type === "Homme de main") {
    patch.group = panel.querySelector(`[data-group="${memberId}"]`)?.value || member.group;
  }
  patch.level = calcLevel(patch.xp);
  member.stats = { ...member.stats };
  panel.querySelectorAll(`[data-stat="${memberId}"]`).forEach((input) => {
    member.stats[input.dataset.statKey] = input.value;
  });
  const targetGroup = patch.group || member.group;
  if (patch.xp !== member.xp && member.type === "Homme de main" && targetGroup) {
    const applyToGroup = confirm(`Appliquer XP ${patch.xp} à tout le groupe "${targetGroup}" ?`);
    if (applyToGroup) updateGroupMembers(targetGroup, { xp: patch.xp, level: patch.level }, member.id);
  }
  Object.assign(member, patch);
  saveRoster();
  showToast(`✅ Changements validés pour ${member.name}.`);
  renderAll();
  autoSyncRoster();
}

function promoteToHero(memberId) {
  const member = state.members.find((item) => item.id === memberId);
  if (!member || member.type !== "Homme de main" || member.level < 2) return;
  member.type = "Héros";
  member.group = "";
  if (!member.skills.includes("Promu")) member.skills.push("Promu");
  showToast(`⭐ ${member.name} devient un héros et quitte son groupe.`);
  saveRoster();
  renderAll();
  autoSyncRoster();
}

function openTraitModal(memberId, type = "skill") {
  if (readOnlyMode) return;
  const member = state.members.find((item) => item.id === memberId);
  if (!member) return;
  activeTraitMemberId = memberId;
  activeTraitType = type;
  el("trait-title").textContent = type === "spell" ? "🔮 Ajouter un sort" : "💡 Ajouter une compétence";
  el("trait-target").textContent = `Pour : ${member.name}`;
  el("trait-name").value = "";
  el("trait-difficulty").value = "";
  el("trait-effect").value = "";
  el("trait-difficulty-wrap").hidden = type !== "spell";
  if (el("trait-catalog-wrap")) el("trait-catalog-wrap").hidden = type === "spell";
  if (el("trait-catalog")) el("trait-catalog").innerHTML = skillCatalogOptions();
  el("trait-save").textContent = type === "spell" ? "Ajouter le sort" : "Ajouter la compétence";
  el("trait-modal").hidden = false;
}

function closeTraitModal() {
  activeTraitMemberId = null;
  if (el("trait-modal")) el("trait-modal").hidden = true;
}

function saveTraitModal() {
  const member = state.members.find((item) => item.id === activeTraitMemberId);
  if (!member) return;
  const name = el("trait-name")?.value.trim() || "";
  const effect = el("trait-effect")?.value.trim() || "";
  const difficulty = el("trait-difficulty")?.value.trim() || "";
  if (!name) {
    showToast("Ajoute un titre pour créer le badge.");
    return;
  }
  if (activeTraitType === "spell") {
    member.spells = member.spells || [];
    member.spells.push({
      name,
      difficulty: difficulty || "-",
      effect: effect || "Effet à compléter.",
      addedAt: new Date().toISOString()
    });
    showToast(`🔮 Sort ajouté à ${member.name} : ${name}.`);
  } else {
    member.customSkills = member.customSkills || [];
    member.customSkills.push({
      name,
      effect: effect || "Texte à compléter.",
      addedAt: new Date().toISOString()
    });
    showToast(`💡 Compétence ajoutée à ${member.name} : ${name}.`);
  }
  closeTraitModal();
  saveRoster();
  renderAll();
  autoSyncRoster();
}

function openBattleModal() {
  if (readOnlyMode) return;
  if (el("battle-result")) el("battle-result").value = "Victoire";
  if (el("battle-gain")) el("battle-gain").value = "0";
  if (el("battle-notes")) el("battle-notes").value = "";
  renderBattleXpGrid();
  el("battle-modal").hidden = false;
}

function closeBattleModal() {
  if (el("battle-modal")) el("battle-modal").hidden = true;
}

function battleParticipants() {
  const heroes = sortedMembers()
    .filter((member) => member.type === "Héros" || member.skills?.includes("Chef"))
    .map((member) => ({
      id: member.id,
      kind: "member",
      label: `${member.skills?.includes("Chef") ? "👑" : "⭐"} ${member.name}`,
      xp: Number(member.xp || 0)
    }));
  const groupNames = [...new Set(sortedMembers()
    .filter((member) => member.type === "Homme de main" && member.group)
    .map((member) => member.group))];
  const groups = groupNames.map((group) => {
    const members = state.members.filter((member) => member.group === group);
    return {
      id: group,
      kind: "group",
      label: `👥 ${group}`,
      xp: Number(members[0]?.xp || 0),
      members: members.map((member) => member.name)
    };
  });
  return [...heroes, ...groups];
}

function renderBattleXpGrid() {
  const container = el("battle-xp-grid");
  if (!container) return;
  const participants = battleParticipants();
  container.innerHTML = participants.length ? `
    <h3>XP, blessures et notes</h3>
    ${participants.map((item) => `
      <div class="battle-xp-row" data-battle-row="${item.kind}:${item.id}">
        <div>
          <strong>${item.label}</strong>
          <span>XP ${item.xp}${item.members ? ` · ${item.members.length} membre(s)` : ""}</span>
        </div>
        <label>XP <input type="number" min="0" value="0" data-battle-xp-kind="${item.kind}" data-battle-xp-id="${item.id}" /></label>
        <label>Note <input type="text" data-battle-injury-kind="${item.kind}" data-battle-injury-id="${item.id}" placeholder="Blessure, sonné..." /></label>
      </div>
    `).join("")}
  ` : `<p class="empty-state small">Ajoute des membres avant d'enregistrer l'XP de bataille.</p>`;
}

function collectBattleChanges() {
  const changes = [];
  document.querySelectorAll("[data-battle-xp-id]").forEach((input) => {
    const kind = input.dataset.battleXpKind;
    const id = input.dataset.battleXpId;
    const xpGain = Math.max(0, Number(input.value || 0) || 0);
    const injuryInput = document.querySelector(`[data-battle-injury-kind="${kind}"][data-battle-injury-id="${CSS.escape(id)}"]`);
    const injury = injuryInput?.value.trim() || "";
    if (!xpGain && !injury) return;
    changes.push({ kind, id, xpGain, injury });
  });
  return changes;
}

function applyBattleXp(changes) {
  changes.forEach((change) => {
    if (change.kind === "member") {
      const member = state.members.find((item) => item.id === change.id);
      if (!member) return;
      member.xp = Number(member.xp || 0) + Number(change.xpGain || 0);
      member.level = calcLevel(member.xp);
      if (change.injury) member.notes = [member.notes, `Bataille : ${change.injury}`].filter(Boolean).join("\n");
      return;
    }
    if (change.kind === "group") {
      state.members
        .filter((member) => member.type === "Homme de main" && member.group === change.id)
        .forEach((member) => {
          member.xp = Number(member.xp || 0) + Number(change.xpGain || 0);
          member.level = calcLevel(member.xp);
          if (change.injury) member.notes = [member.notes, `${change.id} : ${change.injury}`].filter(Boolean).join("\n");
        });
    }
  });
}

function battleChangeSummary(change) {
  const label = change.label || (change.kind === "group"
    ? change.id
    : state.members.find((member) => member.id === change.id)?.name || "Membre");
  const xp = change.xpGain ? `+${change.xpGain} XP` : "0 XP";
  const injury = change.injury ? ` · ${change.injury}` : "";
  return `${label} : ${xp}${injury}`;
}

function battleLogTitle(entry) {
  const date = entry.addedAt ? new Date(entry.addedAt).toLocaleDateString("fr-FR") : "-";
  return `${entry.result || "Événement"} · ${date} · +${Number(entry.gained || 0)} CO`;
}

function renderBattleHistory() {
  const container = el("battle-history-list");
  if (!container) return;
  const entries = (state.battleLog || []).filter((entry) => entry.result);
  container.innerHTML = entries.length ? entries.map((entry) => {
    const changes = Array.isArray(entry.changes) && entry.changes.length
      ? `<ul>${entry.changes.map((change) => `<li>${battleChangeSummary(change)}</li>`).join("")}</ul>`
      : `<p class="empty-state small">Aucune XP ou blessure notée.</p>`;
    return `<article class="battle-history-entry">
      <h3>${battleLogTitle(entry)}</h3>
      ${changes}
      ${entry.notes ? `<p>📝 ${entry.notes}</p>` : ""}
    </article>`;
  }).join("") : `<p class="empty-state small">Aucune bataille enregistrée pour le moment.</p>`;
}

function openBattleHistoryModal() {
  renderBattleHistory();
  if (el("battle-history-modal")) el("battle-history-modal").hidden = false;
}

function closeBattleHistoryModal() {
  if (el("battle-history-modal")) el("battle-history-modal").hidden = true;
}

function openTreasureModal() {
  if (readOnlyMode) return;
  if (el("treasure-gain")) el("treasure-gain").value = "0";
  el("treasure-modal").hidden = false;
}

function closeTreasureModal() {
  if (el("treasure-modal")) el("treasure-modal").hidden = true;
}

async function saveBattleModal() {
  const result = el("battle-result")?.value || "Victoire";
  const gained = Math.max(0, Number(el("battle-gain")?.value || 0) || 0);
  const notes = el("battle-notes")?.value.trim() || "";
  const changes = collectBattleChanges();
  const isWin = result === "Victoire";
  state.wins = Number(state.wins || 0) + (isWin ? 1 : 0);
  state.routs = Number(state.routs || 0) + (isWin ? 0 : 1);
  state.budget = Number(state.budget || 500) + gained;
  applyBattleXp(changes);
  state.battleLog = state.battleLog || [];
  state.battleLog.unshift({
    type: "battle",
    result,
    gained,
    changes: changes.map((change) => ({
      ...change,
      label: change.kind === "group"
        ? change.id
        : state.members.find((member) => member.id === change.id)?.name || "Membre"
    })),
    notes,
    addedAt: new Date().toISOString()
  });
  closeBattleModal();
  showToast(`⚔️ ${result} enregistrée : +${gained} CO, ${changes.length} ligne(s) de suivi.`);
  saveRoster();
  renderDetail();
  if (state.cloudWarbandId) await syncRosterSafely("detail-sync-line");
}

async function saveTreasureModal() {
  const gained = Math.max(0, Number(el("treasure-gain")?.value || 0) || 0);
  state.budget = Number(state.budget || 500) + gained;
  state.battleLog = state.battleLog || [];
  state.battleLog.unshift({
    result: "Trésor",
    gained,
    addedAt: new Date().toISOString()
  });
  closeTreasureModal();
  showToast(`💰 Trésor ajouté : +${gained} CO.`);
  saveRoster();
  renderDetail();
  if (state.cloudWarbandId) await syncRosterSafely("detail-sync-line");
}

async function deleteCurrentRoster() {
  if (readOnlyMode) return;
  const label = state.name || selectedWarband().name;
  if (!confirm(`Supprimer définitivement "${label}" ?`)) return;
  if (!confirm("Dernière confirmation : cette bande sera retirée de la liste.")) return;

  const client = window.heroCorpSupabase;
  if (client && state.cloudWarbandId) {
    const { data: userData } = await client.auth.getUser();
    if (userData?.user) {
      await client.from("warbands").delete().eq("id", state.cloudWarbandId);
    }
  }

  rosterCollection = rosterCollection.filter((roster) => roster.id !== state.id && roster.cloudWarbandId !== state.cloudWarbandId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rosterCollection));
  localStorage.removeItem(LEGACY_STORAGE_KEY);
  localStorage.removeItem(ACTIVE_ROSTER_KEY);
  showToast(`🗑️ Bande supprimée : ${label}.`);
  window.location.href = "mordheim-ma-bande.html";
}

function openEquipmentModal(memberId) {
  activeEquipmentMemberId = memberId;
  const member = state.members.find((item) => item.id === memberId);
  if (!member) return;
  el("equipment-target").textContent = `Pour : ${member.name} · Trésor restant ${budgetLeft()} CO`;
  const availableEquipment = equipmentForMember(member);
  el("detail-equipment-select").innerHTML = availableEquipment.length ? availableEquipment
    .map((item) => {
      return `<option value="${item.name}">${equipmentOptionLabel(item)}</option>`;
    })
    .join("") : `<option value="">Aucun équipement autorisé</option>`;
  el("detail-buy-equipment").disabled = !availableEquipment.length;
  el("equipment-modal").hidden = false;
}

function closeEquipmentModal() {
  activeEquipmentMemberId = null;
  if (el("equipment-modal")) el("equipment-modal").hidden = true;
}

function bindDynamicActions() {
  document.querySelectorAll("[data-warband]").forEach((button) => button.onclick = () => changeWarband(button.dataset.warband));
  if (el("confirm-warband")) el("confirm-warband").onclick = confirmWarbandChoice;
  el("warband-name")?.addEventListener("change", (event) => updateWarbandName(event.target.value));
  el("detail-warband-name-save")?.addEventListener("click", () => updateWarbandName(el("detail-warband-name")?.value || ""));
  document.querySelectorAll("[data-unit]").forEach((button) => button.onclick = () => {
    const unit = selectedWarband().units.find((item) => item.id === button.dataset.unit);
    startRecruit(unit);
  });
  el("confirm-recruits")?.addEventListener("click", confirmRecruits);
  document.querySelectorAll("[data-cancel-recruit]").forEach((button) => button.onclick = () => {
    pendingRecruits = pendingRecruits.filter((recruit) => recruit.id !== button.dataset.cancelRecruit);
    renderBuilder();
  });
  document.querySelectorAll("[data-pending-buy]").forEach((button) => button.onclick = () => {
    const select = document.querySelector(`[data-pending-equipment="${button.dataset.pendingBuy}"]`);
    if (select) buyEquipmentFor(button.dataset.pendingBuy, select.value);
  });
  document.querySelectorAll("[data-pending-name]").forEach((input) => input.onchange = () => {
    const recruit = pendingRecruits.find((item) => item.id === input.dataset.pendingName);
    if (!recruit) return;
    recruit.name = input.value;
    renderBuilder();
  });
  document.querySelectorAll("[data-pending-group]").forEach((select) => select.onchange = () => {
    const recruit = pendingRecruits.find((item) => item.id === select.dataset.pendingGroup);
    if (!recruit) return;
    recruit.group = select.value;
    renderBuilder();
  });
  document.querySelectorAll("[data-remove]").forEach((button) => button.onclick = () => removeMember(button.dataset.remove));
  document.querySelectorAll(".member-card:not(.detail-unit-card) [data-member-name]").forEach((input) => input.onchange = () => updateMember(input.dataset.memberName, { name: input.value }));
  document.querySelectorAll(".member-card:not(.detail-unit-card) [data-status]").forEach((select) => select.onchange = () => updateMember(select.dataset.status, { status: select.value }));
  document.querySelectorAll("[data-save-edit]").forEach((button) => button.onclick = () => saveMemberEdit(button.dataset.saveEdit));
  document.querySelectorAll("[data-open-equipment]").forEach((button) => button.onclick = () => openEquipmentModal(button.dataset.openEquipment));
  document.querySelectorAll("[data-sell-equipment]").forEach((button) => button.onclick = () => openEquipmentActionModal(button.dataset.sellEquipment, button.dataset.equipmentIndex));
  document.querySelectorAll("[data-member-action]").forEach((button) => button.onclick = () => openMemberActionModal(button.dataset.memberAction));
  document.querySelectorAll("[data-add-spell]").forEach((button) => button.onclick = () => openTraitModal(button.dataset.addSpell, "spell"));
  document.querySelectorAll("[data-add-skill]").forEach((button) => button.onclick = () => openTraitModal(button.dataset.addSkill, "skill"));
  document.querySelectorAll("[data-edit-member]").forEach((button) => button.onclick = () => {
    const panel = el(`edit-${button.dataset.editMember}`);
    if (panel) panel.hidden = !panel.hidden;
  });
  document.querySelectorAll("[data-promote]").forEach((button) => button.onclick = () => promoteToHero(button.dataset.promote));
  document.querySelectorAll("[data-toggle-stats]").forEach((button) => button.onclick = () => {
    const row = el(`quick-stats-${button.dataset.toggleStats}`);
    if (row) row.hidden = !row.hidden;
  });
  el("delete-current-roster")?.addEventListener("click", deleteCurrentRoster);
  if (el("battle-report")) el("battle-report").onclick = openBattleModal;
  if (el("treasure-report")) el("treasure-report").onclick = openTreasureModal;
  if (el("battle-history-open")) el("battle-history-open").onclick = openBattleHistoryModal;
}

async function syncRosterToSupabase(lineId = "sync-line") {
  const syncLine = el(lineId) || el("detail-sync-line");
  const client = window.heroCorpSupabase;
  if (!client) {
    if (syncLine) syncLine.textContent = "Connexion en ligne requise pour sauvegarder une bande.";
    requireRosterLogin("Connecte-toi pour sauvegarder ta bande.");
    throw new Error("connexion en ligne requise");
  }
  const user = await getRosterAuthUser();
  if (!user) {
    if (syncLine) syncLine.textContent = "Connecte-toi d'abord avec le bouton Connexion en haut du site.";
    window.heroCorpAuth?.open("Connecte-toi ou crée un compte pour sauvegarder ta bande en ligne.");
    throw new Error("compte requis");
  }

  const warbandPayload = {
    owner_id: user.id,
    name: state.name || selectedWarband().name,
    faction: state.warbandId,
    budget: state.budget,
    spent: spentTotal(),
    wins: Number(state.wins || 0),
    routs: Number(state.routs || 0),
    battle_log: serializedBattleLog(),
    validated: state.validated
  };

  let warbandId = state.cloudWarbandId;
  if (warbandId) {
    const { error } = await client.from("warbands").update(warbandPayload).eq("id", warbandId);
    if (error) throw error;
    state.id = `cloud-${warbandId}`;
  } else {
    const { data, error } = await client.from("warbands").insert(warbandPayload).select("id").single();
    if (error) throw error;
    warbandId = data.id;
    state.cloudWarbandId = warbandId;
    state.id = `cloud-${warbandId}`;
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
      spells: member.spells || [],
      custom_skills: member.customSkills || [],
      combat_status: member.status,
      notes: member.notes || ""
    }));
    const { error: insertError } = await client.from("warband_members").insert(memberRows);
    if (insertError) throw insertError;
  }
  saveRoster();
  if (syncLine) syncLine.textContent = "Bande complète sauvegardée en ligne ✅ Tu peux la récupérer avec ton compte sur un autre PC.";
  showToast("✅ Bande sauvegardée en ligne. Tu peux la récupérer sur un autre PC avec ton compte.");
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

window.addEventListener("herocorp:profile", (event) => {
  Object.assign(profile, event.detail || {});
  renderProfile();
});

window.addEventListener("herocorp:auth-changed", async () => {
  rosterAuthUser = await getRosterAuthUser();
  await loadCloudRosters();
  if (document.body.classList.contains("band-index-page")) {
    renderBandIndex();
    await renderPublicBandIndex();
    return;
  }
  if (document.body.classList.contains("roster-page") && rosterAuthUser) {
    window.location.reload();
    return;
  }
  if (document.body.classList.contains("band-page")) {
    const current = rosterCollection.find((roster) => roster.id === state.id || roster.cloudWarbandId === state.cloudWarbandId);
    if (!current && !readOnlyMode) {
      window.location.href = "mordheim-ma-bande.html";
      return;
    }
    if (current) state = current;
  }
  if (document.body.classList.contains("roster-page") || document.body.classList.contains("band-page")) renderAll();
});

el("buy-equipment")?.addEventListener("click", buyEquipment);
el("validate-roster")?.addEventListener("click", async () => {
  rosterAuthUser = await getRosterAuthUser();
  if (!rosterAuthUser) {
    requireRosterLogin("Connecte-toi pour valider et sauvegarder ta bande.");
    return;
  }
  if (!state.raceConfirmed) {
    showToast("🛡️ Valide d'abord la race de ta bande.");
    return;
  }
  if (pendingRecruits.length && !confirmRecruits()) return;
  state.validated = true;
  saveRoster();
  try {
    if (el("sync-line")) el("sync-line").textContent = "Sauvegarde en ligne en cours...";
    await syncRosterToSupabase("sync-line");
    window.location.href = `mordheim-fiche-bande.html?band=${state.id}`;
  } catch (error) {
    if (el("sync-line")) el("sync-line").textContent = `Sauvegarde impossible : ${error.message}`;
  }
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
el("equipment-action-close")?.addEventListener("click", closeEquipmentActionModal);
el("equipment-action-remove")?.addEventListener("click", () => applyEquipmentAction("remove"));
el("equipment-action-store")?.addEventListener("click", () => applyEquipmentAction("store"));
el("equipment-action-sell")?.addEventListener("click", () => applyEquipmentAction("sell"));
el("equipment-action-modal")?.addEventListener("click", (event) => {
  if (event.target === el("equipment-action-modal")) closeEquipmentActionModal();
});
el("member-action-close")?.addEventListener("click", closeMemberActionModal);
el("member-action-restart")?.addEventListener("click", () => applyMemberAction("restart"));
el("member-action-dismiss")?.addEventListener("click", () => applyMemberAction("dismiss"));
el("member-action-dead")?.addEventListener("click", () => applyMemberAction("dead"));
el("member-action-modal")?.addEventListener("click", (event) => {
  if (event.target === el("member-action-modal")) closeMemberActionModal();
});
el("battle-close")?.addEventListener("click", closeBattleModal);
el("battle-save")?.addEventListener("click", saveBattleModal);
el("battle-modal")?.addEventListener("click", (event) => {
  if (event.target === el("battle-modal")) closeBattleModal();
});
el("treasure-close")?.addEventListener("click", closeTreasureModal);
el("treasure-save")?.addEventListener("click", saveTreasureModal);
el("treasure-modal")?.addEventListener("click", (event) => {
  if (event.target === el("treasure-modal")) closeTreasureModal();
});
el("trait-close")?.addEventListener("click", closeTraitModal);
el("trait-catalog")?.addEventListener("change", () => {
  const selected = findCatalogSkill(el("trait-catalog")?.value || "");
  if (!selected) return;
  if (el("trait-name")) el("trait-name").value = selected.name;
  if (el("trait-effect")) el("trait-effect").value = selected.effect;
});
el("trait-save")?.addEventListener("click", saveTraitModal);
el("trait-modal")?.addEventListener("click", (event) => {
  if (event.target === el("trait-modal")) closeTraitModal();
});
el("battle-history-close")?.addEventListener("click", closeBattleHistoryModal);
el("battle-history-modal")?.addEventListener("click", (event) => {
  if (event.target === el("battle-history-modal")) closeBattleHistoryModal();
});

async function initRosterPage() {
  rosterAuthUser = await getRosterAuthUser();
  await loadPublicRosterIfNeeded();
  if (document.body.classList.contains("band-index-page")) {
    await loadCloudRosters();
    renderBandIndex();
    await renderPublicBandIndex();
    return;
  }
  if (!readOnlyMode) {
    await loadCloudRosters();
    const requestedId = new URLSearchParams(window.location.search).get("band");
    const cloudState = rosterCollection.find((roster) => roster.id === requestedId);
    if (cloudState) state = cloudState;
  }
  renderAll();
}

initRosterPage();







