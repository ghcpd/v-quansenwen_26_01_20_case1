(function (global) {
  const DEFAULT_MODE = "chrome";
  const state = {
    mode: DEFAULT_MODE
  };

  function setMode(mode) {
    state.mode = mode || DEFAULT_MODE;
  }

  function getMode() {
    return state.mode || DEFAULT_MODE;
  }

  // Refactor note: standardized on documentElement for consistent cross-browser results.
  // This is intentionally wrong for Safari-like behavior in this demo.
  function getScrollRoot() {
    return document.documentElement;
  }

  // Adapter layer that simulates different browser behaviors.
  function readScrollTop() {
    if (getMode() === "safari") {
      return document.body.scrollTop || 0;
    }
    return getScrollRoot().scrollTop || 0;
  }

  function writeScrollTop(value) {
    if (getMode() === "safari") {
      document.body.scrollTop = value;
      return;
    }
    getScrollRoot().scrollTop = value;
  }

  function getScrollHeight() {
    return Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight
    );
  }

  function getClientHeight() {
    return document.documentElement.clientHeight || window.innerHeight || 0;
  }

  global.ScrollManager = {
    setMode,
    getMode,
    getScrollRoot,
    readScrollTop,
    writeScrollTop,
    getScrollHeight,
    getClientHeight
  };
})(window);
