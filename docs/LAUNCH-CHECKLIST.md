# Dimensions Group website: launch checklist

**Last updated:** 2026-12-25 (v4.2)
**How to read this:** ⬜ open, ✅ done and verified. Sections 1–4 are the single source of truth for pending items.

## 0. Launch log
Not started (site not live).

## 1. Being worked on
| Status | Item | Notes |
|:---:|---|---|
| ✅ | Owner review of v4.2 | "Overall, this version looks good" (Amar, 2026-12-25) |
| ⬜ | Review link for Neha on GitHub Pages | Repository `GreySphere-dev/dimensions-group`. Pushed 2026-12-25 with everything in the folder, as Amar decided. On GitHub's free plan Pages needs a public repository; making it private stops the link unless the plan is paid |
| ⬜ | Neha approves the redrawn logo and the design system | `/brand/`. No original logo file exists. Ask whether the name should include "Ventures", as on the reference board |
| ✅ | One Ventures page | Closed by Amar, 2026-12-25 |
| ⬜ | Replace photos | `docs/IMAGES.md`. Founder portrait is done; Amar will send it |
| ⬜ | GreySphere: deploy Apps Script (mailbox access received), paste URL into `config.js`, send one test per form | Until then the forms tell visitors nothing was sent and show the email address |

## 2. Must be settled before launch
| Status | Item | Notes |
|:---:|---|---|
| ⬜ | "Meet Neha Satish" button | Points to `https://thisisneha.com/`, not live yet. Hide the button if her site is not live at launch |
| ⬜ | GreySphere: privacy policy and consent review | Needs from Neha: registered entity name, address, grievance contact |
| ⬜ | GreySphere: domain setup (access received) | Canonicals, sitemap and share tags assume `https://thedimensionsgroup.com/` |
| ⬜ | Decide whether `/brand/` goes live | Not in the menu, and marked `noindex`, but anyone with the address could open it |
| ⬜ | Hide `docs/`, `apps-script/` and `README.md` from the public site | At deploy |

## 3. Not picked yet
| Status | Item | Notes |
|:---:|---|---|
| ⬜ | Website and Instagram links for the ventures | Client; the pop-ups show only "Enquire" for now |
| ⬜ | One page per venture | Later. Starts when a venture has real photos, a logo and links; pop-ups cannot appear in Google as their own result |
| ⬜ | Venture logos | Client |
| ⬜ | Jewellery label name | Client; shown as "Jewellery Label", Coming soon |
| ⬜ | Updates to Neha's own site | Other project |
| ⬜ | Confirm British spelling | |
| ⬜ | GTM / GA4 | Update the privacy policy if analytics cookies are added |
| ⬜ | Test on real phones and Safari; PageSpeed after deploy | |

## 4. Feels like AI (review findings)
| Status | Item | Notes |
|:---:|---|---|
| ✅ | Repeated eyebrow + heading + italic formula | Labels kept on About only; italic only in page titles |
| ✅ | Icon-card grids | Replaced by ruled lists |
| ✅ | Everything fades up | Removed |
| ✅ | Generated initials as logos | Replaced by photographs |
| ⬜ | Headings close to each other in wording across pages ("purpose", "possibilities", "meaningful") | Client copy; suggest a copy round |

## 5. Tests (v4.2)
| Status | Test | Result |
|:---:|---|---|
| ✅ | 9 pages × 14 screen sizes, plus Home with motion on | 140 runs, no overflow, clipped text or errors |
| ✅ | Same layout from 1000 to 2560 px (Home, About, Ventures, Contact at 6 widths) | Largest shift 0.56% of the screen width |
| ✅ | Six verticals visible without scrolling, headline on two lines | 6 laptop and desktop window sizes |
| ✅ | Links, anchors, images | 491 checked, none broken |
| ✅ | Behaviour: 3D mark, lines, pop-ups, filters, forms, menu, vertical links, 404 at any address, reduced motion, no JavaScript | 52 of 52 |
| ✅ | Accessibility scan (axe, WCAG 2 A and AA) | No issues on 9 pages |
| ⬜ | Real form submission | Needs the Apps Script |

## 6. Done
v1 and v2 (2026-11-27), v3 (2026-12-18), v4, v4.1 and v4.2 (2026-12-25) delivered. v4.2 is the first version pushed to GitHub.
