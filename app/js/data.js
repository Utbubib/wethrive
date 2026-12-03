/* WeThrive content. Everything a teammate may want to reword lives in this one file:
   the app name, the exercises (Build Spec 7.1), the strengths (7.2), the feeling-to-exercise table (6.1)
   and the exercise-specific twists (6.2). Nothing else needs editing to change wording. */
(function (root) {
  var DATA = {
    name: 'WeThrive', // the app name: change it here only

    footer: '{name} is a self-help tool, not therapy.', // {name} is replaced by the app name above

    feelings: ['Anxious', 'Tired', 'Low', 'Lonely', 'Overwhelmed', 'Good', 'Scattered Focus', 'Grateful'],
    feelingIcons: {
      Anxious: 'bubble_chart', Tired: 'bedtime', Low: 'grain', Lonely: 'nature_people',
      Overwhelmed: 'waves', Good: 'wb_sunny', 'Scattered Focus': 'psychology_alt', Grateful: 'favorite'
    },

    // Spec 6.1: feeling -> exercises, in order.
    feelingExercises: {
      Anxious: ['finger-breathing', 'automatic-thoughts'],
      Tired: ['walk'],
      Low: ['three-good-things', 'savoring'],
      Lonely: ['gratitude-letter', 'kindness', 'acr'],
      Overwhelmed: ['woop'],
      Good: ['savoring', 'use-a-strength'],
      'Scattered Focus': ['finger-breathing'],
      Grateful: ['savoring']
    },

    /* Exercises (spec 7.1). Durations are final. Step text is the spec's draft wording.
       A step with "field" gets a writing box ("short" = one line, "long" = lined paper);
       steps that share a field name show the same text. {recipient} is filled in for the Gratitude Letter.
       desc, angles, prompts, done and lead are short helper lines drafted from the steps. */
    exercises: [
      {
        id: 'gratitude-letter', title: 'Gratitude Letter', minutes: 5, feelings: ['Lonely'], icon: 'mail', image: 'letter.jpg',
        desc: 'Write a short letter to someone who helped you but you never properly thanked. Be specific about what they did and how it affected you.',
        angles: [
          'A professor or TA who took your questions seriously when you felt unsure.',
          'A friend or roommate who showed up for you during a hard week.',
          'A family member or mentor who believed in you before you did.'
        ],
        steps: [
          { name: 'Choose', text: 'Choose someone who helped you but you never properly thanked.', field: 'recipient', kind: 'short', placeholder: 'Who are you writing to?' },
          { name: 'Write', text: 'Write 3 to 5 lines to {recipient} about what they did and how it affected you.', field: 'letter', kind: 'long', placeholder: 'Dear {recipient},\nI’ve been thinking about...' },
          { name: 'Read it over', text: 'Read it over.', field: 'letter', kind: 'long', placeholder: 'Dear {recipient},\nI’ve been thinking about...' },
          { name: 'Send it', text: 'Send it (or read it to them).', send: true }
        ],
        prompts: [
          'A specific moment when their support made a difference.',
          'Something you’ve been meaning to thank them for.',
          'How what they did still shows up in your life.'
        ],
        why: 'Seligman et al. (2005) found that writing and delivering a gratitude letter raised happiness for about a month.',
        cite: 'Seligman et al., 2005',
        done: 'You took time to thank someone who made a difference for you.',
        lead: 'Writing that letter',
        letter: true
      },
      {
        id: 'three-good-things', title: 'Three Good Things', minutes: 5, feelings: ['Low'], icon: 'wb_sunny', image: 'desk-tea.jpg',
        desc: 'Name three things that went well today, however small, and look at why each one happened.',
        angles: [
          'Something small counts: a good meal, a text from a friend, a class that clicked.',
          'Something you finished or made progress on.',
          'Something someone did for you, or that you did for them.'
        ],
        steps: [
          { name: 'Three things', text: 'Write down three things that went well today.', field: 'things', kind: 'long', placeholder: '1.\n2.\n3.' },
          { name: 'Why', text: 'For each, write why it happened.', field: 'why', kind: 'long', placeholder: 'It happened because...' },
          { name: 'Your part', text: 'Notice which ones you played a part in.', field: 'part', kind: 'long', placeholder: 'I had a hand in...' }
        ],
        prompts: [
          'Small things count as much as big ones.',
          'Ask what made each one possible.',
          'Look for what you did, even if it was just showing up.'
        ],
        why: 'Writing three good things each night increased happiness and reduced depressive symptoms for six months (Seligman et al., 2005).',
        cite: 'Seligman et al., 2005',
        done: 'You named three things that went well and why they happened.',
        lead: 'Naming three good things'
      },
      {
        id: 'savoring', title: 'Savoring', minutes: 5, feelings: ['Low', 'Good', 'Grateful'], icon: 'filter_vintage', image: 'study-nook.jpg',
        desc: 'Pick one good moment from today or this week and replay it slowly, so it lasts a little longer.',
        angles: [
          'A moment of quiet: sunlight, a walk, your first coffee.',
          'A moment with someone: a laugh, a good conversation.',
          'A moment of pride: something you handled well.'
        ],
        steps: [
          { name: 'Pick', text: 'Pick a good moment from today or this week.', field: 'moment', kind: 'short', placeholder: 'The moment I’m picking...' },
          { name: 'Replay', text: 'Replay it slowly: what you saw, heard, felt.' },
          { name: 'Remember', text: 'Write one sentence to remember it by.', field: 'sentence', kind: 'long', placeholder: 'I want to remember...' }
        ],
        prompts: [
          'Close your eyes for a few seconds if it helps.',
          'Go through your senses one at a time.',
          'Keep the sentence simple enough to say out loud.'
        ],
        why: 'Deliberately savoring positive experiences is linked to greater happiness (Bryant & Veroff, 2007).',
        cite: 'Bryant & Veroff, 2007',
        done: 'You slowed down and stayed with a good moment.',
        lead: 'Savoring that moment'
      },
      {
        id: 'kindness', title: 'Random Act of Kindness', minutes: 5, feelings: ['Lonely'], icon: 'volunteer_activism', image: 'desk-letter.jpg',
        desc: 'Do one small kind thing for someone today, then notice how it felt.',
        angles: [
          'A text to someone you haven’t talked to in a while.',
          'A coffee or snack for a friend who is studying.',
          'A real compliment to a classmate.'
        ],
        steps: [
          { name: 'Who', text: 'Think of someone who could use a small lift today.', field: 'who', kind: 'short', placeholder: 'Someone who could use a lift...' },
          { name: 'What', text: 'Pick one small kind act (a text, a coffee, a compliment).', field: 'act', kind: 'short', placeholder: 'I will...' },
          { name: 'Do it', text: 'Do it, then note how it felt.', field: 'felt', kind: 'long', placeholder: 'Afterward I felt...' }
        ],
        prompts: [
          'Small and doable right now beats big and later.',
          'It doesn’t need to be noticed to count.',
          'Pay attention to how you feel afterward.'
        ],
        why: 'Performing acts of kindness raised well-being (Lyubomirsky et al., 2005).',
        cite: 'Lyubomirsky et al., 2005',
        done: 'You did something kind for someone else.',
        lead: 'That act of kindness'
      },
      {
        id: 'automatic-thoughts', title: 'Catch Your Automatic Thoughts', minutes: 5, feelings: ['Anxious'], icon: 'psychology', image: 'study-nook.jpg',
        desc: 'Write down the thought that’s bothering you, spot the thinking trap in it, and write a more balanced version.',
        angles: [
          'A worry about an exam, a grade or a deadline.',
          'A thought about what someone thinks of you.',
          'A “what if” that keeps looping.'
        ],
        steps: [
          { name: 'Thought', text: 'Write the thought that’s bothering you.', field: 'thought', kind: 'long', placeholder: 'The thought is...' },
          { name: 'Trap', text: 'Spot the thinking trap (all-or-nothing, catastrophizing, mind reading, overgeneralization, labeling, mental filter).', field: 'trap', kind: 'short', placeholder: 'The trap is...' },
          { name: 'Question', text: 'Ask the trap’s question.', field: 'question', kind: 'long', placeholder: 'When I ask the question, I notice...' },
          { name: 'Balance', text: 'Write a more balanced version.', field: 'balanced', kind: 'long', placeholder: 'A more balanced way to see it...' }
        ],
        prompts: [
          'All-or-nothing: is there a middle ground? Catastrophizing: what is most likely to happen?',
          'Mind reading: what do I actually know? Overgeneralization: is it always, or just this time?',
          'Labeling: would I call a friend that? Mental filter: what am I leaving out?'
        ],
        why: 'Catching and testing automatic thoughts is the core of cognitive therapy (Beck, 2005), from our CBT lectures.',
        cite: 'Beck, 2005',
        done: 'You caught a thought, tested it and wrote a more balanced version.',
        lead: 'Testing that thought'
      },
      {
        id: 'finger-breathing', title: 'Finger Breathing', minutes: 1, feelings: ['Anxious', 'Scattered Focus'], icon: 'air', image: 'desk-tea.jpg',
        desc: 'A 60-second breathing exercise from class. Trace your fingers as you breathe, one slow breath per finger.',
        angles: [
          'Before an exam or a presentation.',
          'When your thoughts keep jumping around.',
          'Between classes, when you need a reset.'
        ],
        steps: [
          { name: 'Open hand', text: 'Hold one hand open.' },
          { name: 'Trace', text: 'Trace up each finger as you breathe in, down as you breathe out.' },
          { name: 'Both hands', text: 'Do both hands.' }
        ],
        prompts: [
          'Breathe in through your nose as you trace up.',
          'Let the breath out slowly as you trace down.',
          'If your mind wanders, come back to the finger you are on.'
        ],
        why: 'Slow breathing is linked to lower anxiety and greater calm (Zaccaro et al., 2018). We learned it in class.',
        cite: 'Zaccaro et al., 2018',
        done: 'You took a minute to slow your breathing.',
        lead: 'That minute of breathing'
      },
      {
        id: 'walk', title: '10 Minute Walk', minutes: 10, feelings: ['Tired'], icon: 'directions_walk', image: 'study-nook.jpg',
        desc: 'Step away from your desk and walk for ten minutes, outside if you can, with your phone in your pocket.',
        angles: [
          'A loop around the block or around campus.',
          'The long way to your next class.',
          'Hallways and stairs work too if the weather is bad.'
        ],
        steps: [
          { name: 'Phone away', text: 'Leave your phone in your pocket.' },
          { name: 'Walk', text: 'Walk for 10 minutes, outside if you can.' },
          { name: 'Notice', text: 'Notice three things around you.', field: 'noticed', kind: 'long', placeholder: 'Three things I noticed...' }
        ],
        prompts: [
          'Any pace is fine.',
          'Look up and around instead of down.',
          'When you get back, write down the three things.'
        ],
        why: 'Even short bouts of physical activity improve mood, from our Exercise and Vitality lecture.',
        cite: '',
        done: 'You got up, moved and noticed what was around you.',
        lead: 'That walk'
      },
      {
        id: 'woop', title: 'WOOP Plan', minutes: 5, feelings: ['Overwhelmed'], icon: 'flag', image: 'desk-letter.jpg',
        desc: 'Turn one thing you want to get done into a plan: Wish, Outcome, Obstacle, Plan.',
        angles: [
          'One assignment or task, not your whole week.',
          'Something you can move forward today.',
          'The thing you keep putting off.'
        ],
        steps: [
          { name: 'Wish', text: 'Wish: name one thing you want to get done.', field: 'wish', kind: 'short', placeholder: 'I want to...' },
          { name: 'Outcome', text: 'Outcome: picture the best result.', field: 'outcome', kind: 'long', placeholder: 'If it goes well...' },
          { name: 'Obstacle', text: 'Obstacle: name what’s in the way.', field: 'obstacle', kind: 'short', placeholder: 'What gets in the way is...' },
          { name: 'Plan', text: 'Plan: write “If [obstacle], then I will [action]”.', field: 'plan', kind: 'long', placeholder: 'If ..., then I will ...' }
        ],
        prompts: [
          'Keep the wish small enough to finish.',
          'Pick the obstacle inside you, not outside you.',
          'Make the “then” a single concrete action.'
        ],
        why: 'Mental contrasting with if-then plans improves goal attainment, with a stronger effect for college students (Wang et al., 2021).',
        cite: 'Wang et al., 2021',
        done: 'You turned one goal into an if-then plan.',
        lead: 'Making that plan'
      },
      {
        id: 'acr', title: 'Active Constructive Responding', minutes: 5, feelings: ['Lonely'], icon: 'forum', image: 'desk-tea.jpg',
        desc: 'Reply to a friend’s good news with real enthusiasm and a question that lets them tell you more.',
        angles: [
          'A friend who got an offer, a grade or an acceptance.',
          'Someone who shared a small win in a group chat.',
          'Good news you only reacted to with an emoji.'
        ],
        steps: [
          { name: 'Friend', text: 'Think of a friend who shared good news recently.', field: 'friend', kind: 'short', placeholder: 'The friend and their news...' },
          { name: 'Reply', text: 'Write an enthusiastic reply that asks them about it.', field: 'reply', kind: 'long', placeholder: 'That’s amazing! How did...' },
          { name: 'Send', text: 'Send it.' }
        ],
        prompts: [
          'Say what you are happy about, specifically.',
          'Ask a question that lets them relive it.',
          'Keep the focus on them.'
        ],
        why: 'Responding to others’ good news with active interest strengthens relationships (Gable et al., 2004), from our Tools for Communication lecture.',
        cite: 'Gable et al., 2004',
        done: 'You celebrated a friend’s good news with them.',
        lead: 'Sharing in their good news'
      },
      {
        id: 'use-a-strength', title: 'Use a Strength in a New Way', minutes: 5, feelings: ['Good'], icon: 'auto_awesome', image: 'desk-letter.jpg',
        desc: 'Pick one of your top 5 strengths and plan one new way to use it today.',
        angles: [
          'In a class or study session.',
          'With a friend, roommate or family member.',
          'On something you have been avoiding.'
        ],
        steps: [
          { name: 'Strength', text: 'Pick one of your top 5 strengths.', field: 'strength', kind: 'short', placeholder: 'The strength I’m picking...' },
          { name: 'New way', text: 'Plan one new way to use it today.', field: 'way', kind: 'long', placeholder: 'A new way to use it...' },
          { name: 'When and where', text: 'Write when and where you’ll do it.', field: 'when', kind: 'long', placeholder: 'I’ll do it at...' }
        ],
        prompts: [
          'New can be small: a new place, person or task.',
          'Pick something you can do before tonight.',
          'A time and a place make it much more likely to happen.'
        ],
        why: 'Using a signature strength in a new way each day raised happiness for up to six months (Seligman et al., 2005).',
        cite: 'Seligman et al., 2005',
        done: 'You planned a new way to use one of your strengths.',
        lead: 'Planning a new way to use your strength'
      }
    ],

    /* Strengths (spec 7.2): one-line description and general twist.
       The twist completes "Because X is one of your top strengths, ...". */
    strengths: [
      { name: 'Creativity', virtue: 'Wisdom', icon: 'palette', desc: 'You find original ways to do things', twist: 'make it creative: try a poem, sketch or metaphor' },
      { name: 'Curiosity', virtue: 'Wisdom', icon: 'explore', desc: 'You explore new ideas and ask questions', twist: 'ask “why?” at each step and notice one new detail' },
      { name: 'Judgment', virtue: 'Wisdom', icon: 'balance', desc: 'You think things through carefully', twist: 'weigh it: note one pro and one con as you go' },
      { name: 'Love of Learning', virtue: 'Wisdom', icon: 'menu_book', desc: 'You love mastering new things', twist: 'learn one new fact or idea while you do it' },
      { name: 'Perspective', virtue: 'Wisdom', icon: 'visibility', desc: 'You give wise advice', twist: 'ask what you’d tell a friend in your spot' },
      { name: 'Bravery', virtue: 'Courage', icon: 'shield', desc: 'You don’t shrink from challenges', twist: 'pick the version that feels a little uncomfortable' },
      { name: 'Perseverance', virtue: 'Courage', icon: 'trending_up', desc: 'You finish what you start', twist: 'finish every step, then do one more' },
      { name: 'Honesty', virtue: 'Courage', icon: 'verified', desc: 'You speak the truth', twist: 'write what’s true, not what sounds nice' },
      { name: 'Zest', virtue: 'Courage', icon: 'bolt', desc: 'You approach life with energy', twist: 'do it moving, standing up or with music' },
      { name: 'Love', virtue: 'Humanity', icon: 'favorite', desc: 'You value close relationships', twist: 'do it with or for someone close to you' },
      { name: 'Kindness', virtue: 'Humanity', icon: 'volunteer_activism', desc: 'You do good for others', twist: 'point it outward: dedicate it to someone else' },
      { name: 'Social Intelligence', virtue: 'Humanity', icon: 'psychology', desc: 'You read people’s feelings well', twist: 'notice how the other person might feel' },
      { name: 'Teamwork', virtue: 'Justice', icon: 'groups', desc: 'You work well with others', twist: 'do it with a friend or roommate' },
      { name: 'Fairness', virtue: 'Justice', icon: 'gavel', desc: 'You treat people equally', twist: 'include someone who often gets overlooked' },
      { name: 'Leadership', virtue: 'Justice', icon: 'flag', desc: 'You organize and inspire others', twist: 'invite someone else to do it with you' },
      { name: 'Forgiveness', virtue: 'Temperance', icon: 'handshake', desc: 'You let go of wrongs', twist: 'let go of one small grudge as part of it' },
      { name: 'Humility', virtue: 'Temperance', icon: 'spa', desc: 'You let your work speak for itself', twist: 'credit someone else for their part' },
      { name: 'Prudence', virtue: 'Temperance', icon: 'lightbulb_outline', desc: 'You plan carefully', twist: 'plan exactly when and where you’ll do it' },
      { name: 'Self-Regulation', virtue: 'Temperance', icon: 'self_improvement', desc: 'You stay disciplined', twist: 'set a timer and do it with your phone away' },
      { name: 'Appreciation of Beauty', virtue: 'Transcendence', icon: 'filter_vintage', desc: 'You notice beauty and excellence', twist: 'notice one beautiful detail around you' },
      { name: 'Gratitude', virtue: 'Transcendence', icon: 'wb_sunny', desc: 'You notice and thank the good', twist: 'add one extra thank-you at the end' },
      { name: 'Hope', virtue: 'Transcendence', icon: 'auto_awesome', desc: 'You expect good things ahead', twist: 'end by naming one thing you’re looking forward to' },
      { name: 'Humor', virtue: 'Transcendence', icon: 'mood', desc: 'You bring laughter and lightness', twist: 'find one light or funny moment in it' },
      { name: 'Spirituality', virtue: 'Transcendence', icon: 'all_inclusive', desc: 'You seek meaning and purpose', twist: 'connect it to something bigger than yourself' }
    ],

    /* Exercise-specific twists (spec 6.2): used instead of the general twist when the pair exists.
       "hint" is an optional short line added to the main writing step. Add more pairs here. */
    twists: {
      'gratitude-letter': { Creativity: { text: 'write it as a short poem or a sketch', hint: 'Try it as a short poem.' } },
      'three-good-things': { Curiosity: { text: 'for each good thing, dig into why it happened' } },
      'walk': { Zest: { text: 'make it a fast walk with your favorite playlist' } },
      'kindness': { Kindness: { text: 'do it for someone you don’t usually help' } }
    },

    // Spec 9: if anything typed contains one of these, the exercise stops and Support is shown.
    crisisWords: [
      'kill myself', 'killing myself', 'suicide', 'suicidal', 'self-harm', 'self harm', 'selfharm',
      'hurt myself', 'harm myself', 'end my life', 'take my own life', 'want to die', 'wanna die',
      'don\'t want to live', 'dont want to live', 'do not want to live', 'don\'t want to be alive',
      'dont want to be alive', 'better off dead', 'no reason to live'
    ],

    moodLabels: {
      1: 'Struggling Deeply', 2: 'Quite Heavy', 3: 'Fragile & Drained', 4: 'Mildly Strained', 5: 'Neutral & Steady',
      6: 'Cautiously Good', 7: 'Gently Content', 8: 'Clear & Energized', 9: 'Deeply Grounded', 10: 'Radiantly Thriving'
    },
    afterLabels: {
      1: 'Deeply Drained', 2: 'Heavy & Tired', 3: 'A Bit Low', 4: 'Quietly Unsettled', 5: 'Steady & Neutral',
      6: 'Gently Settled', 7: 'Grounded & Warm', 8: 'Clear & Uplifted', 9: 'Bright & Inspired', 10: 'Radiant & Open'
    },

    // Demo profile and seed sessions (spec 8, 10). Dates are Dec 2-7, 2026.
    demo: {
      strengths: ['Curiosity', 'Kindness', 'Hope', 'Creativity', 'Zest'],
      checkin: { mood: 4, feeling: 'Lonely' },
      recipient: 'Mom',
      sessions: [
        { day: 2, before: 4, feeling: 'Lonely', exercise: 'gratitude-letter', strength: 'Creativity', after: 7, afterFeeling: 'Grateful', recipient: 'Grandpa', text: 'For every Sunday phone call,\nfor asking about my classes like they were the news,\nthank you for making me feel like I matter.' },
        { day: 3, before: 5, feeling: 'Tired', exercise: 'walk', strength: 'Zest', after: 7, afterFeeling: 'Good', text: 'Red leaves by the library, a dog in a sweater, the smell of coffee.' },
        { day: 4, before: 4, feeling: 'Low', exercise: 'three-good-things', strength: 'Curiosity', after: 6, afterFeeling: 'Good', text: '1. Finished my problem set early.\n2. Lunch with Sam.\n3. The sunset on the walk home.' },
        { day: 5, before: 4, feeling: 'Lonely', exercise: 'gratitude-letter', strength: 'Creativity', after: 7, afterFeeling: 'Grateful', recipient: 'Ms. Rivera', text: 'You stayed after class when I was lost,\nand you never made me feel small for asking.\nI still hear you say: try it one more way.' },
        { day: 6, before: 6, feeling: 'Good', exercise: 'savoring', strength: 'Hope', after: 8, afterFeeling: 'Grateful', text: 'I want to remember how quiet the park was this morning.' },
        { day: 7, before: 3, feeling: 'Anxious', exercise: 'finger-breathing', strength: 'Kindness', after: 7, afterFeeling: 'Good', text: '' }
      ]
    }
  };

  root.WETHRIVE_DATA = DATA;
  if (typeof module !== 'undefined' && module.exports) module.exports = DATA;
})(typeof window !== 'undefined' ? window : globalThis);
