# SHINE website: design

Status: approved and scaffolded 2026-12-22. Updated the same day with the brief from hbsgcc.org/programs

## Intent

An informative website for the SHINE programme that attracts students by showing
what they would gain from taking part. It should feel interactive rather than like
a traditional website, and relate visibly to HBS.

**Decided by the project owner:** students are the audience; informative purpose;
React + TypeScript; more than one page; content revealed through interactive
buttons in sections; HBS Club of the GCC as design reference; approach C below.

**From the club's Programs page:** SHINE is a competitive internship programme for
youth aged 14-17, giving workforce skills, hands-on workplace experience, networking
in their chosen field and an understanding of the opportunities open to them.
Parents are therefore a second audience.

**Everything else here is a proposal**, open to correction.

## Goals

- A student understands what SHINE is and what they would gain within a minute.
- Every section has something to press, and pressing it reveals useful content.
- One clear final action: "Register your interest".

## Non-goals (first version)

Logins, an application system, a CMS, a backend, Arabic. Arabic is the one most
expensive to add late, so say now if it is needed.

## Anti-goals

- Looking like an official Harvard or HBS site. No Harvard/HBS shield or logo
  without written permission.
- Publishing unconfirmed claims (see Content status).
- Interactivity that hides essentials: every page needs a visible, labelled link.

## Approaches considered

- **A. Wheel only.** Most distinctive; students may miss what they don't click.
- **B. Interactive scrolling page.** Easiest to use; less memorable.
- **C. Both (chosen).** Opens on the wheel, which jumps to interactive sections and
  stays as the menu. Slightly more to build.

## Pages

Revised 2026-12-22 at the owner's request: the single scrolling page became a
loading screen, a one-screen landing page, and a separate page per wheel link.

- **Loading screen.** The logo assembles, its wheel flies to the landing position,
  and the white screen closes to the disc behind it. About 3.5 seconds, once per
  visit; a click skips it, and it is off when reduced motion is set.
- `/` **Landing.** The wheel over a full-screen photo that changes with the
  highlighted link. The 12 segments pair into the 6 links below.
- `/about` Four buttons swap text and photo: programme, month, sectors, who runs it.
- `/gain` Flip cards with the club's four stated benefits.
- `/case` A short fictional dilemma in the style of the HBS case method, with three
  responses, their consequences and a discussion point. None is marked "correct".
- `/work` Placement cards filtered by sector.
- `/fit` FAQs for students and parents.
- `/register` One button for parents and guardians; destination set in the content file.
- `/for/students`, `/for/parents`, `/for/schools`, `/for/companies`, `/for/partners`
  One page per audience: three points and one action. Linked from the landing page,
  header (wide screens) and menu.
- `/stories` Student stories. Any other address shows a "not found" page.

**Page changes.** Every internal link plays a 1.5 second version of the loading
animation: a white circle opens from the click, the wheel builds, then flies to the
Home button (or the landing wheel). Back/forward and reduced motion are instant.

Every inner page has a photo header and, bottom right, a Home button and a Menu. Photos are Unsplash placeholders in `public/images`.

## Look

- **Colours**, sampled from the SHINE logo: `#4a0d2c`, `#612044`, `#952a62`,
  `#a24676`, `#7d8792`, `#a4adb5`, plus white and black. On white, both greys fall
  below 4.5:1 contrast, so they are never used for body text.
- **Type:** Libre Baskerville for headings, Poppins for body, as on hbsgcc.org.
  Fonts are bundled with the site, not loaded from Google.
- **Tone:** confident and direct, addressed to "you".

## Accessibility and small screens

- Wheel segments are real links with names; the site works fully by keyboard.
- With reduced motion set, wheel turns, card flips and smooth scrolling are off.
- On phones the wheel is decorative and the six links become large buttons.

## Build

- Vite, React, TypeScript, React Router. Plain CSS; no UI or animation library.
- Native elements first: `<details>` for FAQs, `<button>` for controls,
  `<dialog>` for the corner menu.
- All copy lives in `src/content.ts`, so text changes need no component edits.
- One small test covers the wheel geometry (12 segments, 6 pairs, no gaps).
- Hosting is undecided. Any static host works if it serves `index.html` for
  unknown addresses.

## Content status

Placeholder copy is visibly marked `[TO CONFIRM]` until replaced.

| Item | Status |
|---|---|
| One month, summer, UAE, 30+ students, 10 companies, three sectors | On the club's committee page; undated, probably about 2023. Confirm it is current |
| "Vocational training" as the description | Not used: the club calls it an internship programme |
| Participants are minors | Parental consent is needed for registration data, stories and photos; confirm work-permit and safeguarding rules before launch |
| SANAM Group partnership | Announced before Crossroads (10 Dec 2026) as a planned signing; no published confirmation found. Left out until confirmed |
| SHINE logo | Approved for use (owner, 2026-12-22). Copy from hbsgcc.org in use until the owner adds the final file |
| Permission to name the club | Confirm before launch |
| Eligibility beyond age, dates, cost or stipend, certificate | Not found; needed from owner |
| Host companies, student stories, photos | Not found; needed from owner. Never invented |
| Contact link for schools, companies and partners | Placeholder; real one needed from owner |
| School, hosting and sponsorship terms | Not found; needed from owner |
| Registration destination | Aimed at parents and guardians (owner's decision). Placeholder link in place; real one needed from owner |

## Left to the builder

Spacing, exact animation timing, breakpoints and file layout.
