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
machboos rice|R|basmati .38, onion .1, oil .04, spice .012
spiced boiled chicken|K|chicken bone-in 1.25, onion .1, spice .015|40
daqoos|K|tomato .9, garlic .04, oil .04, chilli .03|30
beef patty|G|beef mince 1.28|7
burger salad|X|lettuce .4, tomato .4, cucumber .3
burger sauce|X|mayonnaise .7, tomato paste .1, pickles .15
crumbed chicken|D|chicken breast .72, flour .15, egg .08, oil .1
fried wings|D|chicken wings 1.25, flour .05, oil .08|11
hot sauce|K|chilli .2, butter .2, vinegar .3|15
fried chicken|D|chicken bone-in 1.05, flour .15, oil .1|14
fries|D|frozen fries 1.35, oil .08|5
coleslaw mix|X|cabbage .7, carrot .15, mayonnaise .2
pancake|G|flour .35, milk .4, egg .15, butter .04, sugar .04|4
syrup|Q|sugar .65
adobo|K|chicken bone-in 1.05, soy sauce .08, vinegar .06, garlic .03
plain rice|R|jasmine rice .4
brown gravy|K|chicken bones .3, flour .06, butter .05, onion .1|40
croissant|B|flour .5, butter .28, milk .15, sugar .05
lettuce mix|X|lettuce 1.2
grilled chicken|C|chicken breast 1.35, oil .03, spice .01, lemon .03
caesar dressing|X|mayonnaise .7, parmesan .1, lemon .05, garlic .01
croutons|O|bread .9, oil .1|12
roast vegetables|O|courgette .5, carrot .3, pepper .3, oil .03|25
hyderabadi biryani|V|basmati .22, chicken bone-in .48, onion .15, yoghurt .1, ghee .04, spice .015, herbs .03
raita mix|X|yoghurt .85, cucumber .15, spice .003
red fish curry|K|kingfish .55, coconut milk .1, onion .12, tomato .1, chilli .02, oil .04|22
matta rice|R|matta rice .36|45
malabar biryani|V|jeerakasala rice .22, chicken bone-in .48, onion .18, yoghurt .06, ghee .05, cashew .015, spice .012
makhani gravy|K|tomato .75, butter .08, cream .1, cashew .05, onion .1, spice .012
chicken tikka|C|chicken thigh 1.32, yoghurt .12, spice .02, oil .02
basmati|R|basmati .38
home chicken curry|K|chicken bone-in .62, onion .22, tomato .16, oil .05, spice .015
mint chutney|X|herbs .5, yoghurt .4, chilli .03, lemon .05
tikka masala gravy|K|tomato .6, onion .25, cream .1, oil .05, spice .02
chana masala|K|chickpeas .3, onion .15, tomato .2, oil .05, spice .015|60
bhatura|D|flour .62, yoghurt .12, oil .14|3
yellow dal|K|toor dal .19, onion .08, tomato .08, ghee .03, spice .008|45
pickle mix|Q|pickles 1
roti|F|atta .68, oil .02
masala omelette|G|egg .9, onion .15, tomato .06, chilli .01, oil .03
pav|B|flour .6, milk .15, butter .04, yeast .01, sugar .03
mixed vegetable curry|K|potato .25, carrot .15, frozen peas .15, cauliflower .2, onion .12, tomato .12, oil .05, spice .012|30
paneer cubes|G|paneer 1.03, oil .02|4
poori|D|atta .62, oil .16|2
potato bhaji|K|potato .8, onion .15, oil .05, spice .01|30
tandoori chicken|C|chicken bone-in 1.3, yoghurt .12, spice .02|20
dosa|G|rice .33, urad dal .1, ghee .04|3
sambar|K|toor dal .09, okra .05, carrot .08, drumstick .05, onion .06, tamarind .01, oil .02, spice .01|40
coconut chutney|X|coconut .5, chilli .02, roasted gram .06, oil .02
idli|S|rice .3, urad dal .11
kerala porotta|F|flour .6, oil .16, egg .03
salna|K|chicken bone-in .3, onion .2, tomato .2, coconut .06, oil .05, spice .015
chicken fried rice|W|basmati .3, chicken breast .14, egg .1, carrot .08, cabbage .06, oil .04, soy sauce .015
hakka noodles|W|noodles .4, chicken breast .12, cabbage .15, carrot .08, oil .04, soy sauce .02
boiled pasta|M|pasta .44
alfredo sauce|K|cream .4, milk .35, parmesan .1, butter .06, flour .03|15
chicken pizza|Z|flour .34, mozzarella .24, chicken breast .16, tomato paste .05, oil .02, onion .06
margherita pizza|Z|flour .37, mozzarella .3, tomato .15, tomato paste .04, oil .02
pepperoni pizza|Z|flour .35, mozzarella .27, beef pepperoni .12, tomato paste .05, oil .02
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
manakish|Z|flour .45, zaatar .06, oil .1, cheese akkawi .18
shish tawook|C|chicken breast 1.35, yoghurt .1, garlic .02, lemon .04, tomato paste .03
lamb tikka|C|mutton boneless 1.42, onion .08, spice .012
grilled tomato|C|tomato 1.15|8
shakshuka|G|egg .4, tomato .55, onion .15, pepper .12, oil .04, spice .008|12
stuffed paratha|F|atta .4, potato .4, oil .07, spice .008, herbs .02
curd|Q|yoghurt 1
chicken karahi|W|chicken bone-in .72, tomato .4, chilli .03, oil .07, spice .012|25
sindhi biryani|V|basmati .22, chicken bone-in .46, potato .1, tomato .1, onion .1, yoghurt .06, oil .05, spice .016
seekh kebab|C|beef mince 1.1, onion .12, spice .018, herbs .03
naan|F|flour .62, yoghurt .08, butter .04
foul|K|fava beans .38, tahini .04, lemon .04, oil .05, spice .006|90
cereal|Q|cereal 1
milk|Q|milk 1
toast|G|bread 1.08|3
butter|Q|butter 1
mandi rice|R|basmati .38, ghee .03, onion .05, spice .01
mandi chicken|O|chicken bone-in 1.35, spice .015, oil .02|60
kabuli rice|R|basmati .36, carrot .12, raisins .03, oil .05, spice .008|45
braised lamb|K|mutton bone-in 1.35, onion .12, spice .012|110
chicken jhol|K|chicken bone-in .6, potato .18, onion .18, oil .05, spice .015
beef tehari|V|kalijeera rice .24, beef boneless .32, onion .1, oil .06, spice .014
beef bhuna|K|beef boneless .75, onion .3, oil .08, spice .02|100
bhorta|X|potato .55, aubergine .35, onion .1, oil .05, chilli .02
kacchi biryani|V|basmati .22, mutton bone-in .5, potato .12, yoghurt .08, ghee .05, spice .015|60
bengali fish curry|K|rohu .65, potato .12, onion .12, oil .06, spice .012|22
battered fish|D|white fish .82, flour .22, oil .12
tartare sauce|X|mayonnaise .8, pickles .15
beef sausage|G|beef sausage 1.1|9
turkey rashers|G|turkey rashers 1.3|4
baked beans|K|white beans .3, tomato .4, sugar .03|60
grilled cheese|G|bread .6, cheddar .35, butter .06|5
tomato sauce|K|tomato 1, onion .12, oil .05, garlic .01|40
beef stir-fry|W|beef boneless .6, broccoli .3, pepper .12, soy sauce .05, oil .05
steamed dumplings|S|flour .32, chicken breast .3, prawns .1, cabbage .2, oil .02
soy dip|Q|soy sauce .8
kung pao chicken|W|chicken breast .62, peanuts .06, pepper .25, soy sauce .04, oil .05
sweet sour chicken|W|chicken breast .5, pepper .15, pineapple .15, flour .08, oil .08, sugar .05
cream cheese|Q|cream cheese 1
chilli chips|Q|crisps 1
koshari base|R|rice .15, brown lentils .12, pasta .1, chickpeas .05, oil .04|45
fried onions|D|onion 2.6, oil .2|8
sweet vermicelli|K|vermicelli .38, sugar .12, butter .05, cardamom .003|15
chebab|G|flour .4, milk .2, egg .15, sugar .05, cardamom .003|4
date syrup|Q|date syrup 1
egg tomato scramble|G|egg .55, tomato .5, onion .1, oil .04|7
grilled fish|C|hammour 1.35, lemon .05, spice .01|14
kabsa rice|R|basmati .37, tomato .08, carrot .06, onion .08, oil .04, spice .012
khameer|Z|flour .6, dates .08, egg .05, sugar .04, yeast .01
ouzi rice|R|basmati .36, frozen peas .08, cashew .015, ghee .04, spice .01
roast lamb|O|mutton bone-in 1.6, onion .08, spice .012|170
regag|F|flour .85|3
saloona|K|chicken bone-in .5, potato .15, courgette .12, tomato .2, onion .1, oil .03, spice .012
mac and cheese|O|pasta .3, cheddar .16, milk .4, butter .04, flour .03|25
peri chicken|C|chicken bone-in 1.38, chilli .04, lemon .05, oil .03|28
peri sauce|K|chilli .3, vinegar .25, oil .2, garlic .03|15
tuna mix|X|tinned tuna .65, mayonnaise .25, onion .08
caldereta|K|beef boneless .52, potato .15, carrot .12, tomato .2, cheddar .02, oil .04|100
sisig|G|chicken thigh 1, onion .18, mayonnaise .08, chilli .02, calamansi .03|9
beef shank soup|K|beef shank .5, cabbage .12, corn .12, onion .04|150
inasal chicken|C|chicken bone-in 1.38, vinegar .06, lemongrass .02, oil .04|28
garlic rice|W|jasmine rice .4, garlic .03, oil .04|6
corned beef hash|G|tinned corned beef .85, onion .15, potato .1, oil .02|7
fried whole fish|D|tilapia 1.4, oil .1|10
kare-kare|K|beef shank .45, peanuts .1, aubergine .12, beans .1, oil .03|140
chicken longganisa|G|chicken mince 1.15, garlic .03, sugar .05, vinegar .02|8
pancit|W|noodles .36, chicken breast .14, cabbage .14, carrot .08, prawns .04, soy sauce .02, oil .03
pandesal|B|flour .62, milk .12, sugar .07, butter .04, yeast .01
sinigang|K|beef shank .3, radish .1, okra .06, spinach .08, tomato .1, tamarind .02|110
beef tapa|G|beef boneless 1.38, soy sauce .06, sugar .04, garlic .03|6
chicken tocino|G|chicken thigh 1.28, sugar .08, pineapple .06, garlic .02|8
acai base|X|acai pulp .55, banana .4
granola|O|oats .55, honey .12, almonds .12, raisins .08, oil .06|25
cut fruit|X|mixed fruit 1.4
chicken vegetable soup|K|chicken breast .14, carrot .12, potato .1, onion .06, celery .05|45
grilled salmon|C|salmon 1.2, lemon .04, oil .02|10
grilled steak|C|beef striploin 1.32, oil .02|9
tortilla|F|flour .68, oil .08|3
chicken 65|D|chicken thigh 1.15, yoghurt .08, rice flour .1, oil .12, spice .02
kerala beef fry|W|beef boneless 1.25, coconut .06, onion .2, oil .06, spice .02|60
masala fried fish|D|mackerel 1.3, oil .12, spice .025|9
kerala beef curry|K|beef boneless .65, onion .22, coconut .06, oil .05, spice .02|100
mango fish curry|K|kingfish .5, green mango .12, coconut milk .2, onion .08, oil .03, spice .012|22
thoran mix|W|cabbage .85, coconut .15, oil .03, spice .006
avial mix|K|mixed root vegetables .75, coconut .12, yoghurt .08, oil .03|25
rasam soup|K|tomato .2, toor dal .03, tamarind .01, spice .008, oil .01|25
pappad|D|pappad 1, oil .15|1
coconut chicken curry|K|chicken bone-in .6, coconut .12, onion .2, oil .05, spice .018
puttu|S|rice flour .5, coconut .2
kadala curry|K|black chickpeas .3, coconut .08, onion .15, oil .04, spice .014|60
aloo gobi dry|W|cauliflower .6, potato .4, onion .1, tomato .1, oil .06, spice .012|15
aloo matar curry|K|potato .4, frozen peas .25, tomato .2, onion .12, oil .05, spice .012|30
bhindi dry|W|okra 1, onion .25, tomato .1, oil .08, spice .012|12
black dal|K|urad dal .16, rajma .04, butter .06, cream .06, tomato .15, spice .008|180
egg bhurji mix|G|egg .75, onion .2, tomato .12, oil .04, spice .006|5
egg curry gravy|K|onion .35, tomato .35, oil .07, spice .018|35
boiled egg|M|egg 1.12
cumin potatoes|W|potato 1.05, oil .06, spice .012|10
kadai gravy|K|tomato .55, onion .25, pepper .2, oil .06, spice .02|35
keema peas|K|beef mince .6, frozen peas .2, onion .18, tomato .15, oil .05, spice .016|40
khichdi pot|K|rice .11, moong dal .1, ghee .03, frozen peas .05, spice .005|40
peas gravy|K|frozen peas .35, tomato .4, onion .2, cream .04, oil .05, spice .014|30
rogan josh|K|mutton bone-in .8, yoghurt .12, onion .12, oil .07, spice .02|100
gulab jamun balls|D|milk powder .3, flour .08, sugar .4, ghee .04, oil .06|7
spinach gravy|K|spinach .85, onion .15, cream .05, oil .05, spice .01|25
paneer tikka skewers|C|paneer .75, pepper .2, onion .15, yoghurt .1, spice .015|9
bhaji mash|K|potato .4, cauliflower .15, frozen peas .1, tomato .3, onion .1, butter .06, spice .014|40
rajma curry|K|rajma .28, onion .18, tomato .22, oil .05, spice .014|75
vegetable biryani pot|V|basmati .25, carrot .12, frozen peas .1, cauliflower .12, potato .1, onion .1, yoghurt .08, ghee .04, spice .014|20
vegetable pulao rice|R|basmati .33, frozen peas .1, carrot .1, ghee .04, spice .008
chettinad curry|K|chicken bone-in .62, coconut .06, onion .2, tomato .12, oil .06, spice .022
curd rice mix|X|rice .2, yoghurt .45, milk .1, spice .003
medu vada|D|urad dal .5, oil .14, spice .006|6
sona rice|R|rice .38
upma pot|K|semolina .26, onion .1, frozen peas .05, ghee .04, cashew .015|15
uttapam|G|rice .28, urad dal .09, onion .15, tomato .1, oil .03|6
poha pan|W|flattened rice .38, onion .15, peanuts .05, potato .1, oil .05, spice .004|8
batata vada|D|potato .65, gram flour .18, oil .12, spice .01|5
manchurian gravy|K|onion .15, pepper .12, soy sauce .08, garlic .05, corn starch .04, oil .06|12
veg fried rice|W|basmati .33, carrot .1, cabbage .1, oil .04, soy sauce .015
chilli sauce base|K|pepper .25, onion .2, soy sauce .1, chilli .05, corn starch .03, oil .06|12
fried cauliflower|D|cauliflower .95, corn starch .12, flour .08, oil .12
schezwan rice|W|basmati .3, chicken breast .14, chilli .04, carrot .08, cabbage .06, garlic .02, oil .05
koobideh|C|mutton mince .7, beef mince .4, onion .15, saffron .0002
saffron rice|R|basmati .39, butter .03, saffron .0003|45
joojeh|C|chicken breast 1.35, yoghurt .1, lemon .05, saffron .0003
lasagne bake|O|pasta .14, beef mince .2, tomato .3, milk .2, mozzarella .1, flour .02, butter .03|45
arrabbiata sauce|K|tomato 1, chilli .02, garlic .02, oil .06|35
vegetable pizza|Z|flour .34, mozzarella .24, pepper .12, mushroom .1, tomato paste .05, oil .02
sushi roll|X|sushi rice .3, salmon .2, cucumber .12, nori .01, avocado .06, vinegar .03
teriyaki chicken|C|chicken thigh 1.25, soy sauce .08, sugar .05|12
bamia stew|K|okra .4, mutton bone-in .3, tomato .3, onion .1, oil .04, spice .008|90
vermicelli rice|R|egyptian rice .36, vermicelli .04, oil .04
fasolia stew|K|white beans .18, mutton bone-in .25, tomato .35, onion .1, oil .04|100
boiled chickpeas|K|chickpeas .45|80
garlic yoghurt|X|yoghurt .9, tahini .06, garlic .02
fried khubz|D|bread .9, oil .2|3
labneh|Q|labneh 1
olives|Q|olives 1
molokhia stew|K|frozen molokhia .5, chicken bones .2, garlic .03, ghee .03, spice .005|25
boiled chicken|K|chicken bone-in 1.35, onion .06, spice .008|40
fatayer|Z|flour .45, spinach .35, cheese akkawi .12, onion .1, oil .06
spiced beans|K|rajma .35, onion .1, tomato .1, oil .03, spice .01|75
lime rice|R|basmati .38, lemon .04, herbs .02
tomato salsa|X|tomato .8, onion .15, chilli .02, lemon .04, herbs .03
corn tortilla|F|corn flour .6|3
taco beef|K|beef mince 1, onion .15, tomato .15, spice .015|35
nepali vegetable curry|K|cauliflower .35, potato .35, tomato .12, oil .05, spice .012|25
momo dumplings|S|flour .35, chicken mince .42, cabbage .2, onion .1, oil .02
momo sauce|X|tomato .8, sesame .06, chilli .03, garlic .02
aloo gosht curry|K|mutton bone-in .5, potato .25, onion .15, tomato .1, oil .06, spice .014|100
aloo keema curry|K|beef mince .5, potato .3, onion .15, tomato .12, oil .05, spice .014|40
chapli patties|G|beef mince 1.05, tomato .12, onion .15, corn flour .06, egg .05, oil .1, spice .015|9
chicken korma curry|K|chicken bone-in .6, yoghurt .2, onion .15, cashew .03, oil .07, spice .014
malai boti|C|chicken thigh 1.3, cream .1, yoghurt .08, spice .01
white dal|K|urad dal .32, onion .1, ghee .05, ginger .01, spice .006|50
haleem pot|K|mutton bone-in .3, wheat .07, chana dal .04, urad dal .02, ghee .05, onion .08, spice .012|210
semolina halwa|K|semolina .2, sugar .28, ghee .15|20
mutton karahi pan|K|mutton bone-in .85, tomato .4, chilli .03, oil .08, spice .014|100
nihari stew|K|beef shank .6, flour .03, ghee .06, onion .06, spice .018|240
yakhni rice|V|basmati .25, chicken bone-in .4, onion .1, yoghurt .04, oil .05, spice .01|40
idiyappam|S|rice flour .48, oil .01
pad thai noodles|W|rice noodles .36, prawns .1, egg .1, peanuts .04, bean sprouts .12, tamarind .02, sugar .03, oil .05|6
green curry|K|chicken breast .4, coconut milk .4, aubergine .12, green curry paste .05, sugar .01|20
jasmine rice|R|jasmine rice .4
lahmacun|Z|flour .42, beef mince .28, tomato .12, onion .1, pepper .06, herbs .03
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
thin masoor dal|K|red lentils .13, onion .05, oil .03, spice .006|35
afghan bread|F|flour .68, yeast .008|4
appam|G|rice .3, coconut .1, sugar .01|4
garlic bread loaf|O|bread .85, butter .16, garlic .03|8
cumin rice|R|basmati .38, ghee .03, spice .005
mashed potato pot|K|potato .95, milk .12, butter .06|35
onion pakora|D|onion .65, gram flour .28, oil .15, spice .01|5
cheese sauce|K|cheddar .35, milk .55, flour .04, butter .04|12
lumpia pieces|D|flour .28, chicken mince .45, carrot .12, onion .08, oil .14|7
feta|Q|feta 1
hot sour soup|K|chicken breast .06, tofu .08, mushroom .05, carrot .04, egg .03, soy sauce .02, corn starch .02|25
sweet corn soup|K|corn .22, chicken breast .07, egg .04, corn starch .02|25
kibbeh pieces|D|bulgur .28, beef mince .45, onion .15, oil .12, spice .008|7
grilled halloumi|C|halloumi 1.05, oil .02|5
moutabal dip|X|aubergine 1.3, tahini .1, lemon .04, garlic .01
vine leaf rolls|K|vine leaves .3, egyptian rice .18, tomato .15, oil .1, lemon .06|60
tabbouleh mix|X|parsley .6, tomato .3, bulgur .06, lemon .1, oil .08
tom yum pot|K|prawns .14, mushroom .1, tomato .08, lemongrass .02, coconut milk .08, chilli .01|20
cheesecake slice|B|cream cheese .5, egg .15, sugar .15, biscuits .16, butter .07
brownie|B|chocolate .28, butter .2, sugar .3, egg .2, flour .14
ice cream tub|Q|ice cream 1
kheer pot|N|milk .95, rice .06, sugar .09, cashew .01, cardamom .001|60
kunafa tray|O|kunafa dough .4, cheese akkawi .45, ghee .14, sugar .1|30
sugar syrup|Q|sugar .65
baklava pieces|B|phyllo .3, pistachio .12, walnuts .18, ghee .18, sugar .25
halo-halo mix|X|milk .35, sweet beans .15, jackfruit .1, sugar .06, coconut .05
jalebi spirals|D|flour .3, sugar .5, ghee .12|5
kulfi stick|N|milk 1.6, sugar .12, pistachio .02, cardamom .001|70
leche flan mould|S|condensed milk .4, egg .45, milk .2, sugar .1|35
luqaimat balls|D|flour .5, yoghurt .1, sugar .05, oil .16, yeast .01|6
rasmalai discs|N|milk 2.2, sugar .15, pistachio .015|60
tiramisu tub|X|cream cheese .35, cream .25, ladyfingers .18, coffee .02, sugar .08
umm ali bake|O|phyllo .22, milk .6, cream .12, sugar .09, almonds .04, raisins .03|25
`;
/* AED per kg as bought in bulk. Wide items such as "spice" and "mixed fruit" are averages. See ../SCALE.md for sources; most are judgement. */
root.PRICES = { // from research-prices.csv: published UAE carton, trade or supermarket prices, December 2026
  'chicken bone-in': 12, 'chicken breast': 14, 'chicken thigh': 15.8, 'beef boneless': 22.1, 'beef shank': 24.6, 'beef mince': 28.1, 'mutton bone-in': 30.4, 'white fish': 13.5, tilapia: 13, kingfish: 32.5, prawns: 29.3, salmon: 62.8,
  basmati: 5, 'toor dal': 9.8, 'moong dal': 8, 'red lentils': 4.9, chickpeas: 5, 'urad dal': 13.3, rajma: 19, oil: 7.5, ghee: 36, butter: 39.8, egg: 10.6, milk: 4.6, yoghurt: 3.5, paneer: 24.6, mozzarella: 27.8, cheddar: 31.2, cream: 13.5, labneh: 24.2, halloumi: 29.4,
  onion: 2.2, tomato: 3.5, potato: 5.5, cucumber: 2.8, cauliflower: 4.2, avocado: 18.5, okra: 12.3, aubergine: 8, spinach: 9.9, 'frozen peas': 7.6, garlic: 9.9, ginger: 8.2, 'coconut milk': 10.5, coconut: 21.6, noodles: 11, sugar: 3.2, 'frozen fries': 5.8, banana: 2,
  // judged from the nearest published price: no usable trade price was found
  flour: 3, atta: 3.2, rice: 4.5, pasta: 7, 'chicken wings': 14, 'chicken mince': 15.5, 'mutton boneless': 46, 'mutton mince': 42, hammour: 45, 'beef striploin': 55, mackerel: 14, rohu: 14, 'cheese akkawi': 28, 'cream cheese': 28 };
})(globalThis);
