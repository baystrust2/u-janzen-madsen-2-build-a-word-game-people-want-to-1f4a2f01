// Keyboard and mouse: one place for every way a player drives the forge. Clicks
// are delegated from the app root (the renderer rebuilds the DOM on every state
// change, so handlers must never hang on a button that gets replaced).
import {
  SCREEN_FORGED, SCREEN_HOWTO, SCREEN_PLAY, SCREEN_RESULTS, SCREEN_TITLE,
  backspace, nextRound, revealLetter, skipBlend, startGame, submitBlend, typeLetter,
} from './state.js';

/** Wire the game's controls. `onChange` runs after every action that changes state. */
export function bindInput(game, root, onChange) {
  root.addEventListener('click', (event) => {
    const letterBtn = event.target.closest('[data-letter]');
    if (letterBtn) {
      if (typeLetter(game, letterBtn.dataset.letter)) onChange();
      return;
    }
    const actionBtn = event.target.closest('[data-action]');
    if (!actionBtn) return;
    if (doAction(game, actionBtn.dataset.action)) onChange();
  });

  document.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    let handled = true;
    if (key === 'Enter') handled = doAction(game, 'confirm');
    else if (key === 'Backspace') handled = backspace(game);
    else if (/^[a-zA-Z]$/.test(key)) handled = typeLetter(game, key.toUpperCase());
    else if (key === 'h' || key === 'H') handled = doAction(game, 'hint');
    else if (key === 's' || key === 'S') handled = doAction(game, 'skip');
    else if (key === '?') handled = doAction(game, 'howto');
    else if (key === 'r' || key === 'R') handled = doAction(game, 'restart');
    else if (key === 'Escape') handled = doAction(game, 'back');
    else handled = false;
    if (handled) {
      event.preventDefault();
      onChange();
    }
  });
}

/**
 * One named action from a button or a key. Returns true when the state changed.
 * 'confirm' means Enter: forge on the play screen, advance on the banner, start
 * on the title and how-to screens, restart on the results screen.
 */
export function doAction(game, action) {
  switch (action) {
    case 'start':
      startGame(game);
      return true;
    case 'restart':
      if (game.screen === SCREEN_RESULTS) { startGame(game); return true; }
      return false;
    case 'confirm':
      if (game.screen === SCREEN_PLAY) return submitBlend(game) !== 'idle';
      if (game.screen === SCREEN_FORGED) return nextRound(game);
      if (game.screen === SCREEN_TITLE || game.screen === SCREEN_HOWTO) { startGame(game); return true; }
      if (game.screen === SCREEN_RESULTS) { startGame(game); return true; }
      return false;
    case 'submit':
      return submitBlend(game) !== 'idle';
    case 'hint':
      return revealLetter(game);
    case 'skip':
      return skipBlend(game);
    case 'next':
      return nextRound(game);
    case 'howto':
      if (game.screen === SCREEN_PLAY || game.screen === SCREEN_TITLE) {
        game.returnScreen = game.screen;
        game.screen = SCREEN_HOWTO;
        return true;
      }
      return false;
    case 'back':
      if (game.screen === SCREEN_HOWTO) { game.screen = game.returnScreen; return true; }
      return false;
    default:
      return false;
  }
}
