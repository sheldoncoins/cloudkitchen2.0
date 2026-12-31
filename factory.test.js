// Strict checks on the station kitchen: nothing double-booked, nothing out of order, nothing lost track of.
require('./factory.js'); const assert = require('assert'), fs = require('fs'), F = globalThis.Factory;
function check(name, o, n) {
  const p = { ...F.DEFAULTS, ...o }, R = F.menu(n), K = F.size(p, R), x = F.day(p, R, 77, K, true), by = {};
  const over = (list, cap, what) => { const ev = list.flatMap(l => [[l.t0, 1], [l.t1, -1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); let c = 0; ev.forEach(e => { c += e[1]; assert(c <= cap, `${name}: ${what} over ${cap}`); }); };
  x.lay.list.forEach(s => over(x.log.filter(l => l.s === s.i), 1, 'station ' + s.s + s.i));
  over(x.log.filter(l => l.who === 'person'), K.people, 'people'); for (const z in K.arms) over(x.log.filter(l => l.who === 'arm' && l.z === z), K.arms[z], z + ' arms'); over(x.trips, K.carts, 'carts');
  over(x.rides, K.riders, 'riders');
  x.log.forEach(l => { (by[l.d + '/' + l.g] = by[l.d + '/' + l.g] || []).push(l); });
  let steps = 0; for (const k in by) { const last = {}, first = {}; by[k].forEach(l => { last[l.n] = Math.max(last[l.n] || 0, l.t1); first[l.n] = Math.min(first[l.n] || 1e9, l.t0); }); const st = F.compile(R[by[k][0].m], p); for (const n in first) st[n].after.forEach(a => { steps++; assert(last[a] <= first[n] + 1e-6, `${name}: step started before the one it needs`); }); }
  x.orders.forEach(o => o.dishes.forEach(d => { assert(d.done !== null || d.lost, `${name}: a dish vanished`); if (d.done !== null) { const ran = new Set(by[d.i + '/' + d.gen].map(l => l.n)); assert.strictEqual(ran.size, F.compile(R[d.m], p).length, `${name}: a step was skipped`); assert(o.door === null || o.out >= d.done, 'left before packed'); } }));
  assert.strictEqual(x.orders.reduce((a, o) => a + o.dishes.length, 0), p.dishes); console.log('ok', name.padEnd(28), x.log.length, 'steps', x.trips.length, 'trips', steps, 'links', 'restarts', x.sum.restart);
}
check('300 dishes, 500 recipes', {}, 500); check('tight kitchen', { spare: 0, peopleSpare: 0 }, 500); check('clumsy robots', { rel: 98, spill: 3 }, 500); check('no people', { help: 'none' }, 500); check('no robots', { help: 'all' }, 500); check('three rushes', { meals: 3 }, 500); check('bold robots', F.ROBOTS.bold, 500); check('robots today', F.ROBOTS.today, 500); check('likely robots', F.ROBOTS.likely, 500); check('self-stirring hobs', { autoStir: true, help: 'm' }, 100); check('1000 dishes', { dishes: 1000 }, 500);
const prog = JSON.parse(fs.readFileSync(__dirname + '/recipes/yellow-dal.json')), good = F.load(prog); assert.deepStrictEqual(good.errors, []); assert.strictEqual(good.recipe.steps.length, prog.steps.length);
const bad = JSON.parse(JSON.stringify(prog)); delete bad.steps[3].temp; delete bad.steps[3].until.target; delete bad.ingredients[0].spec; bad.steps[1].after = ['nope']; const e = F.load(bad).errors; assert.strictEqual(e.length, 4, e.join('\n')); console.log('ok recipe program: a vague one is refused with', e.length, 'reasons');
{ // two short-lived results of equal length must not wait for each other for ever
  const p = { ...F.DEFAULTS, dishes: 60, people: 1 }, R = [{ id: 'x', name: 'Tie', family: 'program', night: false, steps: [{ label: 'Grill', op: 'grill', min: 12, after: [], hold: 8 }, { label: 'Bread', op: 'tandoor', min: 12, after: [], hold: 6 }, { label: 'Join', op: 'dress', min: 3, after: [0, 1], hold: 20 }] }], a = F.run(p, R, 1);
  assert.strictEqual(a.lost, 0); console.log('ok equal steps do not block each other');
  assert.strictEqual(F.capacity({ ...F.DEFAULTS, dishes: 100 }, F.menu(20), { ...F.size({ ...F.DEFAULTS, dishes: 100 }, F.menu(20)), riders: 0 }, .9), 0); console.log('ok no riders, no capacity');
}
const silly = JSON.parse(JSON.stringify(prog)); silly.steps[1].temp = 20; silly.steps[1].until.range = [99, 1]; silly.steps[1].hold = 9999; silly.ingredients[0].name = 'Chicken'; assert.strictEqual(F.load(silly).errors.length, 4, F.load(silly).errors.join('\n')); console.log('ok nonsense is refused');
const inline = fs.readFileSync(__dirname + '/kitchen.html', 'utf8').match(/id="dal">([\s\S]*?)<\/script>/)[1]; assert.deepStrictEqual(JSON.parse(inline), prog, 'kitchen.html and recipes/yellow-dal.json differ'); console.log('ok page example matches the recipe file');
