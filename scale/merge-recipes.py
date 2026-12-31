"""Applies the chefs' corrections in reviews/ to dishes.js and parts.js and writes steps.js. Safe to run again."""
import re, csv, io
def block(f, name):
    s = open(f).read(); m = re.search(r'(' + name + r'\s*=\s*`)(.*?)(`)', s, re.S); return s, m
def rows(t): return [l for l in t.strip().split('\n') if l.strip()]
s, m = block('dishes.js', 'DISHES'); D = {l.split('|')[0]: l for l in rows(m[2])}; order = list(D)
p, q = block('parts.js', 'PARTS'); P = {l.split('|')[0]: l for l in rows(q[2])}
for w in ('southasia', 'other'):
    for l in rows(open(f'reviews/fix_{w}_dishes.txt').read()):
        k = l.split('|')[0]; assert k in D, k; D[k] = l.strip()
    for l in rows(open(f'reviews/fix_{w}_parts.txt').read()): P[l.split('|')[0]] = l.strip()
used = {re.sub(r' [\d.]+$', '', x) for l in D.values() for x in l.split('|')[1].split(', ')}
miss = used - set(P); assert not miss, miss
print('dropped parts', sorted(set(P) - used)); P = {k: v for k, v in P.items() if k in used}
open('dishes.js', 'w').write(s[:m.start(2)] + '\n' + '\n'.join(D[k] for k in order) + '\n' + s[m.end(2):])
p = p[:q.start(2)] + '\n' + '\n'.join(P.values()) + '\n' + p[q.end(2):]
new = {}
for w in ('southasia', 'other'):
    for r in csv.DictReader(open(f'reviews/fix_{w}_prices.csv')): new.setdefault(r['ingredient'], float(r['aed_per_kg']))
p = re.sub(r'\n/\* chefs \*/.*?\n', '\n', p, flags=re.S) if '/* chefs */' in p else p
p += "\n/* chefs */ Object.assign(globalThis.PRICES, " + repr(new) + "); // chefs' estimates, no quotes\n"
open('parts.js', 'w').write(p)
out = []
for w in ('southasia', 'other'):
    for r in csv.reader(open(f'reviews/fix_{w}_process.csv')):
        if r[0] == 'part' or r[0] not in P: continue
        out.append('|'.join([r[0], r[1][0].upper() + r[1][1:], r[2], r[3], r[4][0], 'p' if r[5].strip() == 'yes' else 'o' if 'overlap' in ','.join(r[6:]).lower() else '-']))
open('steps.js', 'w').write("/* Extra steps the chefs asked for, minutes and hand minutes for a 10 kg batch. part|step|minutes|hand|b before or a after cooking|p waits alone, o done while it cooks, - handwork. Made by merge-recipes.py */\nglobalThis.STEPS = `\n" + '\n'.join(out) + '\n`;\n')
print(len(D), 'dishes', len(P), 'parts', len(out), 'steps')
