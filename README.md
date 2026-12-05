# Link-in-bio template

A simple, fast link page (like Linktree) with an optional shop view. No build
tools, no frameworks, no accounts. Just a few small files you can edit in any
IDE or text editor.

- **Links view:** your name, tagline, and a stack of link buttons.
- **Shop view:** a switch under your name reveals a grid of shop cards.
- **Mobile first:** designed for phones, then enhanced for tablets and desktop.

---

## Quick start (3 steps)

1. **Open** `index.html` in your browser (double-click it). No server needed.
2. **Search the project for `TODO`** in your IDE (VS Code: `Ctrl/Cmd + Shift + F`).
   Every line you need to personalise is marked. Start with `content.js`.
3. **Save and refresh** the browser to see your changes.

Optional live preview: in VS Code, install the "Live Server" extension and click
"Go Live". The page refreshes every time you save.

---

## What's in the folder

```
link-in-bio-template/
├── index.html     Page skeleton, page title, share-preview tags, favicon link
├── content.js     YOUR CONTENT: name, tagline, links, shop items   <- start here
├── styles.css     Colours, fonts, sizes, spacing, layout
├── script.js      Builds the page from content.js and runs the switch
├── README.md      This file
├── .editorconfig  Keeps formatting consistent across editors
└── images/
    └── favicon.svg   Placeholder icon. Replace with your own.
```

| File         | Edit it when…                                       |
| ------------ | --------------------------------------------------- |
| `content.js` | **Most of the time.** Text, links, products, images |
| `styles.css` | You want to change colours, fonts, shapes           |
| `index.html` | You change title/share tags, favicon, or language   |
| `script.js`  | Rarely. Only to change behaviour                    |

---

## Checklist before you publish

- [ ] `content.js`: replace every `TODO` line and every `example.com` address
- [ ] `index.html`: update `<title>`, description and `og:` tags to match
- [ ] `index.html`: update the e-mail in the `<noscript>` message
- [ ] `index.html`: set `lang="en"` to your language
- [ ] Replace `images/favicon.svg` with your own icon
- [ ] `index.html` + `styles.css`: make `theme-color` and `--hero-bg` the same colour
- [ ] (Optional) add an `og:image` so shared links show a preview picture
- [ ] Open the page on a real phone and tap every link

---

## Common edits

### Change your name, tagline or page title
`content.js` → `name`, `tagline`, `pageTitle`, `pageDescription`.
Also update the matching lines in `index.html` (search engines read those).

### Add, remove or re-order link buttons
In `content.js`, find `links`. Each line is one button:

```js
{ label: "Portfolio", url: "https://your-site.com", newTab: true },
```

- Copy a line to add a button. Delete a line to remove one. Move lines to re-order.
- `newTab: true` opens a new tab. Leave it out to open in the same tab.
- E-mail: `url: "mailto:you@example.com"`.
- Social profiles: paste the full profile URL.

### Add shop products
In `content.js`, find `shop`. Each line is one card:

```js
{ title: "Sticker pack", url: "https://your-shop.com/stickers", image: "images/stickers.jpg" },
```

- `image` is optional. Leave `""` for a plain coloured card.
- Square images work best. To change the card shape, edit `aspect-ratio` in the `.card` rule in `styles.css`.

### Remove the shop (links only)
In `content.js`, set `shop: []`. The switch hides itself and only the Links view shows.

### Add a banner image
1. Put your picture in the `images/` folder.
2. In `content.js`, set `heroImage: "images/banner.jpg"`.

### Change colours
Open `styles.css`. The first block, **1. DESIGN TOKENS**, holds every colour.
Change the hex codes there and everything updates.

| Token            | Controls                                 |
| ---------------- | ---------------------------------------- |
| `--hero-bg`      | Header / Links-view background           |
| `--page-bg`      | Background below the header in Shop view |
| `--button-bg`    | Link buttons and shop cards              |
| `--text-on-hero` | Name and tagline                         |

Check that text stays readable: dark text on light buttons, light text on dark backgrounds.

### Change fonts
The page uses **Inter** (light) from Google Fonts. To use another font:
1. Pick it on fonts.google.com and replace the `fonts.googleapis.com` link in `index.html`.
2. Update `--font` in `styles.css`.

To avoid Google Fonts (privacy or offline use), delete the three font `<link>` lines in `index.html`. The page then uses the visitor's system font.

### Change button roundness
`styles.css`: `--pill-radius` (link buttons) and `--card-radius` (shop cards).

### Change shop columns on desktop
`styles.css`, section **8. DESKTOP**: change `repeat(3, 1fr)` to `repeat(4, 1fr)`, etc.

### Favicon
Replace `images/favicon.svg` with your icon. For older browsers and iPhones, add
`favicon-32.png` (32x32) and `apple-touch-icon.png` (180x180) to `images/` and
un-comment the two matching lines in `index.html`. Browsers cache favicons
heavily, so hard-refresh (`Ctrl/Cmd + Shift + R`) if the old one lingers.

### Alignment between the two views
The name, tagline and switch sit in **exactly the same spot** in both views, and
the first shop card starts on the same line as the first link button. Both views
also share the same side and bottom safe zones (including phone notches).

This is controlled by `--hero-top` and `--header-h` in `styles.css` (section 1).
Rules to keep it aligned:
- Don't add extra margins to the header for one view only.
- If you use a much bigger name size, raise `--header-h` (default `136px`).
- You can add or remove links freely. The page recalculates the position for you.

On tablets and desktop the shop grid is wider than the button column on purpose
(2 to 3 columns), but both still start on the same line and stay centred.

### Animation (iOS-style)
Switching views follows Apple-style motion principles: the header stays put,
the old items leave quickly, and the new ones rise in one after another with a
smooth decelerating curve. Buttons shrink slightly when pressed, and the switch
knob springs and stretches while held. Tapping again mid-animation reverses it.

Tune it in `styles.css`, section 1, "Motion":

| Token           | What it does                                       |
| --------------- | -------------------------------------------------- |
| `--enter-time`  | How long each item takes to arrive (default 520ms) |
| `--leave-time`  | How fast old items fade out (default 160ms, keep in ms) |
| `--stagger`     | Delay between items (default 45ms; `0ms` = all at once) |
| `--ease-ios`    | The main easing curve                              |

Visitors who turn on "Reduce motion" in their device settings get instant
switching with no animation.

### Link straight to the shop
Add `#shop` to the address: `https://your-site.com/#shop` opens with the switch already on. Handy for social bios.

---

## Putting it online (free options)

Upload the whole folder (not just `index.html`) to:

- **Netlify Drop** (easiest): app.netlify.com/drop, then drag the folder in.
- **Cloudflare Pages**: create a project and upload the folder.
- **GitHub Pages**: push the folder to a repo, then Settings → Pages.

Each gives a free address, and you can attach your own domain later.

---

## How it works (short version)

1. `index.html` loads `content.js` (your data), then `script.js`.
2. `script.js` reads your data and creates the buttons and cards.
3. The switch sets `data-view="links"` or `data-view="shop"` on `<body>`, and `styles.css` changes the layout from that.

Every file has comments explaining each section.

---

## Accessibility (built in)

- The switch is a real button with `role="switch"` and works by keyboard (Tab, then Space/Enter).
- Visible focus outline on everything you can tab to.
- Animations turn off for visitors who set "reduce motion".
- Link buttons are 56px tall, so they are easy to tap.

---

## Troubleshooting

| Problem | Fix |
| ------- | --- |
| Page is blank | A typo in `content.js` (missing comma or quote). Open the browser console (F12) to see the error. |
| Changes don't show | Save the file, then hard-refresh (`Ctrl/Cmd + Shift + R`). |
| Image doesn't appear | File name and folder must match exactly, including capitals (`Banner.jpg` ≠ `banner.jpg`). |
| Favicon doesn't change | Hard-refresh or open a private window; browsers cache it. |
| Font looks different offline | Expected. Google Fonts needs internet; the system font is used instead. |

---

## Ideas for later

- Dark mode: add `@media (prefers-color-scheme: dark)` with new token values.
- Social icons row under the switch.
- A third view (e.g. "About") following the same pattern as Shop in `script.js`.
