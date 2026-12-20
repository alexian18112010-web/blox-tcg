/* Blox TCG — données des cartes.
   Chaque carte est un jeu Roblox : PV, passif et deux attaques.
   Les statistiques (PV, attaques, passifs) sont rééquilibrées par
   tcg/tools/rebalance-cards.mjs : ne modifie pas les nombres à la main. */

const TCG_FAMILIES = {
  aventure: {
    name: "Aventure",
    color: "#F59E0B",
    soft: "#FEF3C7",
    ink: "#7C2D12",
    icon: "compass",
    blurb: "Explorer, sauter, ne jamais lâcher."
  },
  combat: {
    name: "Combat",
    color: "#EF4444",
    soft: "#FEE2E2",
    ink: "#7F1D1D",
    icon: "swords",
    blurb: "Viser juste avant l'autre."
  },
  survie: {
    name: "Survie",
    color: "#10B981",
    soft: "#D1FAE5",
    ink: "#064E3B",
    icon: "shield",
    blurb: "Tenir bon quand tout tombe."
  },
  horreur: {
    name: "Horreur",
    color: "#8B5CF6",
    soft: "#EDE9FE",
    ink: "#4C1D95",
    icon: "ghost",
    blurb: "Faire peur, surprendre, rattraper."
  },
  creatif: {
    name: "Créatif",
    color: "#0EA5E9",
    soft: "#E0F2FE",
    ink: "#0C4A6E",
    icon: "brush",
    blurb: "Construire et vivre à ta façon."
  },
  simu: {
    name: "Simulateur",
    color: "#EC4899",
    soft: "#FCE7F3",
    ink: "#831843",
    icon: "sparkles",
    blurb: "Farmer, récolter, devenir trop fort."
  }
};

const TCG_RARITIES = {
  commune: { name: "Commune", color: "#94A3B8", rank: 1 },
  rare: { name: "Rare", color: "#38BDF8", rank: 2 },
  epique: { name: "Épique", color: "#A855F7", rank: 3 },
  legendaire: { name: "Légendaire", color: "#F59E0B", rank: 4 },
  mythique: { name: "Mythique", color: "#F43F5E", rank: 5 },
  promo: { name: "Promo OG", color: "#2DD4BF", rank: 6 },
  admin: { name: "Admin", color: "#84CC16", rank: 7 }
};

/* Variantes de finition. Une carte peut tomber en Water, Fire, Diamond ou
   Rainbow. chance = probabilité sur 100 cartes ; rank = valeur de la finition. */
const TCG_VARIANTS = {
  water: {
    name: "Water",
    color: "#38BDF8",
    ink: "#0C4A6E",
    rank: 1,
    chance: 10,
    sell: 1.5,
    effect: "Soigne 4 PV à la fin de ton tour.",
    bonus: { regen: 4 }
  },
  fire: {
    name: "Fire",
    color: "#F97316",
    ink: "#7C2D12",
    rank: 2,
    chance: 10,
    sell: 1.75,
    effect: "+5 dégâts sur chaque attaque.",
    bonus: { power: 5 }
  },
  diamond: {
    name: "Diamond",
    color: "#A5F3FC",
    ink: "#155E75",
    rank: 3,
    chance: 4.5,
    sell: 2.5,
    effect: "Commence le combat avec 12 de bouclier.",
    bonus: { shield: 12 }
  },
  rainbow: {
    name: "Rainbow",
    color: "#C084FC",
    ink: "#4C1D95",
    rank: 4,
    chance: 1.5,
    sell: 4,
    effect: "+3 dégâts sur chaque attaque et soigne 3 PV par tour.",
    bonus: { power: 3, regen: 3 }
  }
};

/* Prix de base d'un doublon, avant la valeur de la finition. */
const TCG_CARD_PRICE = { commune: 5, rare: 15, epique: 35, legendaire: 90, mythique: 200, promo: 350, admin: 500 };

const TCG_SET = { code: "RA-01", name: "Série Lobby", total: 26 };

/* Les deux séries de cartes. Chaque carte a son numéro dans sa série ; les
   boosters et la collection les séparent. */
const TCG_SERIES = {
  1: { id: 1, code: "RA-01", name: "Série 1 · Lobby", short: "Série 1", total: 0, color: "#2F4BFF" },
  2: { id: 2, code: "RA-02", name: "Série 2 · Nouvelle vague", short: "Série 2", total: 0, color: "#7C3AED" },
  3: { id: 3, code: "AD-01", name: "Série Admin", short: "Admin", total: 0, color: "#65A30D" }
};

/* Les 26 cartes écrites à la main. Les cartes des jeux récents viennent de
   cards-web.js, généré par tcg/tools/make-cards.mjs et tcg/tools/add-cards.mjs
   depuis l'API de Roblox. */
const TCG_LOBBY_CARDS = [
  {
    no: "001",
    id: "adopt-me",
    name: "Adopt Me!",
    family: "creatif",
    rarity: "commune",
    hp: 96,
    tagline: "Adopte, soigne, régénère.",
    quote: "Un familier, c'est pour la vie.",
    passive: { key: "regen", value: 5, name: "Familier fidèle", text: "Soigne 5 PV à la fin de ton tour." },
    attacks: [
      { name: "Câlin de familier", cost: 1, power: 14, heal: 5 },
      { name: "Adoption express", cost: 2, power: 25, shield: 7 }
    ],
    art: { scene: "town", bg: ["#FFE8F2", "#FFC3DB"], accent: "#FF7AB6", skin: "#F3C29B", shirt: "#FF7AB6", pants: "#7C3AED", hair: "#5B3A2E", hat: "ears", prop: "pet", face: "happy" }
  },
  {
    no: "002",
    id: "brookhaven",
    name: "Brookhaven RP",
    family: "creatif",
    rarity: "commune",
    hp: 106,
    tagline: "La ville où tout peut arriver.",
    quote: "Ma maison, mes règles.",
    passive: { key: "shieldStart", value: 11, name: "Porte blindée", text: "Commence le combat avec 11 de bouclier." },
    attacks: [
      { name: "Klaxon", cost: 1, power: 16 },
      { name: "Renfort de police", cost: 2, power: 23, shield: 11 }
    ],
    art: { scene: "town", bg: ["#E0F2FE", "#A5DDFC"], accent: "#38BDF8", skin: "#C98B62", shirt: "#2F4BFF", pants: "#1E293B", hair: "#1B1B1B", hat: "cap", prop: "key", face: "chill" }
  },
  {
    no: "003",
    id: "pizza-place",
    name: "Work at a Pizza Place",
    family: "creatif",
    rarity: "commune",
    hp: 98,
    tagline: "Toujours chaud, jamais en retard.",
    quote: "Une pizza froide, c'est un crime.",
    passive: { key: "armor", value: 3, name: "Service rapide", text: "Subit 3 dégâts de moins sur chaque attaque." },
    attacks: [
      { name: "Pizza brûlante", cost: 1, power: 12, burn: [4, 2] },
      { name: "Livraison express", cost: 2, power: 30 }
    ],
    art: { scene: "pizza", bg: ["#FFF1E6", "#FFD0B5"], accent: "#FF5A3C", skin: "#8D5524", shirt: "#FF5A3C", pants: "#334155", hair: "#2B1B12", hat: "chef", prop: "pizza", face: "grin" }
  },
  {
    no: "004",
    id: "epic-minigames",
    name: "Epic Minigames",
    family: "aventure",
    rarity: "commune",
    hp: 93,
    tagline: "60 secondes pour tout changer.",
    quote: "Il reste 10 secondes. Cours !",
    passive: { key: "power", value: 4, name: "Chance du mini-jeu", text: "+4 dégâts sur chaque attaque." },
    attacks: [
      { name: "Sprint final", cost: 1, power: 13 },
      { name: "Dernier mini-jeu", cost: 2, power: 22, heal: 6 }
    ],
    art: { scene: "confetti", bg: ["#FFF7D6", "#FFE28A"], accent: "#FFD23F", skin: "#F3C29B", shirt: "#FFD23F", pants: "#2F4BFF", hair: "#7C3AED", hat: "party", prop: "balloon", face: "grin" }
  },
  {
    no: "005",
    id: "tower-of-hell",
    name: "Tower of Hell",
    family: "aventure",
    rarity: "rare",
    hp: 112,
    tagline: "Un saut de trop et c'est la chute.",
    quote: "Les plateformes ne pardonnent pas.",
    passive: { key: "armor", value: 3, name: "Agilité", text: "Subit 3 dégâts de moins sur chaque attaque." },
    attacks: [
      { name: "Saut de plateforme", cost: 1, power: 16 },
      { name: "Chute de 100 mètres", cost: 3, power: 36, shield: 12 }
    ],
    art: { scene: "obby", bg: ["#FFE4D6", "#FFAE93"], accent: "#FF6B35", skin: "#F3C29B", shirt: "#FF6B35", pants: "#0F172A", hair: "#111827", hat: "helmet", prop: "none", face: "scared" }
  },
  {
    no: "006",
    id: "jailbreak",
    name: "Jailbreak",
    family: "combat",
    rarity: "rare",
    hp: 98,
    tagline: "Le braquage parfait n'existe pas.",
    quote: "La police arrive dans 10 secondes.",
    passive: { key: "shieldStart", value: 6, name: "Évasion", text: "Commence le combat avec 6 de bouclier." },
    attacks: [
      { name: "Tir de pistolet", cost: 1, power: 14 },
      { name: "Braquage", cost: 2, power: 21, rage: 4 }
    ],
    art: { scene: "neon", bg: ["#1B2440", "#3B4A6B"], accent: "#F97316", skin: "#C98B62", shirt: "#F97316", pants: "#111827", hair: "#111827", hat: "beanie", prop: "key", face: "angry" }
  },
  {
    no: "007",
    id: "pet-simulator-99",
    name: "Pet Simulator 99",
    family: "simu",
    rarity: "rare",
    hp: 101,
    tagline: "Farm, fusionne, domine.",
    quote: "Ce pet vaut plus que ta maison.",
    passive: { key: "regen", value: 5, name: "Butin", text: "Soigne 5 PV à la fin de ton tour." },
    attacks: [
      { name: "Pet géant", cost: 1, power: 16 },
      { name: "Pluie de tix", cost: 2, power: 21, heal: 12 }
    ],
    art: { scene: "space", bg: ["#2A1A5E", "#5B21B6"], accent: "#FBBF24", skin: "#F9D5B5", shirt: "#A855F7", pants: "#312E81", hair: "#7C3AED", hat: "crown", prop: "coin", face: "happy" }
  },
  {
    no: "008",
    id: "natural-disaster",
    name: "Natural Disaster Survival",
    family: "survie",
    rarity: "rare",
    hp: 112,
    tagline: "Le volcan ne prévient pas.",
    quote: "Le sol tremble. Monte sur le toit.",
    passive: { key: "shieldStart", value: 18, name: "Abri", text: "Commence le combat avec 18 de bouclier." },
    attacks: [
      { name: "Secousse", cost: 1, power: 16, weaken: [5, 2] },
      { name: "Éruption", cost: 3, power: 48 }
    ],
    art: { scene: "storm", bg: ["#E2E8F0", "#8FA3BC"], accent: "#10B981", skin: "#C98B62", shirt: "#10B981", pants: "#334155", hair: "#1F2937", hat: "helmet", prop: "none", face: "scared" }
  },
  {
    no: "009",
    id: "da-hood",
    name: "Da Hood",
    family: "combat",
    rarity: "rare",
    hp: 111,
    tagline: "La rue ne pardonne pas.",
    quote: "Personne ne sort indemne du quartier.",
    passive: { key: "armor", value: 3, name: "Vie de rue", text: "Subit 3 dégâts de moins sur chaque attaque." },
    attacks: [
      { name: "Coup de poing", cost: 1, power: 20 },
      { name: "Tir à la hanche", cost: 2, power: 33 }
    ],
    art: { scene: "city", bg: ["#CBD5E1", "#64748B"], accent: "#F97316", skin: "#8D5524", shirt: "#334155", pants: "#1E293B", hair: "#111827", hat: "cap", prop: "none", face: "angry" }
  },
  {
    no: "010",
    id: "meepcity",
    name: "MeepCity",
    family: "creatif",
    rarity: "commune",
    hp: 106,
    tagline: "La ville la plus chill de Roblox.",
    quote: "La ville ne dort jamais.",
    passive: { key: "regen", value: 4, name: "Fête permanente", text: "Soigne 4 PV à la fin de ton tour." },
    attacks: [
      { name: "Plongeon à la piscine", cost: 1, power: 15, heal: 5 },
      { name: "Meep !", cost: 2, power: 31 }
    ],
    art: { scene: "pool", bg: ["#E0F7FA", "#7DD3FC"], accent: "#EC4899", skin: "#F3C29B", shirt: "#EC4899", pants: "#0EA5E9", hair: "#F59E0B", hat: "bunny", prop: "balloon", face: "grin" }
  },
  {
    no: "011",
    id: "fisch",
    name: "Fisch",
    family: "aventure",
    rarity: "rare",
    hp: 100,
    tagline: "Une ligne, un Mégalodon.",
    quote: "Il est plus gros que ta barque.",
    passive: { key: "power", value: 3, name: "Patience", text: "+3 dégâts sur chaque attaque." },
    attacks: [
      { name: "Lancer de ligne", cost: 1, power: 12, weaken: [3, 2] },
      { name: "Mégalodon", cost: 3, power: 28, life: true }
    ],
    art: { scene: "sea", bg: ["#DFF6FF", "#6EC9F2"], accent: "#0EA5E9", skin: "#F9D5B5", shirt: "#0EA5E9", pants: "#164E63", hair: "#1F2937", hat: "beanie", prop: "rod", face: "chill" }
  },
  {
    no: "012",
    id: "royale-high",
    name: "Royale High",
    family: "creatif",
    rarity: "rare",
    hp: 109,
    tagline: "Le bal des couronnes.",
    quote: "La couronne se mérite.",
    passive: { key: "armor", value: 3, name: "Étiquette", text: "Subit 3 dégâts de moins sur chaque attaque." },
    attacks: [
      { name: "Charme de sirène", cost: 1, power: 14, weaken: [5, 2] },
      { name: "Diadème éclatant", cost: 3, power: 37, heal: 8 }
    ],
    art: { scene: "runway", bg: ["#FDF2F8", "#F9A8D4"], accent: "#F472B6", skin: "#F3C29B", shirt: "#F472B6", pants: "#9D174D", hair: "#7C3AED", hat: "crown", prop: "none", face: "happy" }
  },
  {
    no: "013",
    id: "bee-swarm",
    name: "Bee Swarm Simulator",
    family: "simu",
    rarity: "epique",
    hp: 105,
    tagline: "BZZZ. Toute la ruche arrive.",
    quote: "Chaque fleur cache une abeille.",
    passive: { key: "power", value: 5, name: "Essaim", text: "+5 dégâts sur chaque attaque." },
    attacks: [
      { name: "Nuée d'abeilles", cost: 2, power: 24, burn: [3, 2] },
      { name: "Miel réparateur", cost: 1, power: 0, heal: 10 }
    ],
    art: { scene: "garden", bg: ["#FEF9C3", "#FBD34D"], accent: "#FACC15", skin: "#F9D5B5", shirt: "#FACC15", pants: "#1F2937", hair: "#B45309", hat: "antennae", prop: "bee", face: "happy" }
  },
  {
    no: "014",
    id: "rainbow-friends",
    name: "Rainbow Friends",
    family: "horreur",
    rarity: "epique",
    hp: 116,
    tagline: "Ils veulent juste jouer avec toi.",
    quote: "On joue à cache-cache. Tu te caches.",
    passive: { key: "armor", value: 2, name: "Camouflage", text: "Subit 2 dégâts de moins sur chaque attaque." },
    attacks: [
      { name: "Câlin bleu", cost: 2, power: 29, life: true },
      { name: "Embuscade", cost: 3, power: 43 }
    ],
    art: { scene: "horror", bg: ["#1E1B4B", "#312E81"], accent: "#60A5FA", skin: "#60A5FA", shirt: "#3B82F6", pants: "#1E3A8A", hair: "#1E40AF", hat: "none", prop: "none", face: "monster" }
  },
  {
    no: "015",
    id: "shindo-life",
    name: "Shindo Life",
    family: "combat",
    rarity: "epique",
    hp: 105,
    tagline: "Un ninja ne recule jamais.",
    quote: "Ton chakra est encore trop faible.",
    passive: { key: "regen", value: 4, name: "Chakra", text: "Soigne 4 PV à la fin de ton tour." },
    attacks: [
      { name: "Rasengan", cost: 2, power: 25 },
      { name: "Mode démon", cost: 3, power: 25, rage: 8 }
    ],
    art: { scene: "temple", bg: ["#DCFCE7", "#86EFAC"], accent: "#16A34A", skin: "#F3C29B", shirt: "#0F172A", pants: "#111827", hair: "#111827", hat: "hood", prop: "sword", face: "angry" }
  },
  {
    no: "016",
    id: "arsenal",
    name: "Arsenal",
    family: "combat",
    rarity: "epique",
    hp: 107,
    tagline: "Un clic, une tête.",
    quote: "Un tir, une tête.",
    passive: { key: "power", value: 5, name: "Précision", text: "+5 dégâts sur chaque attaque." },
    attacks: [
      { name: "Headshot", cost: 2, power: 32 },
      { name: "Rafale", cost: 3, power: 33, burn: [3, 2] }
    ],
    art: { scene: "neon", bg: ["#1E293B", "#475569"], accent: "#EF4444", skin: "#C98B62", shirt: "#EF4444", pants: "#0F172A", hair: "#111827", hat: "cap", prop: "none", face: "chill" }
  },
  {
    no: "017",
    id: "dress-to-impress",
    name: "Dress to Impress",
    family: "creatif",
    rarity: "epique",
    hp: 114,
    tagline: "Le podium n'attend personne.",
    quote: "Le podium n'attend pas.",
    passive: { key: "shieldStart", value: 13, name: "Style", text: "Commence le combat avec 13 de bouclier." },
    attacks: [
      { name: "Passerelle", cost: 1, power: 12, rage: 4 },
      { name: "Look légendaire", cost: 3, power: 34, shield: 16 }
    ],
    art: { scene: "runway", bg: ["#FAE8FF", "#EBA8F5"], accent: "#E879F9", skin: "#8D5524", shirt: "#E879F9", pants: "#7E22CE", hair: "#3B0764", hat: "halo", prop: "flower", face: "happy" }
  },
  {
    no: "018",
    id: "piggy",
    name: "Piggy",
    family: "horreur",
    rarity: "epique",
    hp: 118,
    tagline: "Elle arrive. Cours.",
    quote: "Il n'y a rien derrière toi. Vraiment.",
    passive: { key: "armor", value: 2, name: "Poursuite", text: "Subit 2 dégâts de moins sur chaque attaque." },
    attacks: [
      { name: "Coup de batte", cost: 2, power: 34 },
      { name: "COURSE !", cost: 3, power: 38, weaken: [6, 2] }
    ],
    art: { scene: "horror", bg: ["#241436", "#4C1D95"], accent: "#F472B6", skin: "#F9A8D4", shirt: "#7C3AED", pants: "#1E1B4B", hair: "#F472B6", hat: "pig", prop: "bat", face: "angry" }
  },
  {
    no: "019",
    id: "doors",
    name: "Doors",
    family: "horreur",
    rarity: "legendaire",
    hp: 124,
    tagline: "La prochaine porte est la bonne.",
    quote: "Ne regarde pas derrière la porte.",
    passive: { key: "shieldStart", value: 19, name: "Sixième sens", text: "Commence le combat avec 19 de bouclier." },
    attacks: [
      { name: "Lampe torche", cost: 1, power: 14, weaken: [5, 2] },
      { name: "RUSH", cost: 3, power: 54 }
    ],
    art: { scene: "horror", bg: ["#0F172A", "#28354D"], accent: "#2DD4BF", skin: "#C98B62", shirt: "#0F766E", pants: "#134E4A", hair: "#1F2937", hat: "cap", prop: "flashlight", face: "scared" }
  },
  {
    no: "020",
    id: "murder-mystery-2",
    name: "Murder Mystery 2",
    family: "combat",
    rarity: "legendaire",
    hp: 124,
    tagline: "Le détective a déjà compris.",
    quote: "Le détective sait qui a menti.",
    passive: { key: "armor", value: 3, name: "Détective", text: "Subit 3 dégâts de moins sur chaque attaque." },
    attacks: [
      { name: "Couteau lancé", cost: 2, power: 35 },
      { name: "Preuve accablante", cost: 3, power: 42, weaken: [7, 2] }
    ],
    art: { scene: "mansion", bg: ["#1E1B4B", "#4C1D95"], accent: "#FBBF24", skin: "#F3C29B", shirt: "#111827", pants: "#1E293B", hair: "#111827", hat: "tophat", prop: "knife", face: "chill" }
  },
  {
    no: "021",
    id: "phantom-forces",
    name: "Phantom Forces",
    family: "combat",
    rarity: "legendaire",
    hp: 119,
    tagline: "Le champ de bataille est ouvert.",
    quote: "Le champ de bataille ne dort pas.",
    passive: { key: "power", value: 5, name: "Vétéran", text: "+5 dégâts sur chaque attaque." },
    attacks: [
      { name: "Tir de précision", cost: 2, power: 34 },
      { name: "Frappe aérienne", cost: 4, power: 53 }
    ],
    art: { scene: "storm", bg: ["#334155", "#64748B"], accent: "#F59E0B", skin: "#C98B62", shirt: "#4B5563", pants: "#1F2937", hair: "#111827", hat: "helmet", prop: "none", face: "angry" }
  },
  {
    no: "022",
    id: "blox-fruits",
    name: "Blox Fruits",
    family: "aventure",
    rarity: "mythique",
    hp: 128,
    tagline: "Le fruit du démon a choisi son porteur.",
    quote: "Un fruit, un destin.",
    passive: { key: "power", value: 5, name: "Éveil", text: "+5 dégâts sur chaque attaque." },
    attacks: [
      { name: "Poing du Gear", cost: 2, power: 34 },
      { name: "Éveil du Fruit", cost: 4, power: 52, burn: [5, 2] }
    ],
    art: { scene: "sea", bg: ["#FFF1E0", "#FFC48A"], accent: "#F97316", skin: "#F3C29B", shirt: "#F97316", pants: "#1E293B", hair: "#1B1B1B", hat: "pirate", prop: "sword", face: "grin" }
  },
  {
    no: "023",
    id: "all-star-tower-defense",
    name: "All Star Tower Defense",
    family: "aventure",
    rarity: "legendaire",
    hp: 124,
    tagline: "Place tes unités, gagne la vague.",
    quote: "Une bonne unité change tout.",
    passive: { key: "power", value: 5, name: "Placement", text: "+5 dégâts sur chaque attaque." },
    attacks: [
      { name: "Unité de soutien", cost: 1, power: 16, heal: 10 },
      { name: "Ultime du portail", cost: 4, power: 61 }
    ],
    art: { scene: "portal", bg: ["#1E1B4B", "#4F46E5"], accent: "#FBBF24", skin: "#F9D5B5", shirt: "#6366F1", pants: "#312E81", hair: "#E2E8F0", hat: "halo", prop: "orb", face: "chill" }
  },
  {
    no: "024",
    id: "sols-rng",
    name: "Sol's RNG",
    family: "simu",
    rarity: "mythique",
    hp: 130,
    tagline: "Tu ne vas pas croire ta chance.",
    quote: "Une chance sur un million.",
    passive: { key: "power", value: 9, name: "1 sur 1 000 000", text: "+9 dégâts sur chaque attaque." },
    attacks: [
      { name: "Re-roll", cost: 1, power: 10, heal: 8 },
      { name: "Aura transcendantale", cost: 3, power: 51, pierce: true }
    ],
    art: { scene: "space", bg: ["#0B1026", "#2E1065"], accent: "#22D3EE", skin: "#F9D5B5", shirt: "#0EA5E9", pants: "#0C4A6E", hair: "#67E8F9", hat: "none", prop: "orb", face: "glow" }
  },
  {
    no: "025",
    id: "grow-a-garden",
    name: "Grow a Garden",
    family: "simu",
    rarity: "mythique",
    hp: 123,
    tagline: "Une graine, un empire.",
    quote: "Une graine suffit à tout changer.",
    passive: { key: "regen", value: 4, name: "Récolte", text: "Soigne 4 PV à la fin de ton tour." },
    attacks: [
      { name: "Récolte dorée", cost: 2, power: 25, heal: 9 },
      { name: "Mutation divine", cost: 3, power: 42, rage: 6 }
    ],
    art: { scene: "garden", bg: ["#ECFCCB", "#7DD87D"], accent: "#65A30D", skin: "#8D5524", shirt: "#84CC16", pants: "#3F6212", hair: "#3B2A1A", hat: "straw", prop: "flower", face: "happy" }
  },
  {
    no: "026",
    id: "steal-a-brainrot",
    name: "Steal a Brainrot",
    family: "simu",
    rarity: "legendaire",
    hp: 123,
    tagline: "Vole le brainrot, protège ta base.",
    quote: "Ce brainrot est à moi.",
    passive: { key: "shieldStart", value: 12, name: "Base blindée", text: "Commence le combat avec 12 de bouclier." },
    attacks: [
      { name: "Brainrot volé", cost: 1, power: 13, rage: 2 },
      { name: "Défense de la base", cost: 2, power: 30, shield: 15 }
    ],
    art: { scene: "lab", bg: ["#CFFAFE", "#4DD0E1"], accent: "#0891B2", skin: "#F3C29B", shirt: "#22D3EE", pants: "#164E63", hair: "#F59E0B", hat: "helmet", prop: "pet", face: "grin" }
  }
];

/* Les 6 cartes promo « OG » : les jeux classiques de Roblox en version
   collector. Chacune porte le même nom que sa carte de base, qui existe
   toujours : ce sont deux cartes différentes, interdites dans la même équipe.
   Elles sortent dans les boosters et remplacent une carte dans chaque god pack. */
const TCG_PROMO_CARDS = [
  {
    no: "177",
    id: "promo-pizza-place",
    name: "Work at a Pizza Place",
    family: "creatif",
    rarity: "promo",
    hp: 122,
    tagline: "La recette originale, version collector.",
    quote: "La toute première pizza ne se rate pas.",
    passive: { key: "armor", value: 5, name: "Four d'origine", text: "Subit 5 dégâts de moins sur chaque attaque." },
    attacks: [
      { name: "Pizza OG", cost: 1, power: 26, burn: [9, 3] },
      { name: "Livraison express", cost: 2, power: 37, heal: 10 }
    ],
    art: { scene: "pizza", bg: ["#FFE8CC", "#FFB27A"], accent: "#FF3D00", skin: "#8D5524", shirt: "#FF3D00", pants: "#1E293B", hair: "#2B1B12", hat: "chef", prop: "pizza", face: "grin" }
  },
  {
    no: "178",
    id: "promo-natural-disaster",
    name: "Natural Disaster Survival",
    family: "survie",
    rarity: "promo",
    hp: 122,
    tagline: "Le classique des catastrophes, en édition collector.",
    quote: "Le toit tient toujours. Lui.",
    passive: { key: "aura", value: 2, name: "Intempéries", text: "Inflige 2 dégâts à la carte adverse à la fin de ton tour." },
    attacks: [
      { name: "Secousse", cost: 1, power: 27, weaken: [9, 3] },
      { name: "Éruption", cost: 3, power: 38, burn: [7, 2] }
    ],
    art: { scene: "storm", bg: ["#DBEAFE", "#64748B"], accent: "#F97316", skin: "#C98B62", shirt: "#16A34A", pants: "#334155", hair: "#1F2937", hat: "helmet", prop: "none", face: "scared" }
  },
  {
    no: "179",
    id: "promo-epic-minigames",
    name: "Epic Minigames",
    family: "aventure",
    rarity: "promo",
    hp: 123,
    tagline: "Soixante secondes, version collector.",
    quote: "Il reste 5 secondes. Cours !",
    passive: { key: "power", value: 10, name: "Chance du mini-jeu", text: "+10 dégâts sur chaque attaque." },
    attacks: [
      { name: "Sprint final", cost: 1, power: 38 },
      { name: "Dernier mini-jeu", cost: 2, power: 6, double: true }
    ],
    art: { scene: "confetti", bg: ["#FFF3C4", "#FFD166"], accent: "#FFB703", skin: "#F3C29B", shirt: "#FFD23F", pants: "#2F4BFF", hair: "#7C3AED", hat: "party", prop: "balloon", face: "grin" }
  },
  {
    no: "180",
    id: "promo-meepcity",
    name: "MeepCity",
    family: "creatif",
    rarity: "promo",
    hp: 135,
    tagline: "La première ville chill de Roblox.",
    quote: "Bienvenue à MeepCity, direction la piscine.",
    passive: { key: "regen", value: 7, name: "Fête d'origine", text: "Soigne 7 PV à la fin de ton tour." },
    attacks: [
      { name: "Plongeon OG", cost: 1, power: 18, heal: 7 },
      { name: "Meep !", cost: 2, power: 37, shield: 9 }
    ],
    art: { scene: "pool", bg: ["#DBEAFE", "#38BDF8"], accent: "#EC4899", skin: "#F3C29B", shirt: "#EC4899", pants: "#0EA5E9", hair: "#F59E0B", hat: "bunny", prop: "balloon", face: "grin" }
  },
  {
    no: "181",
    id: "promo-jailbreak",
    name: "Jailbreak",
    family: "combat",
    rarity: "promo",
    hp: 125,
    tagline: "Le braquage le plus classique.",
    quote: "La police arrive dans 10 secondes. Encore.",
    passive: { key: "shieldStart", value: 12, name: "Évasion", text: "Commence le combat avec 12 de bouclier." },
    attacks: [
      { name: "Tir de pistolet", cost: 1, power: 18 },
      { name: "Braquage OG", cost: 2, power: 29, rage: 6 }
    ],
    art: { scene: "neon", bg: ["#1E293B", "#475569"], accent: "#F97316", skin: "#C98B62", shirt: "#F97316", pants: "#111827", hair: "#111827", hat: "beanie", prop: "key", face: "angry" }
  },
  {
    no: "182",
    id: "promo-murder-mystery-2",
    name: "Murder Mystery 2",
    family: "combat",
    rarity: "promo",
    hp: 135,
    tagline: "Le détective a déjà tout vu.",
    quote: "Le détective sait qui a menti. Encore une fois.",
    passive: { key: "armor", value: 5, name: "Détective", text: "Subit 5 dégâts de moins sur chaque attaque." },
    attacks: [
      { name: "Couteau lancé", cost: 2, power: 39 },
      { name: "Preuve accablante", cost: 3, power: 49, weaken: [9, 2] }
    ],
    art: { scene: "mansion", bg: ["#1E1B4B", "#4C1D95"], accent: "#FBBF24", skin: "#F3C29B", shirt: "#111827", pants: "#1E293B", hair: "#111827", hat: "tophat", prop: "knife", face: "chill" }
  }
];

/* Les 3 cartes Admin : elles ne sortent dans aucun booster et ne sont pas
   disponibles pour les joueurs. Chaque compte administrateur les reçoit
   automatiquement dans sa collection (voir grantAdminCards dans server.js). */
const TCG_ADMIN_CARDS = [
  {
    no: "A01",
    id: "admin-builderman",
    name: "Builderman",
    series: 3,
    adminOnly: true,
    family: "creatif",
    rarity: "admin",
    hp: 185,
    tagline: "Le compte qui construit Roblox depuis le premier jour.",
    quote: "Un bloc à la fois.",
    passive: { key: "shieldStart", value: 15, name: "Accès admin", text: "Commence le combat avec 15 de bouclier." },
    attacks: [
      { name: "Mur de briques", cost: 1, power: 29 },
      { name: "Message de bienvenue", cost: 2, power: 46, shield: 14, maxHp: 14 }
    ],
    art: { scene: "town", bg: ["#ECFCCB", "#BEF264"], accent: "#65A30D", skin: "#F3C29B", shirt: "#1F2937", pants: "#0F172A", hair: "#1B1B1B", hat: "cap", prop: "key", face: "grin" }
  },
  {
    no: "A02",
    id: "admin-roblox-studio",
    name: "Roblox Studio",
    series: 3,
    adminOnly: true,
    family: "creatif",
    rarity: "admin",
    hp: 185,
    tagline: "L'atelier secret où naissent les jeux.",
    quote: "Publie, teste, recommence.",
    passive: { key: "regen", value: 5, name: "Sauvegarde auto", text: "Soigne 5 PV à la fin de ton tour." },
    attacks: [
      { name: "Script parfait", cost: 2, power: 34, rage: 9 },
      { name: "Test en ligne", cost: 2, power: 50, pierce: true }
    ],
    art: { scene: "lab", bg: ["#E0F2FE", "#93C5FD"], accent: "#2F4BFF", skin: "#F9D5B5", shirt: "#2F4BFF", pants: "#1E293B", hair: "#1F2937", hat: "beanie", prop: "orb", face: "glow" }
  },
  {
    no: "A03",
    id: "admin-blox-tcg",
    name: "Blox TCG",
    series: 3,
    adminOnly: true,
    family: "simu",
    rarity: "admin",
    hp: 185,
    tagline: "Le jeu de cartes qui collectionne les jeux.",
    quote: "Une carte, mille parties.",
    passive: { key: "lifesteal", value: 21, name: "Vol de vie", text: "Récupère 21 % des dégâts qu'elle inflige." },
    attacks: [
      { name: "Tirage légendaire", cost: 1, power: 21, burn: [8, 3] },
      { name: "Légende des séries", cost: 4, power: 63, rage: 12 }
    ],
    art: { scene: "confetti", bg: ["#1E1B4B", "#4C1D95"], accent: "#B8F14A", skin: "#F3C29B", shirt: "#B8F14A", pants: "#111827", hair: "#7C3AED", hat: "crown", prop: "coin", face: "happy" }
  }
];

const TCG_WEB_CARDS = (typeof module === "object" && typeof require === "function")
  ? require("./cards-web.js").TCG_WEB_CARDS
  : (typeof globalThis !== "undefined" && globalThis.TCG_WEB_CARDS) || [];

const TCG_SERIES2_RAW = (typeof module === "object" && typeof require === "function")
  ? require("./cards-series2.js").TCG_SERIES2_CARDS
  : (typeof globalThis !== "undefined" && globalThis.TCG_SERIES2_CARDS) || [];

function tcgTagSeries(list, series) {
  return list.map((card) => (card.series === series ? card : Object.assign({}, card, { series })));
}

const TCG_SERIES1_CARDS = tcgTagSeries(TCG_LOBBY_CARDS.concat(TCG_WEB_CARDS, TCG_PROMO_CARDS), 1);
const TCG_SERIES2_CARDS = tcgTagSeries(TCG_SERIES2_RAW, 2);
TCG_SERIES[1].total = TCG_SERIES1_CARDS.length;
TCG_SERIES[2].total = TCG_SERIES2_CARDS.length;
TCG_SERIES[3].total = TCG_ADMIN_CARDS.length;

/* TCG_CARDS ne contient que les cartes jouables obtenables (boosters) ;
   les cartes Admin vivent à part et ne rejoignent la collection et le
   catalogue que pour un compte administrateur. */
const TCG_CARDS = TCG_SERIES1_CARDS.concat(TCG_SERIES2_CARDS);
const TCG_ALL_CARDS = TCG_CARDS.concat(TCG_ADMIN_CARDS);
TCG_SET.total = TCG_CARDS.length;

const TCG_BY_ID = Object.fromEntries(TCG_ALL_CARDS.map((card) => [card.id, card]));

function tcgSeries(card) {
  return TCG_SERIES[(card && card.series) || 1] || TCG_SERIES[1];
}

function tcgSeriesCards(series) {
  if (series === "all") return TCG_CARDS.slice();
  if (Number(series) === 3) return TCG_ADMIN_CARDS.slice();
  const id = Number(series) === 2 ? 2 : 1;
  return TCG_CARDS.filter((card) => card.series === id);
}

/* Texte des effets, généré depuis les données pour rester cohérent. */
function tcgEffectParts(attack) {
  const parts = [];
  if (attack.heal) parts.push({ tag: "+" + attack.heal + " PV", long: "Soigne " + attack.heal + " PV." });
  if (attack.shield) parts.push({ tag: "Bouclier " + attack.shield, long: "Gagne " + attack.shield + " de bouclier." });
  if (attack.maxHp) parts.push({ tag: "+" + attack.maxHp + " PV max", long: "Augmente ses PV max de " + attack.maxHp + " et récupère autant de PV." });
  if (attack.burn) parts.push({ tag: "Brûlure " + attack.burn[0] + "×" + attack.burn[1], long: "Brûle la cible : " + attack.burn[0] + " dégâts pendant " + attack.burn[1] + " tours." });
  if (attack.weaken) parts.push({ tag: "−" + attack.weaken[0] + " ATQ", long: "Affaiblit la cible : −" + attack.weaken[0] + " dégâts pendant " + attack.weaken[1] + " tours." });
  if (attack.double) parts.push({ tag: "×2/tour (max ×8)", long: "Double ses dégâts à chaque tour écoulé dans le combat, jusqu'à ×8." });
  if (attack.rage) parts.push({ tag: "+" + attack.rage + " rage", long: "Gagne +" + attack.rage + " dégâts pour le reste du combat." });
  if (attack.life) parts.push({ tag: "Vole 50 %", long: "Récupère la moitié des dégâts infligés." });
  if (attack.pierce) parts.push({ tag: "Perce-bouclier", long: "Ignore le bouclier de la cible." });
  return parts;
}

function tcgAttackText(attack) {
  const parts = tcgEffectParts(attack).map((p) => p.long);
  if (!attack.power) parts.unshift("Aucun dégât direct.");
  return parts.length ? parts.join(" ") : "Dégâts purs.";
}

if (typeof module === "object" && module.exports) {
  module.exports = {
    TCG_FAMILIES,
    TCG_RARITIES,
    TCG_VARIANTS,
    TCG_CARD_PRICE,
    TCG_SET,
    TCG_SERIES,
    TCG_SERIES1_CARDS,
    TCG_SERIES2_CARDS,
    TCG_ADMIN_CARDS,
    TCG_CARDS,
    TCG_ALL_CARDS,
    TCG_BY_ID,
    tcgSeries,
    tcgSeriesCards,
    tcgEffectParts,
    tcgAttackText
  };
}
