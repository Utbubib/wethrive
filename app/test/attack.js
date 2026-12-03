/* Browser attack checks for user text, storage and odd navigation (finish-it "exposed, light" loop:
   inputs, unplanned use, failure paths). Open test/attack.html on the running app (for example
   http://localhost:8123/test/attack.html). It loads the app in a frame, drives it, and prints the result.
   It wipes the app's saved data in this browser. Not part of the app: do not upload the test folder.
   Result: window.__attack = { pass: [...], fail: [...] } */
(async function () {
  var KEY = 'wethrive.v1', pass = [], fail = [];
  // document / location / navigator / Storage below always mean the app's frame, never this test page.
  var frame = window.document.getElementById('app-frame'), win, document, location, navigator, Storage;
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var check = function (name, ok, detail) { (ok ? pass : fail).push(name + (ok ? '' : ' -> ' + detail)); };
  var q = function (s) { return document.querySelector(s); };
  var type = function (sel, v) { var el = q(sel); el.value = v; el.dispatchEvent(new win.Event('input', { bubbles: true })); };
  var click = async function (sel) { q(sel).click(); await wait(120); };
  var boot = async function (raw, hash, query) { // a real page load with the given storage
    if (raw === undefined) localStorage.removeItem(KEY); else localStorage.setItem(KEY, raw);
    frame.src = 'about:blank'; await wait(40);
    await new Promise(function (r) { frame.onload = r; frame.src = '../index.html' + (query || '') + (hash || ''); });
    await wait(200);
    win = frame.contentWindow; document = win.document; location = win.location; navigator = win.navigator; Storage = win.Storage;
  };
  var demo = async function () { await boot(undefined, '', '?demo=1'); };
  var state = function () { return JSON.parse(localStorage.getItem(KEY)); };
  var XSS = '"><img src=x onerror="window.__pwn=1"><script>window.__pwn=1</scr' + 'ipt>';

  // --- lens 2: corrupt / hostile storage -> safe start, no crash
  var bad = ['{bad json', '[]', '"x"', 'null', '{"strengths":"x","sessions":7}',
    JSON.stringify({ strengths: ['Curiosity', 'Kindness', 'Hope', 'Creativity', 'Zest'], sessions: [{ beforeMood: 4, afterMood: 7, exerciseId: 'gratitude-letter', date: '2026-12-01T10:00:00Z', strength: XSS, beforeFeeling: XSS, recipient: XSS, text: XSS, note: XSS }], draft: { exerciseId: 'nope' } })];
  for (var i = 0; i < bad.length; i++) {
    await boot(bad[i], '#/history');
    check('storage ' + i + ' boots', !!q('#app').children.length && !win.__pwn, 'hash ' + location.hash);
  }
  check('hostile session renders as text', location.hash === '#/history' && /Gratitude Letter/.test(document.body.textContent) && !q('#app img[src="x"]'), location.hash);

  // --- lens 2: script-shaped text in every field stays text
  await demo();
  type('[data-input="thought"]', XSS); await click('[data-act="findExercise"]'); await click('[data-act="startExercise"]');
  type('[data-field="recipient"]', XSS); await click('[data-act="nextStep"]');
  type('[data-field="letter"]', XSS + '\n😀 café ‮abc'); await click('[data-act="nextStep"]'); await click('[data-act="nextStep"]');
  check('letter preview is text', !win.__pwn && !q('#app img[src="x"]') && q('.font-handwriting').textContent.indexOf('<img') >= 0, 'injected');
  await click('[data-act="finishExercise"]'); type('[data-input="note"]', XSS); await click('[data-act="completeAfter"]');
  check('result is text', location.hash === '#/result' && !win.__pwn && !q('#app img[src="x"]'), location.hash);
  location.hash = '#/history'; await wait(150);
  check('history is text', !win.__pwn && !q('#app img[src="x"]'), 'injected');

  // --- lens 2: empty letter -> no card, no send button, still a valid result
  await demo(); await click('[data-act="findExercise"]'); await click('[data-act="startExercise"]');
  await click('[data-act="nextStep"]'); await click('[data-act="nextStep"]'); await click('[data-act="nextStep"]');
  check('empty letter: no send on last step', !q('[data-act="sendLetter"]'), 'send shown');
  await click('[data-act="finishExercise"]'); await click('[data-act="skipAfter"]');
  check('empty letter + skip: result 4 -> 4, change 0, no after-feeling', location.hash === '#/result' && /You stayed at 4/.test(document.body.textContent) && !q('[data-act="sendLetter"]') && state().sessions[6].afterFeeling === null, document.querySelector('h2') && document.querySelector('h2').textContent);

  // --- spec 9: crisis words in any text box stop the exercise and show Support
  var spots = [
    ['thought', async function () { type('[data-input="thought"]', 'i want to kill myself'); }],
    ['recipient step', async function () { await click('[data-act="findExercise"]'); await click('[data-act="startExercise"]'); type('[data-field="recipient"]', 'Suicide'); }],
    ['letter', async function () { await click('[data-act="findExercise"]'); await click('[data-act="startExercise"]'); await click('[data-act="nextStep"]'); type('[data-field="letter"]', 'Dear Mom, I don’t want to live anymore'); }],
    ['recipient edit', async function () { await click('[data-act="findExercise"]'); await click('[data-act="startExercise"]'); await click('[data-act="editRecipient"]'); type('#recipient-input', 'self-harm'); }],
    ['note', async function () { await click('[data-act="findExercise"]'); await click('[data-act="startExercise"]'); await click('[data-act="nextStep"]'); await click('[data-act="nextStep"]'); await click('[data-act="nextStep"]'); await click('[data-act="finishExercise"]'); type('[data-input="note"]', 'better off dead'); }]
  ];
  for (var k = 0; k < spots.length; k++) {
    await demo(); await spots[k][1](); await wait(200);
    var st = state();
    check('crisis in ' + spots[k][0], location.hash === '#/support' && /We paused the exercise/.test(document.body.textContent) && st.draft === null && st.sessions.length === 6, location.hash + ' draft=' + JSON.stringify(st.draft) + ' sessions=' + st.sessions.length);
  }
  await demo(); await click('[data-act="findExercise"]'); await click('[data-act="startExercise"]'); await click('[data-act="nextStep"]');
  type('[data-field="letter"]', 'Thank you. This exam is killing me but you kept me going.'); await wait(100);
  check('ordinary words do not trigger it', location.hash === '#/do', location.hash);

  // --- lens 3: odd navigation
  await demo();
  var odd = { '#/do': '#/home', '#/after': '#/home', '#/result': '#/home', '#/exercise/nope': '#/library', '#/garbage': '#/home', '#/welcome': '#/home' };
  for (var h in odd) { location.hash = h; await wait(150); check('no draft: ' + h + ' -> ' + odd[h], location.hash === odd[h], location.hash); }
  await click('[data-act="findExercise"]'); await click('[data-act="startExercise"]');
  await click('[data-act="nextStep"]'); await click('[data-act="nextStep"]'); await click('[data-act="nextStep"]'); await click('[data-act="finishExercise"]');
  q('[data-act="completeAfter"]').click(); q('[data-act="completeAfter"]') && q('[data-act="completeAfter"]').click(); await wait(200);
  check('double submit saves one session', state().sessions.length === 7, state().sessions.length);
  location.hash = '#/after'; await wait(150); check('back to Mood After after saving -> Result', location.hash === '#/result', location.hash);
  await boot(localStorage.getItem(KEY), '#/result'); check('reload on Result keeps it', location.hash === '#/result' && /You stayed at 4|You went from/.test(document.body.textContent), location.hash);
  await boot(undefined, '#/history'); check('not onboarded: deep link -> Welcome', location.hash === '#/welcome', location.hash);
  location.hash = '#/support'; await wait(150); check('not onboarded: Support still opens', location.hash === '#/support' && /988/.test(document.body.textContent), location.hash);

  // --- lens 3: library start without a recent check-in asks for the mood first
  await demo(); var s0 = state(); s0.checkin.at = 0; await boot(JSON.stringify(s0), '#/exercise/woop');
  check('library start: mood asked, Start disabled', !!q('[data-act="exMood"]') && q('[data-act="startExercise"]').disabled, 'no ask');
  await click('[data-act="exMood"][data-v="3"]'); await click('[data-act="startExercise"]');
  check('library start: draft uses that mood', location.hash === '#/do' && state().draft.beforeMood === 3 && state().draft.beforeFeeling === null, JSON.stringify(state().draft));

  // --- lens 7: storage that throws -> app keeps working in memory
  await demo();
  var real = Storage.prototype.setItem; Storage.prototype.setItem = function () { throw new Error('QuotaExceededError'); };
  try { await click('[data-act="findExercise"]'); await click('[data-act="startExercise"]'); type('[data-field="recipient"]', 'Sam'); await click('[data-act="nextStep"]'); check('storage full: exercise still runs', location.hash === '#/do' && /to Sam/.test(q('h1').textContent), location.hash); }
  catch (e) { check('storage full: exercise still runs', false, e.message); }
  Storage.prototype.setItem = real;

  // --- lens 7: share failing or missing never throws
  await demo(); await click('[data-act="findExercise"]'); await click('[data-act="startExercise"]'); await click('[data-act="nextStep"]');
  type('[data-field="letter"]', 'Thank you.'); await click('[data-act="nextStep"]'); await click('[data-act="nextStep"]');
  var shared = null, realShare = navigator.share;
  try {
    Object.defineProperty(navigator, 'share', { configurable: true, value: function (d) { shared = d; return Promise.reject(new Error('AbortError')); } });
    await click('[data-act="sendLetter"]');
    check('send uses the share sheet with the letter', shared && shared.text === 'To Mom,\nThank you.', JSON.stringify(shared));
  } catch (e) { check('send uses the share sheet with the letter', false, e.message); }
  if (realShare) Object.defineProperty(navigator, 'share', { configurable: true, value: realShare }); else delete navigator.share;

  // --- phones: at 375px wide no screen pans sideways, and History fits without scrolling its table
  frame.style.width = '375px';
  var wide = [], fits = async function (hash) { location.hash = hash; await wait(150); if (document.documentElement.scrollWidth > 375) wide.push(hash + ' ' + document.documentElement.scrollWidth); };
  await boot(undefined, '#/welcome'); await fits('#/welcome'); await fits('#/strengths'); await fits('#/support');
  await demo(); await fits('#/home'); await fits('#/exercise/gratitude-letter'); await fits('#/library'); await fits('#/support'); await fits('#/history');
  check('phone 375px: no screen is wider than the screen', !wide.length, wide.join(', '));
  var tb = q('table'), shown = [].filter.call(document.querySelectorAll('svg[aria-label]'), function (s) { return s.getBoundingClientRect().width > 0; });
  check('phone 375px: History table fits, phone chart shown', tb.scrollWidth <= tb.parentElement.clientWidth && shown.length === 1 && shown[0].getAttribute('viewBox') === '0 0 300 220', tb.scrollWidth + ' in ' + tb.parentElement.clientWidth);
  frame.style.width = '1280px';

  localStorage.removeItem(KEY);
  window.__attack = { pass: pass, fail: fail };
  var NL = String.fromCharCode(10);
  window.document.getElementById('out').textContent = 'attack: ' + pass.length + ' passed, ' + fail.length + ' failed' + NL + NL +
    fail.map(function (x) { return 'FAIL ' + x; }).concat(pass.map(function (x) { return 'ok   ' + x; })).join(NL);
})();
