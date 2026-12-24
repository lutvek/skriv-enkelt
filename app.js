'use strict';

/* =========================================================
   Skriv enkelt – ett skrivspel för barn med tangentbord
   ========================================================= */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
}
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const rand = (min, max) => min + Math.random() * (max - min);
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------------- innehåll ---------------- */

// "ord emoji, ord emoji" -> [{t, e}]
const W = (s) => s.split(',').map((p) => {
  const [t, e] = p.trim().split(' ');
  return { t, e };
});
const chunk = (arr, n) => arr.reduce((out, x, i) => {
  if (i % n === 0) out.push([]);
  out[out.length - 1].push(x);
  return out;
}, []);

const SHORT = W(
  'sol ☀️, ko 🐄, bil 🚗, is 🧊, bi 🐝, apa 🐒, mus 🐭, hus 🏠,' +
  'bok 📖, ost 🧀, orm 🐍, fot 🦶, arm 💪, ben 🦵, sko 👟, te 🍵,' +
  'båt ⛵, tåg 🚂, räv 🦊, ägg 🥚, öra 👂, öga 👁️, får 🐑, snö ❄️,' +
  'val 🐋, haj 🦈, säl 🦭, eld 🔥, hav 🌊, ros 🌹, nöt 🌰, paj 🥧,' +
  'lås 🔒, lök 🧅, bär 🫐, kex 🍪, mun 👄, sax ✂️, ö 🏝️, hej 👋,' +
  'ja 👍, nej 👎, två ✌️, fem 🖐️, tio 🔟, arg 😠, kul 😄, bad 🛁'
);

const MEDIUM = W(
  'katt 🐱, hund 🐶, häst 🐴, gris 🐷, fisk 🐟, anka 🦆, boll ⚽, buss 🚌,' +
  'träd 🌳, måne 🌙, moln ☁️, regn 🌧️, hand ✋, näsa 👃, tand 🦷, glad 😀,' +
  'äpple 🍎, banan 🍌, pizza 🍕, glass 🍦, tårta 🎂, mjölk 🥛, bröd 🍞, morot 🥕,' +
  'groda 🐸, lejon 🦁, tiger 🐯, zebra 🦓, björn 🐻, kanin 🐰, höna 🐔, fågel 🐦,' +
  'uggla 🦉, spöke 👻, robot 🤖, raket 🚀, cykel 🚲, drake 🐉, troll 🧌, krona 👑,' +
  'lampa 💡, stol 🪑, säng 🛏️, dörr 🚪, penna ✏️, väska 🎒, tröja 👕, mössa 🧢,' +
  'tomte 🎅, pirat 🏴‍☠️, kaka 🍪, godis 🍬, dator 💻, tält ⛺, slott 🏰, skola 🏫'
);

const LONG = W(
  'blomma 🌸, hjärta ❤️, nyckel 🔑, klocka ⏰, gitarr 🎸, trumma 🥁, strumpa 🧦, fjäril 🦋,' +
  'elefant 🐘, giraff 🦒, pingvin 🐧, delfin 🐬, spindel 🕷️, snigel 🐌, krokodil 🐊, papegoja 🦜,' +
  'flygplan ✈️, traktor 🚜, brandbil 🚒, polisbil 🚓, ambulans 🚑, helikopter 🚁, motorcykel 🏍️, lastbil 🚚,' +
  'regnbåge 🌈, snögubbe ⛄, julgran 🎄, present 🎁, ballong 🎈, stjärna ⭐, vulkan 🌋, paraply ☂️,' +
  'jordgubbe 🍓, vattenmelon 🍉, hamburgare 🍔, pannkaka 🥞, popcorn 🍿, choklad 🍫, dinosaurie 🦖, enhörning 🦄,' +
  'astronaut 🧑‍🚀, sköldpadda 🐢, bläckfisk 🐙, nyckelpiga 🐞, tangentbord ⌨️, glasögon 👓, telefon 📱, fotboll ⚽'
);

const S_ = (pairs) => pairs.map(([t, e]) => ({ t, e }));
const SENTENCES = [
  S_([['jag ser en katt', '🐱'], ['hunden är glad', '🐶'], ['solen är varm', '☀️'], ['jag har en boll', '⚽'], ['kon säger mu', '🐄']]),
  S_([['pappa kör bil', '🚗'], ['mamma äter glass', '🍦'], ['jag kan läsa', '📖'], ['vi åker tåg', '🚂'], ['apan äter banan', '🐒']]),
  S_([['det regnar ute', '🌧️'], ['jag gillar pizza', '🍕'], ['fisken kan simma', '🐟'], ['spöket säger bu', '👻'], ['jag älskar dig', '❤️']]),
  S_([['raketen flyger högt', '🚀'], ['roboten kan dansa', '🤖'], ['draken sprutar eld', '🐉'], ['månen lyser i natt', '🌙'], ['lejonet ryter högt', '🦁']]),
];
const SENTENCES_STRICT = [
  S_([['Jag ser en uggla.', '🦉'], ['Vi bygger en snögubbe.', '⛄'], ['Grodan hoppar högt.', '🐸'], ['Min kanin äter morot.', '🐰'], ['Tomten kommer snart.', '🎅']]),
  S_([['Jag cyklar till skolan.', '🚲'], ['Piraten hittar en skatt.', '🏴‍☠️'], ['Enhörningen är magisk.', '🦄'], ['Pingvinen åker kana.', '🐧'], ['Jag skriver på min dator.', '💻']]),
];

const LETTER_LEVELS = ['fjdk', 'slaö', 'ghä', 'erui', 'tyopå', 'qwnm', 'zxcvb'];
const ALPHABET = 'abcdefghijklmnopqrstuvwxyzåäö';

const WORLDS = [
  {
    id: 'b', name: 'Bokstäver', icon: '🔤', color: 'c-blue',
    levels: [
      ...LETTER_LEVELS.map((keys) => ({ type: 'letters', keys, label: keys.toUpperCase().split('').join(' ') })),
      { type: 'letters', keys: ALPHABET, label: 'Alla', groups: 8 },
    ],
  },
  { id: 'k', name: 'Korta ord', icon: '🐭', color: 'c-green', levels: chunk(SHORT, 8).map((items) => ({ type: 'words', items })) },
  { id: 'o', name: 'Ord', icon: '🐱', color: 'c-orange', levels: chunk(MEDIUM, 8).map((items) => ({ type: 'words', items })) },
  { id: 'l', name: 'Långa ord', icon: '🦖', color: 'c-pink', levels: chunk(LONG, 8).map((items) => ({ type: 'words', items })) },
  {
    id: 'm', name: 'Meningar', icon: '📝', color: 'c-purple',
    levels: [
      ...SENTENCES.map((items) => ({ type: 'sentences', items })),
      ...SENTENCES_STRICT.map((items) => ({ type: 'sentences', items, strict: true, label: 'Stor bokstav' })),
    ],
  },
];
const levelId = (w, i) => WORLDS[w].id + (i + 1);

const STICKERS = [
  '🦄', '🐉', '🦖', '🚀', '🤖', '👑', '🦁', '🐯', '🐼', '🐨', '🦊', '🐸',
  '🐙', '🦈', '🐬', '🦉', '🦋', '🐢', '🐧', '🦒', '🐘', '🦓', '🐵', '🐶',
  '🐱', '🐰', '🐹', '🐻', '🐷', '🐮', '🐔', '🦆', '🦜', '🐳', '🦀', '🐞',
  '🐝', '🌈', '⭐', '🌙', '☀️', '⚡', '🔥', '❄️', '🎈', '🎁', '🏆', '🥇',
  '⚽', '🏀', '🎸', '🥁', '🎮', '🧩', '🪁', '🛹', '🚲', '🏎️', '🚒', '🚁',
  '✈️', '🚂', '⛵', '🏰', '🍕', '🍦', '🍩', '🍉', '🍓', '🍭', '🎂', '🎅',
];

const PRAISE = ['Bra!', 'Snyggt!', 'Wow!', 'Toppen!', 'Grymt!', 'Heja!', 'Ja!', 'Super!'];

/* ---------------- sparat läge ---------------- */

const STORE_KEY = 'skriv-enkelt-v1';
const DEFAULTS = {
  stars: {},
  stickers: [],
  streak: { last: '', count: 0 },
  rainBest: 0,
  raceWins: 0,
  cpm: 15,
  settings: { upper: true, sound: true, voice: true, keys: true },
};

function loadState() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { /* börja om */ }
  return {
    ...structuredClone(DEFAULTS),
    ...saved,
    streak: { ...DEFAULTS.streak, ...saved.streak },
    settings: { ...DEFAULTS.settings, ...saved.settings },
  };
}
let S = loadState();
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch { /* privat läge */ }
}

const dayString = (d) => d.toLocaleDateString('sv-SE');
function currentStreak() {
  const today = dayString(new Date());
  const yesterday = dayString(new Date(Date.now() - 864e5));
  return S.streak.last === today || S.streak.last === yesterday ? S.streak.count : 0;
}
function touchStreak() {
  const today = dayString(new Date());
  if (S.streak.last === today) return;
  S.streak.count = currentStreak() + 1;
  S.streak.last = today;
}

function awardSticker() {
  const left = STICKERS.filter((s) => !S.stickers.includes(s));
  if (!left.length) return null;
  const sticker = pick(left);
  S.stickers.push(sticker);
  return sticker;
}

const totalStars = () => Object.values(S.stars).reduce((a, b) => a + b, 0);
const shown = (text) => (S.settings.upper ? text.toUpperCase() : text.toLowerCase());

/* ---------------- ljud och röst ---------------- */

let audioCtx = null;
function tone(freq, dur, { type = 'triangle', delay = 0, vol = 0.16 } = {}) {
  if (!S.settings.sound) return;
  try {
    audioCtx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  } catch { /* inget ljud */ }
}
const sfx = {
  ok: () => tone(700, 0.07),
  bad: () => tone(170, 0.16, { type: 'sawtooth', vol: 0.07 }),
  word: () => [523, 659, 784].forEach((f, i) => tone(f, 0.14, { delay: i * 0.07 })),
  win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.22, { delay: i * 0.11 })),
  pop: () => { tone(880, 0.06); tone(1320, 0.08, { delay: 0.05 }); },
  lose: () => tone(220, 0.3, { type: 'sine', vol: 0.14 }),
  tick: () => tone(440, 0.12, { type: 'sine' }),
  go: () => tone(880, 0.35, { type: 'sine' }),
};

let voice = null;
function findVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = speechSynthesis.getVoices().filter((v) => /^sv/i.test(v.lang));
  voice = voices.find((v) => v.localService) || voices[0] || null;
  return voice;
}
if ('speechSynthesis' in window) {
  findVoice();
  speechSynthesis.addEventListener?.('voiceschanged', findVoice);
}
function say(text) {
  if (!S.settings.voice || !(voice || findVoice())) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.toLowerCase());
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = 0.85;
    speechSynthesis.speak(u);
  } catch { /* ingen röst */ }
}

/* ---------------- konfetti ---------------- */

function confetti(count = 60) {
  const host = $('#confetti');
  const colors = ['#6d5bf0', '#ff5d8f', '#ff8c42', '#2fbf71', '#2f9bff', '#ffd23f'];
  for (let i = 0; i < count; i++) {
    const bit = el('i');
    bit.style.left = rand(0, 100) + '%';
    bit.style.background = pick(colors);
    bit.style.setProperty('--d', rand(1.2, 2.6) + 's');
    bit.style.setProperty('--x', rand(-120, 120) + 'px');
    bit.style.setProperty('--r', rand(-720, 720) + 'deg');
    bit.addEventListener('animationend', () => bit.remove());
    host.append(bit);
  }
}

/* ---------------- skärmtangentbord ---------------- */

const KB_ROWS = ['qwertyuiopå', 'asdfghjklöä', 'zxcvbnm,.-'];
const FINGERS = ['qaz', 'wsx', 'edc', 'rfvtgb', 'yhnujm', 'ik,', 'ol.', 'pöåä-'];
const fingerOf = (k) => FINGERS.findIndex((keys) => keys.includes(k));

function buildKeyboard(host) {
  host.textContent = '';
  const makeKey = (k, label, extra = '') => {
    const key = el('button', `key ${extra}`, label);
    key.dataset.k = k;
    key.tabIndex = -1;
    return key;
  };
  KB_ROWS.forEach((row, r) => {
    const line = el('div', 'kb-row');
    if (r === 2) line.append(makeKey('shift', '⇧', 'wide'));
    for (const k of row) {
      line.append(makeKey(k, k.toUpperCase(), `f${fingerOf(k)}${k === 'f' || k === 'j' ? ' home' : ''}`));
    }
    if (r === 2) line.append(makeKey('shift', '⇧', 'wide'));
    host.append(line);
  });
  const bottom = el('div', 'kb-row');
  bottom.append(makeKey(' ', '', 'space'));
  host.append(bottom);

  host.addEventListener('pointerdown', (e) => {
    const key = e.target.closest('.key');
    if (!key) return;
    e.preventDefault();
    if (key.dataset.k !== 'shift') handler?.char?.(key.dataset.k, true);
  });
}

function kbKeys(host, ch) {
  const k = ch.toLowerCase();
  return $$('.key', host).filter((key) => key.dataset.k === k);
}
// Visa vilken tangent som ska tryckas härnäst
function kbHint(host, ch, withShift = false) {
  $$('.key.next', host).forEach((key) => key.classList.remove('next'));
  if (ch == null) return;
  kbKeys(host, ch).forEach((key) => key.classList.add('next'));
  if (withShift) kbKeys(host, 'shift').forEach((key) => key.classList.add('next'));
}
function kbFlash(host, ch, cls) {
  kbKeys(host, ch).forEach((key) => {
    key.classList.add(cls);
    setTimeout(() => key.classList.remove(cls), 220);
  });
}

/* ---------------- bokstavsbrickor ---------------- */

// Ritar texten som brickor och returnerar en bricka per tecken
function renderTiles(host, text) {
  host.textContent = '';
  const words = text.split(' ');
  host.classList.toggle('sentence', words.length > 1);
  host.style.setProperty('--n', Math.max(6, text.length));
  const tiles = [];
  words.forEach((word, w) => {
    const group = el('span', 'word');
    for (const ch of word) tiles.push(group.appendChild(el('span', 'tile', ch)));
    if (w < words.length - 1) tiles.push(group.appendChild(el('span', 'tile space', '')));
    host.append(group);
  });
  return tiles;
}

// En text som skrivs tecken för tecken. Delas av Äventyret och Racet.
class Typer {
  constructor({ tilesHost, kbHost, hintHost, strict = false }) {
    Object.assign(this, { tilesHost, kbHost, hintHost, strict });
    this.errors = 0;
    this.total = 0;
  }
  set(text) {
    this.text = text;
    this.pos = 0;
    this.missed = false;
    this.tiles = renderTiles(this.tilesHost, text);
    this.total += text.length;
    this.mark();
  }
  needsShift(ch) {
    return this.strict && ch !== ch.toLowerCase();
  }
  mark() {
    this.tiles.forEach((tile, i) => {
      if (i < this.pos) tile.classList.remove('shake');
      tile.classList.toggle('done', i < this.pos);
      tile.classList.toggle('cur', i === this.pos);
    });
    const next = this.text[this.pos];
    kbHint(this.kbHost, next, next != null && this.needsShift(next));
  }
  // Returnerar 'ok', 'done' (texten klar) eller 'bad'
  type(ch, tap) {
    const want = this.text[this.pos];
    if (want == null) return 'bad';
    const same = ch.toLowerCase() === want.toLowerCase();
    const ok = this.strict && !tap ? ch === want : same;
    if (ok) {
      kbFlash(this.kbHost, want, 'good');
      this.pos++;
      this.missed = false;
      if (this.hintHost) this.hintHost.textContent = '';
      this.mark();
      return this.pos === this.text.length ? 'done' : 'ok';
    }
    if (!this.missed) { this.missed = true; this.errors++; }
    kbFlash(this.kbHost, ch, 'bad');
    const tile = this.tiles[this.pos];
    tile.classList.remove('shake');
    void tile.offsetWidth;
    tile.classList.add('shake');
    if (this.hintHost) {
      this.hintHost.innerHTML = same && this.needsShift(want)
        ? 'Håll ner <b>⇧ skift</b> för stor bokstav'
        : want === ' ' ? 'Tryck på <b>mellanslag</b>' : '';
    }
    return 'bad';
  }
}

/* ---------------- navigering ---------------- */

const trap = $('#trap');
let handler = null;
let currentScreen = 'home';
const screens = {};

function focusTrap() {
  try { trap.focus({ preventScroll: true }); } catch { /* ok */ }
}

function show(id, ...args) {
  screens[currentScreen]?.leave?.();
  currentScreen = id;
  $$('.screen').forEach((s) => s.classList.toggle('active', s.id === id));
  handler = screens[id] || null;
  screens[id]?.enter?.(...args);
  focusTrap();
}

document.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (k === 'Enter') { e.preventDefault(); if (!e.repeat) handler?.ok?.(); return; }
  if (k === 'Escape') { e.preventDefault(); handler?.back?.(); return; }
  if (k === 'Tab') { e.preventDefault(); return; }
  if (k.length === 1) {
    e.preventDefault();
    if (!e.repeat) handler?.char?.(k, false);
  }
  // Övriga tangenter (t.ex. "Dead"/"Unidentified") fångas via input-händelsen nedan
});
trap.addEventListener('input', () => {
  const value = trap.value;
  trap.value = '';
  for (const ch of value) handler?.char?.(ch, false);
});
document.addEventListener('pointerup', () => setTimeout(focusTrap, 0));
document.addEventListener('click', (e) => {
  const go = e.target.closest('[data-go]');
  if (go) show(go.dataset.go);
});

/* ---------------- hem ---------------- */

screens.home = {
  enter() {
    $('#stat-streak').textContent = currentStreak();
    $('#stat-stars').textContent = totalStars();
    $('#stat-stickers').textContent = S.stickers.length;
  },
  char(ch) {
    const target = { 1: 'map', 2: 'rain', 3: 'race', 4: 'album' }[ch];
    if (target) show(target);
  },
};
$('#btn-settings').addEventListener('click', () => show('settings'));

/* ---------------- karta ---------------- */

const isUnlocked = (w, i) => i === 0 || (S.stars[levelId(w, i - 1)] || 0) > 0;

screens.map = {
  enter() {
    $('#map-stars').textContent = totalStars();
    const host = $('#worlds');
    host.textContent = '';
    WORLDS.forEach((world, w) => {
      const box = el('div', `world ${world.color}`);
      const got = world.levels.reduce((sum, _, i) => sum + (S.stars[levelId(w, i)] || 0), 0);
      const head = el('h3', null, `${world.icon} ${world.name}`);
      head.append(el('small', null, `⭐ ${got} / ${world.levels.length * 3}`));
      const row = el('div', 'levels');
      const nextIdx = world.levels.findIndex((_, i) => !S.stars[levelId(w, i)]);
      world.levels.forEach((level, i) => {
        const stars = S.stars[levelId(w, i)] || 0;
        const open = isUnlocked(w, i);
        const btn = el('button', `level${open ? '' : ' locked'}${i === nextIdx ? ' next' : ''}`);
        btn.append(el('span', 'level-dot', open ? String(i + 1) : '🔒'));
        const starRow = el('span', 'level-stars');
        if (open) for (let s = 0; s < 3; s++) starRow.append(el('span', s < stars ? '' : 'off', '⭐'));
        btn.append(starRow, el('span', 'level-label', level.label || ''));
        if (open) btn.addEventListener('click', () => show('play', w, i));
        row.append(btn);
      });
      box.append(head, row);
      host.append(box);
    });
  },
  back: () => show('home'),
};

/* ---------------- äventyret: spela en nivå ---------------- */

const play = {};

function letterGroups(level) {
  const keys = [...level.keys];
  const groups = [];
  let last = '';
  for (let g = 0; g < (level.groups || 6); g++) {
    let group = '';
    while (group.length < 4) {
      const ch = pick(keys);
      if (ch !== last) { group += ch; last = ch; }
    }
    groups.push({ t: group, e: '🦉' });
  }
  return groups;
}

screens.play = {
  enter(w, i) {
    const level = WORLDS[w].levels[i];
    Object.assign(play, {
      w, i, level,
      items: level.type === 'letters' ? letterGroups(level) : shuffle(level.items),
      idx: 0,
      locked: false,
      typer: new Typer({
        tilesHost: $('#play-tiles'), kbHost: $('#play-kb'), hintHost: $('#play-hint'), strict: !!level.strict,
      }),
    });
    $('#play-say').style.visibility = level.type === 'letters' ? 'hidden' : 'visible';
    this.next();
  },
  leave() {
    clearTimeout(play.timer);
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  },
  next() {
    const item = play.items[play.idx];
    play.locked = false;
    $('#play-progress').style.width = (play.idx / play.items.length) * 100 + '%';
    const pic = $('#play-emoji');
    pic.textContent = item.e;
    pic.style.animation = 'none';
    void pic.offsetWidth;
    pic.style.animation = '';
    $('#play-hint').textContent = play.level.type === 'letters' && play.idx === 0 ? 'Tryck på den gula tangenten' : '';
    play.typer.set(play.level.strict ? item.t : shown(item.t));
    if (play.level.type !== 'letters') say(item.t);
  },
  char(ch, tap) {
    if (play.locked) return;
    const res = play.typer.type(ch, tap);
    if (res === 'bad') return sfx.bad();
    if (res === 'ok') return sfx.ok();
    // ordet klart
    sfx.word();
    play.locked = true;
    play.idx++;
    $('#play-progress').style.width = (play.idx / play.items.length) * 100 + '%';
    const praise = $('#play-praise');
    praise.textContent = pick(PRAISE);
    praise.classList.remove('show');
    void praise.offsetWidth;
    praise.classList.add('show');
    play.timer = setTimeout(() => (play.idx < play.items.length ? this.next() : finishLevel()), 700);
  },
  back: () => show('map'),
};
$('#play-say').addEventListener('click', () => {
  const item = play.items?.[play.idx];
  if (item) say(item.t);
});

function finishLevel() {
  const { w, i, typer } = play;
  const id = levelId(w, i);
  const right = typer.total - typer.errors;
  const acc = right / typer.total;
  const stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
  const before = S.stars[id] || 0;
  const stickers = [];
  if (before === 0) stickers.push(awardSticker());
  if (stars === 3 && before < 3) stickers.push(awardSticker());
  S.stars[id] = Math.max(before, stars);
  touchStreak();
  save();

  const hasNext = i + 1 < WORLDS[w].levels.length;
  const again = { label: '🔁 Igen', fn: () => show('play', w, i) };
  const toMap = { label: '🗺️ Kartan', fn: () => show('map') };
  show('result', {
    emoji: ['🙂', '😃', '🤩'][stars - 1],
    title: ['Bra jobbat!', 'Superbra!', 'Perfekt!'][stars - 1],
    stars,
    lines: [`${right} av ${typer.total} rätt på första försöket`],
    stickers: stickers.filter(Boolean),
    primary: hasNext ? { label: 'Nästa nivå', fn: () => show('play', w, i + 1) } : { ...toMap, label: 'Till kartan' },
    others: hasNext ? [again, toMap] : [again],
  });
}

/* ---------------- resultat ---------------- */

let resultPrimary = null;
screens.result = {
  enter({ emoji, title, stars, lines = [], stickers = [], primary, others = [] }) {
    $('#res-emoji').textContent = emoji;
    $('#res-title').textContent = title;
    const starHost = $('#res-stars');
    starHost.textContent = '';
    if (stars != null) for (let s = 0; s < 3; s++) starHost.append(el('span', s < stars ? '' : 'off', '⭐'));
    const lineHost = $('#res-lines');
    lineHost.textContent = '';
    lines.forEach((line) => lineHost.append(el('p', null, line)));
    const stickerHost = $('#res-stickers');
    stickerHost.textContent = '';
    stickers.forEach((sticker) => {
      const box = el('div', 'new-sticker');
      box.append(el('span', null, sticker), document.createTextNode('Nytt klistermärke!'));
      stickerHost.append(box);
    });
    const btnHost = $('#res-buttons');
    btnHost.textContent = '';
    resultPrimary = primary.fn;
    const main = el('button', 'btn green', primary.label + ' ');
    main.append(el('kbd', null, '⏎'));
    main.addEventListener('click', primary.fn);
    btnHost.append(main);
    others.forEach((o) => {
      const b = el('button', 'btn ghost', o.label);
      b.addEventListener('click', o.fn);
      btnHost.append(b);
    });
    sfx.win();
    if (stars == null || stars >= 2 || stickers.length) confetti();
  },
  ok: () => resultPrimary?.(),
  back: () => show('home'),
};

/* ---------------- överlägg (start/nedräkning) ---------------- */

function overlay(host, { emoji, title, text, buttons = [] } = {}) {
  host.textContent = '';
  if (!title) { host.classList.remove('show'); return; }
  if (emoji) host.append(el('div', 'big-emoji', emoji));
  host.append(el('h2', null, title));
  if (text) host.append(el('p', null, text));
  const row = el('div', 'row');
  buttons.forEach(({ label, fn, primary }) => {
    const b = el('button', primary ? 'btn green' : 'btn ghost', label + (primary ? ' ' : ''));
    if (primary) b.append(el('kbd', null, '⏎'));
    b.addEventListener('click', fn);
    row.append(b);
  });
  host.append(row);
  host.classList.add('show');
}

/* ---------------- bokstavsregn ---------------- */

const rain = { items: [], running: false };
const RAIN_LETTERS = 'aaeeiioonnrrssttllkkddmmgguuhhffjjppbbvvääööååcy';
const RAIN_LANES = 6;

function rainHud() {
  $('#rain-score').textContent = rain.score;
  $('#rain-hearts').textContent = '❤️'.repeat(rain.hearts) + '🤍'.repeat(3 - rain.hearts);
}

function rainSpawn() {
  const wordChance = rain.score >= 30 ? 0.65 : rain.score >= 12 ? 0.35 : 0;
  // Undvik två saker som börjar på samma bokstav samtidigt
  const taken = new Set(rain.items.map((it) => it.text[0]));
  let text;
  for (let tries = 0; tries < 20; tries++) {
    text = Math.random() < wordChance ? pick(SHORT).t : pick([...RAIN_LETTERS]);
    if (!taken.has(text[0])) break;
  }
  let lane;
  do { lane = Math.floor(Math.random() * RAIN_LANES); } while (rain.lastLanes.includes(lane));
  rain.lastLanes = [lane, rain.lastLanes[0]];

  const node = el('div', 'drop');
  for (const ch of shown(text)) node.append(el('i', null, ch));
  node.style.left = 4 + lane * (82 / (RAIN_LANES - 1)) + '%';
  $('#rain-field').append(node);
  rain.items.push({ text, pos: 0, y: 0, el: node, fall: Math.max(4.5, 12 - rain.score * 0.1) });
}

function rainRemove(item, cls) {
  rain.items = rain.items.filter((it) => it !== item);
  if (rain.target === item) rain.target = null;
  item.el.classList.add(cls);
  setTimeout(() => item.el.remove(), 450);
}

function rainLoop(ts) {
  if (!rain.running) return;
  const dt = Math.min(0.1, (ts - rain.last) / 1000);
  rain.last = ts;
  rain.clock += dt;
  const height = $('#rain-field').clientHeight - 120;

  if (!rain.items.length) rain.nextSpawn = Math.min(rain.nextSpawn, rain.clock + 0.3);
  if (rain.clock >= rain.nextSpawn && rain.items.length < 5) {
    rainSpawn();
    rain.nextSpawn = rain.clock + Math.max(1.3, 3.6 - rain.score * 0.04);
  }
  for (const item of [...rain.items]) {
    item.y += dt / item.fall;
    item.el.style.transform = `translateY(${item.y * height}px)`;
    if (item.y >= 1) {
      rainRemove(item, 'splash');
      rain.hearts--;
      sfx.lose();
      rainHud();
      if (rain.hearts <= 0) return rainOver();
    }
  }
  rain.raf = requestAnimationFrame(rainLoop);
}

function rainStart() {
  $$('.drop', $('#rain-field')).forEach((d) => d.remove());
  Object.assign(rain, {
    items: [], target: null, score: 0, hearts: 3, clock: 0, nextSpawn: 0.4,
    lastLanes: [-1, -1], running: true, last: performance.now(),
  });
  rainHud();
  overlay($('#rain-overlay'));
  rain.raf = requestAnimationFrame(rainLoop);
}

function rainOver() {
  rain.running = false;
  const isBest = rain.score > S.rainBest;
  const sticker = isBest && rain.score >= 10 ? awardSticker() : null;
  if (isBest) S.rainBest = rain.score;
  if (rain.score > 0) touchStreak();
  save();
  show('result', {
    emoji: isBest ? '🏆' : '🌧️',
    title: isBest ? 'Nytt rekord!' : 'Bra kämpat!',
    lines: [`Du fick ${rain.score} poäng`, `Ditt rekord: ${S.rainBest}`],
    stickers: sticker ? [sticker] : [],
    primary: { label: 'Spela igen', fn: () => show('rain', true) },
    others: [{ label: '🏠 Hem', fn: () => show('home') }],
  });
}

screens.rain = {
  enter(autoStart) {
    rain.running = false;
    rain.score = 0;
    rain.hearts = 3;
    rainHud();
    $$('.drop', $('#rain-field')).forEach((d) => d.remove());
    if (autoStart) return rainStart();
    overlay($('#rain-overlay'), {
      emoji: '🌧️',
      title: 'Bokstavsregn',
      text: `Tryck på bokstäverna innan de landar i havet! Ditt rekord: ${S.rainBest}`,
      buttons: [{ label: 'Starta', fn: rainStart, primary: true }],
    });
  },
  leave() {
    rain.running = false;
    cancelAnimationFrame(rain.raf);
  },
  ok() { if (!rain.running) rainStart(); },
  char(ch) {
    if (!rain.running) return;
    const c = ch.toLowerCase();
    let item = rain.target;
    if (!item) {
      // välj den som är närmast havet
      item = rain.items.filter((it) => it.text[0] === c).sort((a, b) => b.y - a.y)[0];
      if (!item) return sfx.bad();
    } else if (item.text[item.pos] !== c) {
      return sfx.bad();
    }
    item.el.children[item.pos].classList.add('hit');
    item.pos++;
    if (item.pos < item.text.length) {
      rain.target = item;
      item.el.classList.add('locked');
      return sfx.ok();
    }
    rain.score += item.text.length;
    rainRemove(item, 'pop');
    rainHud();
    sfx.pop();
  },
  back: () => show('home'),
};

/* ---------------- racet ---------------- */

const race = { running: false };
const setCar = (id, p) => $(id).style.setProperty('--p', Math.min(1, p));

function raceWords() {
  const pool = S.cpm < 35 ? SHORT : S.cpm < 70 ? MEDIUM : [...MEDIUM, ...LONG];
  return shuffle(pool.filter((w) => w.t.length > 1)).slice(0, 5);
}

function raceNextWord() {
  const word = race.words[race.idx];
  $('#race-emoji').textContent = word.e;
  race.typer.set(shown(word.t));
  const upcoming = race.words[race.idx + 1];
  $('#race-next').textContent = upcoming ? `Nästa: ${shown(upcoming.t)}` : 'Sista ordet!';
}

function raceLoop(ts) {
  if (!race.running) return;
  const t = (ts - race.t0) / 1000;
  race.opps.forEach((opp, n) => {
    if (opp.done) return;
    const wobble = 1 + 0.12 * Math.sin(t * 0.9 + n * 2);
    opp.p = Math.max(0, t - opp.delay) * opp.cps * wobble / race.total;
    if (opp.p >= 1) { opp.done = true; race.beaten++; }
    setCar(`#car-${n}`, opp.p);
  });
  race.raf = requestAnimationFrame(raceLoop);
}

function raceCountdown() {
  const host = $('#race-overlay');
  const token = (race.token = Symbol('race'));
  const steps = ['3', '2', '1', 'KÖR!'];
  const step = (n) => {
    if (race.token !== token) return;
    if (n === steps.length) {
      overlay(host);
      Object.assign(race, { running: true, t0: performance.now() });
      race.raf = requestAnimationFrame(raceLoop);
      return;
    }
    host.textContent = '';
    host.append(el('div', 'count', steps[n]));
    host.classList.add('show');
    n === steps.length - 1 ? sfx.go() : sfx.tick();
    setTimeout(() => step(n + 1), n === steps.length - 1 ? 500 : 800);
  };
  step(0);
}

function raceSetup() {
  const words = raceWords();
  const base = S.cpm / 60;
  Object.assign(race, {
    running: false, token: null, words, idx: 0, typed: 0, beaten: 0,
    total: words.reduce((sum, w) => sum + w.t.length, 0),
    opps: [
      { p: 0, cps: base * rand(0.55, 0.78), delay: 0.6 },
      { p: 0, cps: base * rand(0.88, 1.1), delay: 1 },
    ],
    typer: new Typer({ tilesHost: $('#race-tiles'), kbHost: $('#race-kb') }),
  });
  ['#car-0', '#car-1', '#car-me'].forEach((id) => setCar(id, 0));
  $('#race-wins').textContent = S.raceWins;
  raceNextWord();
}

function raceFinish() {
  race.running = false;
  cancelAnimationFrame(race.raf);
  const seconds = (performance.now() - race.t0) / 1000;
  const cpm = Math.round(race.total / seconds * 60);
  const place = race.beaten + 1;
  S.cpm = Math.min(400, Math.max(8, S.cpm * 0.6 + cpm * 0.4));
  let sticker = null;
  if (place === 1) {
    S.raceWins++;
    if (S.raceWins % 3 === 1) sticker = awardSticker();
  }
  touchStreak();
  save();
  const toNext = (3 - (S.raceWins % 3) + 1) % 3 || 3;
  show('result', {
    emoji: ['🥇', '🥈', '🥉'][place - 1],
    title: ['Du vann!', 'Tvåa! Snyggt!', 'Trea! Bra kört!'][place - 1],
    lines: [
      `Din fart: ${cpm} bokstäver per minut`,
      sticker ? '' : `${toNext} ${toNext === 1 ? 'vinst' : 'vinster'} till nästa klistermärke`,
    ].filter(Boolean),
    stickers: sticker ? [sticker] : [],
    primary: { label: 'Kör igen', fn: () => show('race', true) },
    others: [{ label: '🏠 Hem', fn: () => show('home') }],
  });
}

screens.race = {
  enter(autoStart) {
    raceSetup();
    if (autoStart) return raceCountdown();
    overlay($('#race-overlay'), {
      emoji: '🏎️',
      title: 'Redo för race?',
      text: 'Skriv orden så fort du kan. Varje bokstav gör att din bil kör framåt!',
      buttons: [{ label: 'Starta', fn: raceCountdown, primary: true }],
    });
  },
  leave() {
    race.running = false;
    race.token = null;
    cancelAnimationFrame(race.raf);
  },
  ok() { if (!race.running && !race.token) raceCountdown(); },
  char(ch, tap) {
    if (!race.running) return;
    const res = race.typer.type(ch, tap);
    if (res === 'bad') return sfx.bad();
    race.typed++;
    setCar('#car-me', race.typed / race.total);
    if (res === 'ok') return sfx.ok();
    sfx.word();
    race.idx++;
    if (race.idx < race.words.length) raceNextWord();
    else raceFinish();
  },
  back: () => show('home'),
};

/* ---------------- klistermärken ---------------- */

screens.album = {
  enter() {
    $('#album-count').textContent = `${S.stickers.length} / ${STICKERS.length}`;
    const grid = $('#album-grid');
    grid.textContent = '';
    // De man har först, i den ordning man fick dem
    S.stickers.forEach((s) => grid.append(el('div', 'sticker', s)));
    for (let i = S.stickers.length; i < STICKERS.length; i++) grid.append(el('div', 'sticker locked', '?'));
  },
  back: () => show('home'),
};

/* ---------------- inställningar ---------------- */

const SETTINGS = [
  { key: 'upper', title: 'Bokstäver', sub: 'Hur orden visas på skärmen', on: 'ABC', off: 'abc' },
  { key: 'sound', title: 'Ljud', sub: 'Pling och plong', on: 'På', off: 'Av' },
  { key: 'voice', title: 'Röst', sub: 'Läser upp orden', on: 'På', off: 'Av' },
  { key: 'keys', title: 'Tangentbord på skärmen', sub: 'Visar vilken tangent som är nästa', on: 'På', off: 'Av' },
];

function applySettings() {
  document.body.classList.toggle('no-kb', !S.settings.keys);
}

screens.settings = {
  enter() {
    const host = $('#settings-list');
    host.textContent = '';
    SETTINGS.forEach((def) => {
      const value = S.settings[def.key];
      const row = el('button', 'setting');
      const label = el('span', null, def.title);
      label.append(el('small', null, def.sub));
      // "ABC/abc" är två lägen, inte av/på – visa båda som aktiva
      const pill = el('span', `val${value || def.key === 'upper' ? '' : ' off'}`, value ? def.on : def.off);
      row.append(label, pill);
      row.addEventListener('click', () => {
        S.settings[def.key] = !value;
        save();
        applySettings();
        this.enter();
        if (def.key === 'voice' && S.settings.voice) say('hej');
      });
      host.append(row);
    });
    const reset = el('button', 'setting danger');
    const label = el('span', null, 'Börja om');
    label.append(el('small', null, 'Tar bort alla stjärnor och klistermärken'));
    reset.append(label, el('span', 'val', 'Nollställ'));
    reset.addEventListener('click', () => {
      if (!confirm('Ta bort alla stjärnor och klistermärken?')) return;
      const settings = S.settings;
      S = structuredClone(DEFAULTS);
      S.settings = settings;
      save();
      show('home');
    });
    host.append(reset);
  },
  back: () => show('home'),
};

/* ---------------- start ---------------- */

buildKeyboard($('#play-kb'));
buildKeyboard($('#race-kb'));
applySettings();
show('home');

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* fungerar ändå */ });
}
