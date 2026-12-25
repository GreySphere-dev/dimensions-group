# Dimensions Group website: rules for Claude

**Status:** phase 4–5 (design rounds on all pages) · version v4.3 · review copy on GitHub Pages, not launched
**Owner (GreySphere lead):** Amar · **Client contact:** Neha Satish (Founder, Dimensions Group)

## Non-negotiables
- No file is created or edited until the owner says "go". Ideate, restate, recommend, ask.
- Push to GitHub (and publish GTM, change DNS) only when the owner says "push".
- Owner comments accumulate below under "Owner decisions". Re-read them before every version and before launch.
- Ask before starting the next version. Zips only when asked: `dimensions-group-site-v<version>.zip`.
- Update ARCHITECTURE.md, LAUNCH-CHECKLIST.md, this file and README with every delivery.
- Delivery message: "What changed" (all changes), then "Pending" → Being worked on / Not picked yet / Feels like AI.
- Copy: senior-copywriter standard, no AI tells, British spelling (client's own copy, Indian market; to confirm), sentence case for new UI text, no invented claims.
- Never edit or proxy email/verification DNS records. No secrets in the repo.

## Client rules (confidentiality, naming, words)
- Venture count is 22, across six verticals. Spell it "Nehar Events".
- NICA (Neha's Institute of Creative Arts) is the renamed earlier "Dimension Studio"; today's Dimension Studio is a separate multipurpose space.
- M2U, Posh Path and Promo Pitch are current ventures.
- Neha is described as an entrepreneur and founder.
- The jewellery label has no name yet: show it as "Jewellery Label", with a "Coming soon" label.
- Phone +91 93537 78001 and info@thedimensionsgroup.com may be shown publicly.
- No testimonials, figures, names or credentials that the client has not supplied.

- Motion budget (v4): the 3D mark assembles once, then moves only with the visitor. Elsewhere: a single photo fade, a slight photo zoom on hover, and the pop-up. No tilt, parallax, marquees, magnetic buttons or scroll effects.

## Locked decisions
- Hero line: "Beyond One Dimension. Into Many Possibilities." (short paragraph version).
- Featured ventures: NICA, Sakhi Circle, M2U, The Creators Circuit, Nehar Events, Dimension Studio.
- Brand track: GreySphere prepares the logo files and design system (no original logo file or brand book exists).
- Theme: Ivory / Warm Stone / Obsidian / Graphite with Muted Gold and one colour per vertical; Instrument Serif + Manrope.

## Owner decisions (dated log)
- 2026-11-27: Build from "dimension website.docx"; it overrides the handoff where newer.
- 2026-11-27: No studio schedules, sign-ups or impact sections in v1. Ventures directory uses anchor links (`ventures.html#slug`).
- 2026-11-27: Forms post to a Google Sheet via an Apps Script web app (owner notification + auto-reply). Amar deploys it and pastes the URL into `assets/js/config.js`.
- 2026-11-27: Hosting on GitHub Pages or Cloudflare Pages. Test locally first. Never push until Amar says so.
- 2026-11-27: v1 felt text-heavy and repetitive; cards and logos weak → v2: same theme, less text, bento cards, generated emblems, venture pop-ups. UI/UX Pro Max skill used as input, not a rulebook.
- 2026-12-01: Project folder organised as `v1/`, `v2/`, `v3/` (each a full site) plus `zips/`. New versions go in the next `vN/` folder; earlier folders stay untouched for comparison.
- 2026-12-18: v2 is "somewhat better". v3 = enhance the UI wherever possible: parallax, 3D, layers, modern styles. v2 stays untouched so the owner can compare v2 and v3. Work follows the GreySphere web-dev method.

- 2026-12-25: v3's hero visual was not good and v3 felt over-animated. v4 = the logo drawn in code as connected dimensions, much less motion, photographs throughout, production-ready finish. v3 stays untouched.
- 2026-12-25: Stand-in photos come from the web and the owner replaces them. Never label anything as a placeholder or pending on the site; list it in `docs/IMAGES.md`, `docs/LAUNCH-CHECKLIST.md` and the delivery message instead.
- 2026-12-25: Ecosystem and Ventures showed the same 22 ventures twice, so they are merged into one Ventures page (v4.1). This departs from the client document, which lists two pages. One page per venture comes later and stays on the checklist until real photos, logos and links arrive.
- 2026-12-25: One Ventures page is settled; the client question is closed.
- 2026-12-25: Every version, dot releases included, gets its own folder: copy the latest one, rename it (`v4.2/`), then work only in the copy. v4.1 was edited inside `v4/` by mistake; that stays as it is, but must not happen again.
- 2026-12-25: Neha's site is `thisisneha.com` (in progress, not live). Her portrait is done and will be sent. Apps Script, legal review and domain are with GreySphere; access is in hand.
- 2026-12-25: From 1000 px up the layout is identical on every screen, only scaled. Below 1000 px the tablet and phone layouts apply.
- 2026-12-25: Pages live in clean folders with no `.html` in the address.
- 2026-12-25: The brand board (`docs/reference/brand-board.webp`) is a reference for the design system, not a specification. Its five colours are adopted; its logo shows "Ventures" under the name, which the client text does not use.
- 2026-12-25: The GreySphere skill is a reference, not a rulebook.
- 2026-12-25: Amar plans to share v4.2 with Neha through GitHub Pages from `GreySphere-dev/dimensions-group`, public. He reviewed it locally first.
- 2026-12-25: Amar said "push": all of v4.2 goes up as it is, docs and Apps Script code included. Later versions still wait for their own "push".
- 2026-12-25: Contact and Collaborate become one Contact page with one form (GreySphere's decision, not a client question). The opening line and the Bangalore photo stay. `/collaborate/` forwards. Amar asked for v4.3 to be built and pushed.

## Versions
1. 2026-11-27 v1: seven pages + 404, full copy, Apps Script forms.
2. 2026-11-27 v2: visual-first redesign of all pages.
3. 2026-12-18 v3: depth and motion layer on v2 (3D hero, tilt cards, parallax, crossing ribbons, stacked process cards, word reveal, spotlight, scroll progress).
4. 2026-12-25 v4: 3D logo hero, photography, reduced motion, self-hosted fonts, privacy page, SEO basics.
5. 2026-12-25 v4.1: Ecosystem merged into Ventures, featured venture leads each vertical, two ventures per row on phones.
6. 2026-12-25 v4.2: one scaled layout above 1000 px, wide two-line hero, new logo animation, logo lines, logo set and design system, clean page folders.
7. 2026-12-25 v4.3: Contact and Collaborate merged; one form with four topics; one Enquiries tab in the sheet.
