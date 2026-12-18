# AGJ · Observatory Portfolio

A portfolio site built as an interactive starmap of the real winter sky, using React, react-three-fiber and Tailwind. The five sectors are five neighboring constellations: Orion, Taurus, Gemini, Auriga and Canis Major. Every project, role, skill group, school and photo is drawn as a real star or deep-sky object at its true J2000 position. The constellation lines are the traditional stick figures, and each star's distance from the camera reflects its real distance in light years.

```bash
npm install
npm run dev      # local dev server at http://localhost:5173/
npm run dev:lan  # same, but reachable from other devices on your network
npm run build    # production build → dist/
npm run preview  # serve the build at http://localhost:4173/astro-port/
```

## Lint and tests

```bash
npx playwright install chromium   # once
npm run lint
npm run build && npm test
```

The tests in `tests/` run against the production build: every sector on desktop, phone and landscape, private projects without links, the text fallback, the resume download, and WCAG A/AA checks in both color themes. They block the contact form's service, so they never send a message.

## Deployment

The site is live at **https://drew-1618.github.io/astro-port/**. Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages, usually within a couple of minutes. You can follow progress in the repo's **Actions** tab.

The contact form needs a [Web3Forms](https://web3forms.com) access key, read from `VITE_WEB3FORMS_KEY` at build time:

- **Live site:** GitHub repo → Settings → Secrets and variables → Actions → New repository secret, named `VITE_WEB3FORMS_KEY`. Set it before deploying.
- **Local:** put `VITE_WEB3FORMS_KEY=...` in `.env.local` (git-ignored).

Without a key, Transmit opens the visitor's mail app instead. The key still appears in the public JavaScript, as any browser-side form key does, so the secret only keeps it out of the repo. Formspree also works: set `contact: { provider: 'formspree', key: ... }` in `portfolioData.js`.

Production builds use the base path `/astro-port/` (set in `vite.config.js`). If you rename the repo or move the site to a custom domain, update `base` there.

## Editing content

All content lives in **`src/data/portfolioData.js`**. You never need to edit a component to add content:

| Want to add…          | Append an object to | Result                                   |
| --------------------- | ------------------- | ---------------------------------------- |
| A project             | `projects`          | New star in Sector Alpha + card + modal  |
| A job / co-op         | `experience`        | New star in Sector Beta + mission log    |
| A skill group         | `skills`            | New star in Sector Gamma + sensor panel  |
| An astrophoto         | `astrophotos`       | New star in Sector Delta + gallery card  |
| A school              | `education`         | New star in Sector Epsilon               |

### Which star an item becomes

| Sector  | Constellation | Content       |
| ------- | ------------- | ------------- |
| Alpha   | Orion         | projects      |
| Beta    | Taurus        | experience    |
| Gamma   | Gemini        | skills        |
| Delta   | Auriga        | astrophotos   |
| Epsilon | Canis Major   | education + comms (Sirius) |

- Set `star: 'Betelgeuse'` on an item to choose its star. The star names are listed in `src/data/skyCatalog.js`.
- If you leave `star` out, the item takes the brightest unused star in that constellation.
- Astrophotos use `coords: { ra: hms(5, 35, 17), dec: dms(-5, 23) }` instead. That places the photo's star at the target's real coordinates, even if they fall in a different constellation (an M42 photo would sit in Orion).
- Solar-system targets like Saturn or the Moon have no fixed coordinates. Leave `coords` out and they take a star in the sector instead.
- If a constellation runs out of named stars, any extra items get a seeded spot near its center.
- Catalog stars that no item uses are still drawn, dimmer and not clickable, so each constellation stays complete.

### Projects

- `featured: true` puts a project in the main list. The rest go under "More projects".
- `repo` / `demo`: each button appears only if its URL is set. Leave both as `null` for private work and use `note` to say why, such as "Private repo, details on request".

### Resume

The download is `public/Andrew_Johnson_Resume.pdf`, a copy with no phone number. A resume saved in the repo root as `Andrew_Johnson_Resume.pdf` is git-ignored, so the version with a phone number stays off GitHub. Remove the number from the PDF's text (not just cover it up) before replacing the public copy.

### Astrophotos

- `astrophotos`: real captures live in `public/astro/` (full size, max 2400px) and `public/astro/thumbs/` (800px). Keep originals in the git-ignored `AstroPhotos/` folder. Gear and integration details are filled in only where the photo's EXIF data recorded them; fill in the rest (telescope, mount, sub counts, dates) and they'll appear automatically.

  To add a photo:
  ```bash
  convert AstroPhotos/NAME.jpg -auto-orient -strip -resize '2400x2400>' -interlace JPEG -quality 84 public/astro/ID.jpg
  convert AstroPhotos/NAME.jpg -auto-orient -strip -resize '800x800>'   -interlace JPEG -quality 80 public/astro/thumbs/ID.jpg
  ```
  Then add an entry to `astrophotos` with `image: '/astro/ID.jpg'` and `thumb: '/astro/thumbs/ID.jpg'`. Use `coords` for deep-sky targets, or `solarSystem: true` for the Sun, Moon, planets and comets, which are placed along the ecliptic.

## Structure

```
src/data/portfolioData.js         content + sector definitions
src/data/skyCatalog.js            real stars, stick figures and nebulae for the five constellations
src/lib/celestial.js              RA/Dec → 3D sky, star assignment, camera poses, sidereal time
src/lib/webgl.js                  WebGL 2 check for the text fallback
src/lib/motion.js                 prefers-reduced-motion check
src/lib/theme.js                  CSS theme tokens → THREE.Color
src/lib/useAmbientAudio.js        WebAudio ambience + slew chirp
src/components/StarfieldCanvas.jsx    R3F scene
src/components/starfield/*        background stars (shader), nebulae, sector clusters, camera rig (GSAP)
src/components/PlainPage.jsx      the whole site as one text page
src/components/CanvasBoundary.jsx switches to PlainPage if the 3D scene crashes
src/components/HudOverlay.jsx     header/footer telemetry, nav dock, reticle, toggles
src/components/SectorPanel.jsx    sector drawer (bottom sheet on mobile)
src/components/sections/*         projects, experience, skills, education
src/components/GallerySection.jsx astrophotography grid
src/components/ObservationModal.jsx   shared detail modal (project / role / photo)
src/components/TransmissionTerminal.jsx   contact form (direct send via src/lib/sendMessage.js, mailto fallback)
```

## Text fallback and reduced motion

The 3D code loads after the rest of the page. If the browser has no WebGL 2, or the scene crashes, visitors get `PlainPage`: the same content as a normal scrolling page. Add `#text` to the URL to open it directly. With "reduce motion" turned on in the system settings, the sky stops twinkling and drifting.

## Theming

Colors are RGB triples stored as CSS variables in `src/index.css` (`:root[data-theme='sky']` and `[data-theme='red']`). Tailwind's color names map to these variables, and the 3D scene reads the same variables, so the Dark-Sky Red filter recolors everything at once. To change the palette, edit the variables.

## Responsive layouts

`src/lib/layout.js` picks one of three layouts:

| Layout    | When                                    | Navigation          | Content panel                           |
| --------- | --------------------------------------- | ------------------- | --------------------------------------- |
| desktop   | ≥ 1024px wide                           | left sector dock    | right side panel, footer telemetry      |
| mobile    | phones and tablets held upright         | bottom tab bar      | bottom sheet: tap the handle or swipe to collapse |
| landscape | phone on its side (≤ 540px tall)        | left icon rail      | right side panel                        |

The camera framing (`framePose` in `celestial.js`) fits each constellation into whatever part of the screen the UI leaves open, so it's re-framed when you rotate, resize, or collapse the sheet. If you change the size of the header, panel, sheet or tab bar, update the matching pixel values in `CHROME` in `layout.js`. The landscape media query is defined twice and must stay identical: once in `layout.js` and once as the `land` screen in `tailwind.config.js`.

## Controls

Navigation works like a planetarium or telescope (`src/components/starfield/CameraRig.jsx`):

- **Scroll / pinch:** zoom by changing the field of view (3°–100°) toward the point under the cursor or between your fingers. The FOV readout updates live.
- **Touchpad:** two-finger scroll looks around, pinch zooms. The browser doesn't report which device a scroll came from, so `isTouchpadWheel` guesses once per gesture; some smooth-scrolling mice may be taken for a touchpad (Ctrl+scroll still zooms).
- **Drag / one finger:** look around from where you stand. The sky follows the pointer at any zoom and keeps a little momentum when you let go.
- **Shift+drag / right-drag:** orbit around the current target to see the real 3D depth between stars.
- **Arrow keys:** look around (Shift+arrows orbit). Speed scales with zoom, and the view eases to a stop on release. Ignored while the detail modal is open (←/→ step entries there), in form fields, and when focus is inside a scrollable panel.
- **Swipe left/right in a detail view (touch):** previous / next entry.
- Clicking a sector, a star or Recenter moves the camera to that view, undoing any manual zoom or drag.

- `Esc` closes the modal. With no modal open, it closes the sector panel and leaves the camera where it is.
- `←` / `→` step through entries while the modal is open.
