/** Règles des points. Un encadrement n'existe que s'il entoure l'autre joueur. */

export const COLORS = {
  red: "#e23d3d",
  blue: "#2f6fed",
  black: "#1a1a1a",
  green: "#1f9d57",
  purple: "#7b3ff2",
  orange: "#e0650f",
  // Couleurs de la boutique (voir public/js/shop.js).
  turquoise: "#0f9a9a",
  framboise: "#d6336c",
  bordeaux: "#7a1f3d",
  foret: "#1e6b3a",
  ciel: "#2a8ed1",
  or: "#b07d10",
  argent: "#6f7d8c",
};

export const COLOR_KEYS = Object.keys(COLORS);
export const REACTIONS = ["😂", "😭", "😏", "🤣", "✅", "💔", "❌", "😎"];
export const PEN_STYLES = ["fine", "marker", "pencil", "fountain"];
export const THEMES = ["classic", "light"];
export const DIFFICULTIES = ["easy", "medium", "hard", "veryhard", "expert"];

/** Les stylos gratuits : deux couleurs différentes tirées au hasard au début de chaque partie. */
export const BASE_PENS = ["blue", "red", "black"];

export function basePens(rand = Math.random) {
  const first = BASE_PENS[Math.floor(rand() * BASE_PENS.length)];
  const rest = BASE_PENS.filter((color) => color !== first);
  return { p1Color: first, p2Color: rest[Math.floor(rand() * rest.length)] };
}

/** Une couleur de base différente de celle-ci (pour le joueur qui arrive dans une salle). */
export function otherBasePen(taken, rand = Math.random) {
  const rest = BASE_PENS.filter((color) => color !== taken);
  return rest[Math.floor(rand() * rest.length)];
}

export function defaultSettings() {
  return {
    rows: 32,
    cols: 24,
    extraTurn: true,
    timeMode: "none",
    timeLimit: 300,
    scoreLimit: 0,
    p1Color: "blue",
    p2Color: "red",
    penStyle: "fine",
    theme: "classic",
    difficulty: "medium",
    sound: true,
    closeMode: "auto",
    scoreMode: "houses",
    p1Name: "Joueur 1",
    p2Name: "Joueur 2",
  };
}

function clampInt(value, min, max, fallback) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function cleanName(value, fallback) {
  const text = String(value ?? "")
    .replace(/[\u0000-\u001f]/g, "")
    .trim()
    .slice(0, 18);
  return text || fallback;
}

/** Une maison minimale occupe un bloc de 3 × 3 points. Au-delà, la feuille se remplit avant l'objectif. */
export function sheetHouseCap(rows, cols) {
  const across = Math.floor((Number(cols) + 1) / 3);
  const down = Math.floor((Number(rows) + 1) / 3);
  return Math.max(1, across * down);
}

/** Mode « points » : au plus un enfant pour deux croisements (chaque enfant est un point de l'autre joueur). */
export function sheetPointCap(rows, cols) {
  return Math.max(1, Math.floor(((Number(rows) + 1) * (Number(cols) + 1)) / 2));
}

/** Objectif le plus haut possible sur cette feuille, selon le comptage. */
export function sheetScoreCap(rows, cols, scoreMode = "houses") {
  return scoreMode === "points" ? sheetPointCap(rows, cols) : sheetHouseCap(rows, cols);
}

export function normalizeSettings(input = {}) {
  const d = defaultSettings();
  const timeMode = ["none", "global", "turn"].includes(input.timeMode) ? input.timeMode : d.timeMode;
  let timeLimit = clampInt(input.timeLimit, 5, 3600, timeMode === "turn" ? 20 : 300);
  if (input.timeLimit == null) timeLimit = timeMode === "turn" ? 20 : 300;

  let p1Color = COLOR_KEYS.includes(input.p1Color) ? input.p1Color : d.p1Color;
  let p2Color = COLOR_KEYS.includes(input.p2Color) ? input.p2Color : d.p2Color;
  if (p1Color === p2Color) p2Color = COLOR_KEYS.find((key) => key !== p1Color);

  const rows = clampInt(input.rows, 2, 32, d.rows);
  const cols = clampInt(input.cols, 2, 32, d.cols);
  const scoreMode = input.scoreMode === "points" ? "points" : "houses";
  let scoreLimit = clampInt(input.scoreLimit, 0, 500, 0);
  const cap = sheetScoreCap(rows, cols, scoreMode);
  if (scoreLimit > cap) scoreLimit = cap;

  return {
    rows,
    cols,
    extraTurn: input.extraTurn !== false,
    timeMode,
    timeLimit,
    scoreLimit,
    p1Color,
    p2Color,
    penStyle: PEN_STYLES.includes(input.penStyle) ? input.penStyle : d.penStyle,
    theme: THEMES.includes(input.theme) ? input.theme : d.theme,
    difficulty: DIFFICULTIES.includes(input.difficulty) ? input.difficulty : d.difficulty,
    sound: input.sound !== false,
    closeMode: input.closeMode === "hand" ? "hand" : "auto",
    // « houses » : une maison vaut 1 point. « points » : une maison vaut le nombre d'enfants dedans.
    scoreMode,
    p1Name: cleanName(input.p1Name, d.p1Name),
    p2Name: cleanName(input.p2Name, d.p2Name),
    turnSeconds: timeMode === "turn" ? 0 : clampInt(input.turnSeconds, 0, 120, 0),
    suddenDeath: timeMode === "global" && input.suddenDeath === true,
  };
}

export function createGame(settings, starter = 0) {
  const s = normalizeSettings(settings);
  const rows = s.rows;
  const cols = s.cols;
  const start = starter === 1 ? 1 : 0;
  const game = {
    rows,
    cols,
    dots: Array.from({ length: rows + 1 }, () => Array(cols + 1).fill(null)),
    framed: Array.from({ length: rows + 1 }, () => Array(cols + 1).fill(null)),
    houses: [],
    scores: [0, 0],
    // Nombre de maisons de chacun, quel que soit le mode de comptage (statistiques du compte).
    houseCount: [0, 0],
    current: start,
    starter: start,
    status: "playing",
    winner: null,
    reason: null,
    movesPlayed: 0,
    totalDots: (rows + 1) * (cols + 1),
    settings: {
      extraTurn: s.extraTurn,
      timeMode: s.timeMode,
      timeLimit: s.timeLimit,
      scoreLimit: s.scoreLimit,
      closeMode: s.closeMode,
      scoreMode: s.scoreMode,
      turnSeconds: s.turnSeconds,
      suddenDeath: s.suddenDeath,
    },
    globalRemaining: null,
    turnRemaining: null,
    turnLimit: null,
    suddenDeath: false,
    salt: Math.floor(Math.random() * 997),
  };
  if (s.timeMode === "global") game.globalRemaining = s.timeLimit * 1000;
  if (s.timeMode === "turn") game.turnLimit = s.timeLimit * 1000;
  else if (s.turnSeconds > 0) game.turnLimit = s.turnSeconds * 1000;
  if (game.turnLimit != null) game.turnRemaining = game.turnLimit;
  return game;
}

export function cloneGame(game) {
  return {
    ...game,
    dots: game.dots.map((row) => row.slice()),
    framed: game.framed.map((row) => row.slice()),
    houses: (game.houses || []).map((house) => ({
      ...house,
      loop: house.loop.map((dot) => ({ ...dot })),
      children: house.children.map((dot) => ({ ...dot })),
    })),
    scores: game.scores.slice(),
    houseCount: (game.houseCount || [0, 0]).slice(),
    settings: { ...game.settings },
  };
}

const ORTHO = [[0, 1], [1, 0], [0, -1], [-1, 0]];
const DIRS8 = [
  [0, 1],
  [1, 1],
  [1, 0],
  [1, -1],
  [0, -1],
  [-1, -1],
  [-1, 0],
  [-1, 1],
];

function outsideSeen(game, player) {
  const h = game.rows + 1;
  const w = game.cols + 1;
  const seen = Array.from({ length: h }, () => Array(w).fill(false));
  const stack = [];
  const push = (r, c) => {
    if (r < 0 || c < 0 || r >= h || c >= w || seen[r][c]) return;
    if (game.dots[r][c] === player && game.framed[r][c] == null) return;
    seen[r][c] = true;
    stack.push([r, c]);
  };
  for (let r = 0; r < h; r += 1) {
    push(r, 0);
    push(r, w - 1);
  }
  for (let c = 0; c < w; c += 1) {
    push(0, c);
    push(h - 1, c);
  }
  while (stack.length) {
    const [r, c] = stack.pop();
    push(r - 1, c);
    push(r + 1, c);
    push(r, c - 1);
    push(r, c + 1);
  }
  return { seen };
}

/** Zones enfermées par ce joueur. passFramed : ses points déjà pris par l'autre ne coupent pas la zone (comme pour l'encerclement). */
function interiorRegions(game, player, { passFramed = false } = {}) {
  const { seen } = outsideSeen(game, player);
  const h = game.rows + 1;
  const w = game.cols + 1;
  const used = Array.from({ length: h }, () => Array(w).fill(false));
  const regions = [];
  const blocked = (r, c) => game.dots[r][c] === player && (!passFramed || game.framed[r][c] == null);
  for (let r = 0; r < h; r += 1) {
    for (let c = 0; c < w; c += 1) {
      if (seen[r][c] || used[r][c] || blocked(r, c)) continue;
      const cells = [];
      const captured = [];
      const stack = [[r, c]];
      used[r][c] = true;
      while (stack.length) {
        const [r0, c0] = stack.pop();
        cells.push([r0, c0]);
        const owner = game.dots[r0][c0];
        if (owner != null && owner !== player) captured.push({ r: r0, c: c0 });
        for (const [dr, dc] of ORTHO) {
          const nr = r0 + dr;
          const nc = c0 + dc;
          if (nr < 0 || nc < 0 || nr >= h || nc >= w || seen[nr][nc] || used[nr][nc] || blocked(nr, nc)) continue;
          used[nr][nc] = true;
          stack.push([nr, nc]);
        }
      }
      if (captured.length) regions.push({ cells, captured });
    }
  }
  return regions;
}

function ringOf(game, player, cells) {
  const ring = new Set();
  for (const [r, c] of cells) {
    for (let dr = -1; dr <= 1; dr += 1) {
      for (let dc = -1; dc <= 1; dc += 1) {
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr;
        const nc = c + dc;
        if (nr < 0 || nc < 0 || nr > game.rows || nc > game.cols) continue;
        if (game.dots[nr][nc] === player && game.framed[nr][nc] == null) ring.add(`${nr},${nc}`);
      }
    }
  }
  return ring;
}

function traceRing(ring) {
  if (ring.size < 4) return [];
  const has = (r, c) => ring.has(`${r},${c}`);
  let sr = Infinity;
  let sc = Infinity;
  for (const item of ring) {
    const [r, c] = item.split(",").map(Number);
    if (r < sr || (r === sr && c < sc)) {
      sr = r;
      sc = c;
    }
  }
  let r = sr;
  let c = sc;
  let from = 4;
  const loop = [];
  const guard = ring.size * 8;
  for (let n = 0; n < guard; n += 1) {
    loop.push({ r, c });
    let found = -1;
    for (let turn = 1; turn <= 8; turn += 1) {
      const dir = (from + turn) % 8;
      const nr = r + DIRS8[dir][0];
      const nc = c + DIRS8[dir][1];
      if (has(nr, nc)) {
        found = dir;
        break;
      }
    }
    if (found < 0) return [];
    const nr = r + DIRS8[found][0];
    const nc = c + DIRS8[found][1];
    from = (found + 4) % 8;
    r = nr;
    c = nc;
    if (r === sr && c === sc && loop.length >= 4) return loop;
  }
  return [];
}

function angularLoop(ring, cells) {
  const dots = [...ring].map((item) => {
    const [r, c] = item.split(",").map(Number);
    return { r, c };
  });
  if (dots.length < 4) return [];
  let ar = 0;
  let ac = 0;
  for (const [r, c] of cells) {
    ar += r;
    ac += c;
  }
  ar /= cells.length;
  ac /= cells.length;
  dots.sort((a, b) => Math.atan2(a.r - ar, a.c - ac) - Math.atan2(b.r - ar, b.c - ac) || a.r - b.r || a.c - b.c);
  return dots;
}

function loopStep(a, b) {
  return Math.max(Math.abs(a.r - b.r), Math.abs(a.c - b.c));
}

function closedEnough(loop, maxStep) {
  if (!loop || loop.length < 4) return false;
  for (let i = 0; i < loop.length; i += 1) {
    const step = loopStep(loop[i], loop[(i + 1) % loop.length]);
    if (step < 1 || step > maxStep) return false;
  }
  return true;
}

function holdsInside(loop, cells) {
  return cells.some(([r, c]) => strictlyInside(loop, r, c));
}

function pruneSpurs(ring) {
  const set = new Set(ring);
  let changed = true;
  while (changed) {
    changed = false;
    for (const key of [...set]) {
      const [r, c] = key.split(",").map(Number);
      let neighbors = 0;
      for (let dr = -1; dr <= 1; dr += 1) {
        for (let dc = -1; dc <= 1; dc += 1) {
          if (!dr && !dc) continue;
          if (set.has(`${r + dr},${c + dc}`)) neighbors += 1;
        }
      }
      if (neighbors < 2) {
        set.delete(key);
        changed = true;
      }
    }
  }
  return set;
}

function loopAround(game, player, cells) {
  const ring = pruneSpurs(ringOf(game, player, cells));
  const traced = traceRing(ring);
  if (attachedLoop(traced) && holdsInside(traced, cells)) return traced;
  const around = angularLoop(ring, cells);
  if (closedEnough(around, 1) && holdsInside(around, cells)) return around;
  return [];
}

function attachedLoop(loop) {
  if (!loop || loop.length < 4) return false;
  for (let i = 0; i < loop.length; i += 1) {
    const a = loop[i];
    const b = loop[(i + 1) % loop.length];
    const dr = Math.abs(a.r - b.r);
    const dc = Math.abs(a.c - b.c);
    if (dr > 1 || dc > 1 || (dr === 0 && dc === 0)) return false;
  }
  return true;
}

function houseKey(dots) {
  return dots.map((dot) => `${dot.r},${dot.c}`).sort().join("|");
}

function kidsInside(game, player, loop) {
  const kids = [];
  for (let r = 0; r <= game.rows; r += 1) {
    for (let c = 0; c <= game.cols; c += 1) {
      if (!strictlyInside(loop, r, c)) continue;
      const color = game.dots[r][c];
      if (color == null || color === player) continue;
      kids.push({ r, c });
    }
  }
  return kids;
}

/** Les cadres que ce joueur peut tracer pour manger. Rien d'autre n'est visé. */
export function catchLoops(game, player) {
  if (!game || game.status !== "playing") return [];
  const found = newHouses(game, player).map((house) => house.loop);
  if (found.length) return found;
  const { seen } = outsideSeen(game, player);
  const loops = [];
  for (const old of game.houses || []) {
    if (!old.alive || old.owner === player || !old.loop?.length) continue;
    if (!old.loop.every((dot) => seen[dot.r][dot.c] !== true)) continue;
    const cells = old.loop.map((dot) => [dot.r, dot.c]);
    for (const dot of old.children || []) cells.push([dot.r, dot.c]);
    const loop = loopAround(game, player, cells);
    if (loop.length >= 4) loops.push(loop);
  }
  return loops;
}

/** Vrai si ce joueur peut encore manger : une maison neuve, ou celle de l'autre déjà contournée. */
export function canCatch(game, player) {
  return catchLoops(game, player).length > 0;
}

function hugsInside(loop, cells, children) {
  const inside = new Set(cells.map((cell) => `${cell.r},${cell.c}`));
  const kids = new Set(children.map((cell) => `${cell.r},${cell.c}`));
  const guarded = new Set();
  const seen = new Set();
  for (const cell of cells) {
    const start = `${cell.r},${cell.c}`;
    if (seen.has(start)) continue;
    const stack = [cell];
    const group = [];
    seen.add(start);
    let hasChild = kids.has(start);
    while (stack.length) {
      const cur = stack.pop();
      group.push(cur);
      for (const [dr, dc] of ORTHO) {
        const next = `${cur.r + dr},${cur.c + dc}`;
        if (!inside.has(next) || seen.has(next)) continue;
        seen.add(next);
        if (kids.has(next)) hasChild = true;
        stack.push({ r: cur.r + dr, c: cur.c + dc });
      }
    }
    if (hasChild) for (const cur of group) guarded.add(`${cur.r},${cur.c}`);
  }
  for (let i = 0; i < loop.length; i += 1) {
    const a = loop[i];
    const b = loop[(i + 1) % loop.length];
    const touches = [...guarded].some((key) => {
      const [r, c] = key.split(",").map(Number);
      const cell = { r, c };
      return loopStep(cell, a) <= 1 && loopStep(cell, b) <= 1;
    });
    if (!touches) return false;
  }
  return guarded.size > 0;
}

function bend(prev, cur, next) {
  const ic = cur.c - prev.c;
  const ir = cur.r - prev.r;
  const oc = next.c - cur.c;
  const orr = next.r - cur.r;
  return Math.atan2(ic * orr - ir * oc, ic * oc + ir * orr);
}

function walkFace(start, second, adj) {
  const key = (dot) => `${dot.r},${dot.c}`;
  const loop = [start];
  let prev = start;
  let cur = second;
  const guard = adj.size + 2;
  for (let n = 0; n < guard; n += 1) {
    if (n > 0 && cur.r === start.r && cur.c === start.c) return loop.length >= 4 ? loop : [];
    const options = (adj.get(key(cur)) || []).filter((dot) => dot.r !== prev.r || dot.c !== prev.c);
    if (!options.length) return [];
    options.sort((a, b) => bend(prev, cur, a) - bend(prev, cur, b));
    loop.push(cur);
    prev = cur;
    cur = options[0];
  }
  return [];
}

/** Diagonale OK pour un losange ; interdite si un coin ortho existe (sinon le cadre coupe le coin). */
function faceEdge(a, b, set) {
  const dr = Math.abs(a.r - b.r);
  const dc = Math.abs(a.c - b.c);
  if (dr > 1 || dc > 1 || (dr === 0 && dc === 0)) return false;
  if (dr + dc === 1) return true;
  return !set.has(`${a.r},${b.c}`) && !set.has(`${b.r},${a.c}`);
}

function diagonalSteps(loop) {
  let n = 0;
  for (let i = 0; i < loop.length; i += 1) {
    const a = loop[i];
    const b = loop[(i + 1) % loop.length];
    if (Math.abs(a.r - b.r) === 1 && Math.abs(a.c - b.c) === 1) n += 1;
  }
  return n;
}

function faceLoops(dots) {
  if (dots.length < 4) return [];
  const set = new Set(dots.map((dot) => `${dot.r},${dot.c}`));
  const adj = new Map();
  for (const dot of dots) adj.set(`${dot.r},${dot.c}`, []);
  for (let i = 0; i < dots.length; i += 1) {
    for (let j = i + 1; j < dots.length; j += 1) {
      if (!faceEdge(dots[i], dots[j], set)) continue;
      adj.get(`${dots[i].r},${dots[i].c}`).push(dots[j]);
      adj.get(`${dots[j].r},${dots[j].c}`).push(dots[i]);
    }
  }
  const found = [];
  const seen = new Set();
  for (const start of dots) {
    for (const second of adj.get(`${start.r},${start.c}`)) {
      const loop = walkFace(start, second, adj);
      if (!attachedLoop(loop)) continue;
      const key = houseKey(loop);
      if (seen.has(key)) continue;
      seen.add(key);
      found.push(loop);
    }
  }
  found.sort((a, b) => {
    const area = (loop) => {
      let sum = 0;
      for (let i = 0; i < loop.length; i += 1) {
        const p = loop[i];
        const q = loop[(i + 1) % loop.length];
        sum += p.c * q.r - q.c * p.r;
      }
      return Math.abs(sum);
    };
    return area(a) - area(b);
  });
  return found;
}

function newHouses(game, player) {
  const found = [];
  const seen = new Set((game.houses || []).filter((house) => house.alive && house.owner === player).map((house) => house.key));
  const dots = [];
  for (let r = 0; r <= game.rows; r += 1) {
    for (let c = 0; c <= game.cols; c += 1) {
      if (game.dots[r][c] === player && game.framed[r][c] == null) dots.push({ r, c });
    }
  }
  const traced = new Map();
  for (const loop of faceLoops(dots)) {
    let minR = loop[0].r;
    let maxR = loop[0].r;
    let minC = loop[0].c;
    let maxC = loop[0].c;
    for (const dot of loop) {
      minR = Math.min(minR, dot.r);
      maxR = Math.max(maxR, dot.r);
      minC = Math.min(minC, dot.c);
      maxC = Math.max(maxC, dot.c);
    }
    const children = [];
    const cells = [];
    for (let r = minR; r <= maxR; r += 1) {
      for (let c = minC; c <= maxC; c += 1) {
        if (!strictlyInside(loop, r, c)) continue;
        cells.push({ r, c });
        const color = game.dots[r][c];
        if (color != null && color !== player && game.framed[r][c] == null) children.push({ r, c });
      }
    }
    if (!children.length || !hugsInside(loop, cells, children)) continue;
    const key = houseKey(children);
    const prev = traced.get(key);
    const tighter = !prev
      || cells.length < prev.cells.length
      || (cells.length === prev.cells.length && (
        diagonalSteps(loop) < diagonalSteps(prev.loop)
        || (diagonalSteps(loop) === diagonalSteps(prev.loop) && loop.length > prev.loop.length)
      ));
    if (tighter) traced.set(key, { loop, children, key, cells });
  }
  const tracedHouses = [...traced.values()].sort((a, b) => a.loop.length - b.loop.length);
  const claimed = new Set();
  for (const house of tracedHouses) {
    if (seen.has(house.key)) continue;
    if (house.children.every((kid) => claimed.has(`${kid.r},${kid.c}`))) continue;
    if (house.children.some((kid) => claimed.has(`${kid.r},${kid.c}`))) continue;
    for (const kid of house.children) claimed.add(`${kid.r},${kid.c}`);
    seen.add(house.key);
    found.push(house);
  }
  for (const region of interiorRegions(game, player)) {
    const loop = loopAround(game, player, region.cells);
    if (loop.length < 4) continue;
    if (loop.some((dot) => game.dots[dot.r][dot.c] !== player || game.framed[dot.r][dot.c] != null)) continue;
    const children = region.captured.length ? region.captured.slice() : kidsInside(game, player, loop);
    if (!children.length) continue;
    const key = houseKey(children);
    if (seen.has(key)) continue;
    seen.add(key);
    found.push({
      loop,
      children,
      key,
      cells: region.cells.map(([r, c]) => ({ r, c })),
    });
  }
  return found;
}

function sealCell(game, player, r, c) {
  if (game.framed[r][c] != null) return;
  if (game.dots[r][c] === player) return;
  game.framed[r][c] = player;
}

function sealHouse(game, player, house) {
  for (const cell of house.cells || []) sealCell(game, player, cell.r, cell.c);
  for (const kid of house.children) sealCell(game, player, kid.r, kid.c);
}

function swallowHouses(game, player) {
  const { seen } = outsideSeen(game, player);
  const covered = (game.houses || []).filter((old) => old.alive && old.owner !== player && old.loop.length
    && old.loop.every((dot) => seen[dot.r][dot.c] !== true));
  if (!covered.length) return [];
  // Les maisons prises sont regroupées par zone enfermée ; le contour du mangeur suit le bord de la zone.
  const regions = interiorRegions(game, player, { passFramed: true });
  const regionOf = new Map();
  regions.forEach((region, index) => {
    for (const [r, c] of region.cells) regionOf.set(`${r},${c}`, index);
  });
  const groups = new Map();
  for (const old of covered) {
    const hit = old.loop.map((dot) => regionOf.get(`${dot.r},${dot.c}`)).find((index) => index != null);
    const key = hit ?? `seul-${groups.size}`;
    if (!groups.has(key)) groups.set(key, { olds: [], region: hit != null ? regions[hit] : null });
    groups.get(key).olds.push(old);
  }
  const taken = [];
  for (const { olds, region } of groups.values()) {
    const own = [];
    for (const old of olds) {
      for (const dot of old.loop) own.push([dot.r, dot.c]);
      for (const kid of old.children || []) own.push([kid.r, kid.c]);
    }
    let loop = [];
    if (region) {
      // Le plus petit contour fermé de l'anneau qui entoure toutes les maisons prises.
      const wall = [...ringOf(game, player, region.cells)].map((key) => {
        const [r, c] = key.split(",").map(Number);
        return { r, c };
      });
      loop = faceLoops(wall).find((face) => olds.every((old) => old.loop.every((dot) => strictlyInside(face, dot.r, dot.c)))) || [];
    }
    if (loop.length < 4) loop = loopAround(game, player, own);
    const children = loop.length >= 4 ? kidsInside(game, player, loop) : [];
    taken.push({ olds, loop, children });
  }
  for (const { olds } of taken) {
    for (const old of olds) {
      old.alive = false;
      game.scores[old.owner] = Math.max(0, game.scores[old.owner] - (old.value || 1));
      if (game.houseCount) game.houseCount[old.owner] = Math.max(0, game.houseCount[old.owner] - (old.count || 1));
      for (const dot of old.loop) game.framed[dot.r][dot.c] = player;
      for (const kid of old.children) game.framed[kid.r][kid.c] = player;
    }
  }
  return taken;
}

/** La maison que le mangeur trace autour des maisons prises, si aucune maison neuve ne les entoure déjà. Renvoie les points gagnés. */
function drawTakenHouses(game, player, taken, fresh) {
  let gained = 0;
  let houses = 0;
  for (const { olds, loop, children } of taken) {
    const value = olds.reduce((sum, old) => sum + (old.value || 1), 0);
    const count = olds.reduce((sum, old) => sum + (old.count || 1), 0);
    const wrapped = olds.every((old) => fresh.some((house) => old.loop.every((dot) => strictlyInside(house.loop, dot.r, dot.c))));
    if (wrapped) continue;
    gained += value;
    houses += count;
    if (loop.length < 4 || !children.length) continue;
    const key = houseKey(children);
    if ((game.houses || []).some((house) => house.alive && house.owner === player && house.key === key)) continue;
    const cells = [];
    for (let r = 0; r <= game.rows; r += 1) {
      for (let c = 0; c <= game.cols; c += 1) {
        if (strictlyInside(loop, r, c)) cells.push({ r, c });
      }
    }
    game.houses.push({ owner: player, loop, children, key, alive: true, value, count });
    sealHouse(game, player, { cells, children });
  }
  return { gained, houses };
}

/** Ce que vaut une maison neuve : 1, ou le nombre d'enfants dedans en mode « points ». */
function houseValue(game, children) {
  return game.settings?.scoreMode === "points" ? Math.max(1, children.length) : 1;
}

/**
 * Mode « points » : une maison neuve qui englobe une maison mangée vaut les points de la maison mangée
 * (pas un point par pointillé de son contour), plus les enfants libres hors de ce contour.
 * Renvoie la correction à ajouter au score.
 */
function repriceWrapping(game, fresh, taken) {
  if (game.settings?.scoreMode !== "points" || !taken.length) return 0;
  const olds = taken.flatMap((group) => group.olds);
  let delta = 0;
  for (const house of fresh) {
    const inside = olds.filter((old) => old.loop.every((dot) => strictlyInside(house.loop, dot.r, dot.c)));
    if (!inside.length) continue;
    const oldDots = new Set();
    for (const old of inside) {
      for (const dot of old.loop) oldDots.add(`${dot.r},${dot.c}`);
      for (const kid of old.children || []) oldDots.add(`${kid.r},${kid.c}`);
    }
    const free = house.children.filter((kid) => !oldDots.has(`${kid.r},${kid.c}`)).length;
    const value = Math.max(1, free + inside.reduce((sum, old) => sum + (old.value || 1), 0));
    delta += value - (house.value || 1);
    house.value = value;
  }
  return delta;
}

function addHouses(game, player, n) {
  if (!game.houseCount) game.houseCount = [0, 0];
  game.houseCount[player] += n;
}
export function enclosures(game) {
  if (!game?.houses) return [];
  return game.houses.map((house) => ({
    player: house.owner,
    loop: house.loop,
    captured: house.children,
    alive: house.alive,
  }));
}

function strictlyInside(loop, r, c) {
  for (const dot of loop) {
    if (dot.r === r && dot.c === c) return false;
  }
  let inside = false;
  for (let i = 0, j = loop.length - 1; i < loop.length; j = i, i += 1) {
    const yi = loop[i].r;
    const yj = loop[j].r;
    const xi = loop[i].c;
    const xj = loop[j].c;
    const crosses = (yi > r) !== (yj > r);
    if (!crosses) continue;
    const xAt = ((xj - xi) * (r - yi)) / (yj - yi) + xi;
    if (c < xAt) inside = !inside;
  }
  return inside;
}

export function dotIsOpen(game, move) {
  if (!move) return false;
  const r = move.r;
  const c = move.c;
  if (!Number.isInteger(r) || !Number.isInteger(c)) return false;
  if (r < 0 || r > game.rows || c < 0 || c > game.cols) return false;
  if (game.framed[r][c] != null) return false;
  return game.dots[r][c] == null;
}

/** Ce que produirait ce point, sans modifier la partie. */
export function moveInfo(game, move) {
  if (!dotIsOpen(game, move)) return { ok: false, completes: 0, givesThird: false, opens: 0 };
  const player = game.current;
  game.dots[move.r][move.c] = player;
  const completes = newHouses(game, player).length;
  game.dots[move.r][move.c] = null;
  return { ok: true, completes, givesThird: false, opens: 0 };
}

export function legalMoves(game) {
  const moves = [];
  for (let r = 0; r <= game.rows; r += 1) {
    for (let c = 0; c <= game.cols; c += 1) {
      if (dotIsOpen(game, { r, c })) moves.push({ r, c });
    }
  }
  return moves;
}

function finish(game, winner, reason) {
  game.status = "finished";
  game.winner = winner;
  game.reason = reason;
}

function finishByScore(game) {
  if (game.scores[0] > game.scores[1]) finish(game, 0, "board");
  else if (game.scores[1] > game.scores[0]) finish(game, 1, "board");
  else finish(game, "draw", "board");
}

function resetTurnClock(game) {
  if (game.turnLimit != null) game.turnRemaining = game.turnLimit;
}

export function skipTurn(game) {
  if (!game || game.status !== "playing") return false;
  game.current = 1 - game.current;
  resetTurnClock(game);
  return true;
}

/**
 * Pose un pointillé. Une maison fermée vaut 1 point, ou le nombre d'enfants dedans en mode « points ».
 * Un enfant déjà mangé ne sert plus de lien. Contourner une maison retire son point.
 */
export function applyMove(game, move, options = {}) {
  if (!game || game.status !== "playing" || !dotIsOpen(game, move)) {
    return { ok: false, completed: 0, captured: [], eaten: 0, player: null };
  }
  const player = game.current;
  game.dots[move.r][move.c] = player;

  const manual = options.autoClose === false;
  const houses = manual ? [] : newHouses(game, player);
  const firstFresh = game.houses.length;
  for (const house of houses) {
    const value = houseValue(game, house.children);
    game.houses.push({
      owner: player,
      loop: house.loop,
      children: house.children,
      key: house.key,
      alive: true,
      value,
      count: 1,
    });
    game.scores[player] += value;
    addHouses(game, player, 1);
    sealHouse(game, player, house);
  }
  const taken = manual ? [] : swallowHouses(game, player);
  const eaten = taken.length;
  const won = drawTakenHouses(game, player, taken, houses);
  game.scores[player] += won.gained + repriceWrapping(game, game.houses.slice(firstFresh, firstFresh + houses.length), taken);
  addHouses(game, player, won.houses);
  game.movesPlayed += 1;
  const pending = manual && canCatch(game, player);

  const limit = game.settings.scoreLimit;
  if (game.suddenDeath && game.scores[0] !== game.scores[1]) {
    finish(game, game.scores[0] > game.scores[1] ? 0 : 1, "golden");
  } else if (limit > 0 && game.scores[player] >= limit) {
    finish(game, player, "score");
  } else if (!pending && (legalMoves(game).length === 0 || game.movesPlayed >= game.totalDots)) {
    finishByScore(game);
  } else if (pending || ((houses.length > 0 || eaten > 0) && game.settings.extraTurn)) {
    resetTurnClock(game);
  } else {
    game.current = 1 - player;
    resetTurnClock(game);
  }
  return { ok: true, completed: houses.length, captured: houses, eaten, pending, player };
}

/** Le joueur trace lui-même le cadre, une case à la fois, sur ses propres pointillés. */
export function closeByHand(game, loop) {
  if (!game || game.status !== "playing") return { ok: false, reason: "La partie est finie." };
  const player = game.current;
  const clean = (loop || []).map((dot) => ({ r: dot.r, c: dot.c }));
  if (!attachedLoop(clean)) return { ok: false, reason: "Le trait dépasse une case ou ne ferme pas." };
  for (const dot of clean) {
    if (game.dots[dot.r]?.[dot.c] !== player || game.framed[dot.r][dot.c] != null) {
      return { ok: false, reason: "Suivez vos pointillés, sans dépasser les cases." };
    }
  }
  const children = kidsInside(game, player, clean);
  if (!children.length) return { ok: false, reason: "Aucun enfant dans ce cadre." };
  const key = houseKey(children);
  if ((game.houses || []).some((house) => house.alive && house.owner === player && house.key === key)) {
    return { ok: false, reason: "Cette maison est déjà prise." };
  }
  const cells = [];
  for (let r = 0; r <= game.rows; r += 1) {
    for (let c = 0; c <= game.cols; c += 1) {
      if (strictlyInside(clean, r, c)) cells.push({ r, c });
    }
  }
  const house = { loop: clean, children, key, cells };
  const value = houseValue(game, children);
  game.houses.push({
    owner: player,
    loop: clean,
    children,
    key,
    cells,
    alive: true,
    value,
    count: 1,
  });
  game.scores[player] += value;
  addHouses(game, player, 1);
  sealHouse(game, player, house);
  const eaten = swallowHouses(game, player).length;
  const limit = game.settings.scoreLimit;
  if (limit > 0 && game.scores[player] >= limit) finish(game, player, "score");
  else if (legalMoves(game).length === 0 || game.movesPlayed >= game.totalDots) finishByScore(game);
  else if (game.settings.extraTurn) resetTurnClock(game);
  else {
    game.current = 1 - player;
    resetTurnClock(game);
  }
  return { ok: true, completed: 1, eaten, player };
}

export function abandon(game, playerIndex) {
  if (!game || game.status !== "playing") return;
  if (playerIndex !== 0 && playerIndex !== 1) return;
  finish(game, 1 - playerIndex, "abandon");
}

/** Avance les horloges. `dt` est en millisecondes. */
export function tick(game, dt) {
  if (!game || game.status !== "playing" || !(dt > 0)) return { timedOut: false };
  if (game.settings.timeMode === "global" && game.globalRemaining != null) {
    const before = game.globalRemaining;
    game.globalRemaining = Math.max(0, before - dt);
    if (before > 0 && game.globalRemaining === 0) {
      if (game.scores[0] > game.scores[1]) finish(game, 0, "time");
      else if (game.scores[1] > game.scores[0]) finish(game, 1, "time");
      else if (game.settings.suddenDeath) {
        game.suddenDeath = true;
        return { timedOut: true, kind: "golden" };
      } else finish(game, "draw", "time");
      return { timedOut: true, kind: "global" };
    }
  }
  if (game.turnLimit != null && game.turnRemaining != null) {
    const before = game.turnRemaining;
    game.turnRemaining = Math.max(0, before - dt);
    if (before > 0 && game.turnRemaining === 0) return { timedOut: true, kind: "turn" };
  }
  return { timedOut: false };
}

export function formatClock(ms) {
  const total = Math.max(0, Math.ceil((ms ?? 0) / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

const ROOM_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function makeRoomCode(reserved) {
  const bytes = new Uint8Array(6);
  for (let i = 0; i < 20; i += 1) {
    crypto.getRandomValues(bytes);
    let body = "";
    for (const byte of bytes) body += ROOM_ALPHABET[byte % ROOM_ALPHABET.length];
    const code = `EGD-${body}`;
    if (!reserved.has(code)) return code;
  }
  return `EGD-${Date.now().toString(36).slice(-6).toUpperCase()}`;
}
