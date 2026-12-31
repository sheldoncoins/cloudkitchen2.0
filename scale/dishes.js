/* The 255 most widely eaten dishes in Dubai (levels 1 and 2 of ../menu/dubai-menu.csv), written as parts and grams for one portion.
   dish | part grams, part grams ... | extra seconds of handwork when the portion is put together
   A part is cooked once, in a batch, and used by every dish whose own recipe calls for it. Amounts are plausible drafts, not tested recipes. */
(function (root) {
root.DISHES = `
Omelette or egg paratha roll|paratha 90, omelette 110, onion salad 30|15
Egg and cheese sandwich / breakfast sandwich|bun 70, fried egg 110, cheddar 25, burger sauce 10|12
Machboos (chicken / meat / fish)|machboos rice 270, spiced boiled chicken 220, daqoos 40|8
Beef burger / cheeseburger|bun 70, beef patty 110, cheddar 20, burger salad 45, burger sauce 20|15
Chicken nuggets / tenders|breaded tenders 180, fries 100, burger sauce 30|5
Chicken wings|fried wings 250, hot sauce 40, fries 100|8
Fried / crispy chicken burger|bun 70, crispy chicken fillet 140, burger salad 45, burger sauce 20|15
Fried chicken pieces (bucket / broast)|fried chicken 280, fries 100, coleslaw mix 50, toum 25, khubz 40|10
Pancakes|pancake 180, syrup 40|0
Chicken adobo|adobo 220, plain rice 220|0
Filipino fried chicken with rice|fried chicken 200, plain rice 220, brown gravy 50|0
Croissant (plain, cheese, zaatar, chocolate)|croissant 140, butter 10|5
Chicken Caesar salad|lettuce mix 130, grilled chicken 120, caesar dressing 40, croutons 20, parmesan shavings 10|15
Grilled chicken breast with rice / sweet potato and vegetables|grilled chicken 160, plain rice 160, roast vegetables 120|0
Hyderabadi dum biryani (chicken / mutton)|hyderabadi biryani 500, raita mix 70, mirchi salan 50|5
Kerala fish curry (red / chatti)|red fish curry 250, matta rice 270|0
Malabar / Thalassery biryani (chicken, mutton, fish)|malabar biryani 500, raita mix 70, pickle mix 15|5
Butter chicken|makhani gravy 180, chicken tikka 130, basmati 250|0
Chicken curry (home-style, mutton option)|home chicken curry 280, basmati 250|0
Chicken tikka|chicken tikka 190, naan 110, onion salad 50, mint chutney 40|0
Chicken tikka masala|tikka masala gravy 180, chicken tikka 130, basmati 250|0
Chole / chana masala (with bhature, naan or rice)|chana masala 250, bhatura 140, onion salad 40, pickle mix 10|0
Dal chawal / daal bhaat plate|yellow dal 260, basmati 270, onion salad 30, pickle mix 15|0
Dal tadka / dal fry|yellow dal 280, roti 135, onion salad 40|0
Masala omelette with bread or pav|masala omelette 150, pav 110, onion salad 30|0
Mixed vegetable or chickpea curry|mixed vegetable curry 280, roti 135|0
Paneer butter masala|makhani gravy 180, paneer cubes 100, basmati 250|0
Poori with potato bhaji|poori 130, potato bhaji 230, pickle mix 10|0
Tandoori chicken|tandoori chicken 280, naan 110, onion salad 50, mint chutney 40|0
Dosa (plain, masala, ghee roast)|dosa 140, potato bhaji 110, sambar 150, coconut chutney 60|10
Idli with sambar and chutney|idli 200, sambar 180, coconut chutney 60|0
Porotta with curry or salna|kerala porotta 180, salna 220, onion salad 30|0
Chicken fried rice (veg / egg options)|chicken fried rice 450|0
Hakka / chow mein noodles|hakka noodles 450|0
Alfredo / creamy chicken pasta|boiled pasta 210, alfredo sauce 150, grilled chicken 100|8
Chicken (BBQ / tikka) pizza|chicken pizza 330|0
Margherita / cheese pizza|margherita pizza 300|0
Pepperoni pizza (beef)|pepperoni pizza 320|0
Spaghetti bolognese (beef)|boiled pasta 210, bolognese 180, parmesan shavings 8|10
Arabic charcoal / broasted chicken with toum|charcoal chicken 280, khubz 80, toum 30, pickled vegetables 30|0
Beef shawarma|khubz 80, beef shawarma meat 110, tahini sauce 30, sumac onion salad 35, pickled vegetables 30|18
Chicken shawarma sandwich / plate|khubz 80, chicken shawarma meat 110, toum 25, pickled vegetables 30, fries 30|15
Falafel / taameya (sandwich or plate)|khubz 80, falafel 120, tahini sauce 40, burger salad 50, pickled vegetables 30|18
Kofta / kafta kebab|kofta 160, khubz 80, sumac onion salad 40, hummus dip 50, grilled tomato 50|5
Manakish (zaatar, cheese, labneh)|manakish 220|0
Mixed grill (Arabic)|kofta 80, shish tawook 80, lamb tikka 60, khubz 80, toum 20, grilled tomato 60, sumac onion salad 30, pickled vegetables 20|10
Shish tawook|shish tawook 160, khubz 80, toum 30, fries 80|0
Rice, dal, one vegetable and chicken or fish curry (packed meal)|plain rice 280, yellow dal 120, potato bhaji 80, home chicken curry 120|0
Roti or paratha with dal or sabzi|roti 135, yellow dal 200|0
Shakshuka|shakshuka 280, khubz 80|0
Stuffed paratha (aloo, gobi, paneer, mooli)|stuffed paratha 240, curd 120, pickle mix 15, butter 10|0
Chicken karahi|chicken karahi 280, naan 120|0
Karachi / Sindhi biryani (chicken / mutton)|sindhi biryani 500, raita mix 80, onion salad 40|5
Seekh kebab (mutton / beef / chicken)|seekh kebab 170, naan 120, mint chutney 40, onion salad 60|0
Plain paratha with fried egg or omelette|paratha 120, fried egg 60|0
Foul medames|foul 260, khubz 80, onion salad 30, feta 20|5
Breakfast cereal with milk|cereal 50, milk 200|0
Fried or scrambled eggs with toast|fried egg 120, toast 70, butter 10|0
Omelette (cheese, vegetable, Spanish)|omelette 160, toast 50|0
Mandi (chicken / lamb)|mandi rice 280, mandi chicken 240, sahawiq 40, toasted nuts 8|8
Kabuli pulao|kabuli rice 330, braised lamb 140, onion salad 50|8
Bangladeshi chicken curry (jhol)|chicken jhol 280, plain rice 270|0
Beef / mutton tehari|beef tehari 470, onion salad 50|0
Beef bhuna|beef bhuna 200, plain rice 270, thin masoor dal 100|0
Bhorta (mashed potato, aubergine, dried fish) with rice|bhorta 150, dried fish bhorta 25, plain rice 270, thin masoor dal 150|0
Kacchi biryani|kacchi biryani 500, raita mix 60, onion salad 40|5
Paratha with mixed vegetable bhaji|paratha 130, mixed vegetable bhaji 230|0
Rui (rohu) fish curry with rice|bengali fish curry 260, plain rice 270|0
Fish and chips|battered fish 180, fries 180, mushy peas 60, tartare sauce 30, lemon wedge 15|8
Full English breakfast (halal, beef or turkey)|fried egg 60, beef sausage 80, turkey rashers 40, baked beans 100, grilled tomato 60, grilled mushrooms 50, toast 60|15
Grilled cheese sandwich|grilled cheese 160|0
Plain pasta with tomato sauce or butter|boiled pasta 210, tomato sauce 120|5
Beef with broccoli / black pepper beef|beef stir-fry 240, plain rice 220|0
Dim sum, dumplings and bao|steamed dumplings 230, soy dip 25|3
Kung pao chicken|kung pao chicken 230, plain rice 220|0
Sweet and sour chicken|starch fried chicken 140, sweet and sour sauce 120, plain rice 220|5
Chips Oman paratha (egg, cheese)|paratha 90, fried egg 60, cream cheese 30, chilli chips 15|15
Koshari|koshari rice and lentils 220, boiled pasta 110, boiled chickpeas 30, tomato sauce 100, garlic vinegar dressing 15, fried onions 25|15
Balaleet|sweet vermicelli 180, omelette 60|0
Chebab|chebab 150, date syrup 30, cream cheese 30|0
Eggs with tomato (beid wa tomat / Iranian omlet)|egg tomato scramble 220, khubz 80|0
Grilled hammour / sheri with rice|grilled fish 170, machboos rice 230, daqoos 30, burger salad 50, lemon wedge 15|8
Kabsa|kabsa rice 270, spiced boiled chicken 220, daqoos 40, toasted nuts 10|8
Khameer|khameer 120, cream cheese 30, date syrup 20|0
Ouzi / quzi (lamb on rice)|ouzi rice 270, roast lamb 180, curd 50, toasted nuts 12|8
Regag with egg and cheese|regag 70, omelette 110, cream cheese 35|12
Saloona (chicken / meat / fish)|saloona 300, basmati 220|0
Club sandwich (halal)|toast 105, grilled chicken 70, turkey rashers 30, fried egg 50, burger salad 50, burger sauce 20, fries 80|25
Mac and cheese|mac and cheese 320|0
Peri-peri grilled chicken|peri chicken 230, fries 120, peri sauce 25|0
Tuna sandwich|toast 90, tuna mix 90, burger salad 40|15
Beef caldereta|caldereta 260, plain rice 220|0
Beef or chicken sisig|sisig 180, plain rice 200, fried egg 50|0
Bulalo / nilagang baka|beef shank soup 420, plain rice 200|0
Chicken inasal|inasal chicken 230, garlic rice 220, spiced vinegar dip 25, pickled vegetables 25|8
Corned beef with egg and rice|corned beef hash 110, fried egg 60, garlic rice 220|0
Fried bangus / tilapia with rice|fried whole fish 250, plain rice 220, onion salad 40, spiced vinegar dip 25|5
Kare-kare (beef)|kare-kare 280, plain rice 220, shrimp paste 12|5
Longsilog|chicken longganisa 110, fried egg 60, garlic rice 220, pickled vegetables 25, spiced vinegar dip 20|5
Pancit (canton / bihon / palabok)|pancit 330|0
Pandesal|pandesal 120, butter 10|0
Sinigang (beef / prawn / bangus)|sinigang 400, plain rice 200|0
Tapsilog|beef tapa 100, fried egg 60, garlic rice 220, pickled vegetables 25, spiced vinegar dip 20|5
Tocilog (chicken or beef)|chicken tocino 110, fried egg 60, garlic rice 220, pickled vegetables 25|5
Acai bowl|acai base 220, granola 40, cut fruit 80|8
Chicken and vegetable soup|chicken vegetable soup 400, pav 60|0
Grilled salmon with vegetables|grilled salmon 140, roast vegetables 180|0
Grilled steak with vegetables|grilled steak 160, roast vegetables 180|0
Turkey / chicken wrap|tortilla 70, grilled chicken 90, burger salad 60, caesar dressing 20|15
Chicken 65|chicken 65 180, cumin rice 200, onion salad 40, raita mix 50|0
Beef ularthiyathu (Kerala beef fry)|kerala beef fry 170, kerala porotta 160, onion salad 40|0
Fish fry (kingfish, sardine, mackerel)|masala fried fish 160, matta rice 250, sambar 100, thoran mix 50|0
Kerala beef curry|kerala beef curry 250, matta rice 270|0
Kerala fish mango curry|mango fish curry 260, matta rice 270|0
Kerala meals / sadya (rice with veg curries)|matta rice 260, moong parippu 60, sambar 90, thoran mix 60, avial mix 70, rasam soup 60, kheer pot 60, pappad 8, pickle mix 10|10
Kerala roast coconut chicken (varutharachathu)|coconut chicken curry 270, matta rice 270|0
Pothi choru / chatti choru (packed rice meal)|matta rice 260, masala fried fish 70, thoran mix 50, mango fish curry 60, masala omelette 40, coconut chutney 30|15
Puttu with kadala curry|puttu 200, kadala curry 200|0
Aloo gobi|aloo gobi dry 250, roti 135, curd 60|0
Aloo matar|aloo matar curry 280, roti 135|0
Bhindi masala|bhindi dry 210, roti 135, curd 80|0
Dal makhani|black dal 270, basmati 250|0
Egg bhurji with pav|egg bhurji mix 190, pav 110, onion salad 30|0
Egg curry|egg curry gravy 200, boiled egg 110, basmati 230|0
Jeera aloo (dry potato)|cumin potatoes 230, roti 135, curd 80|0
Kadai chicken|kadai chicken pan 280, roti 135|0
Kadai paneer|kadai gravy 180, paneer cubes 100, roti 135|0
Keema matar|keema peas 240, roti 135, onion salad 40|0
Khichdi|khichdi pot 400, curd 100, pickle mix 10, pappad 8|0
Matar paneer|peas gravy 200, paneer cubes 90, roti 135|0
Mutton rogan josh|rogan josh 240, basmati 250|0
North Indian thali (veg or non-veg)|basmati 140, roti 90, yellow dal 100, mixed vegetable curry 90, paneer cubes 30, peas gravy 60, raita mix 40, gulab jamun balls 40|12
Palak paneer|spinach gravy 200, paneer cubes 90, roti 135|0
Paneer / chicken kathi roll|paratha 130, chicken tikka 110, onion salad 50, mint chutney 30|15
Paneer tikka|paneer tikka skewers 200, naan 110, mint chutney 40, onion salad 50|0
Pav bhaji|bhaji mash 270, pav 120, onion salad 40, butter 10|0
Rajma chawal|rajma curry 270, basmati 250, onion salad 40|0
Vegetable biryani|vegetable biryani pot 480, raita mix 80|5
Vegetable pulao|vegetable pulao rice 420, raita mix 80, pickle mix 10|0
Chettinad chicken curry|chettinad curry 270, basmati 250|0
Curd rice|curd rice mix 420, pickle mix 15, pappad 8|0
Medu vada (incl. sambar vada)|medu vada 160, sambar 180, coconut chutney 50|0
Sambar rice / sambar with rice|sambar 250, sona rice 270, thoran mix 50, pappad 8|0
South Indian meals (veg thali)|sona rice 240, sambar 100, rasam soup 70, thoran mix 60, curd 60, pappad 8, pickle mix 10|10
Upma|upma pot 300, sambar 80, coconut chutney 50|0
Uttapam|uttapam 220, sambar 150, coconut chutney 50|0
Poha|poha pan 300, curd 80|0
Vada pav|pav 120, batata vada 140, mint chutney 20, dry garlic chutney 10|18
Chicken manchurian|manchurian gravy 130, cornflour fried chicken 130, veg fried rice 240|8
Chilli chicken|chilli sauce base 120, cornflour fried chicken 140, veg fried rice 240|8
Gobi / veg manchurian|manchurian gravy 130, fried cauliflower 150, veg fried rice 240|8
Schezwan fried rice|schezwan rice 450|0
Fresh fruit plate|cut fruit 280|0
Chelo kebab koobideh|koobideh 170, saffron rice 230, grilled tomato 60, butter 8|0
Joojeh kebab with rice|joojeh 170, saffron rice 230, grilled tomato 60|0
Lasagne (beef)|lasagne bake 330|0
Penne arrabbiata|boiled pasta 220, arrabbiata sauce 130|8
Vegetable pizza|vegetable pizza 330|0
Sushi rolls / platter|sushi roll 260, soy dip 20, pickled ginger 10, wasabi paste 3|8
Teriyaki chicken / salmon with rice|teriyaki chicken 160, japanese rice 220, roast vegetables 70|5
Bamia with rice (okra stew)|bamia stew 280, vermicelli rice 210|0
Fasolia with rice (white / green beans)|fasolia stew 280, vermicelli rice 210|0
Fatteh (chickpea / chicken)|boiled chickpeas 150, garlic yoghurt 150, fried khubz 45, toasted nuts 12|15
Labneh plate|labneh 100, khubz 80, olives 30, burger salad 70|5
Lamb shish / tikka kebab|lamb tikka 150, khubz 80, sumac onion salad 40, hummus dip 40, grilled tomato 50|5
Molokhia with chicken and rice|molokhia stew 220, boiled chicken 180, vermicelli rice 210, lemon wedge 15|5
Spinach or cheese fatayer|fatayer 170|0
Burrito / burrito bowl|tortilla 90, spiced beans 80, grilled chicken 90, lime rice 110, tomato salsa 50, cheddar 20, sour cream 25|25
Tacos (chicken / beef)|corn tortilla 90, taco beef 130, tomato salsa 50, lettuce mix 25, cheddar 20, sour cream 20, lemon wedge 15|20
Dal bhat set|plain rice 270, nepali lentil dal 200, nepali vegetable curry 120, nepali greens 50, momo sauce 25, pickle mix 10|5
Momo (chicken / veg / buff)|momo dumplings 260, momo sauce 60|0
Aloo gosht|aloo gosht curry 280, roti 135|0
Aloo keema|aloo keema curry 260, roti 135|0
Chapli kebab|chapli patties 170, naan 120, mint chutney 40, onion salad 60|0
Chicken korma|chicken korma curry 270, naan 120|0
Chicken malai boti|malai boti 170, naan 120, mint chutney 40, onion salad 60|0
Daal mash|white dal 250, roti 135, onion salad 40|0
Haleem|haleem pot 350, naan 100, fried onions 15, lemon herbs 15|5
Halwa puri with chana|poori 130, semolina halwa 90, chana masala 200, pickle mix 10|0
Mutton karahi|mutton karahi pan 250, naan 120|0
Nihari|nihari stew 310, naan 120, lemon herbs 15|3
Yakhni pulao (chicken / beef / mutton)|yakhni rice 480, raita mix 80|0
String hoppers / idiyappam with curry|idiyappam 200, sri lankan chicken curry 220, coconut sambol 30|5
Pad thai|pad thai noodles 370, lemon wedge 15|3
Thai green curry|green curry 270, jasmine rice 220|0
Lahmacun / lahm bi ajeen|lahmacun 230, sumac onion salad 40, lemon wedge 20|5
Turkish doner wrap / plate|tortilla 80, doner meat 110, burger salad 50, sumac onion salad 25, doner yoghurt sauce 30|18
Avocado toast|toast 80, avocado mash 90, poached egg 55|12
Eggs Benedict / Royale|english muffin 80, poached egg 100, turkey rashers 40, hollandaise 40|15
French toast|french toast slices 180, syrup 30|0
Granola with yoghurt and fruit|granola 60, curd 150, cut fruit 80|5
Muffin / sweet pastry|muffin 110|0
Oatmeal / porridge (incl. overnight oats)|oat porridge 280, cut fruit 40|0
Waffles|waffle 160, syrup 40|0
Madhbi / madfoon|mandi rice 280, stone grilled chicken 240, sahawiq 40|8
Arabic bread (khubz)|khubz 120|0
Egg fried rice|egg fried rice pan 250|0
French fries|fries 150|0
Garden salad (kachumber / Arabic)|onion salad 60, burger salad 100|3
Kerala porotta|kerala porotta 130|0
Naan (plain / butter / garlic)|naan 110|0
Paratha|paratha 110|0
Plain yoghurt / laban|curd 150|0
Raita|raita mix 120|0
Roti / chapati|roti 90|0
Samosa|samosa pieces 120, mint chutney 20|0
Steamed white / basmati rice|basmati 230|0
Tandoori roti|tandoori roti 100|0
Vermicelli rice (Arabic)|vermicelli rice 220|0
Spring rolls|spring roll pieces 120, sweet chilli sauce 25|0
Fattoush|burger salad 170, fried khubz 25, fattoush dressing 25|10
Hummus|hummus dip 150, khubz 40|0
Lentil soup (Arabic)|arabic lentil soup 300, fried khubz 10, lemon wedge 15|5
Patla dal|thin masoor dal 220|0
Afghan / Iranian bread|afghan bread 150|0
Appam / hoppers (plain, egg)|appam 140|0
Coleslaw|coleslaw mix 120|0
Garlic bread|garlic bread loaf 110|0
Garlic rice (sinangag)|garlic rice 220|0
Grilled / steamed vegetables|roast vegetables 170|0
Jeera / ghee rice|cumin rice 230|0
Mashed potato|mashed potato pot 170|0
Matta (Kerala red) rice|matta rice 240|0
Pakora / bhajia|onion pakora 120, mint chutney 20|0
Papad|pappad 16|0
Pickle (achar)|pickle mix 30|0
Loaded fries|fries 160, cheese sauce 50, taco beef 40|5
Lumpiang shanghai|lumpia pieces 130, sweet chilli sauce 25|0
Greek salad|greek salad base 170, feta 40, olives 20|5
Thoran (coconut stir-fried vegetables)|thoran mix 130|0
Rasam|rasam soup 200|0
Hot and sour soup|hot sour soup 280|0
Sweet corn chicken soup|sweet corn soup 280|0
Fried kibbeh|kibbeh pieces 130, garlic yoghurt 30|0
Halloumi, grilled|grilled halloumi 100|0
Moutabal / baba ghanoush|moutabal dip 140, khubz 40|0
Stuffed vine leaves / warak enab|vine leaf rolls 140|0
Tabbouleh|tabbouleh mix 140|0
Tom yum soup|tom yum pot 300|0
Cheesecake|cheesecake slice 110|0
Chocolate cake / brownie|brownie 90|0
Fruit salad|cut fruit 170|0
Gulab jamun|gulab jamun balls 100|0
Ice cream|ice cream tub 90|0
Kheer / payasam|kheer pot 150|0
Kunafa|kunafa tray 130, sugar syrup 20|0
Baklava|baklava pieces 80|0
Halo-halo|halo-halo toppings 110, shaved ice 120, milk 70, leche flan mould 25, ice cream tub 40|20
Jalebi|jalebi spirals 100|0
Kulfi|kulfi stick 80|0
Leche flan|leche flan mould 110|0
Luqaimat|luqaimat balls 110, date syrup 25|0
Rasmalai / rasgulla|rasmalai discs 120|0
Tiramisu (alcohol-free)|tiramisu tub 110|0
Umm ali|umm ali bake 170|0
`;
})(globalThis);
