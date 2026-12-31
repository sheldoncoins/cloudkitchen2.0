/* Programmable kitchen: any recipe is a program built from a fixed set of skills (OPS), run on shared stations.
   One day, in minutes from midnight. Orders arrive online all day; dishes move between stations on carts, are packed
   by people, and leave with riders. All prices, speeds and error rates are assumptions, not measurements. */
(function (root) {
  // station: name, zone, price in AED, minutes to clean after use
  const STATIONS = {
    store: ['Ingredient store', 'prep', 44000, 0], bench: ['Prep bench', 'prep', 11000, 3], mortar: ['Stone mortar', 'prep', 14500, 4],
    grinder: ['Wet grinder', 'prep', 18500, 4], roller: ['Dough roller', 'prep', 29500, 3],
    hob: ['Hob', 'hot', 11000, 2], griddle: ['Griddle', 'hot', 22000, 3], steamer: ['Steamer', 'hot', 18500, 2], fryer: ['Fryer', 'hot', 18500, 2], oven: ['Oven', 'hot', 33000, 1],
    wok: ['Wok burner', 'fire', 22000, 3], stone: ['Stone oven', 'fire', 73500, 1], tandoor: ['Tandoor', 'fire', 29500, 1], grill: ['Charcoal grill', 'fire', 36500, 4],
    pack: ['Packing counter', 'pack', 9000, 0], sink: ['Pot wash', 'wash', 15000, 0] };
  // average electric load in kW while a station is in use
  const KW = { bench: .1, mortar: .3, grinder: 1, roller: .5, hob: 1.8, griddle: 4, steamer: 5, fryer: 6, oven: 5, wok: 8, stone: 7, tandoor: 6, grill: 5, sink: 3, store: .3, pack: .2 };
  const ZONES = { prep: 'Prep', hot: 'Hot line', fire: 'Fire wall', pack: 'Taste and pack', wash: 'Pot wash' };
  // skill: station, kind (hand = speed depends on who does it, tend = fixed time with a hand on it, wait = fixed time, unattended), difficulty
  const OPS = {
    pick: ['store', 'hand', 'e'], wash: ['bench', 'hand', 'e'], peel: ['bench', 'hand', 'm'], chop: ['bench', 'hand', 'm'], slice: ['bench', 'hand', 'm'], fillet: ['bench', 'hand', 'h'],
    mix: ['bench', 'hand', 'e'], knead: ['bench', 'hand', 'm'], shape: ['bench', 'hand', 'h'], fold: ['bench', 'hand', 'h'], skewer: ['bench', 'hand', 'm'], layer: ['bench', 'hand', 'm'],
    dress: ['bench', 'hand', 'e'], carve: ['bench', 'hand', 'h'], pound: ['mortar', 'hand', 'm'], grind: ['grinder', 'hand', 'e'], roll: ['roller', 'hand', 'h'],
    rest: [null, 'wait', 'e'], marinate: [null, 'wait', 'e'], boil: ['hob', 'wait', 'e'], simmer: ['hob', 'wait', 'e'], pressure: ['hob', 'wait', 'e'],
    fry: ['hob', 'tend', 'm'], stir: ['hob', 'tend', 'm'], temper: ['hob', 'tend', 'm'], sear: ['hob', 'tend', 'm'], toss: ['wok', 'tend', 'm'], deepfry: ['fryer', 'tend', 'm'],
    griddle: ['griddle', 'tend', 'h'], steam: ['steamer', 'wait', 'e'], bake: ['oven', 'wait', 'e'], stonebake: ['stone', 'tend', 'h'], tandoor: ['tandoor', 'tend', 'h'], grill: ['grill', 'tend', 'm'],
    pack: ['pack', 'hand', 'p'], scrub: ['sink', 'hand', 'p'], taste: ['pack', 'hand', 't'] };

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
  // Minutes a dish keeps its quality after cooking, in good packaging (food science review, judgement)
  const LIFE = { lentils: 60, layeredrice: 60, pancake: 15, pounded_curry: 60, dumpling: 20, long_pasta: 25, quick_pasta: 20, pizza: 20, kebab_bread: 25, rolled_rice: 60, long_stew: 60, roast: 40, stew_flatbread: 50, stirfry: 20, noodle_soup: 40, fritters: 15, grilled: 30, salad_grain: 90, steamed_bun: 25, casserole: 60, bread_curry: 40, pilaf: 60, program: 60 };
  const NIGHT = ['layeredrice', 'pancake', 'pizza', 'kebab_bread', 'roast', 'stew_flatbread'];

  function rng(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const normal = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.283185 * r());
  // n made-up recipes: every family in turn, with each time varied and sometimes a step added. They test load, they are not food.
  // Real dish names for the made-up test recipes, ten for each pattern. After ten, another family's version of the same dish.
  const NAMES = {
    lentils: 'Yellow dal|Dal makhani|Sambar|Masoor dal tadka|Chana dal|Ethiopian misir wot|Egyptian koshari lentils|Turkish mercimek|Rajma|Dal palak',
    layeredrice: 'Hyderabadi biryani|Lucknow dum biryani|Sindhi biryani|Emirati machboos|Persian tahchin|Iraqi maqluba|Kolkata biryani|Thalassery biryani|Zereshk polo|Bukhari rice',
    pancake: 'Masala dosa|Mysore masala dosa|Buckwheat galette|Moong chilla|Ethiopian injera platter|Rava dosa|Banh xeo|Appam with stew|Baghrir|Pesarattu',
    pounded_curry: 'Thai green curry|Thai red curry|Massaman curry|Panang curry|Khmer amok|Jungle curry|Kerala fish curry|Laksa lemak|Goan xacuti|Yellow curry',
    dumpling: 'Nepali momo|Lamb jiaozi|Turkish manti|Uzbek manti|Prawn har gow|Potato pierogi|Chicken siu mai|Georgian khinkali|Beef mandu|Vegetable gyoza',
    long_pasta: 'Tagliatelle bolognese|Pappardelle with lamb ragu|Lasagne verdi|Pici with duck ragu|Maltagliati with beans|Orecchiette with braised beef|Tortellini in brodo|Cavatelli ragu|Goulash with nokedli|Fettuccine with oxtail',
    quick_pasta: 'Aglio e olio|Cacio e pepe|Penne arrabbiata|Spaghetti alla nerano|Pasta al limone|Linguine with prawns|Orzo with peas|Pasta alla norma|Puttanesca|Rigatoni with pesto',
    pizza: 'Pizza margherita|Pizza marinara|Turkish lahmacun|Zaatar manakish|Pide with cheese|Quattro formaggi|Focaccia di Recco|Cheese manakish|Tarte flambee with mushrooms|Pizza ortolana',
    kebab_bread: 'Seekh kebab with naan|Adana kebab|Chelo koobideh|Shish taouk with khubz|Chicken tikka with roti|Reshmi kebab|Kafta with bread|Suya with flatbread|Souvlaki pita|Bihari kebab',
    rolled_rice: 'Salmon nigiri|Tuna maki|Kimbap|Avocado uramaki|Chirashi bowl|Temari sushi|Prawn futomaki|Onigiri set|Hosomaki set|Musubi with egg',
    long_stew: 'Beef rendang|Nihari|Beef bourguignon without wine|Haleem|Gulyas|Feijoada with beef|Birria|Oxtail stew|Paya|Mole with chicken',
    roast: 'Roast chicken with gravy|Leg of lamb|Moroccan mechoui|Roast beef with vegetables|Lamb ouzi|Raan|Roast duck|Peruvian roast chicken|Stuffed turkey breast|Kleftiko',
    stew_flatbread: 'Doro wat|Keema with roti|Misal with bread|Fattah|Tharid|Saag with makki roti|Zigni|Nihari with paratha|Bamia with bread|Kadhi with bajra roti',
    stirfry: 'Kung pao chicken|Pad kra pao|Beef with black pepper|Mapo tofu|Lomo saltado|Bibim vegetables|Cashew chicken|Yu choy with garlic|Sichuan green beans|Bulgogi',
    noodle_soup: 'Pho bo|Chicken ramen|Laksa|Tom yum noodles|Udon in dashi|Beef noodle soup|Khao soi|Bun rieu|Soba in broth|Thukpa',
    fritters: 'Onion pakora|Falafel|Vegetable tempura|Akara|Medu vada|Samosa|Arancini|Courgette fritters|Prawn ukoy|Batata harra',
    grilled: 'Jerk chicken|Grilled sea bass|Lamb chops|Yakitori|Piri-piri chicken|Asado short rib|Grilled halloumi|Satay chicken|Hamour with lemon|Tandoori-style prawns',
    salad_grain: 'Tabbouleh|Quinoa salad|Kisir|Fattoush with bulgur|Freekeh salad|Som tam with sticky rice|Couscous salad|Moong sprout salad|Farro with roast peppers|Burmese tea-leaf salad',
    steamed_bun: 'Chicken bao|Custard bao|Char siu bao with chicken|Tibetan tingmo|Vegetable baozi|Siopao asado with beef|Gua bao with beef|Nikuman with chicken|Lotus-paste bun|Mantou with stew',
    casserole: 'Moussaka|Aubergine parmigiana|Shepherd\'s pie|Pastitsio|Gratin dauphinois|Imam bayildi|Macaroni bechamel|Enchiladas|Potato kugel|Bobotie',
    bread_curry: 'Butter chicken with naan|Chole bhature|Paneer butter masala|Kadai chicken with roti|Palak paneer|Trinidad chicken roti|Chicken korma with naan|Egg curry with paratha|Malai kofta|Roti canai with curry',
    pilaf: 'Kabuli pulao|Chicken plov|Jollof rice|Vegetable pulao|Lamb kabsa|Arroz con pollo|Mushroom pilaf|Mandi|Nasi goreng base rice|Paella with prawns' };
  function menu(n, seed) {
    const r = rng(seed || 5), F = Object.keys(FAM), out = [];
    for (let i = 0; i < n; i++) { const f = F[i % F.length], k = Math.floor(i / F.length), first = k === 0;
      let st = FAM[f].map((s, j) => ({ label: s[0], op: s[1], min: first ? s[2] : Math.max(1, Math.round(s[2] * Math.exp(.35 * normal(r)))), after: s[3] || [j - 1], hold: s[4] || 45 }));
      if (!first && r() < .5) { const end = ends(st); st.push(r() < .5 ? { label: 'Make a side salad', op: 'chop', min: 4 + Math.round(r() * 8), after: [], hold: 45 } : { label: 'Cook a sauce', op: 'stir', min: 5 + Math.round(r() * 12), after: [], hold: 45 }); st.push({ label: 'Add the side', op: 'dress', min: 2, after: end.concat(st.length - 1), hold: 10 }); }
      out.push({ id: 't' + i, name: NAMES[f].split('|')[k % 10] + (k > 9 ? ', version ' + (Math.floor(k / 10) + 1) : ''), family: f, night: NIGHT.includes(f), steps: st }); }
    return out;
  }
  const ends = st => { const u = new Set(); st.forEach(s => s.after.forEach(a => u.add(a))); return st.map((_, i) => i).filter(i => !u.has(i)); };

  // Detailed program -> steps. Refuses anything a machine would have to guess.
  const HEATED = new Set(['boil', 'simmer', 'pressure', 'fry', 'stir', 'temper', 'sear', 'toss', 'deepfry', 'griddle', 'steam', 'bake', 'stonebake', 'tandoor', 'grill']);
  const TEMP = { boil: [85, 105], simmer: [75, 105], pressure: [105, 130], fry: [90, 210], stir: [60, 210], temper: [120, 230], sear: [160, 300], toss: [180, 400], deepfry: [140, 200], griddle: [130, 280], steam: [90, 125], bake: [60, 300], stonebake: [250, 520], tandoor: [250, 520], grill: [150, 500] };
  const SHAPED = new Set(['chop', 'slice', 'peel', 'fillet', 'roll', 'shape', 'fold', 'pound', 'grind', 'carve']);
  function load(prog) {
    const err = [], ids = {}, ing = new Set((prog.ingredients || []).map(x => x.id)), used = new Set();
    (prog.ingredients || []).forEach(x => { if (!(x.grams > 0)) err.push(`Ingredient ${x.id}: give the amount in grams`); if (!x.spec) err.push(`Ingredient ${x.id}: say exactly which kind to buy`); });
    const steps = (prog.steps || []).map((s, i) => { const at = `Step ${s.id || i + 1}`, o = OPS[s.do], u = s.until || {};
      if (!o || s.do === 'pick' || ['pack', 'scrub', 'taste'].includes(s.do)) err.push(`${at}: "${s.do}" is not a skill this kitchen has`);
      if (!s.id || s.id in ids) err.push(`${at}: needs its own id`);
      const from = s.after || (i ? [prog.steps[i - 1].id] : []); from.forEach(a => { if (!(a in ids)) err.push(`${at}: "${a}" is not an earlier step`); });
      (s.add || []).forEach(a => { if (!ing.has(a)) err.push(`${at}: "${a}" is not in the ingredients`); used.add(a); });
      if (!(u.minutes > 0)) err.push(`${at}: give the usual time in minutes`);
      const lim = TEMP[s.do]; if (lim && s.temp && !(s.temp >= lim[0] && s.temp <= lim[1])) err.push(`${at}: ${s.temp} °C is outside what "${s.do}" can mean (${lim[0]} to ${lim[1]} °C)`);
      if (u.range && !(u.range[0] > 0 && u.range[0] <= u.minutes && u.minutes <= u.range[1])) err.push(`${at}: the usual time must lie between the shortest and the longest`); if (s.hold > 600) err.push(`${at}: a hold of ${s.hold} minutes is a separate storage step`);
      if (HEATED.has(s.do)) { if (!s.temp) err.push(`${at}: give a temperature`); if (!u.sense || !u.target) err.push(`${at}: say what to sense and the target that ends it`); if (!u.range) err.push(`${at}: give the shortest and longest time allowed`); }
      if (SHAPED.has(s.do) && !s.result) err.push(`${at}: describe the finished size or texture`);
      if (!(s.hold > 0)) err.push(`${at}: say how many minutes the result may wait`);
      const k = i; ids[s.id] = k; return { label: s.label || s.id, op: s.do, min: u.minutes || 1, range: u.range, after: from.map(a => ids[a]), hold: s.hold || 45 }; });
    const risk = (prog.ingredients || []).filter(x => /chicken|meat|lamb|beef|mutton|pork|duck|turkey|mince|fish|salmon|prawn|shrimp|egg/i.test(x.name || '')); if (risk.length && !(prog.safety && prog.safety.coreC >= 63)) err.push(`Contains ${risk[0].name.toLowerCase()}: give safety.coreC, the core temperature that makes it safe`);
    if (!Array.isArray(prog.allergens)) err.push('List the allergens, or an empty list if there are none');
    ing.forEach(x => { if (!used.has(x)) err.push(`Ingredient ${x}: no step uses it`); });
    if (!steps.length) err.push('The recipe has no steps');
    return { errors: err, recipe: { id: prog.id, name: prog.name, family: 'program', night: !!prog.night, steps } };
  }

  // Money, in AED, for a kitchen in Al Quoz, Dubai. Sources and confidence for each figure are in COSTS.md.
  const DUBAI = {
    rent: 105, fit: 800,            // per sq ft: yearly rent, one-off fit-out
    arm: 260, cart: 55,            // thousand each, installed
    wage: 5200, rider: 5500,       // all-in employer cost a month, for one kitchen worker and one rider with bike
    team: 180,                     // thousand a month: managers, chefs who program recipes, robot technicians, food safety, support
    fixed: 95, open: 6.5,                     // thousand a month: licences, insurance, software, pest control, waste, cleaning
    food: 40, packs: 'small', stock: 35, box: 6,    // per dish of four portions: ingredients, pack size bought, buyers and stock keepers (thousand a month), packaging
    power: .44, kwhDish: 1, kwhM2: 2.5, // per kWh with surcharge; use per dish beyond the stations; use per m2 a day for cooling, cold rooms and extraction
    fee: 3, ads: 5, margin: 10,
    nightMin: 35, use: 65, teachYears: 3, refund: 100 };   // worker minutes the evening before for a dish with an overnight step; % of paid hours that are busy with staggered shifts; years to write off robot teaching; % of the price given back when an order fails  // % of price: card or platform fee, marketing, profit
  const HOURS = 174, FT = 10.764, YEAR = 360; // paid hours a worker really gives in a month after leave; sq ft in a m2; days open
  const DEFAULTS = { swing: 15, swap: .3, pot: 1.2, taste: 70, pick: 5, pack: 4, dishes: 2000, meals: 3, spare: 1.5, peopleSpare: 1.5, speed: 60, rel: 99.9, detect: 90, help: 'h', autoStir: false, buffer: 15, asap: 60, spill: .1, range: 18, stops: 3, pool: 1, skew: .7, dense: 1, bulk: 4, ...DUBAI };
  // How good are the robots? today and likely (2027-28) follow the robotics review in ASSUMPTIONS.md. bold is a deliberately generous bet, not a forecast.
  // arm, cart, stirHob: AED thousand. teach: AED million for skills and recipes. usable: % of arms free of faults and not blocked on the rail.
  const ROBOTS = {
    today: { speed: 40, rel: 99.5, detect: 90, help: 'm', autoStir: true, swap: .5, spill: .1, arm: 450, cart: 55, crew: 0, team: 200, teach: 10, usable: 75, stirHob: 60 },
    likely: { speed: 80, rel: 99.9, detect: 95, help: 'h', autoStir: true, swap: .2, spill: .05, arm: 180, cart: 40, crew: 4, team: 200, teach: 10, usable: 85, stirHob: 40 },
    bold: { speed: 110, rel: 99.99, detect: 97, help: 'zero', autoStir: true, swap: .1, spill: .02, arm: 110, cart: 35, crew: 4, team: 160, teach: 6, usable: 90, stirHob: 25 } };
  Object.assign(DEFAULTS, ROBOTS.bold); // the page opens on the generous robot scenario the project asked for
  const PEOPLE = { ...ROBOTS.today, help: 'all', teach: 0, team: 150 };
  const person = (s, p) => s.skill === 't' || p.help !== 'zero' && (s.skill === 'p' || p.help === 'all' || s.skill === 'h' && p.help !== 'none' || s.skill === 'm' && p.help === 'm');
  const needs = (s, p) => s.kind !== 'wait' && !(p.autoStir && (s.op === 'stir' || s.op === 'fry'));
  const mins = (s, p) => (s.kind === 'hand' && !person(s, p) ? s.min / (p.speed / 100) : s.min) + (needs(s, p) && !person(s, p) ? p.swap : 0);
  const moves = s => (s.kind === 'hand' ? Math.max(1, s.min * 1.5) : s.kind === 'tend' ? Math.max(1, s.min * .4) : .1) * ({ e: .5, m: 1, h: 4, p: 1, t: 1 })[s.skill];
  const MOVE = 1.2; // planning allowance for one cart trip
  // Orders for the same dish and the same delivery slot can share one bigger pot. Work grows with the size: picking a little, cutting most of the way,
  // anything done piece by piece (folding, griddling, grilling, packing) in full, and a bigger pot takes slightly longer to heat.
  const PIECE = new Set(['shape', 'fold', 'roll', 'skewer', 'griddle', 'deepfry', 'grill', 'tandoor', 'stonebake', 'pack', 'layer']);
  const grow = (s, n) => n <= 1 ? 1 : n ** (s.op === 'pick' || s.op === 'scrub' ? .4 : s.op === 'taste' ? 0 : PIECE.has(s.op) ? 1 : OPS[s.op][1] === 'hand' ? .8 : s.op === 'rest' || s.op === 'marinate' ? 0 : .12);
  function compile(rec, p, n) {
    const st = [{ label: 'Pick and weigh ingredients', op: 'pick', min: p.pick, after: [], hold: 600 }].concat(rec.steps.map(s => ({ ...s, after: s.after.length ? s.after.map(a => a + 1) : [0] })));
    const last = ends(st); st.push({ label: 'Taste and check temperature', op: 'taste', min: 1.2, after: last, hold: 10 }); st.push({ label: 'Pack and label', op: 'pack', min: p.pack, after: [st.length - 1], hold: 60 });
    if (p.pot) st.push({ label: 'Wash pots and tools', op: 'scrub', min: p.pot * (1 + rec.steps.filter(s => OPS[s.op][0]).length), after: last, hold: 600 });
    st.forEach(s => { const o = OPS[s.op]; s.place = o[0]; s.kind = o[1]; s.skill = o[2]; s.next = []; if (n > 1) { const g = grow(s, n); s.min *= g; if (s.range) s.range = s.range.map(v => v * g); } });
    st.forEach((s, i) => s.after.forEach(a => st[a].next.push(i)));
    for (let i = st.length - 1; i >= 0; i--) { const s = st[i]; s.tail = mins(s, p) + Math.max(0, ...s.next.map(n => st[n].tail + (st[n].place && st[n].place !== s.place ? MOVE : 0))); }
    st.length0 = st[0].tail; return st;
  }

  // Shape of the day: chance density of ready times. Lunch, dinner and a steady trickle, 11:00 to 22:00.
  // meals 2: 11:00 to 22:00. meals 3 adds a breakfast rush from 7:00. meals 4: Ramadan, most orders wanted at sunset. meals 0: evenly spread from 7:00 to 22:00.
  const PEAK = { 0: 1 / 15, 2: .244, 3: .18, 4: .58 }, OPEN = { 0: 420, 2: 660, 3: 420, 4: 840 }, START = { 0: 60, 2: 300, 3: 60, 4: 480 }, SHIFT = { 0: 17, 2: 14, 3: 17, 4: 14 }; // share in the busiest hour, first and earliest work times, staffed hours
  function wanted(r, meals) { if (meals === 4) return r() < .7 ? 1085 + 22 * normal(r) : 1140 + r() * 180; if (meals === 0) return 420 + r() * 900; if (meals === 3) { const u = r(), t = u < .25 ? 510 + 35 * normal(r) : u < .55 ? 785 + 40 * normal(r) : u < .9 ? 1170 + 50 * normal(r) : 420 + r() * 900; return Math.min(1320, Math.max(420, t)); }
    const u = r(), t = u < .3 ? 785 + 40 * normal(r) : u < .8 ? 1170 + 50 * normal(r) : 660 + r() * 660; return Math.min(1320, Math.max(660, t)); }
  // Delivery zones from Al Quoz: name, share of orders, median ride in minutes at dinner, km east and north of the kitchen (for the map)
  const AREAS = [['Al Quoz, Barsha', .21, 16, -5, 0], ['Business Bay', .17, 20, 7, 4], ['Downtown, DIFC', .17, 23, 9, 8.5], ['Jumeirah', .12, 19, -1, 7.5], ['Marina, JLT', .14, 25, -12, 4], ['JVC', .13, 24, -9, -6], ['Arabian Ranches', .06, 24, -4, -12]];
  const rush = t => t > 1080 && t < 1260 ? 1 : t > 720 && t < 870 ? .85 : t < 600 ? .8 : .75, DOOR = 4, LOAD = 2, HOP = 7, SLOT = 15;
  // A few dishes sell far more than the rest: share of the k-th most popular falls as k to the power -skew.
  function plan(p, recipes) {
    const w = recipes.map((_, i) => (i + 1) ** -p.skew), t = w.reduce((a, b) => a + b, 0), perSlot = p.dishes * PEAK[p.meals] * SLOT / 60;
    return recipes.map((_, i) => { const share = w[i] / t, x = perSlot * share, cap = Math.max(1, Math.min(p.pool, Math.ceil(x + Math.sqrt(x) - .5))), mean = Math.max(1, Math.min(cap, x / (1 - Math.exp(-x)))); return { share, cap, mean }; });
  }
  // How many of everything: average number busy at the peak, plus spare x its square root (small pools need more slack).
  function size(p, recipes) {
    const L = {}, H = { prep: 0, hot: 0, fire: 0, pack: 0, wash: 0 }; let P = 0, C = 0; const pl = plan(p, recipes);
    recipes.forEach((x, i) => compile(x, p, pl[i].mean).forEach(s => { const q = pl[i].share / pl[i].mean, m = mins(s, p) * q, MV = MOVE * q; if (s.place) L[s.place] = (L[s.place] || 0) + m + STATIONS[s.place][3] * q + MV; if (needs(s, p)) { if (person(s, p)) P += m; else H[STATIONS[s.place][1]] += m; } if (s.place) C += MV * 2 * s.after.length; }));
    const k = p.dishes * PEAK[p.meals] / 60, n = (x, z) => x ? Math.max(1, Math.ceil(x * k + z * Math.sqrt(x * k))) : 0, st = {}, arms = {};
    for (const s in STATIONS) st[s] = n(L[s] || 0, p.spare); const rate = p.dishes / 1.52 * PEAK[p.meals] / 60, load = rate * (LOAD + DOOR + 2 * p.range * AREAS.reduce((a, x) => a + x[1] * x[2], 0) / 18) / (1 + (p.stops - 1) * .45 * Math.min(1, rate / 2)), riders = Math.ceil(load + 1.2 * Math.sqrt(load)); for (const z in H) arms[z] = n(H[z], p.spare);
    return { stations: st, arms, people: Math.max(p.crew || 0, n(P, p.peopleSpare)), carts: n(C, p.spare), riders: riders };
  }
  // Positions in metres. Dense: stations stand back to back in double rows with an aisle between, and a cross aisle after every eight. Otherwise each stands alone, 2.2 m apart.
  // side: which way the aisle is. cross: where carts can change aisle.
  function layout(K, p) {
    const dense = !p || p.dense, list = [], zones = {}, U = dense ? 1.4 : 2.2, B = 8, col = c => dense ? Math.floor(c / 2) * 4.4 + (c % 2) * 1.4 : c * 2.2, wide = c => dense ? Math.ceil(c / 2) * 4.4 - (c % 2) * 1.4 : c * 2.2;
    let x = dense ? 2.3 : 1.5; const total = Object.values(K.stations).reduce((a, b) => a + b, 0), rows = Math.max(4, Math.round(Math.sqrt(total * (dense ? .75 : .526))));
    const at = i => 2 + i * U + (dense ? Math.floor(i / B) * 1.6 : 0), cross = dense ? [.7] : null; if (dense) for (let i = B; i < rows + B; i += B) cross.push(i < rows ? at(i) - 1.5 : at(rows - 1) + 1.3);
    for (const z in ZONES) { const mine = Object.keys(STATIONS).filter(s => STATIONS[s][1] === z).flatMap(s => Array.from({ length: K.stations[s] }, () => s)), cols = Math.ceil(mine.length / rows); if (!cols) continue;
      zones[z] = { x: x - 1.1, w: wide(cols) }; mine.forEach((s, i) => { const c = Math.floor(i / rows); list.push({ i: list.length, s, z, x: x + col(c), y: at(i % rows), side: dense && c % 2 === 0 ? -1 : 1 }); }); x += wide(cols) + (dense ? 1.2 : 1.6); }
    const h = at(rows - 1) + 1.9; return { list, zones, cross, w: x, h, floor: x * h };
  }
  // Whole building: the cooking floor with walls and staff rooms, plus stores, cold rooms and overnight prep that grow with the dishes.
  const building = (lay, p) => Math.round(!p.dense ? lay.floor * 1.7 : lay.floor * 1.4 + 150 + .3 * p.dishes);
  function Heap() { const h = []; let q = 0; const lt = (a, b) => a.t < b.t || a.t === b.t && a.q < b.q; return {
    get size() { return h.length; }, push(e) { e.q = q++; let i = h.push(e) - 1; while (i) { const p = (i - 1) >> 1; if (!lt(h[i], h[p])) break; [h[p], h[i]] = [h[i], h[p]]; i = p; } },
    pop() { const top = h[0], x = h.pop(); if (h.length) { h[0] = x; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= h.length) break; if (c + 1 < h.length && lt(h[c + 1], h[c])) c++; if (!lt(h[c], h[i])) break; [h[c], h[i]] = [h[i], h[c]]; i = c; } } return top; } }; }

  function day(p, recipes, seed, K, wantLog) {
    const r = rng(seed), heap = Heap(), lay = layout(K, p), rel = p.rel / 100, det = p.detect / 100, pl = plan(p, recipes), progs = recipes.map(() => []), prog = (m, n) => progs[m][n] || (progs[m][n] = compile(recipes[m], p, n)), cum = []; pl.reduce((a, x, i) => cum[i] = a + x.share, 0);
    const choose = u => { let lo = 0, hi = cum.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m] < u) lo = m + 1; else hi = m; } return lo; };
    const free = {}; for (const s in STATIONS) free[s] = []; lay.list.forEach(s => free[s.s].push(s));
    const arms = { ...K.arms }, orders = [], log = [], trips = [], rides = [], ready = [], jobs = [], shelf = [], waits = {}; let people = K.people, carts = K.carts, riders = K.riders, now = 0;
    const sum = { restart: 0, redo: 0, spill: 0, busy: {}, metres: 0, held: 0, kinds: {} }, wait = (k, m) => waits[k] = (waits[k] || 0) + m;
    const occupy = (k, d) => { const a = Math.max(0, Math.min(now + d, 1200) - Math.max(now, 1110)); sum.busy[k] = (sum.busy[k] || 0) + a; };
    for (let n = 0, i = 0; n < p.dishes; i++) {
      const u = r(), k = Math.min(p.dishes - n, u < .6 ? 1 : u < .88 ? 2 : 3), want = wanted(r, p.meals), az = r(), o = { i,  dishes: [], out: null, door: null };
      for (let j = 0; j < k; j++) { const m = choose(r()); o.dishes.push({ o, m, done: null, lost: false, wrong: false, held: false, restarts: 0 }); }
      // Soonest honest time: the slowest dish cooked as written, plus a buffer. "As soon as possible" customers get that; others booked ahead.
      const need = Math.max(...o.dishes.map(d => prog(d.m, pl[d.m].cap).length0)) + p.buffer, night = o.dishes.some(d => recipes[d.m].night), asap = !night && r() * 100 < p.asap;
      o.need = need; o.asap = asap; o.placed = asap ? Math.max(OPEN[p.meals] - 180, want - need) : night ? -600 : Math.max(-600, want - need - 60 - r() * 600); o.ready = Math.max(want, asap ? o.placed + need : 0); if (p.pool > 1) { const f = o.dishes[0].m * 7 % SLOT; o.ready = Math.ceil((o.ready - f) / SLOT) * SLOT + f; } /* shared pots need shared ready times: each recipe has its own quarter-hour slots */ let q = 0, c = 0; while (q < AREAS.length - 1 && (c += AREAS[q][1]) < az) q++; o.area = q; const mid = AREAS[q][2] * p.range / 18 * rush(o.ready); o.promise = o.ready + LOAD + DOOR + mid * 1.15; o.go = asap ? 0 : o.ready + mid * .15 - 6; /* booked orders leave so that the usual ride lands about six minutes before the promise; hungry ones leave once packed */ o.trip = Math.max(5, mid * Math.exp(.25 * normal(r))); /* promised from the usual ride plus 15%; the real ride depends on traffic */
      n += k; orders.push(o); o.dishes.forEach(d => { d.i = sum.n = (sum.n || 0) + 1; }); }
    // Pots: one dish leads, others of the same recipe and slot that were ordered before cooking starts join it.
    const open = {}; orders.forEach(o => o.dishes.forEach(d => { const lag = prog(d.m, pl[d.m].cap).length0 + p.buffer, start = Math.max(START[p.meals], o.placed, o.ready - lag), key = d.m + '/' + o.ready, l = open[key]; d.pot = [d];
      if (l && l.pot.length < pl[d.m].cap && o.placed <= Math.max(START[p.meals], o.ready - lag)) { l.pot.push(d); d.lead = l; } else { open[key] = d; d.start = start; } }));
    orders.forEach(o => o.dishes.forEach(d => { if (!d.lead) heap.push({ t: d.start, k: 'begin', d }); }));
    lay.list.forEach(s => { let t = -Math.log(1 - r()) * 9000; while (t < 1440) { heap.push({ t, k: 'down', s }); t += 40 - Math.log(1 - r()) * 9000; } });
    function begin(d) { d.gen = (d.gen || 0) + 1; d.st = prog(d.m, d.pot.length).map(s => ({ s, d, gen: d.gen, state: 0, tries: 0, at: null, end: 0 })); d.live = 0; d.scrap = false; mark(d); }
    function mark(d) { d.st.forEach(x => { if (x.state === 0 && x.s.after.every(a => d.st[a].state === 4)) { x.state = 1; x.ready = now; x.latest = d.o.ready - x.s.tail; const go = x.s.op === 'pick' ? now : x.latest - p.buffer; if (go > now + .01) heap.push({ t: go, k: 'wake', x, gen: d.gen }); else { x.from = now; enlist(x); } } }); }
    const enlist = x => { x.key = Math.min(x.latest, x.s.after.length ? Math.min(...x.s.after.map(a => x.d.st[a].end + x.d.st[a].s.hold - 30)) : 1e9); ready.push(x); };
    const dist = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
    // A result that can't wait (drained pasta, a crisp dosa) is not started until everything it joins will be ready in time.
    function early(x) { if (p.sync === false || x.s.hold > 15) return false; const mine = now + mins(x.s, p); let at = 0;
      x.s.next.forEach(n => x.d.st[n].s.after.forEach(a => { const y = x.d.st[a]; if (y === x || y.state === 4 || (y.state < 3 && y.s.tail <= x.s.tail + .5)) return; at = Math.max(at, y.state === 3 ? y.t1 : now + Math.max(0, y.s.tail - x.d.st[n].s.tail)); }));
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
      s.after.forEach(a => { const y = d.st[a]; if (now - y.end > y.s.hold && s.op !== 'taste' && s.op !== 'pack' && s.op !== 'scrub') { d.held = true; const k = y.s.op + ' > ' + s.op; sum.kinds[k] = (sum.kinds[k] || 0) + 1; } });
      let m = s.kind === 'hand' ? s.min * Math.exp(.12 * normal(r)) / (x.who === 'person' ? 1 : p.speed / 100) : s.range ? s.range[0] + (s.range[1] - s.range[0]) * Math.min(1, Math.max(0, .5 + .2 * normal(r))) : s.min * (1 + .06 * normal(r)); m = Math.max(.5, m) + (x.who === 'arm' ? p.swap : 0); x.state = 3; x.t0 = now; x.t1 = now + m;
      if (s.place) occupy(s.place, m); if (x.who !== 'none') occupy(x.who === 'person' ? 'people' : 'arms', m);
      x.L = { op: s.op, f: 0, d: d.i, g: d.gen, n: d.st.indexOf(x), m: d.m, l: s.label, s: x.at ? x.at.i : -1, who: x.who, z: s.place ? STATIONS[s.place][1] : null, t0: now, t1: now + m }; if (wantLog) log.push(x.L); heap.push({ t: now + m, k: 'end', x });
    }
    const giveBack = (x, keep) => { if (x.at && x.held !== 'gone') { x.held = 'gone'; const c = x.at; if (keep) free[c.s].push(c); else heap.push({ t: now + STATIONS[c.s][3], k: 'clean', c }); } };
    function scrap(d, spilled) { if (d.scrap) return; d.scrap = true; if (spilled) sum.spill++; sum.restart += d.pot.length; d.restarts++; }
    function settle(d) { // everything running for a spoiled dish has stopped: start again, or give up after three tries
      d.live = 0; if (d.restarts > 2) d.pot.forEach(q => { q.lost = true; ship(q.o); }); else { d.wrong = false; d.held = false; begin(d); } }
    function ship(o) { if (o.dishes.every(d => d.done !== null || d.lost)) { if (o.dishes.every(d => d.lost)) return; o.packed = now; shelf.push(o); if (o.go > now) heap.push({ t: o.go, k: 'tick' }); } }
    function end(x) {
      const s = x.s, d = x.d; if (x.who === 'person') people++; else if (x.who === 'arm') arms[STATIONS[s.place][1]]++;
      const ok = x.who === 'person' ? .9999 : rel;
      if (s.op === 'taste' && d.wrong && !d.scrap && r() * 100 < p.taste) { x.L.f = 2; scrap(d); }
      if (!d.scrap && s.op !== 'scrub' && s.op !== 'taste' && r() > Math.pow(ok, moves(s))) { if (r() < det) { if (s.kind !== 'wait' && s.op !== 'pick' && s.op !== 'pack' && r() < .25) { x.L.f = 2; scrap(d); } else { x.L.f = 1; sum.redo++; if (++x.tries > 2 && K.people) x.force = true; x.state = 2; x.arrived = now; if (s.place) hands.push(x); else { d.live--; perform(x); } return; } } else { x.L.f = 3; d.wrong = true; } }
      d.live--; x.state = 4; x.end = now; if (d.scrap) { giveBack(x); if (!d.live) settle(d); return; }
      if (s.op === 'pack') { giveBack(x, true); d.pot.forEach(q => { q.done = now; q.wrong = d.wrong; q.held = d.held; q.restarts = d.restarts; ship(q.o); }); return; } if (s.op === 'scrub') { giveBack(x, true); return; }
      mark(d);
      const stay = x.at && s.next.map(n => d.st[n]).find(y => y.state === 1 && y.s.place === s.place && y.from === now); // next step in the same pot on the same station
      if (stay) { ready.splice(ready.indexOf(stay), 1); x.held = 'gone'; stay.at = x.at; stay.state = 2; d.live++; stay.need = 0; stay.s.after.forEach(a => { const y = d.st[a]; if (y !== x && y.at && y.at !== x.at) { stay.need++; jobs.push({ x: stay, a: y.at, b: x.at, t: now, gen: d.gen }); } }); stay.arrived = now; if (!stay.need) hands.push(stay); }
      else giveBack(x);
    }
    function drop(x) { giveBack(x, true); x.state = 9; x.d.live--; if (!x.d.live) settle(x.d); }
    function dispatch() {
      for (let again = true; again;) { again = false;
        ready.sort((a, b) => a.key - b.key); for (let i = 0; i < ready.length; i++) { const x = ready[i]; if (x.d.scrap || x.gen !== x.d.gen) { ready.splice(i--, 1); continue; } if (take(x)) ready.splice(i--, 1); }
        jobs.sort((a, b) => a.x.key - b.x.key); while (carts && jobs.length) { const j = jobs.shift(); if (j.x.d.scrap) { if (--j.x.need === 0) { drop(j.x); again = true; } continue; } carts--; wait('carts', now - j.t); const m = dist(j.a, j.b), t = .6 + m / 45 * (1 + .015 * Math.min(34, K.carts - carts)); /* carts slow each other down */ sum.metres += m; occupy('carts', t); j.T = { d: j.x.d.i, m: j.x.d.m, a: j.a.i, b: j.b.i, t0: now, t1: now + t, spill: false }; if (wantLog) trips.push(j.T); heap.push({ t: now + t, k: 'arrive', j }); }
        hands.sort((a, b) => a.key - b.key); for (let i = 0; i < hands.length; i++) { const x = hands[i]; if (x.d.scrap) { hands.splice(i--, 1); drop(x); again = true; continue; } const s = x.s; if (needs(s, p) && (x.force || person(s, p) ? !people : !arms[STATIONS[s.place][1]])) continue; hands.splice(i--, 1); perform(x); }
      }
      shelf.sort((a, b) => a.promise - b.promise); for (let i = 0; i < shelf.length && riders; i++) { const o = shelf[i]; if (now < o.go - .01) continue; shelf.splice(i, 1); const go = [o]; let n = o.dishes.length;
        for (let j = i, t = now + LOAD + o.trip + DOOR; j < shelf.length && go.length < p.stops; j++) { const b = shelf[j]; if (b.area === o.area && n + b.dishes.length <= 5 && now >= b.go - 4 && t + HOP + DOOR <= b.promise + 5) { t += HOP + DOOR; go.push(b); n += b.dishes.length; shelf.splice(j--, 1); } }
        i--; riders--; let at = now + LOAD + o.trip; go.forEach((b, k) => { b.out = now; at += k ? HOP : 0; at += DOOR; heap.push({ t: at, k: 'door', o: b }); }); const T = at + o.trip - now; rides.push({ t0: now, t1: now + T, orders: go }); occupy('riders', T); heap.push({ t: now + T, k: 'rider' }); }
    }
    while (heap.size) { const e = heap.pop(); if (e.t > 1740) break; now = e.t;
      if (e.k === 'begin') begin(e.d); else if (e.k === 'wake') { if (e.gen === e.x.d.gen && !e.x.d.scrap && e.x.state === 1) { e.x.from = now; enlist(e.x); } } else if (e.k === 'end') end(e.x);
      else if (e.k === 'clean') free[e.c.s].push(e.c); else if (e.k === 'down') { e.s.down = now + 40; heap.push({ t: now + 40, k: 'tick' }); } else if (e.k === 'rider') riders++; else if (e.k === 'door') e.o.door = now;
      else if (e.k === 'cart') carts++; else if (e.k === 'arrive') { heap.push({ t: now + Math.max(.01, e.j.T.t1 - e.j.T.t0 - .6), k: 'cart' }); /* drives back empty */ const x = e.j.x; if (!x.d.scrap && x.s.op !== 'scrub' && r() * 100 < p.spill) { e.j.T.spill = true; scrap(x.d, true); } if (--x.need === 0) { x.arrived = now; if (x.d.scrap) drop(x); else hands.push(x); } }
      dispatch(); }
    return { orders, log, trips, rides, waits, sum, lay };
  }

  const EARLY = 15, LATE = 10;
  function capital(p, K, area) { return { 'Robot arms': Math.ceil(Object.values(K.arms).reduce((a, b) => a + b, 0) / (p.usable / 100)) * p.arm * 1000, 'Robot teaching': Object.values(K.arms).some(Boolean) ? p.teach * 1e6 : 0, 'Fit-out': area * FT * p.fit, Stations: Object.entries(K.stations).reduce((a, [s, c]) => a + c * (STATIONS[s][2] + (s === 'hob' && p.autoStir ? p.stirHob * 500 : 0)), 0), Carts: K.carts * p.cart * 1000, 'Power, permits, opening': p.open * 1e6 + area * FT * p.fit * .15 }; }
  // n = dishes a day. Machines cost 35% of their price a year (20% wear over five years, 8% upkeep, 7% finance); fit-out 20%.
  // % of ingredients thrown away. Fitted to a stock simulation by the supply review: more recipes and fewer dishes waste more.
  const waste = (p, menu, n) => p.waste !== undefined ? p.waste : Math.min(60, 3 + (p.packs === 'small' ? 4.7 * (menu / 500) ** .5 * (500 / n) ** .85 : 11 * (menu / 500) ** .6 * (500 / n) ** 1.15));
  function cost(p, K, area, n, restarts, x) {
    const c = capital(p, K, area), y = 1 / YEAR / n, m = 12 * y;
    const bulk = Math.max(.75, (1 - p.bulk / 100) ** Math.max(0, Math.log2(n / 500))); return { Ingredients: bulk * p.food * (1 + waste(p, x.menu, n) / 100) * (n + restarts) / n, 'Kitchen staff': x.staff * p.wage / HOURS / n, 'Managers, buyers, technicians': (p.team + p.stock) * 1000 * m, 'Robot arms': c['Robot arms'] * .35 * y, 'Robot teaching': c['Robot teaching'] / p.teachYears * y, Stations: c.Stations * .35 * y, Carts: c.Carts * .35 * y, 'Fit-out and opening': (c['Fit-out'] + c['Power, permits, opening']) * .2 * y,
      Rent: area * FT * p.rent * y, 'Overnight prep': x.night * p.nightMin / 60 * p.wage / HOURS, 'Electricity and water': (x.kwh + p.kwhDish * n + p.kwhM2 * area) * p.power * 1.1 / n, 'Licences, insurance, other': p.fixed * 1000 * m, Packaging: p.box, Riders: x.ride * p.rider / HOURS / n };
  }
  // Menu price that covers cost, fees, marketing and profit. VAT of 5% is added on top.
  const price = (p, total, fee, fail) => { const k = 1 - ((fee === undefined ? p.fee : fee) + p.ads + p.margin) / 100 - (fail || 0) * p.refund / 100; return k > 0 ? total / k * 1.05 : Infinity; };
  function run(p, recipes, days, K, seed) {
    K = K || size(p, recipes); const a = { days, K, n: 0, orders: 0, onTime: 0, late: 0, early: 0, lost: 0, wrong: 0, held: 0, good: 0, restart: 0, redo: 0, spill: 0, metres: 0, waits: {}, busy: {}, kinds: {}, asap: [], fresh: [], stale: 0, night: 0, kwh: 0, peakKw: 0, byDay: [], first: null };
    for (let d = 0; d < days; d++) { const sd = (seed || 11) + d * 977, n = d ? Math.max(5, Math.round(p.dishes * Math.exp(p.swing / 100 * normal(rng(sd + 5)) - p.swing ** 2 / 20000))) : p.dishes, x = day({ ...p, dishes: n }, recipes, sd, K, d === 0), was = a.onTime; if (!d) { a.first = x; const kw = Array(180).fill(0); x.log.forEach(l => { if (l.s >= 0) for (let q = Math.floor(l.t0 / 10); q <= l.t1 / 10 && q < 180; q++) kw[q] += KW[x.lay.list[l.s].s] * Math.max(0, Math.min(l.t1, q * 10 + 10) - Math.max(l.t0, q * 10)) / 10; }); a.kwh = kw.reduce((s, v) => s + v, 0) / 6; a.peakKw = Math.max(...kw); a.kw = kw; const paid = m => m / 60 / (p.use / 100); a.staff = Math.max(p.crew * SHIFT[p.meals], paid(x.log.reduce((s, l) => s + (l.who === 'person' ? l.t1 - l.t0 : 0), 0))); a.ride = paid(x.rides.reduce((s, l) => s + l.t1 - l.t0, 0)); a.perRide = x.rides.reduce((s, l) => s + l.orders.length, 0) / Math.max(1, x.rides.length); }
      x.orders.forEach(o => { a.orders++; if (o.asap) a.asap.push(o.promise - o.placed); const dt = o.door === null ? null : o.door - o.promise, on = dt !== null && dt <= LATE && (o.asap || dt >= -EARLY) && !o.dishes.some(d => d.lost); if (on) a.onTime++; else if (!o.asap && dt !== null && dt < -EARLY) a.early++; else a.late++; o.on = on; let g = on;
        o.dishes.forEach(d => { a.n++; if (d.lost || d.done === null) a.lost++; if (d.wrong) a.wrong++; if (d.held) a.held++; if (d.wrong || d.held) g = false; }); if (g) a.good++; if (o.door !== null) o.dishes.forEach(d => { if (d.done !== null) { const g = o.door - d.done; a.fresh.push(g); if (g > (LIFE[recipes[d.m].family] || 45)) a.stale++; } }); o.dishes.forEach(d => { if (recipes[d.m].night) a.night++; }); }); a.byDay.push([n, (a.onTime - was) / x.orders.length]);
      for (const k in x.waits) a.waits[k] = (a.waits[k] || 0) + x.waits[k]; for (const k in x.sum.busy) a.busy[k] = (a.busy[k] || 0) + x.sum.busy[k]; for (const k in x.sum.kinds) a.kinds[k] = (a.kinds[k] || 0) + x.sum.kinds[k]; a.restart += x.sum.restart; a.redo += x.sum.redo; a.spill += x.sum.spill; a.metres += x.sum.metres; }
    const cap = { ...K.stations, people: K.people, carts: K.carts, riders: K.riders, arms: Object.values(K.arms).reduce((x, y) => x + y, 0) }; for (const k in a.busy) a.busy[k] /= days * 90 * cap[k];
    a.area = building(a.first.lay, p); a.pots = a.first.orders.reduce((s, o) => s + o.dishes.length, 0) / a.first.orders.reduce((s, o) => s + o.dishes.filter(d => !d.lead).length, 0); a.asap.sort((x, y) => x - y); a.fresh.sort((x, y) => x - y); a.cost = cost(p, K, a.area, p.dishes, a.restart / a.n * p.dishes, { menu: recipes.length, night: a.night / a.n, kwh: a.kwh, staff: a.staff, ride: a.ride }); a.total = Object.values(a.cost).reduce((x, y) => x + y, 0); a.capital = capital(p, K, a.area); a.fail = 1 - a.onTime / a.orders + a.wrong / a.n; a.price = price(p, a.total, undefined, a.fail); return a;
  }
  // Most dishes a day a fixed kitchen K can make with at least `goal` of orders on time. At least 2,500 dishes and two to four days per test, because single days are noisy.
  // A generator, so that a page can stay responsive: it yields after each simulated day and returns the answer to within about 2.5%.
  function* capacitySteps(p, recipes, K, goal) {
    function* ok(n) { let on = 0, all = 0; const days = Math.max(n > 1400 ? 2 : 4, Math.ceil(2500 / n)); for (let d = 0; d < days; d++) { const a = run({ ...p, dishes: n, swing: 0 }, recipes, 1, K, 11 + d * 977); on += a.onTime; all += a.orders; yield n; } return on / all >= goal; }
    const top = 3.5 * Math.max(p.dishes, 100); let lo = 0, hi = 0; for (let n = Math.max(1, Math.round(p.dishes * .18 / PEAK[p.meals] / 10)); ;) { if (yield* ok(n * 10)) { lo = n; if (hi || n * 10 >= top) break; n = Math.ceil(n * 1.15); } else { hi = n; if (lo || n === 1) break; n = Math.max(1, Math.floor(n * .85)); } }
    while (hi - lo > Math.max(1, lo / 40)) { const m = (lo + hi) >> 1; if (yield* ok(m * 10)) lo = m; else hi = m; } return lo * 10; }
  const capacity = (p, recipes, K, goal) => { const g = capacitySteps(p, recipes, K, goal); for (;;) { const x = g.next(); if (x.done) return x.value; } };
  root.Factory = { STATIONS, ZONES, OPS, FAM, DEFAULTS, ROBOTS, PEOPLE, AREAS, LIFE, waste, rush, DUBAI, KW, HOURS, SHIFT, capacity, capacitySteps, plan, building, price, menu, load, compile, size, layout, day, run, person, needs, EARLY, LATE };
})(typeof window === 'undefined' ? globalThis : window);
