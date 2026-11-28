const icons = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  book: '<path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H12v17H5.5A2.5 2.5 0 0 0 3 22.5z"/><path d="M21 5.5A2.5 2.5 0 0 0 18.5 3H12v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/>',
  sparkle: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7zM19 16l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>',
  heart: '<path d="M20.8 8.7c0 5.4-8.8 11-8.8 11s-8.8-5.6-8.8-11a4.6 4.6 0 0 1 8.8-1.8 4.6 4.6 0 0 1 8.8 1.8Z"/>',
  arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  play: '<path d="m7 4 13 8-13 8z"/>',
  pause: '<path d="M7 5h3v14H7zm7 0h3v14h-3z"/>',
  back: '<path d="M19 12H5m7 7-7-7 7-7"/>',
  volume: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  close: '<path d="m18 6-12 12M6 6l12 12"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 4.6 1.3c-.8 1-2.2 1.2-2.2 3m0 3.5v.1"/>',
  message: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
  access: '<circle cx="12" cy="4" r="1.7"/><path d="M4 7.5 12 9l8-1.5M12 9v5m0 0-4 6m4-6 4 6m-8-9 1 4m7-4-1 4"/>',
  audio: '<path d="M2 10v4m4-7v10m4-13v16m4-12v8m4-11v14m4-10v6"/>',
  repeat: '<path d="M3 12a9 9 0 1 0 2.7-6.4L3 8"/><path d="M3 3v5h5m4-1v5l3 2"/>',
  bulb: '<path d="M9 18h6m-5 3h4m-2-19a7 7 0 0 0-4 12.7c.8.5 1 1.3 1 2.3h6c0-1 .2-1.8 1-2.3A7 7 0 0 0 12 2Z"/>',
};
const I = (name, size = 18, fill = 'none') => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const activities = [
  { title: 'Find the same picture', subject: 'Language & communication', level: 'A little practice', icon: '◒', tint: 'mint', time: '5 min', type: 'match' },
  { title: 'Count the apples', subject: 'Numbers & maths', level: 'Just right', icon: '3', tint: 'peach', time: '4 min', type: 'count' },
  { title: 'Choose how you feel', subject: 'Social & emotional', level: 'A gentle start', icon: '☺', tint: 'lilac', time: '3 min', type: 'feel' },
  { title: 'Count the dots', subject: 'Numbers & maths', level: 'Numbers 1–3', time: '3 min', type: 'number', rounds: [
    { question: 'How many dots can you see?', instruction: 'Count slowly. You can point to each dot as you go.', visual: { kind: 'dots', count: 1 }, choices: ['1', '2', '3'], answer: 0 },
    { question: 'How many dots can you see?', instruction: 'Take your time. Count each dot once.', visual: { kind: 'dots', count: 2 }, choices: ['1', '2', '3'], answer: 1 },
    { question: 'How many dots can you see?', instruction: 'Look carefully, then choose the number.', visual: { kind: 'dots', count: 3 }, choices: ['1', '2', '3'], answer: 2 },
  ] },
  { title: 'Add a little', subject: 'Numbers & maths', level: 'Add within 5', time: '4 min', type: 'addition', rounds: [
    { question: 'One apple and one more makes…?', instruction: 'Count the apples in both groups. Then choose how many altogether.', visual: { kind: 'groups', left: 1, right: 1 }, choices: ['1', '2', '3'], answer: 1 },
    { question: 'Two apples and one more makes…?', instruction: 'You can count each apple slowly. How many are there altogether?', visual: { kind: 'groups', left: 2, right: 1 }, choices: ['2', '3', '4'], answer: 1 },
    { question: 'Two apples and two more makes…?', instruction: 'Count the first group, then the next group. Choose the total.', visual: { kind: 'groups', left: 2, right: 2 }, choices: ['3', '4', '5'], answer: 1 },
  ] },
  { title: 'Hear it, find it', subject: 'Everyday English', level: 'Words & pictures', time: '4 min', type: 'word', rounds: [
    { question: 'Find the sun.', instruction: 'Listen for “sun”. Then choose the matching picture.', visual: { kind: 'scene', scene: 'sun' }, choices: ['Sun', 'Tree', 'Flower'], answer: 0, speech: 'Sun' },
    { question: 'Find the tree.', instruction: 'Listen for “tree”. Then choose the matching picture.', visual: { kind: 'scene', scene: 'tree' }, choices: ['Flower', 'Tree', 'Sun'], answer: 1, speech: 'Tree' },
    { question: 'Find the flower.', instruction: 'Listen for “flower”. Then choose the matching picture.', visual: { kind: 'scene', scene: 'flower' }, choices: ['Tree', 'Sun', 'Flower'], answer: 2, speech: 'Flower' },
  ] },
  { title: 'Say a little English', subject: 'English speaking', level: 'Practise your way', time: '4 min', type: 'speaking', rounds: [
    { question: 'Practise saying “Hello”.', instruction: 'You can say it, point to it, sign it, or use your communication device. There is no rush.', visual: { kind: 'phrase', text: 'Hello!' }, choices: ['I practised in my own way'], speech: 'Hello' },
    { question: 'Practise saying “Please”.', instruction: 'Try the word aloud, quietly, or with your usual way to communicate.', visual: { kind: 'phrase', text: 'Please' }, choices: ['I practised in my own way'], speech: 'Please' },
    { question: 'Practise saying “Thank you”.', instruction: 'You can speak, sign, point, or use your communication device.', visual: { kind: 'phrase', text: 'Thank you!' }, choices: ['I practised in my own way'], speech: 'Thank you' },
  ] },
];
function sceneArt(kind, className = '') {
  const scenes = {
    sun: '<circle cx="62" cy="55" r="22" fill="#E8B461"/><g stroke="#C58A3D" stroke-width="3" stroke-linecap="round"><path d="M62 19v9M62 82v9M26 55h9M89 55h9M36 29l7 7M81 74l7 7M88 29l-7 7M43 74l-7 7"/></g><path d="M0 94c22-14 38-14 57-2 19-13 40-10 63 4v24H0Z" fill="#9DB69A"/><path d="M0 103c21-12 38-10 57 0 20-10 41-10 63 2" fill="none" stroke="#718C71" stroke-width="2"/>',
    tree: '<path d="M61 102V64" stroke="#765738" stroke-width="7" stroke-linecap="round"/><path d="M61 83 43 66M61 74l19-19" stroke="#765738" stroke-width="5" stroke-linecap="round"/><circle cx="42" cy="54" r="20" fill="#759477"/><circle cx="75" cy="43" r="22" fill="#91AA88"/><circle cx="63" cy="30" r="17" fill="#A8BA91"/><path d="M31 104h61" stroke="#6F8B69" stroke-width="3" stroke-linecap="round"/>',
    flower: '<path d="M62 100V57" stroke="#668164" stroke-width="4" stroke-linecap="round"/><path d="M60 84c-14-14-25-8-26-1 8 11 17 11 26 1ZM64 74c12-14 23-9 24-2-7 11-15 12-24 2Z" fill="#92AA87"/><g fill="#D897A2"><ellipse cx="62" cy="35" rx="11" ry="21"/><ellipse cx="62" cy="35" rx="11" ry="21" transform="rotate(60 62 35)"/><ellipse cx="62" cy="35" rx="11" ry="21" transform="rotate(120 62 35)"/></g><circle cx="62" cy="35" r="9" fill="#E8B461"/><path d="M38 105h48" stroke="#8EAA84" stroke-width="3" stroke-linecap="round"/>',
    match: '<rect x="12" y="21" width="44" height="67" rx="16" fill="#FFF9EA" stroke="#E4D9C4" stroke-width="2"/><rect x="64" y="31" width="44" height="67" rx="16" fill="#F7E7CB" stroke="#E2D3B8" stroke-width="2"/><circle cx="34" cy="48" r="9" fill="#E8B461"/><path d="M22 75c7-12 17-12 24 0" fill="none" stroke="#86A082" stroke-width="5" stroke-linecap="round"/><circle cx="86" cy="57" r="9" fill="#E8B461"/><path d="M74 84c7-12 17-12 24 0" fill="none" stroke="#86A082" stroke-width="5" stroke-linecap="round"/><path d="M56 53h8" stroke="#789078" stroke-width="2" stroke-dasharray="2 4"/>',
    count: '<ellipse cx="62" cy="100" rx="42" ry="10" fill="#D6A25E" opacity=".24"/><path d="M20 78h84l-8 24H28Z" fill="#C98F52"/><path d="M25 82h74" stroke="#E8BD7D" stroke-width="4" stroke-linecap="round"/><path d="M42 72c-13-4-17-21-5-29 7-5 17 0 20 6 6-11 22-8 25 3 4 13-8 23-20 20-7 6-15 5-20 0Z" fill="#C97663"/><path d="M55 50c0-7 5-11 11-11" stroke="#765738" stroke-width="4" stroke-linecap="round"/><path d="M64 41c7-7 15-5 17 0-5 6-11 6-17 0Z" fill="#799271"/><circle cx="41" cy="58" r="3" fill="#F0B19D"/><path d="M85 74c-9-3-12-14-4-20 5-4 12 0 14 4 4-7 15-5 17 2 3 9-5 16-13 14-5 4-10 3-14 0Z" fill="#E3A36F"/><path d="M93 57c0-5 3-8 7-8" stroke="#765738" stroke-width="3" stroke-linecap="round"/><path d="M101 49c5-5 10-3 11 0-3 4-7 4-11 0Z" fill="#799271"/>',
    feel: '<circle cx="47" cy="61" r="30" fill="#F0C77F"/><circle cx="83" cy="58" r="25" fill="#BCCDB5"/><circle cx="38" cy="55" r="2.5" fill="#4F594D"/><circle cx="55" cy="55" r="2.5" fill="#4F594D"/><path d="M38 69c5 7 13 7 18 0" fill="none" stroke="#4F594D" stroke-width="3" stroke-linecap="round"/><circle cx="76" cy="54" r="2.2" fill="#4F594D"/><circle cx="90" cy="54" r="2.2" fill="#4F594D"/><path d="M76 69c4-5 10-5 14 0" fill="none" stroke="#4F594D" stroke-width="2.7" stroke-linecap="round"/><path d="M18 28c12-13 30-17 44-11" fill="none" stroke="#D79D59" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 7"/><path d="M89 26c8 1 14 5 18 11" fill="none" stroke="#889A82" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 7"/>',
    number: '<circle cx="62" cy="62" r="38" fill="#FFF7E9" stroke="#D4A363" stroke-width="3"/><circle cx="44" cy="58" r="4" fill="#D79E54"/><circle cx="62" cy="58" r="4" fill="#D79E54"/><circle cx="80" cy="58" r="4" fill="#D79E54"/><path d="M35 94h54" stroke="#8FA58A" stroke-width="4" stroke-linecap="round"/>',
    addition: '<path d="M22 77c-10-7-4-22 8-22 8 0 12 7 12 12 9-7 21-1 19 9-1 8-10 12-17 8-7 5-17 2-22-7Z" fill="#C97663"/><path d="M36 56c0-6 4-9 9-10" stroke="#765738" stroke-width="3" stroke-linecap="round"/><path d="M43 46c6-5 12-3 13 1-4 5-8 5-13-1Z" fill="#799271"/><path d="M78 77c-10-7-4-22 8-22 8 0 12 7 12 12 9-7 21-1 19 9-1 8-10 12-17 8-7 5-17 2-22-7Z" fill="#D8956B"/><path d="M92 56c0-6 4-9 9-10" stroke="#765738" stroke-width="3" stroke-linecap="round"/><path d="M99 46c6-5 12-3 13 1-4 5-8 5-13-1Z" fill="#799271"/><path d="M58 39h8m-4-4v8" stroke="#8B7B65" stroke-width="3" stroke-linecap="round"/><path d="M24 102h80" stroke="#C9965D" stroke-width="5" stroke-linecap="round"/>',
    word: '<path d="M24 32h76a12 12 0 0 1 12 12v30a12 12 0 0 1-12 12H59L40 101V86H24a12 12 0 0 1-12-12V44a12 12 0 0 1 12-12Z" fill="#FFF9EA" stroke="#D9CEB9" stroke-width="2"/><path d="M39 62h7m10 0h7m10 0h7" stroke="#729071" stroke-width="5" stroke-linecap="round"/><circle cx="99" cy="25" r="9" fill="#E8B461"/><path d="M99 19v12m-6-6h12" stroke="#FFF9EA" stroke-width="2" stroke-linecap="round"/>',
    speaking: '<path d="M18 28h87a10 10 0 0 1 10 10v40a10 10 0 0 1-10 10H56L37 103V88H18A10 10 0 0 1 8 78V38a10 10 0 0 1 10-10Z" fill="#FFF9EA" stroke="#D9CEB9" stroke-width="2"/><path d="M33 53v13m8-19v25m8-17v9m8-14v19m8-12v6" stroke="#729071" stroke-width="3" stroke-linecap="round"/><circle cx="96" cy="25" r="9" fill="#E8B461"/><path d="M96 19v12m-6-6h12" stroke="#FFF9EA" stroke-width="2" stroke-linecap="round"/>'
  };
  return `<svg class="${className}" viewBox="0 0 124 124" fill="none" aria-hidden="true">${scenes[kind] || scenes.match}</svg>`;
}
function activityArt(type) {
  const colors = { match: 'mint', count: 'peach', feel: 'lilac', number: 'mint', addition: 'peach', word: 'lilac', speaking: 'peach' };
  return `<div class="activity-illustration ${colors[type] || 'mint'}"><span class="artwork-glow"></span>${sceneArt(type)}</div>`;
}
function roundVisual(round) {
  if (!round?.visual) return '';
  if (round.visual.kind === 'dots') {
    const count = round.visual.count;
    return `<div class="math-visual dot-visual" role="img" aria-label="${count} dots">${Array.from({ length: count }, () => '<span></span>').join('')}</div>`;
  }
  if (round.visual.kind === 'groups') {
    const apples = (count) => Array.from({ length: count }, () => '<span class="apple-fruit"><i></i></span>').join('');
    return `<div class="math-visual groups-visual" role="img" aria-label="${round.visual.left} apples plus ${round.visual.right} apples"><div class="apple-group">${apples(round.visual.left)}</div><span class="plus-sign" aria-hidden="true">+</span><div class="apple-group">${apples(round.visual.right)}</div></div>`;
  }
  if (round.visual.kind === 'scene') return `<div class="english-visual" role="img" aria-label="${round.visual.scene}">${sceneArt(round.visual.scene, 'choice-art')}</div>`;
  if (round.visual.kind === 'phrase') return `<div class="speech-phrase" aria-label="Practise the phrase: ${round.visual.text}"><span class="speech-mark">“</span><strong>${round.visual.text}</strong><span class="speech-mark closing">”</span></div>`;
  return '';
}
const root = document.querySelector('#root');
let view = 'Home';
let currentActivity = null;
let step = 1;
let choice = null;
let paused = false;
let completed = Number(localStorage.getItem('learnsaathi-completed') || 0);
let reduced = localStorage.getItem('learnsaathi-motion') === 'reduce';
let learningFeeling = '';
let returnFocus = null;
let helpResult = null;
document.documentElement.classList.toggle('reduce-motion', reduced);

function activityCard(item) {
  return `<article class="activity-card"><div class="activity-art-shell">${activityArt(item.type)}<span class="illustration-spark">✳</span></div><div class="activity-card-body"><div class="activity-meta"><span>${item.subject}</span><span>·</span><span>${item.time}</span></div><h3>${item.title}</h3><div class="card-bottom"><span class="level-chip">${item.level}</span><button aria-label="Start ${item.title}" class="round-arrow" data-start="${item.type}">${I('arrow', 17)}</button></div></div></article>`;
}

function homeScreen() {
  const today = new Intl.DateTimeFormat('en-IN', { weekday: 'long', day: '2-digit', month: 'long' }).format(new Date()).toUpperCase();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const nextActivity = activities.find((activity) => activity.type === 'match');
  const feeling = learningFeeling;
  return `<div class="page-wrap learner-dashboard">
    <header class="dashboard-intro"><div><div class="eyebrow">${today} <span class="eyebrow-dot">·</span> YOUR LEARNING SPACE</div><h1>${greeting}, Aarav<span class="heading-period">.</span></h1><p class="welcome-copy">Choose what feels right for you today.</p></div><button class="dashboard-help" data-action="help">${I('heart', 17)} I need help</button></header>
    <section class="learner-stats" aria-label="Your learning at a glance"><article class="learner-stat stat-courses"><span class="stat-icon">${I('book', 18)}</span><span class="stat-label">Activities to explore</span><strong>${activities.length}</strong><small>Choose any one</small></article><article class="learner-stat stat-done"><span class="stat-icon">${I('check', 18)}</span><span class="stat-label">Activities finished</span><strong>${completed}</strong><small>Every try counts</small></article><article class="learner-stat stat-next"><span class="stat-icon">${I('sparkle', 18)}</span><span class="stat-label">Your next step</span><strong>One</strong><small>About 5 minutes</small></article><article class="learner-stat stat-tools"><span class="stat-icon">${I('audio', 18)}</span><span class="stat-label">Your tools</span><strong>Listen · look</strong><small>Pause whenever you like</small></article></section>
    <section class="learner-dashboard-grid"><div class="learner-dashboard-main"><article class="dashboard-card learning-path-card"><div class="dashboard-card-heading"><div><span class="eyebrow">YOUR LEARNING PATH</span><h2>Language & communication</h2></div><span class="soft-badge">Just for you</span></div><p>Look at a picture, listen to its name, and choose the one that matches.</p><div class="path-progress-label"><span>Your own progress</span><strong>${Math.min(100, completed * 25)}%</strong></div><div class="path-progress"><span style="width:${Math.min(100, completed * 25)}%"></span></div><div class="path-foot"><span>${completed} activities tried</span><button class="dashboard-text-button" data-view="My learning">See activities ${I('arrow', 14)}</button></div></article>
      <article class="dashboard-card today-activities"><div class="dashboard-card-heading"><div><span class="eyebrow">READY WHEN YOU ARE</span><h2>Today’s little choices</h2></div><button class="dashboard-text-button" data-view="My learning">See all ${I('arrow', 14)}</button></div><div class="today-choice-list"><button class="today-choice" data-start="match"><span class="choice-symbol mint">${activityArt('match')}</span><span><strong>Find the same picture</strong><small>Look, listen and match · 5 min</small></span>${I('arrow', 16)}</button><button class="today-choice" data-start="feel"><span class="choice-symbol lavender">☺</span><span><strong>Choose how you feel</strong><small>No right or wrong answer · 3 min</small></span>${I('arrow', 16)}</button></div></article>
      <article class="dashboard-card learner-message"><span class="message-icon">${I('heart', 17)}</span><div><span class="eyebrow">A NOTE FOR YOU</span><h2>You can take your time.</h2><p>Listen again, ask for help, or take a break. You can come back whenever you’re ready.</p></div></article></div>
      <aside class="learner-dashboard-side"><article class="dashboard-card next-step-card"><span class="eyebrow">A GOOD PLACE TO BEGIN</span><div class="next-step-art" aria-hidden="true"><span>🌱</span><i></i><i></i></div><h2>${nextActivity.title}</h2><p>One small step, at your pace.</p><button class="dashboard-primary" data-start="match">Start activity ${I('arrow', 15)}</button></article>
      <article class="dashboard-card checkin-card"><div class="dashboard-card-heading"><div><span class="eyebrow">YOUR CHOICE</span><h2>How does learning feel?</h2></div>${I('heart', 17)}</div><div class="feeling-options"><button class="feeling-choice ${feeling === 'good' ? 'selected' : ''}" data-feeling="good" aria-pressed="${feeling === 'good'}"><span>🙂</span><small>Good</small></button><button class="feeling-choice ${feeling === 'unsure' ? 'selected' : ''}" data-feeling="unsure" aria-pressed="${feeling === 'unsure'}"><span>😐</span><small>Not sure</small></button><button class="feeling-choice ${feeling === 'pause' ? 'selected' : ''}" data-feeling="pause" aria-pressed="${feeling === 'pause'}"><span>🌿</span><small>Need a pause</small></button></div><p class="feeling-response" id="feeling-response" aria-live="polite">${feeling === 'pause' ? 'That’s okay. You can pause whenever you need.' : feeling === 'unsure' ? 'That’s okay. You can decide later.' : feeling === 'good' ? 'Thanks for sharing. Let’s go at your pace.' : 'You can choose, or skip this.'}</p></article>
      <article class="dashboard-card support-tools"><div class="dashboard-card-heading"><div><span class="eyebrow">ALWAYS HERE FOR YOU</span><h2>Learning tools</h2></div>${I('access', 17)}</div><button class="tool-row" data-action="help"><span>${I('message', 16)}</span><span>Ask for help</span>${I('arrow', 14)}</button><button class="tool-row" data-action="motion"><span>${I('access', 16)}</span><span>${reduced ? 'Gentle movement: on' : 'Turn on less movement'}</span><span class="toggle ${reduced ? 'on' : ''}" aria-hidden="true"></span></button></article></aside></section>
    <footer class="page-footer"><span>Learning is your own journey.</span><span>One step at a time <span class="footer-star">✳</span></span></footer></div>`;
}

function learningScreen() {
  const pictureWords = [
    { word: 'Tomato', emoji: '🍅', color: 'tomato' },
    { word: 'Broccoli', emoji: '🥦', color: 'broccoli' },
    { word: 'Carrot', emoji: '🥕', color: 'carrot' },
    { word: 'Potato', emoji: '🥔', color: 'potato' },
  ];
  return `<div class="page-wrap inner-page" data-reveal><div class="eyebrow">YOUR LEARNING SPACE</div><h1>My learning<span class="heading-period">.</span></h1><p class="welcome-copy">Choose a small activity. You can always pause and come back.</p><div class="learning-banner"><div><span class="eyebrow">A REMINDER FOR TODAY</span><h2>Curiosity is a lovely way to start.</h2><p>Try something new, or practise what you already know.</p></div><div class="banner-orb">✳</div></div><section class="picture-book" aria-labelledby="picture-book-title"><div class="picture-book-heading"><div><div class="eyebrow">LOOK, LISTEN, LEARN</div><h2 id="picture-book-title">Picture books that talk</h2><p>Tap a picture to hear the word. You can listen as many times as you like.</p></div><span class="book-audio-badge">${I('volume', 17)} Audio on</span></div><div class="picture-book-grid"><div class="picture-category"><span class="category-index">PICTURE BOOK 01</span><span class="category-emoji" aria-hidden="true">🥬</span><strong>Vegetables</strong><span class="category-prompt">Choose a picture to begin</span><span class="category-decoration">✳</span></div><div class="picture-word-grid">${pictureWords.map((item) => `<button class="picture-word ${item.color}" data-speak="${item.word}" aria-label="Hear the word ${item.word}"><span class="picture-word-emoji" aria-hidden="true">${item.emoji}</span><span>${item.word}</span><span class="word-play">${I('volume', 14)}</span></button>`).join('')}</div></div></section><div class="section-heading learning-section-heading"><div><div class="eyebrow">READY WHEN YOU ARE</div><h2>Activities chosen for you</h2></div><span class="activity-total">${activities.length} activities</span></div><div class="explore-grid learning-cards">${activities.map(activityCard).join('')}</div><div class="learning-note">${I('bulb', 17)}<span>Every activity can be repeated. You can answer by speaking, pointing, signing, or using your communication device.</span></div></div>`;
}

function progressScreen() {
  return `<div class="page-wrap inner-page" data-reveal><div class="eyebrow">YOUR JOURNEY SO FAR</div><h1>Look how far you’ve come<span class="heading-period">.</span></h1><p class="welcome-copy">Every try counts. This is your progress, in your own time.</p><div class="progress-overview"><div class="progress-stat"><span class="stat-label">Activities tried</span><strong>${completed}</strong><span class="stat-caption">Each one a brave little step</span></div><div class="progress-stat"><span class="stat-label">Skills explored</span><strong>${completed ? 2 : 0}</strong><span class="stat-caption">New things you’ve practised</span></div><div class="progress-stat quote-stat"><span class="quote-mark">“</span><strong>Trying is learning.</strong><span class="stat-caption">And you’re doing both.</span></div></div><div class="progress-note"><div class="note-mark">${I('heart', 17)}</div><div><strong>Your progress is your own.</strong><p>We don’t compare learners. Your teacher can talk with you about the things you’re discovering.</p></div></div></div>`;
}

function profileScreen() {
  return `<div class="page-wrap inner-page" data-reveal><div class="eyebrow">YOUR SETTINGS</div><h1>A space that feels right<span class="heading-period">.</span></h1><p class="welcome-copy">These choices help make learning comfortable for you.</p><div class="settings-panel"><div class="setting-row"><div class="setting-icon">${I('access', 19)}</div><div><strong>Less movement</strong><p>Keep animations gentle and simple.</p></div><button class="toggle large ${reduced ? 'on' : ''}" data-action="motion" aria-label="Toggle less movement" aria-pressed="${reduced}"><span></span></button></div><div class="setting-row"><div class="setting-icon">${I('audio', 19)}</div><div><strong>Instructions</strong><p>Audio can be replayed whenever you need.</p></div><span class="setting-status">Always available</span></div></div></div>`;
}

function teacherScreen() {
  const today = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date()).toUpperCase();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const learners = [
    { name: 'Liam', initial: 'L', type: 'coral', flag: 'Needs a visual recap', state: 'Needs support', icon: 'bulb' },
    { name: 'Ava', initial: 'A', type: 'lavender', flag: 'Growing confidence', state: 'Building confidence', icon: 'heart' },
    { name: 'Noah', initial: 'N', type: 'sage', flag: 'Ready for a stretch', state: 'Ready to extend', icon: 'arrow' },
    { name: 'Emma', initial: 'E', type: 'sky', flag: 'Steady progress', state: 'On track', icon: 'check' },
  ];
  return `<div class="page-wrap teacher-page" data-reveal>
    <div class="teacher-heading"><div><div class="eyebrow">${today} <span class="eyebrow-dot">·</span> YOUR CLASSROOM</div><h1>${greeting}, Meera<span class="heading-period">.</span></h1><p class="welcome-copy">A quick view of how your learners are doing today.</p></div><div class="teacher-controls"><label class="teacher-search"><span>Find a learner</span><input type="search" data-search-students placeholder="Search by name" aria-label="Search learners by name"></label><button class="class-select" aria-label="Selected class: Grade 3, Section A">${I('book', 16)} Grade 3 <span>·</span> Section A ${I('down', 14)}</button></div></div><p id="teacher-search-feedback" class="search-feedback" role="status" aria-live="polite"></p>
    <section class="teacher-hero" aria-label="Class summary"><div class="teacher-hero-copy"><span class="teacher-chip"><span class="live-dot"></span> YOUR CLASS, AT A GLANCE</span><h2>Every learner has<br>a way forward.</h2><p>Notice what’s working, then choose one small next step for each child.</p><button class="teacher-primary" data-view="My learning">Plan today’s learning ${I('arrow', 16)}</button></div><div class="teacher-hero-art" aria-hidden="true"><div class="teacher-sun"></div><div class="teacher-book book-one"><i></i><i></i><i></i></div><div class="teacher-book book-two"><i></i><i></i></div><span class="teacher-star star-a">✳</span><span class="teacher-star star-b">✦</span><span class="teacher-art-caption">Small wins<br>add up</span></div><div class="teacher-hero-foot"><span>${I('heart', 15)} Progress looks different for everyone.</span><span>Class 3A <b>•</b> 24 learners</span></div></section>
    <section class="teacher-overview" aria-labelledby="overview-title"><div class="section-heading"><div><div class="eyebrow">A CLEAR STARTING POINT</div><h2 id="overview-title">Class overview</h2></div><button class="text-link" data-view="My progress">See learner notes ${I('arrow', 15)}</button></div><div class="overview-grid"><div class="overview-learners">${learners.map((learner) => `<article class="learner-card"><div class="learner-avatar ${learner.type}">${learner.initial}<span class="avatar-spark">✳</span></div><h3>${learner.name}</h3><span class="learner-state ${learner.type}">${learner.flag}</span></article>`).join('')}</div><article class="class-progress-card"><div class="class-progress-top"><div><span class="eyebrow">TODAY</span><h3>Check-ins completed</h3></div><span class="mini-trend">18 of 24</span></div><div class="progress-ring"><div><strong>18</strong><span>learners checked in</span></div></div><p>Check-ins help you notice what each learner needs next.</p><div class="progress-card-foot"><span>${I('access', 15)} 24 learners</span><button data-view="My progress">View notes ${I('arrow', 13)}</button></div></article></div></section>
    <section class="teacher-workspace"><article class="attention-panel"><div class="section-heading"><div><div class="eyebrow">A LITTLE EXTRA SUPPORT</div><h2>Students to check in with</h2></div><button class="text-link" data-view="My progress">View all ${I('arrow', 14)}</button></div><div class="attention-list">${learners.slice(0,3).map((learner) => `<div class="attention-row"><div class="learner-mini ${learner.type}">${learner.initial}</div><div class="attention-person"><strong>${learner.name}</strong><span>${learner.state}</span></div><button class="attention-action ${learner.type}" data-view="My learning"><span>${I(learner.icon, 15)}</span>${learner.name === 'Liam' ? 'Try a visual breakdown' : learner.name === 'Ava' ? 'Offer guided practice' : 'Offer a stretch activity'} ${I('arrow', 14)}</button></div>`).join('')}</div></article><article class="smart-panel"><div class="section-heading"><div><div class="eyebrow">THOUGHTFUL NEXT STEPS</div><h2>Suggested next steps</h2><p class="smart-intro">Ideas to adapt for each learner.</p></div><span class="smart-bulb">${I('bulb', 19)}</span></div><div class="smart-list"><div class="smart-row smart-coral"><span class="smart-icon">${I('bulb', 17)}</span><div><strong>Revisit fractions with 3 learners</strong><small>Liam, Ava and Lucas</small></div><button aria-label="Plan fraction practice" data-view="My learning">${I('arrow', 15)}</button></div><div class="smart-row smart-sage"><span class="smart-icon">${I('book', 17)}</span><div><strong>Offer a short practice activity</strong><small>For learners who want more practice</small></div><button aria-label="Choose a practice activity" data-view="My learning">${I('arrow', 15)}</button></div><div class="smart-row smart-sky"><span class="smart-icon">${I('sparkle', 17)}</span><div><strong>Offer a new challenge</strong><small>Noah and Emma are ready to explore</small></div><button aria-label="Choose a challenge activity" data-view="My learning">${I('arrow', 15)}</button></div></div></article></section>
    <footer class="page-footer"><span>Made for every way of learning.</span><span>One thoughtful next step <span class="footer-star">✳</span></span></footer>
  </div>`;
}

function shell() {
  const tabs = ['Home', 'My learning', 'My progress', 'Teacher'];
  root.innerHTML = `<a class="skip-link" href="#main-content">Skip to main content</a><header class="topbar"><a class="brand" href="#home" aria-label="LearnSaathi home" data-view="Home"><span class="brand-mark"><span></span></span><span>learn<span class="brand-saathi">saathi</span></span></a><nav class="top-links" aria-label="Main navigation">${tabs.map((tab) => `<button class="top-link ${view === (tab === 'Teacher' ? 'Teacher dashboard' : tab) ? 'selected' : ''}" data-view="${tab === 'Teacher' ? 'Teacher dashboard' : tab}">${tab}</button>`).join('')}</nav><div class="top-actions"><button class="icon-button help-button" aria-label="Get help" data-action="help">${I('help', 19)}</button><button class="profile-button" aria-label="Open learner settings" data-view="My profile"><span class="profile-avatar">A</span><span class="profile-name">Aarav</span>${I('down', 15)}</button></div></header><div class="app-layout"><aside class="sidebar" aria-label="Learner navigation"><div class="side-label">YOUR SPACE</div><button data-view="Home" class="side-link ${view === 'Home' ? 'active' : ''}">${I('home')}<span>Home</span></button><button data-view="My learning" class="side-link ${view === 'My learning' ? 'active' : ''}">${I('book')}<span>My learning</span><span class="side-count">${activities.length}</span></button><button data-view="My progress" class="side-link ${view === 'My progress' ? 'active' : ''}">${I('sparkle')}<span>My progress</span></button><button data-view="Teacher dashboard" class="side-link ${view === 'Teacher dashboard' ? 'active' : ''}">${I('access')}<span>Teacher dashboard</span></button><div class="side-divider"></div><div class="side-label">WHEN YOU NEED IT</div><button data-action="help" class="side-link">${I('message')}<span>Ask for help</span></button><button data-action="motion" class="side-link">${I('access')}<span>Less movement</span><span class="toggle ${reduced ? 'on' : ''}" aria-label="${reduced ? 'On' : 'Off'}"></span></button><div class="sidebar-bottom"><div class="support-card"><div class="support-icon">${I('heart', 17)}</div><strong>Need a little pause?</strong><p>You can take your time. Learning will be here when you’re ready.</p><button data-action="help">See my choices ${I('arrow', 14)}</button></div><div class="side-footer">Made for your way of learning <span>✳</span></div></div></aside><main id="main-content" class="main-content" tabindex="-1">${view === 'Home' ? homeScreen() : view === 'My learning' ? learningScreen() : view === 'My progress' ? progressScreen() : view === 'Teacher dashboard' ? teacherScreen() : profileScreen()}</main></div><div id="dialog"></div>`;
  initReveal();
}

function initReveal() {
  const elements = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  elements.forEach((element) => observer.observe(element));
}

function activityModal() {
  const item = activities.find((entry) => entry.type === currentActivity) || activities[0];
  const round = item.rounds?.[step - 1];
  const match = item.type === 'match';
  const targetKind = ['sun', 'tree', 'flower'][step - 1];
  const appleCount = step + 1;
  const correctIndex = match ? '0' : item.type === 'count' ? String(step - 1) : round?.answer !== undefined ? String(round.answer) : null;
  const answerIsComforting = item.type === 'feel' || item.type === 'speaking' || choice === correctIndex;
  const question = round?.question || (match ? 'Which picture is the same?' : item.type === 'count' ? 'How many apples can you see?' : 'How are you feeling today?');
  const instruction = round?.instruction || (match ? 'Take your time. Look at the picture, then choose the one that matches.' : item.type === 'count' ? 'Count each apple. You can touch them as you count.' : 'There’s no right or wrong answer. Choose the feeling that fits you.');
  const choices = round?.choices || (item.type === 'count' ? ['2 apples', '3 apples', '4 apples'] : ['Happy', 'Okay', 'I need a break']);
  const countVisual = item.type === 'count' ? `<div class="count-stage" aria-label="${appleCount} apples">${Array.from({ length: appleCount }, () => '<span class="apple-fruit"><i></i></span>').join('')}</div>` : '';
  const feedback = item.type === 'feel' ? 'Thank you for sharing how you feel.' : item.type === 'speaking' ? 'Lovely practice. You can use your own way to communicate.' : answerIsComforting ? 'That’s it. You took your time and looked carefully.' : 'Let’s take another look. Every try helps you learn.';
  const pictureChoices = step === 2 ? ['tree','sun'] : step === 3 ? ['flower','tree'] : ['sun','tree'];
  const isAnswerTiles = item.type === 'number' || item.type === 'addition';
  const answerMarkup = choices.map((label, index) => {
    if (item.type === 'word') {
      const scene = { Sun: 'sun', Tree: 'tree', Flower: 'flower' }[label] || 'sun';
      return `<button class="answer-choice word-choice ${choice === String(index) ? 'chosen' : ''}" data-choice="${index}" aria-label="Choose ${label}">${sceneArt(scene, 'choice-art')}<span>${label}</span>${choice === String(index) ? I('check', 17) : ''}</button>`;
    }
    return `<button class="answer-choice ${isAnswerTiles ? 'number-answer' : ''} ${choice === String(index) ? 'chosen' : ''}" data-choice="${index}"><span class="answer-dot dot-${index}"></span>${label}${choice === String(index) ? I('check', 17) : ''}</button>`;
  }).join('');
  const totalSteps = item.rounds?.length || 3;
  const progress = `${Math.round(step / totalSteps * 100)}%`;
  const promptVisual = roundVisual(round) || countVisual;
  return `<div class="modal-backdrop" data-action="backdrop"><section class="activity-modal" role="dialog" aria-modal="true" aria-labelledby="activity-title"><header class="modal-top"><button class="icon-button" aria-label="Back to learning" data-action="close">${I('back', 19)}</button><div class="modal-progress" role="progressbar" aria-label="Activity progress" aria-valuemin="1" aria-valuemax="${totalSteps}" aria-valuenow="${step}"><span style="width:${progress}"></span></div><button class="icon-button" aria-label="${paused ? 'Resume activity' : 'Pause activity'}" data-action="pause">${I(paused ? 'play' : 'pause', 18)}</button></header>${paused ? `<div class="pause-state"><div class="pause-symbol">${I('pause', 24)}</div><div class="eyebrow">A MOMENT TO RESET</div><h2>No rush, Aarav.</h2><p>Take a breath. Your activity will be right here.</p><button class="primary-button" data-action="pause">${I('play', 15, 'currentColor')} I’m ready</button><button class="plain-button" data-action="close">Come back later</button></div>` : `<div class="activity-content"><div class="eyebrow">${item.subject.toUpperCase()} <span class="eyebrow-dot">·</span> STEP ${step} OF ${totalSteps}</div><div class="instruction-row"><h2 id="activity-title">${question}</h2><button class="audio-button" data-action="hear" aria-label="Play instruction">${I('volume', 18)}<span>Hear it</span></button></div><p class="activity-instruction">${instruction}</p>${match ? `<div class="matching-stage"><div class="target-picture target-${targetKind}">${sceneArt(targetKind, 'matching-art')}</div><div class="choice-grid">${pictureChoices.map((kind, index) => `<button class="picture-choice ${choice === String(index) ? 'chosen' : ''}" data-choice="${index}" aria-label="Choose the ${kind} picture">${sceneArt(kind, 'choice-art')}</button>`).join('')}</div></div>` : `${promptVisual}<div class="answer-choices ${isAnswerTiles ? 'number-choices' : ''} ${item.type === 'word' ? 'word-choices' : ''}">${answerMarkup}</div>`}${choice !== null ? `<div class="gentle-feedback" role="status"><span class="feedback-icon">${I('heart', 15, 'currentColor')}</span><span>${feedback}</span></div>` : ''}<div class="activity-controls"><button class="plain-button" data-action="retry">${I('repeat', 14)} Try again</button><button class="primary-button" ${choice === null ? 'disabled' : ''} data-action="next">${step < totalSteps ? 'Next step' : 'Finish activity'} ${I('arrow', 15)}</button></div></div>`}</section></div>`;
}

function helpModal() {
  if (helpResult) return `<div class="modal-backdrop"><section class="help-modal" role="dialog" aria-modal="true" aria-labelledby="help-title"><button class="icon-button help-close" aria-label="Close help" data-action="close">${I('close', 19)}</button><div class="help-heart">${I(helpResult.icon, 21)}</div><div class="eyebrow">YOUR CHOICE</div><h2 id="help-title">${helpResult.title}</h2><p>${helpResult.copy}</p><button class="primary-button" data-action="close">Okay, thank you ${I('arrow', 15)}</button></section></div>`;
  return `<div class="modal-backdrop" data-action="backdrop"><section class="help-modal" role="dialog" aria-modal="true" aria-labelledby="help-title"><button class="icon-button help-close" aria-label="Close help" data-action="close">${I('close', 19)}</button><div class="help-heart">${I('heart', 21)}</div><div class="eyebrow">YOUR CHOICES</div><h2 id="help-title">What would help right now?</h2><p>You can tell someone what you need. There’s no wrong answer.</p><div class="help-options"><button data-help="ask"><span>${I('message', 17)}</span><span><strong>Help me, please</strong><small>Ask an adult or teacher</small></span>${I('arrow', 16)}</button><button data-help="break"><span>${I('heart', 17)}</span><span><strong>I’d like a break</strong><small>Pause and come back later</small></span>${I('arrow', 16)}</button><button data-help="repeat"><span>${I('audio', 17)}</span><span><strong>Say it another way</strong><small>Try a simpler instruction</small></span>${I('arrow', 16)}</button></div><button class="plain-button help-cancel" data-action="close">I’m okay for now</button></section></div>`;
}

function showDialog(kind) {
  if (!document.querySelector('[role="dialog"]')) returnFocus = document.activeElement;
  document.querySelector('#dialog').innerHTML = kind === 'help' ? helpModal() : activityModal();
  document.querySelector('[role="dialog"] button')?.focus();
}

function closeDialog() {
  document.querySelector('#dialog').innerHTML = '';
  helpResult = null;
  if (returnFocus?.isConnected) returnFocus.focus();
  returnFocus = null;
}

root.addEventListener('click', (event) => {
  const control = event.target.closest('button, a, [data-action="backdrop"]');
  if (!control) return;
  if (control.dataset.view) { event.preventDefault(); view = control.dataset.view; shell(); return; }
  if (control.dataset.start) { currentActivity = control.dataset.start; step = 1; choice = null; paused = false; showDialog('activity'); return; }
  if (control.dataset.speak) {
    if ('speechSynthesis' in window) { speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(control.dataset.speak)); }
    return;
  }
  if (control.dataset.feeling) {
    const feeling = control.dataset.feeling;
    learningFeeling = feeling;
    document.querySelectorAll('[data-feeling]').forEach((button) => {
      const selected = button.dataset.feeling === feeling;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    const responses = { good: 'Thanks for sharing. Let’s go at your pace.', unsure: 'That’s okay. You can decide later.', pause: 'That’s okay. You can pause whenever you need.' };
    const response = document.querySelector('#feeling-response');
    if (response) response.textContent = responses[feeling];
    return;
  }
  if (control.dataset.scroll) { document.getElementById(control.dataset.scroll)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); return; }
  if (control.dataset.action === 'help') { showDialog('help'); return; }
  if (control.dataset.help) {
    const responses = {
      ask: { icon: 'message', title: 'You can ask someone near you.', copy: 'Try saying: “Could you help me, please?” A teacher or grown-up can support you.', },
      break: { icon: 'heart', title: 'Taking a break is okay.', copy: 'Stretch, sip some water, or sit quietly for a moment. Come back when you feel ready.', },
      repeat: { icon: 'audio', title: 'Let’s try that together.', copy: 'Tap “Hear it” to listen to the instruction again. You can ask a teacher to explain it another way, too.', },
    };
    helpResult = responses[control.dataset.help]; showDialog('help'); return;
  }
  if (control.dataset.action === 'motion') {
    reduced = !reduced; localStorage.setItem('learnsaathi-motion', reduced ? 'reduce' : 'full'); document.documentElement.classList.toggle('reduce-motion', reduced); shell(); return;
  }
  if (control.dataset.choice !== undefined) { choice = control.dataset.choice; showDialog('activity'); return; }
  if (control.dataset.action === 'pause') { paused = !paused; showDialog('activity'); return; }
  if (control.dataset.action === 'retry') { choice = null; showDialog('activity'); return; }
  if (control.dataset.action === 'next') {
    if (choice === null) return;
    const totalSteps = activities.find((entry) => entry.type === currentActivity)?.rounds?.length || 3;
    if (step < totalSteps) { step += 1; choice = null; showDialog('activity'); }
    else { completed += 1; localStorage.setItem('learnsaathi-completed', String(completed)); document.querySelector('#dialog').innerHTML = `<div class="modal-backdrop"><section class="activity-modal" role="dialog" aria-modal="true" aria-labelledby="done-title"><div class="pause-state"><div class="pause-symbol">${I('check', 24)}</div><div class="eyebrow">ACTIVITY COMPLETE</div><h2 id="done-title">You did it, Aarav.</h2><p>You took your time, made choices, and finished. That’s something to feel good about.</p><button class="primary-button" data-action="complete">Back to my learning ${I('arrow', 15)}</button></div></section></div>`; }
    return;
  }
  if (control.dataset.action === 'complete') { document.querySelector('#dialog').innerHTML = ''; view = 'Home'; shell(); return; }
  if (control.dataset.action === 'close') { closeDialog(); return; }
  if (control.dataset.action === 'backdrop' && event.target === control) { closeDialog(); }
  if (control.dataset.action === 'hear') {
    const item = activities.find((entry) => entry.type === currentActivity);
    const phrase = item?.rounds?.[step - 1]?.speech || document.querySelector('.activity-instruction')?.textContent;
    if (phrase && 'speechSynthesis' in window) { speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(phrase)); }
  }
});

root.addEventListener('input', (event) => {
  if (!event.target.matches('[data-search-students]')) return;
  const query = event.target.value.trim().toLocaleLowerCase();
  const cards = [...document.querySelectorAll('.learner-card')];
  const rows = [...document.querySelectorAll('.attention-row')];
  const matches = (item) => item.textContent.toLocaleLowerCase().includes(query);
  cards.forEach((card) => { card.hidden = Boolean(query) && !matches(card); });
  rows.forEach((row) => { row.hidden = Boolean(query) && !matches(row); });
  const visible = cards.filter((card) => !card.hidden).length;
  const feedback = document.querySelector('#teacher-search-feedback');
  if (feedback) feedback.textContent = query && visible === 0 ? 'No learner found. Try another name.' : '';
});

document.addEventListener('keydown', (event) => {
  const dialog = document.querySelector('[role="dialog"]');
  if (event.key === 'Escape' && dialog) { closeDialog(); return; }
  if (event.key === 'Tab' && dialog) {
    const focusable = [...dialog.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')];
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

shell();
