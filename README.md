# Reading Progress & Scroll Navigation

## Project Overview
This is a small single-page app that tracks reading progress, highlights the active section, and provides navigation controls. It demonstrates cross-browser scroll handling compatibility.

## Simulated Browser Modes
The app supports a configurable mode:

```js
window.__SCROLL_MODE__ = "chrome" | "safari";
```

- **chrome-like mode**: `document.documentElement.scrollTop` changes as expected.
- **safari-like mode**: `document.documentElement.scrollTop` stays `0`, while `document.body.scrollTop` changes instead.

The simulation is injected at the code level via `ScrollManager` and does **not** require real Safari.

## Expected Behavior (Both Modes)
- Reading progress increases while scrolling
- Back-to-top button appears after scrolling down
- Jump-to-section moves the scroll position correctly
- Active section highlighting updates on scroll

## Cross-Browser Compatibility Fix

### The Problem
Older Safari versions (and quirks mode in some browsers) use `document.body.scrollTop` as the scroll root instead of `document.documentElement.scrollTop`. Code that hardcodes `document.documentElement.scrollTop` will always read `0` in Safari-like environments.

### The Solution
The `ScrollManager` module provides cross-browser scroll adapters:
- `readScrollTop()` - reads scroll position from the correct element based on mode
- `writeScrollTop(value)` - writes scroll position to the correct element based on mode

**Key changes in `app.js`:**
1. Replaced `ScrollManager.getScrollRoot().scrollTop` reads with `ScrollManager.readScrollTop()`
2. Replaced `ScrollManager.getScrollRoot().scrollTop = value` writes with `ScrollManager.writeScrollTop(value)`

This pattern is standards-compliant and works across all browsers without user-agent sniffing.

## Running Tests

```bash
npm install
npm test
```

## What the Tests Verify
- Progress updates correctly in chrome-like mode
- Progress updates correctly in safari-like mode  
- Back-to-top visibility toggles in both modes
- Jump-to-section scrolls correctly in chrome-like mode (writes to `documentElement`)
- Jump-to-section scrolls correctly in safari-like mode (writes to `body`)
- Active section highlighting updates in both modes

## Note
No real Safari environment is required. All behavior differences are simulated in code.
