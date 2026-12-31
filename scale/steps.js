/* Extra steps the chefs asked for, minutes and hand minutes for a 10 kg batch. part|step|minutes|hand|b before or a after cooking|p waits alone, o done while it cooks, - handwork. Made by merge-recipes.py */
globalThis.STEPS = `
chicken tikka|Marinate in two stages at 0-4 C|360|12|b|p
chicken tikka|Thread on skewers|15|15|b|-
tandoori chicken|Score and marinate at 0-4 C|720|20|b|p
tandoori chicken|Rest then baste|6|4|a|-
malai boti|Marinate in cream mix at 0-4 C|360|12|b|p
malai boti|Thread on skewers|15|15|b|-
paneer tikka skewers|Marinate|60|8|b|p
paneer tikka skewers|Thread on skewers|18|18|b|-
seekh kebab|Knead mince with squeezed onion then chill|75|15|b|p
seekh kebab|Mould on skewers by hand|22|22|b|-
chapli patties|Mix and chill|45|10|b|p
chapli patties|Pat thin by hand|15|15|b|-
hyderabadi biryani|Marinate raw chicken at 0-4 C|480|12|b|p
hyderabadi biryani|Soak rice then boil to 70 percent|45|8|b|p
hyderabadi biryani|Fry onions brown|25|20|b|-
hyderabadi biryani|Layer and seal lid with dough|12|12|b|-
hyderabadi biryani|Rest sealed and check 75 C at the bone|15|3|a|p
kacchi biryani|Marinate raw mutton with papaya at 0-4 C|720|15|b|p
kacchi biryani|Soak rice then boil to 50 percent|40|8|b|p
kacchi biryani|Fry potatoes and onions|30|25|b|-
kacchi biryani|Layer and seal lid with dough|12|12|b|-
kacchi biryani|Rest sealed and check 75 C at the bone|20|3|a|p
malabar biryani|Fry onions cashew and raisins|25|20|b|-
malabar biryani|Soak rice then fry in ghee and cook|40|10|b|p
malabar biryani|Rest sealed after dum|15|1|a|p
sindhi biryani|Soak rice then boil to 70 percent|45|8|b|p
sindhi biryani|Marinate chicken at 0-4 C|120|8|b|p
sindhi biryani|Rest sealed after dum|15|1|a|p
vegetable biryani pot|Soak rice then boil to 70 percent|45|8|b|p
vegetable biryani pot|Fry onions brown|25|20|b|-
beef tehari|Braise beef in mustard oil masala|60|12|b|p
beef tehari|Soak kalijeera rice|20|2|b|p
yakhni rice|Simmer chicken and whole spices for stock|40|8|b|p
yakhni rice|Soak basmati|30|2|b|p
kabuli rice|Soak basmati|60|2|b|p
kabuli rice|Caramelise carrot and raisins and lay over|14|12|a|-
basmati|Rinse and soak|30|3|b|p
vegetable pulao rice|Soak rice and fry whole spices|30|6|b|p
matta rice|Rinse and soak|45|3|b|p
chicken fried rice|Steam rice and chill flat to below 5 C|135|8|b|p
veg fried rice|Steam rice and chill flat to below 5 C|135|8|b|p
schezwan rice|Steam rice and chill flat to below 5 C|135|8|b|p
hakka noodles|Boil then cool and oil noodles|14|8|b|-
chicken fried rice|Velvet chicken in starch and egg|20|6|b|p
hakka noodles|Velvet chicken in starch|20|6|b|p
schezwan rice|Velvet chicken in starch|20|6|b|p
cornflour fried chicken|Marinate and coat|30|12|b|p
chicken 65|Marinate at 0-4 C|120|10|b|p
chicken 65|Toss in curry leaf and chilli tempering|5|5|a|-
fried cauliflower|Blanch and dry|12|6|b|-
dosa|Soak rice and dal|360|4|b|p
dosa|Grind|30|8|b|-
dosa|Ferment at 28-32 C|600|3|b|p
dosa|Spread thin and fold by hand|35|35|b|o
uttapam|Soak rice and dal|360|4|b|p
uttapam|Grind|30|8|b|-
uttapam|Ferment at 28-32 C|600|3|b|p
idli|Soak rice and dal|360|4|b|p
idli|Grind urad fluffy and rice coarse|35|10|b|-
idli|Ferment at 28-32 C|600|3|b|p
idli|Ladle in moulds and demould|20|20|b|-
medu vada|Soak dal|180|2|b|p
medu vada|Grind and whip air in|25|12|b|-
medu vada|Shape rings by wet hand|25|25|b|o
appam|Soak rice|240|3|b|p
appam|Grind and ferment|630|10|b|p
appam|Swirl each in its pan|40|40|b|o
idiyappam|Hot-water dough and press in nests|40|40|b|-
puttu|Moisten and rub flour then layer with coconut|30|25|b|-
kerala porotta|Knead and rest under oil|120|12|b|p
kerala porotta|Stretch slap coil and rest|75|55|b|-
kerala porotta|Clap hot stacks|10|10|a|-
naan|Prove dough|90|3|b|p
naan|Ball stretch and slap on tandoor wall|30|30|b|o
bhatura|Rest and ferment dough|120|3|b|p
bhatura|Roll by hand|30|30|b|o
poori|Rest dough|20|1|b|p
poori|Ball and roll|40|40|b|o
roti|Rest dough|20|1|b|p
roti|Ball roll and puff|45|45|b|o
tandoori roti|Rest dough|20|1|b|p
tandoori roti|Ball stretch and slap on tandoor wall|30|30|b|o
paratha|Rest dough|30|1|b|p
paratha|Laminate with fat coil and roll|45|45|b|-
stuffed paratha|Boil cool and mash filling|60|10|b|p
stuffed paratha|Rest dough|30|1|b|p
stuffed paratha|Fill seal and roll|50|50|b|-
chana masala|Soak chickpeas|600|3|b|p
chana masala|Fry down onion tomato masala|20|15|b|-
chana masala|Temper ginger and chilli|5|5|a|-
kadala curry|Soak black chickpeas|600|3|b|p
kadala curry|Roast coconut and grind|25|20|b|-
kadala curry|Temper mustard curry leaves and coconut slices|5|5|a|-
rajma curry|Soak beans and discard water|600|3|b|p
rajma curry|Fry down onion tomato masala|20|15|b|-
black dal|Soak urad and rajma and discard water|600|3|b|p
white dal|Soak dal|60|1|b|p
white dal|Temper ginger chilli and garlic|5|5|a|-
yellow dal|Soak dal|30|1|b|p
yellow dal|Temper garlic cumin and chilli in ghee|5|5|a|-
nepali lentil dal|Temper in ghee|5|5|a|-
thin masoor dal|Temper garlic and chilli in mustard oil|5|5|a|-
sambar|Temper mustard and curry leaves|5|5|a|-
rasam soup|Temper mustard and curry leaves|5|5|a|-
coconut chutney|Temper mustard and curry leaves|5|5|a|-
moong parippu|Roast dal lightly|10|8|b|-
curd rice mix|Cook rice soft and cool below 5 C|125|8|b|p
curd rice mix|Temper mustard and curry leaves|5|5|a|-
khichdi pot|Soak rice and dal|30|1|b|p
khichdi pot|Temper cumin in ghee|5|5|a|-
upma pot|Roast semolina|10|10|b|-
semolina halwa|Roast semolina in ghee|15|15|b|-
poha pan|Rinse and drain flattened rice|10|4|b|-
poha pan|Boil and dice potato|30|6|b|p
aloo gobi dry|Fry or steam potato and cauliflower|15|8|b|-
cumin potatoes|Boil and dice potato|30|8|b|p
mixed vegetable bhaji|Steam potato and carrot|12|4|b|p
batata vada|Boil mash and temper potato|60|15|b|p
batata vada|Shape balls and dip|25|25|b|-
samosa pieces|Boil and spice filling|60|15|b|p
samosa pieces|Roll cut fill and fold|65|65|b|-
bhorta|Fire-roast aubergine and mash by hand|35|30|b|-
dried fish bhorta|Soak wash and dry-roast fish|40|20|b|p
dried fish bhorta|Pack in a sealed cup|20|20|a|-
momo dumplings|Rest dough|30|2|b|p
momo dumplings|Roll fill and pleat|95|95|b|-
momo sauce|Char tomato and toast sesame then blend|20|12|a|-
kerala beef fry|Cook beef soft with spices|60|8|b|p
masala fried fish|Clean score and marinate at 0-4 C|60|25|b|p
red fish curry|Rest off heat above 63 C|60|1|a|p
bengali fish curry|Turmeric-salt and fry fish|20|18|b|-
coconut chicken curry|Dark-roast coconut and grind|35|30|b|-
sri lankan chicken curry|Dark-roast curry powder|10|10|b|-
chettinad curry|Roast and grind spices with coconut|20|18|b|-
salna|Grind coconut and fennel paste|10|6|b|-
mirchi salan|Roast and grind nuts then blister chillies|25|22|b|-
makhani gravy|Blend and strain then finish with cream butter and fenugreek|20|14|a|-
tikka masala gravy|Fry down onion masala|22|18|b|-
home chicken curry|Brown onions then bhuna the masala|25|22|b|-
chicken jhol|Fry onion and spice paste|20|16|b|-
kerala beef curry|Brown onions and roast spices|25|20|b|-
aloo gosht curry|Bhuna meat with onion masala|25|22|b|-
aloo keema curry|Fry mince until dry|18|15|b|-
keema peas|Fry mince until dry|18|15|b|-
egg curry gravy|Bhuna onion tomato masala|22|18|b|-
kadai gravy|Toast and crush coriander and chilli|10|8|b|-
kadai chicken pan|Toast and crush coriander and chilli|10|8|b|-
spinach gravy|Blanch chill and blend spinach|15|10|b|-
rogan josh|Brown meat in spiced fat|20|16|b|-
beef bhuna|Bhuna until oil separates|30|28|a|-
mutton karahi pan|High-heat reduction|14|14|a|-
chicken korma curry|Fry dry and crush onions|25|22|b|-
haleem pot|Soak wheat barley and lentils|480|3|b|p
haleem pot|Debone and pound to a paste|40|40|a|-
nihari stew|Thicken with roasted atta and temper|20|14|a|-
gulab jamun balls|Knead lightly and roll smooth balls|30|30|b|-
gulab jamun balls|Soak in warm syrup|120|2|a|p
jalebi spirals|Ferment batter|480|2|b|p
jalebi spirals|Pipe spirals and dip in warm syrup|30|30|a|o
rasmalai discs|Curdle drain knead and shape chenna|60|40|b|-
beef shawarma meat|Marinate|720|6|b|p
chicken shawarma meat|Marinate|720|6|b|p
doner meat|Marinate|720|6|b|p
charcoal chicken|Marinate|480|5|b|p
joojeh|Marinate|480|5|b|p
peri chicken|Marinate|480|5|b|p
fried chicken|Marinate|480|5|b|p
shish tawook|Marinate|240|5|b|p
inasal chicken|Marinate|240|5|b|p
lamb tikka|Marinate|240|5|b|p
crispy chicken fillet|Marinate|240|5|b|p
roast lamb|Marinate|240|5|b|p
mandi chicken|Marinate|120|5|b|p
stone grilled chicken|Marinate|120|5|b|p
grilled chicken|Marinate|60|4|b|p
fried wings|Marinate|60|4|b|p
grilled fish|Marinate|30|3|b|p
teriyaki chicken|Marinate|30|3|b|p
starch fried chicken|Marinate|30|3|b|p
beef stir-fry|Marinate|30|3|b|p
kung pao chicken|Marinate|30|3|b|p
beef tapa|Cure|720|5|b|p
chicken tocino|Cure|720|5|b|p
chicken longganisa|Cure|720|5|b|p
foul|Soak|720|4|b|p
falafel|Soak|720|4|b|p
hummus dip|Soak|720|4|b|p
boiled chickpeas|Soak|720|4|b|p
baked beans|Soak|720|4|b|p
fasolia stew|Soak|720|4|b|p
spiced beans|Soak|720|4|b|p
machboos rice|Soak|30|2|b|p
kabsa rice|Soak|30|2|b|p
mandi rice|Soak|30|2|b|p
ouzi rice|Soak|30|2|b|p
saffron rice|Soak|30|2|b|p
lime rice|Soak|30|2|b|p
sushi roll|Wash and soak|30|2|b|p
japanese rice|Wash and soak|30|2|b|p
koshari rice and lentils|Wash and soak|30|2|b|p
vermicelli rice|Wash and soak|30|2|b|p
tabbouleh mix|Soak bulgur|30|2|b|p
kibbeh pieces|Soak bulgur|30|2|b|p
vine leaf rolls|Soak vine leaves|30|8|b|p
pad thai noodles|Soak noodles|30|2|b|p
kunafa tray|Desalt cheese|240|6|b|p
hummus dip|Boil chickpeas|90|4|b|p
moutabal dip|Char and drain aubergine|50|12|b|p
sushi roll|Cook and season rice|45|6|b|p
mac and cheese|Boil pasta|12|3|b|p
lasagne bake|Boil pasta|12|3|b|p
mac and cheese|Cook cheese sauce|15|4|b|p
lasagne bake|Cook meat sauce and white sauce|75|8|b|p
ouzi rice|Cook spiced mince|20|3|b|p
chicken pizza|Grill chicken topping|14|2|b|p
fatayer|Salt and squeeze spinach|30|8|b|p
umm ali bake|Bake pastry dry|15|3|b|p
tom yum pot|Make shell stock|30|4|b|p
spiced boiled chicken|Brown under high heat|12|3|a|p
sisig|Chop and sear again on hot plate|15|15|a|-
boiled pasta|Drain and oil|3|2|a|p
baklava pieces|Soak in syrup and cool|240|5|a|p
kunafa tray|Flip and rest|10|5|a|p
mandi rice|Smoke with charcoal|15|2|a|p
mandi chicken|Smoke with charcoal|15|2|a|p
stone grilled chicken|Smoke with charcoal|15|2|a|p
charcoal chicken|Finish over charcoal|8|2|a|p
croissant|Laminate with three folds and chills|240|24|b|p
croissant|Final proof|150|3|b|p
bun|Bulk and final proof|120|4|b|p
pandesal|Bulk and final proof|120|4|b|p
english muffin|Bulk and final proof|120|4|b|p
margherita pizza|Proof|1440|4|b|p
chicken pizza|Proof|1440|4|b|p
pepperoni pizza|Proof|1440|4|b|p
vegetable pizza|Proof|1440|4|b|p
manakish|Proof|90|3|b|p
fatayer|Proof|90|3|b|p
lahmacun|Proof|90|3|b|p
khameer|Proof|90|3|b|p
khubz|Proof|60|3|b|p
chebab|Ferment batter|60|2|b|p
luqaimat balls|Ferment batter|60|2|b|p
tortilla|Rest or soak|20|2|b|p
corn tortilla|Rest or soak|20|2|b|p
regag|Rest or soak|20|2|b|p
pancake|Rest or soak|20|2|b|p
french toast slices|Rest or soak|20|2|b|p
steamed dumplings|Rest dough|30|2|b|p
spring roll pieces|Rest dough|30|2|b|p
lumpia pieces|Rest dough|30|2|b|p
croissant|Cut roll and egg wash|36|36|b|-
pandesal|Cut roll and crumb|33|33|b|-
english muffin|Shape and flour|21|21|b|-
bun|Round and pan|24|24|b|-
margherita pizza|Stretch and top|31|31|b|-
chicken pizza|Stretch and top|31|31|b|-
pepperoni pizza|Stretch and top|31|31|b|-
vegetable pizza|Stretch and top|31|31|b|-
manakish|Stretch dimple and top|23|23|b|-
lahmacun|Roll thin and spread meat|36|36|b|-
khameer|Shape and seed|28|28|b|-
regag|Spread thin on the hot plate|71|71|b|-
sushi roll|Roll by hand and cut|45|45|a|-
vine leaf rolls|Roll by hand|125|125|b|-
steamed dumplings|Roll wrapper fill and pleat|100|100|b|-
spring roll pieces|Roll by hand|63|63|b|-
lumpia pieces|Roll by hand|83|83|b|-
kibbeh pieces|Shape shell fill and close|119|119|b|-
fatayer|Fill and pinch|44|44|b|-
falafel|Portion and shape|25|25|b|-
beef patty|Form|9|9|b|-
kofta|Press on skewers|38|38|b|-
koobideh|Press on skewers|38|38|b|-
shish tawook|Thread skewers|52|52|b|-
joojeh|Thread skewers|52|52|b|-
lamb tikka|Thread skewers|52|52|b|-
kofta|Chill mince|60|2|b|p
koobideh|Chill mince|60|2|b|p
beef shawarma meat|Stack cone|15|15|b|-
chicken shawarma meat|Stack cone|15|15|b|-
doner meat|Stack cone|15|15|b|-
beef shawarma meat|Shave from cone|20|20|a|-
chicken shawarma meat|Shave from cone|20|20|a|-
doner meat|Shave from cone|20|20|a|-
beef shawarma meat|Extra spit roasting|40|2|a|p
chicken shawarma meat|Extra spit roasting|40|2|a|p
doner meat|Extra spit roasting|40|2|a|p
breaded tenders|Flour egg and crumb|25|25|b|-
battered fish|Bone check and batter|19|19|b|-
luqaimat balls|Drop into oil|21|21|b|-
baklava pieces|Layer brush and cut|40|40|b|-
lasagne bake|Layer trays|12|12|b|-
tiramisu tub|Dip and layer|22|22|a|-
cheesecake slice|Cool and chill|480|4|a|p
tiramisu tub|Chill|360|2|a|p
leche flan mould|Chill|240|3|a|p
brownie|Cool and cut|90|6|a|p
muffin|Cool|40|2|a|p
croissant|Cool|40|2|a|p
bun|Cool|40|2|a|p
english muffin|Cool|40|2|a|p
pandesal|Cool|40|2|a|p
acai base|Freeze to scoopable|120|2|a|p
hummus dip|Chill|60|2|a|p
moutabal dip|Chill|60|2|a|p
garlic yoghurt|Chill|60|1|a|p
toum|Chill|60|1|a|p
caesar dressing|Chill|60|1|a|p
sushi roll|Hold salmon frozen for parasites|1440|1|b|p
grilled steak|Rest|6|1|a|p
joojeh|Rest|6|1|a|p
shish tawook|Rest|6|1|a|p
charcoal chicken|Rest|6|1|a|p
roast lamb|Rest|20|2|a|p
kare-kare|Skim fat|10|4|a|p
caldereta|Skim fat|10|4|a|p
`;
