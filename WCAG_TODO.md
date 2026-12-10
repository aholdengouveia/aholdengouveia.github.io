# WCAG Accessibility TODO

Last full check: **10 December 2026**. The VPAT (`AccessabilityComplianceReportVPAT.html`) matches these results.

---

## Current results (December 2026)

All 260 HTML pages were checked at WCAG 2 AAA, once in light mode and once in dark mode.

| | Light mode | Dark mode |
|---|---|---|
| Pages checked | 260 | 260 |
| Pages with real errors | 3 | 3 |
| After fixes | 0 | 0 |

Errors found and fixed:

- [x] **Duplicate IDs on two threat model labs** (`InfoSec/labs/threatmodel-leaving.html`, `threatmodel-streamer.html`). Table captions had the same ID as the section heading above them ("document-control", "threat-register"), so the in-page links and section labels were ambiguous. Fixed in `~/AccessibilityTools/tex-to-html.py`: table caption IDs now start with `table-`. Both pages rebuilt. `InfoSec/labs/cipherrace.html` was changed the same way.
- [x] **Heading on `Howtos/Study/Howtotakenotes.html`.** The page started with an h3 inside a `<p>`. Now an h1.
- [x] **Database Explorer moved focus without warning** (3.2.2). Choosing a CSV file moves keyboard focus to Set up your table. A hint under the file field now says so, linked with `aria-describedby` so screen readers read it.
- [x] **Homepage carousel pause button** (2.2.1, 2.2.2, 2.2.4, 2.1.1). A "Pause slideshow" button sits below the slideshow (not on the picture, where it overlapped the Previous arrow). The slideshow is started from a script in `index.html` instead of `data-ride`, because Bootstrap restarted it after a pause. On devices set to reduce motion it starts paused and slides change without animation (2.3.3). 2.2.3 stays Partially Supports: the slides still move on a timer until paused.
- [x] **Converter bug found along the way.** `tex-to-html.py` turned empty spacer rows like `\multicolumn{14}{c}{}` into empty header rows. They are now dropped. No published page had them.

### Known false positives

- **"NaN:1" contrast on banners (61 results, same in both modes).** The checker can't measure text that sits on a see-through panel over a photo. The dark panels (`rgba(0, 0, 0, 0.75)` behind white text) keep it at 10.37:1 or more, and in dark mode the light panels turn dark (`rgba(26, 26, 26, 0.85)`). Ignore these.

---

## Open items

These are known and listed in the VPAT. None show up in the automated scan.

- [ ] **Fixed navbar and footer can cover focused items** near the top or bottom of the window (2.4.11).
- [ ] **Lab PDFs fail PDF/UA.** The HTML versions pass, and the VPAT Notes say the HTML page is the accessible version of each lab and list what the PDFs do and don't do (December 2026).
  - Fixed 10 December 2026: every lab PDF now shows its title, and `\alt{}` now goes before the picture in all 64 .tex files, so labs with one picture get the right alt text.
  - Can't be fixed with the LaTeX `accessibility` package: generic H headings, list items not in lists, title block tagged as a table, and in the 12 labs with more than one picture every Figure tag points at the same picture with the same description.
  - Tried 10 December 2026: TeX Live 2026 built-in tagging passed veraPDF (UA-1 and UA-2) but Brightspace's Panorama checker still reported no headings, then empty tags. Not worth switching for now.
- [ ] **Not yet evaluated:** 3.1.3 Unusual Words and 3.1.4 Abbreviations (AAA). The glossary (`/glossary.html`) is a start on 3.1.3.

Worth knowing, not failing: in dark mode, table cell borders (#444444 on #1a1a1a) are 1.79:1. Borders that aren't needed to understand the table don't have to meet 3:1, but if a table ever depends on its borders, raise this.

---

## Colours

Ratios calculated with the WCAG formula. Text needs 7:1 (AAA). Borders and focus outlines need 3:1.

| What | Light mode | Dark mode |
|---|---|---|
| Body text | #000000 on #e7e6ef | #e0e0e0 on #1a1a1a, 13.18:1 |
| Text in boxes and cards | | #e0e0e0 on #242424 / #2a2a2a, 11.76:1 / 10.87:1 |
| Links | #4e4068, 7.5:1 | #82baff, 8.63:1 (7.70:1 on boxes) |
| Visited links | #3d453f, 7.99:1 | #c9b8ff, 9.77:1 |
| Link hover | #382e4b on #c5c6ca, 7.41:1 | #8fb9ff on #242424, 7.80:1 |
| Glossary buttons | | #8fb9ff on #1a1a1a, 8.74:1 |
| Grey text and captions | | #d4d4d4, 11.74:1 (9.68:1 on cards) |
| Navbar | #ffffff on #2c365e, 11.7:1 | same |
| Footer | #222222 on #aab3aa, 7.2:1 | #ffffff on #3d453f, 9.90:1 |
| Sidebar links | #040404 on #b5b0c3, 9.7:1 | #e0e0e0 on #2a2a2a, 10.87:1 |
| Rating box border | | #8f86b8, 5.20:1 |

Dark mode follows the device setting (`@media (prefers-color-scheme: dark)` at the end of `css/stylesheet.css`). Light mode is unchanged by it.

---

## How to run the full scan

pa11y can't switch to dark mode, so the full scan uses the same checker pa11y uses (HTML_CodeSniffer) through a small script, `~/AccessibilityTools/wcag-fullscan.js`.

1. Start the local site: `bundle exec jekyll serve --port 4000`
2. Make the page list:
   ```
   find . -name '*.html' -not -path './_site/*' -not -path './LMS files/*' -not -path './node_modules/*' -not -path './_layouts/*' -not -path './_includes/*' | sed 's|^\./||' | sort > pages.txt
   ```
3. Run both modes:
   ```
   node ~/AccessibilityTools/wcag-fullscan.js light pages.txt scan-light.json
   node ~/AccessibilityTools/wcag-fullscan.js dark pages.txt scan-dark.json
   ```
4. Each JSON file lists the errors for every page. Skip any message containing "NaN:1" (see Known false positives).

For one page in light mode, plain pa11y still works:
`pa11y --standard WCAG2AAA http://localhost:4000/path/to/page.html`

---

## History

### April 2026 audit (379 files, 114 passed, 265 failed). All fixed by May 2026.

| # | Issue | Fix |
|---|---|---|
| 1 | Contrast below 7:1 (4,167 results) | New link, sidebar, footer and navbar colours in `css/stylesheet.css` |
| 2 | Headings not nested (448) | Course layouts: page titles h2 to h1, sub-sections h5 to h2 |
| 3 | Duplicate navbar dropdown IDs (250) | Unique IDs: `navSocialsDropdown`, `navClassesDropdown`, `navHowtoDropdown` |
| 4, 5 | Missing `lang` and `<title>` (130 each) | Already fine: the converter and `default.html` add both |
| 6 | Skip link target missing (35) | `<main id="main-content">` added to `default.html` |
| 7 | Duplicate `id="one"` / `id="two"` (22) | Changed to classes |
| 8 | Empty links (14, really 3) | Link text moved inside the `<a>` in `AdvData/Reporting.html` and `LinuxAdmin/virtualization.html` |
| 9 | iframe without a title (6) | `cv.html` PDF embed given a title |
| 10 | Duplicate `id="main-content"` (90) | Removed from the 7 course layouts |
| 11 | NaN:1 on navbar dropdowns and skip link (~500) | Colours moved from inline styles into CSS. Re-scan December 2026: gone. The NaN results left are the banner false positives above. |
| 12 | Search button contrast (124) | Override added. The search box has since been removed (no search backend). |
| 13 | SmartHome heading structure (~22) | New `smarthome` layout |
| 14 | Footer and sidebar contrast (~200) | Colours moved into CSS |
| 15 | Duplicate ID on `IntroLinux/labs/filesandpaths.html` | Section renamed to References |

Other fixes from that time: navbar link contrast, lab page dark mode link colour (`#82baff` in `css/accessible-lab.css`), broken internal and external links, `<pre>` wrapping on small screens, nested `<a>` tags in `InfoSec/labs/enccomm.html`.

### Since then

- Dark mode for the whole site, matching the lab colours (2026).
- Glossary terms are buttons with `aria-expanded`.
- Links that open a new tab say so to screen readers ("opens in a new tab").
- Code boxes: `pre > code` set to `display: block` so padding no longer hides lines under the glossary boxes.
