"""Merge the breakfast and lunch/dinner research lists into one menu. Usage: merge.py breakfast.csv lunchdinner.csv out.csv
Row numbers below point at the two research files; each pair was judged by hand to be the same dish."""
import csv, sys
from collections import Counter
b = list(csv.DictReader(open(sys.argv[1]))); l = list(csv.DictReader(open(sys.argv[2])))
B = {0:76,8:449,9:118,10:79,11:28,15:13,25:463,28:13,29:80,30:97,31:83,33:435,34:111,38:270,42:273,47:258,55:479,56:213,57:163,58:164,59:181,60:250,63:183,64:178,66:475,69:196,70:188,71:197,94:427,104:121,106:129,108:149,109:148,115:204,116:253,124:227,128:350,129:350,131:341,135:283,138:320,141:324,142:None,144:321,146:331,147:332,153:415}
L = {89:36,434:36,66:144,154:137,205:199,384:392,189:171,424:20}
NAME = {('l',76):'Dosa (plain, masala, ghee roast)',('l',118):'String hoppers / idiyappam with curry',('l',449):'Appam / hoppers (plain, egg)',('l',79):'Porotta with curry or salna',('l',213):'Foul medames',('l',350):'Syrniki and blini',('l',270):'Tapsilog',('l',273):'Tortang talong',('l',253):'Menemen',('l',250):'Lahmacun / lahm bi ajeen',('l',181):'Manakish (zaatar, cheese, labneh)',('l',137):'Ouzi / quzi (lamb on rice)',('l',283):'Dim sum, dumplings and bao',('l',13):'Chole / chana masala (with bhature, naan or rice)',('l',392):'Schnitzel (chicken or veal)',('l',171):'Molokhia with chicken and rice',('l',20):'Mixed vegetable or chickpea curry',('l',435):'Roti or paratha with dal or sabzi',('l',163):'Falafel / taameya (sandwich or plate)'}
out = {}
KIND = {'side':'side','dessert':'dessert'}
for i, r in enumerate(l):
    k = ('l', L.get(i, i)); m = r['meal']; meals = {'both':{'lunch','dinner'},'lunch':{'lunch'},'dinner':{'dinner'}}.get(m, {'lunch','dinner'})
    o = out.setdefault(k, dict(dish=NAME.get(k, l[k[1]]['dish']), cuisine=l[k[1]]['cuisine'], community=l[k[1]]['community'], kind=KIND.get(m,'main'), meals=set(), tier=4, diet=l[k[1]]['diet'], evidence=[]))
    o['meals'] |= meals; o['tier'] = min(o['tier'], int(r['tier'])); o['evidence'].append(r['evidence'])
for i, r in enumerate(b):
    if r['tier'] == 'drink': out[('b',i)] = dict(dish=r['dish'],cuisine=r['cuisine'],community=r['community'],kind='drink',meals={'breakfast'}|({'lunch','dinner'} if r['also_lunch_dinner']=='yes' else set()),tier='',diet=r['diet'],evidence=[r['evidence']]); continue
    k = ('l', B[i]) if B.get(i) is not None else ('b', i)
    o = out.setdefault(k, dict(dish=r['dish'], cuisine=r['cuisine'], community=r['community'], kind='main', meals=set(), tier=4, diet=r['diet'], evidence=[]))
    o['meals'].add('breakfast'); o['tier'] = min(o['tier'], int(r['tier'])); o['evidence'].append(r['evidence'])
    if k[0]=='b' and r['also_lunch_dinner'] == 'yes': o['meals'] |= {'lunch','dinner'}
R = list(out.values()); order = ['breakfast','lunch','dinner']
for r in R: r['meals'] = ' '.join(m for m in order if m in r['meals']); e = [x for x in dict.fromkeys(r['evidence']) if x and x != 'judgement']; r['evidence'] = ' '.join(e) or 'judgement'
SAME = {'South Indian':'Indian (South)','Kerala':'Indian (Kerala)','North Indian':'Indian (North)','Indian':'Indian (North)','Maharashtrian':'Indian (West)','Gujarati':'Indian (West)','Maharashtrian / Gujarati':'Indian (West)','Gujarati / Rajasthani':'Indian (West)','Emirati':'Emirati / Gulf','Emirati / Iranian':'Emirati / Gulf','Health cafe':'Healthy / diet','Brazilian / health cafe':'Healthy / diet','Nigerian':'Nigerian / Ghanaian','Ugandan':'Kenyan / Ugandan','East African':'Kenyan / Ugandan','Ethiopian':'Ethiopian / Eritrean','German':'German / Austrian','Indonesian':'Indonesian / Malaysian','Malaysian':'Indonesian / Malaysian','Mexican':'Mexican / Latin American','Brazilian':'Mexican / Latin American','American / Mexican':'Mexican / Latin American','American':'Fast food / American','Western / American':'Fast food / American','Kazakh / Kyrgyz':'Uzbek / Kazakh / Central Asian','Southern African':'South African','Moroccan / Algerian':'Moroccan'}
for r in R: r['cuisine'] = SAME.get(r['cuisine'], r['cuisine'])
names = Counter(r['dish'].lower() for r in R); assert not [n for n in names if names[n] > 1], [n for n in names if names[n] > 1]
R.sort(key=lambda r: (['main','side','dessert','drink'].index(r['kind']), r['tier'] or 9, r['cuisine'], r['dish']))
w = csv.DictWriter(open(sys.argv[3],'w',newline=''), ['dish','cuisine','community','kind','meals','tier','diet','evidence']); w.writeheader(); w.writerows(R)
food = [r for r in R if r['kind']!='drink']; print('rows', len(b)+len(l), 'food', len(food), 'drinks', len(R)-len(food), 'judgement', sum(r['evidence']=='judgement' for r in food))
for k in ('main','side','dessert'): print(k, Counter(r['tier'] for r in food if r['kind']==k))
for m in order: x=[r for r in food if m in r['meals']]; print(m, len(x), 'mains', sum(r['kind']=='main' for r in x), 'tiers of mains', sorted(Counter(r['tier'] for r in x if r['kind']=='main').items()))
print('all3', sum(len(r['meals'].split())==3 for r in food)); print(Counter(r['cuisine'] for r in food).most_common()); print(Counter(r['diet'] for r in food).most_common(30))
