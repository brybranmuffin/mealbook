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

## Face ID lock and sync

Both are optional. Set them up from the lock button at the top right.

### Turn on the Face ID lock

1. Tap the lock button, then **Turn on Face ID lock**.
2. Approve with Face ID. On iPhone you confirm a second time: the first scan creates the passkey, the second lets Mealbook use it for encryption.
3. Save the **recovery code** it shows, for example in your password manager. Tick the box and tap **Turn on the lock**.

From then on, everything Mealbook saves on the device is encrypted. Opening the app shows a lock screen. It locks again after 5 minutes in the background; you can change that in Settings.

Needs: iPhone or iPad on iOS 18 or later (Safari or the home-screen app), a Mac with Touch ID, or Android with current Chrome. The passkey is saved in your iCloud Keychain (the Passwords app) or Google Password Manager.

### Set up sync with GitHub

1. Create a **private** repository on GitHub, for example `mealbook-data`. Tick "Add a README file" so it is not empty.
2. Create a token: GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token.
   - Name: `Mealbook`. Expiration: your choice. When it runs out, Mealbook says so and you paste a new one.
   - Repository access: **Only select repositories** → `mealbook-data`.
   - Permissions: Repository permissions → **Contents → Read and write**. Nothing else.
   - Generate, then copy the token.
3. In Mealbook: lock button → **Sync with GitHub** → enter `your-name/mealbook-data` and the token → **Connect**.

Mealbook uploads a few seconds after each change and when you leave the app. It checks for changes when you come back. Each upload is a commit, so GitHub keeps every past version.

### Add another device

1. Open the site on the other device and tap the lock button.
2. Under **Sync with GitHub**, enter the same repo and a token. The same token works, or make one per device.
3. Unlock with **Face ID** if your passkey syncs to that device through iCloud Keychain, or with your **recovery code**.
4. If you used the code, tap **Add Face ID** so you won't need it next time.

If you change things on two devices before either one syncs, Mealbook asks which version to keep.

### Add things through the inbox folder

Mealbook can pick up recipes, pantry items, planned meals and shopping items from an `inbox` folder in your sync repo. This lets someone or something add to Mealbook without your key, for example an assistant you've given access to the repo.

- When Mealbook is unlocked and syncing, it checks `inbox/` after each sync, at most once a minute, and straight after you unlock or tap **Sync now**.
- It adds each `.json` file once. After the result has synced (encrypted), it deletes the file from the repo. The delete commit is named "Mealbook added <file name>".
- Recipes whose name you already have are skipped, unless the entry has `"replace": true`.
- Pantry items are added to what you have, like buying them.
- A file it can't read is left in place, and Settings shows its name.
- **Inbox files are not encrypted.** They're readable by anyone with access to the repo until Mealbook removes them. Keep the repo private.

The file format:

```json
{
  "mealbook": "inbox",
  "recipes": [
    {
      "name": "Shakshuka",
      "servings": 2,
      "time": 25,
      "tags": ["breakfast", "vegetarian"],
      "ingredients": ["1 tbsp olive oil", "1 onion, diced", "400 g canned tomatoes", "4 eggs"],
      "steps": ["Soften the onion in the oil.", "Add the tomatoes, simmer 10 min.", "Crack in the eggs, cover, cook 6 min."],
      "notes": "",
      "source": "https://example.com/shakshuka"
    }
  ],
  "pantry": ["2 kg potatoes", { "line": "12 eggs", "cat": "Dairy & eggs", "staple": false, "low": 4 }],
  "plan": [
    { "date": "2026-12-15", "meal": "Dinner", "recipe": "Shakshuka", "servings": 3 },
    { "date": "2026-12-16", "meal": "Lunch", "label": "Leftovers" }
  ],
  "shopping": ["paper towels", { "text": "birthday candles", "date": "2026-12-15" }]
}
```

Every section is optional. `meal` is Breakfast, Lunch or Dinner. `label` can be "Leftovers" or "Eat out". A planned meal must name a recipe you have or one in the same file. Shopping items go on the list for the week of `date`, or this week.

### What is stored where

- **On the device:** your data, encrypted. Your GitHub token, encrypted. The encrypted copies of the data key: one per passkey, plus one for the recovery code.
- **On GitHub:** one file, `mealbook.vault.json`, holding the same encrypted data. Your token is not in it. Inbox files, if any, sit in `inbox/` unencrypted until Mealbook picks them up.
- **Nowhere:** the recovery code itself. Your Face ID data never leaves Apple's Secure Enclave.

How the encryption works: a random 256-bit key encrypts the data (AES-GCM). That key is stored twice, each copy encrypted. One copy is unlocked by a secret only your passkey can produce after Face ID (the WebAuthn PRF extension). The other is unlocked by the recovery code (PBKDF2-SHA-256, 600,000 rounds).

**If you lose both your passkeys and the recovery code, the data cannot be recovered.** You can make a new recovery code any time in Settings; the old one then stops working. "Export backup" saves an unencrypted copy, so keep exports somewhere private.

## Host it on GitHub Pages

1. Create a new repository on GitHub, for example `mealbook`. Private repos need a paid plan for Pages; a public repo is fine because your data never goes into it.
2. Upload `index.html`, `manifest.webmanifest`, `sw.js` and the `icons` folder (and this README) to the repository root.
3. Open **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
4. After a minute the app is live at `https://<your-username>.github.io/mealbook/`.

Run it locally by opening `index.html` in a browser, or with `python3 -m http.server` in this folder.

## Where your data lives

Everything is saved in your browser's local storage on the device you use. GitHub Pages only serves the app file. Unless you turn on sync, GitHub never sees your recipes or plans. With sync on, it stores only the encrypted copy described above.

- Use **Export backup** (bottom of the page) now and then. It downloads a `.json` file.
- To move to another device or browser, export on one and **Import backup** on the other.
- Clearing your browser's site data erases the app's data. Keep a backup.

The first visit loads sample data so you can try every screen. The banner at the top lets you start empty or keep just the recipes.

## Fonts

Inter, Source Serif 4 and JetBrains Mono are embedded in `index.html`. Their licenses (SIL Open Font License) are in `licenses/`.
