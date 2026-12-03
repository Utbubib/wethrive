/* WeThrive rules (Build Spec section 6 and 9) as pure functions: no DOM, no storage.
   Checked by test/logic.test.js (run: node app/test/logic.test.js).
   "sessions" is always the saved list in the order sessions were saved (last = most recent). */
(function (root) {
  function last(sessions) { return sessions.length ? sessions[sessions.length - 1] : null; }
  function exercise(data, id) { return data.exercises.filter(function (e) { return e.id === id; })[0] || null; }
  function strength(data, name) { return data.strengths.filter(function (s) { return s.name === name; })[0] || null; }

  // 6.1 Every exercise in the order "Try a different one" walks them: the feeling's list first, then the rest.
  function cycleList(data, feeling) {
    var mine = (data.feelingExercises[feeling] || []).slice();
    data.exercises.forEach(function (e) { if (mine.indexOf(e.id) < 0) mine.push(e.id); });
    return mine;
  }

  // 6.1 Pick rule: the first exercise for the feeling that wasn't done in the most recent session.
  function pickExercise(data, feeling, sessions) {
    var list = data.feelingExercises[feeling] || [];
    var prev = last(sessions);
    var fresh = list.filter(function (id) { return !prev || prev.exerciseId !== id; });
    return fresh[0] || list[0] || data.exercises[0].id;
  }

  function nextExercise(data, feeling, currentId) {
    var list = cycleList(data, feeling);
    return list[(list.indexOf(currentId) + 1) % list.length];
  }

  // 6.2 Strength for the twist. It rotates: the strength ranked right after the one used last time
  // (rank 1 on the first session, back to rank 1 after rank 5). In demo mode the Gratitude Letter
  // always uses Creativity when it is one of the five.
  function pickStrength(strengths, sessions, opts) {
    if (!strengths.length) return null;
    if (opts && opts.demo && opts.exerciseId === 'gratitude-letter' && strengths.indexOf('Creativity') >= 0) return 'Creativity';
    var prev = last(sessions);
    var i = prev ? strengths.indexOf(prev.strength) : -1;
    return strengths[(i + 1) % strengths.length];
  }

  // 6.2 Exercise-specific twist when one exists, otherwise the strength's general twist.
  function twistFor(data, exerciseId, strengthName) {
    var specific = (data.twists[exerciseId] || {})[strengthName];
    if (specific) return { text: specific.text, hint: specific.hint || '', specific: true };
    var s = strength(data, strengthName);
    return { text: s ? s.twist : '', hint: '', specific: false };
  }

  // 6.3 Mood change = after - before, shown honestly.
  function change(s) { return s.afterMood - s.beforeMood; }
  function fmtChange(n) { return n > 0 ? '+' + n : n < 0 ? '−' + Math.abs(n) : '0'; }
  function fmtAvg(n) { var r = Math.round(n * 10) / 10; return (r > 0 ? '+' : r < 0 ? '−' : '') + Math.abs(r).toFixed(1); }

  // 6.4 Sessions with the same check-in feeling and exercise where mood went up. Card shows at 2 or more.
  function insightCount(sessions, feeling, exerciseId) {
    if (!feeling) return 0;
    return sessions.filter(function (s) {
      return s.beforeFeeling === feeling && s.exerciseId === exerciseId && change(s) > 0;
    }).length;
  }
  function timesWord(n) { return n === 2 ? 'twice' : n + ' times'; }

  // 6.5 Highest average change among exercises done at least twice (ties: the one done more often).
  function mostEffective(sessions) {
    var by = {};
    sessions.forEach(function (s) {
      var b = by[s.exerciseId] || (by[s.exerciseId] = { exerciseId: s.exerciseId, count: 0, sum: 0 });
      b.count++; b.sum += change(s);
    });
    var best = null;
    Object.keys(by).forEach(function (id) {
      var b = by[id]; if (b.count < 2) return;
      b.avg = b.sum / b.count;
      if (!best || b.avg > best.avg || (b.avg === best.avg && b.count > best.count)) best = b;
    });
    return best;
  }

  function averageChange(sessions) {
    if (!sessions.length) return null;
    return sessions.reduce(function (t, s) { return t + change(s); }, 0) / sessions.length;
  }

  function dayKey(iso) {
    var d = new Date(iso);
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }

  // Days in a row with a session, counting back from the latest session day; 0 if that day is older than yesterday.
  function streak(sessions, now) {
    var days = {}; sessions.forEach(function (s) { days[dayKey(s.date)] = true; });
    var keys = Object.keys(days).sort(); if (!keys.length) return 0;
    var d = new Date(now); d.setHours(12, 0, 0, 0);
    if (!days[dayKey(d)]) { d.setDate(d.getDate() - 1); if (!days[dayKey(d)]) return 0; }
    var n = 0; while (days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  // Chart data: the 7 most recent days that have sessions, oldest first, moods averaged per day.
  function chartDays(sessions) {
    var by = {};
    sessions.forEach(function (s) {
      var k = dayKey(s.date), b = by[k] || (by[k] = { key: k, date: s.date, before: 0, after: 0, n: 0 });
      b.before += s.beforeMood; b.after += s.afterMood; b.n++;
    });
    return Object.keys(by).sort().slice(-7).map(function (k) {
      var b = by[k];
      return { key: k, date: b.date, before: Math.round(b.before / b.n * 10) / 10, after: Math.round(b.after / b.n * 10) / 10, n: b.n };
    });
  }

  // Section 9: crisis words, ignoring case, curly apostrophes and extra spaces.
  function hasCrisis(text, words) {
    var t = String(text || '').toLowerCase().replace(/[‘’ʼ`]/g, '\'').replace(/\s+/g, ' ');
    return words.some(function (w) { return t.indexOf(w) >= 0; });
  }

  function isMood(n) { return typeof n === 'number' && n >= 1 && n <= 10 && Math.floor(n) === n; }

  // Whatever is in storage (possibly corrupt or hand-edited) -> a state the app can trust.
  function cleanState(raw, data) {
    var names = data.strengths.map(function (s) { return s.name; });
    var ids = data.exercises.map(function (e) { return e.id; });
    var r = raw && typeof raw === 'object' ? raw : {};
    var str = function (v, max) { return typeof v === 'string' ? v.slice(0, max) : ''; };
    var feeling = function (v) { return data.feelings.indexOf(v) >= 0 ? v : null; };
    var strengths = Array.isArray(r.strengths) ? r.strengths.filter(function (n, i, a) { return names.indexOf(n) >= 0 && a.indexOf(n) === i; }).slice(0, 5) : [];
    if (strengths.length !== 5) strengths = [];
    var sessions = (Array.isArray(r.sessions) ? r.sessions : []).filter(function (s) {
      return s && typeof s === 'object' && isMood(s.beforeMood) && isMood(s.afterMood) && ids.indexOf(s.exerciseId) >= 0 && !isNaN(new Date(s.date).getTime());
    }).slice(-500).map(function (s) {
      return {
        id: str(s.id, 40), date: new Date(s.date).toISOString(), beforeMood: s.beforeMood, beforeFeeling: feeling(s.beforeFeeling),
        exerciseId: s.exerciseId, strength: names.indexOf(s.strength) >= 0 ? s.strength : null, afterMood: s.afterMood,
        afterFeeling: feeling(s.afterFeeling), note: str(s.note, 2000), thought: str(s.thought, 500),
        recipient: str(s.recipient, 80), text: str(s.text, 20000)
      };
    });
    var c = r.checkin && typeof r.checkin === 'object' ? r.checkin : {};
    var d = r.draft && typeof r.draft === 'object' && ids.indexOf(r.draft.exerciseId) >= 0 && isMood(r.draft.beforeMood) && strengths.length ? r.draft : null;
    if (d) {
      var fields = {}, src = d.fields && typeof d.fields === 'object' ? d.fields : {};
      Object.keys(src).slice(0, 20).forEach(function (k) { fields[str(k, 30)] = str(src[k], 20000); });
      d = {
        id: str(d.id, 40) || 'd' + Date.now(), exerciseId: d.exerciseId, strength: names.indexOf(d.strength) >= 0 ? d.strength : strengths[0],
        beforeMood: d.beforeMood, beforeFeeling: feeling(d.beforeFeeling), thought: str(d.thought, 500), fields: fields,
        step: Math.max(0, Math.min(Math.floor(Number(d.step)) || 0, 9)), afterMood: isMood(d.afterMood) ? d.afterMood : null,
        afterFeeling: feeling(d.afterFeeling), note: str(d.note, 2000), done: d.done === true, savedId: str(d.savedId, 40)
      };
    }
    return {
      strengths: strengths, sessions: sessions, draft: d, demo: r.demo === true,
      checkin: { mood: isMood(c.mood) ? c.mood : 5, feeling: feeling(c.feeling), thought: str(c.thought, 500), at: Number(c.at) || 0 }
    };
  }

  // Demo state from data.demo (spec 8): demo strengths and six past sessions, Dec 2-7, 2026.
  function demoState(data) {
    var sessions = data.demo.sessions.map(function (s, i) {
      return {
        id: 'demo' + i, date: new Date(2026, 11, s.day, 18, 30).toISOString(), beforeMood: s.before, beforeFeeling: s.feeling,
        exerciseId: s.exercise, strength: s.strength, afterMood: s.after, afterFeeling: s.afterFeeling || null,
        note: '', thought: '', recipient: s.recipient || '', text: s.text || ''
      };
    });
    return cleanState({
      strengths: data.demo.strengths, sessions: sessions, demo: true,
      checkin: { mood: data.demo.checkin.mood, feeling: data.demo.checkin.feeling, at: 0 }
    }, data);
  }

  var Logic = {
    last: last, exercise: exercise, strength: strength, cycleList: cycleList, pickExercise: pickExercise, nextExercise: nextExercise,
    pickStrength: pickStrength, twistFor: twistFor, change: change, fmtChange: fmtChange, fmtAvg: fmtAvg, insightCount: insightCount,
    timesWord: timesWord, mostEffective: mostEffective, averageChange: averageChange, dayKey: dayKey, streak: streak,
    chartDays: chartDays, hasCrisis: hasCrisis, cleanState: cleanState, demoState: demoState
  };
  root.WETHRIVE_LOGIC = Logic;
  if (typeof module !== 'undefined' && module.exports) module.exports = Logic;
})(typeof window !== 'undefined' ? window : globalThis);
