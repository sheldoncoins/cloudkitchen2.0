/* Kitchen simulator engine: a discrete-event model of one day, in minutes from midnight.
   A step is [label, kind, minutes, arms, place, skill, after]
   kind   hand = work whose speed depends on who does it; heat = fixed by physics; rest = fixed, needs no equipment
   arms   how many of the cell's two robot arms it holds
   place  bench, hob, oven (in the cell), none, or a shared tool
   skill  e easy, m medium, h hard
   after  indexes of the steps that must finish first (default: the one before) */
(function (root) {
  const TOOLS = { wok: 'Wok burner', tawa: 'Griddle', tandoor: 'Tandoor', stone: 'Stone oven', grill: 'Charcoal grill', steamer: 'Steamer', mortar: 'Stone mortar', grinder: 'Wet grinder', roller: 'Dough roller' };
  const RECIPES = [
    { id: 'dal', name: 'Yellow dal', from: 'India', night: '', color: '#E9A91F', steps: [
      ['Rinse and weigh lentils', 'hand', 4, 2, 'bench', 'e', []], ['Pressure-cook lentils', 'heat', 22, 0, 'hob', 'e'],
      ['Slice onions and garlic', 'hand', 5, 2, 'bench', 'm', []], ['Brown onions slowly', 'heat', 18, 1, 'hob', 'm'],
      ['Sizzle cumin in ghee', 'heat', 2, 1, 'hob', 'm'], ['Combine and simmer', 'heat', 10, 0, 'hob', 'e', [1, 4]],
      ['Lemon, coriander, pack', 'hand', 3, 2, 'bench', 'e']] },
    { id: 'biryani', name: 'Chicken biryani', from: 'India', night: 'Marinate chicken', color: '#D98A2B', steps: [
      ['Slice onions thin', 'hand', 8, 2, 'bench', 'm', []], ['Fry onions crisp', 'heat', 16, 1, 'hob', 'm'],
      ['Grind whole spices', 'hand', 6, 2, 'mortar', 'm', []], ['Sear and cook chicken', 'heat', 25, 1, 'hob', 'm', [1, 2]],
      ['Parboil rice', 'heat', 8, 0, 'hob', 'e', []], ['Drain rice', 'hand', 2, 2, 'bench', 'm'],
      ['Layer rice, chicken, saffron', 'hand', 6, 2, 'bench', 'm', [3, 5]], ['Seal pot with dough', 'hand', 5, 2, 'bench', 'h'],
      ['Steam on low heat', 'heat', 30, 0, 'hob', 'e'], ['Open, lift, pack', 'hand', 4, 2, 'bench', 'm']] },
    { id: 'dosa', name: 'Masala dosa', from: 'India', night: 'Ferment batter', color: '#C9852F', steps: [
      ['Boil potatoes', 'heat', 20, 0, 'hob', 'e', []], ['Peel and crush potatoes', 'hand', 6, 2, 'bench', 'm'],
      ['Fry masala filling', 'heat', 10, 1, 'hob', 'm'], ['Grind coconut chutney', 'hand', 6, 2, 'grinder', 'e', []],
      ['Spread and crisp 8 dosas', 'heat', 24, 2, 'tawa', 'h', [2]], ['Fill, fold, pack', 'hand', 5, 2, 'bench', 'h', [3, 4]]] },
    { id: 'curry', name: 'Thai green curry', from: 'Thailand', night: '', color: '#7E9B45', steps: [
      ['Pound curry paste', 'hand', 18, 2, 'mortar', 'm', []], ['Cut chicken and aubergine', 'hand', 7, 2, 'bench', 'm', []],
      ['Crack coconut cream', 'heat', 5, 1, 'wok', 'm', [0]], ['Fry paste', 'heat', 4, 1, 'wok', 'm'],
      ['Simmer curry', 'heat', 14, 0, 'hob', 'e', [3, 1]], ['Season, basil, pack', 'hand', 4, 2, 'bench', 'e']] },
    { id: 'gyoza', name: 'Pork gyoza', from: 'Japan', night: '', color: '#DDBB86', steps: [
      ['Mix and rest dough', 'hand', 8, 2, 'bench', 'm', []], ['Rest dough', 'rest', 30, 0, 'none', 'e'],
      ['Chop cabbage, mix filling', 'hand', 10, 2, 'bench', 'm', []], ['Roll 32 wrappers', 'hand', 18, 2, 'roller', 'h', [1]],
      ['Fold 32 dumplings', 'hand', 22, 2, 'bench', 'h', [2, 3]], ['Fry then steam', 'heat', 11, 1, 'hob', 'm'],
      ['Dipping sauce, pack', 'hand', 3, 2, 'bench', 'e']] },
    { id: 'bolognese', name: 'Tagliatelle bolognese', from: 'Italy', night: '', color: '#B5432C', steps: [
      ['Chop soffritto fine', 'hand', 9, 2, 'bench', 'm', []], ['Sweat vegetables', 'heat', 12, 1, 'hob', 'e'],
      ['Brown meat', 'heat', 12, 1, 'hob', 'm'], ['Simmer ragù', 'heat', 150, 0, 'hob', 'e'],
      ['Knead egg dough', 'hand', 10, 2, 'bench', 'm', [2]], ['Rest dough', 'rest', 30, 0, 'none', 'e'],
      ['Roll and cut pasta', 'hand', 14, 2, 'roller', 'h'], ['Boil pasta, toss', 'heat', 5, 1, 'hob', 'm', [3, 6]],
      ['Parmesan, pack', 'hand', 2, 2, 'bench', 'e']] },
    { id: 'pizza', name: 'Pizza margherita', from: 'Italy', night: 'Prove dough', color: '#D5532F', steps: [
      ['Crush tomatoes, tear cheese', 'hand', 5, 2, 'bench', 'e', []], ['Stretch 3 bases', 'hand', 7, 2, 'bench', 'h', []],
      ['Top pizzas', 'hand', 4, 2, 'bench', 'e', [0, 1]], ['Bake and turn', 'heat', 6, 1, 'stone', 'h'],
      ['Basil, slice, box', 'hand', 3, 2, 'bench', 'e']] },
    { id: 'kebab', name: 'Lamb kebab and naan', from: 'Afghanistan', night: 'Marinate lamb', color: '#8C4A26', steps: [
      ['Knead naan dough', 'hand', 9, 2, 'bench', 'm', []], ['Prove dough', 'rest', 60, 0, 'none', 'e'],
      ['Thread skewers', 'hand', 9, 2, 'bench', 'm', []], ['Grill skewers', 'heat', 13, 1, 'grill', 'm', [2, 1]],
      ['Shape and slap naan', 'hand', 7, 2, 'tandoor', 'h', [1]], ['Bake naan', 'heat', 4, 1, 'tandoor', 'm'],
      ['Yoghurt, herbs, pack', 'hand', 5, 2, 'bench', 'e', [3, 5]]] },
    { id: 'sushi', name: 'Salmon nigiri', from: 'Japan', night: '', color: '#EE8A66', steps: [
      ['Wash rice', 'hand', 6, 2, 'bench', 'e', []], ['Cook rice', 'heat', 28, 0, 'hob', 'e'],
      ['Season and cool rice', 'hand', 10, 2, 'bench', 'm'], ['Slice salmon', 'hand', 10, 2, 'bench', 'h', []],
      ['Press 32 nigiri', 'hand', 18, 2, 'bench', 'h', [2, 3]], ['Wasabi, ginger, pack', 'hand', 3, 2, 'bench', 'e']] },
    { id: 'rendang', name: 'Beef rendang', from: 'Indonesia', night: '', color: '#6B3A22', steps: [
      ['Grind spice paste', 'hand', 8, 2, 'grinder', 'e', []], ['Cut beef', 'hand', 7, 2, 'bench', 'm', []],
      ['Fry paste', 'heat', 9, 1, 'hob', 'm', [0]], ['Simmer in coconut milk', 'heat', 165, 0, 'hob', 'e', [2, 1]],
      ['Stir until dark and dry', 'heat', 25, 1, 'hob', 'm'], ['Rest, pack', 'hand', 3, 2, 'bench', 'e']] },
    { id: 'roast', name: 'Roast chicken, potatoes', from: 'France', night: 'Dry-salt chicken', color: '#C47A2C', steps: [
      ['Truss and butter chicken', 'hand', 8, 2, 'bench', 'h', []], ['Peel and cut potatoes', 'hand', 9, 2, 'bench', 'm', []],
      ['Roast', 'heat', 70, 0, 'oven', 'e', [0, 1]], ['Rest chicken', 'rest', 15, 0, 'none', 'e'],
      ['Make gravy', 'heat', 8, 1, 'hob', 'm', [2]], ['Carve, pack', 'hand', 7, 2, 'bench', 'h', [3, 4]]] },
    { id: 'wot', name: 'Doro wot and injera', from: 'Ethiopia', night: 'Ferment teff batter', color: '#A5341F', steps: [
      ['Mince onions', 'hand', 10, 2, 'bench', 'm', []], ['Cook onions down dry', 'heat', 40, 1, 'hob', 'm'],
      ['Add berbere, chicken, simmer', 'heat', 50, 0, 'hob', 'e'], ['Boil and peel eggs', 'hand', 6, 2, 'bench', 'm', []],
      ['Pour and steam 6 injera', 'heat', 20, 1, 'tawa', 'h', [1]], ['Combine, pack', 'hand', 4, 2, 'bench', 'e', [2, 3, 4]]] }
  ];
  const DEFAULTS = { dishes: 150, cells: 40, perCell: 2, speed: 60, rel: 99.9, detect: 90, people: 6, help: 'h', tools: 4, buffer: 20, cellCost: 120, wage: 8, mix: null };

  function rng(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function normal(r) { return Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.283185 * r()); }
  function Heap() { const h = []; return {
    get size() { return h.length; },
    push(e) { let i = h.push(e) - 1; while (i) { const p = (i - 1) >> 1; if (h[p].t <= h[i].t) break; [h[p], h[i]] = [h[i], h[p]]; i = p; } },
    pop() { const top = h[0], x = h.pop(); if (h.length) { h[0] = x; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= h.length) break; if (c + 1 < h.length && h[c + 1].t < h[c].t) c++; if (h[i].t <= h[c].t) break; [h[c], h[i]] = [h[i], h[c]]; i = c; } } return top; } }; }

  // Number of separate small movements in a step, weighted by difficulty: this is what reliability applies to.
  function moves(s) { const n = s.kind === 'hand' ? s.min * 1.5 : s.arms ? s.min * 0.4 : 1; return Math.max(1, n) * ({ e: 0.5, m: 1, h: 4 })[s.skill]; }
  function compile(rec) {
    const st = [{ label: 'Fetch ingredients', kind: 'heat', min: 5, arms: 0, place: 'runner', skill: 'e', after: [] }];
    rec.steps.forEach((s, i) => { const a = s[6] || (i ? [i - 1] : []); st.push({ label: s[0], kind: s[1], min: s[2], arms: s[3], place: s[4], skill: s[5], after: a.length ? a.map(x => x + 1) : [0] }); });
    const used = new Set(); st.forEach(s => s.after.forEach(x => used.add(x)));
    const ends = st.map((_, i) => i).filter(i => !used.has(i));
    st.push({ label: 'Wash and reset cell', kind: 'hand', min: 6, arms: 2, place: 'bench', skill: 'e', after: ends, post: true });
    return st;
  }
  const byPerson = (s, p) => p.people > 0 && s.place !== 'runner' && !s.post && s.arms > 0 && (s.skill === 'h' && p.help !== 'none' || s.skill === 'm' && p.help === 'm');
  function minutes(s, p) { if (s.kind !== 'hand') return s.min; return byPerson(s, p) ? s.min : s.min / (p.speed / 100); }

  // One dish alone in an empty cell with nothing going wrong: the recipe's own time at a given speed.
  function solo(rec, p) {
    const st = compile(rec), done = st.map(() => -1), start = st.map(() => -1); let t = 0, arms = 2, hob = 4, oven = 1, run = [], end = 0, held = 0;
    for (let guard = 0; guard < 500; guard++) {
      st.forEach((s, i) => { if (start[i] >= 0 || s.post || !s.after.every(a => done[a] >= 0)) return; const per = byPerson(s, p), a = per ? 0 : s.arms;
        if (a > arms || s.place === 'hob' && !hob || s.place === 'oven' && !oven) return;
        arms -= a; if (s.place === 'hob') hob--; if (s.place === 'oven') oven--; start[i] = t; if (s.after.length) held += t - Math.max(...s.after.map(k => done[k])); run.push({ i, a, s, t: t + minutes(s, p) }); });
      if (!run.length) break; run.sort((x, y) => x.t - y.t); const r = run.shift(); t = r.t; done[r.i] = t; end = Math.max(end, t); arms += r.a; if (r.s.place === 'hob') hob++; if (r.s.place === 'oven') oven++;
    }
    solo.held = held; return end;
  }

  function day(p, recipes, seed, wantLog) {
    const r = rng(seed), rel = p.rel / 100, det = p.detect / 100, heap = Heap(), list = recipes.filter(x => !p.mix || p.mix.includes(x.id));
    const comp = {}, lead = {}, held = {}; list.forEach(x => { comp[x.id] = compile(x); lead[x.id] = solo(x, p) + p.buffer; held[x.id] = solo.held; });
    const cells = []; for (let c = 0; c < p.cells; c++) cells.push({ c, slots: p.perCell, arms: 2, hob: 4, oven: 1, bench: 2, jobs: [], down: 0 });
    const pool = { runner: Math.max(2, Math.ceil(p.cells / 8)) }; Object.keys(TOOLS).forEach(k => pool[k] = p.tools);
    let people = p.people, now = 0; const queue = [], orders = [], log = [], stops = [], waits = {};
    const sum = { armPeak: 0, personPeak: 0, redo: 0, restart: 0, rescue: 0, lost: 0 };
    const PK0 = 1080, PK1 = 1230, over = (a, b) => Math.max(0, Math.min(b, PK1) - Math.max(a, PK0));
    for (let i = 0; i < p.dishes; i++) {
      const u = r(); let due = u < .35 ? 780 + 36 * normal(r) : u < .9 ? 1180 + 45 * normal(r) : 690 + r() * 600; due = Math.min(1320, Math.max(690, due));
      const rec = list[Math.floor(r() * list.length)], o = { i, rec, due, size: Math.exp(.12 * normal(r)), done: null, wrong: false, lost: false, restarts: 0, start: null, cell: null };
      orders.push(o); heap.push({ t: Math.max(0, due - lead[rec.id]), k: 'release', o });
    }
    cells.forEach(c => { let t = -Math.log(1 - r()) * 7200; while (t < 1440) { heap.push({ t, k: 'down', c }); t += 40 - Math.log(1 - r()) * 7200; } });
    const fresh = o => comp[o.rec.id].map(s => ({ s, state: 0, tries: 0, ready: 0, why: null, person: false }));
    function mark(j) { j.st.forEach(x => { if (x.state === 0 && x.s.after.every(a => j.st[a].state === 3)) { x.state = 1; x.ready = now; } }); }
    function start(c, j, x, person) {
      const s = x.s; if (person) people--; else c.arms -= s.arms;
      if (s.place === 'hob') c.hob--; else if (s.place === 'oven') c.oven--; else if (s.place === 'bench') c.bench--; else if (s.place !== 'none') pool[s.place]--;
      let d = s.kind === 'hand' ? s.min * j.o.size / (person ? 1 : p.speed / 100) : s.min * (s.place === 'runner' ? 1 : 1 + .06 * normal(r)); d = Math.max(.5, d);
      if (x.why) waits[x.why] = (waits[x.why] || 0) + now - x.ready;
      x.state = 2; x.person = person; x.why = null;
      if (!person) sum.armPeak += s.arms * over(now, now + d); else sum.personPeak += over(now, now + d);
      const L = { c: c.c, o: j.o.i, r: j.o.rec.id, l: s.label, p: s.place, a: s.arms, k: s.kind, w: person, t0: now, t1: now + d, f: 0 }; if (wantLog) log.push(L);
      heap.push({ t: now + d, k: 'end', c, j, x, L });
    }
    function tryCell(c) {
      if (c.down > now) return;
      c.jobs.sort((a, b) => a.o.due - b.o.due);
      for (const j of c.jobs) for (const x of j.st) { if (x.state !== 1) continue; const s = x.s, person = x.force || byPerson(s, p); let why = null;
        if (person ? people < 1 : c.arms < s.arms) why = person ? 'people' : 'arms';
        else if (s.place === 'hob' ? !c.hob : s.place === 'oven' ? !c.oven : s.place === 'bench' ? !c.bench : s.place !== 'none' && !pool[s.place]) why = s.place === 'hob' || s.place === 'oven' || s.place === 'bench' ? s.place : s.place;
        if (why) { if (!x.why) x.why = why; } else start(c, j, x, person); }
    }
    function admit() { while (queue.length) { let best = null; for (const c of cells) if (c.slots > 0 && c.down <= now && (!best || c.slots > best.slots)) best = c; if (!best) return;
      const o = queue.shift(); best.slots--; waits.cell = (waits.cell || 0) + now - o.rel; o.start = now; o.cell = best.c; const j = { o, st: fresh(o) }; best.jobs.push(j); mark(j); } }
    function finish(c, j, x, L) {
      const s = x.s, person = x.person; if (person) people++; else c.arms += s.arms;
      if (s.place === 'hob') c.hob++; else if (s.place === 'oven') c.oven++; else if (s.place === 'bench') c.bench++; else if (s.place === 'runner') pool.runner++; else if (s.place !== 'none') heap.push({ t: now + 4, k: 'tool', p: s.place });
      const ok = person ? .9999 : s.arms ? rel : 1 - (1 - rel) * .1;
      if (!s.post && s.place !== 'runner' && j.o.done === null && r() > Math.pow(ok, moves(s))) {
        L.f = 1;
        if (r() < det) {
          if (s.kind !== 'rest' && r() < .25) { L.f = 2; if (!j.scrap) { sum.restart++; j.o.restarts++; } x.state = 3; j.scrap = true; return; }
          sum.redo++; x.tries++; if (x.tries >= 3) { if (p.people > 0) { x.force = true; sum.rescue++; } else { j.o.lost = true; j.scrap = true; x.state = 3; return; } }
          x.state = 1; x.ready = now; return;
        }
        j.o.wrong = true; L.f = 3;
      }
      x.state = 3; mark(j);
      if (s.post) { c.jobs.splice(c.jobs.indexOf(j), 1); c.slots++; }
      else if (j.o.done === null && j.st.every(y => y.s.post || y.state === 3)) j.o.done = now;
    }
    while (heap.size) {
      const e = heap.pop(); if (e.t > 1740) break; now = e.t;
      if (e.k === 'release') { e.o.rel = now; let i = queue.length; while (i && queue[i - 1].due - lead[queue[i - 1].rec.id] > e.o.due - lead[e.o.rec.id]) i--; queue.splice(i, 0, e.o); }
      else if (e.k === 'down') { e.c.down = now + 40; stops.push({ c: e.c.c, t0: now, t1: now + 40 }); heap.push({ t: now + 40, k: 'up' }); }
      else if (e.k === 'tool') pool[e.p]++;
      else if (e.k === 'end') {
        finish(e.c, e.j, e.x, e.L);
        // A spoiled dish waits for its running steps to stop, then starts again from the first step.
        if (e.j.scrap) { e.j.st.forEach(x => { if (x.state < 2) x.state = 9; }); if (!e.j.st.some(x => x.state === 2)) { e.j.scrap = false;
          if (e.j.o.restarts > 2) e.j.o.lost = true;
          e.j.st = fresh(e.j.o); if (e.j.o.lost) { sum.lost++; e.j.o.done = Infinity; e.j.st.forEach(x => { if (!x.s.post) x.state = 3; }); } else e.j.o.wrong = false;
          mark(e.j); } }
      }
      admit(); for (const c of cells) if (c.jobs.length) tryCell(c);
    }
    waits.arms = Math.max(0, (waits.arms || 0) - orders.reduce((n, o) => n + held[o.rec.id], 0));
    orders.forEach(o => { if (o.done === null || o.done === Infinity) { o.lost = true; o.done = null; } });
    return { orders, log, stops, waits, sum, runners: Math.max(2, Math.ceil(p.cells / 8)) };
  }

  const EARLY = 30, LATE = 10;
  function run(p, recipes, days, seed) {
    const a = { n: 0, onTime: 0, right: 0, good: 0, late: 0, early: 0, lost: 0, wrong: 0, restart: 0, redo: 0, rescue: 0, arm: 0, person: 0, waits: {}, rec: {}, first: null, days };
    for (let d = 0; d < days; d++) { const x = day(p, recipes, (seed || 11) + d * 977, d === 0); if (!d) a.first = x;
      x.orders.forEach(o => { const R = a.rec[o.rec.id] || (a.rec[o.rec.id] = { n: 0, good: 0, time: 0, k: 0 }); a.n++; R.n++;
        if (o.lost) { a.lost++; return; } const dt = o.done - o.due, on = dt <= LATE && dt >= -EARLY; if (on) a.onTime++; else if (dt > 0) a.late++; else a.early++;
        if (o.wrong) a.wrong++; else a.right++; if (on && !o.wrong) { a.good++; R.good++; } R.time += o.done - o.rel; R.k++; });
      for (const k in x.waits) a.waits[k] = (a.waits[k] || 0) + x.waits[k]; a.restart += x.sum.restart; a.redo += x.sum.redo; a.rescue += x.sum.rescue; a.arm += x.sum.armPeak; a.person += x.sum.personPeak; }
    a.armBusy = a.arm / (days * p.cells * 2 * 150); a.personBusy = p.people ? a.person / (days * p.people * 150) : 0;
    const made = Math.max(1, (a.n - a.lost) / days), k = .35 / 360;
    a.cost = { Robots: p.cells * p.cellCost * 1000 * k / made, 'Shared tools': p.tools * 60000 * k / made, People: p.people * p.wage * 14 / made, Ingredients: 10 * (a.n + a.restart) / days / made, 'Rent and energy': (300 + p.cells * 12) / made };
    a.total = Object.values(a.cost).reduce((x, y) => x + y, 0); return a;
  }
  function smallest(p, recipes, target) { let lo = 1, hi = 120; const ok = c => { const a = run({ ...p, cells: c }, recipes, 4); return a.onTime / a.n >= target; }; if (!ok(hi)) return null; while (lo < hi) { const m = (lo + hi) >> 1; if (ok(m)) hi = m; else lo = m + 1; } return lo; }

  // "name, minutes, how, skill, where, after" per line; how = hands, stir, heat or rest
  // after = blank (the step before), start (nothing), all (everything so far) or earlier step numbers such as 1+3
  function parse(text) {
    const steps = [], errors = [], where = { bench: 'bench', hob: 'hob', stove: 'hob', oven: 'oven' }; Object.keys(TOOLS).forEach(k => { where[k] = k; where[TOOLS[k].toLowerCase()] = k; });
    // undefined = the step before, null = not understood. Numbers count lines, so they are only right once every line parses.
    function after(v, i) { v = (v || '').toLowerCase(); if (!v) return undefined; if (v === 'start') return [];
      if (v === 'all') { const used = new Set(); steps.forEach((s, k) => (s[6] || (k ? [k - 1] : [])).forEach(x => used.add(x))); return steps.map((_, k) => k).filter(k => !used.has(k)); }
      const n = v.split('+').map(x => +x - 1); return n.every(x => Number.isInteger(x) && x >= 0 && x < i) ? n : null; }
    text.split('\n').map(x => x.trim()).filter(Boolean).forEach((line, i) => { const f = line.split(',').map(x => x.trim()), min = parseFloat(f[1]), how = (f[2] || 'hands').toLowerCase(), sk = ({ easy: 'e', medium: 'm', hard: 'h' })[(f[3] || 'medium').toLowerCase()], H = ({ hands: ['hand', 2, 'bench'], stir: ['heat', 1, 'hob'], heat: ['heat', 0, 'hob'], rest: ['rest', 0, 'none'] })[how], w = f[4] ? where[f[4].toLowerCase()] : H && H[2], a = after(f[5], i);
      if (!f[0] || !(min > 0 && min <= 600) || !H || !sk || !w || a === null) errors.push(i + 1); else steps.push([f[0].slice(0, 60), H[0], min, H[1], how === 'rest' ? 'none' : w, sk].concat(a ? [a] : [])); });
    if (steps.length > 30) errors.push('30 steps is the most');
    return { steps, errors };
  }
  root.Kitchen = { TOOLS, RECIPES, DEFAULTS, compile, moves, solo, day, run, smallest, parse, byPerson, EARLY, LATE };
})(typeof window === 'undefined' ? globalThis : window);
