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

  // Returns the correct scrolling element for the current browser mode.
  // Chrome-like: document.documentElement
  // Safari-like: document.body
  function getScrollRoot() {
    if (getMode() === "safari") {
      return document.body;
    }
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
