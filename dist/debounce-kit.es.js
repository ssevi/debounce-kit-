function h(r, i = 300, u = {}) {
  const { leading: t = !1, trailing: s = !0, maxWait: o } = u;
  let e = null, l = null, n = null, a = null;
  function c() {
    n && (r.apply(a, n), n = a = null);
  }
  function f(...m) {
    n = m, a = this, t && !e && c(), clearTimeout(e), e = setTimeout(() => {
      e = null, s && c(), l && (clearTimeout(l), l = null);
    }, i), o !== void 0 && (l || (l = setTimeout(() => {
      l = null, clearTimeout(e), e = null, c();
    }, o)));
  }
  return f.cancel = () => {
    clearTimeout(e), clearTimeout(l), e = l = n = a = null;
  }, f.flush = () => {
    clearTimeout(e), clearTimeout(l), e = l = null, c();
  }, f;
}
function d(r, i = 300, u = {}) {
  const { leading: t = !0, trailing: s = !0 } = u;
  let o = 0, e = null, l = null, n = null;
  function a() {
    r.apply(n, l), o = Date.now(), l = n = null;
  }
  function c(...f) {
    const m = Date.now(), T = i - (m - o);
    l = f, n = this, T <= 0 ? (e && (clearTimeout(e), e = null), t && a()) : s && !e && (e = setTimeout(() => {
      e = null, a();
    }, T));
  }
  return c.cancel = () => {
    clearTimeout(e), e = l = n = null, o = 0;
  }, c;
}
function p(r) {
  let i = !1, u;
  return function(...t) {
    return i || (i = !0, u = r.apply(this, t)), u;
  };
}
function g(r, i = 5, u = 1e3) {
  const t = [];
  return function(...s) {
    const o = Date.now();
    for (; t.length && t[0] < o - u; ) t.shift();
    if (t.length >= i) {
      console.warn(`RateLimit: exceeded ${i} calls per ${u}ms`);
      return;
    }
    return t.push(o), r.apply(this, s);
  };
}
export {
  h as debounce,
  p as once,
  g as rateLimit,
  d as throttle
};
