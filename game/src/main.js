// The forge's bootstrap: build the state, wire the controls, and either stage a
// screenshot scene (?shot=cover|howto|play|end&seed=N) or open the title screen
// and start the game clock. The clock ticks once a second while a forge is open.
import { bindInput } from './input.js';
import { render } from './render.js';
import { createGame, tick } from './state.js';
import { stageShot } from './shots.js';

const root = document.getElementById('app');
const game = createGame();

// Exposed for play-testing from the console and the CDP driver: the whole state
// is readable here, so a test can type, forge and finish a game by calling the
// same functions the keyboard calls.
window.__game = game;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seed = Number(params.get('seed') ?? '7') || 7;

bindInput(game, root, () => render(root, game));

if (shot) {
  stageShot(shot, game, seed);
} else {
  setInterval(() => {
    tick(game, 1);
    render(root, game);
  }, 1000);
}

render(root, game);
