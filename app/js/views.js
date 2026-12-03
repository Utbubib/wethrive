/* WeThrive screens. Each function returns the HTML for one screen, ported from the matching Stitch export
   (structure and Tailwind classes kept; sample content replaced by real state).
   Anything a user typed goes through esc() before it reaches the page. */
(function (root) {
  var D = root.WETHRIVE_DATA, L = root.WETHRIVE_LOGIC, V = {};

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' }[c];
    });
  }
  function ic(name, cls, fill) {
    return '<span class="material-symbols-outlined ' + (cls || '') + '"' + (fill ? ' style="font-variation-settings: \'FILL\' 1;"' : '') + '>' + name + '</span>';
  }
  function fmtDay(iso) { return new Date(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).replace(',', ''); }
  function shortDay(iso) { var d = new Date(iso); return d.toLocaleDateString('en-US', { weekday: 'short' }) + ' ' + d.getDate(); }
  function mins(n) { return n + ' min'; }
  V.esc = esc;

  // Class strings that app.js swaps live (kept whole so the CSS build sees them).
  V.cls = {
    tickOn: 'tap-y w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-sm text-label-sm shadow-sm scale-110',
    tickOff: 'tap-y w-7 h-7 rounded-full flex items-center justify-center font-label-sm text-label-sm text-on-surface-variant hover:bg-surface-container transition-all'
  };

  var GRAIN = '<svg aria-hidden="true" class="pointer-events-none fixed inset-0 z-30 h-full w-full opacity-[0.035]"><filter id="paper-grain"><feTurbulence baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" type="fractalNoise"></feTurbulence></filter><rect filter="url(#paper-grain)" height="100%" width="100%"></rect></svg>';
  var LOGO = '<div class="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-on-primary">' + ic('spa', 'text-[22px]') + '</div>';

  function footer(extra) {
    return '<footer class="' + (extra || 'mt-space-xl') + ' text-center font-label-sm text-label-sm text-on-surface-variant">' +
      '<span>' + esc(D.footer.replace('{name}', D.name)) + '</span>' +
      '<button class="ml-3 opacity-40 hover:opacity-100 transition-opacity underline" data-act="loadDemo" type="button">Load demo data</button></footer>';
  }

  /* ---------- App shell: sidebar on desktop, bottom nav on phones ---------- */
  var NAV = [['home', 'Home', 'mindfulness'], ['library', 'Exercises', 'self_improvement'], ['history', 'History', 'auto_stories']];
  var NAV_ON = 'flex items-center gap-space-sm px-space-sm py-2.5 transition-all bg-primary-container text-on-primary font-label-lg rounded-xl shadow-[0_2px_8px_-2px_rgba(53,30,99,0.08)]';
  var NAV_OFF = 'flex items-center gap-space-sm px-space-sm py-2.5 rounded-xl font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all';

  function sideLink(n, active) {
    return '<a ' + (active === n[0] ? 'aria-current="page" ' : '') + 'class="' + (active === n[0] ? NAV_ON : NAV_OFF) + '" href="#/' + n[0] + '">' + ic(n[2], 'text-[20px]') + '<span>' + n[1] + '</span></a>';
  }
  function tabLink(n, active) {
    var on = active === n[0];
    return '<a ' + (on ? 'aria-current="page" ' : '') + 'class="flex flex-col items-center justify-center gap-1 py-2 font-label-sm text-label-sm ' + (on ? 'text-primary' : 'text-on-surface-variant') + '" href="#/' + n[0] + '">' +
      '<span class="flex items-center justify-center w-14 h-8 rounded-full ' + (on ? 'bg-primary-container text-on-primary' : '') + '">' + ic(n[2], 'text-[20px]') + '</span><span>' + n[1] + '</span></a>';
  }

  V.shell = function (active, inner) {
    var support = ['support', 'Support', 'support_agent'];
    return GRAIN +
      '<aside class="hidden md:flex fixed left-0 top-0 h-full w-64 bg-surface-container-low z-50 flex-col justify-between py-space-lg px-space-md shadow-[0_1px_8px_rgba(53,30,99,0.04)]" style="padding-left: max(1.25rem, env(safe-area-inset-left));">' +
        '<div class="flex flex-col gap-space-lg"><a class="flex items-center gap-space-sm px-space-sm" href="#/home">' + LOGO +
        '<div class="flex flex-col"><span class="font-headline-sm text-headline-sm text-primary tracking-tight font-bold">' + esc(D.name) + '</span></div></a>' +
        '<nav class="flex flex-col gap-1">' + NAV.map(function (n) { return sideLink(n, active); }).join('') + '</nav></div>' +
        '<div class="flex flex-col gap-1">' + sideLink(support, active) + '</div></aside>' +
      '<div class="md:pl-64"><header class="fixed top-0 left-0 md:left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl z-40 shadow-[0_1px_8px_rgba(53,30,99,0.03)]">' +
        '<div class="h-16 w-full px-4 md:px-space-xl flex items-center justify-between md:justify-end">' +
        '<a class="md:hidden flex items-center gap-2" href="#/home"><div class="w-9 h-9 rounded-xl bg-primary-container flex items-center justify-center text-on-primary">' + ic('spa', 'text-[20px]') + '</div>' +
        '<span class="font-headline-sm text-headline-sm text-primary tracking-tight font-bold">' + esc(D.name) + '</span></a></div></header>' +
      '<main class="relative pt-16 bg-surface min-h-screen px-4 md:px-space-xl py-space-lg pb-28 md:pb-space-lg"><div class="flex flex-col w-full pt-space-md">' + inner + '</div>' + footer() + '</main></div>' +
      '<nav aria-label="Main" class="md:hidden fixed bottom-0 inset-x-0 z-50 grid grid-cols-4 bg-surface-container-low/95 backdrop-blur-xl shadow-[0_-1px_8px_rgba(53,30,99,0.06)] pb-[env(safe-area-inset-bottom)]">' +
        NAV.concat([support]).map(function (n) { return tabLink(n, active); }).join('') + '</nav>';
  };

  /* ---------- Onboarding frame (screens 1-3): top bar with the logo, no sidebar ---------- */
  function onboard(inner, opts) {
    opts = opts || {};
    return '<div class="fixed inset-0 paper-grain-overlay pointer-events-none z-0"></div>' +
      '<header class="fixed top-0 w-full z-50 bg-[#fbf9f3]/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(53,30,99,0.04)]"><div class="h-20 max-w-7xl mx-auto px-5 md:px-margin flex items-center justify-between gap-6">' +
      '<div class="flex items-center gap-6"><a class="flex items-center gap-3" href="#/welcome">' + LOGO + '<span class="font-headline-sm text-headline-sm text-primary font-bold tracking-tight">' + esc(D.name) + '</span></a>' +
      (opts.pill ? '<div class="hidden xl:flex items-center gap-2 pl-4 py-1 px-3 bg-surface-container rounded-full"><span class="w-2 h-2 rounded-full bg-[#E86A33]"></span><span class="font-label-sm text-label-sm text-on-surface-variant">Onboarding: 3 steps to your personalized practice</span></div>' : '') +
      '</div></div></header>' +
      '<main class="relative z-10 w-full pt-20 bg-transparent min-h-[calc(100vh-80px)]"><div class="flex flex-col w-full relative">' + inner + '</div></main>' +
      '<div class="relative z-10 w-full bg-surface-container-low py-8 ' + (opts.dock ? 'pb-36' : '') + '"><div class="max-w-7xl mx-auto px-5 md:px-margin flex flex-col md:flex-row items-center justify-between gap-4">' +
      footer('') + '<a class="tap font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors" href="#/support">Support</a></div></div>';
  }

  /* ---------- 1. Welcome ---------- */
  V.welcome = function () {
    var step = function (n, icon, title, body, tag) {
      return '<div class="bg-surface-container-low hover:bg-surface-container rounded-2xl p-6 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between h-full relative group"><div class="space-y-4">' +
        '<div class="flex items-center justify-between"><span class="w-10 h-10 rounded-xl bg-[#E86A33] text-white flex items-center justify-center font-bold text-sm">' + n + '</span>' + ic(icon, 'text-on-surface-variant text-xl') + '</div>' +
        '<h3 class="font-headline-sm text-headline-sm text-primary font-bold">' + title + '</h3><p class="font-body-sm text-body-sm text-on-surface-variant">' + body + '</p></div>' +
        '<div class="mt-6 pt-4 flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-[#E86A33]"></span><span class="font-label-sm text-label-sm text-primary">' + tag + '</span></div></div>';
    };
    var trust = function (icon, text) { return '<div class="flex items-center gap-2 text-primary font-label-sm text-label-sm">' + ic(icon, 'text-[#E86A33] text-base') + '<span>' + text + '</span></div>'; };
    return onboard(
      '<div class="relative w-full max-w-7xl mx-auto px-5 md:px-margin pt-6 pb-20">' +
      '<div class="absolute -top-12 left-1/4 w-96 h-96 rounded-full bg-secondary-fixed/20 blur-3xl pointer-events-none -z-10"></div>' +
      '<div class="absolute top-48 right-10 w-80 h-80 rounded-full bg-primary-fixed/25 blur-3xl pointer-events-none -z-10"></div>' +
      '<div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">' +
        '<div class="lg:col-span-6 flex flex-col items-start space-y-6">' +
          '<div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-high shadow-sm"><span class="text-[#E86A33] font-semibold text-xs leading-none">✦</span><span class="font-label-sm text-label-sm text-primary tracking-wide">Science-backed positive psychology for students</span></div>' +
          '<div class="space-y-4"><h1 class="font-display-lg text-[34px] leading-[42px] md:text-display-lg text-primary tracking-tight font-bold">Feel better using what you’re already good at</h1>' +
          '<p class="font-body-lg text-body-lg text-on-surface-variant max-w-xl">Short exercises matched to your mood and your character strengths, based on positive psychology research.</p></div>' +
          '<div class="w-full pt-2 flex flex-col space-y-3"><div class="flex flex-wrap items-center gap-4">' +
            '<a class="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#E86A33] text-white font-label-lg text-label-lg font-semibold shadow-md hover:bg-[#d45a24] hover:shadow-xl transition-all duration-300" href="#/strengths"><span>Get started</span>' + ic('arrow_forward', 'text-xl transition-transform duration-300 group-hover:translate-x-1') + '</a></div>' +
            '<p class="font-label-sm text-label-sm text-on-surface-variant pt-1 flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-[#E86A33]"></span>Takes about 2 minutes • No login • Your answers stay on this device</p></div>' +
          '<div class="w-full pt-4 mt-2 bg-surface-container-low/70 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
            trust('verified', '24 VIA character strengths') + trust('schedule', '1 to 10 minute exercises') + trust('neurology', 'From The Science of Happiness') + '</div>' +
        '</div>' +
        '<div class="lg:col-span-6 relative flex justify-center"><div class="w-full max-w-lg rounded-3xl bg-surface-container p-4 shadow-xl relative overflow-hidden">' +
          '<div class="absolute -right-16 -top-16 w-52 h-52 bg-secondary-fixed/40 rounded-full blur-2xl"></div><div class="absolute -left-12 -bottom-12 w-48 h-48 bg-primary-fixed/30 rounded-full blur-2xl"></div>' +
          '<div class="relative w-full rounded-2xl bg-surface overflow-hidden shadow-sm flex flex-col items-center">' +
            '<img alt="Two students sitting calmly among warm, soft shapes" class="w-full h-auto object-cover max-h-[460px]" src="assets/img/hero.jpg"/>' +
            '<div class="absolute bottom-5 left-5 right-5 bg-surface-bright/95 backdrop-blur-md rounded-xl p-3.5 shadow-md flex items-center justify-between gap-3"><div class="flex items-center gap-3">' +
              '<div class="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-[#E86A33]">' + ic('favorite', 'text-lg') + '</div>' +
              '<div><p class="font-label-md text-label-md text-primary font-bold">Matched to you</p><p class="font-body-sm text-body-sm text-on-surface-variant">Your mood • your top 5 strengths</p></div></div>' +
              '<span class="font-label-sm text-label-sm px-2.5 py-1 bg-[#E86A33]/15 text-[#E86A33] rounded-full font-semibold">1–10 min</span></div>' +
          '</div></div></div>' +
      '</div>' +
      '<div class="mt-20 pt-10"><div class="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4"><div>' +
        '<span class="font-label-sm text-label-sm uppercase tracking-wider text-[#E86A33] font-bold">Simple 3-Step Rhythm</span>' +
        '<h2 class="font-headline-lg text-headline-lg text-primary tracking-tight font-bold mt-1">How ' + esc(D.name) + ' fits gently into your campus life</h2></div>' +
        '<p class="font-body-md text-body-md text-on-surface-variant max-w-md">No heavy homework, no clinical assessments. One short exercise at a time, in between classes.</p></div>' +
        '<div class="grid grid-cols-1 md:grid-cols-3 gap-6">' +
          step('01', 'psychology_alt', 'Pick your top 5 strengths', 'Choose them from the 24 VIA character strengths. If you haven’t taken the survey, there is a link to the free one.', '24 VIA strengths') +
          step('02', 'mood', 'Quick mood check-in', 'Rate how you feel from 1 to 10 and pick the one feeling that fits best.', 'A number and one feeling') +
          step('03', 'self_improvement', 'Get a matched exercise', 'Your feeling picks a short exercise from the course. One of your strengths changes how you do it.', 'Then see your before and after') +
        '</div></div>' +
      '</div>', { pill: true });
  };

  /* ---------- 2. Pick Your Strengths (pick_your_strengths_5) ---------- */
  V.strengths = function (c) {
    var n = c.selected.length, left = 5 - n;
    var cards = D.strengths.map(function (s) {
      var on = c.selected.indexOf(s.name) >= 0;
      return '<button type="button" data-act="toggleStrength" data-v="' + esc(s.name) + '" aria-pressed="' + on + '" class="strength-card group relative flex flex-col items-center text-center p-5 rounded-2xl bg-surface-container-lowest transition-all duration-200 cursor-pointer ' +
        (on ? 'shadow-[0_8px_24px_-4px_rgba(232,106,51,0.14)] -translate-y-0.5 ring-2 ring-[#E86A33]' : 'shadow-[0_2px_8px_-2px_rgba(53,30,99,0.03)] hover:shadow-[0_12px_28px_-6px_rgba(53,30,99,0.06)] hover:-translate-y-0.5') + '">' +
        '<div class="flex items-center justify-center mb-3 relative w-full"><div class="w-10 h-10 rounded-xl flex items-center justify-center ' + (on ? 'bg-[#E86A33] text-white' : 'bg-surface-container text-primary group-hover:bg-[#E86A33]/15 transition-colors') + '">' + ic(s.icon, 'text-2xl') + '</div>' +
        '<span class="check-badge ' + (on ? 'flex shadow-sm' : 'hidden') + ' absolute right-0 top-0 w-6 h-6 rounded-full bg-[#E86A33] text-white items-center justify-center text-xs">' + (on ? '<span class="font-bold text-[11px]">' + (c.selected.indexOf(s.name) + 1) + '</span>' : ic('check', 'text-sm font-bold')) + '</span></div>' +
        '<h2 class="font-headline-sm text-headline-sm text-primary font-semibold">' + esc(s.name) + '</h2></button>';
    }).join('');
    var dots = [0, 1, 2, 3, 4].map(function (i) { return '<span class="dot-indicator w-3.5 h-3.5 rounded-full transition-all ' + (i < n ? 'bg-[#E86A33] scale-105' : 'bg-surface-variant') + '"></span>'; }).join('');
    return onboard(
      '<div class="absolute -top-12 left-1/2 -translate-x-1/2 w-3/4 max-w-5xl h-72 bg-gradient-to-b from-[#E86A33]/15 via-tertiary-fixed/20 to-transparent blur-3xl pointer-events-none -z-10 rounded-full"></div>' +
      '<div class="w-full max-w-[1400px] mx-auto px-5 lg:px-margin pt-6 pb-36">' +
        '<div class="flex flex-col items-center text-center max-w-3xl mx-auto mb-12"><h1 class="font-serif font-bold text-[34px] leading-[42px] md:text-display-lg text-primary tracking-tight mb-3">Pick your top 5 strengths</h1>' +
        '<p class="font-body-lg text-body-lg text-on-surface-variant max-w-xl leading-relaxed">Choose the 5 strengths from your VIA survey results, strongest first.</p></div>' +
        '<div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4" id="strengthsGrid">' + cards + '</div>' +
        '<div class="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 py-6 px-8 rounded-2xl bg-surface-container-low max-w-2xl mx-auto shadow-sm"><div class="flex items-center gap-2"><span class="font-body-sm text-body-sm text-on-surface-variant">Haven’t taken the VIA survey?</span>' +
        '<a class="tap inline-flex items-center gap-1 font-label-md text-label-md text-primary font-bold hover:text-[#E86A33] transition-colors underline decoration-[#E86A33] decoration-2 underline-offset-4" href="https://www.viacharacter.org" rel="noopener noreferrer" target="_blank"><span>Take it free</span>' + ic('north_east', 'text-sm font-bold') + '</a></div></div>' +
      '</div>' +
      '<div class="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-4xl z-40"><div class="bg-surface-container-lowest/95 backdrop-blur-xl rounded-2xl p-4 sm:px-6 sm:py-4 shadow-[0_20px_40px_-12px_rgba(53,30,99,0.16)] flex flex-col sm:flex-row items-center justify-between gap-4">' +
        '<div class="flex items-center gap-5 w-full sm:w-auto justify-between sm:justify-start"><div class="flex items-center gap-3"><div class="flex items-center gap-2" id="selectionDots">' + dots + '</div>' +
        '<div class="flex flex-col"><span class="font-label-lg text-label-lg text-primary font-bold" id="counterText">' + n + ' of 5 selected</span><span class="font-label-sm text-label-sm text-on-surface-variant" id="promptText">' + (left > 0 ? 'Pick ' + left + ' more to continue' : 'All five picked. Tap one to change it.') + '</span></div></div></div>' +
        '<div class="flex items-center gap-3 w-full sm:w-auto"><button type="button" data-act="saveStrengths" ' + (left > 0 ? 'disabled ' : '') + 'class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-label-lg text-label-lg text-white bg-[#E86A33] hover:bg-[#d45a24] transition-all shadow-md group" id="continueBtn"><span>Continue</span>' + ic('arrow_forward', 'text-lg group-hover:translate-x-0.5 transition-transform') + '</button></div>' +
      '</div></div>', { dock: true });
  };

  /* ---------- 3. Your Strengths Profile (your_strengths_profile_3) ---------- */
  V.profile = function (c) {
    var cards = c.strengths.map(function (name, i) {
      var s = L.strength(D, name), warm = i % 2 === 0;
      return '<div class="group relative flex flex-col justify-between bg-surface-container-lowest rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"><div>' +
        '<div class="flex items-center justify-between mb-4"><span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E86A33] text-white font-headline-sm text-headline-sm font-bold shadow-sm">' + (i + 1) + '</span></div>' +
        '<div class="w-14 h-14 rounded-2xl ' + (warm ? 'bg-secondary-fixed text-on-secondary-fixed' : 'bg-tertiary-fixed text-on-tertiary-fixed') + ' flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">' + ic(s.icon, 'text-[28px]') + '</div>' +
        '<h2 class="font-headline-md text-headline-md text-primary mb-2">' + esc(s.name) + '</h2><p class="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">' + esc(s.desc) + '.</p></div></div>';
    }).join('');
    return onboard(
      '<div class="relative w-full overflow-hidden">' +
      '<div class="absolute -top-32 left-1/4 w-96 h-96 rounded-full bg-secondary-fixed opacity-40 blur-3xl pointer-events-none"></div>' +
      '<div class="absolute top-48 right-10 w-[30rem] h-[30rem] rounded-full bg-tertiary-fixed opacity-30 blur-3xl pointer-events-none"></div>' +
      '<div class="max-w-7xl mx-auto px-5 md:px-margin pt-8 pb-16 relative z-10">' +
        '<div class="max-w-3xl mb-10 text-center mx-auto"><h1 class="font-display-lg text-[34px] leading-[42px] md:text-display-lg text-primary tracking-tight">Your top 5 strengths</h1></div>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-14">' + cards + '</div>' +
        '<div class="flex flex-col sm:flex-row justify-center items-center gap-4 my-8"><a class="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#E86A33] text-white hover:bg-[#d45a25] transition-all duration-200 shadow-md font-label-lg text-label-lg group" href="#/home"><span>Continue to Mood Check-In</span>' + ic('arrow_forward', 'transition-transform group-hover:translate-x-1') + '</a>' +
        '<a class="font-label-lg text-label-lg text-on-surface-variant hover:text-primary px-space-sm py-2 rounded-xl transition-colors" href="#/strengths">Change my strengths</a></div>' +
      '</div></div>');
  };

  /* ---------- 4. Mood Check-In / Home (mood_check_in_3, plus the Why-this-works card of mood_check_in_2) ---------- */
  var BADGE = ['bg-secondary-fixed text-secondary', 'bg-primary-fixed text-primary', 'bg-secondary-fixed-dim text-secondary', 'bg-tertiary-fixed text-tertiary', 'bg-secondary-fixed text-on-secondary-fixed'];

  function sparkline(days) {
    var pts = days.map(function (d, i) { return [days.length === 1 ? 135 : Math.round(i * 270 / (days.length - 1)), Math.round(56 - (d.after - 1) / 9 * 48)]; });
    var line = pts.map(function (p, i) { return (i ? 'L ' : 'M ') + p[0] + ',' + p[1]; }).join(' ');
    var end = pts[pts.length - 1];
    return '<svg class="w-full h-full overflow-visible" viewBox="0 0 280 60"><defs><linearGradient id="waveGradient" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#fb8963" stop-opacity="0.3"></stop><stop offset="100%" stop-color="#fb8963" stop-opacity="0"></stop></linearGradient></defs>' +
      (pts.length > 1 ? '<path d="' + line + ' L ' + end[0] + ',60 L ' + pts[0][0] + ',60 Z" fill="url(#waveGradient)"></path><path d="' + line + '" fill="none" stroke="#9e4222" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"></path>' : '') +
      '<circle cx="' + end[0] + '" cy="' + end[1] + '" fill="#351e63" r="4.5"></circle><circle cx="' + end[0] + '" cy="' + end[1] + '" fill="#351e63" opacity="0.15" r="8"></circle></svg>';
  }

  V.home = function (c) {
    var ck = c.state.checkin, mood = ck.mood;
    var ticks = ''; for (var i = 1; i <= 10; i++) ticks += '<button class="' + (i === mood ? V.cls.tickOn : V.cls.tickOff) + '" data-act="mood" data-v="' + i + '" data-tick="' + i + '" type="button">' + i + '</button>';
    var chips = D.feelings.map(function (f) {
      var on = ck.feeling === f;
      return '<button class="chip-toggle group flex items-center gap-2 px-4 py-2 rounded-full ' + (on ? 'bg-secondary-fixed text-on-secondary-fixed shadow-sm' : 'bg-surface-container-low text-on-surface hover:bg-surface-container') + ' transition-all duration-200" aria-pressed="' + on + '" data-act="feeling" data-v="' + f + '" type="button">' +
        ic(D.feelingIcons[f], 'text-[16px] ' + (on ? 'text-secondary' : 'text-on-surface-variant')) + '<span class="font-label-lg text-label-lg' + (on ? ' font-semibold' : '') + '">' + f + '</span>' + (on ? ic('check', 'text-[14px]') : '') + '</button>';
    }).join('');
    var top5 = c.state.strengths.map(function (name, i) {
      var s = L.strength(D, name);
      return '<div class="flex items-center justify-between p-3 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-all group"><div class="flex items-center gap-3">' +
        '<div class="w-9 h-9 rounded-xl ' + BADGE[i] + ' flex items-center justify-center">' + ic(s.icon, 'text-[18px]') + '</div>' +
        '<div class="flex flex-col"><span class="font-label-lg text-label-lg text-primary font-semibold">' + (i + 1) + '. ' + esc(s.name) + '</span><span class="font-label-sm text-label-sm text-on-surface-variant">' + s.virtue + ' • ' + esc(s.desc) + '</span></div></div></div>';
    }).join('');
    var days = L.chartDays(c.state.sessions), avg = L.averageChange(c.state.sessions);
    var trajectory = !days.length ? '' :
      '<div class="bg-surface-container-lowest rounded-3xl p-space-lg shadow-sm flex flex-col gap-space-sm"><div class="flex items-center justify-between"><span class="font-label-lg text-label-lg text-primary">7-Day Trajectory</span>' +
      '<span class="font-label-sm text-label-sm text-secondary font-semibold">' + L.fmtAvg(avg) + ' avg change</span></div><div class="h-16 w-full pt-2">' + sparkline(days) + '</div>' +
      '<div class="flex justify-between items-center text-outline text-label-sm font-label-sm pt-1">' + days.map(function (d, i) { return '<span' + (i === days.length - 1 ? ' class="font-bold text-primary"' : '') + '>' + new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' }) + '</span>'; }).join('') + '</div></div>';
    return V.shell('home',
      '<div class="max-w-[1360px] mx-auto w-full flex flex-col gap-space-xl"><div class="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">' +
      '<section class="lg:col-span-8 flex flex-col gap-space-lg">' +
        '<div class="flex flex-col gap-2"><div class="flex items-center gap-2"><span class="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm">' + esc(D.name) + ' • Check-in</span><span class="text-outline-variant text-label-sm font-label-sm">Takes &lt; 90 seconds</span></div>' +
        '<h1 class="font-display-lg text-[32px] leading-[40px] md:text-display-lg text-primary tracking-tight">Hey there, how are you feeling right now?</h1>' +
        '<p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">Pause the academic rush for a quiet breath. There are no wrong answers—just honest snapshots of your inner weather today.</p></div>' +
        '<div class="bg-surface-container-lowest rounded-3xl p-space-md md:p-space-lg shadow-sm flex flex-col gap-space-xl relative overflow-hidden">' +
          '<div class="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-gradient-to-br from-secondary-fixed/30 to-tertiary-fixed/20 blur-3xl pointer-events-none"></div>' +
          '<div class="flex flex-col gap-space-md relative z-10"><div class="flex items-center justify-between gap-2"><div class="flex items-center gap-space-xs"><span class="w-6 h-6 rounded-full bg-surface-container text-primary flex items-center justify-center font-label-sm text-label-sm">1</span><span class="font-headline-sm text-headline-sm text-primary">Your Mood Barometer</span></div>' +
            '<div class="flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md"><span class="font-bold" id="mood-label">' + mood + '.0</span><span class="opacity-70" id="mood-desc">• ' + esc(D.moodLabels[mood]) + '</span></div></div>' +
            '<div class="bg-surface-container-low rounded-2xl p-space-md flex flex-col gap-space-md"><div class="flex items-center justify-between text-on-surface-variant font-label-md text-label-md px-1">' +
              '<div class="flex items-center gap-2"><span class="text-xl">🌧️</span><span class="text-on-surface-variant font-body-sm text-body-sm">1 (Struggling)</span></div>' +
              '<div class="flex items-center gap-2"><span class="text-on-surface-variant font-body-sm text-body-sm">10 (Thriving)</span><span class="text-xl">☀️</span></div></div>' +
              '<div class="relative py-2 select-none"><input aria-label="Mood from 1 to 10" class="home-slider w-full h-3 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none" data-input="mood" id="mood-slider" max="10" min="1" step="1" type="range" value="' + mood + '">' +
              '<div class="flex justify-between items-center px-1 mt-3">' + ticks + '</div></div></div></div>' +
          '<div class="flex flex-col gap-space-md relative z-10"><div class="flex items-center justify-between"><div class="flex items-center gap-space-xs"><span class="w-6 h-6 rounded-full bg-surface-container text-primary flex items-center justify-center font-label-sm text-label-sm">2</span><span class="font-headline-sm text-headline-sm text-primary">What best captures it?</span></div><span class="font-label-sm text-label-sm text-on-surface-variant">Pick one</span></div>' +
            '<div class="flex flex-wrap gap-2.5">' + chips + '</div></div>' +
          '<div class="flex flex-col gap-2 relative z-10"><label class="font-label-md text-label-md text-on-surface-variant flex items-center justify-between" for="optional-note"><span>One thought on your mind (optional)</span><span class="text-outline">Private • Stored locally</span></label>' +
            '<div class="relative"><input class="w-full bg-surface-container-low rounded-xl px-4 py-3 pr-10 text-body-md font-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-0 border-0 focus:bg-surface-container-lowest transition-all" data-input="thought" id="optional-note" maxlength="300" placeholder="e.g., Biochemistry lab report due Friday at 5pm..." type="text" value="' + esc(ck.thought) + '">' + ic('edit_note', 'absolute right-3 top-3 text-[18px] text-outline') + '</div></div>' +
          '<div class="pt-4 flex flex-col sm:flex-row items-center justify-between gap-space-md relative z-10"><div class="flex items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm">' + ic('tune', 'text-[18px] text-secondary') + '<span>Matched with your top 5 VIA strengths</span></div>' +
            '<button class="w-full sm:w-auto px-space-lg py-3.5 rounded-xl bg-secondary-container text-on-secondary-container hover:bg-secondary hover:text-on-secondary font-label-lg text-label-lg shadow-sm transition-all duration-200 flex items-center justify-center gap-space-sm group" data-act="findExercise" ' + (ck.feeling ? '' : 'disabled title="Pick a feeling first" ') + 'type="button"><span>Find my exercise</span>' + ic('arrow_forward', 'text-[20px] group-hover:translate-x-1 transition-transform') + '</button></div>' +
        '</div>' +
        '<div class="bg-surface-container-low rounded-2xl p-space-md flex flex-wrap items-center gap-space-md"><div class="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary flex-shrink-0">' + ic('self_improvement', 'text-[20px]') + '</div>' +
          '<div class="flex flex-col flex-1 min-w-[10rem]"><span class="font-headline-sm text-headline-sm text-primary">Finger Breathing</span><span class="font-body-sm text-body-sm text-on-surface-variant">A 60-second breathing exercise from class.</span></div>' +
          '<button class="tap ml-auto text-primary font-label-lg text-label-lg px-3 py-1.5 rounded-lg hover:bg-surface-container transition-all flex-shrink-0" data-act="quickBreathe" type="button">Quick Breathe</button></div>' +
      '</section>' +
      '<aside class="lg:col-span-4 flex flex-col gap-space-lg">' +
        '<div class="bg-surface-container-lowest rounded-3xl p-space-lg shadow-sm flex flex-col gap-space-md relative overflow-hidden"><div class="flex items-center justify-between"><div class="flex items-center gap-2">' + ic('arrow_back_ios_new', 'text-[20px] text-secondary', true) + '<h2 class="font-headline-sm text-headline-sm text-primary">Your Top 5 Strengths</h2></div>' +
          '<a class="tap font-label-md text-label-md text-secondary hover:text-primary transition-colors" href="#/strengths">Edit</a></div>' +
          '<p class="font-body-sm text-body-sm text-on-surface-variant">One of these shapes how you do each exercise. It rotates, so each strength gets a turn.</p>' +
          '<div class="flex flex-col gap-2.5 pt-1">' + top5 + '</div></div>' +
        trajectory +
        '<section class="bg-surface-container-low rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md"><div class="flex items-center justify-between"><span class="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Evidence &amp; Practice</span>' + ic('menu_book', 'text-[20px] text-primary') + '</div>' +
          '<div class="flex flex-col gap-space-xs"><h3 class="font-headline-sm text-headline-sm text-primary">Why this works</h3><p class="font-body-md text-body-md text-on-surface-variant">Lieberman et al. (2007) found that putting a feeling into words reduced activity in the amygdala.</p></div></section>' +
      '</aside></div></div>');
  };

  /* ---------- 5. Your Exercise (your_exercise_2) ---------- */
  V.exercise = function (c) {
    var ex = c.ex, s = L.strength(D, c.strength);
    var tag = c.feeling
      ? '<div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed/60 text-on-secondary-fixed font-label-md text-label-md font-semibold">' + ic('favorite', 'text-[16px] text-secondary', true) + '<span>Because you’re feeling ' + esc(c.feeling) + '</span></div>'
      : '<div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed/60 text-on-secondary-fixed font-label-md text-label-md font-semibold">' + ic('self_improvement', 'text-[16px] text-secondary') + '<span>From the exercise library</span></div>';
    var askMood = '';
    if (c.askMood) {
      var t = ''; for (var i = 1; i <= 10; i++) t += '<button class="' + (i === c.mood ? V.cls.tickOn : V.cls.tickOff) + '" data-act="exMood" data-v="' + i + '" type="button">' + i + '</button>';
      askMood = '<div class="relative z-10 bg-surface-container-low rounded-2xl p-space-md mb-space-lg flex flex-col gap-space-sm"><span class="font-label-lg text-label-lg text-primary">First, how do you feel right now? <span class="font-body-sm text-body-sm text-on-surface-variant">1 (Struggling) to 10 (Thriving)</span></span><div class="flex justify-between items-center">' + t + '</div></div>';
    }
    return V.shell(c.fromLibrary ? 'library' : 'home',
      '<div class="flex flex-col w-full max-w-[1360px] mx-auto pb-space-xl"><div class="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">' +
      '<div class="lg:col-span-7 flex flex-col gap-space-md"><div class="relative bg-surface-container-lowest rounded-3xl p-space-md md:p-space-lg shadow-[0_4px_20px_-4px_rgba(53,30,99,0.05)] overflow-hidden">' +
        '<div class="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-gradient-to-br from-secondary-fixed/40 to-primary-fixed/20 blur-3xl pointer-events-none"></div>' +
        '<div class="relative z-10 mb-space-md overflow-hidden rounded-2xl shadow-[0_2px_12px_-2px_rgba(53,30,99,0.06)]"><img alt="" class="w-full h-48 md:h-56 object-cover block" src="assets/img/' + ex.image + '"></div>' +
        '<div class="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-space-md">' + tag +
          '<div class="flex items-center gap-1.5 text-on-surface-variant font-label-sm text-label-sm bg-surface-container-low px-3 py-1 rounded-full">' + ic('schedule', 'text-[15px] text-primary') + '<span>' + (ex.minutes === 1 ? '1 minute' : ex.minutes + ' minutes') + ' • Self-guided</span></div></div>' +
        '<div class="relative z-10 mb-space-md"><h1 class="font-headline-lg text-headline-lg text-primary tracking-tight font-bold mb-space-xs">' + esc(ex.title) + '</h1><p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">' + esc(ex.desc) + '</p></div>' +
        '<div class="relative z-10 bg-surface-container-low rounded-2xl p-space-md mb-space-lg"><button class="tap-y w-full flex items-center justify-between cursor-pointer" data-act="toggleAngles" aria-expanded="true" type="button"><div class="flex items-center gap-space-xs text-primary">' + ic('psychology_alt', 'text-[20px] text-secondary') + '<span class="font-label-lg text-label-lg">Suggested Focus Angles</span></div>' +
          '<span class="material-symbols-outlined text-primary text-[20px] transition-transform duration-300" id="prompt-chevron">expand_more</span></button>' +
          '<div class="mt-space-sm pt-space-xs flex flex-col gap-2" id="prompt-content">' + ex.angles.map(function (a) { return '<div class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-secondary-container mt-2 shrink-0"></span><p class="font-body-sm text-body-sm text-on-surface-variant">' + esc(a) + '</p></div>'; }).join('') + '</div></div>' +
        askMood +
        '<div class="relative z-10 flex flex-wrap items-center gap-space-sm pt-space-xs">' +
          '<button class="flex items-center justify-center gap-2 px-space-md py-3 rounded-xl bg-secondary-container text-on-secondary-container font-label-lg text-label-lg font-semibold shadow-[0_4px_14px_-2px_rgba(251,137,99,0.4)] hover:brightness-105 active:scale-[0.98] transition-all min-h-[48px]" data-act="startExercise" id="start-btn" ' + (c.askMood && !c.mood ? 'disabled ' : '') + 'type="button">' + ic('play_arrow', 'text-[20px]') + '<span>Start exercise</span></button>' +
          '<button class="flex items-center justify-center gap-2 px-space-md py-3 rounded-xl bg-surface-container text-primary font-label-lg text-label-lg hover:bg-surface-container-high active:scale-[0.98] transition-all min-h-[48px]" data-act="tryDifferent" type="button">' + ic('shuffle', 'text-[18px]') + '<span>Try a different one</span></button></div>' +
      '</div></div>' +
      '<div class="lg:col-span-5 flex flex-col gap-space-md">' +
        '<div class="bg-surface-container-lowest rounded-3xl p-space-lg shadow-[0_2px_12px_-2px_rgba(53,30,99,0.04)] relative overflow-hidden group hover:shadow-[0_8px_24px_-4px_rgba(53,30,99,0.07)] transition-all"><div class="absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-secondary-fixed/30 blur-2xl pointer-events-none"></div>' +
          '<div class="flex items-center gap-space-sm mb-space-sm"><div class="w-10 h-10 rounded-xl bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">' + ic(s.icon, 'text-[22px]', true) + '</div>' +
          '<div><span class="text-secondary font-label-sm text-label-sm uppercase tracking-wider block font-bold">Personalized Adaptation</span><h2 class="font-headline-sm text-headline-sm text-primary tracking-tight font-bold">Your strength twist</h2></div></div>' +
          '<div class="bg-surface-container-low rounded-2xl p-space-md"><p class="font-body-md text-body-md text-on-surface leading-snug">Because <strong class="text-secondary font-semibold">' + esc(c.strength) + '</strong> is one of your top strengths, ' + esc(c.twist.text) + '.</p></div></div>' +
        '<div class="bg-surface-container-lowest rounded-3xl p-space-lg shadow-[0_2px_12px_-2px_rgba(53,30,99,0.04)] relative overflow-hidden group hover:shadow-[0_8px_24px_-4px_rgba(53,30,99,0.07)] transition-all"><div class="absolute -top-12 -left-12 w-32 h-32 rounded-full bg-tertiary-fixed/30 blur-2xl pointer-events-none"></div>' +
          '<div class="flex items-center gap-space-sm mb-space-sm"><div class="w-10 h-10 rounded-xl bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0">' + ic('science', 'text-[22px]') + '</div>' +
          '<div><span class="text-on-tertiary-container font-label-sm text-label-sm uppercase tracking-wider block font-bold">Evidence Base</span><h2 class="font-headline-sm text-headline-sm text-primary tracking-tight font-bold">Why this works</h2></div></div>' +
          '<p class="font-body-md text-body-md text-on-surface-variant leading-relaxed' + (ex.cite ? ' mb-space-md' : '') + '">' + esc(ex.why) + '</p>' +
          (ex.cite ? '<div class="pt-space-xs flex items-start gap-2 text-outline">' + ic('auto_stories', 'text-[16px] mt-0.5 shrink-0') + '<p class="font-label-sm text-label-sm text-on-surface-variant italic leading-normal">' + esc(ex.cite) + '</p></div>' : '') + '</div>' +
      '</div></div></div>');
  };

  /* ---------- 6. Exercise in Progress (exercise_in_progress_3) ---------- */
  function fillStep(text, recipient) { return text.replace(/\{recipient\}/g, recipient || 'them'); }
  V.wordCount = function (text) { var t = String(text || '').trim(); var n = t ? t.split(/\s+/).length : 0; return n === 1 ? '1 word' : n + ' words'; };
  V.timerText = function (sec) { return sec > 0 ? Math.floor(sec / 60) + ':' + ('0' + sec % 60).slice(-2) + ' left' : 'Complete'; };
  V.ringOffset = function (remaining, total) { return (213.6 * (1 - (total - remaining) / total)).toFixed(1); };
  V.letterText = function (recipient, letter) { return 'To ' + (recipient || 'you') + ',\n' + letter; };

  V.doing = function (c) {
    var ex = c.ex, d = c.draft, i = d.step, st = ex.steps[i], lastStep = i === ex.steps.length - 1;
    var recipient = (d.fields.recipient || '').trim(), value = st.field ? d.fields[st.field] || '' : '';
    var nav = ex.steps.map(function (s, k) {
      return (k ? '<span class="text-on-surface-variant">›</span>' : '') + '<button type="button" data-act="step" data-v="' + k + '" ' + (k === i ? 'aria-current="step" ' : '') + 'class="tap font-label-sm text-label-sm ' + (k === i ? 'uppercase tracking-wider text-secondary bg-secondary-fixed px-3 py-1 rounded-full' : 'text-on-surface-variant hover:text-primary transition-colors') + '">' + esc(s.name) + '</button>';
    }).join('');
    var heading = fillStep(st.text, recipient) + (c.twist.hint && st.field === 'letter' && st.name === 'Write' ? ' ' + c.twist.hint : '');
    var body;
    if (st.kind === 'long') {
      body = '<div class="relative w-full rounded-xl overflow-hidden shadow-sm bg-surface-container-low"><textarea aria-label="' + esc(st.name) + '" class="lined-paper w-full px-space-md md:px-space-lg py-space-md font-body-lg text-body-lg text-on-surface placeholder:text-outline focus:outline-none focus:ring-0 resize-none border-0" data-field="' + st.field + '" maxlength="5000" placeholder="' + esc(fillStep(st.placeholder || '', recipient || '...')) + '" rows="8">' + esc(value) + '</textarea></div>';
    } else if (st.kind === 'short') {
      body = '<input aria-label="' + esc(st.name) + '" class="w-full bg-surface-container-low rounded-xl px-space-md py-4 font-body-lg text-body-lg text-on-surface placeholder:text-outline focus:outline-none focus:ring-0 focus:bg-surface-container border-0 transition-colors" data-field="' + st.field + '" maxlength="80" placeholder="' + esc(st.placeholder || '') + '" type="text" value="' + esc(value) + '">';
    } else if (st.send && (d.fields.letter || '').trim()) {
      body = '<div class="rounded-xl bg-[#faf6ee] border border-outline-variant/40 p-space-md shadow-[0_1px_4px_rgba(53,30,99,0.03)]"><p class="font-handwriting text-[22px] leading-snug text-primary/90 whitespace-pre-wrap break-words">' + esc(V.letterText(recipient, d.fields.letter.trim())) + '</p></div>' +
        '<div><button class="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-secondary-container text-on-secondary-container font-label-lg text-label-lg shadow-sm hover:brightness-105 transition-all cursor-pointer" data-act="sendLetter" type="button">' + ic('send', 'text-[20px]') + '<span>Send the letter</span></button></div>';
    } else {
      body = '<div class="w-full rounded-xl bg-surface-container-low p-space-lg flex items-center gap-space-md">' + '<div class="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary shrink-0">' + ic(ex.icon, 'text-[24px]') + '</div>' +
        '<p class="font-body-md text-body-md text-on-surface-variant">' + (st.send ? 'There is nothing written to send yet. Go back a step to write it, or tell them in person.' : 'Nothing to write for this step. Do it now, then continue when you’re ready.') + '</p></div>';
    }
    return V.shell('home',
      '<div class="w-full max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">' +
      '<section class="lg:col-span-8 bg-surface-container-lowest rounded-xl p-space-md md:p-space-lg shadow-sm flex flex-col gap-space-md">' +
        '<div class="flex items-center justify-between gap-space-sm"><div class="flex items-center gap-space-xs"><nav aria-label="Exercise steps" class="flex flex-wrap items-center gap-space-xs">' + nav + '</nav></div>' +
          (st.kind === 'long' ? '<div class="flex items-center gap-2 text-on-surface-variant shrink-0">' + ic('edit_note', 'text-[16px] text-secondary') + '<span class="font-label-md text-label-md" id="word-count">' + V.wordCount(value) + '</span></div>' : '') + '</div>' +
        '<div class="flex flex-col gap-space-xs"><h1 class="font-display-sm text-[28px] leading-[36px] md:text-display-sm text-primary" style="font-family: Fraunces, serif;">' + esc(heading) + '</h1>' +
          '<p class="font-body-md text-body-md text-on-surface-variant">' + esc(ex.title) + ' • Step ' + (i + 1) + ' of ' + ex.steps.length + '. Go at your own pace: the timer is a guide, not a limit.</p></div>' +
        body +
        '<div class="flex flex-wrap items-center justify-between gap-space-sm pt-space-xs"><div class="flex items-center gap-2 text-on-surface-variant">' + ic('lock', 'text-[18px] text-primary') + '<span class="font-body-sm text-body-sm">What you write stays on this device</span></div>' +
          '<div class="flex items-center gap-space-sm">' +
          (i > 0 ? '<button class="inline-flex items-center justify-center gap-2 bg-surface-container text-primary hover:bg-surface-container-high font-label-lg text-label-lg px-6 py-3 rounded-xl transition-all cursor-pointer" data-act="prevStep" type="button"><span>Back</span></button>' : '') +
          (lastStep
            ? '<button class="inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg px-6 py-3 rounded-xl shadow-sm transition-all cursor-pointer" data-act="finishExercise" id="finish-btn" type="button"><span>Finish exercise</span>' + ic('check_circle', 'text-[18px]') + '</button>'
            : '<button class="inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg px-6 py-3 rounded-xl shadow-sm transition-all cursor-pointer" data-act="nextStep" type="button"><span>Next</span>' + ic('arrow_forward', 'text-[18px]') + '</button>') +
          '</div></div>' +
      '</section>' +
      '<aside class="lg:col-span-4 flex flex-col gap-space-md">' +
        '<div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex items-center justify-between gap-space-md"><div class="flex flex-col gap-1"><span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Mindful Timer</span>' +
          '<div class="font-headline-lg text-headline-lg text-primary tabular-nums" id="timer-display">' + V.timerText(c.timer.remaining) + '</div>' +
          '<button class="tap inline-flex items-center gap-1.5 font-label-md text-label-md text-secondary hover:text-primary transition-colors w-fit mt-1 cursor-pointer" data-act="timerToggle" id="timer-toggle" type="button"><span class="material-symbols-outlined text-[16px]" id="timer-icon">' + (c.timer.running ? 'pause_circle' : 'play_circle') + '</span><span id="timer-label">' + (c.timer.running ? 'Pause' : 'Resume') + '</span></button></div>' +
          '<div class="relative w-20 h-20 flex items-center justify-center shrink-0"><svg class="w-20 h-20 -rotate-90" viewBox="0 0 80 80"><circle class="text-surface-container-high" cx="40" cy="40" fill="none" r="34" stroke="currentColor" stroke-width="6"></circle>' +
          '<circle class="text-secondary-container transition-all duration-1000" cx="40" cy="40" fill="none" id="timer-ring" r="34" stroke="currentColor" stroke-dasharray="213.6" stroke-linecap="round" stroke-width="6" style="stroke-dashoffset: ' + V.ringOffset(c.timer.remaining, c.timer.total) + ';"></circle></svg>' + ic('spa', 'text-[22px] text-primary absolute') + '</div></div>' +
        (ex.letter ? '<div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-sm"><div class="flex items-center justify-between gap-space-sm"><div class="flex items-center gap-space-sm min-w-0">' +
          '<div class="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shrink-0">' + ic('favorite', 'text-[20px]') + '</div>' +
          '<div class="flex flex-col min-w-0"><span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Recipient</span><span class="font-headline-sm text-headline-sm text-primary sm:truncate [overflow-wrap:anywhere]" id="recipient-display">Writing to: ' + esc(recipient || '...') + '</span></div></div>' +
          '<button class="tap font-label-lg text-label-lg text-secondary hover:text-primary transition-colors shrink-0 cursor-pointer" data-act="editRecipient" type="button">Edit</button></div>' +
          '<div class="hidden pt-space-xs flex items-center gap-2" id="recipient-edit-form"><input aria-label="Recipient" class="w-full bg-surface-container-low rounded-xl px-3 py-2 font-body-sm text-[16px] leading-[22px] md:text-body-sm text-on-surface focus:outline-none focus:ring-0 border-0" data-crisis id="recipient-input" maxlength="80" placeholder="Who are you writing to?" type="text" value="' + esc(recipient) + '">' +
          '<button class="bg-primary-container text-on-primary font-label-md text-label-md px-4 py-2 rounded-xl shrink-0 cursor-pointer" data-act="saveRecipient" type="button">Save</button></div></div>' : '') +
        '<div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-xs"><div class="flex items-center gap-2 text-primary">' + ic('auto_awesome', 'text-[18px] text-secondary') + '<span class="font-label-lg text-label-lg">Your strength twist: ' + esc(d.strength) + '</span></div>' +
          '<p class="font-body-sm text-body-sm text-on-surface-variant">Because ' + esc(d.strength) + ' is one of your top strengths, ' + esc(c.twist.text) + '.</p></div>' +
        '<div class="bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-sm"><div class="flex items-center gap-2 text-primary">' + ic('lightbulb', 'text-[18px] text-secondary') + '<span class="font-label-lg text-label-lg">Gentle prompts</span></div>' +
          '<ul class="flex flex-col gap-2.5 font-body-sm text-body-sm text-on-surface-variant">' + ex.prompts.map(function (p) { return '<li class="flex items-start gap-2"><span class="text-secondary font-label-lg">•</span><span>' + esc(p) + '</span></li>'; }).join('') + '</ul></div>' +
      '</aside></div>');
  };

  /* ---------- 7. Mood After (mood_after_2) ---------- */
  V.arcOffset = function (n) { return (150.8 * (1 - Math.max(0.08, (n - 1) / 9))).toFixed(1); };
  V.shiftText = function (diff) { return diff === 0 ? 'Steady from check-in' : L.fmtChange(diff) + ' from check-in'; };

  V.after = function (c) {
    var ex = c.ex, d = c.draft, now = d.afterMood, s = L.strength(D, d.strength);
    var chips = D.feelings.map(function (f) {
      var on = d.afterFeeling === f;
      return '<button class="feeling-chip px-space-md py-2 rounded-full font-label-md text-label-md ' + (on ? 'bg-secondary-fixed text-on-secondary-fixed' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high') + ' transition-all" aria-pressed="' + on + '" data-act="afterFeeling" data-v="' + f + '" type="button">' + f + '</button>';
    }).join('');
    return V.shell('home',
      '<div class="max-w-7xl w-full mx-auto flex flex-col gap-space-lg">' +
      '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-space-sm"><div class="flex flex-col gap-space-xs"><div class="flex items-center gap-space-xs font-label-sm text-label-sm uppercase tracking-wider text-secondary"><span>02 / Post-Exercise Check-in</span><span>•</span><span>Mood After</span></div>' +
        '<h2 class="font-headline-lg text-headline-lg text-primary">How does your mind feel now?</h2></div>' +
        '<div class="flex items-center gap-space-sm bg-surface-container-low px-space-md py-space-xs rounded-full self-start sm:self-auto"><span class="w-2 h-2 rounded-full bg-secondary-container"></span><span class="font-label-md text-label-md text-on-surface-variant">Step 2 of 2 — Reflection</span></div></div>' +
      '<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">' +
      '<div class="lg:col-span-7 xl:col-span-8 bg-surface-container-lowest rounded-xl p-space-md md:p-space-lg shadow-sm flex flex-col gap-space-lg">' +
        '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md bg-surface-container-low rounded-xl p-space-md"><div class="flex items-center gap-space-md">' +
          '<div class="relative w-24 h-16 flex items-end justify-center shrink-0"><svg class="w-full h-full overflow-visible" viewBox="0 0 120 70"><path class="text-surface-container-highest" d="M 12 60 A 48 48 0 0 1 108 60" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="10"></path>' +
          '<path class="text-secondary-container transition-all duration-300" d="M 12 60 A 48 48 0 0 1 108 60" fill="none" id="mood-arc" stroke="currentColor" stroke-dasharray="150.8" stroke-linecap="round" stroke-width="10" style="stroke-dashoffset: ' + V.arcOffset(now) + ';"></path></svg>' +
          '<span class="absolute bottom-0 font-headline-md text-headline-md text-primary"><span id="mood-score">' + now + '</span><span class="font-label-md text-label-md text-on-surface-variant">/10</span></span></div>' +
          '<div class="flex flex-col min-w-0"><span class="font-label-sm text-label-sm uppercase text-on-surface-variant">Current Barometer</span><span class="font-headline-sm text-headline-sm text-primary sm:truncate" id="mood-label-display">' + esc(D.afterLabels[now]) + '</span></div></div>' +
          '<div class="flex items-center gap-space-xs bg-secondary-fixed text-on-secondary-fixed px-space-sm py-1.5 rounded-full self-start sm:self-center">' + ic('wb_sunny', 'text-[18px]', true) + '<span class="font-label-md text-label-md" id="mood-shift-badge">' + V.shiftText(now - d.beforeMood) + '</span></div></div>' +
        '<div class="flex flex-col gap-space-sm"><div class="flex items-center justify-between"><label class="font-label-lg text-label-lg text-primary" for="mood-after-slider">Mood Barometer</label><span class="font-body-sm text-body-sm text-on-surface-variant">Slide to adjust</span></div>' +
          '<div class="py-space-xs pb-5"><div class="relative flex items-center py-2 mx-3"><div class="w-full h-2.5 rounded-full bg-surface-container-high relative"><div class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none" style="left: ' + ((d.beforeMood - 1) / 9 * 100).toFixed(2) + '%; margin-top: 11px;"><div class="w-3 h-3 rounded-full bg-on-surface-variant/30 border-2 border-surface-container-lowest"></div><span class="font-label-sm text-label-sm text-on-surface-variant/70 mt-1.5 whitespace-nowrap">Before</span></div></div>' +
          '<input class="mood-slider absolute -inset-x-3 inset-y-0 w-[calc(100%+1.5rem)] h-full z-10" data-input="afterMood" id="mood-after-slider" max="10" min="1" step="1" type="range" value="' + now + '"></div></div>' +
          '<div class="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant"><span>1 — Drained</span><span>5 — Steady</span><span>10 — Radiant</span></div></div>' +
        '<div class="flex flex-col gap-space-sm"><div class="flex items-center justify-between"><span class="font-label-lg text-label-lg text-primary">What feelings are present?</span><span class="font-label-md text-label-md text-on-surface-variant">Pick one</span></div><div class="flex flex-wrap gap-space-xs" id="feeling-chips">' + chips + '</div></div>' +
        '<div class="flex flex-col gap-space-xs"><label class="font-label-lg text-label-lg text-primary" for="reflection-note">A quick note to yourself <span class="font-body-sm text-body-sm text-on-surface-variant">(optional)</span></label>' +
          '<textarea class="w-full rounded-xl bg-surface-container-low p-space-md font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-0 border-0 focus:bg-surface-container transition-colors resize-none" data-input="note" id="reflection-note" maxlength="2000" placeholder="What shifted for you during ' + esc(ex.title) + '?" rows="3">' + esc(d.note) + '</textarea></div>' +
        '<div class="flex flex-wrap items-center justify-between gap-space-md pt-space-xs"><button class="bg-primary-container text-on-primary hover:bg-primary rounded-xl px-space-lg py-3 font-label-lg text-label-lg transition-all shadow-sm flex items-center gap-space-xs" data-act="completeAfter" id="save-mood-btn" type="button"><span>Complete Check-in</span>' + ic('arrow_forward', 'text-[18px]') + '</button>' +
          '<button class="tap-y font-label-lg text-label-lg text-on-surface-variant hover:text-primary px-space-sm py-2 rounded-xl transition-colors" data-act="skipAfter" type="button">Skip for now</button></div>' +
      '</div>' +
      '<div class="lg:col-span-5 xl:col-span-4 flex flex-col gap-gutter">' +
        '<div class="bg-surface-container-low rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md"><div class="flex items-center justify-between"><span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Completed Exercise</span><span class="inline-flex items-center gap-1 font-label-md text-label-md text-secondary">' + ic('check_circle', 'text-[18px]', true) + '<span>Done</span></span></div>' +
          '<div class="w-full h-40 rounded-xl overflow-hidden bg-surface-container"><img alt="" class="w-full h-full object-cover" src="assets/img/' + (ex.letter ? 'letter-flatlay.jpg' : ex.image) + '"></div>' +
          '<div class="flex flex-col gap-space-xs"><h3 class="font-headline-sm text-headline-sm text-primary">' + esc(ex.title) + '</h3><p class="font-body-sm text-body-sm text-on-surface-variant">' + esc(ex.done) + '</p></div>' +
          '<div class="flex flex-wrap items-center gap-space-xs pt-space-xs"><span class="inline-flex items-center gap-1.5 bg-secondary-fixed text-on-secondary-fixed px-space-sm py-1.5 rounded-full font-label-md text-label-md">' + ic(s.icon, 'text-[16px]', true) + '<span>Strength: ' + esc(d.strength) + '</span></span>' +
          '<span class="inline-flex items-center gap-1.5 bg-surface-container-lowest text-on-surface-variant px-space-sm py-1.5 rounded-full font-label-md text-label-md">' + ic('schedule', 'text-[16px]') + '<span>' + mins(ex.minutes) + '</span></span></div></div>' +
        '<div class="bg-surface-container rounded-xl p-space-md flex items-center justify-between gap-space-md"><div class="flex flex-col"><span class="font-label-sm text-label-sm uppercase text-on-surface-variant">Session Journey</span>' +
          '<span class="font-body-sm text-body-sm text-primary">Before: ' + d.beforeMood + (d.beforeFeeling ? ' · ' + esc(d.beforeFeeling) : '') + ' → <strong class="font-label-lg text-label-lg">Now: <span id="journey-after">' + now + '</span></strong></span></div>' +
          '<div class="w-10 h-10 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">' + ic('trending_up', 'text-[20px]') + '</div></div>' +
      '</div></div></div>');
  };

  /* ---------- 8. Result (result_1) ---------- */
  V.result = function (c) {
    var s = c.session, ex = c.ex, diff = L.change(s), st = s.strength ? L.strength(D, s.strength) : null;
    var pts = Math.abs(diff) === 1 ? '1 point' : Math.abs(diff) + ' points';
    var headline = diff === 0 ? 'You stayed at ' + s.beforeMood : 'You went from ' + s.beforeMood + ' to ' + s.afterMood;
    var sub = diff > 0 ? ex.lead + ' shifted your mood up ' + pts + '.' : diff === 0 ? 'Your mood held steady this time. That is useful to know, too.' : 'Your mood dipped ' + pts + ' this time. It happens. A different exercise may fit this feeling better.';
    var y1 = 54 - (s.beforeMood - 1) * 46 / 9, y2 = 54 - (s.afterMood - 1) * 46 / 9;
    var written = (s.text || '').trim(), card = written ? (ex.letter ? V.letterText(s.recipient, written) : written) : '';
    if (card.length > 420) card = card.slice(0, 420).replace(/\s+\S*$/, '') + '…';
    var n = c.insightN, dots = ''; for (var i = 0; i < Math.min(n, 6); i++) dots += '<span class="w-2.5 h-2.5 rounded-full bg-secondary"></span>';
    var insight = n < 2 ? '' :
      '<aside class="lg:col-span-5 flex flex-col gap-space-lg"><div class="bg-surface-container-low rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md relative overflow-hidden">' +
        '<div class="w-full h-40 rounded-lg overflow-hidden relative"><img alt="" class="w-full h-full object-cover" src="assets/img/desk-letter.jpg"><div class="absolute inset-0 bg-gradient-to-t from-surface-container-low/80 via-transparent to-transparent"></div>' +
        '<span class="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-primary font-label-sm text-label-sm">' + ic('auto_awesome', 'text-[15px] text-secondary', true) + 'Personal Insight</span></div>' +
        '<div class="flex flex-col gap-space-sm"><p class="font-headline-sm text-headline-sm text-primary leading-snug">When you feel ' + esc(s.beforeFeeling) + ', ' + esc(ex.title) + ' has worked for you ' + L.timesWord(n) + '.</p>' +
        '<p class="font-body-sm text-body-sm text-on-surface-variant">Each of those sessions ended with a higher mood than it started.</p></div>' +
        '<div class="flex items-center justify-between pt-space-sm bg-surface-container-lowest rounded-lg p-space-sm"><div class="flex items-center gap-2">' + dots + '<span class="font-label-md text-label-md text-on-surface-variant ml-1">' + n + ' positive shifts</span></div>' +
        (s.afterFeeling ? '<span class="font-label-sm text-label-sm text-primary">' + esc(s.beforeFeeling) + ' → ' + esc(s.afterFeeling) + '</span>' : '') + '</div></div></aside>';
    return V.shell('home',
      '<div class="w-full max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">' +
      '<section class="' + (insight ? 'lg:col-span-7' : 'lg:col-span-8 lg:col-start-3') + ' bg-surface-container-lowest rounded-xl p-space-md md:p-space-lg lg:p-space-xl shadow-md relative overflow-hidden flex flex-col justify-between gap-space-lg">' +
        '<div class="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-secondary-fixed/40 blur-3xl pointer-events-none"></div><div class="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-primary-fixed/30 blur-3xl pointer-events-none"></div>' +
        '<div class="relative z-10 flex flex-col gap-space-md">' +
          '<div class="flex items-center justify-between"><span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Session Complete</span><span class="font-label-sm text-label-sm ' + (diff < 0 ? 'text-on-surface-variant bg-surface-container-high' : 'text-secondary bg-secondary-fixed') + ' px-3 py-1 rounded-full">' + L.fmtChange(diff) + ' Mood Shift</span></div>' +
          '<div class="my-space-sm flex flex-col sm:flex-row sm:items-center justify-between gap-space-md bg-surface-container-low rounded-xl p-space-lg"><div class="flex items-center gap-space-md">' +
            '<div class="flex flex-col items-center"><span class="font-label-sm text-label-sm text-on-surface-variant uppercase">Before</span><span class="font-display-lg text-display-lg text-on-surface-variant/70">' + s.beforeMood + '</span></div>' +
            '<div class="flex items-center justify-center w-12 h-12 rounded-full bg-secondary-fixed text-secondary">' + ic('arrow_forward', 'text-[28px]') + '</div>' +
            '<div class="flex flex-col items-center"><span class="font-label-sm text-label-sm text-primary uppercase">After</span><span class="font-display-lg text-display-lg text-primary">' + s.afterMood + '</span></div></div>' +
            '<div class="flex items-center gap-space-sm"><svg aria-hidden="true" class="w-32 h-16 text-secondary" fill="none" viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg"><path d="M10 ' + y1.toFixed(1) + ' C 40 ' + y1.toFixed(1) + ', 55 ' + y2.toFixed(1) + ', 110 ' + y2.toFixed(1) + '" stroke="currentColor" stroke-linecap="round" stroke-width="3.5"></path><circle cx="10" cy="' + y1.toFixed(1) + '" fill="currentColor" opacity="0.45" r="5"></circle><circle cx="110" cy="' + y2.toFixed(1) + '" fill="currentColor" r="6"></circle></svg></div></div>' +
          '<div class="flex flex-col gap-space-xs"><h2 class="font-headline-lg text-headline-lg text-primary">' + headline + '</h2><p class="font-body-lg text-body-lg text-on-surface-variant">' + esc(sub) + '</p></div>' +
          '<div class="flex flex-wrap items-center gap-space-xs pt-space-xs"><span class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md">' + ic(ex.icon, 'text-[16px]', true) + esc(ex.title) + '</span>' +
            (st ? '<span class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md">' + ic(st.icon, 'text-[16px]', true) + esc(st.name) + '</span>' : '') + '</div>' +
          (card ? '<div class="mt-space-xs rounded-xl bg-[#faf6ee] border border-outline-variant/40 p-space-md shadow-[0_1px_4px_rgba(53,30,99,0.03)]"><p class="font-handwriting text-[22px] leading-snug text-primary/90 whitespace-pre-wrap break-words">' + esc(card) + '</p></div>' : '') +
        '</div>' +
        '<div class="relative z-10 flex flex-wrap items-center gap-space-sm pt-space-md">' +
          (ex.letter && written ? '<button class="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-primary-container text-on-primary font-label-lg text-label-lg shadow-sm hover:bg-primary transition-all cursor-pointer" data-act="sendLetter" type="button">' + ic('send', 'text-[20px]') + '<span>Send the letter</span></button>' : '') +
          '<a class="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-surface-container-high text-primary font-label-lg text-label-lg hover:bg-surface-container-highest transition-all cursor-pointer" href="#/history" id="save-history-btn">' + ic('bookmark_add', 'text-[20px]') + '<span>Save to history</span></a>' +
          '<button class="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-surface-container-high text-primary font-label-lg text-label-lg hover:bg-surface-container-highest transition-all cursor-pointer" data-act="doAnother" type="button">' + ic('refresh', 'text-[20px]') + '<span>Do another</span></button></div>' +
      '</section>' + insight + '</div>');
  };

  /* ---------- 9. History (history_1) ---------- */
  // W = viewBox width: 680 as designed, 300 on phones so the labels stay readable in a 300px-wide chart.
  function chart(days, W) {
    var x0 = W > 400 ? 60 : 44, x1 = W - (W > 400 ? 50 : 20);
    var yOf = function (v) { return 20 + (10 - v) * 160 / 9; };
    var xOf = function (i) { return days.length === 1 ? (x0 + x1) / 2 : x0 + i * (x1 - x0) / (days.length - 1); };
    var best = 0; days.forEach(function (d, i) { if (d.after - d.before > days[best].after - days[best].before) best = i; });
    var path = function (key) { return days.map(function (d, i) { return (i ? 'L ' : 'M ') + xOf(i).toFixed(0) + ' ' + yOf(d[key]).toFixed(1); }).join(' '); };
    var grid = [10, 8, 6, 4, 2].map(function (v) { return '<line x1="' + (x0 - 20) + '" x2="' + (x1 + 20) + '" y1="' + yOf(v).toFixed(1) + '" y2="' + yOf(v).toFixed(1) + '"></line>'; }).join('');
    var ylab = [10, 8, 6, 4, 2].map(function (v) { return '<text x="' + (x0 - 32) + '" y="' + (yOf(v) + 4).toFixed(1) + '">' + v + '</text>'; }).join('');
    var pts = days.map(function (d, i) {
      var x = xOf(i).toFixed(0), delta = Math.round((d.after - d.before) * 10) / 10;
      return '<g class="cursor-pointer chart-day-group" tabindex="0" data-day="' + fmtDay(d.date) + '" data-before="' + d.before + '" data-after="' + d.after + '" data-delta="' + (delta > 0 ? '+' + delta : delta < 0 ? '−' + Math.abs(delta) : '0') + '">' +
        '<circle cx="' + x + '" cy="' + yOf(d.before).toFixed(1) + '" fill="#fbf9f3" r="4.5" stroke="#7a7581" stroke-width="2.5"></circle>' +
        (i === best && days.length > 1 ? '<circle cx="' + x + '" cy="' + yOf(d.after).toFixed(1) + '" fill="#20034e" r="6.5" stroke="#ffffff" stroke-width="2.5"></circle>' : '<circle cx="' + x + '" cy="' + yOf(d.after).toFixed(1) + '" fill="#fb8963" r="5.5" stroke="#ffffff" stroke-width="2"></circle>') +
        '<rect fill="transparent" height="170" width="40" x="' + (x - 20) + '" y="20"></rect></g>';
    }).join('');
    var xlab = days.map(function (d, i) { return '<text' + (i === best && days.length > 1 ? ' class="fill-primary font-bold"' : '') + ' x="' + xOf(i).toFixed(0) + '" y="206">' + shortDay(d.date) + '</text>'; }).join('');
    var last = days.length - 1;
    return '<svg aria-label="Before and after mood line chart" class="w-full h-auto overflow-visible" viewBox="0 0 ' + W + ' 220">' +
      '<g class="text-outline-variant" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity="0.35" stroke-width="1">' + grid + '</g>' +
      '<g class="fill-on-surface-variant font-label-sm text-label-sm" text-anchor="end">' + ylab + '</g>' +
      '<defs><linearGradient id="afterAreaGrad' + W + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#fb8963" stop-opacity="0.22"></stop><stop offset="100%" stop-color="#fb8963" stop-opacity="0.0"></stop></linearGradient></defs>' +
      (days.length > 1 ? '<path d="' + path('after') + ' L ' + xOf(last).toFixed(0) + ' 180 L ' + xOf(0).toFixed(0) + ' 180 Z" fill="url(#afterAreaGrad' + W + ')"></path>' +
        '<path d="' + path('before') + '" fill="none" stroke="#7a7581" stroke-dasharray="5 5" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"></path>' +
        '<path d="' + path('after') + '" fill="none" stroke="#fb8963" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5"></path>' : '') +
      '<g class="chart-points">' + pts + '</g><g class="fill-on-surface-variant font-label-sm text-label-sm" text-anchor="middle">' + xlab + '</g></svg>';
  }

  var CHIP = ['bg-primary-fixed text-on-primary-fixed', 'bg-tertiary-fixed text-on-tertiary-fixed', 'bg-secondary-fixed text-on-secondary-fixed'];

  V.history = function (c) {
    var all = c.state.sessions, rows = all.slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
    var days = L.chartDays(all), streak = c.streak, best = L.mostEffective(all), avg = L.averageChange(all);
    var top = Math.max.apply(null, all.map(L.change).concat([1]));
    var ups = all.filter(function (s) { return L.change(s) > 0; }).length;
    var head = '<div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg"><div class="flex flex-col gap-space-xs"><div class="flex items-center gap-2"><span class="font-label-sm text-label-sm uppercase tracking-widest text-secondary">Reflection Archive</span>' +
      (rows.length ? '<span class="text-outline-variant">/</span><span class="font-label-sm text-label-sm text-on-surface-variant">' + fmtDay(rows[rows.length - 1].date).replace(/^\w+ /, '') + ' – ' + fmtDay(rows[0].date).replace(/^\w+ /, '') + '</span>' : '') + '</div>' +
      '<h1 class="font-display-sm text-display-sm text-primary">Your Mindful History</h1></div>' +
      (streak > 0 ? '<div class="flex items-center gap-space-sm"><div class="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low text-on-surface-variant font-label-md text-label-md">' + ic('local_fire_department', 'text-[18px] text-secondary', true) + '<span>' + streak + '-day reflection streak</span></div></div>' : '') + '</div>';
    if (!all.length) {
      return V.shell('history', head + '<div class="bg-surface-container-lowest rounded-[24px] p-space-lg md:p-space-xl shadow-[0_2px_8px_-2px_rgba(53,30,99,0.04),0_1px_3px_0_rgba(53,30,99,0.02)] flex flex-col items-start gap-space-md max-w-2xl">' +
        '<div class="w-12 h-12 rounded-xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed">' + ic('auto_stories', 'text-[24px]') + '</div>' +
        '<h2 class="font-headline-md text-headline-md text-primary">No sessions yet</h2><p class="font-body-md text-body-md text-on-surface-variant">After your first exercise, your before and after moods show up here, along with which exercise works best for you.</p>' +
        '<a class="py-3 px-6 rounded-xl bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-all flex items-center justify-center gap-2" href="#/home"><span>Start with a check-in</span>' + ic('arrow_forward', 'text-[18px]') + '</a></div>');
    }
    var table = rows.map(function (s, i) {
      var ex = L.exercise(D, s.exerciseId), ch = L.change(s), rank = c.state.strengths.indexOf(s.strength), day = fmtDay(s.date), sp = day.indexOf(' ') + 1;
      return (i ? '<tr class="h-2"></tr>' : '') + '<tr class="group bg-surface-container-low hover:bg-surface-container transition-colors rounded-xl">' +
        '<td class="py-3.5 pl-3 sm:pl-4 rounded-l-xl font-label-lg text-label-lg text-primary whitespace-nowrap"><span class="hidden sm:inline">' + day.slice(0, sp) + '</span>' + day.slice(sp) + '</td>' +
        '<td class="py-3.5 px-2 sm:px-4 text-on-surface"><div class="flex items-center gap-2.5">' + ic(ex.icon, 'text-[18px] text-secondary') + '<span>' + esc(ex.title) + (s.strength ? '<span class="block sm:hidden font-label-md text-label-md text-on-surface-variant">' + esc(s.strength) + '</span>' : '') + '</span></div></td>' +
        '<td class="hidden sm:table-cell py-3.5 px-4">' + (s.strength ? '<span class="inline-flex items-center px-3 py-1 rounded-full ' + CHIP[(rank < 0 ? 0 : rank) % 3] + ' font-label-md text-label-md whitespace-nowrap">' + esc(s.strength) + '</span>' : '') + '</td>' +
        '<td class="py-3.5 pr-3 sm:pr-4 rounded-r-xl text-right"><span class="inline-flex items-center gap-1 px-3 py-1 rounded-full ' + (ch === top && ch > 0 ? 'bg-primary-container text-on-primary' : ch > 0 ? 'bg-secondary-fixed text-on-secondary-fixed' : 'bg-surface-container-highest text-on-surface-variant') + ' font-label-lg text-label-lg">' + L.fmtChange(ch) + '</span></td></tr>';
    }).join('');
    var bestEx = best ? L.exercise(D, best.exerciseId) : null;
    return V.shell('history', head +
      '<div class="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">' +
      '<div class="lg:col-span-8 flex flex-col gap-space-lg bg-surface-container-lowest rounded-[24px] p-space-md md:p-space-lg shadow-[0_2px_8px_-2px_rgba(53,30,99,0.04),0_1px_3px_0_rgba(53,30,99,0.02)]">' +
        '<div class="flex flex-col gap-space-md"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm"><div><span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">01 • Emotional Trajectory</span><h2 class="font-headline-md text-headline-md text-primary mt-0.5">7-Day Before &amp; After Mood</h2></div>' +
          '<div class="flex items-center gap-space-md bg-surface-container-low px-4 py-2 rounded-full self-start"><div class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-outline"></span><span class="font-label-md text-label-md text-on-surface-variant">Before</span></div><div class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-secondary-container"></span><span class="font-label-md text-label-md text-primary">After</span></div></div></div>' +
          '<div class="relative w-full bg-surface-container-low rounded-2xl p-space-sm md:p-space-md"><div class="pointer-events-none opacity-0 transition-opacity duration-150 absolute z-20 bg-primary-container text-on-primary px-3 py-2 rounded-xl shadow-md font-label-sm text-label-sm flex flex-col gap-0.5" id="chart-tooltip" style="top: 12px; right: 16px;"><span class="text-primary-fixed-dim" id="tooltip-day"></span><div class="flex items-center gap-3"><span id="tooltip-before"></span><span class="text-secondary-fixed-dim" id="tooltip-after"></span></div></div><div class="hidden sm:block">' + chart(days, 680) + '</div><div class="sm:hidden">' + chart(days, 300) + '</div></div></div>' +
        '<div class="flex flex-col gap-space-md mt-space-xs"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm"><div><span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">02 • Session Log</span><h2 class="font-headline-md text-headline-md text-primary mt-0.5">Past Sessions</h2></div>' +
          '<span class="font-body-sm text-body-sm text-on-surface-variant">' + all.length + ' completed ' + (all.length === 1 ? 'reflection' : 'reflections') + '</span></div>' +
          '<div class="w-full overflow-x-auto"><table class="w-full text-left border-collapse"><thead><tr class="text-on-surface-variant font-label-md text-label-md uppercase tracking-wider"><th class="pb-3 pl-3 sm:pl-4 font-semibold">Date</th><th class="pb-3 px-2 sm:px-4 font-semibold">Exercise</th><th class="hidden sm:table-cell pb-3 px-4 font-semibold">Strength Used</th><th class="pb-3 pr-3 sm:pr-4 text-right font-semibold">Mood Change</th></tr></thead>' +
          '<tbody class="font-body-md text-body-md">' + table + '</tbody></table></div></div>' +
      '</div>' +
      '<div class="lg:col-span-4 flex flex-col gap-space-lg">' +
        '<div class="relative overflow-hidden bg-surface-container-lowest rounded-[24px] p-space-lg shadow-[0_2px_8px_-2px_rgba(53,30,99,0.04),0_1px_3px_0_rgba(53,30,99,0.02)] flex flex-col gap-space-md"><div class="flex items-center justify-between"><span class="font-label-sm text-label-sm uppercase tracking-wider text-secondary">Top Impact</span><div class="w-9 h-9 rounded-xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed">' + ic('auto_awesome', 'text-[20px]', true) + '</div></div>' +
          '<div class="flex flex-col gap-1"><p class="font-body-sm text-body-sm text-on-surface-variant">Your most effective exercise</p><h3 class="font-headline-lg text-headline-lg text-primary">' + (bestEx ? esc(bestEx.title) : 'Not enough sessions yet') + '</h3></div>' +
          '<div class="w-full h-36 rounded-2xl overflow-hidden bg-surface-container-low"><img alt="" class="w-full h-full object-cover" src="assets/img/' + (bestEx && !bestEx.letter ? bestEx.image : 'letter-lavender.jpg') + '"></div>' +
          (bestEx
            ? '<p class="font-body-sm text-body-sm text-on-surface-variant">Lifts your mood by <span class="font-semibold text-primary">' + L.fmtAvg(best.avg) + ' points</span> on average across ' + best.count + ' sessions.</p>' +
              '<a class="w-full py-3 px-4 rounded-xl bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-all flex items-center justify-center gap-2 shadow-[0_2px_8px_-2px_rgba(53,30,99,0.12)]" href="#/exercise/' + bestEx.id + '"><span>Practice ' + esc(bestEx.title) + '</span>' + ic('arrow_forward', 'text-[18px]') + '</a>'
            : '<p class="font-body-sm text-body-sm text-on-surface-variant">Do the same exercise twice and the one that lifts your mood most shows up here.</p>') + '</div>' +
        '<div class="bg-primary-container text-on-primary rounded-[24px] p-space-lg shadow-[0_12px_28px_-6px_rgba(53,30,99,0.14)] flex flex-col gap-space-md"><div class="flex items-center justify-between"><span class="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed-dim">Weekly Momentum</span>' + ic('trending_up', 'text-[22px] text-secondary-fixed-dim') + '</div>' +
          '<div class="flex items-end justify-between gap-space-md"><div class="flex flex-col"><p class="font-body-sm text-body-sm text-primary-fixed-dim mb-1">Average mood change</p><div class="flex items-baseline gap-2"><span class="font-display-lg text-display-lg text-on-primary">' + L.fmtAvg(avg) + '</span><span class="font-headline-sm text-headline-sm text-secondary-fixed-dim">points</span></div></div>' +
          '<svg aria-hidden="true" class="w-16 h-16 shrink-0" viewBox="0 0 64 64"><circle cx="32" cy="32" fill="none" r="26" stroke="#503a7f" stroke-width="6"></circle><circle cx="32" cy="32" fill="none" r="26" stroke="#fb8963" stroke-dasharray="163.36" stroke-dashoffset="' + (163.36 * (1 - ups / all.length)).toFixed(1) + '" stroke-linecap="round" stroke-width="6" transform="rotate(-90 32 32)"></circle></svg></div>' +
          '<div class="bg-tertiary-container/60 rounded-2xl p-4 flex items-center gap-3">' + ic('spa', 'text-[20px] text-secondary-fixed-dim') + '<p class="font-body-sm text-body-sm text-primary-fixed">' + (ups === all.length ? 'Your mood went up in ' + (all.length === 1 ? 'your first session' : 'all ' + all.length + ' sessions') + '.' : 'Your mood went up in ' + ups + ' of ' + all.length + ' sessions.') + '</p></div></div>' +
      '</div></div>');
  };

  /* ---------- 10. Exercise Library (exercise_library_2) ---------- */
  V.library = function (c) {
    var chipOn = 'filter-chip active px-4 py-2 rounded-full font-label-md text-label-md bg-primary-container text-on-primary transition-all cursor-pointer';
    var chipOff = 'filter-chip px-4 py-2 rounded-full font-label-md text-label-md bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all cursor-pointer';
    var list = D.exercises.filter(function (e) { return c.filter === 'All' || e.feelings.indexOf(c.filter) >= 0; });
    var cards = list.map(function (e) {
      return '<a class="exercise-card bg-surface-container-low hover:bg-surface-container rounded-xl p-space-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between gap-space-md cursor-pointer group" href="#/exercise/' + e.id + '">' +
        '<div class="flex flex-col gap-space-sm"><div class="flex items-center justify-between"><span class="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-secondary">' + ic('schedule', 'text-[16px]') + mins(e.minutes) + '</span>' + ic('arrow_outward', 'text-[20px] text-outline group-hover:text-primary transition-colors') + '</div>' +
        '<h2 class="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors">' + esc(e.title) + '</h2></div>' +
        '<div class="flex flex-wrap gap-1.5">' + e.feelings.map(function (f) { return '<span class="px-3 py-1 rounded-full bg-surface-container-lowest font-label-sm text-label-sm text-on-surface-variant">' + f + '</span>'; }).join('') + '</div></a>';
    }).join('');
    var guide = function (n, title, body) { return '<div class="flex items-start gap-space-sm"><span class="font-label-md text-label-md text-secondary pt-0.5">' + n + '</span><div class="flex flex-col"><span class="font-label-lg text-label-lg text-primary">' + title + '</span><span class="font-body-sm text-body-sm text-on-surface-variant">' + body + '</span></div></div>'; };
    return V.shell('library',
      '<div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg"><div class="flex flex-col gap-space-xs"><span class="font-label-sm text-label-sm uppercase tracking-widest text-secondary">Exercise Library · ' + D.exercises.length + ' Practices</span><h1 class="font-display-sm text-display-sm text-primary">Find what fits your moment</h1></div>' +
        '<p class="font-body-sm text-body-sm text-on-surface-variant max-w-md">Short exercises from The Science of Happiness. Filter by how you feel right now.</p></div>' +
      '<div class="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">' +
      '<section class="lg:col-span-8 bg-surface-container-lowest rounded-xl p-space-md md:p-space-lg shadow-sm flex flex-col gap-space-lg"><div class="flex flex-col gap-space-sm"><div class="flex items-center justify-between"><span class="font-label-md text-label-md text-on-surface-variant">Filter by mood or state</span><span class="font-label-sm text-label-sm text-outline" id="exercise-count">Showing ' + list.length + ' of ' + D.exercises.length + '</span></div>' +
        '<div class="flex flex-wrap gap-2" id="filter-chips">' + ['All'].concat(D.feelings).map(function (f) { return '<button class="' + (c.filter === f ? chipOn : chipOff) + '" aria-pressed="' + (c.filter === f) + '" data-act="filter" data-v="' + f + '" type="button">' + f + '</button>'; }).join('') + '</div></div>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-gutter" id="exercise-grid">' + cards + '</div></section>' +
      '<aside class="lg:col-span-4 flex flex-col gap-space-lg">' +
        '<div class="bg-primary-container text-on-primary rounded-xl p-space-lg shadow-md relative overflow-hidden flex flex-col gap-space-md"><svg aria-hidden="true" class="absolute -right-10 -top-10 w-48 h-48 text-secondary-container/20 pointer-events-none" fill="none" viewBox="0 0 200 200"><circle cx="100" cy="100" r="90" stroke="currentColor" stroke-width="1.5"></circle><circle cx="100" cy="100" r="65" stroke="currentColor" stroke-width="1.5"></circle><circle cx="100" cy="100" r="40" stroke="currentColor" stroke-width="1.5"></circle></svg>' +
          '<div class="relative z-10 flex flex-col gap-space-xs"><span class="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed-dim">Quick Start · 1 Min</span><h2 class="font-headline-md text-headline-md text-on-primary">Finger Breathing</h2>' +
          '<p class="font-body-sm text-body-sm text-primary-fixed">Trace each finger slowly as you inhale and exhale. A quick tactile reset when your mind feels scattered or anxious.</p></div>' +
          '<div class="relative z-10 flex items-center gap-space-sm pt-2"><a class="px-5 py-3 rounded-xl bg-secondary-container text-on-secondary-fixed hover:bg-secondary-fixed font-label-lg text-label-lg inline-flex items-center gap-2 transition-all cursor-pointer shadow-sm" href="#/exercise/finger-breathing" id="quick-start-btn">' + ic('play_arrow', 'text-[20px]', true) + '<span>Start 1-min guide</span></a></div></div>' +
        '<div class="bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-md"><div class="flex flex-col gap-1"><span class="font-label-sm text-label-sm uppercase tracking-widest text-secondary">Guide</span><h2 class="font-headline-sm text-headline-sm text-primary">How to pick</h2></div>' +
          '<div class="flex flex-col gap-space-md">' + guide('01', 'Name your energy', 'Notice if you feel wired, depleted, or disconnected, then tap a matching filter.') + guide('02', 'Match the time', 'Short on focus? Start with the 1-minute breathing reset before trying a longer reflection.') + guide('03', 'Keep it light', 'There is no wrong choice—pick one small step that feels doable right now.') + '</div>' +
          '<img alt="" class="w-full h-36 object-cover rounded-lg mt-2" src="assets/img/study-nook.jpg"/></div>' +
      '</aside></div>');
  };

  /* ---------- 11. Support (support_1) ---------- */
  V.support = function (c) {
    var badge = '<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm"><span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>24/7 Available</span>';
    var inner = '<div class="max-w-[1280px] w-full mx-auto">' +
      '<div class="flex flex-col gap-space-sm mb-space-lg md:mb-space-xl"><div class="flex flex-wrap items-center gap-space-sm"><span class="font-label-sm text-label-sm uppercase tracking-widest text-secondary">Care &amp; Resources</span><span class="text-outline-variant">/</span><span class="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">24/7 Confidential Support</span></div>' +
        '<h1 class="font-display-sm text-[30px] leading-[38px] md:text-display-sm text-primary">Support &amp; Crisis Resources</h1></div>' +
      (c.paused ? '<div class="mb-space-lg bg-secondary-fixed text-on-secondary-fixed rounded-xl p-space-lg shadow-sm flex items-start gap-space-md" role="alert">' + ic('favorite', 'text-[24px] text-secondary shrink-0', true) + '<div class="flex flex-col gap-1"><h2 class="font-headline-sm text-headline-sm">We paused the exercise</h2><p class="font-body-md text-body-md">What you wrote sounds heavy, and a short exercise is not the right tool for it. You deserve to talk with a real person. The people below are there right now, any hour, and it is free.</p></div></div>' : '') +
      '<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">' +
      '<div class="lg:col-span-8 flex flex-col gap-space-lg"><div class="bg-surface-container-lowest rounded-xl p-space-md md:p-space-lg shadow-sm relative overflow-hidden"><div class="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-secondary-fixed/40 blur-2xl pointer-events-none"></div>' +
        '<div class="relative flex flex-col gap-space-md"><div class="flex items-center gap-space-sm"><div class="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed">' + ic('spa', 'text-[22px]') + '</div><h2 class="font-headline-md text-headline-md text-primary">A gentle note about ' + esc(D.name) + '</h2></div>' +
          '<p class="font-body-lg text-body-lg text-on-surface">' + esc(D.name) + ' is a self-help tool. It is not a substitute for therapy, medical advice or crisis support.</p>' +
          '<p class="font-body-md text-body-md text-on-surface-variant">If you are feeling overwhelmed, unsafe, or in need of immediate human connection, trained counselors are available right now—free, confidential, and ready to listen without judgment.</p>' +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-gutter pt-space-sm">' +
            '<div class="bg-surface-container-low rounded-xl p-space-lg flex flex-col justify-between gap-space-md transition-all hover:shadow-md hover:-translate-y-0.5"><div class="flex flex-col gap-space-sm"><div class="flex items-center justify-between gap-2">' + badge + ic('local_hospital', 'text-primary text-[22px]') + '</div>' +
              '<h3 class="font-headline-sm text-headline-sm text-primary">NYU Wellness Exchange</h3><p class="font-body-sm text-body-sm text-on-surface-variant">Confidential support for NYU students—day or night, wherever you are in the world.</p></div>' +
              '<div class="flex flex-col gap-space-xs pt-space-xs"><span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Direct Line</span><a class="font-headline-sm text-headline-sm text-primary hover:text-secondary transition-colors" href="tel:+12124439999">(212) 443-9999</a>' +
              '<div class="flex flex-wrap items-center gap-2 pt-1"><a class="inline-flex items-center gap-1.5 px-4 py-2.5 md:py-1.5 rounded-xl bg-secondary-container text-on-secondary-container font-label-md text-label-md shadow-sm hover:opacity-90 transition-opacity" href="tel:+12124439999">' + ic('call', 'text-[16px]') + '<span>Call</span></a>' +
              '<button class="inline-flex items-center gap-1 px-3 py-2.5 md:py-1.5 rounded-xl bg-surface-container-lowest text-primary font-label-md text-label-md shadow-sm hover:bg-primary-fixed transition-colors" data-act="copyNumber" data-v="(212) 443-9999" type="button">' + ic('content_copy', 'text-[16px]') + '<span>Copy</span></button></div></div></div>' +
            '<div class="bg-surface-container-low rounded-xl p-space-lg flex flex-col justify-between gap-space-md transition-all hover:shadow-md hover:-translate-y-0.5"><div class="flex flex-col gap-space-sm"><div class="flex items-center justify-between gap-2">' + badge + ic('support_agent', 'text-secondary text-[22px]') + '</div>' +
              '<h3 class="font-headline-sm text-headline-sm text-primary">988 Suicide &amp; Crisis Lifeline</h3><p class="font-body-sm text-body-sm text-on-surface-variant">Free, confidential crisis support by phone or text across the United States.</p></div>' +
              '<div class="flex flex-col gap-space-xs pt-space-xs"><span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Call or Text</span><a class="font-headline-sm text-headline-sm text-primary hover:text-secondary transition-colors" href="tel:988">Call or text 988</a>' +
              '<div class="flex flex-wrap items-center gap-2 pt-1"><a class="inline-flex items-center gap-1.5 px-4 py-2.5 md:py-1.5 rounded-xl bg-secondary-container text-on-secondary-container font-label-md text-label-md shadow-sm hover:opacity-90 transition-opacity" href="tel:988">' + ic('call', 'text-[16px]') + '<span>Call Now</span></a>' +
              '<a class="inline-flex items-center gap-1 px-3 py-2.5 md:py-1.5 rounded-xl bg-surface-container-lowest text-primary font-label-md text-label-md shadow-sm hover:bg-primary-fixed transition-colors" href="sms:988">' + ic('sms', 'text-[16px]') + '<span>Text</span></a></div></div></div>' +
          '</div></div></div></div>' +
      '<div class="lg:col-span-4 flex flex-col gap-space-lg"><div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md relative overflow-hidden"><div class="w-full h-44 rounded-xl overflow-hidden bg-surface-container"><img alt="" class="w-full h-full object-cover" src="assets/img/desk-tea.jpg"/></div>' +
        '<div class="flex flex-col gap-space-sm"><span class="font-label-sm text-label-sm uppercase tracking-widest text-secondary">A Reminder</span><h2 class="font-headline-md text-headline-md text-primary">Reaching out is always okay</h2>' +
        '<p class="font-body-md text-body-md text-on-surface-variant">You don’t have to carry everything by yourself. Whether today feels heavy or you just need someone to talk things through with, asking for support is a sign of care.</p></div>' +
        '<div class="pt-space-xs"><a class="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-space-md py-3 rounded-xl bg-primary-container text-on-primary font-label-lg text-label-lg shadow-sm hover:opacity-95 transition-all" href="' + (c.onboarded ? '#/home' : '#/welcome') + '">' + ic('arrow_back', 'text-[18px]') + '<span>Back to Home</span></a></div></div></div>' +
      '</div></div>';
    if (c.onboarded) return V.shell('support', inner);
    return onboard('<div class="w-full px-5 md:px-margin pt-8 pb-16">' + inner + '</div>');
  };

  root.WETHRIVE_VIEWS = V;
})(window);
