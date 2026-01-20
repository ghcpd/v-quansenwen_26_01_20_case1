# Reading Progress & Scroll Navigation

## Project Overview
This is a small single-page app that tracks reading progress, highlights the active section, and provides navigation controls. It intentionally demonstrates a cross-browser compatibility issue related to `scrollTop` handling.

## Simulated Browser Modes
The app supports a configurable mode:

```js
window.__SCROLL_MODE__ = "chrome" | "safari";
```

- **chrome-like mode**: `document.documentElement.scrollTop` changes as expected.
- **safari-like mode**: `document.documentElement.scrollTop` stays `0`, while `document.body.scrollTop` changes instead.

The simulation is injected at the code level via `ScrollManager` and does **not** require real Safari.

## Expected Behavior (Chrome-like)
- Reading progress increases while scrolling
- Back-to-top button appears after scrolling down
- Jump-to-section moves the scroll position correctly
- Active section highlighting updates on scroll

## Broken Behavior (Safari-like)
- Reading progress stays at `0%`
- Back-to-top button remains hidden
- Active section highlighting does not update

This is caused by an intentional bug: the app assumes `document.documentElement` is always the scroll root.

## Fix
- Scroll reads and writes now go through a shared helper that prefers `document.scrollingElement` and falls back to both `document.documentElement` and `document.body` so either scroll root is handled.
- The UI uses the helper instead of directly touching `scrollTop` on a single element, keeping Chrome-like and Safari-like behavior aligned.

## Running Tests

```bash
npm install
npm test
```

## What the Tests Verify
- Progress updates in chrome-like mode
- Back-to-top visibility toggles in chrome-like mode
- Jump-to-section scrolls in chrome-like mode
- Safari-like mode now mirrors chrome-like behavior via the shared scroll helper

## Note
No real Safari environment is required. All behavior differences are simulated in code.
