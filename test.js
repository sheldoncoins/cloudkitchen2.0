require('./engine.js');const K=globalThis.Kitchen,D=K.DEFAULTS;
const show=(n,p,d=6)=>{p={...D,...p};const t=Date.now(),a=K.run(p,K.RECIPES,d);console.log(n.padEnd(26),'on',(a.onTime/a.n*100).toFixed(1),'right',(a.right/a.n*100).toFixed(1),'good',(a.good/a.n*100).toFixed(1),'late',a.late,'early',a.early,'lost',a.lost,'restart',a.restart,'redo',a.redo,'arm',a.armBusy.toFixed(2),'ppl',a.personBusy.toFixed(2),'$',a.total.toFixed(1),(Date.now()-t)+'ms',Object.entries(a.waits).sort((x,y)=>y[1]-x[1]).slice(0,4).map(x=>x[0]+':'+(x[1]/a.n).toFixed(1)).join(' '));return a};
for(const r of K.RECIPES)console.log(r.id,K.solo(r,{...D,speed:100,people:0}).toFixed(0),K.solo(r,{...D,people:0}).toFixed(0),K.compile(r).filter(s=>!s.post).reduce((a,s)=>a+K.moves(s),0).toFixed(0));
show('default',{});for(const c of[15,20,25,30,40,60])show('cells '+c,{cells:c});
for(const c of[1,2,3])show('perCell '+c,{perCell:c});for(const t of[1,2,3,4,6,8])show('tools '+t,{tools:t});for(const t of[2,4,6,8,10,12])show('people '+t,{people:t});
for(const t of[10,20,30,45])show('buffer '+t,{buffer:t});
for(const x of[99,99.5,99.9,99.99,99.999])show('robots only '+x,{people:0,rel:x});
show('1000',{dishes:1000,cells:120,tools:12,people:40},3);
// invariants on log
const a=K.day(D,K.RECIPES,5,true);let bad=0;for(let c=0;c<D.cells;c++){const L=a.log.filter(x=>x.c===c);for(const x of L){const t=x.t0+1e-6;const act=L.filter(y=>y.t0<=t&&y.t1>t);if(act.reduce((s,y)=>s+(y.w?0:y.a),0)>2||act.filter(y=>y.p==='hob').length>4||act.filter(y=>y.p==='oven').length>1)bad++}}
for(const x of a.log){const t=x.t0+1e-6,act=a.log.filter(y=>y.t0<=t&&y.t1>t);if(act.filter(y=>y.w).length>D.people)bad++;for(const k in K.TOOLS)if(act.filter(y=>y.p===k).length>D.tools)bad++}
console.log('violations',bad,'of',a.log.length);
// recipe text format
const assert=require('assert');
const P=K.parse('Boil rice, 12, heat, easy, , start\nSlice onions, 5, hands, medium, bench, start\nFry onions, 10, stir\nPlate, 3, hands, easy, , all');
assert.deepStrictEqual(P.errors,[]);assert.deepStrictEqual(P.steps.map(s=>s[6]),[[],[],undefined,[0,2]]);
assert.deepStrictEqual(K.parse('A, 5\nB, 5, hands, easy, bench, 3\nC, x').errors,[2,3]);
assert.strictEqual(K.solo({steps:K.parse('A, 20, heat\nB, 20, heat, easy, , start').steps},D),25);
console.log('recipe format ok');
process.exitCode = bad ? 1 : 0;
