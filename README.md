# WeThrive

Web app for the CAMS-UA 110 final project. A student picks 5 character strengths, checks in on their mood, gets a short exercise matched to their feeling with a twist from one of their strengths, then rates their mood again.

Plain HTML, CSS and JavaScript. No server, no accounts: everything a user enters stays in their browser (localStorage).

## Run it

Any of these works:

- Double-click `app/index.html`. It runs straight from the file, with no internet.
- Local server: `py -m http.server 8123 --directory app`, then open http://localhost:8123
- Demo data: add `?demo=1` to the address (for example http://localhost:8123/?demo=1). It loads the demo strengths and six sessions dated Dec 2-7, 2026, and replaces whatever was saved in that browser. The small "Load demo data" link in the footer does the same.

## Online

Live site: https://utbubib.github.io/wethrive/

Every push to `main` republishes it (see `.github/workflows/pages.yml`): the workflow uploads the contents of `app/` without the `test/` folder to GitHub Pages. It takes about a minute.

For the demo, point the QR code at the plain address, and open https://utbubib.github.io/wethrive/?demo=1 on the presenting laptop.

To host it somewhere else instead, upload the contents of `app/` (not `test/`) to any static host. There is no build step and all paths are relative, so it also works in a sub-folder.

Offline backup: download the repository as a zip and open `app/index.html`.

## Change the wording or the name

Everything is in `app/js/data.js`:

- `name`: the app name. This one line changes it everywhere, including the footer and the browser tab.
- `exercises`: titles, durations, step text, "why this works" lines.
- `strengths`: descriptions and general twists.
- `twists`: exercise-specific twists, used instead of the general one when the pair exists.
- `feelingExercises`: which feeling leads to which exercises, in order.
- `crisisWords`: typing any of these stops the exercise and shows Support.

The helper lines that are not in the build spec (each exercise's `desc`, `angles`, `prompts`, `done`, `lead`, and the short step names) were drafted from the spec's steps and should be read by whoever owns the content.

## Files

| Path | What it is |
| --- | --- |
| `app/index.html` | The page |
| `app/js/data.js` | All content |
| `app/js/logic.js` | The rules (spec section 6 and 9) as plain functions |
| `app/js/views.js` | The 11 screens, ported from the Stitch export |
| `app/js/app.js` | Saved state, navigation, button handlers |
| `app/app.css` | Compiled styles (generated, do not edit by hand) |
| `app/assets/` | Fonts and images, bundled so nothing loads from the internet |
| `app/test/` | Checks; not needed on the host |
| `src/app.src.css`, `tailwind.config.js` | Source for `app.css` |

## After editing

- Changed only text in `data.js`: nothing to rebuild.
- Changed class names in `views.js` or `index.html`: run `npm install` once, then `npm run css`.
- Check the rules: `npm test` (prints "all 15 checks passed").
- Check typed text, saved data, odd navigation and the phone layout (375px wide): start the local server and open http://localhost:8123/test/attack.html (it wipes the app's saved data in that browser).

## How it decides

- Exercise: the first one for the feeling that was not done in the most recent session. "Try a different one" goes through the feeling's list, then the rest of the library.
- Strength: it rotates through the five in rank order, starting from rank 1, and never repeats the one used last time. In demo mode the Gratitude Letter always uses Creativity.
- A session is saved when the after-mood is submitted (or skipped), so "Do another" does not lose it.
- An exercise opened from the library reuses a check-in from the last 30 minutes; otherwise it asks for the mood first.
- The 7-day chart shows the seven most recent days that have sessions.
