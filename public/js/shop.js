/**
 * Catalogue de la boutique, partagé par la page et le serveur.
 * Règle : rien ne fait gagner. Seulement des choses qui se voient (cadres, couleurs, badges, titres, réactions, cartes).
 * Le prix vient de la rareté ; le serveur le recalcule toujours lui-même.
 * Pas d'emoji : des icônes SVG dessinées ici, identiques sur tous les téléphones.
 */

export const RARITY = {
  courant: { label: "Courant", price: 200 },
  rare: { label: "Rare", price: 800 },
  epique: { label: "Épique", price: 2000 },
  legendaire: { label: "Légendaire", price: 5000 },
};

/* ---------- Icônes (viewBox 0 0 24 24, en couleur) ---------- */

const FLAG_RDC = `<rect x="1" y="4" width="22" height="16" rx="2" fill="#007fff"/><path d="M1 17.5 20.5 4H23v2.5L3.5 20H1z" fill="#f7d618"/><path d="M1 19 22.2 4.3l.8 1.2L1.8 20z" fill="#ce1021"/><path d="m6 6.2.7 1.5 1.6.1-1.2 1.1.4 1.6L6 9.6l-1.5.9.4-1.6-1.2-1.1 1.6-.1z" fill="#f7d618"/>`;

export const ICONS = {
  etoile: `<path d="m12 2.5 2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5-4.9-4.5 6.6-.8z" fill="#f2c14e" stroke="#b8860b" stroke-width=".8" stroke-linejoin="round"/>`,
  couronne: `<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5z" fill="#f2c14e" stroke="#b8860b" stroke-width=".8" stroke-linejoin="round"/><rect x="5" y="18.5" width="14" height="2.5" rx="1" fill="#d9a520"/>`,
  diamant: `<path d="M6 4h12l4 5-10 12L2 9z" fill="#7fd3ff" stroke="#2a8ed1" stroke-width=".8" stroke-linejoin="round"/><path d="M2 9h20M9 4l3 17 3-17" fill="none" stroke="#2a8ed1" stroke-width=".7"/>`,
  flamme: `<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-9z" fill="#ff7a1a"/><path d="M12 12c.5 2 3 3 3 5.5a3 3 0 0 1-6 0c0-1.6 1.2-2.7 1.8-3.2.1 1 .6 1.6 1.2 1.6 0-1.5-.5-2.6 0-3.9z" fill="#ffd23f"/>`,
  eclair: `<path d="M13.5 2 5 13.5h6L9.5 22 19 9.5h-6z" fill="#ffd23f" stroke="#c99400" stroke-width=".8" stroke-linejoin="round"/>`,
  bouclier: `<path d="M12 2.5 4 5.5v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10v-6z" fill="#2f6fed"/><path d="m8.3 12 2.6 2.6 4.9-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  trophee: `<path d="M7 3h10v5a5 5 0 0 1-10 0z" fill="#f2c14e"/><path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4" fill="none" stroke="#d9a520" stroke-width="1.6"/><path d="M10.5 13h3v3.5h-3z" fill="#d9a520"/><rect x="7.5" y="16.5" width="9" height="3.5" rx="1" fill="#b8860b"/>`,
  coeur: `<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" fill="#e23d3d"/>`,
  leopard: `<ellipse cx="12" cy="15.5" rx="4.6" ry="4" fill="#c98a2b"/><ellipse cx="6" cy="10" rx="2" ry="2.6" fill="#c98a2b"/><ellipse cx="18" cy="10" rx="2" ry="2.6" fill="#c98a2b"/><ellipse cx="9.3" cy="6" rx="1.9" ry="2.5" fill="#c98a2b"/><ellipse cx="14.7" cy="6" rx="1.9" ry="2.5" fill="#c98a2b"/><circle cx="10.5" cy="15" r=".9" fill="#5a3a10"/><circle cx="13.6" cy="16.3" r=".8" fill="#5a3a10"/>`,
  note: `<path d="M9 17.5V5l11-2v12" fill="none" stroke="#9b59ff" stroke-width="2"/><ellipse cx="6.5" cy="17.5" rx="3" ry="2.4" fill="#9b59ff"/><ellipse cx="17.5" cy="15" rx="3" ry="2.4" fill="#9b59ff"/>`,
  ballon: `<circle cx="12" cy="12" r="9.5" fill="#fff" stroke="#1a1a1a" stroke-width="1"/><path d="m12 7.5 3.4 2.5-1.3 4h-4.2l-1.3-4z" fill="#1a1a1a"/><path d="M12 7.5V3M15.4 10l4-1.5M14.1 14l2.6 3.6M9.9 14l-2.6 3.6M8.6 10l-4-1.5" stroke="#1a1a1a" stroke-width="1"/>`,
  tambour: `<ellipse cx="12" cy="7" rx="8" ry="3" fill="#e8c890" stroke="#7a4a1a" stroke-width=".8"/><path d="M4 7v9c0 1.7 3.6 3 8 3s8-1.3 8-3V7c0 1.7-3.6 3-8 3S4 8.7 4 7z" fill="#a0522d"/><path d="M5 9l3 9M10 10l2 9M15 10l-1 9M19 9l-3 9" stroke="#f2c14e" stroke-width=".8"/>`,
  fete: `<path d="M3 21 8 8l8 8z" fill="#f2c14e"/><path d="M5.5 15 8 8l3 3" fill="#e23d3d"/><circle cx="16" cy="5" r="1.3" fill="#2f6fed"/><circle cx="20" cy="9" r="1.1" fill="#1f9d57"/><circle cx="13" cy="3.5" r="1" fill="#e5609a"/><path d="M17 12.5c1.2-.8 2.4-.8 3.5 0M11 6.5c.8-1.2.8-2.4 0-3.5" fill="none" stroke="#9b59ff" stroke-width="1.4" stroke-linecap="round"/>`,
  drapeau: FLAG_RDC,
  pouce: `<path d="M8 10.5h-3v10h3zM8 10.5l4-7c1.4 0 2.4 1.2 2 2.6L13 10h5.5a2 2 0 0 1 2 2.4l-1.3 6.4a2 2 0 0 1-2 1.7H8z" fill="#f2c14e" stroke="#b8860b" stroke-width=".8" stroke-linejoin="round"/>`,
  fusee: `<path d="M12 2c3 2 5 6 4 11l-4 3-4-3c-1-5 1-9 4-11z" fill="#e8ecf2" stroke="#6f7d8c" stroke-width=".8"/><circle cx="12" cy="8.5" r="1.8" fill="#2a8ed1"/><path d="M8 13l-3 3 1 3 3-2M16 13l3 3-1 3-3-2" fill="#e23d3d"/><path d="M10.5 17.5 12 22l1.5-4.5" fill="#ff7a1a"/>`,
};

export function iconSvg(name, cls = "icon") {
  const body = ICONS[name];
  return body ? `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>` : "";
}

/** Une réaction achetée s'écrit « r:nom » (ex. « r:ballon ») ; celles de base restent des emoji. */
export function reactionIcon(id, cls = "icon") {
  return typeof id === "string" && id.startsWith("r:") ? iconSvg(id.slice(2), cls) : "";
}

/* ---------- Le catalogue ---------- */

export const SHOP_KINDS = [
  ["frame", "Cadres"],
  ["pen", "Couleurs"],
  ["badge", "Badges"],
  ["card", "Cartes"],
  ["pack", "Packs RDC"],
];

/** Couleurs de stylo achetables (contraste ≥ 3 sur la feuille). */
export const SHOP_PENS = {
  green: "#1f9d57",
  orange: "#e0650f",
  purple: "#7b3ff2",
  turquoise: "#0f9a9a",
  framboise: "#d6336c",
  bordeaux: "#7a1f3d",
  foret: "#1e6b3a",
  ciel: "#2a8ed1",
  or: "#b07d10",
  argent: "#6f7d8c",
};

/** Fonds de carte de joueur. */
const CARDS = {
  nuit: "linear-gradient(135deg, #14213d, #1f3b73)",
  or: "linear-gradient(135deg, #5a4210, #a8791c)",
  foret: "linear-gradient(135deg, #0f3d24, #1e6b3a)",
  ocean: "linear-gradient(135deg, #0b3a5a, #0f9a9a)",
  soleil: "linear-gradient(135deg, #7a1f3d, #e0650f)",
  congo: "linear-gradient(135deg, #005fbf 0 55%, #f7d618 55% 60%, #ce1021 60% 72%, #f7d618 72% 77%, #005fbf 77%)",
  leopard: "radial-gradient(circle at 20% 30%, #5a3a10 0 6%, transparent 7%), radial-gradient(circle at 65% 60%, #5a3a10 0 5%, transparent 6%), radial-gradient(circle at 80% 20%, #5a3a10 0 4%, transparent 5%), linear-gradient(135deg, #9a6a20, #c98a2b)",
  kinshasa: "linear-gradient(135deg, #3d1a0f, #b8452a 60%, #f2a33a)",
};

export const SHOP_ITEMS = [
  // Cadres d'avatar
  { id: "frame-vert", kind: "frame", name: "Cadre vert", rarity: "courant", ring: "#1f9d57" },
  { id: "frame-ciel", kind: "frame", name: "Cadre bleu ciel", rarity: "courant", ring: "#2a8ed1" },
  { id: "frame-rouge", kind: "frame", name: "Cadre rouge", rarity: "courant", ring: "#e23d3d" },
  { id: "frame-violet", kind: "frame", name: "Cadre violet", rarity: "courant", ring: "#7b3ff2" },
  { id: "frame-orange", kind: "frame", name: "Cadre orange", rarity: "courant", ring: "#e0650f" },
  { id: "frame-turquoise", kind: "frame", name: "Cadre turquoise", rarity: "courant", ring: "#0f9a9a" },
  { id: "frame-rose", kind: "frame", name: "Cadre rose", rarity: "rare", ring: "#e5609a" },
  { id: "frame-blanc", kind: "frame", name: "Cadre blanc", rarity: "rare", ring: "#f4f6f8" },
  { id: "frame-bronze", kind: "frame", name: "Cadre bronze", rarity: "rare", ring: "#b8763a" },
  { id: "frame-argent", kind: "frame", name: "Cadre argent", rarity: "epique", ring: "#c9d1db" },
  { id: "frame-feu", kind: "frame", name: "Cadre feu", rarity: "epique", ring: "#ff5a1f", glow: true },
  { id: "frame-or", kind: "frame", name: "Cadre or", rarity: "legendaire", ring: "#f2c14e", glow: true },
  { id: "frame-diamant", kind: "frame", name: "Cadre diamant", rarity: "legendaire", ring: "#7fd3ff", glow: true },
  { id: "frame-rdc", kind: "frame", name: "Cadre RDC", rarity: "legendaire", ring: "flag", price: 10000 },
  // Couleurs de stylo
  { id: "pen-green", kind: "pen", name: "Stylo vert", rarity: "courant", pen: "green" },
  { id: "pen-orange", kind: "pen", name: "Stylo orange", rarity: "courant", pen: "orange" },
  { id: "pen-purple", kind: "pen", name: "Stylo violet", rarity: "courant", pen: "purple" },
  { id: "pen-turquoise", kind: "pen", name: "Stylo turquoise", rarity: "courant", pen: "turquoise" },
  { id: "pen-framboise", kind: "pen", name: "Stylo framboise", rarity: "rare", pen: "framboise" },
  { id: "pen-bordeaux", kind: "pen", name: "Stylo bordeaux", rarity: "rare", pen: "bordeaux" },
  { id: "pen-foret", kind: "pen", name: "Stylo vert forêt", rarity: "rare", pen: "foret" },
  { id: "pen-ciel", kind: "pen", name: "Stylo bleu ciel", rarity: "rare", pen: "ciel" },
  { id: "pen-or", kind: "pen", name: "Stylo or", rarity: "epique", pen: "or" },
  { id: "pen-argent", kind: "pen", name: "Stylo argent", rarity: "epique", pen: "argent" },
  // Badges exclusifs (montrés à part des badges gagnés en jouant)
  { id: "badge-eclair", kind: "badge", name: "Badge éclair", rarity: "courant", icon: "eclair" },
  { id: "badge-coeur", kind: "badge", name: "Badge cœur", rarity: "courant", icon: "coeur" },
  { id: "badge-note", kind: "badge", name: "Badge note", rarity: "courant", icon: "note" },
  { id: "badge-etoile", kind: "badge", name: "Badge étoile", rarity: "rare", icon: "etoile" },
  { id: "badge-flamme", kind: "badge", name: "Badge flamme", rarity: "rare", icon: "flamme" },
  { id: "badge-bouclier", kind: "badge", name: "Badge bouclier", rarity: "rare", icon: "bouclier" },
  { id: "badge-leopard", kind: "badge", name: "Badge léopard", rarity: "rare", icon: "leopard" },
  { id: "badge-rdc", kind: "badge", name: "Badge RDC", rarity: "rare", icon: "drapeau" },
  { id: "badge-trophee", kind: "badge", name: "Badge trophée", rarity: "epique", icon: "trophee" },
  { id: "badge-couronne", kind: "badge", name: "Badge couronne", rarity: "epique", icon: "couronne" },
  { id: "badge-fusee", kind: "badge", name: "Badge fusée", rarity: "epique", icon: "fusee" },
  { id: "badge-diamant", kind: "badge", name: "Badge diamant", rarity: "legendaire", icon: "diamant" },
  // Titres
  // Réactions en plus pendant les matchs
  // Cartes de joueur (fond de ta fiche dans « Trouver une personne »)
  { id: "card-nuit", kind: "card", name: "Carte nuit", rarity: "rare", bg: CARDS.nuit },
  { id: "card-foret", kind: "card", name: "Carte forêt", rarity: "rare", bg: CARDS.foret },
  { id: "card-ocean", kind: "card", name: "Carte océan", rarity: "rare", bg: CARDS.ocean },
  { id: "card-soleil", kind: "card", name: "Carte coucher de soleil", rarity: "epique", bg: CARDS.soleil },
  { id: "card-or", kind: "card", name: "Carte dorée", rarity: "epique", bg: CARDS.or },
  // Packs RDC : plusieurs objets d'un coup
  {
    id: "pack-congo",
    kind: "pack",
    name: "Pack fierté congolaise",
    rarity: "rare",
    ring: "flag",
    badge: "drapeau",
    card: CARDS.congo,
  },
  {
    id: "pack-leopards",
    kind: "pack",
    name: "Pack Léopards",
    rarity: "epique",
    ring: "#f7d618",
    badge: "leopard",
    card: CARDS.leopard,
  },
  {
    id: "pack-kinshasa",
    kind: "pack",
    name: "Pack Kinshasa",
    rarity: "epique",
    ring: "#e0650f",
    badge: "etoile",
    card: CARDS.kinshasa,
  },
];

const BY_ID = new Map(SHOP_ITEMS.map((item) => [item.id, item]));

export function shopItem(id) {
  return BY_ID.get(String(id || "")) || null;
}

/** Le prix normal : celui de la rareté, sauf objet à prix à part (ex. Cadre RDC). */
export function basePrice(item) {
  if (Number(item?.price) > 0) return Number(item.price);
  return RARITY[item?.rarity]?.price || 0;
}

/** Les emplacements qu'un objet peut occuper (un pack en occupe plusieurs). */
export function itemSlots(item) {
  if (!item) return [];
  if (item.kind === "pack") {
    return [item.ring && "frame", item.title && "title", item.badge && "badge", item.card && "card"].filter(Boolean);
  }
  return ["frame", "pen", "badge", "title", "card"].includes(item.kind) ? [item.kind] : [];
}

/* ---------- Offres de la semaine (les mêmes pour tout le monde, à l'heure de Paris) ---------- */

function seeded(text) {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * La vitrine de la semaine, composée chaque lundi (heure de Paris), la même pour tout le monde :
 * - Promo : un objet rare ou mieux, à -30 % ;
 * - Pack RDC : à tour de rôle ;
 * - Nouveauté : un objet d'un autre rayon ;
 * - Petit prix : un objet courant, encore d'un autre rayon.
 * Un objet ne revient pas avant 4 semaines (sauf les packs, qui tournent). Les grandes dates passent avant :
 * pack à -40 %. L'admin peut aussi choisir la vitrine lui-même (enregistrée côté serveur).
 */
export const OFFER_SLOTS = {
  promo: "Promo",
  pack: "Pack RDC",
  nouveaute: "Nouveauté",
  petit: "Petit prix",
  choix: "Sélection",
};

const VITRINE_EPOCH = "2026-11-23";

function addDays(key, days) {
  const [y, m, d] = key.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + days));
  return date.toISOString().slice(0, 10);
}

function weeksSinceEpoch(weekKey) {
  const [y, m, d] = weekKey.split("-").map(Number);
  const [ey, em, ed] = VITRINE_EPOCH.split("-").map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(ey, em - 1, ed)) / (7 * 86400000));
}

/** Grande date dans cette semaine (du lundi au dimanche) : la vitrine est spéciale. */
export function specialWeek(weekKey) {
  for (let i = 0; i < 7; i += 1) {
    const md = addDays(weekKey, i).slice(5);
    if (md === "12-25") return { key: "noel", label: "Spécial Noël" };
    if (md === "06-30") return { key: "independance", label: "Spécial 30 juin" };
    if (md === "01-01") return { key: "nouvel-an", label: "Spécial Nouvel An" };
  }
  return null;
}

function composeOne(weekKey, index, recent) {
  const rand = seeded(`vitrine:${weekKey}`);
  const pick = (list) => (list.length ? list[Math.floor(rand() * list.length)] : null);
  const fresh = (item) => !recent.has(item.id);
  const singles = SHOP_ITEMS.filter((item) => item.kind !== "pack");
  const packs = SHOP_ITEMS.filter((item) => item.kind === "pack");
  const promoPool = singles.filter((item) => item.rarity !== "courant");
  const promo = pick(promoPool.filter(fresh)) || pick(promoPool);
  // Le 30 juin (fête de l'indépendance), c'est toujours le pack fierté congolaise.
  const pack = specialWeek(weekKey)?.key === "independance"
    ? packs.find((item) => item.id === "pack-congo")
    : packs[((index % packs.length) + packs.length) % packs.length];
  const used = new Set([promo.kind]);
  const smallPool = singles.filter((item) => item.rarity === "courant" && !used.has(item.kind));
  const small = pick(smallPool.filter(fresh)) || pick(smallPool);
  used.add(small.kind);
  const newPool = singles.filter((item) => !used.has(item.kind));
  const fresher = pick(newPool.filter(fresh)) || pick(newPool);
  const special = specialWeek(weekKey);
  return [
    { id: promo.id, slot: "promo", discount: 30 },
    { id: pack.id, slot: "pack", discount: special ? 40 : 0 },
    { id: fresher.id, slot: "nouveaute", discount: 0 },
    { id: small.id, slot: "petit", discount: 0 },
  ];
}

const composedWeeks = new Map();

/** La vitrine automatique d'une semaine (lundi au format 2026-11-30). */
export function weekOffers(weekKey) {
  if (composedWeeks.has(weekKey)) return composedWeeks.get(weekKey);
  const n = weeksSinceEpoch(weekKey);
  if (n < 0) return composeOne(weekKey, 0, new Set());
  const recent = [];
  let result = null;
  for (let i = 0; i <= n; i += 1) {
    const key = addDays(VITRINE_EPOCH, 7 * i);
    const offers = composedWeeks.get(key) || composeOne(key, i, new Set(recent.flat()));
    composedWeeks.set(key, offers);
    recent.push(offers.filter((offer) => offer.slot !== "pack").map((offer) => offer.id));
    if (recent.length > 4) recent.shift();
    result = offers;
  }
  return result;
}

/** Prix réel avec la réduction de la vitrine (arrondi à 10 pièces). */
export function priceFromOffers(item, offers) {
  const offer = (offers || []).find((entry) => entry.id === item.id);
  const price = basePrice(item);
  return offer?.discount ? Math.round((price * (100 - offer.discount)) / 100 / 10) * 10 : price;
}

export function priceThisWeek(item, weekKey) {
  return priceFromOffers(item, weekOffers(weekKey));
}

/* ---------- Lisibilité des couleurs ---------- */

function rgb(hex) {
  const value = String(hex || "").replace("#", "");
  if (!/^[0-9a-f]{6}$/i.test(value)) return null;
  return [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16));
}

/** Deux couleurs de stylo trop proches pour être distinguées sur la feuille. */
export function pensTooClose(hexA, hexB) {
  const a = rgb(hexA);
  const b = rgb(hexB);
  if (!a || !b) return false;
  // Distance « perçue » simple (le vert compte plus pour l'œil).
  const d = Math.sqrt(2 * (a[0] - b[0]) ** 2 + 4 * (a[1] - b[1]) ** 2 + 3 * (a[2] - b[2]) ** 2);
  return d < 150;
}

/* ---------- Ce que voient les autres ---------- */

/** L'équipement visible d'un joueur (seulement des objets connus, chacun dans un emplacement qu'il peut occuper). */
export function publicLook(equipped) {
  const eq = equipped && typeof equipped === "object" ? equipped : {};
  const fits = (slot) => (itemSlots(shopItem(eq[slot])).includes(slot) ? eq[slot] : "");
  return { frame: fits("frame"), badge: fits("badge"), title: fits("title"), card: fits("card") };
}

/** Pour l'affichage : l'objet d'un emplacement et sa valeur (cadre, icône de badge, texte du titre, fond de carte). */
export function lookPart(look, slot) {
  const item = shopItem(look?.[slot]);
  if (!item || !itemSlots(item).includes(slot)) return null;
  if (slot === "frame") return { item, ring: item.ring, glow: Boolean(item.glow) };
  if (slot === "badge") return { item, icon: item.kind === "pack" ? item.badge : item.icon };
  if (slot === "title") return { item, text: item.kind === "pack" ? item.title : item.name };
  if (slot === "card") return { item, bg: item.kind === "pack" ? item.card : item.bg };
  return null;
}
