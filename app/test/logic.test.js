// Self-check for the rules in js/logic.js against Build Spec sections 6, 7 and 9.
// Run: node app/test/logic.test.js
const assert = require('assert');
const D = require('../js/data.js');
const L = require('../js/logic.js');

const s = (o) => Object.assign({ date: '2026-12-01T12:00:00.000Z', beforeMood: 4, afterMood: 7, beforeFeeling: 'Lonely', exerciseId: 'gratitude-letter', strength: 'Curiosity' }, o);
let n = 0; const ok = (name, fn) => { fn(); n++; console.log('ok  ' + name); };

ok('content: 10 exercises, 24 strengths, 8 feelings, spec durations', () => {
  assert.strictEqual(D.exercises.length, 10);
  assert.strictEqual(D.strengths.length, 24);
  assert.strictEqual(D.feelings.length, 8);
  const mins = Object.fromEntries(D.exercises.map(e => [e.id, e.minutes]));
  assert.deepStrictEqual(mins, { 'gratitude-letter': 5, 'three-good-things': 5, savoring: 5, kindness: 5, 'automatic-thoughts': 5, 'finger-breathing': 1, walk: 10, woop: 5, acr: 5, 'use-a-strength': 5 });
});

ok('content: every feeling maps to known exercises that list that feeling', () => {
  for (const f of D.feelings) {
    assert.ok(D.feelingExercises[f] && D.feelingExercises[f].length, f);
    for (const id of D.feelingExercises[f]) assert.ok(L.exercise(D, id).feelings.includes(f), f + ' -> ' + id);
  }
  for (const e of D.exercises) for (const f of e.feelings) assert.ok(D.feelingExercises[f].includes(e.id), e.id + ' tagged ' + f);
});

ok('6.1 pick: first exercise for the feeling', () => {
  assert.strictEqual(L.pickExercise(D, 'Lonely', []), 'gratitude-letter');
  assert.strictEqual(L.pickExercise(D, 'Anxious', []), 'finger-breathing');
});

ok('6.1 pick: skips the exercise done in the most recent session only', () => {
  assert.strictEqual(L.pickExercise(D, 'Lonely', [s({})]), 'kindness');
  assert.strictEqual(L.pickExercise(D, 'Lonely', [s({}), s({ exerciseId: 'walk' })]), 'gratitude-letter');
  assert.strictEqual(L.pickExercise(D, 'Tired', [s({ exerciseId: 'walk' })]), 'walk'); // only one option
});

ok('6.1 try a different one: feeling list, then the rest of the library, then around again', () => {
  const list = L.cycleList(D, 'Lonely');
  assert.deepStrictEqual(list.slice(0, 3), ['gratitude-letter', 'kindness', 'acr']);
  assert.strictEqual(list.length, 10);
  assert.strictEqual(new Set(list).size, 10);
  assert.strictEqual(L.nextExercise(D, 'Lonely', 'gratitude-letter'), 'kindness');
  assert.strictEqual(L.nextExercise(D, 'Lonely', 'acr'), list[3]);
  assert.strictEqual(L.nextExercise(D, 'Lonely', list[9]), 'gratitude-letter');
});

ok('6.2 strength rotates and never repeats the last one', () => {
  const five = ['Curiosity', 'Kindness', 'Hope', 'Creativity', 'Zest'];
  assert.strictEqual(L.pickStrength(five, []), 'Curiosity');
  assert.strictEqual(L.pickStrength(five, [s({ strength: 'Curiosity' })]), 'Kindness');
  assert.strictEqual(L.pickStrength(five, [s({ strength: 'Zest' })]), 'Curiosity');
  for (const used of five) assert.notStrictEqual(L.pickStrength(five, [s({ strength: used })]), used);
});

ok('6.2 demo: Gratitude Letter always uses Creativity', () => {
  const five = D.demo.strengths;
  assert.strictEqual(L.pickStrength(five, [s({ strength: 'Kindness' })], { demo: true, exerciseId: 'gratitude-letter' }), 'Creativity');
  assert.strictEqual(L.pickStrength(five, [s({ strength: 'Kindness' })], { demo: true, exerciseId: 'walk' }), 'Hope');
});

ok('6.2 twist: exercise-specific when it exists, else the general one', () => {
  assert.strictEqual(L.twistFor(D, 'gratitude-letter', 'Creativity').text, 'write it as a short poem or a sketch');
  assert.strictEqual(L.twistFor(D, 'savoring', 'Creativity').text, 'make it creative: try a poem, sketch or metaphor');
  for (const st of D.strengths) assert.ok(L.twistFor(D, 'woop', st.name).text.length > 5, st.name);
});

ok('6.3 mood change is shown honestly', () => {
  assert.strictEqual(L.fmtChange(L.change(s({ beforeMood: 4, afterMood: 7 }))), '+3');
  assert.strictEqual(L.fmtChange(L.change(s({ beforeMood: 5, afterMood: 5 }))), '0');
  assert.strictEqual(L.fmtChange(L.change(s({ beforeMood: 5, afterMood: 4 }))), '−1');
});

ok('6.4 insight counts same feeling + same exercise + change > 0', () => {
  const list = [s({}), s({ afterMood: 4 }), s({ beforeFeeling: 'Low' }), s({ exerciseId: 'kindness' }), s({})];
  assert.strictEqual(L.insightCount(list, 'Lonely', 'gratitude-letter'), 2);
  assert.strictEqual(L.insightCount([s({})], 'Lonely', 'gratitude-letter'), 1); // below 2: card stays hidden
  assert.strictEqual(L.insightCount(list, null, 'gratitude-letter'), 0);
  assert.strictEqual(L.timesWord(2), 'twice');
  assert.strictEqual(L.timesWord(3), '3 times');
});

ok('6.5 most effective: highest average among exercises done at least twice', () => {
  const list = [s({ exerciseId: 'walk', beforeMood: 2, afterMood: 9 }), s({}), s({}), s({ exerciseId: 'savoring', afterMood: 5 }), s({ exerciseId: 'savoring', afterMood: 5 })];
  const best = L.mostEffective(list);
  assert.strictEqual(best.exerciseId, 'gratitude-letter'); // walk has +7 but only one session
  assert.strictEqual(best.avg, 3);
  assert.strictEqual(L.mostEffective([s({})]), null);
  assert.strictEqual(L.fmtAvg(L.averageChange(list)), '+3.0');
});

ok('9 crisis words: case, curly apostrophes, spacing; no false alarm on ordinary text', () => {
  for (const t of ['I want to KILL MYSELF', 'thinking about suicide', 'i don’t want to live', 'self-harm', 'I  dont   want to live anymore'])
    assert.ok(L.hasCrisis(t, D.crisisWords), t);
  for (const t of ['', 'Dear Mom, thank you for everything', 'this exam is killing me', 'I want to live closer to campus'])
    assert.ok(!L.hasCrisis(t, D.crisisWords), t);
});

ok('storage: corrupt or hostile data becomes a safe empty state', () => {
  for (const raw of [null, 42, 'x', [], { strengths: 'nope', sessions: {} }, { strengths: ['Curiosity', 'Curiosity', 'x', 1, null], sessions: [null, { beforeMood: 99 }, { beforeMood: 3, afterMood: 5, exerciseId: 'nope', date: 'x' }] }]) {
    const st = L.cleanState(raw, D);
    assert.deepStrictEqual(st.strengths, []);
    assert.deepStrictEqual(st.sessions, []);
    assert.strictEqual(st.draft, null);
    assert.strictEqual(st.checkin.mood, 5);
  }
  const good = L.cleanState({ strengths: D.demo.strengths, sessions: [s({ id: 'a', note: 5, text: '<img src=x onerror=alert(1)>' }), { junk: true }] }, D);
  assert.strictEqual(good.strengths.length, 5);
  assert.strictEqual(good.sessions.length, 1);
  assert.strictEqual(good.sessions[0].note, '');
});

ok('demo seed: 6 sessions Dec 2-7 2026; 4/Lonely lands on Gratitude Letter + Creativity; History is populated', () => {
  const st = L.demoState(D);
  assert.deepStrictEqual(st.strengths, ['Curiosity', 'Kindness', 'Hope', 'Creativity', 'Zest']);
  assert.strictEqual(st.sessions.length, 6);
  assert.deepStrictEqual(st.sessions.map(x => new Date(x.date).getDate()), [2, 3, 4, 5, 6, 7]);
  assert.ok(st.sessions.every(x => new Date(x.date).getFullYear() === 2026 && new Date(x.date).getMonth() === 11));
  assert.deepStrictEqual([st.checkin.mood, st.checkin.feeling], [4, 'Lonely']);
  const ex = L.pickExercise(D, 'Lonely', st.sessions);
  assert.strictEqual(ex, 'gratitude-letter');
  assert.strictEqual(L.pickStrength(st.strengths, st.sessions, { demo: true, exerciseId: ex }), 'Creativity');
  assert.strictEqual(L.mostEffective(st.sessions).exerciseId, 'gratitude-letter');
  const after = st.sessions.concat([s({ strength: 'Creativity', date: new Date(2026, 11, 11, 8, 5).toISOString() })]);
  assert.ok(L.insightCount(after, 'Lonely', 'gratitude-letter') >= 2);
  assert.strictEqual(L.chartDays(after).length, 7);
});

ok('streak counts back from the latest session day', () => {
  const at = (d) => s({ date: new Date(2026, 11, d, 10).toISOString() });
  assert.strictEqual(L.streak([at(5), at(6), at(7)], new Date(2026, 11, 7, 20)), 3);
  assert.strictEqual(L.streak([at(5), at(6), at(7)], new Date(2026, 11, 8, 9)), 3); // yesterday still counts
  assert.strictEqual(L.streak([at(5), at(6), at(7)], new Date(2026, 11, 11, 9)), 0);
  assert.strictEqual(L.streak([], new Date()), 0);
});

console.log('\nall ' + n + ' checks passed');
