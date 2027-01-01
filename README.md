# Programmable cloud kitchen, Dubai

**Version 1.0**

A simulation of one robot-assisted kitchen in Al Quoz that cooks the 255 most widely eaten dishes in Dubai, 20,000 meals a day, at the lowest price we can find. It follows every order from ingredients to the door, draws the working kitchen in 3D, and prices each meal in AED.

It is a design study. No such kitchen has been built, and the robot assumptions are deliberately optimistic for the next one to two years.

## Open it

Open `scale/index.html` in a browser. There is nothing to install. The 3D view and fonts load from the internet; without the 3D library you get a flat map.

Things to try:

- Watch one portion, or a 45-minute order, from cooking to delivery
- See the night cleaning
- Break a machine or cut the power and see how many meals are late
- Turn, open and pull apart each of the 30 stations and carriers
- Change meals a day, robots or cooks, wages, rent and how many orders are booked ahead

## Results in version 1.0

Base case: 20,000 meals a day, 70% to shared pickup points, 12% ordered for now.

| | |
|---|---|
| Cost to make and deliver a meal | AED 19.6 |
| Price at a shared pickup point | AED 22 |
| Price at home, booked ahead | AED 28 |
| Price at home in about 45 minutes | AED 35 |
| Meals on time | 98% |
| 45-minute orders that arrive within 45 minutes | 78%, typical time 39 minutes |
| Cost to build | AED 157 million |
| Robot arms | 144 |
| People employed in the kitchen | 188, besides drivers, riders and office staff |

Other cases, including cooks in place of robots, are in [SCALE.md](SCALE.md).

## How it works

1. Each dish is split into parts, such as a sauce, rice, bread or grill.
2. Orders that share a part share a small batch, within safe holding times.
3. Arms, machines and people are booked step by step, so nothing does two jobs at once.
4. Portions are put together, packed and sent by van or bike.
5. The model finds a small set of machines that still serves the busiest hours on time.

Raw meat and fish, cooked food and vegetarian food have separate lines.

## Run the checks

You need Node.js. There are no packages to install.

```bash
node scale/scale.test.js
```

The results on the page are worked out in advance. To redo them, run `precompute.js` inside `scale/` for each case and then `node precompute.js merge`. All cases together take about 20 minutes on four cores. [SCALE.md](SCALE.md) lists the files.

## What is in the repo

| Path | What it is |
|---|---|
| `scale/` | The version 1.0 kitchen: model, page, 3D stations, results and checks |
| `menu/` | The dish list for Dubai |
| [SCALE.md](SCALE.md) | Results, assumptions, files, review log and limits |
| [COSTS.md](COSTS.md), [ASSUMPTIONS.md](ASSUMPTIONS.md) | Cost sources and assumptions from the earlier 500-recipe kitchen |
| [EARLIER.md](EARLIER.md) | The two earlier models, `index.html` and `kitchen.html`, which still run |

## Treat with care

- Robot speed, the 42 crew members on site, cleaning times, repair costs and the order forecast are judgement, not measurement.
- Recipes are working drafts. They need a cook's trial and food safety approval before anyone eats them.
- Prices assume people order directly. A delivery app's commission is not included.
- Expert reviews were done by AI reviewers playing those roles, not by licensed professionals. The latest changes (45-minute lane, cleaning and breakdowns) have had tests but no fresh review.

## Versions

- **1.0**, January 2027: 255 dishes, 30 station designs, 45-minute lane, night cleaning, servicing and breakdowns.
