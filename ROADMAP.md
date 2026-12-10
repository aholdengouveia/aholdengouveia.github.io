# Website Roadmap and To-Do

My running list for the website: what I'm working on, what's next, and how I review each week. 
Accessibility-specific notes and fixes live in `WCAG_TODO.md`.

---

## Open items


### Website-wide

- [ ] **Linux Admin review (after the term).** Notes so far: Week 8 slide 13 says "acces" (should be "access").
- [ ] **Link the LMS pages from each class home page.** Once a course is fully updated and its LMS pages are made, add a link to that course's folder in `LMS files` on GitHub to the class home page (like `introlinux.html`), with a one-sentence description, next to the sample syllabus link. Intro to Linux is done; do the same for each class as it's finished.
- [ ] **Add new tools to the Tools page** as they get built.
- [ ] **Glossary.** Add terms as each week gets reviewed.
- [ ] **Grading notes.** After a class is finished, update its grading notes in Documents to match the current labs.
- [ ] **Lab PDFs fail PDF/UA.** Details in `WCAG_TODO.md`. The VPAT says the HTML page is the accessible version (December 2026). TeX Live 2026 tagging was tried and dropped (Panorama still failed it). Security Part 1 and 2 also drop the last list item before Resources, and page 4 doesn't show in Chrome on phones.
- [ ] **Intro Data review is next** (full checklist: topic pages, decks, labs). Also check that no lab, page or deck still refers to LibreOffice; the Database Explorer replaced it.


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
15. **Scripting labs (Intro to Linux Weeks 8 to 11).** The same "How to turn in your scripts" rules every week: code pasted as text (no screenshots of code), a screenshot of each test run, and comments on every line. A fill-in template made that week (optional for students, no tables, no repeated instructions). I approve each lab one at a time.

---

## Recently done

### December 2026

- All 64 lab PDFs rebuilt (10 December): each shows its title, and labs with one picture now carry the right alt text (`\alt{}` moved before the picture). Old unused `IntroData/labs/libreofficeLesson6.pdf` deleted.
- Full WCAG AAA recheck of all 260 pages in light and dark mode (10 December). Fixed duplicate IDs on the two threat model labs (converter fix), the study notes page heading, and the converter's empty spacer rows. VPAT updated for dark mode, the practice tools' input fields, and the new page count. `WCAG_TODO.md` rewritten.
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
- Intro to Linux Week 3 fully reviewed (page, deck, lab, 6 glossary terms). All Intro to Linux labs now use the same screenshot rule, with my two real example screenshots.
- Intro to Linux Week 4 fully reviewed (page, deck, lab, 6 glossary terms). The lab now has a sleep and kill problem, and the page walks through it.
- Intro to Linux Week 5 fully reviewed (page, deck, lab, 4 glossary terms). The lab now uses jokes for the vi text, has a delete step, moves the file with a file transfer program, and has the environment variable questions back.
- Intro to Linux Week 6 fully reviewed (page, deck, lab, 6 glossary terms). Page renamed Networking and File Permissions, octal chmod added, ip a comes first, and the lab now asks for each chmod command plus an ls -l of all 5 files.
- New Tools page, linked from the bottom of the Classes page. The menu and footer didn't change.
- New Absolute and Relative Paths Practice tool. Week 3 lab: solve 1 challenge. Week 4 lab: solve 2. Each needs a screenshot with a name and term note.
- Brightspace export script (`~/AccessibilityTools/brightspace-export.py`), its own standalone script. Run it from the site folder after a build, like `python3 ~/AccessibilityTools/brightspace-export.py IntroLinux/linuxhistory.html`. The copy lands in the `LMS files` folder in this repo (on GitHub for anyone teaching the course in Brightspace, but not built into the website or linked) with full links, the week's sentence and note at the top, the lab line and teacher-only bits taken out, and "Study Ideas" in place of Suggested Activities.
- **Intro to Linux (CIS 117) review complete** (Weeks 1-6 and 8-13, Resources page, LMS copies linked from the class page, grading notes, optional lab templates). Week 7 is the exam.
- Intro to Linux Week 13 (Power Up Your Prompt) fully reviewed (page, deck, lab). Title now matches the menu, .bash_history fixed, PS1 described as a variable, .bashrc vs .bash_profile wording that's true on any system, and the lab rebuilt into three parts (aliases, the .bash files, your prompt).
- Intro to Linux Week 12 (Loops) fully reviewed (page, deck, lab, 1 glossary term). Slide 4 redrawn with $((i+1)), code pictures now have the full code as alt text, the lab adds a "what didn't work" comment and clearer wording, and there's an optional template.
- Intro to Linux Week 11 (Conditionals) fully reviewed (page, deck, lab, 3 glossary terms). Fixed the if/then/else example, curly quotes, elif, and the -s test; added a nested if example; the lab story now has 2 to 4 choices, the joke has 3 test runs, each finished script has a "what didn't work" comment, and there's an optional template.
- Intro to Linux Week 10 (Grep and Friends) fully reviewed (page, deck, lab, 2 glossary terms). Title now matches the menu, od wording fixed, and the lab is now Part 1 grep on /etc/passwd plus Part 2 head, tail, redirect, append, and diff with their Introduction file, with an optional template. License glossary entry updated to GPLv3 with comparison links.
- Intro to Linux Week 9 fully reviewed (page, deck, lab, 2 glossary terms). Variable naming rules and good habits, fixed example script and $* / $# wording, xkcd credits, a date-without-spaces hint in the lab, and the optional template. Glossary entries now show examples on their own line.
- Intro to Linux Week 8 fully reviewed (page, deck, lab, 4 glossary terms). Backticks and $(command), sh vs bash, chmod 744, Brightspace on the slides, and a new optional fill-in template with the same turn-in rules.
- Dark mode for the whole site, using the same colours as the lab pages. It only shows for visitors whose device is set to dark; light mode is unchanged. All 192 site pages checked at AAA in dark mode (the only flags are the usual see-through banner false alarms).
- Links to other websites and files now open in a new tab and tell screen readers. Links to my own pages stay in the same tab. Lab pages pick this up as they're rebuilt.
