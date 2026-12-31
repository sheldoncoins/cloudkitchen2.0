/* Programmable kitchen: any recipe is a program built from a fixed set of skills (OPS), run on shared stations.
   One day, in minutes from midnight. Orders arrive online all day; dishes move between stations on carts, are packed
   by people, and leave with riders. All prices, speeds and error rates are assumptions, not measurements. */
(function (root) {
  // station: name, zone, price in AED, minutes to clean after use
  const STATIONS = {
    store: ['Ingredient store', 'prep', 44000, 0], bench: ['Prep bench', 'prep', 11000, 2], mortar: ['Stone mortar', 'prep', 14500, 4],
    grinder: ['Wet grinder', 'prep', 18500, 4], roller: ['Dough roller', 'prep', 29500, 3],
    hob: ['Hob', 'hot', 11000, 1], griddle: ['Griddle', 'hot', 22000, 3], steamer: ['Steamer', 'hot', 18500, 2], fryer: ['Fryer', 'hot', 18500, 2], oven: ['Oven', 'hot', 33000, 1],
    wok: ['Wok burner', 'fire', 22000, 3], stone: ['Stone oven', 'fire', 73500, 1], tandoor: ['Tandoor', 'fire', 29500, 1], grill: ['Charcoal grill', 'fire', 36500, 4],
    pack: ['Packing counter', 'pack', 9000, 0] };
  const ZONES = { prep: 'Prep', hot: 'Hot line', fire: 'Fire wall', pack: 'Packing' };
  // skill: station, kind (hand = speed depends on who does it, tend = fixed time with a hand on it, wait = fixed time, unattended), difficulty
  const OPS = {
    pick: ['store', 'hand', 'e'], wash: ['bench', 'hand', 'e'], peel: ['bench', 'hand', 'm'], chop: ['bench', 'hand', 'm'], slice: ['bench', 'hand', 'm'], fillet: ['bench', 'hand', 'h'],
    mix: ['bench', 'hand', 'e'], knead: ['bench', 'hand', 'm'], shape: ['bench', 'hand', 'h'], fold: ['bench', 'hand', 'h'], skewer: ['bench', 'hand', 'm'], layer: ['bench', 'hand', 'm'],
    dress: ['bench', 'hand', 'e'], carve: ['bench', 'hand', 'h'], pound: ['mortar', 'hand', 'm'], grind: ['grinder', 'hand', 'e'], roll: ['roller', 'hand', 'h'],
    rest: [null, 'wait', 'e'], marinate: [null, 'wait', 'e'], boil: ['hob', 'wait', 'e'], simmer: ['hob', 'wait', 'e'], pressure: ['hob', 'wait', 'e'],
    fry: ['hob', 'tend', 'm'], stir: ['hob', 'tend', 'm'], temper: ['hob', 'tend', 'm'], sear: ['hob', 'tend', 'm'], toss: ['wok', 'tend', 'm'], deepfry: ['fryer', 'tend', 'm'],
    griddle: ['griddle', 'tend', 'h'], steam: ['steamer', 'wait', 'e'], bake: ['oven', 'wait', 'e'], stonebake: ['stone', 'tend', 'h'], tandoor: ['tandoor', 'tend', 'h'], grill: ['grill', 'tend', 'm'],
    pack: ['pack', 'hand', 'p'] };

  // Test menu. Each family is a dish pattern: [label, skill, minutes, after, hold]. hold = longest the result may wait before it is used.
  const FAM = {
    lentils: [['Wash lentils', 'wash', 4, []], ['Pressure-cook lentils', 'pressure', 22], ['Slice onions', 'slice', 5, []], ['Brown onions', 'fry', 18], ['Sizzle spices in ghee', 'temper', 2, , 3], ['Simmer together', 'simmer', 10, [1, 4]], ['Finish', 'dress', 2]],
    layeredrice: [['Slice onions', 'slice', 8, []], ['Fry onions crisp', 'fry', 16], ['Pound spices', 'pound', 6, []], ['Cook meat', 'stir', 25, [1, 2]], ['Parboil rice', 'boil', 8, [], 6], ['Layer the pot', 'layer', 6, [3, 4]], ['Seal the pot', 'shape', 5], ['Steam on low heat', 'simmer', 30]],
    pancake: [['Boil potatoes', 'boil', 20, []], ['Peel and crush', 'peel', 6], ['Fry filling', 'fry', 10], ['Grind chutney', 'grind', 6, []], ['Cook on the griddle', 'griddle', 24, [2], 4], ['Fill and fold', 'fold', 5, [3, 4], 5]],
    pounded_curry: [['Pound paste', 'pound', 18, []], ['Cut meat and vegetables', 'chop', 7, []], ['Fry paste in cream', 'toss', 9, [0]], ['Simmer', 'simmer', 14, [2, 1]], ['Season', 'dress', 2]],
    dumpling: [['Knead dough', 'knead', 8, []], ['Rest dough', 'rest', 30], ['Mix filling', 'chop', 10, []], ['Roll wrappers', 'roll', 18, [1], 15], ['Fold dumplings', 'fold', 22, [2, 3], 15], ['Steam', 'steam', 11, , 6]],
    long_pasta: [['Chop vegetables fine', 'chop', 9, []], ['Sweat and brown', 'fry', 24], ['Simmer sauce', 'simmer', 150], ['Knead egg dough', 'knead', 10, []], ['Rest dough', 'rest', 30], ['Roll and cut', 'roll', 14, , 20], ['Boil pasta', 'boil', 4, [5], 2], ['Toss in sauce', 'stir', 2, [2, 6], 4]],
    quick_pasta: [['Cut ingredients', 'chop', 6, []], ['Cook sauce', 'stir', 9], ['Boil pasta', 'boil', 10, [], 2], ['Toss together', 'stir', 2, [1, 2], 4]],
    pizza: [['Prepare toppings', 'chop', 5, []], ['Stretch bases', 'shape', 7, [], 8], ['Top', 'dress', 4, [0, 1], 5], ['Bake and turn', 'stonebake', 6, , 5]],
    kebab_bread: [['Knead dough', 'knead', 9, []], ['Prove dough', 'rest', 60], ['Thread skewers', 'skewer', 9, []], ['Grill', 'grill', 13, , 8], ['Shape and bake bread', 'tandoor', 11, [1], 6], ['Herbs and yoghurt', 'dress', 3, [3, 4]]],
    rolled_rice: [['Wash rice', 'wash', 6, []], ['Cook rice', 'boil', 28], ['Season and cool', 'mix', 10, , 30], ['Slice fish', 'fillet', 10, [], 15], ['Press pieces', 'shape', 18, [2, 3]]],
    long_stew: [['Grind paste', 'grind', 8, []], ['Cut meat', 'chop', 7, []], ['Fry paste', 'fry', 9, [0]], ['Simmer', 'simmer', 160, [2, 1]], ['Stir until dark', 'stir', 22]],
    roast: [['Prepare and butter', 'shape', 8, []], ['Peel and cut vegetables', 'peel', 9, []], ['Roast', 'bake', 70, [0, 1]], ['Rest', 'rest', 15], ['Make gravy', 'stir', 8, [2]], ['Carve', 'carve', 6, [3, 4], 8]],
    stew_flatbread: [['Mince onions', 'chop', 10, []], ['Cook onions down', 'stir', 40], ['Simmer with meat', 'simmer', 50], ['Cook flatbreads', 'griddle', 20, [], 12], ['Combine', 'dress', 3, [2, 3]]],
    stirfry: [['Cut everything', 'slice', 10, []], ['Cook rice', 'boil', 20, [], 20], ['Toss on high flame', 'toss', 6, [0], 4], ['Plate up', 'dress', 2, [1, 2], 5]],
    noodle_soup: [['Cut vegetables', 'slice', 6, []], ['Simmer broth', 'simmer', 55], ['Slice meat', 'slice', 5, []], ['Boil noodles', 'boil', 4, [], 3], ['Assemble', 'dress', 3, [1, 2, 3], 5]],
    fritters: [['Mix batter', 'mix', 6, []], ['Rest batter', 'rest', 20], ['Cut vegetables', 'chop', 8, []], ['Fry in batches', 'deepfry', 12, [1, 2], 5], ['Grind dip', 'grind', 4, []], ['Finish', 'dress', 2, [3, 4], 6]],
    grilled: [['Trim and season', 'mix', 5, []], ['Marinate', 'marinate', 40], ['Grill', 'grill', 14, , 8], ['Chop salad', 'chop', 8, []], ['Finish', 'dress', 3, [2, 3]]],
    salad_grain: [['Boil grain', 'boil', 18, []], ['Cool grain', 'rest', 15], ['Chop vegetables', 'chop', 14, []], ['Dress', 'dress', 4, [1, 2]]],
    steamed_bun: [['Knead dough', 'knead', 10, []], ['Prove', 'rest', 60], ['Cook filling', 'fry', 14, []], ['Shape buns', 'fold', 15, [1, 2]], ['Second prove', 'rest', 20], ['Steam', 'steam', 12, , 8]],
    casserole: [['Slice vegetables', 'slice', 12, []], ['Fry slices', 'fry', 18], ['Make sauce', 'stir', 14, []], ['Layer', 'layer', 7, [1, 2]], ['Bake', 'bake', 45], ['Settle', 'rest', 12]],
    bread_curry: [['Cut and chop', 'chop', 9, []], ['Brown the base', 'stir', 16], ['Simmer', 'simmer', 25], ['Knead dough', 'knead', 7, []], ['Rest dough', 'rest', 20], ['Shape and bake bread', 'tandoor', 9, , 6], ['Finish', 'dress', 2, [2, 5]]],
    pilaf: [['Rinse rice', 'wash', 4, []], ['Slice', 'slice', 8, []], ['Fry aromatics', 'fry', 14], ['Cook covered', 'simmer', 24, [0, 2]], ['Rest covered', 'rest', 10], ['Fluff', 'dress', 2]] };
  const NIGHT = ['layeredrice', 'pancake', 'pizza', 'kebab_bread', 'roast', 'stew_flatbread'];

  function rng(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const normal = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.283185 * r());
  // n made-up recipes: every family in turn, with each time varied and sometimes a step added. They test load, they are not food.
  function menu(n, seed) {
    const r = rng(seed || 5), F = Object.keys(FAM), out = [];
    for (let i = 0; i < n; i++) { const f = F[i % F.length], k = Math.floor(i / F.length), first = k === 0;
      let st = FAM[f].map((s, j) => ({ label: s[0], op: s[1], min: first ? s[2] : Math.max(1, Math.round(s[2] * Math.exp(.35 * normal(r)))), after: s[3] || [j - 1], hold: s[4] || 45 }));
      if (!first && r() < .5) { const end = ends(st); st.push(r() < .5 ? { label: 'Make a side salad', op: 'chop', min: 4 + Math.round(r() * 8), after: [], hold: 45 } : { label: 'Cook a sauce', op: 'stir', min: 5 + Math.round(r() * 12), after: [], hold: 45 }); st.push({ label: 'Add the side', op: 'dress', min: 2, after: end.concat(st.length - 1), hold: 10 }); }
      out.push({ id: 't' + i, name: f.replace('_', ' ').replace(/^./, c => c.toUpperCase()) + ' ' + (k + 1), family: f, night: NIGHT.includes(f), steps: st }); }
    return out;
  }
  const ends = st => { const u = new Set(); st.forEach(s => s.after.forEach(a => u.add(a))); return st.map((_, i) => i).filter(i => !u.has(i)); };

  // Detailed program -> steps. Refuses anything a machine would have to guess.
  const HEATED = new Set(['boil', 'simmer', 'pressure', 'fry', 'stir', 'temper', 'sear', 'toss', 'deepfry', 'griddle', 'steam', 'bake', 'stonebake', 'tandoor', 'grill']);
  const SHAPED = new Set(['chop', 'slice', 'peel', 'fillet', 'roll', 'shape', 'fold', 'pound', 'grind', 'carve']);
  function load(prog) {
    const err = [], ids = {}, ing = new Set((prog.ingredients || []).map(x => x.id)), used = new Set();
    (prog.ingredients || []).forEach(x => { if (!(x.grams > 0)) err.push(`Ingredient ${x.id}: give the amount in grams`); if (!x.spec) err.push(`Ingredient ${x.id}: say exactly which kind to buy`); });
    const steps = (prog.steps || []).map((s, i) => { const at = `Step ${s.id || i + 1}`, o = OPS[s.do], u = s.until || {};
      if (!o || s.do === 'pick' || s.do === 'pack') err.push(`${at}: "${s.do}" is not a skill this kitchen has`);
      if (!s.id || s.id in ids) err.push(`${at}: needs its own id`);
      const from = s.after || (i ? [prog.steps[i - 1].id] : []); from.forEach(a => { if (!(a in ids)) err.push(`${at}: "${a}" is not an earlier step`); });
      (s.add || []).forEach(a => { if (!ing.has(a)) err.push(`${at}: "${a}" is not in the ingredients`); used.add(a); });
      if (!(u.minutes > 0)) err.push(`${at}: give the usual time in minutes`);
      if (HEATED.has(s.do)) { if (!s.temp) err.push(`${at}: give a temperature`); if (!u.sense || !u.target) err.push(`${at}: say what to sense and the target that ends it`); if (!u.range) err.push(`${at}: give the shortest and longest time allowed`); }
      if (SHAPED.has(s.do) && !s.result) err.push(`${at}: describe the finished size or texture`);
      if (!(s.hold > 0)) err.push(`${at}: say how many minutes the result may wait`);
      const k = i; ids[s.id] = k; return { label: s.label || s.id, op: s.do, min: u.minutes || 1, range: u.range, after: from.map(a => ids[a]), hold: s.hold || 45 }; });
    ing.forEach(x => { if (!used.has(x)) err.push(`Ingredient ${x}: no step uses it`); });
    if (!steps.length) err.push('The recipe has no steps');
    return { errors: err, recipe: { id: prog.id, name: prog.name, family: 'program', night: !!prog.night, steps } };
  }

  // Money, in AED, for a kitchen in Al Quoz, Dubai. Sources and confidence for each figure are in COSTS.md.
  const DUBAI = {
    rent: 90, fit: 450,            // per sq ft: yearly rent, one-off fit-out
    arm: 260, cart: 55,            // thousand each, installed
    wage: 5200, rider: 4500,       // all-in employer cost a month, for one kitchen worker and one rider with bike
    team: 180,                     // thousand a month: managers, chefs who program recipes, robot technicians, food safety, support
    fixed: 60,                     // thousand a month: licences, insurance, software, pest control, waste, cleaning
    food: 45, waste: 8, box: 6,    // per dish of four portions: ingredients, % wasted, packaging
    power: .44, kwhDish: 8, kwhM2: 1.2, // per kWh with surcharge; use per dish; use per m2 a day for cooling, cold rooms and extraction
    fee: 3, ads: 5, margin: 10 };  // % of price: card or platform fee, marketing, profit
  const HOURS = 190, FT = 10.764, YEAR = 360; // paid hours a worker really gives in a month after leave; sq ft in a m2; days open
  const DEFAULTS = { dishes: 300, spare: 1.5, peopleSpare: 1.5, speed: 60, rel: 99.9, detect: 90, help: 'h', autoStir: false, buffer: 20, asap: 60, spill: .1, range: 18, ...DUBAI };
  const person = (s, p) => s.op === 'pack' || p.help === 'all' || s.skill === 'h' && p.help !== 'none' || s.skill === 'm' && p.help === 'm';
  const needs = (s, p) => s.kind !== 'wait' && !(p.autoStir && s.op === 'stir');
  const mins = (s, p) => s.kind === 'hand' && !person(s, p) ? s.min / (p.speed / 100) : s.min;
  const moves = s => (s.kind === 'hand' ? Math.max(1, s.min * 1.5) : s.kind === 'tend' ? Math.max(1, s.min * .4) : .1) * ({ e: .5, m: 1, h: 4, p: 1 })[s.skill];
  const MOVE = 1.2; // planning allowance for one cart trip
  function compile(rec, p) {
    const st = [{ label: 'Pick and weigh ingredients', op: 'pick', min: 3, after: [], hold: 600 }].concat(rec.steps.map(s => ({ ...s, after: s.after.length ? s.after.map(a => a + 1) : [0] })));
    st.push({ label: 'Check, pack and label', op: 'pack', min: 3, after: ends(st), hold: 60 });
    st.forEach(s => { const o = OPS[s.op]; s.place = o[0]; s.kind = o[1]; s.skill = o[2]; s.next = []; });
    st.forEach((s, i) => s.after.forEach(a => st[a].next.push(i)));
    for (let i = st.length - 1; i >= 0; i--) { const s = st[i]; s.tail = mins(s, p) + Math.max(0, ...s.next.map(n => st[n].tail + (st[n].place && st[n].place !== s.place ? MOVE : 0))); }
    st.length0 = st[0].tail; return st;
  }

  // Shape of the day: chance density of ready times. Lunch, dinner and a steady trickle, 11:00 to 22:00.
  const PEAK = .22; // share of the day's dishes in the busiest hour
  function wanted(r) { const u = r(), t = u < .3 ? 785 + 40 * normal(r) : u < .8 ? 1170 + 50 * normal(r) : 660 + r() * 660; return Math.min(1320, Math.max(660, t)); }
  // How many of everything: average number busy at the peak, plus spare x its square root (small pools need more slack).
  function size(p, recipes) {
    const L = {}, H = { prep: 0, hot: 0, fire: 0 }; let P = 0, C = 0;
    recipes.forEach(x => compile(x, p).forEach(s => { const m = mins(s, p); if (s.place) L[s.place] = (L[s.place] || 0) + m + STATIONS[s.place][3] + MOVE; if (needs(s, p)) { if (person(s, p)) P += m; else H[STATIONS[s.place][1]] += m; } if (s.place) C += MOVE * 2 * s.after.length; }));
    const k = p.dishes * PEAK / 60 / recipes.length, n = (x, z) => x ? Math.max(1, Math.ceil(x * k + z * Math.sqrt(x * k))) : 0, st = {}, arms = {};
    for (const s in STATIONS) st[s] = n(L[s] || 0, p.spare); for (const z in H) arms[z] = n(H[z], p.spare);
    return { stations: st, arms, people: n(P, p.peopleSpare), carts: n(C, p.spare), riders: Math.ceil(p.dishes / 1.52 * PEAK / 60 * (2 * p.range + 4) + 1.5 * Math.sqrt(p.dishes / 1.52 * PEAK / 60 * (2 * p.range + 4))) };
  }
  // Positions in metres: four zones side by side, each a grid with 2.2 m between stations.
  function layout(K) {
    const list = [], zones = {}; let x = 1.5; const total = Object.values(K.stations).reduce((a, b) => a + b, 0), rows = Math.max(4, Math.round(Math.sqrt(total * 1.0 / 1.9)));
    for (const z in ZONES) { const mine = Object.keys(STATIONS).filter(s => STATIONS[s][1] === z).flatMap(s => Array.from({ length: K.stations[s] }, () => s)); const cols = Math.ceil(mine.length / rows); if (!cols) continue;
      zones[z] = { x: x - 1.1, w: cols * 2.2 }; mine.forEach((s, i) => list.push({ i: list.length, s, z, x: x + Math.floor(i / rows) * 2.2, y: 1.5 + (i % rows) * 2.2 })); x += cols * 2.2 + 1.6; }
    return { list, zones, w: x, h: rows * 2.2 + 1, area: Math.round(x * (rows * 2.2 + 1) * 1.35) }; // 35% more for walls, cold store and staff
  }
  function Heap() { const h = []; let q = 0; const lt = (a, b) => a.t < b.t || a.t === b.t && a.q < b.q; return {
    get size() { return h.length; }, push(e) { e.q = q++; let i = h.push(e) - 1; while (i) { const p = (i - 1) >> 1; if (!lt(h[i], h[p])) break; [h[p], h[i]] = [h[i], h[p]]; i = p; } },
    pop() { const top = h[0], x = h.pop(); if (h.length) { h[0] = x; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= h.length) break; if (c + 1 < h.length && lt(h[c + 1], h[c])) c++; if (!lt(h[c], h[i])) break; [h[c], h[i]] = [h[i], h[c]]; i = c; } } return top; } }; }

  function day(p, recipes, seed, K, wantLog) {
    const r = rng(seed), heap = Heap(), lay = layout(K), rel = p.rel / 100, det = p.detect / 100, prog = recipes.map(x => compile(x, p));
    const free = {}; for (const s in STATIONS) free[s] = []; lay.list.forEach(s => free[s.s].push(s));
    const arms = { ...K.arms }, orders = [], log = [], trips = [], ready = [], jobs = [], shelf = [], waits = {}; let people = K.people, carts = K.carts, riders = K.riders, now = 0;
    const sum = { restart: 0, redo: 0, spill: 0, busy: {}, metres: 0, held: 0, kinds: {} }, wait = (k, m) => waits[k] = (waits[k] || 0) + m;
    const occupy = (k, d) => { const a = Math.max(0, Math.min(now + d, 1200) - Math.max(now, 1110)); sum.busy[k] = (sum.busy[k] || 0) + a; };
    for (let n = 0, i = 0; n < p.dishes; i++) {
      const u = r(), k = Math.min(p.dishes - n, u < .6 ? 1 : u < .88 ? 2 : 3), trip = Math.max(5, p.range * (.45 + 1.1 * r())), want = wanted(r), o = { i, trip, dishes: [], out: null, door: null };
      for (let j = 0; j < k; j++) { const m = Math.floor(r() * recipes.length); o.dishes.push({ o, m, done: null, lost: false, wrong: false, held: false, restarts: 0 }); }
      // Soonest honest time: the slowest dish cooked as written, plus a buffer. "As soon as possible" customers get that; others booked ahead.
      const need = Math.max(...o.dishes.map(d => prog[d.m].length0)) + p.buffer, night = o.dishes.some(d => recipes[d.m].night), asap = !night && r() * 100 < p.asap;
      o.need = need; o.asap = asap; o.placed = asap ? Math.max(480, want - need) : night ? -600 : Math.max(-600, want - need - 60 - r() * 600); o.ready = Math.max(want, asap ? o.placed + need : 0); o.promise = o.ready + trip;
      n += k; orders.push(o); o.dishes.forEach(d => { d.i = sum.n = (sum.n || 0) + 1; heap.push({ t: Math.max(300, o.placed, o.ready - need), k: 'begin', d }); });
    }
    lay.list.forEach(s => { let t = -Math.log(1 - r()) * 9000; while (t < 1440) { heap.push({ t, k: 'down', s }); t += 40 - Math.log(1 - r()) * 9000; } });
    function begin(d) { d.gen = (d.gen || 0) + 1; d.st = prog[d.m].map(s => ({ s, d, gen: d.gen, state: 0, tries: 0, at: null, end: 0 })); d.live = 0; d.scrap = false; mark(d); }
    function mark(d) { d.st.forEach(x => { if (x.state === 0 && x.s.after.every(a => d.st[a].state === 4)) { x.state = 1; x.ready = now; x.latest = d.o.ready - x.s.tail; const go = x.s.op === 'pick' ? now : x.latest - p.buffer; if (go > now + .01) heap.push({ t: go, k: 'wake', x, gen: d.gen }); else { x.from = now; enlist(x); } } }); }
    const enlist = x => { x.key = Math.min(x.latest, x.s.after.length ? Math.min(...x.s.after.map(a => x.d.st[a].end + x.d.st[a].s.hold - 30)) : 1e9); ready.push(x); };
    const dist = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
    // A result that can't wait (drained pasta, a crisp dosa) is not started until everything it joins will be ready in time.
    function early(x) { if (p.sync === false || x.s.hold > 15) return false; const mine = now + mins(x.s, p); let at = 0;
      x.s.next.forEach(n => x.d.st[n].s.after.forEach(a => { const y = x.d.st[a]; if (y === x || y.state === 4) return; at = Math.max(at, y.state === 3 ? y.t1 : now + Math.max(0, y.s.tail - x.d.st[n].s.tail)); }));
      if (at <= mine + .5) return false; if (!(x.tick > now)) { x.tick = now + Math.max(.5, at - mine); heap.push({ t: x.tick, k: 'tick' }); } return true; }
    function take(x) { if (early(x)) return false; // claim a station: the same one if the pot is already there, else the nearest free one
      const s = x.s, from = s.after.map(a => x.d.st[a]).filter(y => y.at); if (!s.place) { x.state = 2; x.need = 0; perform(x); return true; }
      const F = free[s.place]; if (!F.length) return false; let bi = 0, bd = 1e9; F.forEach((c, i) => { const m = from.reduce((n, y) => n + dist(c, y.at), 0) + (c.down > now ? 1e6 : 0); if (m < bd) { bd = m; bi = i; } }); if (F[bi].down > now) return false;
      const c = F.splice(bi, 1)[0]; x.at = c; x.state = 2; x.d.live++; wait(s.place, now - x.from); x.need = 0;
      from.forEach(y => { if (y.at !== c) { x.need++; jobs.push({ x, a: y.at, b: c, t: now, gen: x.d.gen }); } }); x.arrived = now; if (!x.need) hands.push(x); return true;
    }
    const hands = [];
    function perform(x) {
      const s = x.s, d = x.d; x.who = !needs(s, p) ? 'none' : x.force || person(s, p) ? 'person' : 'arm'; if (x.who === 'person') people--; else if (x.who === 'arm') arms[STATIONS[s.place][1]]--;
      if (s.place) wait(x.who === 'person' ? 'people' : 'arms', now - x.arrived); else d.live++;
      s.after.forEach(a => { const y = d.st[a]; if (now - y.end > y.s.hold && s.op !== 'pack') { d.held = true; const k = y.s.op + ' > ' + s.op; sum.kinds[k] = (sum.kinds[k] || 0) + 1; } });
      let m = s.kind === 'hand' ? s.min * Math.exp(.12 * normal(r)) / (x.who === 'person' ? 1 : p.speed / 100) : s.range ? s.range[0] + (s.range[1] - s.range[0]) * Math.min(1, Math.max(0, .5 + .2 * normal(r))) : s.min * (1 + .06 * normal(r)); m = Math.max(.5, m); x.state = 3; x.t0 = now; x.t1 = now + m;
      if (s.place) occupy(s.place, m); if (x.who !== 'none') occupy(x.who === 'person' ? 'people' : 'arms', m);
      if (wantLog) log.push({ d: d.i, g: d.gen, n: d.st.indexOf(x), m: d.m, l: s.label, s: x.at ? x.at.i : -1, who: x.who, z: s.place ? STATIONS[s.place][1] : null, t0: now, t1: now + m }); heap.push({ t: now + m, k: 'end', x });
    }
    const giveBack = (x, keep) => { if (x.at && x.held !== 'gone') { x.held = 'gone'; const c = x.at; if (keep) free[c.s].push(c); else heap.push({ t: now + STATIONS[c.s][3], k: 'clean', c }); } };
    function scrap(d, spilled) { if (d.scrap) return; d.scrap = true; if (spilled) sum.spill++; sum.restart++; d.restarts++; }
    function settle(d) { // everything running for a spoiled dish has stopped: start again, or give up after three tries
      d.live = 0; if (d.restarts > 2) { d.lost = true; ship(d.o); } else { d.wrong = false; d.held = false; begin(d); } }
    function ship(o) { if (o.dishes.every(d => d.done !== null || d.lost)) { if (o.dishes.every(d => d.lost)) return; o.packed = now; shelf.push(o); if (o.ready - 8 > now) heap.push({ t: o.ready - 8, k: 'tick' }); } }
    function end(x) {
      const s = x.s, d = x.d; if (x.who === 'person') people++; else if (x.who === 'arm') arms[STATIONS[s.place][1]]++;
      const ok = x.who === 'person' ? .9999 : rel;
      if (!d.scrap && r() > Math.pow(ok, moves(s))) { if (r() < det) { if (s.kind !== 'wait' && s.op !== 'pick' && s.op !== 'pack' && r() < .25) scrap(d); else { sum.redo++; if (++x.tries > 2) x.force = true; x.state = 2; x.arrived = now; if (s.place) hands.push(x); else { d.live--; perform(x); } return; } } else d.wrong = true; }
      d.live--; x.state = 4; x.end = now; if (d.scrap) { giveBack(x); if (!d.live) settle(d); return; }
      if (s.op === 'pack') { giveBack(x, true); d.done = now; ship(d.o); return; }
      mark(d);
      const stay = x.at && s.next.map(n => d.st[n]).find(y => y.state === 1 && y.s.place === s.place && y.from === now); // next step in the same pot on the same station
      if (stay) { ready.splice(ready.indexOf(stay), 1); x.held = 'gone'; stay.at = x.at; stay.state = 2; d.live++; stay.need = 0; stay.s.after.forEach(a => { const y = d.st[a]; if (y !== x && y.at && y.at !== x.at) { stay.need++; jobs.push({ x: stay, a: y.at, b: x.at, t: now, gen: d.gen }); } }); stay.arrived = now; if (!stay.need) hands.push(stay); }
      else giveBack(x);
    }
    function drop(x) { giveBack(x, true); x.state = 9; x.d.live--; if (!x.d.live) settle(x.d); }
    function dispatch() {
      for (let again = true; again;) { again = false;
        ready.sort((a, b) => a.key - b.key); for (let i = 0; i < ready.length; i++) { const x = ready[i]; if (x.d.scrap || x.gen !== x.d.gen) { ready.splice(i--, 1); continue; } if (take(x)) ready.splice(i--, 1); }
        jobs.sort((a, b) => a.x.key - b.x.key); while (carts && jobs.length) { const j = jobs.shift(); if (j.x.d.scrap) { if (--j.x.need === 0) { drop(j.x); again = true; } continue; } carts--; wait('carts', now - j.t); const m = dist(j.a, j.b), t = .6 + m / 45; sum.metres += m; occupy('carts', t); if (wantLog) trips.push({ d: j.x.d.i, m: j.x.d.m, a: j.a.i, b: j.b.i, t0: now, t1: now + t }); heap.push({ t: now + t, k: 'arrive', j }); }
        hands.sort((a, b) => a.key - b.key); for (let i = 0; i < hands.length; i++) { const x = hands[i]; if (x.d.scrap) { hands.splice(i--, 1); drop(x); again = true; continue; } const s = x.s; if (needs(s, p) && (x.force || person(s, p) ? !people : !arms[STATIONS[s.place][1]])) continue; hands.splice(i--, 1); perform(x); }
      }
      shelf.sort((a, b) => a.promise - b.promise); for (let i = 0; i < shelf.length && riders; i++) { const o = shelf[i]; if (now < o.ready - 8.01) continue; shelf.splice(i--, 1); riders--; o.out = now; occupy('riders', o.trip * 2 + 4); heap.push({ t: now + o.trip + 2, k: 'door', o }); heap.push({ t: now + 2 * o.trip + 4, k: 'rider' }); }
    }
    while (heap.size) { const e = heap.pop(); if (e.t > 1740) break; now = e.t;
      if (e.k === 'begin') begin(e.d); else if (e.k === 'wake') { if (e.gen === e.x.d.gen && !e.x.d.scrap && e.x.state === 1) { e.x.from = now; enlist(e.x); } } else if (e.k === 'end') end(e.x);
      else if (e.k === 'clean') free[e.c.s].push(e.c); else if (e.k === 'down') { e.s.down = now + 40; heap.push({ t: now + 40, k: 'tick' }); } else if (e.k === 'rider') riders++; else if (e.k === 'door') e.o.door = now;
      else if (e.k === 'arrive') { carts++; const x = e.j.x; if (!x.d.scrap && r() * 100 < p.spill) scrap(x.d, true); if (--x.need === 0) { x.arrived = now; if (x.d.scrap) drop(x); else hands.push(x); } }
      dispatch(); }
    return { orders, log, trips, waits, sum, lay };
  }

  const EARLY = 15, LATE = 10;
  function capital(p, K, area) { return { 'Robot arms': Object.values(K.arms).reduce((a, b) => a + b, 0) * p.arm * 1000, 'Fit-out': area * FT * p.fit, Stations: Object.entries(K.stations).reduce((a, [s, c]) => a + c * STATIONS[s][2], 0), Carts: K.carts * p.cart * 1000 }; }
  // n = dishes a day. Machines cost 35% of their price a year (20% wear over five years, 8% upkeep, 7% finance); fit-out 20%.
  function cost(p, K, area, n, restarts) {
    const c = capital(p, K, area), y = 1 / YEAR / n, m = 12 * y;
    return { Ingredients: p.food * (1 + p.waste / 100) * (n + restarts) / n, 'Kitchen staff': K.people * 14 * p.wage / HOURS / n, 'Managers and technicians': p.team * 1000 * m, 'Robot arms': c['Robot arms'] * .35 * y, Stations: c.Stations * .35 * y, Carts: c.Carts * .35 * y, 'Fit-out': c['Fit-out'] * .2 * y,
      Rent: area * FT * p.rent * y, 'Electricity and water': (p.kwhDish * n + p.kwhM2 * area) * p.power * 1.1 / n, 'Licences, insurance, other': p.fixed * 1000 * m, Packaging: p.box, Riders: K.riders * 8 * p.rider / HOURS / n };
  }
  // Menu price that covers cost, fees, marketing and profit. VAT of 5% is added on top.
  const price = (p, total, fee) => { const k = 1 - ((fee === undefined ? p.fee : fee) + p.ads + p.margin) / 100; return k > 0 ? total / k * 1.05 : Infinity; };
  function run(p, recipes, days, K, seed) {
    K = K || size(p, recipes); const a = { days, K, n: 0, orders: 0, onTime: 0, late: 0, early: 0, lost: 0, wrong: 0, held: 0, good: 0, restart: 0, redo: 0, spill: 0, metres: 0, waits: {}, busy: {}, kinds: {}, asap: [], first: null };
    for (let d = 0; d < days; d++) { const x = day(p, recipes, (seed || 11) + d * 977, K, d === 0); if (!d) a.first = x;
      x.orders.forEach(o => { a.orders++; if (o.asap) a.asap.push(o.promise - o.placed); const dt = o.door === null ? null : o.door - o.promise, on = dt !== null && dt <= LATE && dt >= -EARLY && !o.dishes.some(d => d.lost); if (on) a.onTime++; else if (dt !== null && dt < -EARLY) a.early++; else a.late++; o.on = on; let g = on;
        o.dishes.forEach(d => { a.n++; if (d.lost || d.done === null) a.lost++; if (d.wrong) a.wrong++; if (d.held) a.held++; if (d.wrong || d.held) g = false; }); if (g) a.good++; });
      for (const k in x.waits) a.waits[k] = (a.waits[k] || 0) + x.waits[k]; for (const k in x.sum.busy) a.busy[k] = (a.busy[k] || 0) + x.sum.busy[k]; for (const k in x.sum.kinds) a.kinds[k] = (a.kinds[k] || 0) + x.sum.kinds[k]; a.restart += x.sum.restart; a.redo += x.sum.redo; a.spill += x.sum.spill; a.metres += x.sum.metres; }
    const cap = { ...K.stations, people: K.people, carts: K.carts, riders: K.riders, arms: Object.values(K.arms).reduce((x, y) => x + y, 0) }; for (const k in a.busy) a.busy[k] /= days * 90 * cap[k];
    a.area = a.first.lay.area; a.asap.sort((x, y) => x - y); a.cost = cost(p, K, a.area, a.n / days, a.restart / days); a.total = Object.values(a.cost).reduce((x, y) => x + y, 0); a.capital = capital(p, K, a.area); a.price = price(p, a.total); return a;
  }
  root.Factory = { STATIONS, ZONES, OPS, FAM, DEFAULTS, DUBAI, price, menu, load, compile, size, layout, day, run, person, needs, EARLY, LATE };
})(typeof window === 'undefined' ? globalThis : window);
