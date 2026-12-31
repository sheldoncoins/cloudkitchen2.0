/* The 290 parts the 255 dishes are built from.
   part | method | ingredients in kg for 1 kg of finished part (water left out) | minutes of the main cooking step, if not the usual
   Methods are described in kitchen.js. Quantities are plausible drafts, not tested recipes. */
(function (root) {
root.PARTS = `
paratha|F|flour .62, oil .12
omelette|G|egg 1, onion .06, oil .03
onion salad|X|onion .6, tomato .3, lemon .08, herbs .05
bun|B|flour .6, milk .2, butter .05, sugar .04, yeast .01
fried egg|G|egg 1.1, oil .03|4
cheddar|Q|cheddar 1
machboos rice|R|basmati .38, onion .1, oil .04, dried lime .004, spice .014
spiced boiled chicken|K|chicken bone-in 1.35, onion .1, garlic .01, dried lime .008, spice .018|45
daqoos|K|tomato .9, garlic .04, oil .04, chilli .03|30
beef patty|G|beef mince 1.28|7
burger salad|X|lettuce .4, tomato .4, cucumber .3
burger sauce|X|mayonnaise .7, tomato paste .1, pickles .15
fried wings|D|chicken wings 1.4, flour .05, spice .008, oil .08|11
hot sauce|K|chilli .2, butter .2, vinegar .3|15
fried chicken|D|chicken bone-in 1.12, flour .15, milk .06, spice .01, oil .1|15
fries|D|frozen fries 1.35, oil .08|5
coleslaw mix|X|cabbage .7, carrot .15, mayonnaise .2
pancake|G|flour .35, milk .4, egg .15, butter .04, sugar .04|4
syrup|Q|sugar .65
adobo|K|chicken bone-in 1.05, soy sauce .08, vinegar .06, garlic .03
plain rice|R|jasmine rice .4
brown gravy|K|chicken bones .3, flour .06, butter .05, onion .1|40
croissant|B|flour .52, butter .26, milk .16, sugar .06, egg .03, yeast .02|18
lettuce mix|X|lettuce 1.2
grilled chicken|C|chicken breast 1.35, oil .03, spice .01, lemon .03
caesar dressing|X|mayonnaise .72, parmesan .12, lemon .07, anchovy .025, garlic .01
croutons|O|bread .9, oil .1|12
roast vegetables|O|courgette .5, carrot .3, pepper .3, oil .03|25
hyderabadi biryani|V|basmati .193, chicken bone-in .403, onion .134, yoghurt .101, oil .025, ghee .021, ginger .01, garlic .01, chilli .01, herbs .029, lemon .013, milk .017, saffron .000042, spice .013, salt .009|45
raita mix|X|yoghurt .85, cucumber .15, spice .003
red fish curry|K|kingfish .58, onion .1, ginger .015, garlic .02, chilli .025, coconut oil .04, kudampuli .012, curry leaves .006, spice .015, salt .012|22
matta rice|R|matta rice .36|45
malabar biryani|V|jeerakasala rice .189, chicken bone-in .394, onion .164, tomato .049, yoghurt .041, ghee .037, oil .016, cashew .012, raisins .008, ginger .012, garlic .012, chilli .012, herbs .021, lemon .008, spice .01, salt .009|35
makhani gravy|K|tomato .8, butter .07, cream .12, cashew .05, ginger .012, garlic .015, chilli .01, sugar .012, kasuri methi .003, spice .01, salt .01|50
chicken tikka|C|chicken thigh 1.38, yoghurt .14, ginger .015, garlic .02, lemon .03, gram flour .015, oil .03, spice .025, salt .013|14
basmati|R|basmati .38
home chicken curry|K|chicken bone-in .68, onion .24, tomato .16, yoghurt .03, ginger .012, garlic .015, chilli .008, herbs .01, oil .05, spice .016, salt .01|50
mint chutney|X|herbs .5, yoghurt .4, chilli .03, lemon .05
tikka masala gravy|K|tomato .55, onion .28, pepper .08, cream .1, ginger .015, garlic .018, kasuri methi .003, oil .06, spice .022, salt .011|50
chana masala|K|chickpeas .25, onion .16, tomato .2, ginger .015, garlic .012, chilli .008, tamarind .006, oil .05, spice .02, salt .011|60
bhatura|D|flour .62, yoghurt .12, oil .14|3
yellow dal|K|toor dal .18, onion .06, tomato .08, garlic .012, ginger .006, chilli .006, ghee .03, herbs .005, spice .008, salt .009|45
pickle mix|Q|pickles 1
roti|F|atta .68, oil .02
masala omelette|G|egg .9, onion .15, tomato .06, chilli .01, oil .03
pav|B|flour .6, milk .15, butter .04, yeast .01, sugar .03
mixed vegetable curry|K|potato .25, carrot .15, frozen peas .15, cauliflower .2, onion .14, tomato .15, ginger .012, garlic .012, oil .05, spice .016, salt .01|30
paneer cubes|G|paneer 1.03, oil .02|4
poori|D|atta .62, oil .16|2
potato bhaji|K|potato .8, onion .18, ginger .01, chilli .012, curry leaves .004, chana dal .01, oil .045, spice .01, salt .01|30
tandoori chicken|C|chicken bone-in 1.4, yoghurt .14, ginger .018, garlic .022, lemon .035, oil .03, spice .025, salt .014|24
dosa|G|rice .33, urad dal .1, ghee .04|3
sambar|K|toor dal .09, drumstick .05, carrot .07, okra .05, tomato .08, onion .08, tamarind .012, oil .02, curry leaves .003, spice .014, salt .01|40
coconut chutney|X|coconut .42, roasted gram .08, chilli .02, ginger .008, curry leaves .003, oil .015, spice .003, salt .009
idli|S|rice .3, urad dal .11
kerala porotta|F|flour .6, oil .16, egg .03
salna|K|chicken bone-in .32, onion .22, tomato .2, coconut .06, ginger .012, garlic .015, chilli .012, curry leaves .004, oil .05, spice .02, salt .01|50
chicken fried rice|W|basmati .252, chicken thigh .198, egg .09, carrot .054, cabbage .045, spring onion .027, garlic .009, oil .041, soy sauce .016, vinegar .0045, spice .0027, salt .005|8
hakka noodles|W|noodles .252, chicken thigh .185, cabbage .134, carrot .067, pepper .059, spring onion .025, garlic .01, oil .042, soy sauce .018, vinegar .007, spice .0017, salt .0042|8
boiled pasta|M|pasta .44
alfredo sauce|K|cream .4, milk .35, parmesan .1, butter .06, flour .03|15
chicken pizza|Z|flour .34, mozzarella .22, chicken breast .2, tomato .1, bbq sauce .05, tomato paste .03, onion .05, oil .02, yeast .003
margherita pizza|Z|flour .37, mozzarella .27, tomato .18, tomato paste .04, oil .02, yeast .003
pepperoni pizza|Z|flour .35, mozzarella .25, beef pepperoni .12, tomato .12, tomato paste .04, oil .02, yeast .003
bolognese|K|beef mince .42, tomato .5, onion .12, carrot .06, oil .03|90
charcoal chicken|C|chicken bone-in 1.38, lemon .04, garlic .02, spice .01|32
khubz|F|flour .68, yeast .008
toum|X|garlic .2, oil .65, lemon .1
pickled vegetables|Q|pickles 1
beef shawarma meat|C|beef boneless 1.4, yoghurt .05, vinegar .04, spice .02|25
tahini sauce|X|tahini .4, lemon .12, garlic .02
chicken shawarma meat|C|chicken thigh 1.4, yoghurt .08, spice .02, vinegar .03|25
falafel|D|chickpeas .42, onion .12, herbs .1, oil .14, spice .015|5
kofta|C|beef mince 1.05, onion .15, herbs .05, spice .012
hummus dip|X|chickpeas .3, tahini .16, lemon .08, oil .03
manakish|Z|flour .45, zaatar .06, oil .1, cheese akkawi .2, yeast .005
shish tawook|C|chicken breast 1.35, yoghurt .1, garlic .02, lemon .04, tomato paste .03
lamb tikka|C|mutton boneless 1.42, onion .08, spice .012
grilled tomato|C|tomato 1.15|8
shakshuka|G|egg .4, tomato .55, onion .15, pepper .12, oil .04, spice .008|12
stuffed paratha|F|atta .38, potato .42, onion .03, oil .06, chilli .008, ginger .006, herbs .02, spice .01, salt .009
curd|Q|yoghurt 1
chicken karahi|W|chicken bone-in .8, tomato .45, chilli .03, ginger .02, garlic .02, yoghurt .03, oil .08, herbs .01, spice .015, salt .011|30
sindhi biryani|V|basmati .176, chicken bone-in .368, potato .088, tomato .08, onion .096, yoghurt .056, dried plums .01, chilli .016, ginger .01, garlic .011, herbs .02, lemon .008, oil .048, spice .016, salt .009|35
seekh kebab|C|beef mince 1.22, onion .12, ginger .015, garlic .018, chilli .015, herbs .03, gram flour .02, spice .022, salt .014|14
naan|F|flour .62, yoghurt .08, milk .06, butter .035, sugar .01, yeast .006, salt .009
foul|K|fava beans .3, tahini .03, lemon .05, garlic .01, oil .05, spice .008|240
cereal|Q|cereal 1
milk|Q|milk 1
toast|G|bread 1.08|3
butter|Q|butter 1
mandi rice|R|basmati .38, ghee .03, onion .05, raisins .015, saffron .0001, spice .01
mandi chicken|O|chicken bone-in 1.35, spice .015, oil .02|60
kabuli rice|R|basmati .322, carrot .138, raisins .032, almonds .011, onion .055, oil .046, sugar .009, cardamom .00064, spice .007, salt .009|45
braised lamb|K|mutton bone-in 1.395, onion .14, garlic .014, ginger .009, oil .019, spice .011, salt .012|110
chicken jhol|K|chicken bone-in .65, potato .18, onion .2, ginger .012, garlic .014, chilli .01, mustard oil .045, spice .016, salt .01|50
beef tehari|V|kalijeera rice .23, beef boneless .331, onion .11, yoghurt .037, ginger .014, garlic .014, chilli .023, mustard oil .055, milk .018, spice .013, salt .01|35
beef bhuna|K|beef boneless .85, onion .32, ginger .018, garlic .018, chilli .012, oil .08, spice .022, salt .012|100
bhorta|K|potato .585, aubergine .405, onion .072, chilli .013, garlic .009, herbs .009, mustard oil .032, salt .01|25
kacchi biryani|V|basmati .176, mutton bone-in .416, potato .096, onion .08, yoghurt .072, milk .024, dried plums .01, ginger .014, garlic .014, papaya .012, ghee .04, oil .016, saffron .00004, spice .014, salt .01|110
bengali fish curry|K|rohu .7, potato .14, tomato .06, onion .12, ginger .01, garlic .008, chilli .012, mustard oil .055, herbs .008, spice .014, salt .01|22
battered fish|D|white fish .82, flour .22, oil .12
tartare sauce|X|mayonnaise .8, pickles .15
beef sausage|G|beef sausage 1.1|9
turkey rashers|G|turkey rashers 1.3|4
baked beans|K|white beans .28, tomato .4, tomato paste .05, onion .05, sugar .04|120
grilled cheese|G|bread .6, cheddar .35, butter .06|5
tomato sauce|K|tomato 1, onion .12, oil .05, garlic .01|40
beef stir-fry|W|beef boneless .52, broccoli .34, pepper .1, soy sauce .035, oyster sauce .035, garlic .015, ginger .01, corn starch .015, spice .003, oil .05
steamed dumplings|S|flour .3, chicken mince .32, prawns .1, cabbage .16, spring onion .04, ginger .01, soy sauce .015, sesame oil .01
soy dip|Q|soy sauce .8
kung pao chicken|W|chicken breast .6, peanuts .07, pepper .18, spring onion .06, chilli .012, garlic .015, ginger .01, soy sauce .04, vinegar .02, sugar .025, corn starch .015, oil .05
cream cheese|Q|cream cheese 1
chilli chips|Q|crisps 1
fried onions|D|onion 2.6, oil .2|8
sweet vermicelli|K|vermicelli .38, sugar .12, butter .05, cardamom .003|15
chebab|G|flour .4, milk .2, egg .15, sugar .05, cardamom .003, saffron .0001, yeast .006|4
date syrup|Q|date syrup 1
egg tomato scramble|G|egg .55, tomato .5, onion .1, oil .04|7
grilled fish|C|hammour 1.35, lemon .05, spice .01|14
kabsa rice|R|basmati .37, tomato .08, carrot .06, onion .08, raisins .02, oil .04, dried lime .003, spice .012
khameer|Z|flour .55, milk .15, dates .08, egg .05, butter .04, sugar .04, cardamom .002, yeast .01
ouzi rice|R|basmati .35, beef mince .07, frozen peas .08, onion .05, ghee .04, spice .012
roast lamb|O|mutton bone-in 1.6, onion .08, spice .012|170
regag|F|flour .85|3
saloona|K|chicken bone-in .52, potato .15, courgette .12, tomato .2, onion .1, garlic .01, dried lime .005, oil .03, spice .012
mac and cheese|O|pasta .3, cheddar .16, milk .4, butter .04, flour .03|25
peri chicken|C|chicken bone-in 1.38, chilli .04, lemon .05, oil .03|28
peri sauce|K|chilli .3, vinegar .25, oil .2, garlic .03|15
tuna mix|X|tinned tuna .65, mayonnaise .25, onion .08
caldereta|K|beef boneless .5, potato .14, carrot .1, pepper .08, tomato .15, tomato paste .03, beef liver .03, olives .02, cheddar .02, garlic .01, oil .04|110
sisig|G|chicken thigh 1, onion .18, mayonnaise .08, chilli .02, calamansi .03|9
beef shank soup|K|beef shank .5, cabbage .12, corn .12, onion .04|150
inasal chicken|C|chicken bone-in 1.38, vinegar .05, calamansi .04, lemongrass .02, ginger .02, garlic .02, annatto .003, oil .04|28
garlic rice|W|jasmine rice .4, garlic .03, oil .04|6
corned beef hash|G|tinned corned beef .85, onion .15, potato .1, oil .02|7
fried whole fish|D|tilapia 1.4, oil .1|10
kare-kare|K|beef shank .45, peanuts .1, aubergine .12, beans .08, cabbage .08, rice flour .01, garlic .01, annatto .003, oil .03|150
chicken longganisa|G|chicken mince 1.15, garlic .03, sugar .05, vinegar .02|8
pancit|W|noodles .36, chicken breast .14, cabbage .14, carrot .08, prawns .04, soy sauce .02, oil .03
pandesal|B|flour .62, milk .12, sugar .07, butter .04, yeast .01
sinigang|K|beef shank .3, radish .1, okra .06, spinach .08, tomato .1, tamarind .02|110
beef tapa|G|beef boneless 1.38, soy sauce .06, sugar .04, garlic .03|6
chicken tocino|G|chicken thigh 1.28, sugar .08, pineapple .06, garlic .02|8
acai base|X|acai pulp .55, banana .4
granola|O|oats .55, honey .12, almonds .12, raisins .08, oil .06|25
cut fruit|X|mixed fruit 1.4
chicken vegetable soup|K|chicken breast .2, carrot .12, potato .1, onion .06, celery .05, herbs .005|45
grilled salmon|C|salmon 1.2, lemon .04, oil .02|10
grilled steak|C|beef striploin 1.32, oil .02|9
tortilla|F|flour .68, oil .08|3
chicken 65|D|chicken thigh 1.2, yoghurt .08, egg .06, corn starch .06, rice flour .06, ginger .018, garlic .022, chilli .025, curry leaves .012, lemon .02, oil .12, spice .022, salt .013|7
kerala beef fry|W|beef boneless 1.288, coconut .074, onion .202, ginger .023, garlic .028, chilli .014, curry leaves .014, coconut oil .055, spice .026, salt .013|35
masala fried fish|D|mackerel 1.35, ginger .012, garlic .018, lemon .025, rice flour .03, curry leaves .006, coconut oil .03, oil .09, spice .028, salt .014|9
kerala beef curry|K|beef boneless .72, onion .24, tomato .06, coconut .06, ginger .018, garlic .02, chilli .012, curry leaves .006, coconut oil .045, spice .024, salt .011|100
mango fish curry|K|kingfish .55, green mango .14, coconut milk .22, onion .08, ginger .012, garlic .008, chilli .015, curry leaves .005, coconut oil .025, spice .012, salt .01|22
thoran mix|W|cabbage .7, carrot .2, coconut .16, onion .05, chilli .012, garlic .005, curry leaves .005, coconut oil .03, spice .004, salt .009|8
avial mix|K|mixed root vegetables .6, drumstick .08, beans .08, coconut .14, yoghurt .08, chilli .012, curry leaves .006, coconut oil .025, spice .004, salt .009|25
rasam soup|K|tomato .22, toor dal .03, tamarind .012, garlic .008, chilli .004, curry leaves .003, herbs .008, oil .01, spice .012, salt .009|25
pappad|D|pappad 1, oil .15|1
coconut chicken curry|K|chicken bone-in .65, coconut .14, onion .2, tomato .06, ginger .014, garlic .016, chilli .012, curry leaves .006, coconut oil .045, spice .024, salt .01|50
puttu|S|rice flour .5, coconut .2
kadala curry|K|black chickpeas .3, coconut .08, onion .15, oil .04, spice .014|60
aloo gobi dry|W|cauliflower .6, potato .4, onion .1, tomato .1, oil .06, spice .012|15
aloo matar curry|K|potato .4, frozen peas .25, tomato .2, onion .12, oil .05, spice .012|30
bhindi dry|W|okra 1, onion .25, tomato .1, oil .08, spice .012|12
black dal|K|urad dal .17, rajma .03, tomato .18, butter .06, cream .06, ginger .01, garlic .014, chilli .006, kasuri methi .002, spice .01, salt .01|180
egg bhurji mix|G|egg .75, onion .2, tomato .12, oil .04, spice .006|5
egg curry gravy|K|onion .35, tomato .35, ginger .014, garlic .016, chilli .01, herbs .01, oil .07, spice .02, salt .012|35
boiled egg|M|egg 1.12
cumin potatoes|W|potato 1.05, oil .06, spice .012|10
kadai gravy|K|tomato .55, onion .25, pepper .25, ginger .02, garlic .02, chilli .015, kasuri methi .002, oil .065, spice .025, salt .012|35
keema peas|K|beef mince .68, frozen peas .2, onion .2, tomato .15, ginger .015, garlic .016, chilli .012, herbs .01, oil .04, spice .018, salt .01|40
khichdi pot|K|rice .11, moong dal .1, ghee .03, frozen peas .05, spice .005|40
peas gravy|K|frozen peas .35, tomato .4, onion .2, cream .04, oil .05, spice .014|30
rogan josh|K|mutton bone-in .88, yoghurt .16, onion .1, ginger .012, garlic .012, oil .07, spice .028, salt .011|100
gulab jamun balls|D|milk powder .3, flour .08, sugar .4, ghee .04, oil .06|7
spinach gravy|K|spinach .95, onion .15, tomato .05, ginger .012, garlic .02, chilli .01, cream .05, oil .05, spice .01, salt .01|25
paneer tikka skewers|C|paneer .8, pepper .22, onion .15, yoghurt .12, gram flour .02, ginger .01, garlic .014, lemon .02, oil .025, spice .018, salt .009|9
bhaji mash|K|potato .42, cauliflower .14, frozen peas .1, pepper .08, tomato .3, onion .1, garlic .015, ginger .008, butter .06, lemon .008, herbs .01, spice .018, salt .011|40
rajma curry|K|rajma .24, onion .2, tomato .24, ginger .014, garlic .014, chilli .008, oil .05, spice .018, salt .011|75
vegetable biryani pot|V|basmati .2, carrot .096, frozen peas .08, cauliflower .096, potato .08, onion .112, yoghurt .08, ghee .024, oil .024, ginger .01, garlic .01, chilli .01, herbs .024, saffron .00004, spice .013, salt .009|20
vegetable pulao rice|R|basmati .33, frozen peas .1, carrot .1, ghee .04, spice .008
chettinad curry|K|chicken bone-in .68, coconut .07, onion .22, tomato .12, ginger .016, garlic .022, curry leaves .008, chilli .012, oil .06, spice .032, salt .011|50
curd rice mix|X|rice .18, yoghurt .45, milk .1, ginger .006, chilli .006, curry leaves .003, herbs .005, oil .012, spice .003, salt .008
medu vada|D|urad dal .5, oil .14, spice .006|6
sona rice|R|rice .38
upma pot|K|semolina .26, onion .1, frozen peas .05, ghee .04, cashew .015|15
uttapam|G|rice .28, urad dal .09, onion .15, tomato .1, oil .03|6
poha pan|W|flattened rice .36, onion .16, potato .12, peanuts .05, chilli .012, curry leaves .005, lemon .02, sugar .006, herbs .012, oil .05, spice .005, salt .009|8
batata vada|D|potato .68, gram flour .18, chilli .015, garlic .015, ginger .012, herbs .012, curry leaves .003, oil .12, spice .008, salt .012|5
manchurian gravy|K|onion .16, pepper .1, spring onion .05, garlic .06, ginger .03, chilli .02, soy sauce .08, tomato paste .05, vinegar .02, sugar .01, corn starch .04, oil .06|12
veg fried rice|W|basmati .33, carrot .1, cabbage .1, oil .04, soy sauce .015
chilli sauce base|K|pepper .28, onion .22, spring onion .05, garlic .04, ginger .02, chilli .06, soy sauce .08, vinegar .025, tomato paste .03, sugar .01, corn starch .03, oil .06|12
fried cauliflower|D|cauliflower .95, corn starch .12, flour .08, oil .12
schezwan rice|W|basmati .241, chicken thigh .172, egg .069, chilli .034, garlic .03, ginger .013, carrot .052, cabbage .043, spring onion .026, tomato paste .009, vinegar .009, soy sauce .013, oil .052, spice .0034, salt .005|8
koobideh|C|mutton mince .7, beef mince .4, onion .15, saffron .0002
saffron rice|R|basmati .39, butter .03, saffron .0003|45
joojeh|C|chicken breast 1.35, yoghurt .1, lemon .05, saffron .0003
lasagne bake|O|pasta .14, beef mince .2, tomato .3, milk .2, mozzarella .1, flour .02, butter .03|45
arrabbiata sauce|K|tomato 1, chilli .02, garlic .02, oil .06|35
vegetable pizza|Z|flour .34, mozzarella .22, pepper .1, mushroom .1, olives .03, tomato .12, tomato paste .04, oil .02, yeast .003
sushi roll|X|sushi rice .28, salmon .2, cucumber .12, avocado .08, nori .012, vinegar .035, sugar .015, sesame .008
teriyaki chicken|C|chicken thigh 1.25, soy sauce .09, sugar .05, honey .03, ginger .01, garlic .005, corn starch .01, sesame .005|12
bamia stew|K|okra .4, mutton bone-in .34, tomato .28, tomato paste .03, onion .1, garlic .015, herbs .01, oil .04, spice .008|100
vermicelli rice|R|egyptian rice .36, vermicelli .04, oil .04
fasolia stew|K|white beans .17, mutton bone-in .32, tomato .3, tomato paste .03, onion .1, garlic .01, oil .04, spice .006|110
boiled chickpeas|K|chickpeas .45|80
garlic yoghurt|X|yoghurt .9, tahini .06, garlic .02
fried khubz|D|bread .9, oil .2|3
labneh|Q|labneh 1
olives|Q|olives 1
molokhia stew|K|frozen molokhia .5, chicken bones .2, garlic .03, ghee .03, spice .005|25
boiled chicken|K|chicken bone-in 1.35, onion .06, spice .008|40
fatayer|Z|flour .45, spinach .38, cheese akkawi .1, onion .12, lemon .03, sumac .008, oil .06, yeast .005
spiced beans|K|rajma .35, onion .1, tomato .1, oil .03, spice .01|75
lime rice|R|basmati .38, lemon .04, herbs .02
tomato salsa|X|tomato .8, onion .15, chilli .02, lemon .04, herbs .03
corn tortilla|F|masa harina .55|3
taco beef|K|beef mince 1, onion .15, tomato .15, spice .015|35
nepali vegetable curry|K|cauliflower .38, potato .35, tomato .14, onion .08, ginger .012, garlic .012, chilli .008, mustard oil .045, spice .014, salt .01|25
momo dumplings|S|flour .284, chicken mince .361, cabbage .129, onion .103, spring onion .026, ginger .013, garlic .013, herbs .013, oil .026, spice .005, salt .009|12
momo sauce|K|tomato .85, sesame .07, chilli .03, garlic .02, ginger .01, herbs .015, lemon .02, oil .02, spice .006, salt .012|15
aloo gosht curry|K|mutton bone-in .6, potato .25, onion .17, tomato .12, yoghurt .03, ginger .014, garlic .016, oil .055, spice .018, salt .01|100
aloo keema curry|K|beef mince .58, potato .3, onion .17, tomato .13, ginger .014, garlic .015, chilli .01, oil .04, spice .016, salt .01|40
chapli patties|G|beef mince 1.15, onion .14, tomato .12, corn flour .06, egg .05, ginger .012, garlic .012, chilli .015, herbs .025, dried pomegranate seed .01, oil .1, spice .024, salt .014|9
chicken korma curry|K|chicken bone-in .68, yoghurt .2, onion .22, cashew .03, ginger .014, garlic .016, ghee .03, oil .06, cardamom .0008, spice .016, salt .01|50
malai boti|C|chicken thigh 1.38, cream .12, yoghurt .08, cashew .02, ginger .015, garlic .018, chilli .015, lemon .02, herbs .01, oil .02, spice .01, salt .013|14
white dal|K|urad dal .32, onion .12, ginger .018, garlic .015, chilli .012, herbs .008, ghee .03, oil .025, spice .009, salt .01|50
haleem pot|K|mutton bone-in .38, wheat .06, barley .02, chana dal .04, urad dal .015, moong dal .015, onion .1, ginger .014, garlic .014, ghee .045, spice .017, salt .011|210
semolina halwa|K|semolina .2, sugar .28, ghee .15|20
mutton karahi pan|K|mutton bone-in .9, tomato .42, chilli .03, ginger .02, garlic .02, yoghurt .03, oil .08, herbs .01, spice .016, salt .011|100
nihari stew|K|beef shank .68, atta .035, ghee .03, oil .04, onion .08, ginger .016, garlic .016, spice .026, salt .011|240
yakhni rice|V|basmati .22, chicken bone-in .405, onion .114, yoghurt .044, ginger .012, garlic .012, chilli .011, oil .048, spice .014, salt .01|40
idiyappam|S|rice flour .48, oil .01
pad thai noodles|W|rice noodles .33, prawns .12, tofu .06, egg .1, peanuts .04, bean sprouts .1, spring onion .03, tamarind .03, fish sauce .025, sugar .035, oil .05|6
green curry|K|chicken thigh .42, coconut milk .4, aubergine .12, beans .06, green curry paste .05, fish sauce .02, herbs .015, sugar .012|20
jasmine rice|R|jasmine rice .4
lahmacun|Z|flour .42, beef mince .28, tomato .14, onion .1, pepper .06, tomato paste .02, herbs .03, spice .006, yeast .004|5
lemon herbs|X|lemon .6, herbs .5
avocado mash|X|avocado 1.35, lemon .05
poached egg|M|egg 1.12|5
hollandaise|K|butter .55, egg .25, lemon .06|10
french toast slices|G|bread .55, egg .25, milk .25, butter .05, sugar .03|6
muffin|B|flour .32, sugar .22, egg .18, butter .16, milk .15, chocolate .08
oat porridge|K|oats .16, milk .6, honey .03|15
waffle|G|flour .38, milk .4, egg .18, butter .1, sugar .06|5
stone grilled chicken|C|chicken bone-in 1.38, spice .014, oil .02|35
egg fried rice pan|W|basmati .33, egg .14, carrot .05, oil .04, soy sauce .015
samosa pieces|D|flour .35, potato .4, frozen peas .12, oil .16, spice .01|9
tandoori roti|F|atta .7
spring roll pieces|D|flour .28, cabbage .35, carrot .2, noodles .08, oil .14|6
sweet chilli sauce|Q|sweet chilli sauce 1
arabic lentil soup|K|red lentils .16, onion .06, carrot .05, oil .02, spice .005|40
thin masoor dal|K|red lentils .13, onion .04, garlic .014, chilli .006, tomato .03, mustard oil .018, herbs .005, spice .005, salt .009|35
afghan bread|F|flour .68, yeast .008|4
appam|G|rice .3, coconut .1, sugar .01|4
garlic bread loaf|O|bread .85, butter .16, garlic .03|8
cumin rice|R|basmati .38, ghee .03, spice .005
mashed potato pot|K|potato .95, milk .12, butter .06|35
onion pakora|D|onion .65, gram flour .28, oil .15, spice .01|5
cheese sauce|K|cheddar .35, milk .55, flour .04, butter .04|12
lumpia pieces|D|flour .28, chicken mince .45, carrot .12, onion .08, oil .14|7
feta|Q|feta 1
hot sour soup|K|chicken breast .08, tofu .06, mushroom .05, carrot .04, cabbage .04, egg .03, spring onion .012, garlic .008, ginger .008, chilli .008, soy sauce .025, vinegar .03, corn starch .03, spice .004, salt .003|25
sweet corn soup|K|corn .22, chicken breast .07, egg .04, corn starch .02|25
kibbeh pieces|D|bulgur .26, beef mince .5, onion .15, pine nuts .015, oil .12, spice .01|7
grilled halloumi|C|halloumi 1.05, oil .02|5
moutabal dip|X|aubergine 1.7, tahini .1, yoghurt .06, lemon .05, garlic .01, oil .02
vine leaf rolls|K|vine leaves .28, egyptian rice .18, tomato .14, onion .08, parsley .04, oil .1, lemon .08, spice .004|60
tabbouleh mix|X|parsley .6, tomato .3, bulgur .06, lemon .1, oil .08
tom yum pot|K|prawns .16, mushroom .12, tomato .08, coconut milk .08, lemongrass .02, galangal .01, lime leaves .002, lemon .04, fish sauce .025, chilli .01, herbs .008|20
cheesecake slice|B|cream cheese .5, cream .06, egg .14, sugar .15, biscuits .16, butter .07, lemon .01|60
brownie|B|chocolate .28, butter .2, sugar .3, egg .2, flour .14
ice cream tub|Q|ice cream 1
kheer pot|N|milk .95, rice .06, sugar .09, cashew .01, cardamom .001|60
kunafa tray|O|kunafa dough .4, cheese akkawi .45, ghee .14, sugar .1|30
sugar syrup|Q|sugar .65
baklava pieces|B|phyllo .3, pistachio .12, walnuts .18, ghee .18, sugar .25, lemon .01|45
jalebi spirals|D|flour .3, sugar .5, ghee .12|5
kulfi stick|N|milk 1.6, sugar .12, pistachio .02, cardamom .001|70
leche flan mould|S|condensed milk .4, egg .45, milk .2, sugar .1|35
luqaimat balls|D|flour .5, yoghurt .1, sugar .05, oil .16, yeast .01|6
rasmalai discs|N|milk 2.2, sugar .15, pistachio .015|60
tiramisu tub|X|mascarpone .3, cream .25, ladyfingers .18, coffee .02, cocoa .012, sugar .08
umm ali bake|O|phyllo .22, milk .6, cream .12, sugar .09, almonds .04, raisins .03|25
mirchi salan|K|chilli .2, peanuts .07, sesame .04, coconut .03, onion .12, tamarind .02, oil .08, ginger .01, garlic .01, curry leaves .003, spice .015, salt .01|30
dried fish bhorta|W|dried fish .4, onion .45, garlic .12, chilli .06, mustard oil .1|15
mixed vegetable bhaji|W|potato .35, cabbage .25, carrot .2, aubergine .2, onion .12, garlic .01, chilli .008, oil .05, spice .01, salt .01|14
moong parippu|K|moong dal .2, coconut .05, ghee .025, chilli .006, garlic .004, curry leaves .003, spice .004, salt .009|30
sri lankan chicken curry|K|chicken bone-in .65, coconut milk .22, onion .14, tomato .06, garlic .016, ginger .012, chilli .015, lemongrass .006, curry leaves .006, coconut oil .035, spice .024, salt .01|45
coconut sambol|X|coconut .72, onion .16, chilli .05, lemon .07, dried fish .02, salt .009
kadai chicken pan|W|chicken thigh .72, tomato .32, onion .16, pepper .18, ginger .018, garlic .018, chilli .015, kasuri methi .002, oil .06, herbs .008, spice .022, salt .011|22
dry garlic chutney|X|garlic .3, coconut .3, peanuts .2, chilli .05, sesame .06, spice .05, salt .03
cornflour fried chicken|D|chicken thigh 1.05, corn starch .12, flour .05, egg .08, ginger .012, garlic .015, soy sauce .015, oil .12, spice .004, salt .008|7
nepali lentil dal|K|red lentils .09, urad dal .05, garlic .01, ginger .008, chilli .004, ghee .02, spice .006, salt .009|45
nepali greens|W|spinach 1.4, garlic .025, chilli .01, mustard oil .035, spice .003, salt .008|5
sahawiq|X|tomato .8, chilli .06, herbs .08, garlic .02, lemon .06
toasted nuts|G|almonds .55, cashew .4, ghee .08|4
breaded tenders|D|chicken breast .76, breadcrumbs .15, flour .05, egg .08, spice .008, oil .09|6
crispy chicken fillet|D|chicken thigh .8, flour .2, milk .1, egg .04, spice .01, oil .1|8
parmesan shavings|Q|parmesan 1
mushy peas|K|frozen peas .95, butter .03|12
grilled mushrooms|G|mushroom 1.6, oil .04|6
lemon wedge|X|lemon 1.05
sumac onion salad|X|onion .65, parsley .2, tomato .1, lemon .05, sumac .025
starch fried chicken|D|chicken breast .82, corn starch .14, egg .06, soy sauce .01, oil .1|6
sweet and sour sauce|K|pineapple .25, pepper .2, onion .1, sugar .15, vinegar .1, tomato paste .06, soy sauce .015, corn starch .03, oil .01|15
koshari rice and lentils|R|egyptian rice .22, brown lentils .16, onion .05, oil .03, spice .006|40
garlic vinegar dressing|X|vinegar .5, garlic .08, lemon .1, chilli .03, spice .02
shrimp paste|Q|shrimp paste 1
spiced vinegar dip|X|vinegar .7, soy sauce .1, onion .08, garlic .03, chilli .02, sugar .03
pickled ginger|Q|pickled ginger 1
wasabi paste|Q|wasabi paste 1
japanese rice|R|sushi rice .43
sour cream|Q|sour cream 1
doner meat|C|beef boneless 1.2, beef mince .2, onion .08, yoghurt .06, tomato paste .02, spice .015|25
doner yoghurt sauce|X|yoghurt .85, mayonnaise .1, garlic .015, herbs .02, lemon .02
english muffin|B|flour .58, milk .25, butter .03, sugar .02, yeast .01|15
fattoush dressing|X|lemon .4, oil .35, pomegranate molasses .12, sumac .05, garlic .01, herbs .05
greek salad base|X|tomato .42, cucumber .35, onion .1, pepper .1, oil .05, lemon .02, herbs .005
halo-halo toppings|X|sweet beans .35, jackfruit .2, purple yam .2, banana .15, coconut .05, sugar .06
shaved ice|Q|ice 1.05
`;
/* AED per kg as bought in bulk. Wide items such as "spice" and "mixed fruit" are averages. See ../SCALE.md for sources; most are judgement. */
root.PRICES = { // from research-prices.csv: published UAE carton, trade or supermarket prices, December 2026
  'chicken bone-in': 12, 'chicken breast': 14, 'chicken thigh': 15.8, 'beef boneless': 22.1, 'beef shank': 24.6, 'beef mince': 28.1, 'mutton bone-in': 30.4, 'white fish': 13.5, tilapia: 13, kingfish: 32.5, prawns: 29.3, salmon: 62.8,
  basmati: 5, 'toor dal': 9.8, 'moong dal': 8, 'red lentils': 4.9, chickpeas: 5, 'urad dal': 13.3, rajma: 19, oil: 7.5, ghee: 36, butter: 39.8, egg: 10.6, milk: 4.6, yoghurt: 3.5, paneer: 24.6, mozzarella: 27.8, cheddar: 31.2, cream: 13.5, labneh: 24.2, halloumi: 29.4,
  onion: 2.2, tomato: 3.5, potato: 5.5, cucumber: 2.8, cauliflower: 4.2, avocado: 18.5, okra: 12.3, aubergine: 8, spinach: 9.9, 'frozen peas': 7.6, garlic: 9.9, ginger: 8.2, 'coconut milk': 10.5, coconut: 21.6, noodles: 11, sugar: 3.2, 'frozen fries': 5.8, banana: 2,
  // judged from the nearest published price: no usable trade price was found
  flour: 3, atta: 3.2, rice: 4.5, pasta: 7, 'chicken wings': 14, 'chicken mince': 15.5, 'mutton boneless': 46, 'mutton mince': 42, hammour: 45, 'beef striploin': 55, mackerel: 14, rohu: 14, 'cheese akkawi': 28, 'cream cheese': 28 };
})(globalThis);

/* chefs */ Object.assign(globalThis.PRICES, {'salt': 1.2, 'curry leaves': 22.0, 'kasuri methi': 55.0, 'kudampuli': 45.0, 'mustard oil': 12.0, 'coconut oil': 17.0, 'spring onion': 12.0, 'dried plums': 28.0, 'dried fish': 45.0, 'papaya': 5.0, 'barley': 5.0, 'dried pomegranate seed': 40.0, 'breadcrumbs': 8.0, 'dried lime': 24.0, 'anchovy': 60.0, 'bbq sauce': 10.0, 'sumac': 26.0, 'oyster sauce': 13.0, 'fish sauce': 9.0, 'sesame oil': 28.0, 'beef liver': 14.0, 'annatto': 28.0, 'shrimp paste': 20.0, 'pickled ginger': 18.0, 'wasabi paste': 38.0, 'masa harina': 15.0, 'sour cream': 17.0, 'galangal': 25.0, 'lime leaves': 70.0, 'pomegranate molasses': 14.0, 'pine nuts': 130.0, 'mascarpone': 34.0, 'cocoa': 40.0, 'purple yam': 20.0, 'ice': 0.4}); // chefs' estimates, no quotes
