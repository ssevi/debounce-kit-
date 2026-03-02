/**
 * debounce-kit — debounce, throttle, and leading/trailing edge control
 * Zero dependencies, full TypeScript-friendly JSDoc
 */

/**
 * Debounce — delays execution until after `wait` ms of inactivity
 * @param {Function} fn
 * @param {number} wait — ms
 * @param {object} options
 * @param {boolean} options.leading  — fire on leading edge (default: false)
 * @param {boolean} options.trailing — fire on trailing edge (default: true)
 * @param {number}  options.maxWait  — max ms to wait before forced call
 */
export function debounce(fn, wait = 300, options = {}) {
  const { leading = false, trailing = true, maxWait } = options;
  let timer = null;
  let maxTimer = null;
  let lastArgs = null;
  let lastThis = null;
  let lastCallTime = null;

  function invoke() {
    if (lastArgs) {
      fn.apply(lastThis, lastArgs);
      lastArgs = lastThis = null;
    }
  }

  function debounced(...args) {
    lastArgs = args;
    lastThis = this;
    const now = Date.now();

    if (leading && !timer) invoke();

    clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      if (trailing) invoke();
      if (maxTimer) { clearTimeout(maxTimer); maxTimer = null; }
    }, wait);

    if (maxWait !== undefined) {
      if (!maxTimer) {
        maxTimer = setTimeout(() => {
          maxTimer = null;
          clearTimeout(timer);
          timer = null;
          invoke();
        }, maxWait);
      }
    }

    lastCallTime = now;
  }

  debounced.cancel = () => {
    clearTimeout(timer);
    clearTimeout(maxTimer);
    timer = maxTimer = lastArgs = lastThis = null;
  };

  debounced.flush = () => {
    clearTimeout(timer);
    clearTimeout(maxTimer);
    timer = maxTimer = null;
    invoke();
  };

  return debounced;
}

/**
 * Throttle — ensures fn is called at most once per `wait` ms
 * @param {Function} fn
 * @param {number} wait — ms
 * @param {object} options
 * @param {boolean} options.leading  — fire on leading edge (default: true)
 * @param {boolean} options.trailing — fire on trailing edge (default: true)
 */
export function throttle(fn, wait = 300, options = {}) {
  const { leading = true, trailing = true } = options;
  let lastTime = 0;
  let timer = null;
  let lastArgs = null;
  let lastThis = null;

  function invoke() {
    fn.apply(lastThis, lastArgs);
    lastTime = Date.now();
    lastArgs = lastThis = null;
  }

  function throttled(...args) {
    const now = Date.now();
    const remaining = wait - (now - lastTime);
    lastArgs = args;
    lastThis = this;

    if (remaining <= 0) {
      if (timer) { clearTimeout(timer); timer = null; }
      if (leading) invoke();
    } else if (trailing && !timer) {
      timer = setTimeout(() => {
        timer = null;
        invoke();
      }, remaining);
    }
  }

  throttled.cancel = () => {
    clearTimeout(timer);
    timer = lastArgs = lastThis = null;
    lastTime = 0;
  };

  return throttled;
}

/**
 * Once — ensures fn is called only once ever
 */
export function once(fn) {
  let called = false;
  let result;
  return function(...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

/**
 * RateLimit — allows fn to be called at most `limit` times per `interval` ms
 */
export function rateLimit(fn, limit = 5, interval = 1000) {
  const calls = [];
  return function(...args) {
    const now = Date.now();
    while (calls.length && calls[0] < now - interval) calls.shift();
    if (calls.length >= limit) {
      console.warn(`RateLimit: exceeded ${limit} calls per ${interval}ms`);
      return;
    }
    calls.push(now);
    return fn.apply(this, args);
  };
}
