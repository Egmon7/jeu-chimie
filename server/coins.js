import { applyMove, createGame } from "../public/js/engine.js";

/**
 * Les gains de pièces. Les montants se règlent depuis l'Admin (table coin_rules) ;
 * ici, les valeurs de départ et ce que chaque réglage veut dire.
 */
export const COIN_RULES = [
  { key: "robotEasy", label: "Robot Facile (victoire)", value: 5 },
  { key: "robotMedium", label: "Robot Moyen (victoire)", value: 10 },
  { key: "robotHard", label: "Robot Difficile (victoire)", value: 15 },
  { key: "robotExpert", label: "Robot Expert (victoire)", value: 20 },
  { key: "robotDayCap", label: "Plafond robot par jour", value: 100 },
  { key: "onlineWin", label: "En ligne : victoire", value: 30 },
  { key: "onlineDraw", label: "En ligne : nul", value: 15 },
  { key: "onlineLoss", label: "En ligne : défaite jouée jusqu'au bout", value: 10 },
  { key: "onlinePerOpponent", label: "Victoires payées par jour contre le même adversaire", value: 5 },
  { key: "tourneyJoin", label: "Tournoi : participation", value: 20 },
  { key: "tourneyRound", label: "Tournoi : tour gagné", value: 30 },
  { key: "tourneyFinalist", label: "Tournoi : finaliste", value: 75 },
  { key: "tourneyWinner", label: "Tournoi : vainqueur", value: 150 },
  { key: "tourneyOfficial", label: "Tournoi officiel : multiplié par", value: 2 },
  { key: "defiCap", label: "Défis : plafond de pièces par jour (chaque défi a son montant)", value: 80 },
  { key: "loginDay", label: "Connexion du jour", value: 5 },
  { key: "loginWeek", label: "7e jour de connexion de suite (en plus)", value: 50 },
];

export const COIN_DEFAULTS = Object.fromEntries(COIN_RULES.map((rule) => [rule.key, rule.value]));

/** Les règles enregistrées, complétées par les valeurs de départ ; chaque valeur est un entier de 0 à 10 000. */
export function cleanCoinRules(input) {
  const out = { ...COIN_DEFAULTS };
  if (input && typeof input === "object") {
    for (const key of Object.keys(COIN_DEFAULTS)) {
      const n = Math.round(Number(input[key]));
      if (Number.isFinite(n) && input[key] !== "" && input[key] != null) out[key] = Math.max(0, Math.min(10000, n));
    }
  }
  if (out.tourneyOfficial < 1) out.tourneyOfficial = 1;
  if (out.tourneyOfficial > 5) out.tourneyOfficial = 5;
  return out;
}

export function robotCoins(rules, level) {
  if (level === "easy") return rules.robotEasy;
  if (level === "medium") return rules.robotMedium;
  if (level === "hard") return rules.robotHard;
  if (level === "expert" || level === "veryhard") return rules.robotExpert;
  return 0;
}

/** Même règle que la page : le robot abandonne quand il est trop mené (sans objectif de score). */
const ROBOT_GAP = { easy: 10, medium: 12, hard: 15, veryhard: 18, expert: 22 };

/**
 * Rejoue une partie contre le robot en respectant l'ordre des tours (le joueur est la place 0).
 * Renvoie true seulement si le joueur a vraiment gagné :
 * - la feuille est finie et il gagne ;
 * - ou le robot a abandonné, mené d'assez de maisons ;
 * - ou le chrono de la partie est écoulé (ou maison en or) et il mène.
 */
export function robotWinChecked(settings, starter, moves, reason) {
  const game = createGame(settings, starter === 1 ? 1 : 0);
  for (const move of moves) {
    if (game.status !== "playing" || move.seat !== game.current) return false;
    if (!applyMove(game, { r: move.r, c: move.c }).ok) return false;
  }
  const [mine, theirs] = game.scores;
  if (game.status === "finished") return game.winner === 0;
  // Fin avant la feuille pleine : il faut une vraie partie (pas quelques coups puis « chrono écoulé »).
  if (moves.length < 20) return false;
  if (reason === "robot") {
    const gap = ROBOT_GAP[settings.difficulty] || ROBOT_GAP.medium;
    return !(Number(game.settings.scoreLimit) > 0) && mine - theirs >= gap;
  }
  // Chrono écoulé, ou maison en or après le chrono : il faut mener.
  if (reason === "time" || reason === "golden") return game.settings.timeMode === "global" && mine > theirs;
  return false;
}
