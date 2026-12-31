# Assumptions, and who questioned them

Eight reviews checked the model: robotics, kitchen operations, food science, supply chain, delivery, Dubai rules and costs, a sceptical investor, and an independent audit of the code. All eight were AI reviewers, not human experts. "Judgement" below means no published source was found. Get human specialists and real quotes before spending money.

## What the page shows by default
500 recipes, 500 dishes a day of four portions, breakfast, lunch and dinner rushes, and a very optimistic view of robots in one to two years.

| | Very optimistic robots | More cautious | Robots now | No robots |
|---|---|---|---|---|
| Cost a dish, AED | 214 | 247 | 299 | 219 |
| Menu price needed, AED | 279 | 327 | 415 | 299 |
| Orders on time and exact | 96% | 94% | 89% | 92% |
| To build, AED million | 61 | 70 | 90 | 46 |

Six simulated days each. The page runs three, so it can differ by a few points.

Most dishes a day from that one kitchen (sized for 500, very optimistic robots), with at least 90% of orders on time:

| When people order | Dishes a day |
|---|---|
| Breakfast, lunch and dinner | 720 (650 at 95% on time) |
| Lunch and dinner | 500 |
| Evenly all day | 1,420 |
| Ramadan, at sunset | 210 |

## Robot scenarios (`ROBOTS` in factory.js)

| | Now | More cautious | Very optimistic |
|---|---|---|---|
| Speed against a human | 40% | 80% | 110% |
| Success per movement | 99.5% | 99.9% | 99.99% |
| Arm installed, AED | 450,000 | 180,000 | 110,000 |
| Usable arms (faults, blocked rails) | 75% | 85% | 90% |
| Teaching skills and recipes, AED | 10 million | 10 million | 6 million |
| People do | medium and hard steps | hard steps | tasting and supervision |

All judgement. The robotics review called the very optimistic column a stack of about ten bets, with 99.99% the biggest stretch. No company was found cooking 500 varied recipes by robot. For comparison, a [robot kitchen in Abu Dhabi](https://www.thenationalnews.com/news/uae/2026/10/13/new-robot-that-can-prepare-your-meal-in-under-four-minutes-arrives-in-abu-dhabi/) makes 10 dishes and people load and serve it.

## Changed after the reviews

| Review | Change |
|---|---|
| Audit | Capacity now uses at least four days and 2,500 dishes a test; carts drive back empty; congestion is capped; the two-rush peak is higher; a deadlock between equal steps is fixed; cost no longer moves with the random day |
| Operations | Longer picking, packing, pot washing and bench cleaning; a person tastes every dish and catches 70% of hidden errors; staggered shifts at 65% busy; overnight prep 35 minutes a dish |
| Robotics | Three robot views, tool changes, teaching costs, spare arms, self-stirring hobs with a price |
| Food science | Recipe checker refuses impossible temperatures, muddled times, endless holds, meat without a safe core temperature and missing allergens; the example dal no longer burns its garlic; share of dishes that arrive at their best |
| Supply | Ingredients AED 40 a dish; waste depends on recipes, volume and pack size (about 8% here, 14% with trade cartons); buyers and stock keepers |
| Delivery | Seven areas with their own ride times, rush-hour traffic, promises based on the usual ride, pairs of orders in one trip |
| Dubai | Rent 105 and fit-out 800 a sq ft, 70% extra space, separate pot wash, power upgrade and opening costs, rider AED 5,500, paid hours 174 a month |

## Still not modelled
- Whether anyone orders at this price, or how often. The investor review ranks this first: the same kitchen selling a third as much costs about AED 490 a dish.
- Whether the food tastes like home. Suggested test: blind tasting by the family, the original cook's version against one cooked only from the program.
- Stock-outs (the supply study puts them near 1.5% of dishes), a limited number of pots, separate raw and ready-to-eat benches, staff breaks, arms blocking each other.
- Food temperature. The model follows time only.
- Summer riders: from 15 June to 15 September, 12:30 to 15:00, riders may refuse work and are capped at [three orders](https://www.khaleejtimes.com/uae/delivery-drivers-cannot-be-forced-work-midday-break).

## Check before signing a lease
Approved electrical load (a DEWA substation space is needed above 400 kW connected), consent for charcoal, and Dubai Municipality's view of the layout.

## Cheapest tests first (investor review, its estimates)
1. Two weeks of paid pre-orders at the target price, about AED 10,000.
2. Blind family tasting, ten families, about AED 15,000.
3. A rented kitchen with two or three cooks and 20 real recipes for eight weeks, every step timed, about AED 120,000.
4. One robot station on the most repeated step, only if the first three pass.
