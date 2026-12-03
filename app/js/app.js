/* WeThrive app: state (localStorage only), hash router, and the handlers behind every button.
   Flow (Build Spec 4): first visit Welcome -> Pick Strengths -> Profile -> Check-In;
   after that it opens on Check-In. Core loop: Check-In -> Your Exercise -> In Progress -> Mood After -> Result. */
(function () {
  var D = window.WETHRIVE_DATA, L = window.WETHRIVE_LOGIC, V = window.WETHRIVE_VIEWS;
  var KEY = 'wethrive.v1', app = document.getElementById('app');
  var CHECKIN_FRESH_MS = 30 * 60 * 1000; // a check-in older than this is asked again before a library exercise

  /* ---------- state ---------- */
  function load() {
    try { return L.cleanState(JSON.parse(localStorage.getItem(KEY)), D); } catch (e) { return L.cleanState(null, D); }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode or full storage: keep working in memory */ }
  }
  var state = load();
  var ui = { picking: null, filter: 'All', paused: false, plan: null };
  var timer = { draftId: null, total: 0, remaining: 0, running: false };

  /* ---------- helpers ---------- */
  function go(route) { if (location.hash === '#/' + route) render(); else location.hash = '#/' + route; }
  function onboarded() { return state.strengths.length === 5; }
  function draftEx() { return state.draft ? L.exercise(D, state.draft.exerciseId) : null; }
  function twist(exId, strength) { return L.twistFor(D, exId, strength); }
  function strengthFor(exId) { return L.pickStrength(state.strengths, state.sessions, { demo: state.demo, exerciseId: exId }); }
  function checkinFresh() { return Date.now() - state.checkin.at < CHECKIN_FRESH_MS; }

  // Spec 9: crisis words anywhere the user types -> stop the exercise, show Support.
  function crisis(text) {
    if (!L.hasCrisis(text, D.crisisWords)) return false;
    state.draft = null; state.checkin.thought = ''; ui.plan = null; ui.paused = true; timer.running = false;
    save(); go('support');
    return true;
  }

  function startDraft(exId, mood, feeling) {
    var fields = {};
    if (state.demo && exId === 'gratitude-letter') fields.recipient = D.demo.recipient;
    state.draft = {
      id: 'd' + Date.now(), exerciseId: exId, strength: strengthFor(exId), beforeMood: mood, beforeFeeling: feeling || null,
      thought: state.checkin.thought || '', fields: fields, step: 0, afterMood: null, afterFeeling: null, note: '', done: false, savedId: ''
    };
    state.checkin.thought = '';
    save();
  }

  function sessionText(ex, d) {
    if (ex.letter) return (d.fields.letter || '').trim();
    var seen = {}, parts = [];
    ex.steps.forEach(function (s) {
      if (!s.field || seen[s.field]) return; seen[s.field] = true;
      var v = (d.fields[s.field] || '').trim(); if (v) parts.push(v);
    });
    return parts.join('\n');
  }

  function finishSession(withFeeling) {
    var d = state.draft, ex = draftEx(); if (!d || !ex) return;
    if (d.afterMood == null) d.afterMood = d.beforeMood;
    if (crisis(d.note)) return;
    var s = {
      id: 's' + Date.now(), date: new Date().toISOString(), beforeMood: d.beforeMood, beforeFeeling: d.beforeFeeling,
      exerciseId: d.exerciseId, strength: d.strength, afterMood: d.afterMood, afterFeeling: withFeeling ? d.afterFeeling : null,
      note: withFeeling ? d.note : '', thought: d.thought, recipient: (d.fields.recipient || '').trim(), text: sessionText(ex, d)
    };
    if (!d.savedId) { state.sessions.push(s); d.savedId = s.id; }
    d.done = true; timer.running = false; save(); go('result');
  }

  function sendLetter() {
    var d = state.draft; if (!d) return;
    var text = V.letterText((d.fields.recipient || '').trim(), (d.fields.letter || '').trim());
    if (navigator.share) { navigator.share({ title: 'A letter for you', text: text }).catch(function () { /* cancelled */ }); return; }
    location.href = 'mailto:?subject=' + encodeURIComponent('A letter for you') + '&body=' + encodeURIComponent(text);
  }

  /* ---------- timer (a guide only: it never blocks Next or Finish) ---------- */
  function syncTimer() {
    var d = state.draft, ex = draftEx();
    if (d && ex && timer.draftId !== d.id) timer = { draftId: d.id, total: ex.minutes * 60, remaining: ex.minutes * 60, running: true };
  }
  setInterval(function () {
    if (!timer.running || timer.remaining <= 0 || route().name !== 'do') return;
    timer.remaining--;
    var t = document.getElementById('timer-display'), r = document.getElementById('timer-ring');
    if (t) t.textContent = V.timerText(timer.remaining);
    if (r) r.style.strokeDashoffset = V.ringOffset(timer.remaining, timer.total);
  }, 1000);

  /* ---------- router ---------- */
  function route() {
    var parts = location.hash.replace(/^#\/?/, '').split('/');
    return { name: parts[0] || '', arg: decodeURIComponent(parts[1] || '') };
  }

  function render() {
    var r = route(), name = r.name, html, fx = 'fx-b';
    if (!onboarded() && ['welcome', 'strengths', 'support'].indexOf(name) < 0) return go('welcome');
    if (onboarded() && (name === '' || name === 'welcome')) return go('home');
    if (name !== 'support') ui.paused = false;
    if (name !== 'strengths') ui.picking = null;

    if (name === 'welcome') { fx = 'fx-a'; html = V.welcome(); }
    else if (name === 'strengths') {
      if (!ui.picking) ui.picking = state.strengths.slice();
      html = V.strengths({ selected: ui.picking });
    }
    else if (name === 'profile') { fx = 'fx-a'; html = V.profile({ strengths: state.strengths }); }
    else if (name === 'home') {
      if (state.draft && state.draft.done) { state.draft = null; save(); }
      html = V.home({ state: state });
    }
    else if (name === 'exercise') {
      var ex = L.exercise(D, r.arg); if (!ex) return go('library');
      // ui.plan = how this exercise was reached. Opened from the library (or after a reload): reuse a check-in from
      // the last 30 minutes, otherwise ask for the mood on this screen so every session has a real "before".
      if (!ui.plan || ui.plan.exerciseId !== ex.id) {
        ui.plan = checkinFresh() ? { exerciseId: ex.id, mood: state.checkin.mood, feeling: state.checkin.feeling, fromLibrary: true, askMood: false }
          : { exerciseId: ex.id, mood: null, feeling: null, fromLibrary: true, askMood: true };
      }
      var st = strengthFor(ex.id);
      html = V.exercise({ ex: ex, strength: st, twist: twist(ex.id, st), feeling: ex.feelings.indexOf(ui.plan.feeling) >= 0 ? ui.plan.feeling : null, fromLibrary: ui.plan.fromLibrary, askMood: ui.plan.askMood, mood: ui.plan.mood });
    }
    else if (name === 'do') {
      var e1 = draftEx(); if (!e1 || state.draft.done) return go('home');
      state.draft.step = Math.min(state.draft.step, e1.steps.length - 1);
      syncTimer();
      html = V.doing({ ex: e1, draft: state.draft, twist: twist(e1.id, state.draft.strength), timer: timer });
    }
    else if (name === 'after') {
      var e2 = draftEx(); if (!e2) return go('home');
      if (state.draft.done) return go('result');
      if (state.draft.afterMood == null) state.draft.afterMood = state.draft.beforeMood;
      html = V.after({ ex: e2, draft: state.draft });
    }
    else if (name === 'result') {
      var d = state.draft, s = d && d.done ? state.sessions.filter(function (x) { return x.id === d.savedId; })[0] : null;
      if (!s) return go('home');
      fx = 'fx-c';
      html = V.result({ session: s, ex: L.exercise(D, s.exerciseId), insightN: L.insightCount(state.sessions, s.beforeFeeling, s.exerciseId) });
    }
    else if (name === 'history') { fx = 'fx-c'; html = V.history({ state: state, streak: L.streak(state.sessions, new Date()) }); }
    else if (name === 'library') { fx = 'fx-c'; html = V.library({ filter: ui.filter }); }
    else if (name === 'support') { fx = 'fx-c'; html = V.support({ paused: ui.paused, onboarded: onboarded() }); }
    else return go(onboarded() ? 'home' : 'welcome');

    app.className = fx;
    app.innerHTML = html;
    document.title = D.name;
    if (render.last !== name + '/' + r.arg) window.scrollTo(0, 0);
    render.last = name + '/' + r.arg;
  }

  /* ---------- actions (data-act) ---------- */
  var act = {
    toggleStrength: function (el) {
      var name = el.getAttribute('data-v'), i = ui.picking.indexOf(name);
      if (i >= 0) ui.picking.splice(i, 1); else if (ui.picking.length < 5) ui.picking.push(name); else return;
      var y = window.scrollY; render(); window.scrollTo(0, y);
    },
    saveStrengths: function () {
      if (ui.picking.length !== 5) return;
      state.strengths = ui.picking.slice(); ui.picking = null; save(); go('profile');
    },
    mood: function (el) { setHomeMood(Number(el.getAttribute('data-v'))); },
    feeling: function (el) {
      var f = el.getAttribute('data-v');
      state.checkin.feeling = state.checkin.feeling === f ? null : f; state.checkin.at = Date.now(); save();
      var y = window.scrollY; render(); window.scrollTo(0, y);
    },
    findExercise: function () {
      var c = state.checkin; if (!c.feeling || crisis(c.thought)) return;
      c.at = Date.now();
      var id = L.pickExercise(D, c.feeling, state.sessions);
      ui.plan = { exerciseId: id, mood: c.mood, feeling: c.feeling, fromLibrary: false, askMood: false };
      save(); go('exercise/' + id);
    },
    quickBreathe: function () {
      if (crisis(state.checkin.thought)) return;
      state.checkin.at = Date.now();
      startDraft('finger-breathing', state.checkin.mood, state.checkin.feeling); go('do');
    },
    exMood: function (el) { if (ui.plan) { ui.plan.mood = Number(el.getAttribute('data-v')); var y = window.scrollY; render(); window.scrollTo(0, y); } },
    toggleAngles: function (el) {
      var box = document.getElementById('prompt-content'), hidden = box.classList.toggle('hidden');
      document.getElementById('prompt-chevron').style.transform = hidden ? 'rotate(-90deg)' : 'rotate(0deg)';
      el.setAttribute('aria-expanded', String(!hidden));
    },
    startExercise: function () {
      var p = ui.plan; if (!p || !p.mood) return;
      if (p.askMood) { state.checkin.mood = p.mood; state.checkin.at = Date.now(); }
      startDraft(p.exerciseId, p.mood, p.feeling); ui.plan = null; go('do');
    },
    tryDifferent: function () {
      var p = ui.plan; if (!p) return;
      var next = L.nextExercise(D, p.feeling, p.exerciseId);
      ui.plan = { exerciseId: next, mood: p.mood, feeling: p.feeling, fromLibrary: p.fromLibrary, askMood: p.askMood };
      go('exercise/' + next);
    },
    step: function (el) { moveStep(Number(el.getAttribute('data-v'))); },
    nextStep: function () { moveStep(state.draft.step + 1); },
    prevStep: function () { moveStep(state.draft.step - 1); },
    finishExercise: function () {
      if (!state.draft || crisisInDraft()) return;
      timer.running = false; save(); go('after');
    },
    timerToggle: function () {
      timer.running = !timer.running;
      document.getElementById('timer-icon').textContent = timer.running ? 'pause_circle' : 'play_circle';
      document.getElementById('timer-label').textContent = timer.running ? 'Pause' : 'Resume';
    },
    editRecipient: function () {
      var form = document.getElementById('recipient-edit-form');
      if (!form.classList.toggle('hidden')) document.getElementById('recipient-input').focus();
    },
    saveRecipient: function () {
      var v = document.getElementById('recipient-input').value.trim().slice(0, 80);
      if (crisis(v)) return;
      state.draft.fields.recipient = v; save(); render();
    },
    sendLetter: sendLetter,
    afterFeeling: function (el) {
      var f = el.getAttribute('data-v');
      state.draft.afterFeeling = state.draft.afterFeeling === f ? null : f; save();
      var y = window.scrollY; render(); window.scrollTo(0, y);
    },
    completeAfter: function () { finishSession(true); },
    skipAfter: function () { finishSession(false); },
    doAnother: function () { state.draft = null; save(); go('home'); },
    filter: function (el) { ui.filter = el.getAttribute('data-v'); render(); },
    copyNumber: function (el) {
      var text = el.getAttribute('data-v'), label = el.querySelector('span:last-child');
      var done = function () { label.textContent = 'Copied'; setTimeout(function () { label.textContent = 'Copy'; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
      else { fallbackCopy(text); done(); }
    },
    loadDemo: function () {
      if ((state.sessions.length || onboarded()) && !confirm('Replace what is saved on this device with the demo data?')) return;
      loadDemo(); go('home');
    }
  };

  function fallbackCopy(text) {
    var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); } catch (e) { /* nothing more to try */ }
    document.body.removeChild(t);
  }
  function loadDemo() { state = L.demoState(D); ui.plan = null; timer.draftId = null; save(); }

  function crisisInDraft() {
    var d = state.draft; if (!d) return false;
    return crisis(Object.keys(d.fields).map(function (k) { return d.fields[k]; }).join('\n'));
  }
  function moveStep(i) {
    var ex = draftEx(); if (!ex || crisisInDraft()) return;
    state.draft.step = Math.max(0, Math.min(i, ex.steps.length - 1)); save(); render(); window.scrollTo(0, 0);
  }
  function setHomeMood(n) {
    state.checkin.mood = n; state.checkin.at = Date.now(); save();
    var slider = document.getElementById('mood-slider'); if (slider) slider.value = n;
    var label = document.getElementById('mood-label'); if (label) label.textContent = n + '.0';
    var desc = document.getElementById('mood-desc'); if (desc) desc.textContent = '• ' + D.moodLabels[n];
    Array.prototype.forEach.call(document.querySelectorAll('[data-tick]'), function (b) {
      b.className = Number(b.getAttribute('data-tick')) === n ? V.cls.tickOn : V.cls.tickOff;
    });
  }
  function setAfterMood(n) {
    var d = state.draft; if (!d) return;
    d.afterMood = n; save();
    document.getElementById('mood-score').textContent = n;
    document.getElementById('mood-label-display').textContent = D.afterLabels[n];
    document.getElementById('mood-shift-badge').textContent = V.shiftText(n - d.beforeMood);
    document.getElementById('journey-after').textContent = n;
    document.getElementById('mood-arc').style.strokeDashoffset = V.arcOffset(n);
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (el && !el.disabled && act[el.getAttribute('data-act')]) { e.preventDefault(); act[el.getAttribute('data-act')](el); return; }
    var pt = e.target.closest ? e.target.closest('.chart-day-group') : null;
    if (pt) showTip(pt);
  });
  document.addEventListener('mouseover', function (e) { var pt = e.target.closest ? e.target.closest('.chart-day-group') : null; if (pt) showTip(pt); });
  document.addEventListener('mouseout', function (e) {
    var pt = e.target.closest ? e.target.closest('.chart-day-group') : null, tip = document.getElementById('chart-tooltip');
    if (pt && tip) { tip.classList.remove('opacity-100'); tip.classList.add('opacity-0'); }
  });
  function showTip(g) {
    var tip = document.getElementById('chart-tooltip'); if (!tip) return;
    document.getElementById('tooltip-day').textContent = g.getAttribute('data-day');
    document.getElementById('tooltip-before').textContent = 'Before: ' + g.getAttribute('data-before');
    document.getElementById('tooltip-after').textContent = 'After: ' + g.getAttribute('data-after') + ' (' + g.getAttribute('data-delta') + ')';
    tip.classList.remove('opacity-0'); tip.classList.add('opacity-100');
  }

  document.addEventListener('input', function (e) {
    var el = e.target, field = el.getAttribute('data-field'), input = el.getAttribute('data-input');
    if (field && state.draft) {
      if (crisis(el.value)) return;
      state.draft.fields[field] = el.value; save();
      var wc = document.getElementById('word-count'); if (wc) wc.textContent = V.wordCount(el.value);
      var rd = document.getElementById('recipient-display'); if (rd && field === 'recipient') rd.textContent = 'Writing to: ' + (el.value.trim() || '...');
    } else if (input === 'mood') setHomeMood(Number(el.value));
    else if (input === 'afterMood') setAfterMood(Number(el.value));
    else if (input === 'thought') { if (crisis(el.value)) return; state.checkin.thought = el.value; save(); }
    else if (input === 'note' && state.draft) { if (crisis(el.value)) return; state.draft.note = el.value; save(); }
    else if (el.hasAttribute('data-crisis')) crisis(el.value);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || e.target.tagName !== 'INPUT') return;
    if (e.target.getAttribute('data-field') && state.draft) { e.preventDefault(); var ex = draftEx(); if (state.draft.step < ex.steps.length - 1) act.nextStep(); }
    else if (e.target.id === 'recipient-input') { e.preventDefault(); act.saveRecipient(); }
  });

  window.addEventListener('hashchange', render);

  /* ---------- start ---------- */
  // ?demo=1 (spec 8): load the demo profile and the six seeded sessions, then drop the query from the address.
  if (/[?&]demo=1\b/.test(location.search)) {
    loadDemo();
    try { history.replaceState(null, '', location.pathname + '#/home'); } catch (e) { location.hash = '#/home'; }
  }
  render();
})();
