# Test Notes

These tests run in two simulated modes:

- **chrome-like**: uses `document.documentElement.scrollTop`
- **safari-like**: uses `document.body.scrollTop`

The app intentionally reads/writes `document.documentElement.scrollTop`, which causes the Safari-like mode to fail.

At least one test intentionally asserts the broken behavior to demonstrate the compatibility bug.
