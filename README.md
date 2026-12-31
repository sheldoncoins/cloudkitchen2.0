# Any-recipe robot kitchen simulator

There are two models here:

- **Programmable kitchen** (`kitchen.html`, `factory.js`): the current direction. 500+ recipe programs on shared stations with real positions, live online orders, carts, packing by people, and riders. The kitchen sizes itself for the load. `view3d.js` draws the simulated day in 3D with three.js, with a flat map as fallback.
- **Cell kitchen** (`index.html`, `engine.js`): the first model. 12 recipes, each cooked inside one self-contained cell. Described below.

## Programmable kitchen
- **Recipe program:** see `recipes/yellow-dal.json`. It gives exact ingredients in grams, temperature, movement, the sensed sign that ends each step, the shortest and longest time, and how long the result may wait. `Factory.load` refuses anything a machine would have to guess.
- **Skills:** every recipe is built from the 37 skills in `OPS`. A new recipe is a new program, not a new machine.
- **Promise time:** a dish is promised no sooner than it can honestly be cooked as written. Recipes with overnight steps must be ordered the day before.
- **Test menu:** `Factory.menu(n)` makes up n recipes from 22 dish patterns. They test load and variety. They are not food.
- **Checks:** `node factory.test.js` verifies that nothing is double-booked, no step is skipped or out of order, and no dish is lost track of.
- **Money:** in AED, for Al Quoz, Dubai. Sources are in `COSTS.md`. Assumptions, expert corrections and results are in `ASSUMPTIONS.md`.
- **Left out:** see `ASSUMPTIONS.md`.

# Cell kitchen

A kitchen that cooks **any recipe, exactly as written**: no fixed menu, no substitutions, no skipped or merged steps. The emotional core of the product is delivering your mother's food when she isn't there.

This repo simulates that kitchen under realistic limits, to find a design that is fast and cheap without changing the recipes.

## Design rules
- A machine may replace a hand only when the result can't be told apart.
- Heat and resting times are fixed. Savings come only from around the recipe: running dishes in parallel, fetching, washing.
- Any step can be done by a robot or a person, so automation can grow over time.

## Status
- [x] `engine.js`: one-day simulation, no dependencies, runs in Node or a browser
- [x] `test.js`: scenario runs, plus a check that no arm, hob, oven, tool or person is double-booked
- [x] `index.html`: kitchen floor, playback of a day, controls, side-by-side comparison
- [x] Form for adding your own recipe, including steps that run in parallel (`Kitchen.parse` reads the same format as text)

Open `index.html` in a browser to use it, or run `node test.js` for the scenarios and checks. The page keeps your settings and recipes in that browser only.

## What it models
12 test recipes from 8 countries; cells with two arms, four hobs and an oven; shared tools such as woks and tandoors; arm speed; mistakes per movement; spoiled dishes that restart; breakdowns; cleaning; lunch and dinner peaks. Customers order the day before for a chosen time. "On time" means ready from 30 minutes before to 10 minutes after that time.

## First results
150 four-portion dishes a day, robots at 60% of human speed, 99.9% success per movement, 8 people doing the hard steps:

| Kitchen | On time | Cost per dish |
|---|---|---|
| 40 cells, up to 2 dishes each | 88.6% | $54 |
| 60 cells, 1 dish each | 91.7% | $71 |

With 6 people the 40-cell kitchen drops to 82.6%. With no people and 99% success per movement, only 47% of dishes are on time.

## Treat with care
Every input is an assumption, not a measurement: step times, speeds, error rates and all costs ($120,000 per cell, $8/hour wages, $10 ingredients per dish). Costs exclude delivery. Overnight soaking and marinating are assumed done, including for dishes that restart. The model leaves out ingredient variation, sourcing failures and robots getting in each other's way.

## 255 dishes at scale
`scale/index.html` is the current design: one kitchen for the 255 most eaten dishes in Dubai, with a 3D floor, every station drawn, and costs in AED. See [SCALE.md](SCALE.md) for results, assumptions and the review log.

## Next questions
1. Should arms be shared between cells instead of fixed at two per cell?
2. Which steps should robots take over first?
3. What do real step timings look like? Time a cook making three of these recipes.
