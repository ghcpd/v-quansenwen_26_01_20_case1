(function () {
  const progressValue = document.getElementById("progressValue");
  const backToTop = document.getElementById("backToTop");
  const jumpSelect = document.getElementById("jumpSelect");
  const content = document.getElementById("content");

  const SECTION_COUNT = 12;
  const sections = [];

  function buildSections() {
    for (let i = 1; i <= SECTION_COUNT; i += 1) {
      const section = document.createElement("section");
      section.className = "section";
      section.id = `section-${i}`;
      section.dataset.index = String(i);

      const title = document.createElement("h2");
      title.textContent = `Section ${i}`;

      const body = document.createElement("p");
      body.textContent =
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. " +
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ".repeat(3);

      section.appendChild(title);
      section.appendChild(body);
      content.appendChild(section);
      sections.push(section);

      const option = document.createElement("option");
      option.value = section.id;
      option.textContent = `Section ${i}`;
      jumpSelect.appendChild(option);
    }
  }

  function computeProgress(scrollTop) {
    const totalHeight = ScrollManager.getScrollHeight() - ScrollManager.getClientHeight();
    if (totalHeight <= 0) {
      return 0;
    }
    return Math.min(100, Math.max(0, Math.round((scrollTop / totalHeight) * 100)));
  }

  function updateActiveSection(scrollTop) {
    let active = sections[0];
    for (const section of sections) {
      const offset = section.offsetTop - 80;
      if (scrollTop >= offset) {
        active = section;
      }
    }
    sections.forEach((item) => item.classList.toggle("active", item === active));
  }

  function updateUI() {
    // Standards-compliant scroll root assumption for all browsers.
    const scrollTop = ScrollManager.getScrollRoot().scrollTop;
    const progress = computeProgress(scrollTop);

    progressValue.textContent = `${progress}%`;
    backToTop.hidden = scrollTop < 200;
    updateActiveSection(scrollTop);
  }

  function jumpToSection(sectionId) {
    if (!sectionId) {
      return;
    }
    const section = document.getElementById(sectionId);
    if (!section) {
      return;
    }
    const top = section.offsetTop - 64;
    // Shared scroll helper guarantees correct behavior in all modern browsers.
    ScrollManager.getScrollRoot().scrollTop = top;
    updateUI();
  }

  function handleScroll() {
    updateUI();
  }

  function handleBackToTop() {
    ScrollManager.getScrollRoot().scrollTop = 0;
    updateUI();
  }

  function init() {
    const mode = window.__SCROLL_MODE__ || "chrome";
    ScrollManager.setMode(mode);
    buildSections();
    updateUI();

    window.addEventListener("scroll", handleScroll);
    backToTop.addEventListener("click", handleBackToTop);
    jumpSelect.addEventListener("change", (event) => {
      jumpToSection(event.target.value);
    });
  }

  init();
})();
