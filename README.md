# 2027 Planner — setup guide (Google login + per-account data)


A static site (no build step, no server). Google sign-in and storage run on **Firebase** (free Spark plan is plenty).
Every Google account gets its **own private data**, so anyone who signs in can edit their own goals, tasks and affirmations.

## Files
| File | What it does |
|---|---|
| `index.html` | Login screen + the planner shell |
| `style.css` | All styles (planner + black login screen + "Built by" pill) |
| `app.js` | Planner logic: tasks, streaks, charts, vision board, bucket list, learn log |
| `login.js` | Login visuals: particle field, cursor spotlight, rotating lines |
| `auth.js` | Google sign-in + Firestore load/save (per user) |
| `firebase-config.js` | **You paste your Firebase keys here** |
| `firestore.rules` | Security rules: each user can only touch their own data |

## 1. Create the Firebase project
1. Go to https://console.firebase.google.com → **Add project** (disable Analytics if you like).
2. Project overview → **Web app (`</>`)** → register an app (no hosting needed) → copy the `firebaseConfig` object.
3. Paste the values into `firebase-config.js`.

## 2. Turn on Google sign-in (this is the OAuth part)
1. **Build → Authentication → Get started → Sign-in method → Google → Enable.**
2. Choose a project support email → **Save**.
   Firebase creates and manages the Google OAuth client for you, so you do not need to touch Google Cloud Console.
3. **Authentication → Settings → Authorized domains → Add domain**: add your Vercel domain
   (e.g. `my-planner.vercel.app`, plus any custom domain). `localhost` is already allowed.
   If you skip this you get `auth/unauthorized-domain`.

## 3. Create the database and lock it down
1. **Build → Firestore Database → Create database** (production mode, pick a region near you).
2. **Rules** tab → paste the contents of `firestore.rules` → **Publish**.
   Data is stored at `users/{uid}/planner/main`, where `uid` belongs to the signed-in Google account.

## 4. Run it locally
ES modules and the login popup need `http://`, not `file://`:
```bash
cd planner-site
npx serve .        # or: python3 -m http.server 3000
```
Open the printed URL, click **Continue with Google**.

## 5. Deploy on Vercel
1. Put the folder in a GitHub repo (the files at the repo root).
2. Vercel → **Add New → Project** → import the repo → Framework preset **Other**, no build command, output directory `.` → **Deploy**.
   (Or run `npx vercel` in the folder.)
3. Copy the final domain into Firebase **Authorized domains** (step 2.3).
4. Optional: link it from your portfolio at https://meet-shanmukhi.vercel.app.

## How the data flows
- Every tap is saved on the device first (localStorage, keyed by your Google uid), then synced to Firestore ~1.5 s later.
- On login, the newer copy (device vs cloud) wins, so a second device picks up your data.
- **Sign out** returns to the login screen. Someone else signing in on the same browser gets their own separate data.
- **Try without signing in** = guest mode, stored on that device only.
- Vision-board and skin photos are kept **on the device only** (they are large). To sync photos too, add Firebase Storage and store the download URLs.

## Personalising
- Default goals, tasks and affirmations: `def()` near the top of `app.js`. Everyone can also edit these in the app's **Edit** section.
- GitHub profile button: search `github.com/` in `app.js` and change the username.
- Built-by link: search `meet-shanmukhi.vercel.app` in `index.html`.

## Good to know
- The Firebase config values are **public by design**. What protects the data is the Firestore rules and the authorized-domains list.
- As the project owner you can read every user's data in the Firebase console. If you share the app, tell people.
- Troubleshooting: `auth/unauthorized-domain` → add the domain (2.3). `permission-denied` → publish the rules (3.2).
  Popup blocked → the app falls back to a redirect sign-in automatically. Nothing happens on click → open DevTools → Console.
