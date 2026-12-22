# Neptune Air Conditioning — Sample Homepage

A clean, mobile-first sample homepage concept for **Neptune Air Conditioning, Inc. (New York City)**, built as a cold-email pitch sample for GB.

> **Sample only.** This is not Neptune's live website and nobody has been contacted. The quote form is a non-functional demo. Business details used are from publicly listed information in `../foreign-website-clients-batch1.md`: email `info@neptuneac.com`, phone `646.863.2132`, five-borough coverage, maintenance contracts/storage. No reviews, licences, prices, ratings or guarantees were invented — confirm all services/coverage with the business before any real launch.

## Files

- `index.html` — single-page site: hero, services, why choose us, service area, quote form, click-to-call
- `styles.css` — responsive styling (mobile sticky call button included)
- `script.js` — demo form validation/message (sends nothing)

No build step, no dependencies. Open `index.html` in a browser to preview.

## Deploy options

### Vercel
1. Push this folder to GitHub (below).
2. On vercel.com: **Add New → Project → Import** the repo.
3. Framework preset: **Other**. Root directory: this folder if the repo contains more than the sample. No build command, output directory `.` / default.
4. Deploy, then use the `*.vercel.app` link in the pitch (screenshot it too — links can land in spam).

### Netlify
1. Push to GitHub, then on netlify.com: **Add new site → Import an existing project**.
2. Build command: leave blank. Publish directory: `.` (or this folder's path).
3. Deploy. Or simply drag-and-drop this folder onto Netlify Drop for a quick preview link.

### GitHub Pages
1. Push to GitHub.
2. Repo **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Branch: `main`, folder: `/ (root)` if these files are at repo root, then Save.
4. Site appears at `https://iyiolagb11-gif.github.io/<repo-name>/` after a minute or two.

## Push to GitHub (username: iyiolagb11-gif)

Do this only after GB approves secure GitHub access. Never paste a password or token into chat.

Suggested repo name: `neptune-ac-sample`

From inside this folder:

```bash
git init
git add .
git commit -m "Neptune AC sample homepage"
git branch -M main
git remote add origin https://github.com/iyiolagb11-gif/neptune-ac-sample.git
git push -u origin main
```

Create the empty repo first at github.com/new (same name, no README/.gitignore, to avoid push conflicts), or use GitHub CLI if signed in:

```bash
gh repo create iyiolagb11-gif/neptune-ac-sample --public --source=. --remote=origin --push
```

After that, every `git push` from here (or from GB's PC after `git pull`) updates GitHub, and Vercel/Netlify/GitHub Pages can auto-redeploy from `main`.

## Before pitching

- Screenshot hero on mobile + desktop; compare against their current ©2014-2016 template site.
- Confirm `info@neptuneac.com` is monitored.
- US cold email: include honest subject, who you are, and an opt-out line (CAN-SPAM). GB approves exact email text before sending.
- If they bite: wire the form to email/Formspree/booking, add real photos, hours, service details and any licences/reviews they provide.
