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

## Design notes (redesign, 2026-12-22)

Quality line: a working trades site a New Yorker can scan in ten seconds and act on with one thumb, that reads like a real firm wrote it.

Audit of the first version, and what was removed/fixed:

- Inter (banned grotesque) — replaced. Headings: Palatino Linotype / Book Antiqua / Georgia, an old-style serif like painted trade signage and letterheads. Body: Gill Sans / Calibri, a humanist sans with slightly irregular letterforms. System stacks only, so no webfont download and nothing to self-host yet; if GB wants licensed/self-hosted faces later, swap the two stacks in `styles.css`.
- Emoji icons (snowflake, phone, tools) — removed entirely. No icon cards.
- Eyebrow labels above every heading — removed. Headings stand alone.
- Pill buttons and pill badges with middots — removed. Buttons are near-rectangular (6px radius); one primary action style, used sparingly.
- Gradients and glow shadow (hero wash, brand tile, quote section, floating call button) — removed. Flat colour only.
- Template layout: hero card with decorative 1-2-3 steps, six uniform cards, five borough tiles, checklist cards — replaced with an asymmetric hero beside a flat contact panel, services as a staggered definition list, boroughs stated in one sentence.
- Warm amber sample banner — replaced with a cool dark panel strip; banner stays honest but quiet.
- Hype copy ("without the runaround", "everything your cooling system needs", "in under a minute") — replaced with concrete statements. One in-text highlight only: "five boroughs" in the headline, tied to the coverage claim.

Colour tokens (cool palette, ratios calculated):
- `--paper #f4f7f8`, `--ink #14242e` (14.76:1 on paper), `--muted #465c66` (6.54:1)
- `--primary #0b5e6b` — the one action colour; white text on it 7.43:1, it on paper 6.90:1
- `--panel #102e3a` with white 14.25:1 and `--panel-soft #c7dde3` 10.10:1
- `--highlight #dce9ec` with ink 12.80:1

Finish details: body 17px, measure capped near 62ch, three radii (2/6/10px), 44px+ tap targets, visible focus outlines, labels above fields, favicon and theme-color set, selection colour set, `prefers-reduced-motion` respected, single column at mobile widths with no horizontal scroll at 390px, sticky call button kept flat.

Facts unchanged and verified only: Neptune Air Conditioning, Inc., NYC, `info@neptuneac.com`, `646.863.2132`, five boroughs, maintenance contracts/storage. Still no invented reviews, prices, licences or guarantees. Form remains a non-sending demo.

## Page structure and motion

Eight sections, each answering one question: the offer, the four services,
how a job starts, maintenance before the hot week (the scale change),
where Neptune works, what to note before calling, the request form, and a
closing call. Motion uses one easing curve; reveals run 560ms and move at
most 16px, direction matching where content sits. Buttons lift on hover and
settle on press, the header compacts on scroll, the mobile call button
slides in after the opening, and the hero drawing drifts a few pixels with
scroll. Reduced-motion visitors get everything instantly, with no fan or
airflow movement. A companion brand concept PDF sits beside this folder.
