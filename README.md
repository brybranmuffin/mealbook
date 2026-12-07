# Mealbook

A one-person meal planner that runs entirely in your browser. It has no server, no account and no build step. The app is `index.html`; `manifest.webmanifest`, `sw.js` and `icons/` let you install it on a phone and open it offline.

## What it does

- **Plan**: a Monday-to-Sunday grid with breakfast, lunch and dinner. Add recipes, "Leftovers" or "Eat out" to any slot and set servings per meal. "Fill empty dinners" picks recipes you have not cooked lately and that your pantry already covers best. "Copy last week" repeats a week.
- **Shopping**: adds up every ingredient for the meals you have not cooked yet, scaled to servings. It subtracts what is in the pantry and groups items by aisle. Staples like salt and oil are left off. Pantry items below their "Low at" level are added. Tick items as you shop, then "Add ticked items to pantry".
- **Pantry**: what you have on hand. Ticking a meal as cooked on the plan takes its ingredients out of the pantry, and unticking puts them back.
- **Recipes**: paste ingredients one per line (`400 g spaghetti`, `1 onion, diced`, `1 1/2 cups flour`). Each recipe shows which ingredients you already have.
- **History**: past weeks, your most-cooked recipes, recipes you have not made in a while, and "Reuse this week".

## On your phone

On a phone the tabs sit in a bar at the bottom. The plan shows one day at a time: tap a day in the strip, or swipe left and right (swiping past Sunday moves to next week).

**Add it to your home screen** so it opens like an app, full screen and without the browser bar:

- iPhone (Safari): tap Share, then **Add to Home Screen**.
- Android (Chrome): tap the ⋮ menu, then **Add to Home screen** or **Install app**.

**It works with no signal.** After the first visit the app is saved on the phone. With signal it loads the latest version. With no signal, or after 3 seconds of waiting, it opens the saved copy.

On iPhone, the home-screen app keeps its own saved data, separate from Safari on the same phone. Use Export backup and Import backup to move data between them. On Android the two share the same data.

Units that add up across recipes: g, kg, oz, lb (weight); ml, l, tsp, tbsp, cup, fl oz (volume); and counts such as can, clove, slice, bunch, or no unit (`2 onions`). The app only adds amounts of the same kind, so "1 kg rice" and "1 cup rice" stay separate lines.

## Host it on GitHub Pages

1. Create a new repository on GitHub, for example `mealbook`. Private repos need a paid plan for Pages; a public repo is fine because your data never goes into it.
2. Upload `index.html`, `manifest.webmanifest`, `sw.js` and the `icons` folder (and this README) to the repository root.
3. Open **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
4. After a minute the app is live at `https://<your-username>.github.io/mealbook/`.

Run it locally by opening `index.html` in a browser, or with `python3 -m http.server` in this folder.

## Where your data lives

Everything is saved in your browser's local storage on the device you use. GitHub only serves the app file. It never sees your recipes or plans.

- Use **Export backup** (bottom of the page) now and then. It downloads a `.json` file.
- To move to another device or browser, export on one and **Import backup** on the other.
- Clearing your browser's site data erases the app's data. Keep a backup.

The first visit loads sample data so you can try every screen. The banner at the top lets you start empty or keep just the recipes.

## Fonts

Inter, Source Serif 4 and JetBrains Mono are embedded in `index.html`. Their licenses (SIL Open Font License) are in `licenses/`.
