const path = require("path");
const fs = require("fs");
const { JSDOM } = require("jsdom");

function setupDom(mode = "chrome") {
  // Create DOM with minimal HTML structure needed for the app
  const htmlStructure = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Reading Progress & Scroll Navigation</title>
  </head>
  <body>
    <header class="app-header">
      <div class="progress">
        Reading Progress: <span id="progressValue">0%</span>
      </div>
      <button id="backToTop" class="back-to-top" hidden>Back to Top</button>
      <label class="jump">
        Jump to Section:
        <select id="jumpSelect">
          <option value="">Select…</option>
        </select>
      </label>
    </header>

    <main id="content" class="content">
      <!-- Sections injected by app.js -->
    </main>
  </body>
</html>`;
  
  const dom = new JSDOM(htmlStructure, {
    runScripts: "dangerously",
    resources: "usable",
    url: "http://localhost"
  });

  const { window } = dom;
  window.__SCROLL_MODE__ = mode;
  window.innerHeight = 800;

  Object.defineProperty(window.document.documentElement, "clientHeight", {
    configurable: true,
    get: () => 800
  });

  Object.defineProperty(window.document.body, "scrollHeight", {
    configurable: true,
    get: () => 4800
  });

  Object.defineProperty(window.document.documentElement, "scrollHeight", {
    configurable: true,
    get: () => 4800
  });

  const scripts = ["scrollManager.js", "app.js"].map((file) => {
    return path.resolve(__dirname, "..", "src", file);
  });

  scripts.forEach((filePath) => {
    const scriptContent = fs.readFileSync(filePath, "utf8");
    const scriptEl = window.document.createElement("script");
    scriptEl.textContent = scriptContent;
    window.document.body.appendChild(scriptEl);
  });

  return window;
}

function setSectionOffsets(window, offsets) {
  const sections = [...window.document.querySelectorAll(".section")];
  sections.forEach((section, index) => {
    Object.defineProperty(section, "offsetTop", {
      configurable: true,
      get: () => offsets[index]
    });
  });
}

function triggerScroll(window) {
  const event = new window.Event("scroll");
  window.dispatchEvent(event);
}

describe("Scroll compatibility demo", () => {
  test("chrome-like mode updates progress and UI", () => {
    const window = setupDom("chrome");
    const { document } = window;

    setSectionOffsets(window, [0, 400, 800, 1200, 1600, 2000, 2400, 2800, 3200, 3600, 4000, 4400]);

    const progressValue = document.getElementById("progressValue");
    const backToTop = document.getElementById("backToTop");

    window.document.documentElement.scrollTop = 0;
    triggerScroll(window);
    expect(progressValue.textContent).toBe("0%");
    expect(backToTop.hidden).toBe(true);

    window.document.documentElement.scrollTop = 1200;
    triggerScroll(window);
    expect(progressValue.textContent).not.toBe("0%");
    expect(backToTop.hidden).toBe(false);

    const activeSection = document.querySelector(".section.active");
    expect(activeSection.id).toBe("section-4");
  });

  test("chrome-like mode jump-to-section sets scrollTop", () => {
    const window = setupDom("chrome");
    const { document } = window;

    setSectionOffsets(window, [0, 400, 800, 1200, 1600, 2000, 2400, 2800, 3200, 3600, 4000, 4400]);

    const select = document.getElementById("jumpSelect");
    select.value = "section-6";
    select.dispatchEvent(new window.Event("change"));

    expect(window.document.documentElement.scrollTop).toBe(2000 - 64);
  });

  test("safari-like mode works correctly after fix", () => {
    const window = setupDom("safari");
    const { document } = window;

    setSectionOffsets(window, [0, 400, 800, 1200, 1600, 2000, 2400, 2800, 3200, 3600, 4000, 4400]);

    const progressValue = document.getElementById("progressValue");
    const backToTop = document.getElementById("backToTop");

    window.document.body.scrollTop = 0;
    triggerScroll(window);
    expect(progressValue.textContent).toBe("0%");
    expect(backToTop.hidden).toBe(true);

    window.document.body.scrollTop = 1200;
    triggerScroll(window);

    // Fix verified: progress now updates and back-to-top is shown because app.js uses ScrollManager.readScrollTop().
    expect(progressValue.textContent).not.toBe("0%");
    expect(backToTop.hidden).toBe(false);

    const activeSection = document.querySelector(".section.active");
    expect(activeSection.id).toBe("section-4");
  });
});
