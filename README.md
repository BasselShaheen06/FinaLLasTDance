# Exam tracker

A checkable exam schedule with a countdown and confetti. No build step, no installs.

## Run it
Open `index.html` in a browser.

## Files
| File | What it holds |
|---|---|
| `js/config.js` | Exams and page text. Start here. |
| `css/styles.css` | Colors, fonts and layout |
| `js/app.js` | Checkboxes, countdown, confetti |
| `index.html` | Page structure |
| `assets/` | `hero.jpg`, `banner.jpg`, `note.jpg`, `finish.jpg` |

## Customize
- **Add or remove an exam:** edit the `exams` list in `js/config.js`. Order does not matter.
- **Change colors:** edit `--blood`, `--red` and `--paper` at the top of `css/styles.css`. Dark mode values are just below. Confetti colors are in `js/app.js`.
- **Change pictures:** replace a file in `assets/` and keep its name.

## Deploy
- **GitHub Pages:** push the folder's contents to a repository, then go to Settings, Pages, and deploy from the `main` branch.
- **Netlify:** drag the folder onto https://app.netlify.com/drop

Ticks are saved in each visitor's own browser and do not sync between devices.

Only publish pictures you have the right to share.
