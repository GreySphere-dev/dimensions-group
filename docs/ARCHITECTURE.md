# Architecture (v4.3)

Static HTML, one stylesheet, vanilla JS. No build step and no dependencies: edit the files directly.

| File | Role |
|---|---|
| `index.html`, `about/`, `ventures/`, `approach/`, `contact/`, `privacy/` | Pages. Each folder holds one `index.html`, so addresses read `/about/` with no `.html`. Header and footer repeat in each file. Links between pages are relative, so the site works at a domain root or inside a folder |
| `collaborate/` | Forwards to Contact, so links shared before v4.3 keep working. Not in the menu or sitemap |
| `404.html` | Shown at any missing address. A short script sets its base to the site root (or the repository folder on github.io) |
| `brand/` | Design system. `noindex`, not in the menu or sitemap; styles in `assets/css/brand.css` |
| `assets/css/style.css` | Design tokens and all styles |
| `assets/js/mark.js` | The 3D logo on Home (WebGL, about 21 KB) |
| `assets/js/main.js` | Menu, photo fade, venture filter and pop-up, forms |
| `assets/js/config.js` | `FORM_ENDPOINT`: the Apps Script URL goes here |
| `assets/brand/` | Logo set: horizontal, stacked, mark, seal, app icon. SVG masters, PNG copies in `png/` |
| `assets/img/` | `pages/`, `verticals/`, `ventures/` photos, browser icons, `lines.svg`, share image. See `IMAGES.md` |
| `assets/fonts/` | Instrument Serif and Manrope (SIL Open Font License), served from the site |
| `apps-script/` | Google Sheet form handler and setup steps |
| `sitemap.xml`, `robots.txt`, `llms.txt`, `site.webmanifest` | Search engines, AI search tools, phone icon |

CSS and JS links end in `?v=4.3`. Raise the number when a file changes, so returning visitors get the new one.

## One layout above 1000 px
- The site is drawn on a 1600-unit canvas and every size is in `rem`. From 1000 px up, `html { font-size: min(1vw, 25.6px) }`, so 1 rem is 1% of the screen width and the whole design scales together. It stops growing at 2560 px.
- To turn a size from the 1600 canvas into rem, divide by 16. Content is 1328 units wide, 83% of the screen.
- Floors: text never goes below 14 px, form fields 16 px, buttons 44 px tall.
- Below 1000 px, 1 rem is 16 px again and the tablet (621–999) and phone (620 and under) layouts apply. Browser zoom on a laptop reaches these layouts, which is how text gets larger.

## Design system
Full version: `/brand/`. The reference board is `docs/reference/brand-board.webp`; it is a direction, not a specification.
- Colours: Obsidian `#111111`, Ivory `#F4F1EA`, Muted Gold `#B39A63`, Warm Stone `#D8D2C7` (half strength `#EAE5DB` for sections), Graphite `#3A3A38`. Gold for text: `#7A6230` on light, `#D9C28C` on dark. Each vertical has `--vN` (accent) and `--vN-t` (text-safe).
- Type: Instrument Serif for headings, Manrope for text. Italic gold appears only in the main page title.
- Logo: redrawn from the client's JPG with true arcs and straight edges. The name is outlined Instrument Serif and Manrope.
- Lines: the logo's own circles, diagonals and uprights. Inline in the Home hero (`.lines`), `lines.svg` behind page tops and the footer.
- Order of verticals and their colours: Education, Communities, Consumer, Media, Events, Creative.

## The 3D mark
- Six parts, one per vertical: upper arc, lower arc, right ring, left ring, diagonal, uprights. Each takes its vertical's colour on its edges; the faces are black.
- Opening, once: lines draw in, arcs and rings turn into place around their own centres, the uprights rise, the diagonal lands last, the layers close and one light crosses the logo. About 3.4 seconds, a quarter shorter on touch screens. Then it stops drawing.
- With a pointer it turns, its layers open slightly and the light follows. On touch it turns with scroll.
- Links with `data-part="0–5"` lift a part and light its line on hover or focus.
- Falls back to the flat SVG logo without WebGL or JavaScript. With reduced motion it appears finished and never moves.
- To adjust: `SETUP` (paths, colours, timing), `REST` (resting angle), `LOCK` and `GLINT` (end of the opening), `RATE` (touch speed).

## Ventures page
- One section per vertical: photo, belief line, "About this vertical", then its ventures. Section ids: `education, communities, consumer, media, events, creative`.
- The featured venture comes first in each section and gets the widest tile. The class `vt2, vt3, vt4, vt6` matches the number of ventures; change it if a venture is added or removed.
- Phones show two per row. The featured venture, and a last one left alone, take the full width.

## Links from other sites
`/ventures/#<vertical>` scrolls to a vertical, `/ventures/#<slug>` opens a venture, `/ventures/?vertical=<key>` filters, `/contact/?venture=<slug>#message` pre-selects it.

## Contact page and form
One page, one form. Four topic cards above the form set `enquiryType` and decide which fields show:

| Topic | `?topic=` | Extra fields |
|---|---|---|
| General | `general` | none |
| A venture | `venture` | venture (required) |
| Collaboration | `collaboration` | phone becomes required; enquiring as, organisation, area, ventures, website |
| Media | `media` | organisation |

- `data-for="topic topic"` shows an element for those topics, `data-not="topic"` hides it. Hidden fields are disabled, so they are never checked or sent. `setTopic()` in `main.js` does this.
- Links with `data-area` choose Collaboration and that area.
- The Apps Script keeps the required fields for each topic in `REQUIRED` and the sheet columns in `COLUMNS`. Change a field in both places.

## Hosting on github.io
A project repository is served from `/<repository>/`. Relative links and the 404 page already handle that. Canonical and share addresses point at `https://thedimensionsgroup.com/`.
