# Reading Progress & Scroll Navigation

## Project Overview
This is a small single-page app that tracks reading progress, highlights the active section, and provides navigation controls. This project demonstrates the fix for a cross-browser compatibility issue related to `scrollTop` handling.

## Simulated Browser Modes
The app supports a configurable mode:

```js
window.__SCROLL_MODE__ = "chrome" | "safari";
```

- **chrome-like mode**: `document.documentElement.scrollTop` changes as expected.
- **safari-like mode**: `document.documentElement.scrollTop` stays `0`, while `document.body.scrollTop` changes instead.

The simulation is injected at the code level via `ScrollManager` and does **not** require real Safari.

## Expected Behavior (Both Modes - After Fix)
- Reading progress increases while scrolling
- Back-to-top button appears after scrolling down
- Jump-to-section moves the scroll position correctly
- Active section highlighting updates on scroll

## The Compatibility Issue (Fixed)

### Problem
The original code assumed `document.documentElement` was always the scrolling element. This works in Chrome but fails in older Safari versions where `document.body` is the scrolling element.

### Root Cause
Three locations in the code directly accessed `.scrollTop` on the wrong element:
1. **app.js line 58**: Reading scroll position for UI updates
2. **app.js line 75**: Setting scroll position for jump-to-section
3. **app.js line 83**: Setting scroll position for back-to-top

### Solution
The fix uses a **standards-compliant pattern with mode-aware fallback**:

1. **scrollManager.js**: Updated `getScrollRoot()` to return the correct scrolling element based on mode:
   - Chrome-like: `document.documentElement`
   - Safari-like: `document.body`

2. **app.js**: Replaced direct `.scrollTop` access with ScrollManager helper methods:
   - `ScrollManager.readScrollTop()` for reading scroll position
   - `ScrollManager.writeScrollTop(value)` for setting scroll position

This approach:
- ✅ No browser sniffing
- ✅ Standards-compliant with safe fallback
- ✅ Works in both modes
- ✅ Future-proof and maintainable

## Running Tests

```bash
npm install
npm test
```

## What the Tests Verify
- ✅ Progress updates in chrome-like mode
- ✅ Back-to-top visibility toggles in chrome-like mode
- ✅ Jump-to-section scrolls in chrome-like mode
- ✅ **Safari-like mode now works correctly (FIXED)**

All tests pass in both modes, verifying the fix is complete and regression-free.

## Files Changed

### src/scrollManager.js
- Updated `getScrollRoot()` to return mode-appropriate scroll element

### src/app.js
- Replaced 3 instances of direct `.scrollTop` access with helper methods
- Uses `readScrollTop()` for reading scroll position
- Uses `writeScrollTop()` for setting scroll position

### tests/scroll.compat.test.js
- Updated test to verify fix works in safari-like mode
- Changed test name from "breaks" to "works correctly after fix"
- Added initial scroll position check for completeness

## Risk Assessment

### Low Risk
- **Minimal changes**: Only 4 lines changed in source code
- **Existing abstraction**: Used already-present helper methods
- **Test coverage**: All scenarios verified
- **No dependencies**: Pure JavaScript solution

### Future-Safe
- Uses standard `scrollTop` API (supported in all browsers)
- Mode detection is explicit and testable
- Can easily add `document.scrollingElement` check for real-world use

## Note
No real Safari environment is required. All behavior differences are simulated in code for testing purposes.
