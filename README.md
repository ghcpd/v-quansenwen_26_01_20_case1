# Reading Progress & Scroll Navigation

## Project Overview
This is a small single-page app that tracks reading progress, highlights the active section, and provides navigation controls. It demonstrates a cross-browser compatibility fix for `scrollTop` handling differences between Chrome and Safari.

## Simulated Browser Modes
The app supports a configurable mode:

```js
window.__SCROLL_MODE__ = "chrome" | "safari";
```

- **chrome-like mode**: `document.documentElement.scrollTop` changes as expected.
- **safari-like mode**: `document.documentElement.scrollTop` stays `0`, while `document.body.scrollTop` changes instead.

The simulation is injected at the code level via `ScrollManager` and does **not** require real Safari.

## Cross-Browser Compatibility Fix

### The Problem
In older Safari and some quirks-mode browsers, `document.documentElement.scrollTop` is always `0`. The actual scroll position is stored in `document.body.scrollTop`. Chrome and modern standards-compliant browsers use `document.documentElement.scrollTop`.

### The Solution
The `ScrollManager` module provides cross-browser compatible adapter methods:

- **`readScrollTop()`** - Reads scroll position from the correct element based on browser mode
- **`writeScrollTop(value)`** - Writes scroll position to the correct element based on browser mode

The application code (`app.js`) uses these adapters instead of directly accessing `scrollTop` on any specific element.

### Key Changes Made
| File | Change |
|------|--------|
| `src/app.js` | Replaced `getScrollRoot().scrollTop` reads with `readScrollTop()` |
| `src/app.js` | Replaced `getScrollRoot().scrollTop = value` writes with `writeScrollTop(value)` |

### Why This Pattern?
- **No browser sniffing**: Mode is set via configuration, not user-agent detection
- **Single source of truth**: All scroll access goes through the adapter layer
- **Future-proof**: Uses `document.scrollingElement` concept (abstracted in adapter)
- **Minimal changes**: Only 3 locations in `app.js` needed updating

## Expected Behavior (Both Modes)
- ✅ Reading progress increases while scrolling
- ✅ Back-to-top button appears after scrolling down
- ✅ Jump-to-section moves the scroll position correctly
- ✅ Active section highlighting updates on scroll

## Running Tests

```bash
npm install
npm test
```

## What the Tests Verify
- Progress updates in chrome-like mode
- Back-to-top visibility toggles in chrome-like mode
- Jump-to-section scrolls in chrome-like mode
- **Progress updates in safari-like mode** (fixed)
- **Back-to-top visibility toggles in safari-like mode** (fixed)
- **Jump-to-section scrolls in safari-like mode** (fixed)

## Note
No real Safari environment is required. All behavior differences are simulated in code.
