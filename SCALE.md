# 255 dishes at scale: design, assumptions and review log

Open `scale/index.html` to see the kitchen. Everything on the page comes from `scale/kitchen.js`; nothing is drawn that the simulation did not produce, except the people walking the aisles, whose number is from the model but whose paths are not.

## The result

| Kitchen | Cost to make | Price, shared point | Price, home, booked | Price, home in 45 min | On time | To build |
|---|---|---|---|---|---|---|
| **20,000 meals a day, 70% shared, 12% ordered for now, very optimistic robots** | **AED 19.6** | **22.3** | **28.2** | **35.2** | 97.9% | AED 157 million |
| Everything booked ahead, no fast lane | 18.1 | 20.9 | 26.6 | none | 99.3% | 141 million |
| No home order booked ahead | 21.1 | 23.5 | none | 36.3 | 96.4% | 169 million |
| Cautious robots | 22.5 | 27.0 | 33.1 | 40.4 | 94.7% | 198 million |
| Cooks and no robots | 21.5 | 25.1 | 31.0 | 38.2 | 96.7% | 125 million |
| All to shared points | 17.1 | 21.6 | none | none | 98.4% | 155 million |
| All to homes | 25.8 | none | 31.1 | 37.9 | 95.5% | 181 million |
| 40,000 meals a day | 17.1 | 19.2 | 25.1 | 32.1 | 97.6% | 243 million |
| 40,000, all shared, spread evenly (best case) | 12.6 | 15.9 | none | none | 98.2% | 179 million |

Prices include VAT, card fee, adverts, refunds and 8% profit. The main kitchen has 144 robot arms, 42 people at a time, 14 night cleaners, 2 technicians and about 4,200 m².

### The 45-minute lane

An order that is not booked exists only from the moment it is placed. Breads, fried food, grills, wok, steamed and boiled parts are cooked for it then. Curries, rice, roasts and salads come from stock cooked to a forecast, with a margin that is thrown away if unsold. A stocked part runs out 1 time in 100 and is cooked fresh. One bike goes straight to one home, at AED 18 an order. Typical time is 39 minutes, 78% arrive within 45, nine in ten within 49. Al Quoz and Barsha reach 95% within 45 minutes, Marina 61%.

### Cleaning, service and breakdowns

`scale/upkeep.js` holds the care plan of each station and fits every cleaning job into the hours when that machine is really idle, then finds the smallest crew. Raw meat and fish rooms have their own cleaners. Machines used to be charged at 33% of their price a year for wear, interest and repairs together; now 26% is wear and interest, and cleaning, technicians and parts are counted one by one. No machine stands alone. Standby power, spare cooling and a second control computer cost AED 2.1 million. Any machine can be broken at any time on the page. One machine lost from 11:30 to the end of the day leaves 95.6% of meals on time in the worst case (a meat griddle). Half an hour without power at noon leaves 82%.

These are estimates. No supplier has quoted, no recipe has been cooked, and the reviewers were AI agents, not licensed engineers or inspectors.

## How the kitchen works

1. A dish is a list of shared parts in grams (`dishes.js`). A part is an ingredient list for one kilo and a cooking method (`parts.js`). 255 dishes use 323 parts.
2. Soaking, marinating, dough, filling and pleating happen hours ahead in quiet periods (`steps.js`).
3. Parts are cooked in small batches just before they are needed: six 10 kg pots in one kettle machine, not one big kettle. Only parts above 20 kg at once use the 70 litre tilting pan.
4. Cooked tubs wait in hot or cold drawers with a time limit: 60 minutes for curries, 50 for rice, 15 for breads and fried food. Past the limit the food is thrown away and cooked again.
5. An overhead track carries tubs to the portioning cells. Portions are put together in 15-minute waves, sealed, and sorted into rides.
6. Vans serve up to five shared pickup points a trip. Bikes serve up to three homes. A van does not wait for a missing dish; it leaves, and that dish follows by bike.
7. Fried food and pizza for shared points are cooked, chilled in their own bag, and finished in a small oven at the pickup point.

Separate lines: raw meat and fish (weigher, cutter, bench, mixer, washer), vegetarian (kettles, rice, ovens, steamers, griddles, fryers, woks, grills), salad and fruit, and a cell for sushi fish.

## How the size is chosen

The day is first run with nothing ever queueing, to see how many machines would be busy at once. The kitchen is then built for the busiest day of the year (15% above average), with batches failing at random. Whatever makes meals late is added; then each machine type is cut back as far as the on-time target allows, tested on three different days, and spares are added. The published numbers are averages of three other days.

## Files

| File | What it holds |
|---|---|
| `scale/kitchen.js` | The model: stations, methods, orders, planning, simulation, sizing, building layout, money |
| `scale/dishes.js`, `parts.js`, `steps.js`, `info.js` | Recipes, ingredient prices, preparation steps, popularity |
| `scale/units1.js`, `units2.js`, `units3.js` | 3D models of 30 stations, carriers and vehicles, in millimetres, with their working steps |
| `scale/unitview.js`, `floor3d.js`, `gallery.js`, `page.js` | Drawing and page |
| `scale/specs.js` | Services, settings, cleaning and faults for each station, made from `reviews/stations.json` |
| `scale/upkeep.js` | Cleaning, servicing and repair plan, and the night schedule |
| `scale/precompute.js`, `runs/`, `results.js` | Carefully sized scenarios (`node precompute.js base`, then `sold`, then `merge`) |
| `scale/scale.test.js` | Consistency checks (`node scale.test.js`) |
| `scale/reviews/` | What the reviewers handed in |

## Main assumptions

| Assumption | Value | Where it comes from |
|---|---|---|
| Robot arm | AED 180,000 installed, 110% of human speed, 1 failed batch in 500, available 90% of the time | Owner's decision to be very optimistic. Arm hardware today is close to this price; the skill is not there yet |
| Ingredients | About 60 prices published in the UAE, December 2026, less 5% | `research-prices.csv`; the rest is judgement |
| Bike | AED 12 an order | Rider pay of AED 7.5 to 9.5 an order in search results, plus overhead |
| Van with driver | AED 11,500 a month a shift | Judgement |
| Pickup point | AED 40,000 of equipment and AED 600 a month | Judgement |
| Rent and fit-out | AED 105 and AED 650 a square foot | Research summaries for Al Quoz, and judgement |
| People | 42 at a time on top of the robots, AED 5,600 a month all in | Judgement |
| Food safety limits | 75 °C cooked, above 60 °C held, 5 °C chilled | [Dubai Healthcare City food safety policy](https://dhcc.ae/gallery/DHCR%20HSE%20Food%20Safety%20Policy.pdf). The Dubai Municipality code itself could not be opened |

## Review log

Each round asked the same five questions.

### Round 1: cost auditor, food safety officer, equipment engineer, two cooks

- **What had not been checked?** Whether food stays safe while it waits, whether failures were allowed for, whether portions are the size people expect, and how big the machines really are.
- **What was wrong?** The kitchen was sized without failures. Over a third of meals had hot food older than two hours. Van drivers were paid only for driving time. South Asian mains were about 100 g too small. Machines were drawn far too large and cooked batches far too big for one tub.
- **What was added?** 29 station designs with steps, parts, services, faults and drawings; shorter waiting limits; small pots; hot and cold holding; corrected recipes for 146 dishes and 150 parts; 317 preparation steps; a building with rooms.
- **What did it do to the cost?** About AED 13 became about AED 16.5 a meal.

### Round 2: new cost auditor, new food safety and layout engineer

- **What had not been checked?** The code's own labels, and what happens when one batch fails while a van waits.
- **What was wrong?** Hammour, rohu, tilapia and mackerel were not recognised as fish, so four dishes ran on vegetarian machines. Raw and vegetarian food shared benches, mixers and the weigher. Some machines faced a wall. Leche flan was kept hot. Cold drawers, 100 cart trips an hour and pickup point rent were not paid for. The sizing loop bought far too many machines when meals ran late.
- **What was added?** Separate raw, vegetarian and sushi equipment; a raw-side washer; a test that checks every part against an independent list of animal foods; food past its limit is discarded; vans leave on time; an overhead tub track in place of about 110 carts; varying ride times; allergen lists on every dish.
- **What did it do to the cost?** Corrections upward were mostly balanced by the track, better sizing and fewer supervisors: AED 17.1.

### Round 3: new cost auditor, visual reviewer

- **What had not been checked?** How many machines one arm can really reach, who works at the pickup points, and whether a stranger can follow one portion through the kitchen.
- **What was wrong?** 38 cooking arms were serving 133 machines with no limit. Cooks were paid by the minute, not by the shift. The build had no reserve. Tubs were carried out by the track but not back. In the 3D view, the followed dish got lost while it waited, van doors opened through the crates, number labels missed their parts, drawings cut parts off and steam was drawn black.
- **What was added?** One arm for at most three machines, whole shifts for cooks, 10% reserve, return trips, five minutes at every pickup point for the driver to load the oven, 42 people in place of 38, and most of the visual fixes.
- **What did it do to the cost?** AED 17.1 became AED 18.1. The auditor's own range is AED 18.5 to 21, so treat 18.1 as the hopeful end.
- **Seen and not changed:** arms have no travel time between machines; portioning cells change dish about 69 times an hour, which nobody has proven, and twice the time would add about AED 0.6; the reserve is 10%, where the auditor suggested 12%; the 3D floor still needs a mouse or touch to pick one machine, apart from Enter for the one in the centre.

### Round 4: the owner's questions

- **Cleaning and maintenance?** Only minutes between batches had been counted. Night cleaning, technicians, spare parts, backups and standby power were added. They barely moved the cost, because repairs had been inside the yearly machine charge.
- **Instant orders?** The model had no order time for them, and about 80 minutes was a hand estimate. A real fast lane was added. It raises the average cost by AED 1.5 a meal. These changes were tested but not seen by a fresh reviewer.

### Would more expert review help?

Yes, but from people. Three rounds of AI review found fewer cost errors each time. What is left cannot be settled by reading: it needs quotes, a kitchen engineer, a food inspector and cooks.

## What real-world data would help most

See "What to measure next" on the page. In short: how full the kitchen will run, whether buildings will order together, what a robot arm can really do on five kitchen tasks, machine quotes, rent and power for one real unit, ingredient quotes, taste tests of the 40 most sold dishes, and a meeting with Dubai Municipality.

## Known limits

- Recipes are unproven. Popularity of dishes is ranked judgement, not sales data.
- Heat is not simulated; time is used in its place.
- One machine at a time breaks down. Raw ingredients never run out.
- The forecast for 45-minute orders is better than a real one would be.
- Nuts, sesame, gluten, egg and shellfish share machines after cleaning.
- The layout is a concept. It has not been checked for fire exits, drains, structure or hoods by an engineer.
