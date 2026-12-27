/* ركلة الحياة — Penalty Survival */
(function () {
  "use strict";

  // ---------------- Players ----------------
  const PLAYERS = [
    { id: "messi", name: "ليونيل ميسي", num: 10, flag: "🇦🇷", country: "الأرجنتين", style: "هدوء قاتل", composure: 96, power: 84, shirt: "#75AADB", shirt2: "#ffffff", shorts: "#1b2a4a", stripes: true, skin: "#e0ac82", hair: "#4a2f1b",
      win: ["ميسي بهدوء قاتل… والحارس مجرد متفرج 😎⚽", "لمسة ميسي السحرية… ونجوت بأعجوبة! 🐐"],
      miss: ["حتى ميسي خانه التوقيت هذه المرة! 😬", "ميسي نظر للحارس… والحارس نظر للكرة وأخذها 🧤"] },
    { id: "ronaldo", name: "كريستيانو رونالدو", num: 7, flag: "🇵🇹", country: "البرتغال", style: "صاروخ في الزاوية", composure: 92, power: 98, shirt: "#c8102e", shirt2: "#0b6b3a", shorts: "#0b6b3a", skin: "#d9a276", hair: "#1c120c",
      win: ["صاروخ رونالدو في الزاوية! SIUUUUU 🚀", "قفزة رونالدو الشهيرة… والكرة في الشباك! 🐐"],
      miss: ["صاروخ رونالدو طار… لكن نحو المدرجات! 🚀🌌", "رونالدو صرخ SIUUU قبل الأوان… 😅"] },
    { id: "mbappe", name: "كيليان مبابي", num: 9, flag: "🇫🇷", country: "فرنسا", style: "قوة وسرعة", composure: 86, power: 95, shirt: "#1d3f8f", shirt2: "#ffffff", shorts: "#ffffff", skin: "#8d5a3b", hair: "#15100c",
      win: ["مبابي ركض أسرع من أفكار الحارس! ⚡", "تسديدة مبابي قوية… والشبكة اشتعلت! 🔥"],
      miss: ["مبابي سريع جداً… حتى الكرة سبقته للخارج! 💨", "قوة مبابي ذهبت في الاتجاه الخطأ 😬"] },
    { id: "haaland", name: "إيرلينغ هالاند", num: 9, flag: "🇳🇴", country: "النرويج", style: "تسديدة مدفعية", composure: 88, power: 99, shirt: "#ba0c2f", shirt2: "#00205b", shorts: "#ffffff", skin: "#f1c9a5", hair: "#e8d38a",
      win: ["مدفع هالاند! الحارس سمع الصوت فقط 💥", "هالاند الآلي سجّل بلا رحمة 🤖⚽"],
      miss: ["مدفع هالاند أطلق… لكن فوق العارضة! 💥", "هالاند ضرب الكرة كأنها في صالة الأثقال 🏋️"] },
    { id: "neymar", name: "نيمار", num: 10, flag: "🇧🇷", country: "البرازيل", style: "تمويه وتوقف", composure: 85, power: 82, shirt: "#f7d417", shirt2: "#1f9d4d", shorts: "#1d3f8f", skin: "#b97a50", hair: "#2a1a10",
      win: ["نيمار موّه الحارس ونام على الأرض… والكرة دخلت! 🕺", "رقصة نيمار انتهت بهدف ونجاة! 🎶"],
      miss: ["نيمار موّه الجميع… حتى الكرة نفسها! 🤹", "نيمار سقط… والكرة سقطت خارج المرمى 😅"] },
    { id: "lewa", name: "روبرت ليفاندوفسكي", num: 9, flag: "🇵🇱", country: "بولندا", style: "خطوة التوقف", composure: 93, power: 88, shirt: "#ffffff", shirt2: "#dc143c", shorts: "#dc143c", skin: "#ecc09c", hair: "#6b4a2b",
      win: ["خطوة التوقف من ليفاندوفسكي… والحارس تجمّد! 🧊", "ليفا بارد كالثلج… هدف! ❄️"],
      miss: ["ليفا توقف… والحارس لم يتوقف وأخذ الكرة! 🧤", "خطوة التوقف صارت خطوة الوداع 💀"] },
    { id: "kane", name: "هاري كين", num: 9, flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", country: "إنجلترا", style: "زاوية عليا دقيقة", composure: 91, power: 90, shirt: "#ffffff", shirt2: "#1d3f8f", shorts: "#1d3f8f", skin: "#f0c8a8", hair: "#b08a4a",
      win: ["كين في الزاوية العليا بدقة المهندس! 📐", "هاري كين لا يخطئ الزاوية… نجوت! ✅"],
      miss: ["كين بحث عن الزاوية العليا… فوجد السماء! ☁️", "دقة كين أخذت إجازة اليوم 🏖️"] },
    { id: "salah", name: "محمد صلاح", num: 11, flag: "🇪🇬", country: "مصر", style: "يسارية قوية", composure: 89, power: 89, shirt: "#c8102e", shirt2: "#111111", shorts: "#111111", skin: "#a86b45", hair: "#1a120c",
      win: ["يسارية صلاح القوية… والفرعون ينجو! 👑⚽", "صلاح وضعها حيث لا تصل يد لونين! 🇪🇬"],
      miss: ["يسارية صلاح ذهبت تزور القائم وعادت! 🥅", "صلاح ابتسم… لكن الكرة لم تبتسم له 😬"] },
    { id: "ramos", name: "سيرخيو راموس", num: 4, flag: "🇪🇸", country: "إسبانيا", style: "بانينكا جريئة", composure: 87, power: 86, shirt: "#c8102e", shirt2: "#f1bf00", shorts: "#1d3f8f", skin: "#d8a57c", hair: "#2b1d12",
      win: ["بانينكا راموس الجريئة! قائد حتى في الركلات 🫡", "راموس رفع الكرة بثقة… ودخلت! 😎"],
      miss: ["بانينكا راموس كانت جريئة أكثر من اللازم! 🙈", "راموس راهن على الجرأة… وخسر الرهان 🎲"] },
    { id: "zlatan", name: "زلاتان إبراهيموفيتش", num: 11, flag: "🇸🇪", country: "السويد", style: "ثقة مطلقة", composure: 90, power: 94, shirt: "#fecc00", shirt2: "#006aa7", shorts: "#006aa7", skin: "#d6a27a", hair: "#1a120c",
      win: ["زلاتان لا يسجل الأهداف… الأهداف تتوسل لتدخل! 🦁", "ثقة زلاتان المطلقة… هدف ونجاة! 👑"],
      miss: ["زلاتان قال: أنا لا أخطئ… الكرة اختلفت معه 🤷", "حتى الآلهة تخطئ أحياناً يا زلاتان! 😅"] },
    { id: "benzema", name: "كريم بنزيما", num: 9, flag: "🇫🇷", country: "فرنسا", style: "هدوء فرنسي", composure: 92, power: 85, shirt: "#1d3f8f", shirt2: "#ffffff", shorts: "#ffffff", skin: "#b9825a", hair: "#1a120c",
      win: ["هدوء بنزيما الفرنسي… الكرة دخلت بأناقة! 🎩", "بنزيما وضعها بلمسة القط 🐈⚽"],
      miss: ["هدوء بنزيما تحوّل إلى تردد! 😬", "القط بنزيما فقد إحدى حيواته اليوم 🐱"] },
    { id: "modric", name: "لوكا مودريتش", num: 10, flag: "🇭🇷", country: "كرواتيا", style: "دقة جراحية", composure: 90, power: 78, shirt: "#ffffff", shirt2: "#e31b23", shorts: "#ffffff", check: true, skin: "#ecc09c", hair: "#c9a35a",
      win: ["مودريتش بدقة جراحية… عملية ناجحة! 🩺⚽", "المايسترو مودريتش عزف لحن النجاة 🎻"],
      miss: ["مشرط مودريتش انزلق هذه المرة! 🩺", "المايسترو عزف نغمة نشاز 🎻😬"] },
    { id: "bruno", name: "برونو فيرنانديز", num: 8, flag: "🇵🇹", country: "البرتغال", style: "قفزة التمويه", composure: 84, power: 87, shirt: "#c8102e", shirt2: "#0b6b3a", shorts: "#0b6b3a", skin: "#d9a276", hair: "#2a1a10",
      win: ["قفزة برونو خدعت لونين تماماً! 🦘", "برونو قفز… والحارس قفز في الاتجاه الخطأ! 😆"],
      miss: ["برونو قفز كثيراً… والكرة قفزت معه للخارج! 🦘", "تمويه برونو انكشف أمام لونين 🕵️"] },
    { id: "palmer", name: "كول بالمر", num: 20, flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", country: "إنجلترا", style: "برودة أعصاب 🥶", composure: 97, power: 83, shirt: "#ffffff", shirt2: "#1d3f8f", shorts: "#1d3f8f", skin: "#f1c9a5", hair: "#6b4a2b",
      win: ["بالمر بارد كالثلج 🥶… واحتفال الثلاجة! 🧊", "أعصاب بالمر من فولاذ… هدف! 🥶⚽"],
      miss: ["حتى الثلاجة بالمر ذابت أعصابها! 🫠", "بالمر بارد… لكن الكرة كانت أبرد وخرجت 🥶"] },
    { id: "vini", name: "فينيسيوس جونيور", num: 7, flag: "🇧🇷", country: "البرازيل", style: "مهارة وجرأة", composure: 83, power: 90, shirt: "#f7d417", shirt2: "#1f9d4d", shorts: "#1d3f8f", skin: "#7a4a2e", hair: "#15100c",
      win: ["فيني رقص أمام الحارس وسجّل! 💃⚽", "جرأة فينيسيوس صنعت النجاة! 🔥"],
      miss: ["فيني راوغ كثيراً… ونسي أن يسدد صح! 🕺", "مهارة فيني ذهبت… والكرة ذهبت معها 😬"] },
    { id: "pirlo", name: "أندريا بيرلو", num: 21, flag: "🇮🇹", country: "إيطاليا", style: "بانينكا كلاسيكية", composure: 95, power: 76, shirt: "#1d5fbf", shirt2: "#ffffff", shorts: "#ffffff", skin: "#e6b894", hair: "#3b2a1a",
      win: ["بانينكا بيرلو الكلاسيكية… فن خالص! 🎨", "بيرلو شرب قهوته بهدوء… وسجّل! ☕"],
      miss: ["بانينكا بيرلو وصلت متأخرة… في يد لونين! 🧤", "البروفيسور بيرلو رسب في هذا الاختبار 📚"] },
    { id: "balotelli", name: "ماريو بالوتيلي", num: 45, flag: "🇮🇹", country: "إيطاليا", style: "نظرة باردة", composure: 82, power: 93, shirt: "#1d5fbf", shirt2: "#ffffff", shorts: "#ffffff", skin: "#6f432a", hair: "#15100c",
      win: ["نظرة بالوتيلي الباردة… والحارس ارتجف! 🥶", "بالوتيلي فعلها… ولماذا دائماً هو؟ 😏"],
      miss: ["نظرة بالوتيلي كانت باردة… والتسديدة كانت أبرد! 🥶", "بالوتيلي فاجأ الجميع… بخروجه! 😳"] },
    { id: "baggio", name: "روبرتو باجيو", num: 10, flag: "🇮🇹", country: "إيطاليا", style: "دراما 1994!", composure: 80, power: 80, shirt: "#1d5fbf", shirt2: "#ffffff", shorts: "#ffffff", skin: "#ecc09c", hair: "#3b2a1a",
      win: ["باجيو محا ذكرى 1994 بهدف رائع! 😢➡️😄", "الضفيرة الإلهية تنتقم… هدف! ⚽"],
      miss: ["دراما 1994 تتكرر… الكرة فوق العارضة! 😢", "باجيو نظر للسماء… والكرة سبقته إليها 🌌"] },
    { id: "jorginho", name: "جورجينيو", num: 5, flag: "🇮🇹", country: "إيطاليا", style: "قفزة جورجينيو", composure: 88, power: 79, shirt: "#1d5fbf", shirt2: "#ffffff", shorts: "#ffffff", skin: "#d8a57c", hair: "#2b1d12",
      win: ["قفزة جورجينيو الشهيرة… والحارس انتظر بلا فائدة! 🦘⚽", "جورجينيو قفز وغيّر رأيه… ونجح! 😎"],
      miss: ["قفزة جورجينيو… ولونين لم يتحرك هذه المرة! 🧤", "جورجينيو قفز مرتين… والكرة لم تقفز للمرمى 😬"] },
    { id: "bernardo", name: "بيرناردو سيلفا", num: 20, flag: "🇵🇹", country: "البرتغال", style: "تسديدة في الوسط", composure: 84, power: 82, shirt: "#c8102e", shirt2: "#006847", shorts: "#006847", skin: "#ecc39f", hair: "#2b1d12",
      win: ["بيرناردو سيلفا ثأر من ليلة الاتحاد وهز الشباك! 🇵🇹⚽", "هذه المرة سيلفا خدع لونين بنجاح! 😎"],
      miss: ["لونين بقي واقفاً في الوسط وأمسك كرة بيرناردو سيلفا من جديد! 🧤😂", "كابوس ربع نهائي الأبطال 2024 يتكرر مع بيرناردو سيلفا! 💀"] },
    { id: "raphinha", name: "رافينها", num: 11, flag: "🇧🇷", country: "البرازيل", style: "يسارية مقوّسة", composure: 89, power: 91, shirt: "#ffdf00", shirt2: "#009c3b", shorts: "#002776", skin: "#c88a5b", hair: "#1a120c",
      win: ["رافينها يضعها بيسراه في الزاوية المستحيلة! 🇧🇷⚽", "الراقص البرازيلي يهز شباك لونين بثقة! 🔥"],
      miss: ["لونين يقرأ يسارية رافينها ويبعدها! 🧤", "كرة رافينها ضاعت وانتهى الحلم! 💀"] },
    { id: "debruyne", name: "كيفن دي بروين", num: 7, flag: "🇧🇪", country: "بلجيكا", style: "دقة جراحية", composure: 93, power: 94, shirt: "#c8102e", shirt2: "#fdda24", shorts: "#111111", skin: "#f5d0b5", hair: "#d98b3c",
      win: ["دي بروين يطلقها بدقة جراحية في المقص! 🇧🇪⚽", "لا حارس في العالم يوقف تسديدة دي بروين! 🎯"],
      miss: ["لونين يتألق ويتصدى لقذيفة دي بروين! 🧤", "المايسترو البلجيكي أخطأ المرمى هذه المرة! 💀"] }
  ];

  const KEEPER = { name: "أندريه لونين", num: 13, quote: "لن أسمح لك بالتسجيل" };

  // Goal zones: x,y in goal-local coords (0..1 across, 0 top .. 1 bottom)
  const ZONES = {
    tl: { x: 0.14, y: 0.22, label: "أعلى اليسار" },
    bl: { x: 0.14, y: 0.80, label: "أسفل اليسار" },
    c:  { x: 0.50, y: 0.42, label: "بانينكا في الوسط" },
    tr: { x: 0.86, y: 0.22, label: "أعلى اليمين" },
    br: { x: 0.86, y: 0.80, label: "أسفل اليمين" }
  };

  const LS = { best: "penalty_best_streak", mute: "penalty_muted", follow: "penalty_followed_x" };

  // ---------------- DOM ----------------
  const $ = (id) => document.getElementById(id);
  const els = {
    select: $("selectScreen"), play: $("playScreen"), result: $("resultScreen"), grid: $("playersGrid"),
    gate: $("followGate"), followBtn: $("followXBtn"), followStatus: $("followStatus"),
    streak: $("streak"), best: $("best"), round: $("round"), bestSelect: $("bestSelect"), mute: $("muteBtn"),
    playerBar: $("playerBar"), canvas: $("game"), banner: $("banner"), hint: $("hint"), back: $("backBtn"),
    timingWrap: $("timingWrap"), timingBar: $("timingBar"), marker: $("marker"), zGreen: $("zGreen"), zYL: $("zYellowL"), zYR: $("zYellowR"),
    card: $("resultCard"), rEmoji: $("resultEmoji"), rTitle: $("resultTitle"), rReason: $("resultReason"), rPlayer: $("resultPlayer"), rLine: $("resultLine"),
    resStreak: $("resStreak"), resBest: $("resBest"), newBest: $("newBest"), winActions: $("winActions"), loseActions: $("loseActions"),
    next: $("nextBtn"), changeWin: $("changeBtnWin"), retry: $("retryBtn"), changeLose: $("changeBtnLose"), shareWin: $("shareWin"), shareLose: $("shareLose")
  };
  const ctx = els.canvas.getContext("2d");

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (_) { return d; } },
    set(k, v) { try { localStorage.setItem(k, String(v)); } catch (_) {} }
  };

  // ---------------- State ----------------
  const S = {
    screen: "select", phase: "idle", unlocked: false,
    player: null, streak: 0, round: 1, best: parseInt(store.get(LS.best, "0"), 10) || 0,
    aim: null, marker: 0, markerDir: 1, markerSpeed: 0.9, zones: null, timingResult: null,
    shot: null, t: 0, introT: 0, bubble: 0, keeperX: 0.5, keeperDive: null, netRipple: 0, shake: 0, particles: [],
    muted: store.get(LS.mute, "0") === "1", lastOutcome: null, heartbeatT: 0
  };

  // ---------------- Audio ----------------
  let AC = null;
  function ac() {
    if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) { AC = null; } }
    if (AC && AC.state === "suspended") AC.resume().catch(() => {});
    return AC;
  }
  function tone(freq, dur, type, gain, when, slideTo) {
    const a = ac(); if (!a || S.muted) return;
    const t0 = a.currentTime + (when || 0);
    const o = a.createOscillator(), g = a.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.2, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function noise(dur, gain, filterFreq, when) {
    const a = ac(); if (!a || S.muted) return;
    const t0 = a.currentTime + (when || 0);
    const buf = a.createBuffer(1, Math.floor(a.sampleRate * dur), a.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = a.createBufferSource(); src.buffer = buf;
    const f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = filterFreq || 1000; f.Q.value = 0.8;
    const g = a.createGain(); g.gain.value = gain || 0.3;
    src.connect(f).connect(g).connect(a.destination); src.start(t0);
  }
  const SFX = {
    heartbeat() { tone(60, 0.12, "sine", 0.5); tone(52, 0.14, "sine", 0.4, 0.16); },
    whistle() { tone(2300, 0.18, "square", 0.08); tone(2450, 0.32, "square", 0.08, 0.22); },
    kick() { tone(140, 0.14, "sine", 0.6, 0, 50); noise(0.08, 0.35, 600); },
    clang() { tone(1250, 0.6, "triangle", 0.3); tone(1870, 0.5, "sine", 0.2); tone(2630, 0.35, "sine", 0.12); },
    post() { tone(900, 0.4, "triangle", 0.3); tone(1500, 0.3, "sine", 0.15); },
    roar() { noise(1.6, 0.55, 900); noise(1.2, 0.3, 1800, 0.1); },
    gasp() { noise(0.9, 0.4, 500); tone(300, 0.6, "sawtooth", 0.05, 0.05, 180); },
    save() { noise(0.12, 0.5, 400); tone(110, 0.15, "sine", 0.4, 0, 60); },
    click() { tone(700, 0.06, "triangle", 0.15); },
    unlock() { tone(520, 0.12, "triangle", 0.2); tone(780, 0.18, "triangle", 0.2, 0.12); }
  };

  // ---------------- Jersey SVG ----------------
  function jerseySVG(p, keeper) {
    const shirt = keeper ? "#3ddc84" : p.shirt, shirt2 = keeper ? "#0f5132" : p.shirt2;
    const num = keeper ? KEEPER.num : p.num;
    const dark = isLight(shirt) ? "#111" : "#fff";
    let pattern = "";
    if (!keeper && p.stripes) pattern = '<path d="M22 14h6v40h-6zM36 14h6v40h-6zM50 14h6v40h-6z" fill="' + shirt2 + '" opacity=".95"/>';
    if (!keeper && p.check) pattern = '<path d="M20 14h10v10H20zM40 14h10v10H40zM30 24h10v10H30zM50 24h10v10H50zM20 34h10v10H20zM40 34h10v10H40zM30 44h10v10H30z" fill="' + shirt2 + '"/>';
    return '<svg class="jersey" viewBox="0 0 80 76" aria-hidden="true">' +
      '<path d="M26 8 L12 14 L4 30 L16 36 L20 28 L20 56 L60 56 L60 28 L64 36 L76 30 L68 14 L54 8 Q40 18 26 8Z" fill="' + shirt + '" stroke="rgba(0,0,0,.35)" stroke-width="1.5"/>' +
      pattern +
      '<path d="M26 8 Q40 18 54 8" fill="none" stroke="' + shirt2 + '" stroke-width="3"/>' +
      '<text x="40" y="44" text-anchor="middle" font-family="Cairo, sans-serif" font-weight="900" font-size="22" fill="' + dark + '">' + num + '</text>' +
      '<rect x="22" y="58" width="16" height="14" rx="2" fill="' + (keeper ? "#0f5132" : p.shorts) + '"/>' +
      '<rect x="42" y="58" width="16" height="14" rx="2" fill="' + (keeper ? "#0f5132" : p.shorts) + '"/>' +
      '</svg>';
  }
  function isLight(hex) {
    const c = hex.replace("#", ""); const r = parseInt(c.substr(0, 2), 16), g = parseInt(c.substr(2, 2), 16), b = parseInt(c.substr(4, 2), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 160;
  }

  // ---------------- Grid ----------------
  function renderGrid() {
    els.grid.innerHTML = "";
    PLAYERS.forEach((p) => {
      const b = document.createElement("button");
      b.className = "pcard"; b.type = "button"; b.dataset.id = p.id;
      b.setAttribute("aria-label", p.name);
      b.innerHTML = jerseySVG(p) +
        '<div class="pname">' + p.name + '</div>' +
        '<div class="pmeta">' + p.flag + " " + p.country + " • #" + p.num + '</div>' +
        '<div class="pstyle">' + p.style + '</div>' +
        '<div class="prating"><span>أعصاب ' + p.composure + '</span><span>قوة ' + p.power + '</span></div>';
      b.addEventListener("click", () => { if (!S.unlocked) return; SFX.click(); pickPlayer(p); });
      els.grid.appendChild(b);
    });
  }

  // ---------------- Follow gate ----------------
  function setUnlocked(v) {
    S.unlocked = v;
    els.gate.hidden = v;
    els.grid.classList.toggle("locked", !v);
    els.grid.setAttribute("aria-disabled", v ? "false" : "true");
  }
  function initGate() {
    if (store.get(LS.follow, "0") === "1") { setUnlocked(true); return; }
    setUnlocked(false);
    let clicked = false;
    els.followBtn.addEventListener("click", () => {
      if (clicked) return; clicked = true;
      els.followStatus.hidden = false;
      els.followStatus.textContent = "جاري التحقق من المتابعة...";
      setTimeout(() => {
        els.followStatus.textContent = "✅ تم التحقق! جاري فتح اللعبة...";
        setTimeout(() => { store.set(LS.follow, "1"); setUnlocked(true); SFX.unlock(); }, 600);
      }, 2200);
    });
  }

  // ---------------- HUD ----------------
  function updateHud() {
    els.streak.textContent = S.streak;
    els.best.textContent = S.best;
    els.bestSelect.textContent = S.best;
    els.round.textContent = S.round;
    els.mute.textContent = S.muted ? "🔇" : "🔊";
  }
  els.mute.addEventListener("click", () => { S.muted = !S.muted; store.set(LS.mute, S.muted ? "1" : "0"); updateHud(); if (!S.muted) { ac(); SFX.click(); } });

  // ---------------- Screens ----------------
  function showSelect() {
    S.screen = "select"; S.phase = "idle";
    els.select.hidden = false; els.play.hidden = true; els.result.hidden = true;
    stopHeartbeat();
    updateHud();
  }
  function pickPlayer(p) {
    S.player = p;
    els.select.hidden = true; els.play.hidden = false; els.result.hidden = true;
    S.screen = "play";
    els.playerBar.innerHTML = jerseySVG(p) + "<span>" + p.flag + " " + p.name + " • #" + p.num + "</span>";
    startKick();
  }

  function difficulty() {
    // round 1 easy -> faster bar & sharper keeper later
    const r = S.round - 1;
    return {
      speed: Math.min(2.6, 0.85 + r * 0.18),
      greenShrink: Math.max(0.55, 1 - r * 0.06),
      keeperSkill: Math.min(0.85, 0.25 + r * 0.08)
    };
  }

  function computeZones() {
    const d = difficulty();
    const comp = S.player ? S.player.composure : 85;
    const green = (0.10 + (comp - 80) / 17 * 0.07) * d.greenShrink; // ~0.10..0.17
    const yellow = 0.11 * Math.max(0.7, d.greenShrink);
    return { gL: 0.5 - green / 2, gR: 0.5 + green / 2, yL: 0.5 - green / 2 - yellow, yR: 0.5 + green / 2 + yellow };
  }
  function layoutTimingBar() {
    const z = S.zones;
    els.zYL.style.flexBasis = ((z.gL - z.yL) * 100) + "%";
    els.zYR.style.flexBasis = ((z.yR - z.gR) * 100) + "%";
    els.zGreen.style.flexBasis = ((z.gR - z.gL) * 100) + "%";
  }

  function startKick() {
    S.phase = "intro"; S.introT = 0; S.bubble = 0; S.aim = null; S.shot = null; S.keeperDive = null; S.keeperX = 0.5;
    S.netRipple = 0; S.particles = []; S.timingResult = null; S.lastOutcome = null;
    S.zones = computeZones(); layoutTimingBar();
    S.markerSpeed = difficulty().speed;
    els.timingWrap.hidden = true;
    els.banner.hidden = true;
    els.hint.textContent = "الحارس أندريه لونين (#13) يتربص بك… 🧤";
    els.result.hidden = true;
    SFX.whistle();
    resize();
  }

  function beginAim() {
    if (S.phase !== "intro") return;
    S.phase = "aim";
    els.hint.textContent = "اختر زاوية من زوايا المرمى الخمس 🎯";
  }

  function chooseAim(zone) {
    if (S.phase !== "aim") return;
    S.aim = zone;
    S.phase = "timing";
    S.marker = 0; S.markerDir = 1;
    els.timingWrap.hidden = false;
    els.hint.textContent = "اضغط (أو مسافة) عندما يصل المؤشر للأخضر! 💓";
    SFX.click();
    startHeartbeat();
  }

  function lockTiming() {
    if (S.phase !== "timing") return;
    stopHeartbeat();
    const m = S.marker, z = S.zones;
    let q;
    if (m >= z.gL && m <= z.gR) q = "green";
    else if (m >= z.yL && m <= z.yR) q = "yellow";
    else q = "red";
    S.timingResult = q;
    resolveShot(q, m);
  }

  function resolveShot(q, m) {
    const d = difficulty();
    const aim = S.aim;
    const z = ZONES[aim];
    const out = { quality: q, aim, scored: false, kind: "", target: { x: z.x, y: z.y }, keeperTarget: 0.5, keeperDiveY: 0.5, reason: "" };
    const rnd = Math.random();
    if (q === "red") {
      out.scored = false;
      const side = aim === "c" ? (rnd < 0.5 ? "l" : "r") : (aim[1] === "l" ? "l" : "r");
      const r = rnd;
      if (aim === "c" || (aim[0] === "t" && r < 0.45)) { out.kind = "over"; out.target = { x: z.x + (Math.random() - 0.5) * 0.2, y: -0.35 }; out.reason = "طارت الكرة فوق العارضة! 🌌"; }
      else if (r < 0.75) { out.kind = "wide"; out.target = { x: side === "l" ? -0.22 : 1.22, y: z.y - 0.1 }; out.reason = "خرجت الكرة بعيداً عن القائم! 😬"; }
      else { out.kind = "post"; out.target = { x: side === "l" ? 0.0 : 1.0, y: aim[0] === "t" ? 0.12 : 0.5 }; out.reason = "ارتطمت الكرة بالقائم وخرجت! 🥅"; }
      out.keeperTarget = side === "l" ? 0.2 : 0.8;
    } else if (q === "green") {
      // clinical: very small chance only at high rounds
      const saveChance = Math.max(0, (S.round - 4) * 0.02);
      if (rnd < saveChance && aim !== "c") {
        out.scored = false; out.kind = "saved"; out.reason = "لونين طار طيراناً خارقاً وصدّها! 🧤";
        out.keeperTarget = z.x; out.keeperDiveY = z.y;
      } else {
        out.scored = true; out.kind = aim === "c" ? "panenka" : "goal";
        if (aim === "c") { out.keeperTarget = rnd < 0.5 ? 0.15 : 0.85; out.reason = "بانينكا رائعة في وسط المرمى! 🥄⚽"; }
        else { out.keeperTarget = rnd < 0.7 ? 1 - z.x : z.x; if (out.keeperTarget === z.x) out.keeperTarget = 0.5; out.reason = "في الزاوية تماماً… هدف عالمي! 🎯⚽"; }
      }
    } else {
      // yellow: on target but keeper has higher save chance
      const saveChance = Math.min(0.85, 0.38 + d.keeperSkill * 0.5);
      if (rnd < saveChance) {
        out.scored = false; out.kind = "saved"; out.reason = "لونين قرأ التسديدة وصدّها! 🧤";
        out.keeperTarget = z.x; out.keeperDiveY = z.y;
      } else {
        out.scored = true; out.kind = "goal"; out.reason = "دخلت رغم محاولة لونين! 😅⚽";
        out.keeperTarget = rnd < 0.5 ? 0.5 : 1 - z.x;
      }
      // yellow shots are placed a bit less perfectly
      if (out.scored && aim !== "c") { out.target = { x: z.x + (0.5 - z.x) * 0.25, y: z.y + (0.5 - z.y) * 0.2 }; }
    }
    S.shot = out;
    S.phase = "kick"; S.t = 0;
    els.timingWrap.hidden = true;
    els.hint.textContent = "";
    SFX.kick();
  }

  function finishShot() {
    const o = S.shot;
    S.lastOutcome = o;
    let newBest = false;
    if (o.scored) {
      S.streak += 1;
      if (S.streak > S.best) { S.best = S.streak; store.set(LS.best, S.best); newBest = true; }
      SFX.roar();
      showBanner("هدف! ⚽");
    } else {
      SFX.gasp();
      showBanner(o.kind === "saved" ? "صدّها لونين! 🧤" : o.kind === "post" ? "القائم! 🥅" : "ضاعت! ❌");
    }
    updateHud();
    setTimeout(() => showResult(o, newBest), 1500);
  }

  function showBanner(txt) { els.banner.textContent = txt; els.banner.hidden = false; }

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shareUrl(text) {
    return "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text);
  }
  function liveUrl() { return location.origin + location.pathname; }

  function showResult(o, newBest) {
    S.screen = "result"; S.phase = "result";
    els.banner.hidden = true;
    const p = S.player;
    els.result.hidden = false;
    els.card.classList.toggle("win", o.scored);
    els.card.classList.toggle("lose", !o.scored);
    els.rPlayer.innerHTML = jerseySVG(p) + "<span>" + p.flag + " " + p.name + "</span>";
    els.newBest.hidden = !newBest;
    if (o.scored) {
      els.rEmoji.textContent = "🟢⚽";
      els.rTitle.textContent = "عشت! 🟢⚽";
      els.rReason.textContent = o.reason;
      els.rLine.textContent = pick(p.win);
      els.winActions.hidden = false; els.loseActions.hidden = true;
      els.shareWin.href = shareUrl("نجوت في «ركلة الحياة»! 🟢⚽\nسدّد " + p.name + " وسجّل في أندريه لونين 🧤\nسلسلة النجاة: " + S.streak + " 🔥\nهل تنجو أنت؟ جرّب 👇\n" + liveUrl() + "\n@Alaadin32");
    } else {
      els.rEmoji.textContent = "💀";
      els.rTitle.textContent = "ضاعت.. انتهت حياتك! 💀";
      els.rReason.textContent = o.reason;
      els.rLine.textContent = pick(p.miss);
      els.winActions.hidden = true; els.loseActions.hidden = false;
      els.shareLose.href = shareUrl("انتهت حياتي في «ركلة الحياة» 💀\n" + p.name + " سدّد… و" + o.reason + "\nسلسلة النجاة: " + S.streak + " | الأفضل: " + S.best + "\nهل تنجو أنت؟ جرّب 👇\n" + liveUrl() + "\n@Alaadin32");
    }
    els.resStreak.textContent = S.streak;
    els.resBest.textContent = S.best;
  }

  els.next.addEventListener("click", () => { SFX.click(); S.round += 1; els.play.hidden = false; S.screen = "play"; startKick(); });
  els.retry.addEventListener("click", () => { SFX.click(); S.streak = 0; S.round = 1; els.play.hidden = false; S.screen = "play"; startKick(); });
  function changePlayer() { SFX.click(); S.streak = 0; S.round = 1; showSelect(); }
  els.changeWin.addEventListener("click", changePlayer);
  els.changeLose.addEventListener("click", changePlayer);
  els.back.addEventListener("click", changePlayer);

  // ---------------- Heartbeat loop ----------------
  let hbTimer = null;
  function startHeartbeat() {
    stopHeartbeat();
    const beat = () => { SFX.heartbeat(); hbTimer = setTimeout(beat, Math.max(380, 800 - S.round * 40)); };
    beat();
  }
  function stopHeartbeat() { if (hbTimer) { clearTimeout(hbTimer); hbTimer = null; } }

  // ---------------- Input ----------------
  function canvasPos(e) {
    const r = els.canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
  }
  function zoneAt(nx, ny) {
    const g = goalRect();
    const gx = (nx * W - g.x) / g.w, gy = (ny * H - g.y) / g.h;
    if (gx < -0.08 || gx > 1.08 || gy < -0.1 || gy > 1.15) return null;
    if (gx > 0.36 && gx < 0.64) return "c";
    const left = gx <= 0.5;
    const top = gy < 0.5;
    return (top ? "t" : "b") + (left ? "l" : "r");
  }
  els.canvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    ac();
    if (S.phase === "intro") { beginAim(); return; }
    if (S.phase === "aim") {
      const p = canvasPos(e);
      const z = zoneAt(p.x, p.y);
      if (z) chooseAim(z);
      return;
    }
    if (S.phase === "timing") { lockTiming(); }
  });
  window.addEventListener("keydown", (e) => {
    if (S.screen !== "play") return;
    if (e.code === "Space" || e.code === "Enter") {
      e.preventDefault(); ac();
      if (S.phase === "intro") beginAim();
      else if (S.phase === "timing") lockTiming();
      return;
    }
    if (S.phase === "aim") {
      const map = { Digit1: "tl", Digit2: "bl", Digit3: "c", Digit4: "tr", Digit5: "br", Numpad1: "tl", Numpad2: "bl", Numpad3: "c", Numpad4: "tr", Numpad5: "br" };
      if (map[e.code]) chooseAim(map[e.code]);
    }
  });

  // ---------------- Rendering ----------------
  let W = 600, H = 800, DPR = 1;
  function resize() {
    const r = els.canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    DPR = Math.min(2, window.devicePixelRatio || 1);
    els.canvas.width = Math.round(r.width * DPR);
    els.canvas.height = Math.round(r.height * DPR);
    W = 600; H = 800;
  }
  window.addEventListener("resize", resize);

  function goalRect() { return { x: 70, y: 150, w: 460, h: 190 }; }
  const BALL_START = { x: 300, y: 690 };

  function drawStadium(time) {
    // sky / stands
    const sky = ctx.createLinearGradient(0, 0, 0, 150);
    sky.addColorStop(0, "#050b1a"); sky.addColorStop(1, "#0d2240");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 150);
    // floodlights
    [[60, 30], [540, 30]].forEach(([x, y]) => {
      ctx.fillStyle = "#1f2937"; ctx.fillRect(x - 4, y, 8, 70);
      ctx.fillStyle = "#fffbe6"; ctx.shadowColor = "#fff7cc"; ctx.shadowBlur = 30;
      ctx.fillRect(x - 26, y - 12, 52, 16); ctx.shadowBlur = 0;
    });
    // crowd
    for (let row = 0; row < 4; row++) {
      for (let i = 0; i < 40; i++) {
        const x = 6 + i * 15 + (row % 2) * 7, y = 62 + row * 20;
        const hue = (i * 47 + row * 91) % 360;
        const bob = Math.sin(time / 300 + i + row) * 1.5;
        ctx.fillStyle = "hsl(" + hue + ",60%," + (38 + (i % 3) * 8) + "%)";
        ctx.beginPath(); ctx.arc(x, y + bob, 5, 0, Math.PI * 2); ctx.fill();
      }
    }
    // ad boards
    ctx.fillStyle = "#0b3b8c"; ctx.fillRect(0, 136, W, 16);
    ctx.fillStyle = "#fde047"; ctx.font = "900 11px Cairo, sans-serif"; ctx.textAlign = "center"; ctx.direction = "rtl";
    ctx.fillText("ركلة الحياة ⚽", 300, 148);
    ctx.fillStyle = "#ffffff"; ctx.fillText("@Alaadin32", 90, 148); ctx.fillText("@Alaadin32", 510, 148);

    // pitch
    const pitch = ctx.createLinearGradient(0, 150, 0, H);
    pitch.addColorStop(0, "#1f7a3a"); pitch.addColorStop(1, "#0f4d24");
    ctx.fillStyle = pitch; ctx.fillRect(0, 150, W, H - 150);
    for (let i = 0; i < 8; i++) {
      if (i % 2 === 0) { ctx.fillStyle = "rgba(255,255,255,0.035)"; ctx.fillRect(0, 150 + i * 82, W, 82); }
    }
    // box lines (perspective)
    ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(30, 340); ctx.lineTo(0, 800); ctx.moveTo(570, 340); ctx.lineTo(600, 800); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(30, 340); ctx.lineTo(570, 340); ctx.stroke();
    // penalty arc
    ctx.beginPath(); ctx.arc(300, 560, 110, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    // spot
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(300, 640, 7, 3.5, 0, 0, Math.PI * 2); ctx.fill();
  }

  function drawGoal(time) {
    const g = goalRect();
    // net
    ctx.fillStyle = "rgba(255,255,255,0.10)"; ctx.fillRect(g.x, g.y, g.w, g.h);
    ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 1;
    const ripple = S.netRipple;
    for (let x = g.x; x <= g.x + g.w; x += 18) {
      ctx.beginPath();
      for (let y = g.y; y <= g.y + g.h; y += 8) {
        const off = ripple > 0 ? Math.sin(y / 14 + time / 40) * ripple * 6 * Math.max(0, 1 - Math.abs(x - (S.shot ? g.x + S.shot.target.x * g.w : 300)) / 160) : 0;
        if (y === g.y) ctx.moveTo(x + off, y); else ctx.lineTo(x + off, y);
      }
      ctx.stroke();
    }
    for (let y = g.y; y <= g.y + g.h; y += 18) {
      ctx.beginPath();
      for (let x = g.x; x <= g.x + g.w; x += 8) {
        const off = ripple > 0 ? Math.sin(x / 14 + time / 40) * ripple * 5 : 0;
        if (x === g.x) ctx.moveTo(x, y + off); else ctx.lineTo(x, y + off);
      }
      ctx.stroke();
    }
    // posts
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 9; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(g.x, g.y + g.h); ctx.lineTo(g.x, g.y); ctx.lineTo(g.x + g.w, g.y); ctx.lineTo(g.x + g.w, g.y + g.h); ctx.stroke();
  }

  function drawKeeper(time) {
    const g = goalRect();
    const baseY = g.y + g.h; // feet on goal line
    let kx = g.x + S.keeperX * g.w;
    let ky = baseY;
    let rot = 0, armUp = 0;
    const dive = S.keeperDive;
    if (dive) {
      kx = g.x + dive.x * g.w;
      ky = baseY - (1 - dive.y) * g.h * 0.55;
      rot = (dive.x - 0.5) * 1.6 * dive.p;
      armUp = dive.p;
    } else if (S.phase === "intro" || S.phase === "aim" || S.phase === "timing") {
      kx += Math.sin(time / 260) * 14; // swaying
    }
    ctx.save();
    ctx.translate(kx, ky);
    ctx.rotate(rot);
    const s = 1.0;
    // shadow
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(0, 2, 34, 7, 0, 0, Math.PI * 2); ctx.fill();
    // legs
    ctx.fillStyle = "#0f5132";
    ctx.fillRect(-18 * s, -42, 14, 42); ctx.fillRect(4 * s, -42, 14, 42);
    ctx.fillStyle = "#111"; ctx.fillRect(-20, -6, 18, 7); ctx.fillRect(2, -6, 18, 7);
    // body shirt
    ctx.fillStyle = "#3ddc84";
    roundRect(-26, -100, 52, 62, 10); ctx.fill();
    // arms
    ctx.strokeStyle = "#3ddc84"; ctx.lineWidth = 13; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-24, -92); ctx.lineTo(-44 - armUp * 10, -70 - armUp * 40); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, -92); ctx.lineTo(44 + armUp * 10, -70 - armUp * 40); ctx.stroke();
    // gloves
    ctx.fillStyle = "#f97316";
    ctx.beginPath(); ctx.arc(-44 - armUp * 10, -70 - armUp * 40, 9, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(44 + armUp * 10, -70 - armUp * 40, 9, 0, Math.PI * 2); ctx.fill();
    // back name + number (keeper faces goal? we see keeper from behind too — facing the taker means we see his front... draw front)
    ctx.fillStyle = "#06351f"; ctx.font = "900 26px Cairo, sans-serif"; ctx.textAlign = "center"; ctx.direction = "ltr";
    ctx.fillText(String(KEEPER.num), 0, -58);
    // head
    ctx.fillStyle = "#e8bd97"; ctx.beginPath(); ctx.arc(0, -116, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#6b4a2b"; ctx.beginPath(); ctx.arc(0, -121, 15, Math.PI, Math.PI * 2); ctx.fill();
    ctx.restore();

    // label above keeper
    if (!dive || dive.p < 0.3) {
      const label = KEEPER.name + " (#" + KEEPER.num + ")";
      ctx.font = "900 15px Cairo, sans-serif"; ctx.direction = "rtl"; ctx.textAlign = "center";
      const tw = ctx.measureText(label).width + 18;
      const ly = ky - 150;
      ctx.fillStyle = "rgba(0,0,0,0.65)"; roundRect(kx - tw / 2, ly - 14, tw, 22, 8); ctx.fill();
      ctx.fillStyle = "#fca5a5"; ctx.fillText(label, kx, ly + 2);
    }
  }

  function drawSpeechBubble(alpha) {
    if (alpha <= 0) return;
    const g = goalRect();
    const text = "«" + KEEPER.quote + "»";
    ctx.save();
    ctx.globalAlpha = Math.min(1, alpha);
    ctx.font = "900 30px Cairo, sans-serif"; ctx.direction = "rtl"; ctx.textAlign = "center";
    const tw = Math.max(300, ctx.measureText(text).width + 50);
    const bx = 300 - tw / 2, by = 22, bh = 70;
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#111827"; ctx.lineWidth = 4;
    roundRect(bx, by, tw, bh, 20); ctx.fill(); ctx.stroke();
    // tail toward keeper
    const kx = g.x + S.keeperX * g.w;
    ctx.beginPath(); ctx.moveTo(kx - 16, by + bh - 2); ctx.lineTo(kx + 4, by + bh + 30); ctx.lineTo(kx + 16, by + bh - 2); ctx.closePath();
    ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.fillRect(kx - 13, by + bh - 5, 26, 6);
    ctx.fillStyle = "#b91c1c"; ctx.fillText(text, 300, by + 47);
    ctx.restore();
  }

  function drawZones(time) {
    if (S.phase !== "aim" && !(S.phase === "timing")) return;
    const g = goalRect();
    const pulse = 1 + Math.sin(time / 200) * 0.08;
    Object.keys(ZONES).forEach((k, i) => {
      const z = ZONES[k];
      const x = g.x + z.x * g.w, y = g.y + z.y * g.h;
      const selected = S.aim === k;
      const dim = S.phase === "timing" && !selected;
      ctx.save();
      ctx.globalAlpha = dim ? 0.25 : 0.95;
      ctx.beginPath(); ctx.arc(x, y, (selected ? 26 : 22) * pulse, 0, Math.PI * 2);
      ctx.fillStyle = selected ? "rgba(253,224,71,0.85)" : "rgba(255,255,255,0.22)"; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = selected ? "#f59e0b" : "#fde047"; ctx.stroke();
      ctx.fillStyle = selected ? "#111" : "#fff"; ctx.font = "900 18px Cairo, sans-serif"; ctx.textAlign = "center"; ctx.direction = "ltr";
      ctx.fillText(k === "c" ? "🥄" : String(i + 1), x, y + 6);
      ctx.restore();
    });
  }

  function drawShooter() {
    const p = S.player; if (!p) return;
    // behind-the-ball view: shooter seen from back, slightly left of the ball
    let run = 0;
    if (S.phase === "kick" || S.phase === "after") run = Math.min(1, S.t / 0.25);
    const x = 215 + run * 55, y = 760 - run * 40;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "rgba(0,0,0,0.28)"; ctx.beginPath(); ctx.ellipse(0, 4, 40, 9, 0, 0, Math.PI * 2); ctx.fill();
    // legs
    ctx.fillStyle = p.skin;
    ctx.fillRect(-22, -60, 17, 58);
    ctx.save(); ctx.translate(12, -58); ctx.rotate(run * -0.9); ctx.fillRect(-8, 0, 17, 58); ctx.restore();
    // shorts
    ctx.fillStyle = p.shorts; roundRect(-28, -92, 56, 36, 6); ctx.fill();
    // shirt
    ctx.fillStyle = p.shirt; roundRect(-36, -170, 72, 84, 12); ctx.fill();
    if (p.stripes) { ctx.fillStyle = p.shirt2; for (let i = -30; i < 34; i += 18) ctx.fillRect(i, -168, 8, 80); }
    if (p.check) { ctx.fillStyle = p.shirt2; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if ((r + c) % 2 === 0) ctx.fillRect(-36 + c * 18, -170 + r * 21, 18, 21); }
    // arms
    ctx.strokeStyle = p.shirt; ctx.lineWidth = 16; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-32, -160); ctx.lineTo(-52, -110 - run * 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(32, -160); ctx.lineTo(54, -112 - run * 30); ctx.stroke();
    // name + number on back
    const dark = isLight(p.shirt) && !p.stripes ? "#111" : "#fff";
    ctx.fillStyle = dark; ctx.textAlign = "center"; ctx.direction = "ltr";
    ctx.font = "900 40px Cairo, sans-serif"; ctx.fillText(String(p.num), 0, -112);
    // head & hair
    ctx.fillStyle = p.skin; ctx.beginPath(); ctx.arc(0, -190, 20, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = p.hair; ctx.beginPath(); ctx.arc(0, -194, 20, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
    ctx.restore();
  }

  function ballPos() {
    if (!S.shot || (S.phase !== "kick" && S.phase !== "after")) return { ...BALL_START, r: 20 };
    const o = S.shot;
    const g = goalRect();
    const dur = 0.85;
    const p = Math.min(1, S.t / dur);
    const tx = g.x + o.target.x * g.w, ty = g.y + o.target.y * g.h;
    const e = 1 - Math.pow(1 - p, 1.6);
    let x = BALL_START.x + (tx - BALL_START.x) * e;
    let y = BALL_START.y + (ty - BALL_START.y) * e;
    // curve
    const curve = o.aim === "c" ? 0 : (o.aim[1] === "l" ? 1 : -1);
    x += Math.sin(p * Math.PI) * 40 * curve;
    if (o.aim === "c") y -= Math.sin(p * Math.PI) * 120; // chip
    let r = 20 - 11 * e;
    if (p >= 1) {
      const after = S.t - dur;
      if (o.kind === "post") { x += (o.target.x < 0.5 ? -1 : 1) * after * 160; y += after * 60 - Math.sin(Math.min(1, after) * Math.PI) * 30; }
      else if (o.kind === "over") { y -= after * 40; }
      else if (o.kind === "saved") { x += (o.keeperTarget - 0.5) * after * 120; y += after * 220; }
      else if (o.scored) { y += Math.min(after, 0.3) * 40; }
    }
    return { x, y, r };
  }

  function drawBall(time) {
    const b = ballPos();
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(b.x, Math.min(b.y + b.r + 4, 720), b.r * 0.9, b.r * 0.3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.translate(b.x, b.y);
    ctx.rotate(time / 200);
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#222"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = "#111";
    ctx.beginPath();
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 - Math.PI / 2; const px = Math.cos(a) * b.r * 0.38, py = Math.sin(a) * b.r * 0.38; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
    ctx.closePath(); ctx.fill();
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath(); ctx.arc(Math.cos(a) * b.r * 0.85, Math.sin(a) * b.r * 0.85, b.r * 0.16, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function drawParticles() {
    S.particles.forEach((pt) => {
      ctx.globalAlpha = Math.max(0, pt.life);
      ctx.fillStyle = pt.c;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function drawIntroHint() {
    if (S.phase !== "intro" || S.introT < 1.2) return;
    ctx.save();
    ctx.globalAlpha = 0.6 + Math.sin(S.introT * 5) * 0.4;
    ctx.fillStyle = "#fff"; ctx.font = "900 22px Cairo, sans-serif"; ctx.textAlign = "center"; ctx.direction = "rtl";
    ctx.fillText("المس الشاشة للمتابعة 👆", 300, 470);
    ctx.restore();
  }

  // ---------------- Update loop ----------------
  let last = performance.now();
  let impactDone = false;
  function update(dt, time) {
    if (S.screen !== "play" && S.screen !== "result") return;
    if (S.phase === "intro") {
      S.introT += dt;
      S.bubble = Math.min(1, S.introT / 0.4);
      if (S.introT > 3.2) beginAim();
    }
    if (S.phase === "timing") {
      S.marker += S.markerDir * S.markerSpeed * dt;
      if (S.marker >= 1) { S.marker = 1; S.markerDir = -1; }
      if (S.marker <= 0) { S.marker = 0; S.markerDir = 1; }
      els.marker.style.left = (S.marker * 100) + "%";
    }
    if (S.phase === "kick") {
      S.t += dt;
      const dur = 0.85;
      const o = S.shot;
      // keeper reacts after 0.3s
      const kp = Math.max(0, Math.min(1, (S.t - 0.28) / 0.55));
      const target = o.keeperTarget;
      S.keeperDive = { x: 0.5 + (target - 0.5) * kp, y: 0.5 + ((o.keeperDiveY ?? 0.6) - 0.5) * kp, p: kp };
      if (S.t >= dur && !impactDone) {
        impactDone = true;
        if (o.scored) { S.netRipple = 1; }
        else if (o.kind === "post") { SFX.post(); S.shake = 1; }
        else if (o.kind === "saved") { SFX.save(); }
        else if (o.kind === "over" || o.kind === "wide") { /* whistle later */ }
        if (!o.scored && (o.kind === "over" || o.kind === "wide")) setTimeout(() => SFX.whistle(), 250);
        if (o.kind === "post") setTimeout(() => SFX.whistle(), 350);
      }
      if (S.t >= dur + 0.9) {
        S.phase = "after";
        impactDone = false;
        finishShot();
      }
    }
    if (S.netRipple > 0) S.netRipple = Math.max(0, S.netRipple - dt * 0.6);
    if (S.shake > 0) S.shake = Math.max(0, S.shake - dt * 2);
  }

  function render(time) {
    if (els.play.hidden) return;
    ctx.setTransform(els.canvas.width / W, 0, 0, els.canvas.height / H, 0, 0);
    ctx.save();
    if (S.shake > 0) ctx.translate((Math.random() - 0.5) * 10 * S.shake, (Math.random() - 0.5) * 10 * S.shake);
    drawStadium(time);
    drawGoal(time);
    drawZones(time);
    // ball behind keeper? keeper in front of goal line; ball goes into net behind keeper -> draw ball then keeper if scored and past
    const b = ballPos();
    const ballInNet = S.shot && S.shot.scored && (S.phase === "kick" || S.phase === "after") && S.t > 0.8;
    if (ballInNet) { drawBall(time); drawKeeper(time); }
    else { drawKeeper(time); }
    drawShooter();
    if (!ballInNet) drawBall(time);
    drawParticles();
    if (S.phase === "intro") drawSpeechBubble(S.bubble * (S.introT > 2.8 ? Math.max(0, (3.2 - S.introT) / 0.4) : 1));
    drawIntroHint();
    ctx.restore();
  }

  function loop(time) {
    const dt = Math.min(0.05, (time - last) / 1000); last = time;
    update(dt, time);
    render(time);
    requestAnimationFrame(loop);
  }

  // ---------------- Init ----------------
  renderGrid();
  initGate();
  updateHud();
  resize();
  requestAnimationFrame(loop);

  // Debug/testing hook
  window.__penalty = {
    state: S, players: PLAYERS, keeper: KEEPER, zones: ZONES,
    pick: (id) => { const p = PLAYERS.find((x) => x.id === id); if (p) pickPlayer(p); },
    beginAim, chooseAim, lockTiming,
    setMarker: (v) => { S.marker = v; },
    unlock: () => { store.set(LS.follow, "1"); setUnlocked(true); }
  };
})();
