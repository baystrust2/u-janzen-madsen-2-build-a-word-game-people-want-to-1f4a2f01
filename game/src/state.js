// The forge's state machine: title → how-to → playing → forge banner → results,
// with every rule in one place. The renderer reads this state and nothing else;
// input handlers call these functions and never touch the DOM themselves.
import { CONFIG } from './config.js';
import { pickBlends } from './words.js';
import { lettersRight, pointsFor } from './scoring.js';
import { mulberry32, shuffled } from './random.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_HOWTO = 'howto';
export const SCREEN_PLAY = 'play';
export const SCREEN_FORGED = 'forged';
export const SCREEN_RESULTS = 'results';

/** A fresh game that has not started yet. */
export function createGame() {
  return {
    screen: SCREEN_TITLE,
    blends: [],
    roundIndex: 0,
    typed: '',
    revealed: [],
    hintsUsed: 0,
    wrongSubmits: 0,
    roundStartedAt: 0,
    roundSeconds: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    forged: 0,
    missed: 0,
    timeLeft: CONFIG.GAME_SECONDS,
    lastForge: null,
    results: [],
    message: '',
    messageKind: '',
    startedAt: 0,
    finishedAt: 0,
    seed: 0,
    /** Where the how-to screen returns to (title, or the forge in progress). */
    returnScreen: SCREEN_TITLE,
  };
}

/** The blend the player is forging now. */
export function currentBlend(game) {
  return game.blends[game.roundIndex] ?? null;
}

/** Deal the game's blends and open the first forge. `seed` 0 means a fresh clock seed. */
export function startGame(game, seed = 0) {
  const useSeed = seed === 0 ? (Date.now() % 2147483647) : seed;
  const random = mulberry32(useSeed);
  game.seed = useSeed;
  game.blends = pickBlends((list) => shuffled(list, random));
  game.roundIndex = 0;
  game.score = 0;
  game.streak = 0;
  game.bestStreak = 0;
  game.forged = 0;
  game.missed = 0;
  game.results = [];
  game.lastForge = null;
  game.timeLeft = CONFIG.GAME_SECONDS;
  game.startedAt = Date.now();
  game.finishedAt = 0;
  openRound(game);
  game.screen = SCREEN_PLAY;
  return game;
}

/** Set up the current round's empty forge: fresh typing, no hints, no message. */
export function openRound(game) {
  game.typed = '';
  game.revealed = [];
  game.hintsUsed = 0;
  game.wrongSubmits = 0;
  game.roundStartedAt = Date.now();
  game.roundSeconds = 0;
  game.message = '';
  game.messageKind = '';
}

/** The letters the player has typed, padded with blanks to the blend's length. */
export function typedSlots(game) {
  const blend = currentBlend(game);
  if (!blend) return [];
  return blend.blend.split('').map((letter, i) => ({
    letter,
    typed: game.typed[i] ?? '',
    revealed: game.revealed.includes(i),
    filled: i < game.typed.length,
  }));
}

/** Type one letter into the forge, if there is room for it. */
export function typeLetter(game, letter) {
  const blend = currentBlend(game);
  if (!blend || game.screen !== SCREEN_PLAY) return false;
  if (game.typed.length >= blend.blend.length) return false;
  if (!/^[A-Z]$/.test(letter)) return false;
  game.typed += letter;
  game.message = '';
  return true;
}

/** Take back the last typed letter. */
export function backspace(game) {
  if (game.screen !== SCREEN_PLAY) return false;
  if (game.typed.length === 0) return false;
  game.typed = game.typed.slice(0, -1);
  game.message = '';
  return true;
}

/**
 * Hammer the typed word in. A full correct blend forges it and pays out; a wrong
 * full word costs points and shows which letters were right; a short word is
 * refused with a nudge and no penalty.
 */
export function submitBlend(game) {
  const blend = currentBlend(game);
  if (!blend || game.screen !== SCREEN_PLAY) return 'idle';
  if (game.typed.length < blend.blend.length) {
    game.message = `The blend needs ${blend.blend.length} letters — ${blend.blend.length - game.typed.length} more.`;
    game.messageKind = 'hint';
    return 'short';
  }
  if (game.typed !== blend.blend) {
    game.wrongSubmits += 1;
    game.score = Math.max(0, game.score - CONFIG.WRONG_SUBMIT_COST);
    const right = lettersRight(game.typed, blend.blend);
    game.message = `Not quite — ${right} of ${blend.blend.length} letters sit in the right slot.`;
    game.messageKind = 'wrong';
    return 'wrong';
  }
  const parts = pointsFor(blend, game.roundSeconds, game.streak, game.hintsUsed);
  game.score += parts.total;
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  game.forged += 1;
  game.lastForge = { blend, parts, seconds: game.roundSeconds };
  game.results.push({ blend, forged: true, points: parts.total, seconds: game.roundSeconds });
  game.screen = SCREEN_FORGED;
  return 'forged';
}

/** Reveal the next unrevealed letter of the blend, for the hint cost. */
export function revealLetter(game) {
  const blend = currentBlend(game);
  if (!blend || game.screen !== SCREEN_PLAY) return false;
  const next = blend.blend.split('').findIndex((_, i) => !game.revealed.includes(i) && i >= game.typed.length);
  const slot = next === -1
    ? blend.blend.split('').findIndex((_, i) => !game.revealed.includes(i))
    : next;
  if (slot === -1) return false;
  game.revealed.push(slot);
  game.hintsUsed += 1;
  game.message = `Letter ${slot + 1} revealed: ${blend.blend[slot]} (−${CONFIG.HINT_COST} pts)`;
  game.messageKind = 'hint';
  return true;
}

/** Give up on this blend: it counts as missed and the streak breaks. */
export function skipBlend(game) {
  const blend = currentBlend(game);
  if (!blend || game.screen !== SCREEN_PLAY) return false;
  game.missed += 1;
  game.streak = 0;
  game.results.push({ blend, forged: false, points: 0, seconds: game.roundSeconds });
  game.lastForge = { blend, parts: null, seconds: game.roundSeconds, skipped: true };
  game.screen = SCREEN_FORGED;
  return true;
}

/** Move on from the forge banner: next round, or the results when the forge is done. */
export function nextRound(game) {
  if (game.screen !== SCREEN_FORGED) return false;
  game.roundIndex += 1;
  if (game.roundIndex >= game.blends.length) {
    finishGame(game);
    return true;
  }
  openRound(game);
  game.screen = SCREEN_PLAY;
  return true;
}

/** Close the game: the clock stops and the results screen opens. */
export function finishGame(game) {
  game.finishedAt = Date.now();
  game.screen = SCREEN_RESULTS;
}

/** Tick the game clock by `seconds` (called once a second by the main loop). */
export function tick(game, seconds = 1) {
  if (game.screen !== SCREEN_PLAY && game.screen !== SCREEN_FORGED) return;
  game.timeLeft = Math.max(0, game.timeLeft - seconds);
  if (game.screen === SCREEN_PLAY) game.roundSeconds += seconds;
  if (game.timeLeft <= 0) finishGame(game);
}
