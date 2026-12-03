// The forge's face: every screen is built from the game state as HTML, so what
// the screenshots show is exactly what a player sees. No canvas, no images: big
// letters, molten amber on charcoal, readable at a glance when shrunk.
import { CONFIG, rankFor } from './config.js';
import {
  SCREEN_FORGED, SCREEN_HOWTO, SCREEN_PLAY, SCREEN_RESULTS, SCREEN_TITLE,
  currentBlend, typedSlots,
} from './state.js';
import { lettersRight, streakMultiplier } from './scoring.js';
import { tierName } from './words.js';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function header(game) {
  const lowTime = game.timeLeft <= 30;
  return `
  <header class="hud">
    <div class="brand">BLEND<span>SMITH</span></div>
    <div class="hud-stats">
      <div class="stat"><label>SCORE</label><strong>${game.score}</strong></div>
      <div class="stat"><label>STREAK</label><strong>🔥 ${game.streak} <em>×${streakMultiplier(game.streak).toFixed(1)}</em></strong></div>
      <div class="stat ${lowTime ? 'low' : ''}"><label>TIME</label><strong>${formatTime(game.timeLeft)}</strong></div>
      <div class="stat"><label>FORGE</label><strong>${Math.min(game.roundIndex + 1, game.blends.length || 8)} / ${game.blends.length || 8}</strong></div>
    </div>
  </header>`;
}

function ingot(word, kind) {
  return `<div class="ingot ${kind}"><span class="ingot-label">${kind === 'ingot-a' ? 'WORD 1' : 'WORD 2'}</span><strong>${esc(word)}</strong></div>`;
}

function slots(game) {
  const blend = currentBlend(game);
  const cells = typedSlots(game).map((slot) => {
    const cls = !slot.filled ? 'empty'
      : slot.typed === slot.letter ? 'right'
      : 'wrong';
    const shown = slot.filled ? slot.typed : (slot.revealed ? slot.letter : '');
    const mark = slot.revealed && !slot.filled ? 'revealed' : '';
    return `<div class="slot ${cls} ${mark}">${esc(shown)}</div>`;
  }).join('');
  const right = lettersRight(game.typed, blend.blend);
  return `
  <div class="blend-slots">${cells}</div>
  <p class="slot-count">${game.typed.length > 0 ? `${right} of ${blend.blend.length} letters in the right slot` : `${blend.blend.length} letters — type the welded word`}</p>`;
}

function keyboard() {
  const rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
  return `<div class="keyboard">${rows.map((row) => `<div class="key-row">${row.split('').map((letter) => `<button class="key" data-letter="${letter}" type="button">${letter}</button>`).join('')}</div>`).join('')}</div>`;
}

function forgedList(game) {
  if (game.results.length === 0) {
    return `<p class="muted">Nothing forged yet — weld your first blend to start the list.</p>`;
  }
  return `<ul class="forged-list">${game.results.map((r) => `
    <li class="${r.forged ? 'forged' : 'missed'}">
      <span class="blend-word">${esc(r.blend.blend)}</span>
      <span class="blend-src">${esc(r.blend.a)} + ${esc(r.blend.b)}</span>
      <span class="blend-points">${r.forged ? `+${r.points}` : 'MISSED'}</span>
    </li>`).join('')}</ul>`;
}

function playScreen(game) {
  const blend = currentBlend(game);
  return `
  ${header(game)}
  <main class="play-grid">
    <section class="forge">
      <div class="forge-head">
        <span class="tier-badge">${tierName(blend.tier)}</span>
        <span class="clue">“${esc(blend.clue)}”</span>
        <button class="link-btn" data-action="howto" type="button">How to play (?)</button>
      </div>
      <div class="ingots">
        ${ingot(blend.a, 'ingot-a')}
        <div class="weld">+</div>
        ${ingot(blend.b, 'ingot-b')}
        <div class="weld">→</div>
        <div class="ingot ingot-blend"><span class="ingot-label">THE BLEND</span><strong>?</strong></div>
      </div>
      ${slots(game)}
      <p class="message ${game.messageKind}">${esc(game.message || 'Weld the two words into one real word.')}</p>
      <div class="actions">
        <button class="btn primary" data-action="submit" type="button">FORGE IT ⏎</button>
        <button class="btn" data-action="hint" type="button">Reveal letter (H) −15</button>
        <button class="btn ghost" data-action="skip" type="button">Skip blend (S)</button>
      </div>
      ${keyboard()}
      <p class="keys-hint">Keyboard: type letters · ⏎ forge · ⌫ undo · H reveal · S skip · ? help</p>
    </section>
    <aside class="side">
      <h2>FORGED SO FAR</h2>
      ${forgedList(game)}
      <h2>HOW POINTS WORK</h2>
      <ul class="rules-mini">
        <li><b>100 + 10/letter</b> per forged blend</li>
        <li><b>Speed bonus</b> up to +60 for a fast forge</li>
        <li><b>Streak ×</b> +10% per forge in a row (max ×2)</li>
        <li><b>Master ×1.5</b> · journeyman ×1.25</li>
        <li>Hint −15 · wrong forge −5</li>
      </ul>
    </aside>
  </main>`;
}

function forgedScreen(game) {
  const last = game.lastForge;
  const isLast = game.roundIndex >= game.blends.length - 1;
  const body = last.skipped
    ? `<div class="banner missed-banner"><div class="banner-title">SKIPPED</div>
       <p>The blend was <strong>${esc(last.blend.blend)}</strong> — ${esc(last.blend.a)} + ${esc(last.blend.b)}.</p>
       <p class="muted">The streak is broken. The next forge starts fresh.</p></div>`
    : `<div class="banner"><div class="banner-title">⚒ FORGED!</div>
       <p class="banner-word">${esc(last.blend.blend)}</p>
       <p class="muted">${esc(last.blend.a)} + ${esc(last.blend.b)} — “${esc(last.blend.clue)}”</p>
       <table class="breakdown">
         <tr><td>Base (100 + 10 × ${last.blend.blend.length} letters)</td><td>${last.parts.base}</td></tr>
         <tr><td>Speed bonus (${last.seconds}s)</td><td>+${last.parts.speed}</td></tr>
         <tr><td>Multiplier (tier × streak)</td><td>×${last.parts.multiplier.toFixed(2)}</td></tr>
         ${last.parts.hintCost > 0 ? `<tr><td>Hints used</td><td>−${last.parts.hintCost}</td></tr>` : ''}
         <tr class="total"><td>Forge points</td><td>+${last.parts.total}</td></tr>
       </table></div>`;
  return `
  ${header(game)}
  <main class="center">
    ${body}
    <p class="score-line">Score <strong>${game.score}</strong> · Streak <strong>🔥 ${game.streak}</strong> · ${formatTime(game.timeLeft)} left</p>
    <button class="btn primary big" data-action="next" type="button">${isLast ? 'SEE RESULTS ⏎' : 'NEXT FORGE ⏎'}</button>
  </main>`;
}

function titleScreen(game) {
  return `
  <main class="center title">
    <div class="logo">BLEND<span>SMITH</span></div>
    <p class="tagline">Weld two words into one. The portmanteau forge.</p>
    <div class="example">
      <div class="ingot ingot-a"><span class="ingot-label">WORD 1</span><strong>SMOKE</strong></div>
      <div class="weld">+</div>
      <div class="ingot ingot-b"><span class="ingot-label">WORD 2</span><strong>FOG</strong></div>
      <div class="weld">→</div>
      <div class="ingot ingot-blend"><span class="ingot-label">THE BLEND</span><strong>SMOG</strong></div>
    </div>
    <p class="title-facts">8 blends · 150 seconds · streaks multiply your points</p>
    <div class="actions center-actions">
      <button class="btn primary big" data-action="start" type="button">START FORGING ⏎</button>
      <button class="btn big" data-action="howto" type="button">HOW TO PLAY (?)</button>
    </div>
    <p class="muted">A fresh twist on wordplay: every answer is a real portmanteau — two words welded into one.</p>
  </main>`;
}

function howtoScreen(game) {
  return `
  <main class="center howto">
    <h1>HOW TO PLAY</h1>
    <p class="tagline">Two words go into the forge. One welded word comes out.</p>
    <div class="howto-grid">
      <section>
        <h2>THE TWIST</h2>
        <p>Every answer is a <b>portmanteau</b>: the front of one word welded to the tail of another.</p>
        <p><b>SMOKE + FOG → SMOG</b> · <b>BREAKFAST + LUNCH → BRUNCH</b> · <b>MOTOR + HOTEL → MOTEL</b></p>
        <p>The clue tells you what the blend means. Type the welded word, letter by letter.</p>
      </section>
      <section>
        <h2>CONTROLS</h2>
        <ul>
          <li><b>Type letters</b> or click the on-screen keys</li>
          <li><b>⏎ Enter</b> — forge the word</li>
          <li><b>⌫ Backspace</b> — undo a letter</li>
          <li><b>H</b> — reveal a letter (−15 pts)</li>
          <li><b>S</b> — skip this blend (breaks your streak)</li>
          <li><b>?</b> — this screen, any time</li>
        </ul>
      </section>
      <section>
        <h2>SCORING</h2>
        <ul>
          <li><b>100 + 10 per letter</b> for each forged blend</li>
          <li><b>Speed bonus</b> up to +60 for a fast forge</li>
          <li><b>Streak multiplier</b> +10% per forge in a row, up to ×2</li>
          <li><b>Master blends ×1.5</b>, journeyman ×1.25</li>
          <li>Wrong forge −5 · 8 blends · 150 seconds on the clock</li>
        </ul>
      </section>
      <section>
        <h2>READ THE FEEDBACK</h2>
        <p>Typed letters turn <span class="swatch right">green</span> in the right slot and <span class="swatch wrong">red</span> in the wrong one, as you type. The counter under the slots tells you how many letters already sit right.</p>
      </section>
    </div>
    <div class="actions center-actions">
      <button class="btn primary big" data-action="start" type="button">START FORGING ⏎</button>
      <button class="btn big" data-action="back" type="button">BACK</button>
    </div>
  </main>`;
}

function resultsScreen(game) {
  const rank = rankFor(game.score);
  const accuracy = game.results.length === 0 ? 0
    : Math.round((game.forged / game.results.length) * 100);
  const secondsUsed = CONFIG.GAME_SECONDS - game.timeLeft;
  return `
  <main class="center results">
    <p class="over-label">THE FORGE IS COLD</p>
    <h1 class="rank">${esc(rank.title)}</h1>
    <p class="tagline">${esc(rank.blurb)}</p>
    <p class="final-score">${game.score} <span>points</span></p>
    <div class="stat-grid">
      <div class="stat-box"><label>BLENDS FORGED</label><strong>${game.forged} / ${game.results.length}</strong></div>
      <div class="stat-box"><label>ACCURACY</label><strong>${accuracy}%</strong></div>
      <div class="stat-box"><label>BEST STREAK</label><strong>🔥 ${game.bestStreak}</strong></div>
      <div class="stat-box"><label>TIME USED</label><strong>${formatTime(secondsUsed)}</strong></div>
    </div>
    <ul class="forged-list results-list">${game.results.map((r) => `
      <li class="${r.forged ? 'forged' : 'missed'}">
        <span class="blend-word">${esc(r.blend.blend)}</span>
        <span class="blend-src">${esc(r.blend.a)} + ${esc(r.blend.b)} · ${tierName(r.blend.tier)}</span>
        <span class="blend-points">${r.forged ? `+${r.points} · ${r.seconds}s` : 'MISSED'}</span>
      </li>`).join('')}</ul>
    <div class="actions center-actions">
      <button class="btn primary big" data-action="start" type="button">FORGE AGAIN (R)</button>
    </div>
  </main>`;
}

/** Render the whole game into `root` from the state. Pure: same state, same HTML. */
export function render(root, game) {
  let html = '';
  if (game.screen === SCREEN_TITLE) html = titleScreen(game);
  else if (game.screen === SCREEN_HOWTO) html = howtoScreen(game);
  else if (game.screen === SCREEN_PLAY) html = playScreen(game);
  else if (game.screen === SCREEN_FORGED) html = forgedScreen(game);
  else if (game.screen === SCREEN_RESULTS) html = resultsScreen(game);
  root.innerHTML = html;
  document.title = `Blendsmith — ${game.screen === SCREEN_PLAY ? `Forge ${game.roundIndex + 1} of ${game.blends.length}` : 'the portmanteau forge'}`;
}
