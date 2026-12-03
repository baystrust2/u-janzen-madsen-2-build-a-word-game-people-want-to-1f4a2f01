// Forge arithmetic: what a forged blend is worth, and how a streak, a tier and a
// quick hammer raise it. Kept apart from the state machine so the how-to-play
// screen and the results screen can quote the same numbers the game pays.
import { CONFIG } from './config.js';

/** The streak multiplier for the next forge: +10% per unbroken forge, capped at x2. */
export function streakMultiplier(streak) {
  return Math.min(1 + streak * CONFIG.STREAK_STEP, CONFIG.STREAK_CAP);
}

/**
 * Points for forging `blend` in `secondsTaken`, at the current streak and tier,
 * minus the hint cost already spent on this blend. Returns the parts as well as
 * the total, so the forge banner can show the breakdown.
 */
export function pointsFor(blend, secondsTaken, streak, hintsUsed) {
  const base = CONFIG.BASE_POINTS + blend.blend.length * CONFIG.POINTS_PER_LETTER;
  const speed = Math.max(
    0,
    Math.round(CONFIG.SPEED_BONUS_MAX * (1 - secondsTaken / CONFIG.SPEED_BONUS_SECONDS)),
  );
  const multiplier = CONFIG.TIER_MULTIPLIER[blend.tier] * streakMultiplier(streak);
  const gross = Math.round((base + speed) * multiplier);
  const total = Math.max(0, gross - hintsUsed * CONFIG.HINT_COST);
  return { base, speed, multiplier, gross, hintCost: hintsUsed * CONFIG.HINT_COST, total };
}

/** How many of the typed letters sit in the right slot of the blend. */
export function lettersRight(typed, blend) {
  let right = 0;
  for (let i = 0; i < typed.length && i < blend.length; i += 1) {
    if (typed[i] === blend[i]) right += 1;
  }
  return right;
}
