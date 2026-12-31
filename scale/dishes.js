/* The 255 most widely eaten dishes in Dubai (levels 1 and 2 of ../menu/dubai-menu.csv), written as parts and grams for one portion.
   dish | part grams, part grams ... | extra seconds of handwork when the portion is put together
   A part is cooked once, in a batch, and used by every dish whose own recipe calls for it. Amounts are plausible drafts, not tested recipes. */
(function (root) {
root.DISHES = `
Omelette or egg paratha roll|paratha 90, omelette 110, onion salad 30|15
Egg and cheese sandwich / breakfast sandwich|bun 70, fried egg 60, cheddar 25|12
Machboos (chicken / meat / fish)|machboos rice 260, spiced boiled chicken 170, daqoos 40|5
Beef burger / cheeseburger|bun 70, beef patty 110, cheddar 20, burger salad 45, burger sauce 20|15
Chicken nuggets / tenders|crumbed chicken 160, burger sauce 30|0
Chicken wings|fried wings 220, hot sauce 35|5
Fried / crispy chicken burger|bun 70, crumbed chicken 120, burger salad 45, burger sauce 20|15
Fried chicken pieces (bucket / broast)|fried chicken 260, fries 100, coleslaw mix 50|0
Pancakes|pancake 180, syrup 40|0
Chicken adobo|adobo 220, plain rice 220|0
Filipino fried chicken with rice|fried chicken 200, plain rice 220, brown gravy 50|0
Croissant (plain, cheese, zaatar, chocolate)|croissant 80|0
Chicken Caesar salad|lettuce mix 120, grilled chicken 100, caesar dressing 40, croutons 20|10
Grilled chicken breast with rice / sweet potato and vegetables|grilled chicken 160, plain rice 160, roast vegetables 120|0
Hyderabadi dum biryani (chicken / mutton)|hyderabadi biryani 420, raita mix 60|5
Kerala fish curry (red / chatti)|red fish curry 220, matta rice 220|0
Malabar / Thalassery biryani (chicken, mutton, fish)|malabar biryani 420, raita mix 60|5
Butter chicken|makhani gravy 160, chicken tikka 110, basmati 200|0
Chicken curry (home-style, mutton option)|home chicken curry 240, basmati 200|0
Chicken tikka|chicken tikka 180, onion salad 40, mint chutney 30|0
Chicken tikka masala|tikka masala gravy 160, chicken tikka 110, basmati 200|0
Chole / chana masala (with bhature, naan or rice)|chana masala 220, bhatura 120, onion salad 20|0
Dal chawal / daal bhaat plate|yellow dal 220, basmati 220, pickle mix 10|0
Dal tadka / dal fry|yellow dal 240, roti 90|0
Masala omelette with bread or pav|masala omelette 120, pav 80|0
Mixed vegetable or chickpea curry|mixed vegetable curry 220, roti 90|0
Paneer butter masala|makhani gravy 160, paneer cubes 90, basmati 200|0
Poori with potato bhaji|poori 100, potato bhaji 180|0
Tandoori chicken|tandoori chicken 260, onion salad 40, mint chutney 30|0
Dosa (plain, masala, ghee roast)|dosa 130, potato bhaji 90, sambar 120, coconut chutney 50|10
Idli with sambar and chutney|idli 150, sambar 150, coconut chutney 50|0
Porotta with curry or salna|kerala porotta 160, salna 180|0
Chicken fried rice (veg / egg options)|chicken fried rice 380|0
Hakka / chow mein noodles|hakka noodles 350|0
Alfredo / creamy chicken pasta|boiled pasta 200, alfredo sauce 130, grilled chicken 70|8
Chicken (BBQ / tikka) pizza|chicken pizza 330|0
Margherita / cheese pizza|margherita pizza 300|0
Pepperoni pizza (beef)|pepperoni pizza 320|0
Spaghetti bolognese (beef)|boiled pasta 210, bolognese 170|8
Arabic charcoal / broasted chicken with toum|charcoal chicken 280, khubz 80, toum 30, pickled vegetables 30|0
Beef shawarma|khubz 80, beef shawarma meat 110, tahini sauce 30, pickled vegetables 40|15
Chicken shawarma sandwich / plate|khubz 80, chicken shawarma meat 110, toum 25, pickled vegetables 30, fries 30|15
Falafel / taameya (sandwich or plate)|khubz 80, falafel 100, tahini sauce 35, burger salad 50|15
Kofta / kafta kebab|kofta 160, khubz 80, onion salad 40, hummus dip 50|0
Manakish (zaatar, cheese, labneh)|manakish 180|0
Mixed grill (Arabic)|kofta 80, shish tawook 80, lamb tikka 60, khubz 80, toum 20, grilled tomato 60|5
Shish tawook|shish tawook 160, khubz 80, toum 30, fries 80|0
Rice, dal, one vegetable and chicken or fish curry (packed meal)|plain rice 280, yellow dal 120, potato bhaji 80, home chicken curry 120|0
Roti or paratha with dal or sabzi|roti 135, yellow dal 200|0
Shakshuka|shakshuka 280, khubz 80|0
Stuffed paratha (aloo, gobi, paneer, mooli)|stuffed paratha 220, curd 80, pickle mix 10|0
Chicken karahi|chicken karahi 240, roti 90|0
Karachi / Sindhi biryani (chicken / mutton)|sindhi biryani 420, raita mix 60|5
Seekh kebab (mutton / beef / chicken)|seekh kebab 160, naan 100, mint chutney 30, onion salad 30|0
Plain paratha with fried egg or omelette|paratha 120, fried egg 60|0
Foul medames|foul 240, khubz 80, onion salad 30|0
Breakfast cereal with milk|cereal 50, milk 200|0
Fried or scrambled eggs with toast|fried egg 120, toast 70, butter 10|0
Omelette (cheese, vegetable, Spanish)|omelette 160, toast 50|0
Mandi (chicken / lamb)|mandi rice 270, mandi chicken 190, daqoos 40|5
Kabuli pulao|kabuli rice 280, braised lamb 110|5
Bangladeshi chicken curry (jhol)|chicken jhol 230, plain rice 240|0
Beef / mutton tehari|beef tehari 400|0
Beef bhuna|beef bhuna 200, plain rice 240|0
Bhorta (mashed potato, aubergine, dried fish) with rice|bhorta 140, plain rice 260, yellow dal 100|0
Kacchi biryani|kacchi biryani 420, raita mix 50|5
Paratha with mixed vegetable bhaji|paratha 120, potato bhaji 160|0
Rui (rohu) fish curry with rice|bengali fish curry 220, plain rice 240|0
Fish and chips|battered fish 170, fries 180, tartare sauce 30|0
Full English breakfast (halal, beef or turkey)|fried egg 60, beef sausage 80, turkey rashers 40, baked beans 100, grilled tomato 60, toast 50|10
Grilled cheese sandwich|grilled cheese 160|0
Plain pasta with tomato sauce or butter|boiled pasta 210, tomato sauce 120|5
Beef with broccoli / black pepper beef|beef stir-fry 200, plain rice 200|0
Dim sum, dumplings and bao|steamed dumplings 180, soy dip 25|0
Kung pao chicken|kung pao chicken 200, plain rice 200|0
Sweet and sour chicken|sweet sour chicken 210, plain rice 200|0
Chips Oman paratha (egg, cheese)|paratha 90, fried egg 60, cream cheese 30, chilli chips 15|15
Koshari|koshari base 320, tomato sauce 80, fried onions 20|8
Balaleet|sweet vermicelli 180, omelette 60|0
Chebab|chebab 150, date syrup 30, cream cheese 30|0
Eggs with tomato (beid wa tomat / Iranian omlet)|egg tomato scramble 220, khubz 80|0
Grilled hammour / sheri with rice|grilled fish 170, machboos rice 200, daqoos 30|0
Kabsa|kabsa rice 270, spiced boiled chicken 170, daqoos 40|5
Khameer|khameer 120, cream cheese 30, date syrup 20|0
Ouzi / quzi (lamb on rice)|ouzi rice 270, roast lamb 120, curd 50|5
Regag with egg and cheese|regag 60, omelette 70, cream cheese 30|12
Saloona (chicken / meat / fish)|saloona 260, plain rice 200|0
Club sandwich (halal)|toast 90, grilled chicken 60, turkey rashers 30, fried egg 40, burger salad 50, burger sauce 20|20
Mac and cheese|mac and cheese 320|0
Peri-peri grilled chicken|peri chicken 230, fries 120, peri sauce 25|0
Tuna sandwich|toast 90, tuna mix 90, burger salad 40|15
Beef caldereta|caldereta 220, plain rice 220|0
Beef or chicken sisig|sisig 180, plain rice 200, fried egg 50|0
Bulalo / nilagang baka|beef shank soup 420, plain rice 200|0
Chicken inasal|inasal chicken 220, garlic rice 200|0
Corned beef with egg and rice|corned beef hash 110, fried egg 60, garlic rice 220|0
Fried bangus / tilapia with rice|fried whole fish 180, plain rice 220, soy dip 20|0
Kare-kare (beef)|kare-kare 240, plain rice 220|0
Longsilog|chicken longganisa 100, fried egg 60, garlic rice 220|0
Pancit (canton / bihon / palabok)|pancit 330|0
Pandesal|pandesal 120, butter 10|0
Sinigang (beef / prawn / bangus)|sinigang 400, plain rice 200|0
Tapsilog|beef tapa 100, fried egg 60, garlic rice 220|0
Tocilog (chicken or beef)|chicken tocino 100, fried egg 60, garlic rice 220|0
Acai bowl|acai base 220, granola 40, cut fruit 80|8
Chicken and vegetable soup|chicken vegetable soup 350, pav 40|0
Grilled salmon with vegetables|grilled salmon 140, roast vegetables 180|0
Grilled steak with vegetables|grilled steak 160, roast vegetables 180|0
Turkey / chicken wrap|tortilla 70, grilled chicken 90, burger salad 60, caesar dressing 20|15
Chicken 65|chicken 65 180, onion salad 30|0
Beef ularthiyathu (Kerala beef fry)|kerala beef fry 160, kerala porotta 120|0
Fish fry (kingfish, sardine, mackerel)|masala fried fish 160, matta rice 200, sambar 80|0
Kerala beef curry|kerala beef curry 210, matta rice 220|0
Kerala fish mango curry|mango fish curry 220, matta rice 220|0
Kerala meals / sadya (rice with veg curries)|matta rice 260, sambar 100, thoran mix 60, avial mix 70, rasam soup 60, pappad 8, pickle mix 10|10
Kerala roast coconut chicken (varutharachathu)|coconut chicken curry 220, matta rice 220|0
Pothi choru / chatti choru (packed rice meal)|matta rice 260, masala fried fish 70, thoran mix 50, mango fish curry 60, masala omelette 40, coconut chutney 30|15
Puttu with kadala curry|puttu 180, kadala curry 160|0
Aloo gobi|aloo gobi dry 200, roti 90|0
Aloo matar|aloo matar curry 220, roti 90|0
Bhindi masala|bhindi dry 180, roti 90|0
Dal makhani|black dal 220, basmati 200|0
Egg bhurji with pav|egg bhurji mix 150, pav 80|0
Egg curry|egg curry gravy 160, boiled egg 100, basmati 180|0
Jeera aloo (dry potato)|cumin potatoes 200, roti 90|0
Kadai chicken|kadai gravy 130, chicken tikka 110, roti 90|0
Kadai paneer|kadai gravy 130, paneer cubes 90, roti 90|0
Keema matar|keema peas 200, roti 90|0
Khichdi|khichdi pot 350, curd 60|0
Matar paneer|peas gravy 170, paneer cubes 70, roti 90|0
Mutton rogan josh|rogan josh 220, basmati 200|0
North Indian thali (veg or non-veg)|basmati 140, roti 90, yellow dal 100, mixed vegetable curry 90, paneer cubes 30, peas gravy 60, raita mix 40, gulab jamun balls 40|12
Palak paneer|spinach gravy 170, paneer cubes 70, roti 90|0
Paneer / chicken kathi roll|paratha 100, chicken tikka 80, onion salad 40, mint chutney 20|15
Paneer tikka|paneer tikka skewers 180, mint chutney 30, onion salad 30|0
Pav bhaji|bhaji mash 220, pav 100, onion salad 20|0
Rajma chawal|rajma curry 220, basmati 220|0
Vegetable biryani|vegetable biryani pot 400, raita mix 60|5
Vegetable pulao|vegetable pulao rice 350, raita mix 60|0
Chettinad chicken curry|chettinad curry 220, basmati 200|0
Curd rice|curd rice mix 350, pickle mix 10|0
Medu vada (incl. sambar vada)|medu vada 130, sambar 140, coconut chutney 40|0
Sambar rice / sambar with rice|sambar 200, sona rice 230, pappad 8|0
South Indian meals (veg thali)|sona rice 240, sambar 100, rasam soup 70, thoran mix 60, curd 60, pappad 8, pickle mix 10|10
Upma|upma pot 260, coconut chutney 40|0
Uttapam|uttapam 200, sambar 120, coconut chutney 40|0
Poha|poha pan 240|0
Vada pav|pav 60, batata vada 80, mint chutney 20|12
Chicken manchurian|manchurian gravy 100, crumbed chicken 110, veg fried rice 180|5
Chilli chicken|chilli sauce base 80, crumbed chicken 120, veg fried rice 180|5
Gobi / veg manchurian|manchurian gravy 100, fried cauliflower 120, veg fried rice 180|5
Schezwan fried rice|schezwan rice 380|0
Fresh fruit plate|cut fruit 280|0
Chelo kebab koobideh|koobideh 170, saffron rice 230, grilled tomato 60, butter 8|0
Joojeh kebab with rice|joojeh 170, saffron rice 230, grilled tomato 60|0
Lasagne (beef)|lasagne bake 330|0
Penne arrabbiata|boiled pasta 220, arrabbiata sauce 130|8
Vegetable pizza|vegetable pizza 330|0
Sushi rolls / platter|sushi roll 230, soy dip 25|0
Teriyaki chicken / salmon with rice|teriyaki chicken 170, plain rice 220|0
Bamia with rice (okra stew)|bamia stew 230, vermicelli rice 200|0
Fasolia with rice (white / green beans)|fasolia stew 230, vermicelli rice 200|0
Fatteh (chickpea / chicken)|boiled chickpeas 120, garlic yoghurt 130, fried khubz 40|10
Labneh plate|labneh 100, khubz 80, olives 30|0
Lamb shish / tikka kebab|lamb tikka 160, khubz 80, onion salad 40|0
Molokhia with chicken and rice|molokhia stew 200, boiled chicken 110, vermicelli rice 200|0
Spinach or cheese fatayer|fatayer 170|0
Burrito / burrito bowl|tortilla 90, spiced beans 80, grilled chicken 90, lime rice 110, tomato salsa 50|20
Tacos (chicken / beef)|corn tortilla 75, taco beef 120, tomato salsa 50, lettuce mix 25|20
Dal bhat set|plain rice 260, yellow dal 180, nepali vegetable curry 100, pickle mix 15|5
Momo (chicken / veg / buff)|momo dumplings 200, momo sauce 40|0
Aloo gosht|aloo gosht curry 240, roti 90|0
Aloo keema|aloo keema curry 210, roti 90|0
Chapli kebab|chapli patties 160, naan 100, mint chutney 30|0
Chicken korma|chicken korma curry 220, naan 100|0
Chicken malai boti|malai boti 170, naan 100, mint chutney 20|0
Daal mash|white dal 200, roti 90|0
Haleem|haleem pot 300, fried onions 10|3
Halwa puri with chana|poori 100, semolina halwa 80, chana masala 130|0
Mutton karahi|mutton karahi pan 230, roti 90|0
Nihari|nihari stew 260, naan 100|3
Yakhni pulao (chicken / beef / mutton)|yakhni rice 380, raita mix 50|0
String hoppers / idiyappam with curry|idiyappam 180, coconut chicken curry 160|0
Pad thai|pad thai noodles 340|0
Thai green curry|green curry 230, jasmine rice 200|0
Lahmacun / lahm bi ajeen|lahmacun 200, lemon herbs 15|0
Turkish doner wrap / plate|tortilla 80, beef shawarma meat 110, burger salad 50, garlic yoghurt 25|15
Avocado toast|toast 80, avocado mash 90|10
Eggs Benedict / Royale|bun 70, poached egg 100, turkey rashers 40, hollandaise 40|12
French toast|french toast slices 180, syrup 30|0
Granola with yoghurt and fruit|granola 60, curd 150, cut fruit 80|5
Muffin / sweet pastry|muffin 110|0
Oatmeal / porridge (incl. overnight oats)|oat porridge 280, cut fruit 40|0
Waffles|waffle 160, syrup 40|0
Madhbi / madfoon|mandi rice 260, stone grilled chicken 200, daqoos 40|5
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
Fattoush|burger salad 150, fried khubz 25, lemon herbs 20|8
Hummus|hummus dip 150, khubz 40|0
Lentil soup (Arabic)|arabic lentil soup 300|0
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
Greek salad|burger salad 150, feta 35, olives 20|5
Thoran (coconut stir-fried vegetables)|thoran mix 130|0
Rasam|rasam soup 200|0
Hot and sour soup|hot sour soup 280|0
Sweet corn chicken soup|sweet corn soup 280|0
Fried kibbeh|kibbeh pieces 130|0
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
Halo-halo|halo-halo mix 220, ice cream tub 40|8
Jalebi|jalebi spirals 100|0
Kulfi|kulfi stick 80|0
Leche flan|leche flan mould 110|0
Luqaimat|luqaimat balls 110, date syrup 25|0
Rasmalai / rasgulla|rasmalai discs 120|0
Tiramisu (alcohol-free)|tiramisu tub 110|0
Umm ali|umm ali bake 170|0
`;
})(globalThis);
