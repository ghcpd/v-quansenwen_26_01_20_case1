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

  function getScrollRoot() {
    return document.scrollingElement || document.documentElement || document.body;
  }

  // Adapter layer that simulates different browser behaviors.
  function readScrollTop() {
    const root = getScrollRoot();
    const docElTop = document.documentElement ? document.documentElement.scrollTop || 0 : 0;
    const bodyTop = document.body ? document.body.scrollTop || 0 : 0;

    if (root && root.scrollTop) {
      return root.scrollTop;
    }

    return Math.max(docElTop, bodyTop);
  }

  function writeScrollTop(value) {
    const root = getScrollRoot();

    if (root) {
      root.scrollTop = value;
    }

    if (document.documentElement && document.documentElement !== root) {
      document.documentElement.scrollTop = value;
    }

    if (document.body && document.body !== root) {
      document.body.scrollTop = value;
    }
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
