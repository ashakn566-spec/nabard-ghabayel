(function () {
  "use strict";
  var HOUR = 3600000, DAY = 86400000;
  var SLOTS = ["prince", "warrior", "warrior", "soldier", "soldier", "soldier", "archer", "archer", "archer"];
  var BEATS = [[1, 2], [2, 3], [3, 4], [4, 0], [0, 1]];
  var TACTICS = [
    ["محاصره دو جانبه", "پارسی", "دو بال دشمن را میان خود می‌گیرد."],
    ["گردابی", "مغولی", "حرکت چرخشی خط ایستا را به‌هم می‌ریزد."],
    ["تیراندازی پارتی", "پارسی", "دشمن را از دور فرسوده می‌کند."],
    ["آرایش مانیپل", "رومی", "انضباط و جابه‌جایی کوتاه."],
    ["کاما کاتسو", "ژاپنی", "ضعف ظاهری برای کشاندن دشمن پرخاشگر."]
  ];
  var CLS = { prince: "شاهزاده", warrior: "جنگجو", soldier: "سرباز", archer: "کماندار" };
  var CULT = { persian: "ایرانی", mongol: "مغولی", roman: "رومی", japanese: "ژاپنی" };
  var NAMES = {
    persian: { m: ["داریوش", "کوروش", "بهرام", "رستم", "سهراب", "کاوه", "اردشیر", "شاپور", "فرهاد", "سیاوش", "گودرز", "بیژن", "اسفندیار", "آرش", "بهمن", "خسرو", "بابک", "سورنا", "مهرداد", "دانیال"], f: ["رودابه", "تهمینه", "گردآفرید", "منیژه", "فرنگیس", "کتایون", "آتوسا", "شیرین", "یوتاب", "ماندانا", "روشنک", "پوران", "گلنار", "ناهید", "میترا"], l: ["پهلوان", "پارسا", "کیانی", "ساسانی", "اسپهبد", "افرکان", "سورن", "مهران", "کارن", "رستمی", "گودرزی", "شاهین", "نیکپی", "فرزانه", "راد"] },
    mongol: { m: ["تموجین", "باتو", "جبه", "سوبوتای", "هولاکو", "قوبلای", "اوگتای", "جغتای", "تولوی", "یسوگای"], f: ["بورته", "خاتون", "آلان", "سُرقُقتَنی", "هودو"], l: ["بورجیگین", "جلایر", "قیات", "مرکیت", "نایمان", "تاتار", "کرائیت"] },
    roman: { m: ["مارکوس", "گایوس", "لوسیوس", "تیتوس", "کوینتوس", "پوبلیوس", "دسیوس", "آئولیوس"], f: ["لیویا", "کورنلیا", "جولیا", "فابیانا"], l: ["آئمیلیوس", "کلودیوس", "یولیوس", "کورنلیوس", "والریوس", "فابیوس", "فلاویوس"] },
    japanese: { m: ["یوشیتونه", "ماسامونه", "نوبوناگا", "هیده‌یوشی", "ایه‌یاسو", "موساشی", "کوجیرو", "تاکه‌شی"], f: ["توموئه", "هانزو", "ماساکو", "یودو"], l: ["تاکدا", "اوئه‌سوگی", "هوجو", "شیمازو", "داته", "موری", "آشی‌کاگا"] }
  };
  var TRAITS = [
    ["captain", "کاپیتانی", "common", "prince"],
    ["axe", "تبر", "common", "warrior|soldier"],
    ["dual", "دو شمشیر", "common", "prince|warrior|soldier"],
    ["sword", "شمشیر", "common", "prince|warrior|soldier"],
    ["mbow", "کمان مغولی", "rare", "archer"],
    ["pbow", "کمان پارتی", "common", "archer"],
    ["jbow", "کمان ژاپنی", "common", "archer"],
    ["rbow", "کمان رومی", "common", "archer"],
    ["fbow", "کمان پارسی", "common", "archer"],
    ["spear", "نیزه رومی", "common", "prince|warrior|soldier"],
    ["glad", "کلاه‌خود گلادیاتور", "rare", "prince|warrior|soldier"],
    ["mace", "گرز پارسی", "rare", "prince|warrior|soldier"],
    ["farrow", "تیر آتشین", "fire", "archer"],
    ["fsword", "شمشیر آتشین", "fire", "prince|warrior|soldier"],
    ["faxe", "تبر آتشین", "fire", "warrior|soldier"],
    ["shield", "سپر رومی", "common", "prince|warrior|soldier"],
    ["phelm", "کلاه‌خود پارسی", "common", "prince|warrior|soldier"],
    ["mhelm", "کلاه‌خود مغول", "common", "prince|warrior|soldier"],
    ["katana", "کاتانا ژاپنی", "rare", "prince|warrior|soldier"],
    ["paxe", "تبر پارسی", "common", "warrior|soldier"],
    ["vaxe", "تبر وایکینگی", "rare", "warrior|soldier"]
  ];
  var PRICE = [[210, 15], [300, 35], [400, 75], [470, 105], [500, 135], [600, 225], [700, 355], [800, 555], [900, 805], [1000, 1205]];
  var GEMS = [[470, 50], [500, 70], [600, 120], [700, 200], [800, 320], [900, 500], [1000, 750]];
  var CASTLE = [null, { daily: 160, gems: 6, cost: 0 }, { daily: 280, gems: 10, cost: 1200 }, { daily: 980, gems: 18, cost: 7500 }, { daily: 1800, gems: 30, cost: 20000 }, { daily: 3200, gems: 50, cost: 48000 }];
  var FIELD = [null, { cap: 4, cost: 490 }, { cap: 5, cost: 860 }, { cap: 6, cost: 1560 }, { cap: 8, cost: 3060 }, { cap: 10, cost: 6060 }];
  var DIVNAME = ["", "میدان افسانه‌ها", "میدان جنگ، دسته اول", "میدان جنگ، دسته دوم", "میدان جنگ، دسته سوم", "میدان جنگ، دسته چهارم", "میدان جنگ، دسته پنجم"];
  var DB = { users: [], saves: {}, names: [], nextId: 1, session: "" };
  var S = null, audio = null, playing = false;

  function loadDB() {
    var raw = "";
    try { raw = window.AndroidBridge ? AndroidBridge.load() || "" : localStorage.getItem("nabard") || ""; } catch (e) {}
    if (raw) { try { DB = JSON.parse(raw); } catch (e2) {} }
    DB.users = DB.users || []; DB.saves = DB.saves || {}; DB.names = DB.names || []; DB.nextId = DB.nextId || 1;
  }
  function save() {
    if (S && S.user) DB.saves[S.user.username] = S;
    var text = JSON.stringify(DB);
    try { if (window.AndroidBridge) AndroidBridge.save(text); else localStorage.setItem("nabard", text); } catch (e) {}
  }
  function now() { return Date.now() + ((S && S.clock) || 0); }
  function fa(n) { return String(Math.round(n * 10) / 10).replace(/\d/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[d]; }); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]; }); }
  function hash(s) { var h = 5381, i; for (i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h; }
  function uid() { DB.nextId += 1; return "w" + DB.nextId; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function sfx(kind) {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        audio = audio || new Ctx();
        if (audio.state === "suspended") audio.resume();
        var map = { click: [520, 0.04], buy: [660, 0.12], win: [784, 0.22], lose: [160, 0.25], alert: [880, 0.08] };
        var spec = map[kind] || map.click;
        var o = audio.createOscillator(), g = audio.createGain();
        o.type = kind === "lose" ? "sawtooth" : "sine";
        o.frequency.value = spec[0]; g.gain.value = 0.05;
        o.connect(g); g.connect(audio.destination); o.start(); o.stop(audio.currentTime + spec[1]);
      }
    } catch (e) {}
    try { if (window.AndroidBridge) AndroidBridge.haptic(kind === "win" ? 40 : 16); } catch (e2) {}
  }
  function toast(t) { S.toast = t; }
  function note(type, text, tab) {
    S.notes = S.notes || [];
    S.settings = S.settings || {};
    if (S.settings[type] === false) return;
    S.notes.unshift({ type: type, text: text, tab: tab || "home", t: now(), read: false });
    S.notes = S.notes.slice(0, 40);
  }
  function traitOf(id) { var i; for (i = 0; i < TRAITS.length; i++) if (TRAITS[i][0] === id) return TRAITS[i]; return TRAITS[3]; }
  function traitsFor(cls, rarity) {
    return TRAITS.filter(function (t) { return t[3].indexOf(cls) >= 0 && (!rarity || t[2] === rarity); });
  }
  function rating(w) { var s = w.stats, n = 0, k; for (k in s) n += s[k]; return n; }
  function ageOf(w) { return w.age + Math.floor((now() - w.born) / (7 * DAY)); }
  function injured(w) { return !!(w.hurtUntil && w.hurtUntil > now()); }
  function eMul(e) { if (e < 50) return 0; if (e < 60) return 0.8; if (e < 80) return 0.95; return 1; }
  function ageMods(w) {
    var y = ageOf(w) - 40;
    if (y <= 0) return { speed: 1, atk: 1, def: 1, hp: 1 };
    return { speed: Math.max(0.35, 0.7 - 0.05 * y), atk: Math.pow(0.97, y), def: Math.pow(0.97, y), hp: Math.pow(0.96, y) };
  }
  function lerpPrice(table, score, grow) {
    if (score <= table[0][0]) return table[0][1];
    if (score >= 1000) return Math.round(table[table.length - 1][1] * Math.pow(grow, (score - 1000) / 100));
    var i, a, b, t;
    for (i = 0; i < table.length - 1; i++) {
      a = table[i]; b = table[i + 1];
      if (score >= a[0] && score <= b[0]) { t = (score - a[0]) / (b[0] - a[0]); return Math.round(a[1] + (b[1] - a[1]) * t); }
    }
    return table[0][1];
  }
  function ageCoef(age) { if (age <= 25) return 1.2; if (age <= 35) return 1; if (age <= 40) return 0.7; return 0.3; }
  function coinPrice(w) { return Math.max(15, Math.round(lerpPrice(PRICE, rating(w), 1.8) * ageCoef(ageOf(w)))); }
  function gemPrice(w) { return Math.max(50, lerpPrice(GEMS, rating(w), 1.6)); }
  function isFire(w) { return traitOf(w.trait)[2] === "fire"; }
  function enClass(e) { if (e >= 80) return "g"; if (e >= 60) return "y"; if (e >= 50) return "o"; return "r"; }
  function left(t) { var s = Math.max(0, t - now()), h = Math.floor(s / HOUR), m = Math.floor((s % HOUR) / 60000); return fa(h) + " ساعت و " + fa(m) + " دقیقه"; }
  function uniqueName(culture, female) {
    var pool = NAMES[culture], first = pick(female ? pool.f : pool.m), last = pick(pool.l), suf = ["", "ی", "ه", "یه", "هی", "وند"], i, full;
    for (i = 0; i < suf.length; i++) { full = first + " " + last + suf[i]; if (DB.names.indexOf(full) < 0) { DB.names.push(full); return { first: first, last: last + suf[i], full: full }; } }
    full = first + " " + last + "یان" + DB.nextId;
    DB.names.push(full); return { first: first, last: last + "یان", full: full };
  }
  function makeWarrior(opts) {
    opts = opts || {};
    var cls = opts.cls || pick(["prince", "warrior", "soldier", "archer"]);
    var cultures = ["persian", "mongol", "roman", "japanese"];
    var culture = opts.culture || pick(cultures);
    var female = opts.female != null ? opts.female : Math.random() < 0.13;
    var nm = uniqueName(culture, female);
    var target = opts.rating || ri(280, 420);
    var base = Math.round(target / 7), keys = ["speed", "position", "defense", "agility", "power", "weapon", "special"], stats = {}, sum = 0, i;
    for (i = 0; i < keys.length; i++) { stats[keys[i]] = Math.max(15, base + ri(-4, 4)); sum += stats[keys[i]]; }
    stats.power = Math.max(15, stats.power + (target - sum));
    var bag = traitsFor(cls);
    if (opts.fire) bag = traitsFor(cls, "fire");
    if (!bag.length) bag = traitsFor(cls);
    var face = { skin: ri(0, 5), eye: ri(0, 4), hair: ri(0, 5), style: ri(0, female ? 4 : 8), shape: ri(0, 5), beard: female ? 0 : ri(0, 4), scar: ri(0, 3), paint: culture === "mongol" ? ri(0, 1) : 0 };
    return { id: uid(), first: nm.first, last: nm.last, name: nm.full, cls: cls, culture: culture, female: female, age: opts.age || ri(19, 21), born: now(), stats: stats, trait: pick(bag)[0], energy: ri(78, 100), face: face, hurtUntil: 0, kills: 0, nextTrain: 0 };
  }
  function faceSvg(w, size) {
    var skins = ["#f3d2b5", "#e0b08a", "#c68642", "#8d5524", "#6b3e26", "#4a3728"];
    var eyes = ["#3b2a1a", "#6b8f4e", "#2f5d8c", "#7a4b2e", "#111111"];
    var hairs = ["#1a1a1a", "#4a3422", "#c2a15a", "#8b3a2f", "#9aa0a6", "#efe8dc"];
    var f = w.face, skin = skins[f.skin] || skins[0], hair = hairs[f.hair] || hairs[0];
    var rx = [26, 24, 28, 22, 27, 23][f.shape] || 26;
    var beard = f.beard ? '<path d="M28 46 Q40 62 52 46 Q46 58 40 58 Q34 58 28 46" fill="' + hair + '"/>' : "";
    var scar = f.scar ? '<path d="M48 30 L58 38" stroke="#7a3030" stroke-width="2"/>' : "";
    var paint = f.paint ? '<path d="M24 38 H56" stroke="#8d1d2c" stroke-width="3"/>' : "";
    var helm = w.culture === "japanese" ? "#3a3f4a" : w.culture === "roman" ? "#b9c0c8" : w.culture === "mongol" ? "#6b4423" : "#8a6230";
    return '<svg class="facebox" viewBox="0 0 80 80" width="' + size + '" height="' + size + '"><ellipse cx="40" cy="46" rx="' + rx + '" ry="30" fill="' + skin + '"/><path d="M18 40 Q40 8 62 40 Q50 18 40 16 Q30 18 18 40" fill="' + hair + '"/><circle cx="32" cy="42" r="' + (w.female ? 4 : 3) + '" fill="#fff"/><circle cx="48" cy="42" r="' + (w.female ? 4 : 3) + '" fill="#fff"/><circle cx="32" cy="42" r="1.6" fill="' + eyes[f.eye] + '"/><circle cx="48" cy="42" r="1.6" fill="' + eyes[f.eye] + '"/><path d="M36 54 Q40 58 44 54" stroke="#6b3a3a" fill="none"/><path d="M22 28 H58 L54 18 H26 Z" fill="' + helm + '"/>' + beard + scar + paint + "</svg>";
  }
  function neginSvg() {
    return '<svg class="negin" viewBox="0 0 120 160"><ellipse cx="60" cy="58" rx="28" ry="34" fill="#f2c7b0"/><path d="M20 70 Q60 4 100 70 Q80 20 60 16 Q40 20 20 70" fill="#b42318"/><circle cx="48" cy="58" r="6" fill="#d8ecff"/><circle cx="72" cy="58" r="6" fill="#d8ecff"/><circle cx="48" cy="58" r="2.4" fill="#1d4e89"/><circle cx="72" cy="58" r="2.4" fill="#1d4e89"/><path d="M52 74 Q60 80 68 74" stroke="#c4493a" stroke-width="2" fill="none"/><path d="M38 96 Q60 120 82 96 L90 150 H30 Z" fill="#1a3350"/><path d="M48 96 H72 L68 150 H52 Z" fill="#e0b15a"/></svg>';
  }
  function flagSvg(i) {
    var colors = [["#8d1d2c", "#c9a227"], ["#1d4e89", "#e8c872"], ["#0e3b2e", "#d4a24c"], ["#3d2b1f", "#efe8dc"], ["#4a1c1c", "#e0b15a"], ["#142033", "#9fb4c9"], ["#6b2d5b", "#e8c872"], ["#1f3d2b", "#f2efe4"]];
    var c = colors[i % 8];
    return '<svg class="flag" viewBox="0 0 60 40"><rect width="60" height="40" fill="' + c[0] + '"/><rect x="8" y="6" width="18" height="28" fill="' + c[1] + '"/><circle cx="17" cy="20" r="5" fill="' + c[0] + '"/></svg>';
  }
  function showFlag() { return S.custom ? '<img class="flag" alt="پرچم قبیله" src="' + esc(S.custom) + '"/>' : flagSvg(S.flag || 0); }
  function powerOf(w, tac) {
    if (!w || injured(w) || w.energy < 50) return 0;
    var a = ageMods(w), s = w.stats;
    var core = s.speed * a.speed + s.position + s.defense * a.def + s.agility + s.power * a.atk + s.weapon * a.atk + s.special;
    return core * eMul(w.energy) * tac;
  }
  function tacMul(a, b) { if (BEATS[a].indexOf(b) >= 0) return 1.15; if (BEATS[b].indexOf(a) >= 0) return 0.85; return 1; }
  function lineupUnits(list) {
    var out = [], i, w;
    for (i = 0; i < list.length; i++) { w = list[i]; if (w && !injured(w) && w.energy >= 50) out.push(w); }
    return out;
  }
  function simulate(listA, listB, tacA, tacB, seed) {
    var rnd = mulberry(seed);
    var swingA = 0.95 + rnd() * 0.1, swingB = 0.95 + rnd() * 0.1;
    var mA = tacMul(tacA, tacB), mB = tacMul(tacB, tacA);
    function side(list, mul, swing) {
      var arr = [], i, w, a;
      for (i = 0; i < list.length; i++) {
        w = list[i]; if (!w) continue;
        a = ageMods(w);
        arr.push({ w: w, name: w.name, cls: CLS[w.cls], max: Math.round((80 + w.stats.defense) * a.hp), hp: Math.round((80 + w.stats.defense) * a.hp), mul: mul, swing: swing, alive: !injured(w) && w.energy >= 50, kills: 0 });
      }
      return arr;
    }
    var A = side(listA, mA, swingA), B = side(listB, mB, swingB);
    var events = [], round, order, i, att, foes, target, dmg, living;
    function alive(arr) { var n = 0, k; for (k = 0; k < arr.length; k++) if (arr[k].alive && arr[k].hp > 0) n++; return n; }
    for (round = 0; round < 6 && alive(A) && alive(B); round++) {
      order = A.concat(B).filter(function (f) { return f.alive && f.hp > 0; }).sort(function (x, y) { return y.w.stats.speed - x.w.stats.speed; });
      for (i = 0; i < order.length; i++) {
        att = order[i]; if (att.hp <= 0) continue;
        foes = (A.indexOf(att) >= 0 ? B : A).filter(function (f) { return f.alive && f.hp > 0; });
        if (!foes.length) break;
        target = foes[Math.floor(rnd() * foes.length)];
        dmg = Math.max(4, Math.round(((att.w.stats.power + att.w.stats.weapon + att.w.stats.special * 0.6) * eMul(att.w.energy) * att.mul * att.swing) / (target.w.stats.defense * ageMods(target.w).def * 0.45 + 28)));
        target.hp = Math.max(0, target.hp - dmg);
        events.push(att.name + " به " + target.name + " ضربه زد. آسیب: " + fa(dmg));
        if (target.hp <= 0) { att.kills++; events.push(target.name + " از میدان خارج شد."); }
        if (events.length > 28) break;
      }
    }
    function hpSum(arr) { var n = 0, k; for (k = 0; k < arr.length; k++) if (arr[k].alive) n += arr[k].hp; return n; }
    function kills(arr) { var n = 0, k; for (k = 0; k < arr.length; k++) n += arr[k].kills; return n; }
    var ka = kills(A), kb = kills(B), ha = hpSum(A), hb = hpSum(B), result = "draw";
    if (ka > kb || (ka === kb && ha > hb)) result = "a";
    else if (kb > ka || (ka === kb && hb > ha)) result = "b";
    var baseA = 0, baseB = 0, lowA = 0, lowB = 0;
    A.forEach(function (f) { baseA += rating(f.w); if (!f.alive) lowA++; });
    B.forEach(function (f) { baseB += rating(f.w); if (!f.alive) lowB++; });
    return { result: result, killsA: ka, killsB: kb, events: events, A: A, B: B, swingA: swingA, swingB: swingB, mA: mA, mB: mB, baseA: baseA, baseB: baseB, lowA: lowA, lowB: lowB };
  }
  function mulberry(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function myWarriors() { return S.warriors; }
  function byId(id) { var i; for (i = 0; i < S.warriors.length; i++) if (S.warriors[i].id === id) return S.warriors[i]; return null; }
  function teamBy(id) { var i; for (i = 0; i < S.teams.length; i++) if (S.teams[i].id === id) return S.teams[i]; return null; }
  function playerLine() { return S.lineup.map(byId); }
  function npcLine(team) { return team.lineup.map(function (id) { var i; for (i = 0; i < team.warriors.length; i++) if (team.warriors[i].id === id) return team.warriors[i]; return null; }); }
  function autoLine(ws) {
    var used = {}, out = [], i, w;
    for (i = 0; i < SLOTS.length; i++) {
      w = null;
      ws.forEach(function (x) { if (!w && x.cls === SLOTS[i] && !used[x.id] && x.energy >= 50 && !injured(x)) w = x; });
      if (w) { used[w.id] = 1; out.push(w.id); } else out.push(null);
    }
    return out;
  }
  function circle(ids) {
    var arr = ids.slice(), rounds = [], r, pairs, i, tail;
    for (r = 0; r < arr.length - 1; r++) {
      pairs = [];
      for (i = 0; i < arr.length / 2; i++) pairs.push([arr[i], arr[arr.length - 1 - i]]);
      rounds.push(pairs);
      tail = arr.pop(); arr.splice(1, 0, tail);
    }
    return rounds;
  }
  function buildMatches() {
    var ids = S.teams.map(function (t) { return t.id; });
    var rounds = circle(ids), away = rounds.map(function (r) { return r.map(function (p) { return [p[1], p[0]]; }); });
    var all = rounds.concat(away), time = now() + 2 * HOUR, matches = [], i, gap;
    for (i = 0; i < all.length; i++) {
      if (i) { gap = (2 + (i % 3)) * HOUR; time += gap; }
      all[i].forEach(function (p) { matches.push({ id: uid(), t: time, home: p[0], away: p[1], played: false }); });
    }
    return matches;
  }
  function emptyTable() {
    var table = {}, i;
    for (i = 0; i < S.teams.length; i++) table[S.teams[i].id] = { pts: 0, gf: 0, ga: 0, w: 0, d: 0, l: 0 };
    return table;
  }
  function newSeason(trial) {
    S.season = { trial: trial, start: now(), end: now() + (trial ? 3 : 7) * DAY, advance: 0, matches: buildMatches(), table: emptyTable() };
    S.division = trial ? 0 : (S.division || 6);
  }
  function makeNpc(name, ai) {
    var team = { id: uid(), name: name, ai: ai, flag: ri(0, 7), tactic: ri(0, 4), coins: ri(2000, 7000), warriors: [] };
    var n = ai === "mid" ? 500 : ai === "weak" ? 340 : 250, i, w;
    for (i = 0; i < 12; i++) { w = makeWarrior({ rating: n + ri(-40, 40), cls: SLOTS[i % 9] }); team.warriors.push(w); }
    team.lineup = autoLine(team.warriors);
    return team;
  }
  function createWorld() {
    var fixed = [makeWarrior({ cls: "prince", rating: ri(550, 620) }), makeWarrior({ cls: "warrior" }), makeWarrior({ cls: "warrior" })];
    var i;
    for (i = 0; i < 3; i++) fixed.push(makeWarrior({ cls: "soldier" }));
    for (i = 0; i < 3; i++) fixed.push(makeWarrior({ cls: "archer" }));
    for (i = 0; i < 6; i++) fixed.push(makeWarrior({}));
    S.warriors = fixed;
    S.lineup = autoLine(fixed);
    S.coins = 1000; S.gems = 0; S.tactic = 0; S.division = 0;
    S.castle = { level: 1, until: 0, next: now() + 6 * HOUR, coins: 0, gems: 0 };
    S.training = { level: 0, until: 0, ids: [] };
    S.teams = [{ id: "me", name: S.tribe }];
    var strong = ["جنگجویان غرب", "جنگجویان شرق", "جنگجویان شمال", "جنگجویان جنوب"];
    for (i = 0; i < 4; i++) S.teams.push(makeNpc(strong[i], i < 2 ? "mid" : "weak"));
    for (i = 0; i < 5; i++) S.teams.push(makeNpc("قبیله مهمان " + ri(100000, 999999), "very"));
    S.market = { at: now(), items: [], listings: [] };
    refreshMarket();
    S.feed = []; S.notes = []; S.friends = []; S.inbox = []; S.history = []; S.friendly = [];
    S.settings = {}; S.clock = 0; S.seen = now(); S.energyBank = 0; S.feedOpen = false;
    newSeason(true);
    S.step = 2; S.screen = "onboard";
  }
  function refreshMarket() {
    S.market.at = now(); S.market.items = [];
    var i, w, fire;
    for (i = 0; i < 8; i++) {
      fire = Math.random() < 0.08;
      w = makeWarrior({ fire: fire, rating: fire ? ri(500, 760) : ri(300, 640) });
      w.ask = isFire(w) ? Math.round(gemPrice(w) * 1.3 * (0.9 + Math.random() * 0.2)) : Math.round(coinPrice(w) * 1.3 * (0.9 + Math.random() * 0.2));
      S.market.items.push(w);
    }
  }
  function ranked() {
    return S.teams.map(function (t) {
      var row = S.season.table[t.id];
      return { id: t.id, name: t.name, pts: row.pts, gf: row.gf, ga: row.ga, diff: row.gf - row.ga, w: row.w };
    }).sort(function (a, b) { return b.pts - a.pts || b.diff - a.diff || b.w - a.w; });
  }
  function myRank() { var rows = ranked(), i; for (i = 0; i < rows.length; i++) if (rows[i].id === "me") return i + 1; return 10; }
  function addScore(id, gf, ga) {
    var row = S.season.table[id];
    row.gf += gf; row.ga += ga;
    if (gf > ga) { row.pts += 3; row.w += 1; }
    else if (gf < ga) row.l += 1;
    else { row.pts += 1; row.d += 1; }
  }
  function rewardCoins(result, opp, mine) {
    var ratio = opp / Math.max(1, mine);
    if (result === "win") return Math.max(120, Math.min(300, Math.round(120 + 180 * Math.min(ratio, 1))));
    if (result === "draw") return Math.max(70, Math.min(150, Math.round(70 + 80 * Math.min(ratio, 1))));
    return Math.max(30, Math.min(60, Math.round(30 + 30 * Math.min(ratio, 1))));
  }
  function applyOfficial(m, sim) {
    m.played = true;
    addScore(m.home, sim.killsA, sim.killsB);
    addScore(m.away, sim.killsB, sim.killsA);
    var player = m.home === "me" || m.away === "me";
    if (!player) return null;
    var win = (m.home === "me" && sim.result === "a") || (m.away === "me" && sim.result === "b");
    var draw = sim.result === "draw";
    var mine = m.home === "me" ? sim.baseA : sim.baseB;
    var opp = m.home === "me" ? sim.baseB : sim.baseA;
    var coins = rewardCoins(win ? "win" : draw ? "draw" : "loss", opp, mine);
    S.coins += coins;
    var fought = m.home === "me" ? sim.A : sim.B;
    fought.forEach(function (f) {
      if (!f.alive) return;
      var w = byId(f.w.id); if (!w) return;
      w.energy = Math.max(0, w.energy - 12);
      w.kills += f.kills;
      if (f.hp < f.max * 0.35 && Math.random() < 0.45) {
        w.hurtUntil = now() + ri(2, 10) * HOUR;
        note("injury", w.name + " مجروح شد.", "lineup");
      }
      if (w.energy < 50) note("energy", "جنگجوی " + w.name + " انرژی‌اش زیر ۵۰ است و نمی‌تواند بجنگد. لطفاً تعویضش کن.", "lineup");
    });
    var foe = teamBy(m.home === "me" ? m.away : m.home);
    var text = (win ? "برد" : draw ? "تساوی" : "باخت") + " " + fa(m.home === "me" ? sim.killsA : sim.killsB) + "-" + fa(m.home === "me" ? sim.killsB : sim.killsA);
    var report = explain(sim, m, foe, coins, text, win);
    S.history.unshift(report); S.history = S.history.slice(0, 12);
    note("result", "نتیجه نبرد با " + foe.name + ": " + text, "home");
    return report;
  }
  function explain(sim, m, foe, coins, text, win) {
    var mineHome = !m || m.home === "me";
    var why = [
      "قدرت پایه ما: " + fa(mineHome ? sim.baseA : sim.baseB) + " و قدرت پایه حریف: " + fa(mineHome ? sim.baseB : sim.baseA),
      "اثر تاکتیک ما: " + fa(Math.round((mineHome ? sim.mA : sim.mB) * 100)) + " درصد",
      "جنگجوی زیر ۵۰ انرژی یا مجروح در ترکیب ما: " + fa(mineHome ? sim.lowA : sim.lowB),
      "نوسان شانس ما: " + fa(Math.round((mineHome ? sim.swingA : sim.swingB) * 100)) + " درصد",
      "کیل ما: " + fa(mineHome ? sim.killsA : sim.killsB),
      "جایگاه‌های خالی باعث کمتر شدن تعداد جنگجو در میدان می‌شود."
    ];
    return { foe: foe ? foe.name : "آموزشی", text: text, win: win, coins: coins, why: why, events: sim.events, t: now(), unitsA: sim.A.map(brief), unitsB: sim.B.map(brief) };
  }
  function brief(f) { return { name: f.name, cls: f.cls, hp: f.hp, max: f.max }; }
  function npcReady(team) {
    if (team.ai === "mid") {
      var opts = [], i; for (i = 0; i < 5; i++) if (BEATS[i].indexOf(S.tactic) >= 0) opts.push(i);
      team.tactic = opts.length ? pick(opts) : ri(0, 4);
    } else if (team.ai === "very") team.tactic = 0;
    else team.tactic = ri(0, 4);
  }
  function resolveDue(wantLive) {
    var due = S.season.matches.filter(function (m) { return !m.played && m.t <= now(); });
    due.sort(function (a, b) { return a.t - b.t; });
    var last = null, i, m, home, away, sim, rep;
    for (i = 0; i < due.length; i++) {
      m = due[i]; home = teamBy(m.home); away = teamBy(m.away);
      if (home.id !== "me") npcReady(home);
      if (away.id !== "me") npcReady(away);
      sim = simulate(home.id === "me" ? playerLine() : npcLine(home), away.id === "me" ? playerLine() : npcLine(away), home.id === "me" ? S.tactic : home.tactic, away.id === "me" ? S.tactic : away.tactic, hash(m.id) >>> 0);
      rep = applyOfficial(m, sim);
      if (rep) last = { report: rep, sim: sim };
    }
    if (wantLive && last && !S.live) beginLive(last.report, last.sim, false);
  }
  function beginLive(report, sim, tutorial) {
    S.live = { report: report, events: sim.events, A: sim.A.map(brief), B: sim.B.map(brief), i: 0, tutorial: tutorial };
    S.screen = "battle";
    save(); render();
  }
  function ensurePlay() {
    if (playing || !S || !S.live) return;
    playing = true;
    var id = setInterval(function () {
      if (!S || !S.live) { clearInterval(id); playing = false; return; }
      S.live.i += 1;
      if (S.live.i >= S.live.events.length) {
        clearInterval(id); playing = false;
        sfx(S.live.report.win ? "win" : "lose");
        var tutorial = S.live.tutorial, report = S.live.report;
        S.live = null; S.lastReport = report;
        if (tutorial) { S.step = 7; S.screen = "onboard"; }
        else S.screen = "report";
        save(); render(); return;
      }
      render();
    }, 700);
  }
  function finishSeason() {
    var rank = myRank(), prize = rank === 1 ? [700, 10] : rank === 2 ? [400, 5] : rank === 3 ? [200, 5] : [80, 1];
    S.coins += prize[0]; S.gems += prize[1];
    note("prize", "جایزه رتبه " + fa(rank) + ": " + fa(prize[0]) + " سکه و " + fa(prize[1]) + " الماس.", "home");
    if (S.season.trial) { S.division = 6; newSeason(false); return; }
    var d = S.division;
    if (d === 6 && rank <= 3) S.division = 5;
    else if (d === 5) S.division = rank <= 3 ? 4 : rank >= 8 ? 6 : d;
    else if (d === 4) S.division = rank <= 3 ? 3 : rank >= 8 ? 5 : d;
    else if (d === 3) S.division = rank <= 2 ? 2 : rank >= 7 ? 4 : d;
    else if (d === 2) S.division = rank <= 2 ? 1 : rank >= 7 ? 3 : d;
    newSeason(false);
  }
  function passTime(live) {
    if (!S || S.step < 100) return;
    var elapsed = now() - (S.seen || now());
    S.energyBank = (S.energyBank || 0) + (elapsed / HOUR) * 10;
    var gain = Math.floor(S.energyBank);
    if (gain > 0) { S.energyBank -= gain; S.warriors.forEach(function (w) { w.energy = Math.min(100, w.energy + gain); }); }
    S.seen = now();
    var c = S.castle, spec = CASTLE[c.level], guard = 0;
    if (c.level > 1 && c.until && now() > c.until) { c.level = 1; c.until = 0; note("warehouse", "اجاره قلعه تمام شد و قلعه به سطح ۱ برگشت.", "home"); spec = CASTLE[1]; }
    while (c.next <= now() && guard < 20) {
      guard++;
      if (c.coins >= spec.daily && c.gems >= spec.gems) { note("warehouse", "انبار قلعه پر شده و تولید متوقف شد.", "home"); break; }
      c.coins = Math.min(spec.daily, c.coins + spec.daily / 4);
      c.gems = Math.min(spec.gems, c.gems + spec.gems / 4);
      c.next += 6 * HOUR;
    }
    if (S.training.level && S.training.until && now() > S.training.until) { S.training.level = 0; S.training.until = 0; S.training.ids = []; note("rent", "اجاره میدان تمرین تمام شد.", "train"); }
    if (now() - S.market.at >= DAY) refreshMarket();
    var soon = nextMatch();
    if (soon && soon.t - now() < 15 * 60000 && !soon.warned) { soon.warned = true; note("battleSoon", "نبرد بعدی تا ۱۵ دقیقه دیگر آغاز می‌شود.", "home"); }
    if (S.training.until && S.training.until - now() < DAY && S.training.until > now() && !S.training.warned) { S.training.warned = true; note("rent", "کمتر از یک روز تا پایان اجاره میدان مانده است.", "train"); }
    resolveDue(live && !S.live);
    if (S.season && now() >= S.season.end) { resolveDue(false); finishSeason(); }
    save();
  }
  function nextMatch() {
    var list = S.season.matches.filter(function (m) { return !m.played && (m.home === "me" || m.away === "me"); });
    list.sort(function (a, b) { return a.t - b.t; });
    return list[0] || null;
  }
  function growthOf(w) { var age = ageOf(w), g = age < 22 ? 5 : age < 24 ? 4 : age < 28 ? 3 : 2; return g + S.training.level * 2; }
  function dot(tab) { return (S.notes || []).some(function (n) { return !n.read && n.tab === tab; }) ? '<i class="dot"></i>' : ""; }
  function cardW(w, extra) {
    var fire = isFire(w) ? " fire" : "";
    return '<div class="card' + fire + '">' + faceSvg(w, 54) + "<h3>" + esc(w.name) + "</h3><p class=\"muted\">کلاس: " + CLS[w.cls] + " | سن: " + fa(ageOf(w)) + " | ملیت: " + CULT[w.culture] + " | جنسیت: " + (w.female ? "زن" : "مرد") + "<br>امتیاز: " + fa(rating(w)) + " | انرژی: " + fa(w.energy) + "<br>ویژگی خاص: " + esc(traitOf(w.trait)[1]) + (isFire(w) ? " | قیمت: " + fa(w.ask || gemPrice(w)) + " الماس" : " | قیمت: " + fa(w.ask || coinPrice(w)) + " سکه") + "</p>" + (extra || "") + "</div>";
  }
  function shell(body) {
    var tabs = [["home", "خانه"], ["league", "لیگ"], ["market", "بازار"], ["train", "تمرین"], ["lineup", "ترکیب"]];
    var nav = S.step >= 100 ? '<nav class="nav">' + tabs.map(function (t) { return '<button data-act="go" data-screen="' + t[0] + '" class="' + (S.screen === t[0] ? "on" : "") + '">' + t[1] + dot(t[0]) + "</button>"; }).join("") + "</nav>" : "";
    return body + nav;
  }
  function topbar() {
    return '<div class="top"><div class="pill">سکه: ' + fa(S.coins) + '</div><div class="pill">الماس: ' + fa(S.gems) + '</div><button class="iconbtn" data-act="go" data-screen="settings" aria-label="تنظیمات">تنظیم</button><button class="iconbtn" data-act="go" data-screen="notes" aria-label="اعلان‌ها">زنگ' + dot("home") + "</button></div>";
  }
  function renderAuth() {
    var login = S && S.authMode === "login";
    return '<div class="scroll"><h1>نبرد قبایل</h1><p class="muted">استودیو D&A Studio</p><div class="card"><h2>' + (login ? "ورود" : "ثبت‌نام") + '</h2>' +
      (login ? "" : '<label>ایمیل</label><input id="email" type="email"/>') +
      '<label>نام کاربری</label><input id="user"/>' +
      '<label>رمز عبور</label><input id="pass" type="password"/>' +
      (S && S.err ? '<div class="err">' + esc(S.err) + "</div>" : "") +
      '<button class="btn" data-act="' + (login ? "login" : "register") + '">' + (login ? "ورود" : "ساخت حساب") + "</button>" +
      '<p><button class="btn alt" data-act="authmode">' + (login ? "حساب تازه" : "اکانت دارم، ورود") + "</button></p></div></div>";
  }
  function renderOnboard() {
    var step = S.step;
    var box = neginSvg();
    var body = "";
    if (step === 0) body = '<p>سلام من نگین هستم دستیار شما!! سرورم الان قراره قبیله خودتون رو بسازید و اینجا برای قبیله اسم و پرچم یا نماد انتخاب کنید. راستی می‌تونید از گالری نماد یا پرچم مورد نظرتون رو اضافه کنید</p><label>نام قبیله</label><input id="tribe" value="' + esc(S.tribe || "") + '"/>';
    else if (step === 1) {
      body = "<p>پرچم و نماد را انتخاب کنید.</p><div class=\"row\">" + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<button class="iconbtn" data-act="flag" data-i="' + i + '">' + flagSvg(i) + "</button>"; }).join("") + '</div><button class="btn alt" data-act="pickfile">انتخاب از گالری</button><input id="up" type="file" accept="image/*" hidden/>' + showFlag();
    } else if (step === 2) body = "<p>این ۱۵ جنگجوی اولیه شما هستند. یکی از شاهزاده‌ها امتیاز بالاتری دارد.</p>" + S.warriors.slice(0, 4).map(function (w) { return cardW(w, '<button class="btn alt" data-act="profile" data-id="' + w.id + '">مشاهده</button>'); }).join("");
    else if (step === 3) body = "<p>چهار کلاس: شاهزاده، جنگجو، سرباز و کماندار. شاهزاده رهبر آرایش است، اما به‌تنهایی قوی‌تر نیست.</p>";
    else if (step === 4) body = "<p>ترکیب ۹ نفره است: ۱ شاهزاده، ۲ جنگجو، ۳ سرباز و ۳ کماندار.</p>";
    else if (step === 5) body = "<p>یک تاکتیک انتخاب کنید. هر تاکتیک دو تاکتیک را می‌برد و از دو تاکتیک می‌بازد.</p>" + TACTICS.map(function (t, i) { return '<button class="btn alt" data-act="tactic" data-i="' + i + '">' + t[0] + "</button>"; }).join("");
    else if (step === 6) body = '<p>نبرد آموزشی با هوش مصنوعی، بدون اثر روی لیگ و انرژی.</p><button class="btn" data-act="tutorial">شروع نبرد آموزشی</button>';
    else if (step === 7) body = "<p>گزارش «چرا این نتیجه؟» قدرت، تاکتیک، انرژی، شانس، مجروحیت و ترکیب را توضیح می‌دهد.</p>" + (S.lastReport ? S.lastReport.why.map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") : "");
    else if (step === 8) body = "<p>با ۱۰۰۰ سکه و قلعه سطح ۱ شروع می‌کنید. الماس از قلعه، صندوق لیگ و نبرد دوستانه می‌آید.</p>";
    else if (step === 9) body = "<p>تمرین رایگان است، ولی اول باید میدان تمرین را اجاره کنید. هر سطح میدان به رشد آمار اضافه می‌کند.</p>";
    else body = "<p>لیگ آزمایشی سه روزه آغاز شد. نبردها خودکار و با فاصله ۲ تا ۴ ساعت برگزار می‌شوند. در این لیگ سه بار می‌توانید زمان را یک ساعت جلو ببرید.</p>";
    return '<div class="scroll"><div class="card">' + box + body + (S.err ? '<div class="err">' + esc(S.err) + "</div>" : "") + '<div class="row"><button class="btn" data-act="next">ادامه</button><button class="btn alt" data-act="skip">رد کردن آموزش</button></div></div></div>';
  }
  function renderHome() {
    var nxt = nextMatch(), foe = nxt ? teamBy(nxt.home === "me" ? nxt.away : nxt.home) : null;
    var tired = S.lineup.map(byId).filter(function (w) { return w && w.energy < 50; }).length;
    var avg = Math.round(S.warriors.reduce(function (s, w) { return s + w.energy; }, 0) / Math.max(1, S.warriors.length));
    var row = S.season.table.me;
    var recent = S.history.slice(0, 5).map(function (h) { return '<button class="btn alt" data-act="report" data-t="' + h.t + '">' + esc(h.foe) + " | " + esc(h.text) + "</button>"; }).join("");
    var feed = S.feedOpen ? S.feed.slice(0, 8).map(function (f) { return "<p>" + esc(f.text) + "</p>"; }).join("") : "<p class=\"muted\">فید بسته است.</p>";
    return topbar() + '<div class="scroll">' + (S.toast ? '<div class="toast">' + esc(S.toast) + "</div>" : "") +
      '<div class="card"><h2>' + esc(S.tribe) + "</h2>" + showFlag() + "<p>سطح لیگ: " + (S.season.trial ? "لیگ آزمایشی" : DIVNAME[S.division]) + '</p><button class="btn alt" data-act="go" data-screen="profiletribe">مشاهده پروفایل</button></div>' +
      '<div class="card"><h3>نبرد بعدی</h3><p>حریف: ' + (foe ? esc(foe.name) : "پایان برنامه") + "</p>" + (foe ? flagSvg(foe.flag || 0) : "") + "<p>زمان باقی‌مانده: " + (nxt ? left(nxt.t) : "ندارد") + "</p><p>تاکتیک: " + TACTICS[S.tactic][0] + '</p><button class="btn alt" data-act="go" data-screen="league">مشاهده</button></div>' +
      '<div class="grid2"><div class="card"><h3>قلعه</h3><p>سطح قلعه: ' + fa(S.castle.level) + "</p><p>مالیات آماده: " + fa(Math.floor(S.castle.coins)) + ' سکه</p><button class="btn" data-act="collect">دریافت</button><button class="btn alt" data-act="go" data-screen="castle">جزئیات</button></div>' +
      '<div class="card"><h3>میدان تمرین</h3><p>سطح میدان: ' + fa(S.training.level || 0) + "</p><p>روزهای باقی‌مانده اجاره: " + (S.training.until > now() ? fa(Math.ceil((S.training.until - now()) / DAY)) : "۰") + "</p><p>وضعیت: " + (S.training.level ? "فعال" : "غیرفعال") + '</p><button class="btn" data-act="go" data-screen="train">باز کردن</button></div></div>' +
      '<div class="grid2"><div class="card"><h3>جایگاه در لیگ</h3><p>رتبه: ' + fa(myRank()) + "</p><p>امتیاز: " + fa(row.pts) + '</p><button class="btn alt" data-act="go" data-screen="league">مشاهده جدول</button></div>' +
      '<div class="card"><h3>انرژی تیم</h3><p>میانگین انرژی: ' + fa(avg) + "</p><p>جنگجویان خسته: " + fa(tired) + '</p><button class="btn" data-act="boost">افزایش انرژی، ۱۰ الماس</button></div></div>' +
      '<div class="grid2"><button class="diamond" data-act="go" data-screen="market"><span><b>بازار</b><br>بازارچه تاریخی جنگجو</span></button><button class="diamond" data-act="go" data-screen="lineup"><span><b>ترکیب</b><br>تخته تاکتیک جنگی</span></button></div>' +
      '<div class="card"><h3>فید نقل‌وانتقالات</h3>' + feed + '<button class="btn alt" data-act="feed">' + (S.feedOpen ? "بستن" : "باز کردن") + '</button></div>' +
      '<div class="card"><h3>بازی‌های اخیر</h3>' + (recent || "<p>هنوز نبردی ثبت نشده است.</p>") + "</div></div>";
  }
  function renderLeague() {
    var rows = ranked().map(function (r, i) { return "<p>" + (i === 0 ? "جام طلایی" : i === 1 ? "جام نقره‌ای" : "رتبه " + fa(i + 1)) + " | " + esc(r.name) + " | امتیاز: " + fa(r.pts) + " | تفاضل: " + fa(r.diff) + " | برد: " + fa(r.w) + "</p>"; }).join("");
    var glory = S.warriors.slice().sort(function (a, b) { return b.kills - a.kills; })[0];
    var btn = S.season.trial ? '<button class="btn" data-act="advance" ' + (S.season.advance >= 3 ? "disabled" : "") + ">جلو بردن زمان (" + fa(S.season.advance) + " از ۳)</button>" : '<button class="btn" data-act="prizes">جوایز قهرمان</button>';
    return topbar() + '<div class="scroll"><div class="card"><h2>' + (S.season.trial ? "لیگ آزمایشی" : DIVNAME[S.division]) + "</h2><p>پایان فصل: " + left(S.season.end) + "</p>" + btn + rows + "<p>افتخار قبیله: " + (glory ? esc(glory.name) + " | کیل: " + fa(glory.kills) : "هنوز کیلی ثبت نشده") + "</p></div>" + (S.modal === "prizes" ? '<div class="modal"><div class="panel"><h2>صندوق قهرمان</h2><p>رتبه اول: ۷۰۰ سکه و ۱۰ الماس</p><p>رتبه دوم: ۴۰۰ سکه و ۵ الماس</p><p>رتبه سوم: ۲۰۰ سکه و ۵ الماس</p><p>بقیه: ۸۰ سکه و ۱ الماس</p><button class="btn" data-act="close">بستن</button></div></div>' : "") + "</div>";
  }
  function marketList() {
    var f = S.filters || {};
    var pool = [];
    S.market.items.forEach(function (w) { pool.push({ w: w, kind: "game", seller: "بازار بازی" }); });
    S.market.listings.forEach(function (l) { var w = l.kind === "player" ? byId(l.id) : l.warrior; if (w) pool.push({ w: w, kind: l.kind, seller: l.seller, id: l.id, ask: l.ask }); });
    pool = pool.filter(function (item) {
      var w = item.w, price = item.ask || w.ask || (isFire(w) ? gemPrice(w) : coinPrice(w));
      if (f.cls && w.cls !== f.cls) return false;
      if (f.rarity && traitOf(w.trait)[2] !== f.rarity) return false;
      if (f.trait && w.trait !== f.trait) return false;
      if (f.market === "game" && item.kind !== "game") return false;
      if (f.market === "player" && item.kind === "game") return false;
      if (f.minScore && rating(w) < +f.minScore) return false;
      if (f.maxScore && rating(w) > +f.maxScore) return false;
      if (f.minAge && ageOf(w) < +f.minAge) return false;
      if (f.maxAge && ageOf(w) > +f.maxAge) return false;
      if (f.minPrice && price < +f.minPrice) return false;
      if (f.maxPrice && price > +f.maxPrice) return false;
      if (f.minEnergy && w.energy < +f.minEnergy) return false;
      if (f.maxEnergy && w.energy > +f.maxEnergy) return false;
      return true;
    });
    var sort = f.sort || "new";
    pool.sort(function (a, b) {
      var pa = a.ask || a.w.ask || coinPrice(a.w), pb = b.ask || b.w.ask || coinPrice(b.w);
      if (sort === "score-asc") return rating(a.w) - rating(b.w);
      if (sort === "score-desc") return rating(b.w) - rating(a.w);
      if (sort === "price-asc") return pa - pb;
      if (sort === "price-desc") return pb - pa;
      if (sort === "age-asc") return ageOf(a.w) - ageOf(b.w);
      if (sort === "age-desc") return ageOf(b.w) - ageOf(a.w);
      return 0;
    });
    return pool;
  }
  function renderMarket() {
    var f = S.filters || {};
    var list = marketList();
    var cards = list.length ? list.map(function (item) {
      var w = item.w;
      return cardW(w, '<p>فروشنده: ' + esc(item.seller) + '</p><button class="btn alt" data-act="profile" data-id="' + w.id + '" data-kind="' + item.kind + '">مشاهده</button><button class="btn" data-act="buy" data-id="' + w.id + '" data-kind="' + item.kind + '">خرید</button>');
    }).join("") : "<p>جنگجویی با این فیلتر پیدا نشد.</p>";
    var mine = S.warriors.filter(function (w) { return S.lineup.indexOf(w.id) < 0; }).map(function (w) {
      return '<button class="btn alt" data-act="sell" data-id="' + w.id + '">فروش ' + esc(w.name) + " | قیمت: " + fa(isFire(w) ? gemPrice(w) : coinPrice(w)) + "</button>";
    }).join("");
    return topbar() + '<div class="scroll"><div class="card"><h2>بازار</h2><form data-form="filter"><label>کلاس</label><select name="cls"><option value="">همه</option><option value="prince">شاهزاده</option><option value="warrior">جنگجو</option><option value="soldier">سرباز</option><option value="archer">کماندار</option></select><label>کمیابی</label><select name="rarity"><option value="">همه</option><option value="common">عادی</option><option value="rare">کمیاب</option><option value="fire">آتشین</option></select><label>بازار</label><select name="market"><option value="all">هر دو</option><option value="game">بازار بازی</option><option value="player">بازیکنان</option></select><label>مرتب‌سازی</label><select name="sort"><option value="new">تازه‌ترین</option><option value="score-desc">امتیاز نزولی</option><option value="score-asc">امتیاز صعودی</option><option value="price-asc">قیمت صعودی</option><option value="price-desc">قیمت نزولی</option><option value="age-asc">سن صعودی</option><option value="age-desc">سن نزولی</option></select><label>حداقل امتیاز</label><input name="minScore"/><label>حداکثر امتیاز</label><input name="maxScore"/><label>حداقل سن</label><input name="minAge"/><label>حداکثر سن</label><input name="maxAge"/><label>حداقل قیمت</label><input name="minPrice"/><label>حداکثر قیمت</label><input name="maxPrice"/><label>حداقل انرژی</label><input name="minEnergy"/><label>حداکثر انرژی</label><input name="maxEnergy"/><button class="btn" type="submit">اعمال فیلتر</button></form></div>' + cards + '<div class="card"><h3>فروش جنگجوی خودتان</h3><p class="muted">قیمت را سیستم حساب می‌کند. مالیات فروش ۵ درصد است.</p>' + mine + "</div></div>" + buyModal();
  }
  function buyModal() {
    if (!S.pendingBuy) return "";
    var p = S.pendingBuy;
    return '<div class="modal"><div class="panel"><h2>تأیید خرید</h2><p>' + esc(p.name) + "</p><p>قیمت: " + fa(p.price) + " " + (p.fire ? "الماس" : "سکه") + '</p><button class="btn" data-act="yesbuy">خرید</button><button class="btn alt" data-act="close">انصراف</button></div></div>';
  }
  function renderTrain() {
    var cap = S.training.level ? FIELD[S.training.level].cap : 0;
    var chosen = (S.training.ids || []).map(byId).filter(Boolean);
    var list = S.warriors.map(function (w) {
      var on = S.training.ids.indexOf(w.id) >= 0;
      return '<button class="btn alt" data-act="togtrain" data-id="' + w.id + '">' + (on ? "برداشتن" : "انتخاب") + " " + esc(w.name) + " | رشد هر آمار: " + fa(S.training.level ? growthOf(w) : 0) + "</button>";
    }).join("");
    var rent = "";
    var lv;
    for (lv = 1; lv <= 5; lv++) rent += '<button class="btn" data-act="rentfield" data-lv="' + lv + '">اجاره سطح ' + fa(lv) + " | ظرفیت: " + fa(FIELD[lv].cap) + " | هزینه: " + fa(FIELD[lv].cost) + " سکه</button>";
    return topbar() + '<div class="scroll"><div class="card"><h2>میدان تمرین</h2><p>سطح میدان: ' + fa(S.training.level || 0) + "</p><p>ظرفیت: " + fa(cap) + "</p><p>جایگاه پر: " + fa(chosen.length) + "</p><p>اجاره باقی‌مانده: " + (S.training.until > now() ? left(S.training.until) : "ندارد") + "</p>" + rent + list + '<button class="btn" data-act="train">شروع تمرین</button><p class="muted">هر جنگجو هر ۸ ساعت یک جلسه تمرین دارد، چون فاصله جلسه‌ها در مشخصات نیامده بود. ارتقا بعد از ۴۰ سالگی بسته است.</p></div></div>';
  }
  function renderLineup() {
    var pitch = SLOTS.map(function (cls, i) {
      var w = byId(S.lineup[i]);
      return '<button class="card" data-act="slot" data-i="' + i + '">' + (w ? faceSvg(w, 48) + "<br>" + esc(w.name) : "جای خالی") + "<br>" + CLS[cls] + "</button>";
    }).join("");
    var tac = TACTICS[S.tactic];
    var bench = S.warriors.filter(function (w) { return S.lineup.indexOf(w.id) < 0; }).map(function (w) {
      return "<p>" + esc(w.name) + " | کلاس: " + CLS[w.cls] + " | انرژی: " + fa(w.energy) + " | " + (injured(w) ? "مجروح" : "سالم") + " | امتیاز: " + fa(rating(w)) + "</p>";
    }).join("");
    var sheet = "";
    if (S.slot != null) {
      var cls = SLOTS[S.slot];
      var options = S.warriors.filter(function (w) { return w.cls === cls && w.energy >= 50 && !injured(w); });
      sheet = '<div class="sheet"><div class="panel"><h2>انتخاب ' + CLS[cls] + "</h2>" + (options.length ? options.map(function (w) { return cardW(w, '<button class="btn" data-act="assign" data-id="' + w.id + '">انتخاب</button>'); }).join("") : "<p>جنگجوی آماده‌ای در این کلاس نیست.</p>") + '<button class="btn alt" data-act="close">بستن</button></div></div>';
    }
    return topbar() + '<div class="scroll"><div class="card"><h2>آرایش جنگی</h2><div class="pitch">' + pitch + '</div></div><div class="card"><h3>تاکتیک</h3><p>تاکتیک فعلی: ' + tac[0] + "</p><p>" + tac[2] + "</p><p>اثر تاکتیک: برد ۱۵ درصد قدرت، باخت ۱۵ درصد کاهش.</p>" + TACTICS.map(function (t, i) { return '<button class="btn alt" data-act="tactic" data-i="' + i + '">' + t[0] + "</button>"; }).join("") + '</div><div class="card"><h3>نیمکت</h3>' + (bench || "<p>نیمکت خالی است.</p>") + "</div></div>" + sheet;
  }
  function renderBattle() {
    var live = S.live, i;
    function row(units) {
      return '<div class="row">' + units.map(function (u) {
        var pct = Math.round(100 * u.hp / Math.max(1, u.max));
        return '<div class="unit"><b>' + esc(u.name) + "</b><br>" + esc(u.cls) + '<div class="hp"><span style="width:' + pct + '%"></span></div><span>سلامتی: ' + fa(u.hp) + "</span></div>";
      }).join("") + "</div>";
    }
    var log = live.events.slice(0, live.i + 1).slice(-4).map(function (e) { return "<p>" + esc(e) + "</p>"; }).join("");
    return '<div class="scroll"><div class="battle"><h2>نبرد</h2>' + row(live.A) + row(live.B) + "</div><div class=\"card\">" + log + "</div></div>";
  }
  function renderReport() {
    var h = S.lastReport;
    if (!h) return topbar() + '<div class="scroll"><div class="card">گزارشی نیست.</div></div>';
    return topbar() + '<div class="scroll"><div class="card"><h2>' + esc(h.text) + "</h2><p>حریف: " + esc(h.foe) + "</p><p>سکه: " + fa(h.coins || 0) + "</p><h3>چرا این نتیجه؟</h3>" + h.why.map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") + "<h3>رویدادها</h3>" + (h.events || []).map(function (e) { return "<p>" + esc(e) + "</p>"; }).join("") + '<button class="btn" data-act="go" data-screen="home">خانه</button></div></div>';
  }
  function renderCastle() {
    var buttons = "", lv;
    for (lv = 2; lv <= 5; lv++) buttons += '<button class="btn" data-act="rentcastle" data-lv="' + lv + '">سطح ' + fa(lv) + " | درآمد روزانه: " + fa(CASTLE[lv].daily) + " سکه و " + fa(CASTLE[lv].gems) + " الماس | هزینه: " + fa(CASTLE[lv].cost) + " سکه | مدت: ۲۰ روز</button>";
    return topbar() + '<div class="scroll"><div class="card"><h2>قلعه سطح ' + fa(S.castle.level) + "</h2><p>مالیات سکه: " + fa(Math.floor(S.castle.coins)) + "</p><p>مالیات الماس: " + fa(Math.floor(S.castle.gems)) + "</p><p>جمع‌آوری بعدی: " + left(S.castle.next) + "</p>" + (S.castle.until ? "<p>پایان اجاره: " + left(S.castle.until) + "</p>" : "<p>سطح ۱ دائمی است.</p>") + '<button class="btn" data-act="collect">دریافت</button>' + buttons + "</div></div>";
  }
  function renderProfile(w) {
    if (!w) return topbar() + '<div class="scroll"><div class="card">این جنگجو پیدا نشد.</div></div>';
    var a = ageMods(w), keys = [["speed", "سرعت"], ["position", "موقعیت‌یابی"], ["defense", "دفاع"], ["agility", "چابکی"], ["power", "قدرت"], ["weapon", w.cls === "archer" ? "تیراندازی" : "شمشیرزنی"], ["special", "ویژگی خاص"]];
    return topbar() + '<div class="scroll"><div class="card' + (isFire(w) ? " fire" : "") + '">' + faceSvg(w, 96) + "<h2>" + esc(w.name) + "</h2><p>سن: " + fa(ageOf(w)) + " | ملیت: " + CULT[w.culture] + " | جنسیت: " + (w.female ? "زن" : "مرد") + " | کلاس: " + CLS[w.cls] + "</p><p>سلاح: " + esc(traitOf(w.trait)[1]) + "</p><p>امتیاز کل: " + fa(rating(w)) + "</p><p>انرژی: " + fa(w.energy) + '</p><div class="en ' + enClass(w.energy) + '"><span style="width:' + w.energy + '%"></span></div><p>' + (injured(w) ? "مجروح تا " + left(w.hurtUntil) : "سالم") + "</p>" + keys.map(function (k) { return '<div class="stat"><span>' + k[1] + "</span><span>" + fa(w.stats[k[0]]) + (k[0] === "special" ? " ویژه" : "") + "</span></div>"; }).join("") + (ageOf(w) > 40 ? "<p>اثر سن: سرعت " + fa(Math.round(a.speed * 100)) + " درصد</p>" : "") + '<button class="btn alt" data-act="back">بازگشت</button></div></div>';
  }
  function renderNotes() {
    var list = (S.notes || []).map(function (n) { return "<p>" + esc(n.text) + "</p>"; }).join("") || "<p>اعلانی نیست.</p>";
    return topbar() + '<div class="scroll"><div class="card"><h2>اعلان‌ها</h2>' + list + '<button class="btn" data-act="readnotes">خواندم</button></div></div>';
  }
  function renderSettings() {
    var types = [["battleSoon", "نبرد بعدی"], ["result", "نتیجه"], ["energy", "انرژی"], ["injury", "مجروحیت"], ["warehouse", "انبار"], ["rent", "اجاره"], ["prize", "جایزه"], ["sale", "فروش"], ["friend", "دوستی"]];
    var toggles = types.map(function (t) { return '<button class="btn alt" data-act="togglenote" data-k="' + t[0] + '">' + t[1] + ": " + (S.settings[t[0]] === false ? "خاموش" : "روشن") + "</button>"; }).join("");
    var npcs = S.teams.filter(function (t) { return t.id !== "me"; }).map(function (t) {
      return "<p>" + esc(t.name) + " | سکه: " + fa(t.coins) + " | جنگجو: " + fa(t.warriors.length) + " | سطح: " + t.ai + '</p><button class="btn alt" data-act="npcset" data-id="' + t.id + '" data-ai="weak">ضعیف</button><button class="btn alt" data-act="npcset" data-id="' + t.id + '" data-ai="very">بسیار ضعیف</button>';
    }).join("");
    return topbar() + '<div class="scroll"><div class="card"><h2>تنظیمات</h2>' + toggles + '<p class="muted">اعلان بیرون از بازی در این نسخه آفلاین فعال نیست. بازیابی انرژی هر ساعت ۱۰ واحد است.</p><button class="btn" data-act="replay">آموزش دوباره</button><button class="btn alt" data-act="go" data-screen="friends">دوستان</button><button class="btn red" data-act="logout">خروج</button><h3>قبیله‌های مجازی</h3>' + npcs + "</div></div>";
  }
  function renderFriends() {
    var q = (S.find || "").toLowerCase();
    var found = S.teams.filter(function (t) { return t.id !== "me" && (!q || t.name.indexOf(S.find || "") >= 0); }).map(function (t) {
      return '<p>' + esc(t.name) + '</p><button class="btn alt" data-act="friendadd" data-id="' + t.id + '">درخواست دوستی</button><button class="btn" data-act="friendly" data-id="' + t.id + '">نبرد دوستانه</button>';
    }).join("");
    var friends = (S.friends || []).map(function (f) { return "<p>" + esc(f.name) + " | وضعیت: " + (f.status === "ok" ? "دوست" : "در انتظار") + "</p>"; }).join("") || "<p>دوستی نیست.</p>";
    var mail = (S.inbox || []).slice(0, 8).map(function (m) { return "<p>" + esc(m.from) + ": " + esc(m.text) + "</p>"; }).join("");
    return topbar() + '<div class="scroll"><div class="card"><h2>دوستان</h2><form data-form="find"><label>جستجوی قبیله</label><input name="q"/><button class="btn" type="submit">جستجو</button></form>' + found + friends + '<form data-form="chat"><label>پیام</label><input name="text"/><button class="btn" type="submit">ارسال</button></form>' + mail + "<p class=\"muted\">جایزه برنده نبرد دوستانه ۴ الماس است و روی لیگ، انرژی و مجروحیت اثر ندارد.</p></div></div>";
  }
  function render() {
    var root = document.getElementById("app"), html = "";
    if (!DB.session || !S) html = renderAuth();
    else if (S.live) { html = renderBattle(); ensurePlay(); }
    else if (S.step < 100 && S.screen !== "report" && S.screen !== "profile") html = renderOnboard();
    else if (S.screen === "league") html = shell(renderLeague());
    else if (S.screen === "market") html = shell(renderMarket());
    else if (S.screen === "train") html = shell(renderTrain());
    else if (S.screen === "lineup") html = shell(renderLineup());
    else if (S.screen === "report") html = shell(renderReport());
    else if (S.screen === "castle") html = shell(renderCastle());
    else if (S.screen === "profile") html = shell(renderProfile(S.view));
    else if (S.screen === "notes") html = shell(renderNotes());
    else if (S.screen === "settings") html = shell(renderSettings());
    else if (S.screen === "friends") html = shell(renderFriends());
    else if (S.screen === "profiletribe") html = shell(topbar() + '<div class="scroll"><div class="card"><h2>' + esc(S.tribe) + "</h2>" + showFlag() + "<p>جنگجو: " + fa(S.warriors.length) + " از ۳۰</p><p>سکه: " + fa(S.coins) + "</p><p>الماس: " + fa(S.gems) + "</p></div></div>");
    else html = shell(renderHome());
    root.innerHTML = html;
    var up = document.getElementById("up");
    if (up) up.onchange = function (ev) {
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () { if (String(reader.result).indexOf("data:image/") === 0) { S.custom = reader.result; save(); render(); } };
      reader.readAsDataURL(file);
    };
  }
  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; }
  function act(name, el) {
    sfx("click");
    if (!S) S = {};
    S.err = ""; S.toast = "";
    if (name === "authmode") { S.authMode = S.authMode === "login" ? "" : "login"; render(); return; }
    if (name === "register" || name === "login") return auth(name);
    if (!S) return;
    if (name === "next") return nextStep();
    if (name === "skip") return skip();
    if (name === "flag") { S.flag = +el.dataset.i; S.custom = ""; save(); render(); return; }
    if (name === "pickfile") { var input = document.getElementById("up"); if (input) input.click(); return; }
    if (name === "tactic") { if (S.live) return; S.tactic = +el.dataset.i; save(); render(); return; }
    if (name === "tutorial") return tutorial();
    if (name === "go") { S.screen = el.dataset.screen; S.step = Math.max(S.step, 100); save(); render(); return; }
    if (name === "collect") return collect();
    if (name === "boost") return boost();
    if (name === "feed") { S.feedOpen = !S.feedOpen; render(); return; }
    if (name === "report") { S.lastReport = S.history.filter(function (h) { return String(h.t) === el.dataset.t; })[0]; S.screen = "report"; render(); return; }
    if (name === "advance") return advance();
    if (name === "prizes") { S.modal = "prizes"; render(); return; }
    if (name === "close") { S.modal = null; S.slot = null; S.pendingBuy = null; render(); return; }
    if (name === "slot") { if (S.live) return; S.slot = +el.dataset.i; render(); return; }
    if (name === "assign") return assign(el.dataset.id);
    if (name === "rentfield") return rentField(+el.dataset.lv);
    if (name === "togtrain") return togTrain(el.dataset.id);
    if (name === "train") return doTrain();
    if (name === "rentcastle") return rentCastle(+el.dataset.lv);
    if (name === "buy") return askBuy(el.dataset.id, el.dataset.kind);
    if (name === "yesbuy") return doBuy();
    if (name === "sell") return sell(el.dataset.id);
    if (name === "profile") { S.view = findAny(el.dataset.id, el.dataset.kind); S.back = S.screen; S.screen = "profile"; render(); return; }
    if (name === "back") { S.screen = S.back || "home"; render(); return; }
    if (name === "readnotes") { (S.notes || []).forEach(function (n) { n.read = true; }); save(); render(); return; }
    if (name === "togglenote") { S.settings[el.dataset.k] = S.settings[el.dataset.k] === false; save(); render(); return; }
    if (name === "replay") { S.step = 0; S.screen = "onboard"; save(); render(); return; }
    if (name === "logout") { DB.session = ""; S = null; save(); render(); return; }
    if (name === "friendadd") return addFriend(el.dataset.id);
    if (name === "friendly") return friendly(el.dataset.id);
    if (name === "npcset") return npcSet(el.dataset.id, el.dataset.ai);
  }
  function auth(mode) {
    var username = val("user"), pass = val("pass"), email = val("email");
    if (username.length < 3 || pass.length < 4 || (mode === "register" && email.indexOf("@") < 0)) { S = { err: "ایمیل، نام کاربری و رمز را کامل وارد کنید.", authMode: mode === "login" ? "login" : "" }; render(); return; }
    if (mode === "register") {
      if (DB.users.some(function (u) { return u.username === username; })) { S = { err: "این اسم قبلاً انتخاب شده است، اسم دیگری انتخاب کن", authMode: "" }; render(); return; }
      if (DB.users.some(function (u) { return u.email === email; })) { S = { err: "این ایمیل قبلاً ثبت شده است.", authMode: "" }; render(); return; }
      DB.users.push({ email: email, username: username, pass: hash(username + ":" + pass) });
      S = blank(username, email); DB.saves[username] = S; DB.session = username; save(); render(); return;
    }
    var user = DB.users.filter(function (u) { return u.username === username && u.pass === hash(username + ":" + pass); })[0];
    if (!user) { S = { err: "نام کاربری یا رمز نادرست است.", authMode: "login" }; render(); return; }
    S = DB.saves[username]; DB.session = username; if (S.step >= 100) passTime(false); save(); render();
  }
  function blank(username, email) {
    return { user: { username: username, email: email }, step: 0, screen: "onboard", tribe: "", flag: 0, custom: "", coins: 0, gems: 0, tactic: 0, warriors: [], lineup: [], teams: [], clock: 0 };
  }
  function nextStep() {
    if (S.step === 0) { S.tribe = val("tribe") || S.tribe; if (!S.tribe) { S.err = "نام قبیله را بنویسید."; render(); return; } S.step = 1; save(); render(); return; }
    if (S.step === 1) { createWorld(); save(); render(); return; }
    if (S.step < 10) { S.step += 1; save(); render(); return; }
    S.step = 100; S.screen = "home"; save(); render();
  }
  function skip() {
    if (!S.warriors || !S.warriors.length) { S.tribe = val("tribe") || S.tribe || "قبیله من"; createWorld(); }
    S.step = 100; S.screen = "home"; save(); render();
  }
  function tutorial() {
    var foe = makeNpc("قبیله آموزشی", "very");
    var sim = simulate(playerLine(), npcLine(foe), S.tactic, 0, 99);
    var report = explain(sim, null, foe, 0, "نبرد آموزشی", sim.result === "a");
    report.foe = foe.name; S.lastReport = report; beginLive(report, sim, true);
  }
  function collect() {
    var coins = Math.floor(S.castle.coins), gems = Math.floor(S.castle.gems);
    if (coins < 1 && gems < 1) { toast("مالیاتی آماده نیست."); render(); return; }
    S.coins += coins; S.gems += gems; S.castle.coins -= coins; S.castle.gems -= gems; sfx("buy"); toast("مالیات دریافت شد."); save(); render();
  }
  function boost() {
    if (S.gems < 10) { toast("الماس کافی نیست."); render(); return; }
    S.gems -= 10; S.warriors.forEach(function (w) { w.energy = Math.min(100, w.energy + 20); }); sfx("buy"); toast("انرژی تیم ۲۰ واحد بیشتر شد."); save(); render();
  }
  function advance() {
    if (!S.season.trial || S.season.advance >= 3) return;
    S.clock += HOUR; S.season.advance += 1; passTime(true); render();
  }
  function assign(id) {
    var i, w = byId(id);
    if (!w || w.cls !== SLOTS[S.slot] || w.energy < 50 || injured(w)) return;
    for (i = 0; i < S.lineup.length; i++) if (S.lineup[i] === id) S.lineup[i] = null;
    S.lineup[S.slot] = id; S.slot = null; save(); render();
  }
  function rentField(lv) {
    var cost = FIELD[lv].cost;
    if (S.coins < cost) { toast("سکه کافی نیست."); render(); return; }
    S.coins -= cost; S.training.level = lv; S.training.until = now() + 10 * DAY; S.training.ids = []; sfx("buy"); toast("میدان اجاره شد."); save(); render();
  }
  function togTrain(id) {
    if (!S.training.level) { toast("اول میدان را اجاره کنید."); render(); return; }
    var idx = S.training.ids.indexOf(id);
    if (idx >= 0) S.training.ids.splice(idx, 1);
    else if (S.training.ids.length < FIELD[S.training.level].cap) S.training.ids.push(id);
    else toast("ظرفیت میدان پر است.");
    save(); render();
  }
  function doTrain() {
    if (!S.training.level) { toast("میدان اجاره نیست."); render(); return; }
    var n = 0;
    S.training.ids.forEach(function (id) {
      var w = byId(id); if (!w || ageOf(w) > 40 || w.nextTrain > now()) return;
      var g = growthOf(w), k; for (k in w.stats) w.stats[k] += g; w.nextTrain = now() + 8 * HOUR; n++;
    });
    toast(n ? "تمرین انجام شد." : "جنگجوی آماده‌ای برای این جلسه نیست."); sfx("buy"); save(); render();
  }
  function rentCastle(lv) {
    if (S.coins < CASTLE[lv].cost) { toast("سکه کافی نیست."); render(); return; }
    S.coins -= CASTLE[lv].cost; S.castle.level = lv; S.castle.until = now() + 20 * DAY; sfx("buy"); toast("قلعه اجاره شد."); save(); render();
  }
  function findAny(id, kind) {
    if (kind === "game") return S.market.items.filter(function (w) { return w.id === id; })[0];
    var mine = byId(id); if (mine) return mine;
    var i, l; for (i = 0; i < S.market.listings.length; i++) { l = S.market.listings[i]; if (l.id === id) return l.warrior || byId(id); }
    return null;
  }
  function askBuy(id, kind) {
    var w = findAny(id, kind); if (!w) return;
    var fire = isFire(w), price = w.ask || (fire ? gemPrice(w) : coinPrice(w));
    S.pendingBuy = { id: id, kind: kind, name: w.name, price: price, fire: fire }; render();
  }
  function doBuy() {
    var p = S.pendingBuy; if (!p) return;
    if (S.warriors.length >= 30) { toast("ظرفیت قبیله ۳۰ جنگجو است."); S.pendingBuy = null; render(); return; }
    if (p.fire ? S.gems < p.price : S.coins < p.price) { toast("موجودی کافی نیست."); S.pendingBuy = null; render(); return; }
    var w = null, i;
    if (p.kind === "game") {
      for (i = 0; i < S.market.items.length; i++) if (S.market.items[i].id === p.id) { w = S.market.items.splice(i, 1)[0]; break; }
    } else {
      for (i = 0; i < S.market.listings.length; i++) if (S.market.listings[i].id === p.id) {
        var listing = S.market.listings.splice(i, 1)[0];
        w = listing.warrior;
        if (listing.sellerId && listing.sellerId !== "me") { var seller = teamBy(listing.sellerId); if (seller) seller.coins += Math.floor(p.price * 0.95); }
        break;
      }
    }
    if (!w) { S.pendingBuy = null; render(); return; }
    if (p.fire) S.gems -= p.price; else S.coins -= p.price;
    S.warriors.push(w);
    S.feed.unshift({ t: now(), text: w.name + " با امتیاز " + fa(rating(w)) + " از " + (p.kind === "game" ? "بازار بازی" : "قبیله فروشنده") + " به قبیله " + S.tribe + " منتقل شد." });
    note("sale", "خرید " + w.name + " انجام شد.", "market");
    S.pendingBuy = null; sfx("buy"); toast("جنگجو به قبیله پیوست."); save(); render();
  }
  function sell(id) {
    if (S.lineup.indexOf(id) >= 0) { toast("اول او را از ترکیب خارج کنید."); render(); return; }
    var w = byId(id); if (!w) return;
    if (S.market.listings.some(function (l) { return l.id === id; })) { toast("این جنگجو همین حالا در بازار است."); render(); return; }
    var fire = isFire(w), price = fire ? gemPrice(w) : coinPrice(w);
    S.warriors = S.warriors.filter(function (x) { return x.id !== id; });
    var buyer = S.teams.filter(function (t) { return t.id !== "me"; })[ri(0, 8)];
    buyer.warriors.push(w);
    var pay = Math.floor(price * 0.95);
    if (fire) S.gems += pay; else S.coins += pay;
    S.feed.unshift({ t: now(), text: w.name + " با امتیاز " + fa(rating(w)) + " از قبیله " + S.tribe + " به قبیله " + buyer.name + " منتقل شد." });
    note("sale", "فروش انجام شد. دریافتی: " + fa(pay), "market");
    sfx("buy"); toast("فروخته شد."); save(); render();
  }
  function addFriend(id) {
    var team = teamBy(id); if (!team) return;
    if (S.friends.some(function (f) { return f.id === id; })) { toast("قبلاً درخواست داده‌اید."); render(); return; }
    S.friends.push({ id: id, name: team.name, status: "ok" });
    note("friend", team.name + " دوستی را پذیرفت.", "home"); save(); render();
  }
  function friendly(id) {
    var team = teamBy(id); if (!team) return;
    npcReady(team);
    var sim = simulate(playerLine(), npcLine(team), S.tactic, team.tactic, (hash(id + now()) >>> 0));
    var win = sim.result === "a";
    if (win) S.gems += 4;
    var report = explain(sim, { home: "me", away: id }, team, win ? 4 : 0, (win ? "برد دوستانه" : sim.result === "draw" ? "تساوی دوستانه" : "باخت دوستانه"), win);
    S.friendly.unshift(report); S.lastReport = report; sfx(win ? "win" : "lose"); save(); S.screen = "report"; render();
  }
  function npcSet(id, ai) {
    var team = teamBy(id); if (!team || team.id === "me") return;
    var target = ai === "weak" ? 340 : 240, k;
    team.ai = ai;
    team.warriors.forEach(function (w) {
      var sum = rating(w) || 1, scale = target / sum, key;
      for (key in w.stats) w.stats[key] = Math.max(12, Math.round(w.stats[key] * scale));
    });
    toast("سطح قبیله مجازی عوض شد."); save(); render();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-act]") : null;
    if (!b) return;
    act(b.dataset.act, b);
  });
  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form.getAttribute || !form.getAttribute("data-form")) return;
    e.preventDefault();
    var data = {}, i, el;
    for (i = 0; i < form.elements.length; i++) { el = form.elements[i]; if (el.name) data[el.name] = el.value; }
    if (form.getAttribute("data-form") === "filter") { S.filters = data; save(); render(); }
    if (form.getAttribute("data-form") === "find") { S.find = data.q || ""; render(); }
    if (form.getAttribute("data-form") === "chat") {
      if (!data.text) return;
      S.inbox.unshift({ from: "شما", text: data.text, t: now() });
      S.inbox.unshift({ from: "نگین", text: "پیام را گرفتم. برای نبرد دوستانه از فهرست قبیله‌ها استفاده کنید.", t: now() });
      note("friend", "پیام تازه دارید.", "home"); save(); render();
    }
  });
  loadDB();
  if (DB.session && DB.saves[DB.session]) { S = DB.saves[DB.session]; if (S.step >= 100) passTime(false); }
  else S = null;
  render();
  setInterval(function () { if (S && S.step >= 100 && !S.live) { passTime(true); if (!S.live) render(); } }, 15000);
})();
