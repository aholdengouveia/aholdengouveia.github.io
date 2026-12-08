# Website Roadmap and To-Do

My running list for the website: what I'm working on, what's next, and how I review each week. 
Accessibility-specific notes and fixes live in `WCAG_TODO.md`.

---

## Open items


### Website-wide

- [ ] **Dark mode for the whole site.** Follow the visitor's device setting, and recheck every colour for AAA in both modes. (The lab pages already have their own dark mode.)
- [ ] **Brightspace export script.** Its own standalone script. It can sit in the AccessibilityTools folder but doesn't get folded into the other scripts. It takes the site's HTML pages and gets them ready to paste into Brightspace:
  - every short link turned into a full aholdengouveia.name link (PowerPoints, labs, podcasts, study guides, glossary)
  - a note at the top saying why the page is there, with a link to the page on my actual website
  - the lab assignment line taken out, so students don't get confused about where the lab is
  - glossary words as plain links to the glossary page
  - only the page content, no menu or scripts

  The site itself keeps short links.
- [ ] **Links open in a new tab.** Update the HTML so links open in a new tab and say so for screen readers ("opens in a new tab").
- [ ] **Tools section on the site.** One place for the tools we've built, like the CSV to Database converter, the Database Explorer, and the firewall simulator.
- [ ] **Absolute vs relative paths tool.** It makes a simple file tree, asks for an absolute path and a relative path, and checks whether the answer is right. It goes in the tools section and becomes part of an Intro to Linux lab.
- [ ] **Glossary.** Add terms as each week gets reviewed.
- [ ] **Recheck `WCAG_TODO.md`.** It's from the April 2026 audit and needs a fresh pass and a cleanup. Re-run the full pa11y scan once everything below is sorted.
- [ ] **Lab PDFs fail PDF/UA.** Every lab built with the LaTeX accessibility package fails it. The HTML versions pass. A real fix needs newer TeX tagging. Security Part 1 and 2 also drop the last list item before Resources, and page 4 doesn't show in Chrome on phones.


---

## Checklist for topics/PPT


1. **Accuracy.** Facts and technical details are right.
2. **Clarity and typos.** Plain wording, no broken HTML. Outdated stuff stays with a **Historical note:** and a plain "Still worth knowing because..."
3. **Up to date.** Current versions, tools, and examples. Retired tools mostly get noted, not dropped.
4. **Real, tested examples.** Every command or query actually gets run, and the output shown is what it really does in an example.
5. **Sources and quotes.** Primary or official sources first. Quotes are word for word with a page number. 
6. **Links.** They work, they go inline or on the Resources page, news only from high-credibility outlets, no tracking junk in the URLs. Wikipedia only for a definition or two per page.
7. **Learning outcomes match.** The topic page and lab back up the outcomes. Labs use a "Learning Outcomes" heading, student-centered, 4 max.
8. **Deck matches the page.** Slides line up with the page, render right, nothing runs under an image or off the slide, and weeks don't repeat each other.
9. **Alt text on every image.** PowerPoints, HTML pages, and PDF labs. Describe what's actually in the picture, not a filename or "image of".
10. **Privacy.** No locations, IP addresses, usernames, hostnames, or account names unless I've already okayed them. Anything unsure gets flagged.
11. **System-neutral.** Anything system-specific is labeled as an example, with "your system may look different."
12. **Gender-neutral language.** they/their, everyone or folks. Quotes and memes get checked.
13. **Language check.** Inclusive, and vocab fits the course level. 
14. **Accessibility check.** pa11y at WCAG AAA on the topic page and lab. New colours need 7:1 for text and 3:1 for borders and focus outlines.

---

## Recently done

### December 2026

- Site-wide accessibility pass (pa11y AAA on all 259 pages):
  - top menu: solid white links, a lilac accent line, the section you're in gets a bar and is announced to screen readers, 44 pixel targets, dropdowns scroll on short screens, and each dropdown starts with an "All ..." overview link
  - page tops no longer hide under the menu
  - link hover and click colours meet AAA
  - lab captions and breadcrumbs darker in light mode and lighter in dark mode
  - grey "muted" text, table captions, and links in the grey highlight boxes darkened
  - home page slideshow strip darker, pictures unchanged
  - extra `<main>` areas removed on 29 pages
  - VPAT tables and the CSV to Database converter tables fixed
  - empty DistroSea links fixed
- New glossary page with in-place definitions (the little book).
- New 404 page: "Welcome to /dev/null. Nothing here. Like always."
- About Me rewritten to sound more like me. The YouTube widget is now a plain link.
- Intro to Linux Week 1 fully reviewed (page, deck, lab, 7 glossary terms).
- Intro to Linux Week 2 fully reviewed (page, deck, lab, 3 glossary terms).
