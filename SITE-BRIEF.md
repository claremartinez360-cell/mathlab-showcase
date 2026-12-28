# Clare's Math Lab — Site Brief (v003 scratch copy)

**Title:** Clare’s Math Lab — Learn math, one step at a time.

**Status:** Prototype. v003 is a scratch copy only. v002 is preserved in `v002/`. Not deployed. No public repository. Not a completed learning platform. Not endorsed by any university.

## Goal

An independent tutoring-center showcase: a calm, single-page static site with six topic cards (each with an original written mini-lesson and an optional video), one original practice problem, display settings, and a plain privacy and accessibility section.

## Page structure (top to bottom)

1. Skip link to main content
2. Header with navigation; “Accessibility & privacy” is the first link
3. “Make this page work for you” display-settings panel
4. Hero
5. Lessons: two cards (function notation; rearrange and use a function)
6. Practice: f(x) = 2x + 3, find f(4) = 11
7. More mini-lessons and optional videos: four cards (graphing, domain, range, linear functions)
8. Accessibility & privacy (includes the video privacy notice)
9. Faculty review (placeholder; no reviewer named)
10. Footer

## Display settings panel (exact controls)

| Control | Type | Behavior |
|---|---|---|
| Text size | Native `<select>`, labelled “Text size” | Options 100%, 125%, 150%, 200%. Sets a class on `<html>` that scales the root font size. |
| High contrast | Toggle button, `aria-pressed` | Swaps CSS custom properties (navy/off-white become black/white; borders become black). |
| Focus reading mode | Toggle button, `aria-pressed`, with help text | Hides only the video controls (load/remove buttons, status, fallback link) of the four optional extra cards. Mini-lessons, headings, practice, and status stay visible. Hiding does not unload a player already loaded. |
| Reset accessibility settings | Button | Sets text size to 100%, turns high contrast and focus reading mode off, and announces the reset. |
| Status | `role="status"` region | Announces each change, for example “Text size set to 125%.” |

Visible state: each toggle shows its On/Off state inside the button. The toggle label text does not change, so `aria-pressed` carries the state for assistive technology.

No setting is stored. There is no localStorage, no cookies, and no network call for these controls.

## Forced colors and motion

- `forced-colors: active` uses system colors (CanvasText, Canvas, Highlight, LinkText) and keeps borders and focus outlines visible.
- `prefers-reduced-motion: reduce` removes smooth scrolling. The page has no animations or transitions.

## Content rules

- Public content only. No institutional homework files, no student data, no credentials, no private material.
- Mini-lessons are original text with original numbers. They are labeled “independent mini-lesson”. They are not transcripts or caption equivalents, and they copy no copyrighted homework.
- Six user-owned, already-published YouTube videos. The only IDs the page may embed:

| Video ID | Card |
|---|---|
| Tw32JnB8JUM | Lesson 1: Function notation |
| g0BIjAXnfI4 | Lesson 2: Rearrange and use a function |
| mHV_QQoGBeg | Graphing |
| CftKl6ztf6Y | Domain |
| MeBUX8wJakc | Range |
| Clv-pfXcXjg | Linear functions |

## Video behavior and privacy notice

- No connection to YouTube is made until a visitor selects a “Load video” button or an “open on YouTube” link.
- Players use `youtube-nocookie.com`. No autoplay parameter is set.
- “Remove video player” removes the player from the page. It does not undo any requests or storage that may already have occurred.
- The notice says the host may log ordinary requests and YouTube has its own policies.
- Each card's video check: an ID not on the allowlist in app.js creates no iframe and no request.
- Playback of the first video (Function notation, Tw32JnB8JUM) was observed in a local test by the reviewer (v002). Captions are not verified for any video, and playback of the other five videos has not been verified in v003.

## Practice behavior

- One labelled text input; accepts whole numbers only.
- “Check answer” gives text feedback in a live region. Invalid input gets a message and nothing is submitted.
- Wrong answers invite a retry. Correct answer 11 succeeds.
- Optional hint and optional worked solution, each toggled by a button.
- Reset clears the input, feedback, hint, and solution.
- No timer. Nothing stored or sent.

## Layout

- Single column below 34rem (about 544px); cards become two columns at 40rem and up.
- Controls are at least 44px. Text at 200% wraps in single-column buttons and cards.
- Visible focus ring on all controls (3px outline, offset).

## Standards and claims

- Design target: **WCAG 2.2 AA**. This is a design target, not a certification.
- Baseline reference for covered entities: **ADA Title II, WCAG 2.1 AA**. This prototype does not establish any institution's compliance.
- W3C COGA supplemental guidance is used as design input (plain language, predictable controls, no time limits).
- No SOC 2 or other certification is claimed.

## Security and privacy

- Plain static files: `index.html`, `styles.css`, `app.js`, `SITE-BRIEF.md`. No server, no database, no build step, no package installs.
- No analytics, no cookies, no remote fonts or images, no tracking.
- No innerHTML, no inline script, no inline style attributes, no inline event handlers.
- Content-Security-Policy meta tag: `default-src 'none'`; `script-src 'self'`; `style-src 'self'`; `img-src 'self' data:`; `frame-src https://www.youtube-nocookie.com`; `connect-src 'none'`; `font-src 'none'`; `media-src 'none'`; `object-src 'none'`; `form-action 'none'`; `base-uri 'none'`.
- The meta-tag CSP is not a substitute for HTTP response headers on a deployed site.

## Comparative site analysis (public features only)

Public homepages were reviewed for feature scope only. No authenticated internals were examined, and no claims were verified. StudyFetch (https://www.studyfetch.com) presents study tools grouped around studying, tutoring, practice, and customizable modalities. Honen (https://honen.com) describes an institutional course lifecycle: source library, authoring, practice, delivery, LMS integration, and measurement. This independent prototype is narrower. It focuses on predictable, cognitively accessible math practice, keeps no learner records, uses only videos the owner already publishes, and sets explicit approval and security boundaries (allowlisted videos, no requests before a click, no stored answers).

## Tests

### Checks run in this scratch copy

- JavaScript syntax check on `app.js`.
- Search for forbidden patterns: innerHTML, inline scripts, inline style attributes, inline event handlers, localStorage, autoplay parameter.
- Confirm the allowlist and the correct answer (11) are unchanged.
- Confirm the CSP meta tag is unchanged from v002.

### Checks to run in a browser (not yet verified for v003)

- Keyboard-only: panel controls, toggles, select, cards, video buttons, practice form, focus order and visible focus.
- Text size 100/125/150/200%: no horizontal scrolling at 320px viewport; no clipped labels.
- High-contrast toggle: colors swap; state text and `aria-pressed` update; status announces.
- Focus reading mode: only the four extra cards' video controls collapse; mini-lessons and status remain.
- Reset: all settings return to defaults and the status announces it.
- Forced colors and reduced-motion emulation.
- Video: load, remove, allowlist rejection, fallback link.

### Not yet tested or verified

- Formal assistive-technology testing with real screen readers (for example VoiceOver, NVDA, JAWS) and voice control is pending.
- Comprehensive caption tests for all six videos are pending.
- Deployed HTTPS and HTTP security-header tests are pending.
- No automated accessibility audit has been run on v003.

## Non-goals

- Not a learning management system. No grades, rosters, progress tracking, or answer collection.
- Not deployed. No hosting. No public repository.

## Files

- `SITE-BRIEF.md`: this brief
- `index.html`: page structure, CSP, panel, mini-lessons
- `styles.css`: layout, variables, high contrast, forced colors, reduced motion
- `app.js`: video allowlist, display settings, practice logic
- `v002/`: preserved copies of the v002 files
