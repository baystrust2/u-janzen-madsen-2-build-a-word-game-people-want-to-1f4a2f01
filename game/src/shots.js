// The screenshot scenes behind ?shot=cover|howto|play|end&seed=…. Each one plays the
// real rules forward from a fresh game with a fixed seed, driving the same state
// functions the keyboard uses, so every frame is what a short game really looks
// like and the same seed always gives the same frame. No scene edits the DOM
// directly: the renderer draws the staged state like any other.
import {
  SCREEN_HOWTO, SCREEN_PLAY, SCREEN_RESULTS,
  backspace, nextRound, revealLetter, skipBlend, startGame, submitBlend, typeLetter,
} from './state.js';
import { mulberry32 } from './random.js';

/** Type a word through the real input path, fumbling a few letters first. */
function typeWord(game, word, random, typoChance) {
  for (const letter of word) {
    if (random() < typoChance) {
      typeLetter(game, String.fromCharCode(65 + Math.floor(random() * 26)));
      backspace(game);
    }
    typeLetter(game, letter);
  }
}

/** Play one blend correctly (with a few fumbled letters) and forge it. */
function forgeOne(game, random) {
  const blend = game.blends[game.roundIndex];
  if (random() < 0.5) revealLetter(game);
  typeWord(game, blend.blend, random, 0.25);
  // Staged play happens instantly, so give the forge a plausible hammer time:
  // the speed bonus and the results list quote it.
  game.roundSeconds = 4 + Math.floor(random() * 14);
  submitBlend(game);
  nextRound(game);
}

/**
 * Set the game to the named scene and return the screen to show. Any unknown
 * name stages the title screen.
 */
export function stageShot(name, game, seed) {
  const random = mulberry32(seed);
  startGame(game, seed);
  if (name === 'howto') {
    game.screen = SCREEN_HOWTO;
    game.returnScreen = 'title';
    return SCREEN_HOWTO;
  }
  if (name === 'cover') {
    // Three blends forged, the streak alive, mid-forge on the fourth with the
    // first letters typed and the feedback showing.
    forgeOne(game, random);
    forgeOne(game, random);
    forgeOne(game, random);
    const blend = game.blends[game.roundIndex];
    game.timeLeft = 112;
    typeWord(game, blend.blend.slice(0, 3), random, 0);
    return SCREEN_PLAY;
  }
  if (name === 'play') {
    // Round four in progress: two forged, one skipped, a hint revealed, and a
    // wrong letter typed and taken back so the red feedback shows.
    forgeOne(game, random);
    forgeOne(game, random);
    skipBlend(game);
    nextRound(game);
    const blend = game.blends[game.roundIndex];
    game.timeLeft = 87;
    typeLetter(game, blend.blend[0]);
    typeLetter(game, blend.blend[1]);
    // Reveal the next letter so the dashed amber hint slot shows, then fumble
    // one wrong letter and take it back so the red feedback shows.
    revealLetter(game);
    typeLetter(game, 'Q');
    backspace(game);
    return SCREEN_PLAY;
  }
  if (name === 'end') {
    // A finished game: six forged, two missed, the results screen with the
    // full blend list and the rank it earned.
    forgeOne(game, random);
    forgeOne(game, random);
    forgeOne(game, random);
    forgeOne(game, random);
    forgeOne(game, random);
    forgeOne(game, random);
    skipBlend(game);
    nextRound(game);
    skipBlend(game);
    nextRound(game);
    game.timeLeft = 23;
    game.screen = SCREEN_RESULTS;
    return SCREEN_RESULTS;
  }
  return 'title';
}
