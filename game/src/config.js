// The forge's fixed numbers: one place for every tuning constant, so the rules
// a player reads on the how-to-play screen always match the game underneath.
export const CONFIG = {
  /** Blends forged in one game: 3 apprentice, 3 journeyman, 2 master. */
  ROUNDS_PER_GAME: 8,
  /** Whole-game clock, in seconds: when it hits zero the forge closes. */
  GAME_SECONDS: 150,
  /** Points for forging a blend: base plus a bonus per letter of the blend. */
  BASE_POINTS: 100,
  POINTS_PER_LETTER: 10,
  /** Speed bonus: up to this many points, shrinking with the seconds a blend took. */
  SPEED_BONUS_MAX: 60,
  SPEED_BONUS_SECONDS: 30,
  /** Each blend in a row without a miss adds 10% to the next forge, capped here. */
  STREAK_STEP: 0.1,
  STREAK_CAP: 2.0,
  /** A revealed letter costs this many points; a wrong Enter costs this many. */
  HINT_COST: 15,
  WRONG_SUBMIT_COST: 5,
  /** Tier multipliers on the forge points: masters pay more. */
  TIER_MULTIPLIER: { 1: 1.0, 2: 1.25, 3: 1.5 },
  /** Rank thresholds on the final score. */
  RANKS: [
    { min: 1400, title: 'GRAND BLENDSMITH', blurb: 'The forge sings your name.' },
    { min: 1100, title: 'MASTER BLENDSMITH', blurb: 'A wordsmith of rare metal.' },
    { min: 800, title: 'JOURNEYMAN SMITH', blurb: 'Solid steel, sharp edges.' },
    { min: 500, title: 'APPRENTICE SMITH', blurb: 'The sparks are catching.' },
    { min: 0, title: 'FORGE NOVICE', blurb: 'Keep hammering — the words will weld.' },
  ],
};

/** The rank a final score earns. */
export function rankFor(score) {
  for (const rank of CONFIG.RANKS) {
    if (score >= rank.min) return rank;
  }
  return CONFIG.RANKS[CONFIG.RANKS.length - 1];
}
