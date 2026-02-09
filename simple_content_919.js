
function se(r, t) {
  return t ? { ...r, ...t } : r;
}
function br(r) {
  return r instanceof Function ? r() : r;
}
var ci = class {
  constructor(t) {
    this.name = "action";
    this.name = t;
  }
};
function Bf(r, t) {
  t && t.name === void 0 && (t.name = br(r));
}
var Rg = class {
    constructor(t) {
      ((this.args = t),
        (this.checkCovered = !0),
        (this.threshold = 0.9),
        (this.maxWait = 5e3),
        (this.timeout = 12e4),
        (this.silence = !1));
    }
  },
  en = class {
    constructor(t, e, n) {
      this.relPoint = t;
      this.clickPoint = e;
      this.absBox = n;
    }
  },
  Da = class r {
    constructor(t, e, n, o, s, i, a = !1, l = "") {
      this.relX = t;
      this.relY = e;
      this.absBoxX = n;
      this.absBoxY = o;
      this.absBoxWidth = s;
      this.absBoxHeight = i;
      this.isValid = a;
      this.adName = l;
    }
    static fromClickCoords(t, e) {
      let n = new r(0, 0, 0, 0, 0, 0);
      if (t.clickPoint) {
        n.isValid = !0;
        let { relPoint: o, absBox: s } = t;
        (o && ((n.relX = o.x), (n.relY = o.y)),
          s &&
            ((n.absBoxX = s.x),
            (n.absBoxY = s.y),
            (n.absBoxWidth = s.width),
            (n.absBoxHeight = s.height)));
      }
      return ((n.adName = e), n);
    }
  };
var Dt;
((o) => {
  ((o.PAGE_LOADING_TIMEOUT = 12e4),
    (o.ESCAPE_PAGE_URLs = ["chrome-error://chromewebdata"]),
    (o.CLOSE_BTN_TEMPLATES = {}));
  let n;
  ((h) => (
    (h.unexpected_vignette = "\u5F02\u5E38\u8DF3\u8F6C\u53D1\u751F"),
    (h.has_detection = "\u8BC6\u522B\u51FA\u7684\u5750\u6807"),
    (h.detect_failed = "\u63D2\u9875\u5173\u95ED\u6309\u94AE\u8BC6\u522B"),
    (h.unexpected_landing = "\u5FFD\u7565\u70B9\u51FB\u4E8B\u4EF6\u8BB0\u5F55"),
    (h.catch_you = "\u5173\u95ED\u975E\u9884\u671F\u7684\u63D2\u9875"),
    (h.catch_you_result = "\u975E\u9884\u671F\u7684\u63D2\u9875\u5173\u95ED-"),
    (h.ad_click = "click ad iframe"),
    (h.ad_click_canceled = "click ad iframe failed"),
    (h.ad_click_coords = "ad click coords")
  ))((n = o.Log ||= {}));
})((Dt ||= {}));
function Az(r, t, e) {
  return Math.exp(-((r - t) ** 2) / (2 * e ** 2)) / (Math.sqrt(2 * Math.PI) * e);
}
var Lt;
((p) => {
  function r(m = 1) {
    let f = new Uint8Array(m);
    globalThis.crypto.getRandomValues(f);
    let h = [];
    for (let g of f.values()) h.push(g / 256);
    return h;
  }
  p.realRandom = r;
  function t() {
    return r(1)[0];
  }
  p.random = t;
  function e(m, f, h) {
    let g = new Uint8Array(h);
    globalThis.crypto.getRandomValues(g);
    let d = Math.ceil(m),
      x = Math.floor(f),
      y = [];
    for (let C of g.values()) y.push(Math.floor((C / 256) * (x - d) + d));
    return y;
  }
  p.randomInts = e;
  function n(m, f) {
    return e(m, f, 1)[0];
  }
  p.randomInt = n;
  function o(m = 3, f = 12) {
    if (m === 0) return 0;
    let h = 2 * (f - m),
      g = Math.floor(h / 2),
      d = 0,
      x = h,
      y = Array.from({ length: x - d }, ($, R) => d + R),
      C = Array.from(y, ($) => Az($, g, m)),
      w = [],
      T = 0;
    C.forEach(($, R) => {
      R >= g - m && ((T += $), w.push(parseFloat(T.toFixed(4))));
    });
    let E = Array.from({ length: x - (g - m) - d }, ($, R) => d + R);
    return p.choices(E, 1, { cumWeight: w })[0];
  }
  p.sigma_distribution_rand = o;
  function s(m, f) {
    let [h, g] = r(2),
      d = Math.sqrt(-2 * Math.log(h)) * Math.cos(2 * Math.PI * g);
    return m + d * f;
  }
  p.normalRandom = s;
  function i(m, f, h) {
    let g,
      d,
      x = 0;
    do if (((g = s(m.x, f.x)), (d = s(m.y, f.y)), x++ > 8)) return null;
    while (g < h.x || g > h.x + h.width || d < h.y || d > h.y + h.height);
    return { x: g, y: d };
  }
  function a(m, f) {
    if (f <= 1 || m.length <= 1) return m.slice();
    let h = m.slice(),
      g = Math.floor(f * 0.65) || 1;
    for (let d = 0; d < m.length; d += g) {
      let x = Math.min(d + f, m.length),
        y = h.slice(d, x);
      for (let C = y.length - 1; C > 0; C--) {
        if (p.random() < 0.3) continue;
        let w = Math.floor(p.random() * (C + 1));
        [y[C], y[w]] = [y[w], y[C]];
      }
      for (let C = d; C < x; C++) h[C] = y[C - d];
    }
    return h;
  }
  p.segmentShuffle = a;
  function l(m, f = !1) {
    f = t() < 0.03 ? !f : f;
    let h = H.get_visual_viewport(),
      { x: g, y: d, width: x, height: y } = m,
      C = f ? -1 : 1,
      w = [];
    if (m.width < h.width / 2)
      w = [
        {
          center: { x: g + x / 2 + x * C * 0.1, y: d + y / 2 },
          stdDevX: x * 0.15,
          stdDevY: y * 0.1,
          weight: 1,
        },
      ];
    else {
      let P = f ? g + x / 4 : g + (x * 3) / 4;
      y > h.height / 4
        ? (w = [
            {
              center: { x: P, y: d + (y * 2) / 3 },
              stdDevX: x * 0.13,
              stdDevY: y * 0.1,
              weight: 1,
            },
          ])
        : (w = [
            { center: { x: P, y: d + y / 2 }, stdDevX: x * 0.11, stdDevY: y * 0.1, weight: 1 },
          ]);
    }
    w.push({
      center: { x: g + x / 2, y: d + y / 2 },
      stdDevX: x * 0.5,
      stdDevY: y * 0.5,
      weight: 0.05,
    });
    let T = w.reduce((P, G) => P + G.weight, 0),
      E = t() * T,
      $ = 0,
      R = w[0];
    for (let P of w)
      if ((($ += P.weight), E < $)) {
        R = P;
        break;
      }
    return i(R.center, { x: R.stdDevX, y: R.stdDevY }, m);
  }
  p.heatMapCoord = l;
  function c(m, f, h) {
    let g = new Gt.Range(f).withBase(m.x),
      d = new Gt.Range(h).withBase(m.y);
    return { x: g.randomPick(), y: d.randomPick() };
  }
  p.nearbyPoint = c;
  function u(m, f, h) {
    let g = [],
      d = m.length;
    if (h)
      if (h.cumWeight) g = h.cumWeight;
      else if (h.weights)
        h.weights.forEach(function (w, T) {
          T === 0 ? g.push(w) : g.push(g[T - 1] + w);
        });
      else {
        let w = e(0, d, f);
        return Array(f)
          .fill(0)
          .map((T, E) => m[w[E]]);
      }
    else {
      let w = e(0, d, f);
      return Array(f)
        .fill(0)
        .map((T, E) => m[w[E]]);
    }
    let x = g[g.length - 1],
      y = [],
      C = r(f);
    for (let w = 0; w < f; w++) {
      let T = C[w] * x,
        E = _z(g, T);
      y.push(m[E]);
    }
    return y;
  }
  p.choices = u;
})((Lt ||= {}));
function _z(r, t) {
  let e = 0,
    n = r.length;
  for (; e < n; ) {
    let o = (e + n) >> 1;
    r[o] < t ? (e = o + 1) : (n = o);
  }
  return e;
}
function Fa(r) {
  let t = r || H.current_url();
  return ["#google_vignette", "#goog_game_inter", "#gam_interstitial"].some((n) => t.endsWith(n));
}
function _C(r, t = 120) {
  return r && r.length < t ? r : r && r.substring(0, t) + "...";
}
async function WI(r = 5e3, t) {
  return await Promise.race([
    t,
    new Promise((e, n) => {
      Au(r).then(() => n("timeout for promise"));
    }),
  ]);
}
async function HI() {
  try {
    return await window.navigator.userAgentData.getHighEntropyValues([
      "model",
      "platformVersion",
      "uaFullVersion",
    ]);
  } catch {}
  return {};
}
function kt(r, t = 2) {
  return t === 0 ? Math.floor(r) : Number(r.toFixed(t));
}
async function Au(r) {
  return new Promise((t, e) => {
    let n = setTimeout(() => {
      (t(), window.clearTimeout(n), _.debug(`sleep ${r}ms`));
    }, r);
  });
}
async function Zn(r) {
  let t = new Gt.Range(r).randomPick();
  return (await Au(t), _.debug(`randomSleep ${t}ms`), Promise.resolve(t));
}
function Ee(r, t = !1) {
  if (r instanceof Error) {
    let e = `${r.name}: ${r.message}`,
      n = r.stack;
    return (t && n && (e = n), e);
  }
  return String(r);
}
function $z(r, t) {
  return t instanceof Map ? { dataType: "Map", value: Array.from(t.entries()) } : t;
}
function $C(r, t) {
  if (t instanceof Map) {
    let e = {};
    for (let n of t.entries()) e[n[0]] = n[1];
    return e;
  } else return t;
}
function qI(r, t) {
  return typeof t == "object" && t !== null && t.dataType === "Map" ? new Map(t.value) : t;
}
var Gt;
((e) => {
  class r {
    constructor(o) {
      (o[0] > o[1] && (o = [o[1], o[0]]), (this.tuple = o));
    }
    range(o, s = 1) {
      let i = [];
      for (let a = o + this.tuple[0]; a <= o + this.tuple[1]; a += s) i.push(Number(a.toFixed(2)));
      return i;
    }
    withBase(o) {
      return new r([o + this.tuple[0], o + this.tuple[1]]);
    }
    withBasePercent(o) {
      return new r([o * (1 + this.tuple[0]), o * (1 + this.tuple[1])]);
    }
    randomPick() {
      return r.randomPick(this.tuple[0], this.tuple[1]);
    }
    static randomPick(o, s) {
      return (o > s && ([o, s] = [s, o]), Number((Lt.random() * (s - o) + o).toFixed(2)));
    }
    static randomPoint(o, s) {
      s = se({ x: 0, y: 0 }, s);
      let { x: i, y: a, width: l, height: c } = o;
      return (
        (i = i + l * s.x),
        (a = a + c * s.y),
        (l = l * (1 - 2 * s.x)),
        (c = c * (1 - 2 * s.y)),
        { x: r.randomPick(i, i + l), y: r.randomPick(a, a + c) }
      );
    }
  }
  e.Range = r;
  function t(n, o) {
    return JSON.stringify(n, o ? $z : $C);
  }
  e.customToString = t;
})((Gt ||= {}));
function RC(r, t) {
  return Math.sqrt(Math.pow(r, 2) + Math.pow(t, 2));
}
function zf(r, t = 20) {
  return r.length <= t ? r : r.substring(0, t) + "...";
}
function ss(r, t) {
  let e = Math.abs(r.x - t.x),
    n = Math.abs(r.y - t.y);
  return RC(e, n);
}
function KI(r, t, e) {
  return Math.atan2(-(t.y - r.y), t.x - r.x) * (180 / Math.PI);
}
function DC(r, t) {
  let e = Rz({ xa: r.x, ya: r.y, xb: t.x, yb: t.y });
  return [
    { x: e.xa, y: e.ya },
    { x: e.xb, y: e.yb },
  ];
}
function Rz(r, t = 180) {
  let e = { x: (r.xa + r.xb) / 2, y: (r.ya + r.yb) / 2 },
    n = { xa: r.xa - e.x, ya: r.ya - e.y, xb: r.xb - e.x, yb: r.yb - e.y },
    o = Dz(n, t);
  return { xa: o.xa + e.x, ya: o.ya + e.y, xb: o.xb + e.x, yb: o.yb + e.y };
}
function Dz(r, t) {
  let e = t * (Math.PI / 180),
    n = Math.cos(e),
    o = Math.sin(e),
    s = r.xa * n - r.ya * o,
    i = r.xa * o + r.ya * n,
    a = r.xb * n - r.yb * o,
    l = r.xb * o + r.yb * n;
  return { xa: s, ya: i, xb: a, yb: l };
}
var FC = class {
    constructor(t) {
      this.logger = t;
    }
    setConfig(t, e) {
      apicmob.setConfig(t, e);
    }
    getConfig() {
      return apicmob.getConfig();
    }
    debugLog(t) {
      apicmob.debugLog(t);
    }
    done(t) {
      apicmob.done(t);
    }
    touch(t, e) {
      let n = globalThis.devicePixelRatio,
        o = kt(t * n),
        s = kt(e * n);
      (_.reportInfo(
        `\u89E6\u53D1sdk\u70B9\u51FB: web\u5750\u6807 {${kt(t)},${kt(e)}}\uFF0C\u5C4F\u5E55\u5750\u6807 {${o},${s}} ${this.getRealTimeInfo()}`,
      ),
        apicmob.touch(o, s));
    }
    scroll(t, e, n) {
      let o = globalThis.devicePixelRatio,
        s = kt(t.x * o),
        i = kt(t.y * o),
        a = kt(e.x * o),
        l = kt(e.y * o),
        c = kt(ss({ x: s, y: i }, { x: a, y: l }), 2),
        u = kt(KI(t, e, screen.height), 2);
      (_.debug(
        `\u89E6\u53D1sdk\u6ED1\u52A8, ${kt(n)}ms: web\u5750\u6807 {[${kt(t.x)},${kt(t.y)}],[${kt(e.x)},${kt(e.y)}]}\uFF0C\u5C4F\u5E55\u5750\u6807 {[${s},${i}],[${a},${l}]; d:${c}, a:${u}} ${this.getRealTimeInfo()}`,
      ),
        apicmob.scroll(s, i, a, l, n));
    }
    screenshot() {
      let t = apicmob.screenshot() || "";
      return (t && !t.startsWith("data:image") && (t = "data:image/jpg;base64," + t), t);
    }
    fling(t, e, n) {
      let o = kt(t.x),
        s = kt(t.y);
      apicmob.fling(o, s, e, n);
    }
    getTime() {
      return apicmob.getTime();
    }
    setTime(t) {
      apicmob.setTime(kt(t + this.getTime(), 0));
    }
    getGAID() {
      return apicmob.getGAID();
    }
    detectCloseBtn() {
      try {
        let t = apicmob.detectCloseBtn();
        return t ? JSON.parse(t) : null;
      } catch {
        return null;
      }
    }
    getRealTimeInfo() {
      return `[\u5C4F\u5E55\u5BBD\u5EA6: ${kt(screen.width)}, \u5C4F\u5E55\u9AD8\u5EA6: ${kt(screen.height)}]`;
    }
    upload_log(t) {
      try {
        apicmob.upload_log(t);
      } catch {}
    }
    upload_event(t) {
      try {
        apicmob.upload_event(t);
      } catch {}
    }
    back() {
      try {
        apicmob.back();
      } catch {
        history.back();
      }
    }
  },
  Fz = new FC(_),
  pe = Fz;
var jI = "prod",
  Dg = class {
    constructor() {
      this.timeout = 2e3;
      this.polling = 1e3;
    }
  };
function ce(r) {
  if (!r) return "<null>";
  let t = r.tagName.toLowerCase(),
    { width: e, height: n } = r.getBoundingClientRect(),
    o = `[${e.toFixed(2)}x${n.toFixed(2)}]`;
  switch (t) {
    case "a":
      return `<a href=${r.href} ${o}>`;
    case "iframe":
      return `<iframe: id=${r.id} class=${r.classList} ${o}>`;
    case "img":
      return `<img src=${r.src} class=${r.classList} ${o}>`;
    default:
      let s = !!r.id,
        i = !r.classList.length;
      try {
        if (!i && !s) {
          if (r instanceof HTMLElement || r instanceof SVGElement) {
            let a = r.dataset;
            if (a) {
              let l = Object.keys(a)
                .map((c) => `d-${c}=${a[c]}`)
                .join(" ");
              return `<${t} ${l} ${o}>`;
            }
          }
          return `<${t} ${o}>`;
        }
      } catch {
        return `<${t} ${o}>`;
      }
      return `<${t} ${s ? `id=${r.id}` : ""} ${i ? `class=${r.classList}` : ""} ${o}>`;
  }
}
var Fg = class {
  constructor() {
    this.timeout = 0;
    this.failFast = !1;
    this.done = !0;
  }
};
var ui = class r {
  constructor() {}
  static createUserHabit() {
    let t = new r();
    return (
      (t.useLeft = Lt.random() < 0.1),
      (t.swipeDegree = new Gt.Range([0, 10]).randomPick()),
      (t.swipeStartY = new Gt.Range([0.6, 0.7]).randomPick()),
      (t.swipeStartX = new Gt.Range([0.6, 0.7]).randomPick()),
      t
    );
  }
};
var H;
((Ln) => {
  let r = [];
  class t {
    constructor() {
      this.clientWidth = 0;
      this.clientHeight = 0;
      this.htmlHeight = 0;
      this.scrollTop = 0;
      this.scrollLeft = 0;
    }
  }
  Ln.ShadowRootInfo = t;
  class e {
    constructor(V) {
      this.node = V;
      this.errorNumber = Number.MAX_VALUE;
      this.available = !0;
      ((!V.shadowRoot || V.shadowRoot.mode !== "open") &&
        ((this.available = !1), _.error(`shadowRoot not available, node: ${ce(V)}`)),
        (this.root = V.shadowRoot));
    }
    get_scroll_top(V) {
      return this.available
        ? ((V = V ?? Array.from(this.root.querySelectorAll("*"))),
          -V.reduce((Y, et) => Math.min(Y, et.getBoundingClientRect().top), 0))
        : this.errorNumber;
    }
    get_scroll_left(V) {
      return this.available
        ? ((V = V ?? Array.from(this.root.querySelectorAll("*"))),
          V.reduce((Y, et) => Math.min(Y, et.getBoundingClientRect().left), 0))
        : this.errorNumber;
    }
    pointAbsolutePosition(V) {
      let Y = this.get_scroll_top(),
        et = this.get_scroll_left();
      return { x: V.x + et, y: V.y + Y };
    }
    rectAbsolutePosition(V) {
      let Y = this.get_scroll_top(),
        et = this.get_scroll_left();
      return { x: V.x + et, y: V.y + Y, width: V.width, height: V.height };
    }
    get_html_height(V) {
      if (!this.available) return this.errorNumber;
      V = V ?? Array.from(this.root.querySelectorAll("*"));
      let Y = Math.min(...V.map((et) => et.getBoundingClientRect().top));
      return V.reduce((et, Ct) => Math.max(et, Ct.getBoundingClientRect().bottom - Y), 0);
    }
    getClientWidth(V) {
      return (
        (V = V ?? Array.from(this.root.querySelectorAll("*"))),
        V.reduce((Y, et) => Math.max(Y, et.getBoundingClientRect().width), 0)
      );
    }
    getInfo() {
      let V = Array.from(this.root.querySelectorAll("*"));
      return {
        htmlHeight: this.get_html_height(V),
        clientWidth: this.getClientWidth(V),
        scrollTop: this.get_scroll_top(V),
        scrollLeft: this.get_scroll_left(V),
      };
    }
    elementNotCoveredAtPoint(V, Y, et) {
      if (!this.available) return !0;
      let Ct = this.root.elementFromPoint(Y, et);
      return Ct ? YI(V, Ct) : !1;
    }
  }
  Ln.ShadowRootHelper = e;
  function n(U) {
    r.push(U);
  }
  Ln.addBackCallback = n;
  function o() {
    try {
      let U = performance.memory;
      return `${kt((U.usedJSHeapSize / U.totalJSHeapSize) * 100)}%`;
    } catch {
      return "-";
    }
  }
  Ln.jsMemoryUsage = o;
  function s(U, V) {
    let Y = V || new Dg();
    return (U && (U.timeout && (Y.timeout = U.timeout), U.polling && (Y.polling = U.polling)), Y);
  }
  Ln.defaultWaitOpts = s;
  function i() {
    return globalThis.devicePixelRatio;
  }
  ((Ln.getDpr = i),
    (Ln.maxScrollDistance = u().height / 4),
    (Ln.minScrollDistance = Ln.maxScrollDistance / 2));
  function c(U) {
    let [V, Y] = [globalThis.innerWidth, globalThis.innerHeight],
      et = { x: V / 2, y: Y / 2 },
      Ct = V * (3 / 8),
      at = Y / 4;
    return { x: U ? et.x - Ct : et.x, y: et.y, width: Ct, height: at };
  }
  Ln.scrollArea = c;
  function u() {
    let U = globalThis.visualViewport ?? {
      height: globalThis.innerHeight,
      width: globalThis.innerWidth,
      scale: 1,
    };
    return { width: U.width, height: U.height };
  }
  Ln.get_visual_viewport = u;
  function p(U) {
    return U.getBoundingClientRect();
  }
  Ln.get_dom_rect = p;
  function m() {
    let U = u();
    return window.scrollY || document.body.scrollHeight > U.height + 150
      ? window.scrollY
      : -Array.from(document.querySelectorAll("*")).reduce(
          (V, Y) => Math.min(V, Y.getBoundingClientRect().top),
          0,
        );
  }
  Ln.get_scroll_top = m;
  function f() {
    return document.body.scrollLeft || document.documentElement.scrollLeft;
  }
  Ln.get_scroll_left = f;
  function h(U) {
    let V = m(),
      Y = f();
    return { x: U.x + Y, y: U.y + V };
  }
  Ln.pointAbsolutePosition = h;
  function g(U) {
    let V = m(),
      Y = f();
    return { x: U.x + Y, y: U.y + V, width: U.width, height: U.height };
  }
  Ln.rectAbsolutePosition = g;
  function d() {
    let U = u();
    if (document.body.scrollHeight > U.height + 150) return document.body.scrollHeight;
    let V = Array.from(document.querySelectorAll("*")),
      Y = Math.min(...V.map((et) => et.getBoundingClientRect().top));
    return V.reduce((et, Ct) => Math.max(et, Ct.getBoundingClientRect().bottom - Y), 0);
  }
  Ln.get_html_height = d;
  function x(U, V, Y) {
    let et = document.elementFromPoint(V, Y);
    return et ? YI(U, et) : !1;
  }
  Ln.elementNotCoveredAtPoint = x;
  function y(U) {
    let V = U.getBoundingClientRect(),
      { height: Y } = Ln.get_visual_viewport();
    if (V.y > Y || V.bottom < 0) return 1;
    let et = V.x + V.width / 2,
      Ct = 0,
      at = x(U, et, V.top + Ct) ? 1 : 10,
      st = x(U, et, V.bottom - Ct) ? 1 : 10,
      It = V.height / 10,
      vt = [[et, V.y + Ct, at]];
    for (let oe = 1; oe < 10; oe++) {
      let Or = oe * It + V.y;
      vt.push([et, Or, 10]);
    }
    vt.push([et, V.bottom - Ct, st]);
    let ue = vt.filter((oe) => x(U, oe[0], oe[1])).reduce((oe, Or) => oe + Or[2], 0),
      xe = vt.reduce((oe, Or) => oe + Or[2], 0);
    return kt(1 - ue / xe);
  }
  Ln.elementCoveredPercent = y;
  function C(U) {
    if (!U) return 0;
    let V = U.getBoundingClientRect();
    if (V.width === 0 || V.height === 0) return 0;
    let { height: Y } = Ln.get_visual_viewport();
    if (V.top > Y || V.bottom < 0) return 0;
    let et = Math.max(0, V.top),
      Ct = Math.min(Y, V.bottom),
      at = V.x + V.width / 2,
      st = 20;
    (Ct - et) / Y < 0.3 && (st = 30);
    let It = (Ct - et) / st;
    if (It === 0) return 0;
    let vt = [[at, et]];
    for (let xo = 1; xo < st; xo++) {
      let Lr = xo * It + et;
      vt.push([at, Lr]);
    }
    vt.push([at, Ct]);
    let Ot = vt.filter((xo) => x(U, xo[0], xo[1])),
      ue = Number((V.height / It).toFixed(0)),
      xe = Number((Y / It).toFixed(0)),
      oe = Math.min(1, Ot.length / ue),
      Or = Math.min(1, Ot.length / xe);
    return kt(V.height > Y ? Or : oe);
  }
  Ln.elementVisiblePercent = C;
  function w() {
    return globalThis.location.href.replace(/\/$/g, "");
  }
  Ln.current_url = w;
  function T(U) {
    globalThis.location.replace(U);
  }
  Ln.open_url = T;
  function E() {
    for (let U of r)
      try {
        U();
      } catch {}
    globalThis.history.back();
  }
  Ln.back = E;
  function $(U, V, Y = 0.1, et = 1) {
    let Ct = U || pe.screenshot(),
      at = new Image();
    ((at.onload = () => {
      let st = document.createElement("canvas"),
        It = st.getContext("2d");
      ((st.width = at.width), (st.height = at.height * et), It.drawImage(at, 0, 0));
      let vt = st.toDataURL("image/jpeg", Y);
      _.info(`img: ${V}, ${vt}`);
    }),
      (at.src = Ct));
  }
  Ln.screenshot = $;
  async function R(U, V = !0, Y = 0.9, et = 5e3, Ct, at) {
    let st = new Jn.ElementHandler(U, at);
    return (
      _.debug(() => `scroll ele into view. ${JSON.stringify(Ke(U, null, !1))}`),
      st.scrollIntoView(V, Y, et, Ct)
    );
  }
  Ln.scrollIntoViewIfNeed = R;
  function L(U, V = !1, Y) {
    return new Jn.ElementHandler(document.body, Y).scroll(U, V);
  }
  Ln.justScroll = L;
  async function P(U, V = !0, Y = !1, et, Ct = !1) {
    let st = await new Jn.ElementHandler(U, et).clickablePoint(V, Ct);
    if (st) {
      if (Y) {
        let It = document.elementFromPoint(st.x, st.y);
        if (It && ns(It))
          return (_.info("clickElement: ad like element at point, " + ce(It)), null);
      }
      pe.touch(st.x, st.y);
    }
    return (_.info("node to click: ", ce(U), st ? `{${kt(st.x)},${kt(st.y)}}` : ""), st);
  }
  Ln.clickElement = P;
  function G(U) {
    try {
      U.click();
    } catch (V) {
      return (_.info("clickElementByApi error:", Ee(V)), !1);
    }
    return !0;
  }
  Ln.clickElementByApi = G;
  function W(U, V, Y = 5, et = 0.8) {
    let Ct = 0;
    for (let at = 0; at < Y; at++) {
      let st = Gt.Range.randomPoint(U),
        It = document.elementFromPoint(st.x, st.y);
      V(It) && Ct++;
    }
    return Ct / Y >= et;
  }
  Ln.isAdArea = W;
  async function q(U = 20) {
    function V(et) {
      return new Promise((Ct) => {
        let at = 0,
          st = () => {
            (at++, at < et ? Promise.resolve().then(st) : Ct());
          };
        Promise.resolve().then(st);
      });
    }
    let Y = performance ? performance.now() : Date.now();
    return (await V(U), (performance ? performance.now() : Date.now()) - Y);
  }
  Ln.microTaskDelay = q;
  function X(U, V) {
    let Y = u();
    if (Lt.random() < U)
      return Gt.Range.randomPoint(
        { x: 0, y: 0, width: Y.width, height: Y.height },
        { x: 0.1, y: 0.1 },
      );
    Y = V || Y;
    let et = { x: Y.width / 2, y: Y.height / 2 };
    return ((et = Lt.nearbyPoint(et, [-et.x / 4, et.x / 2], [-et.y / 4, et.y / 4])), et);
  }
  function K(U) {
    try {
      let V = U.parentElement?.parentElement;
      if (V)
        return ["googleQueryId", "anchorStatus", "anchorShown"].some((Y) => Y in V.dataset)
          ? V
          : null;
    } catch {}
    return null;
  }
  Ln.getAnchorAdInsElement = K;
  function tt(U) {
    try {
      let V = U.parentElement?.parentElement;
      if (V)
        return V.tagName === "INS" && "googleQueryId" in V.dataset && "vignetteLoaded" in V.dataset;
    } catch {}
    return !1;
  }
  Ln.isVignetteAd = tt;
  function nt(U, V = 0.4, Y = 0.02) {
    let [et] = Ve(V, Y);
    return et ? J(et, U) : null;
  }
  Ln.anchorClickPointFindBox = nt;
  function J(U, V) {
    if (Lt.random() < V) return Gt.Range.randomPoint(U, { x: 0.05, y: 0.05 });
    let Y = U.x + U.width / 2,
      et = new Gt.Range([Y - U.width / 4, Y + U.width / 4]).randomPick(),
      Ct = new Gt.Range([U.y, U.y + U.height]).randomPick();
    return { x: et, y: Ct };
  }
  function ot(U, V) {
    return Lt.random() < V
      ? Gt.Range.randomPoint(U, { x: 0.05, y: 0.05 })
      : {
          x: new Gt.Range([-U.width / 4, U.width / 4]).withBase(U.x + U.width / 2).randomPick(),
          y: new Gt.Range([-0.07, 0.07]).withBasePercent(U.y + U.height * 0.8).randomPick(),
        };
  }
  async function mt(U, V, Y = !1, et = !1, Ct = "", at = 0.4) {
    let st = new Jn.ElementHandler(U, V),
      It = !Y && !et,
      vt = await st.clickableBox(It),
      Ot;
    if (!vt && !Y && !et) return (_.info(`${ce(U)} no clickable box!`), new en());
    (vt
      ? (Ot = Lt.heatMapCoord(vt, V.useLeft))
      : et
        ? (Ot = vt ? J(vt, at) : nt(at))
        : Y
          ? (Ot = X(0.03, vt))
          : (Ot = ot(vt, at)),
      _.info("node to click: ", ce(U), Ot ? `{${kt(Ot.x)},${kt(Ot.y)}}` : ""));
    let ue = {
      clickPoint: Ot,
      absBox: vt ? g(vt) : null,
      relPoint: vt && Ot ? { x: Ot.x - vt.x, y: Ot.y - vt.y } : null,
    };
    return (
      Ot &&
        (_.info(Dt.Log.ad_click_coords + JSON.stringify(Da.fromClickCoords(ue, Ct))),
        pe.touch(Ot.x, Ot.y)),
      ue
    );
  }
  Ln.clickAdElement = mt;
  async function ft(U, V, Y = "") {
    if (!U.element) return (_.error(`ad ${U.name} no element!`), new en());
    let et = U.element,
      Ct = new Jn.ElementHandler(et, V),
      at = null,
      st = await Ct.clickableBox(!0);
    if (U.click_locator) {
      let vt = _s(et, U.click_locator.value);
      if ((_.info(`find ad click point by click_xpath: ${vt.length}`), vt.length)) {
        let Ot = [];
        for (let ue = 0; ue < vt.length; ue++) {
          let xe = Lt.randomInt(0, vt.length);
          if (Ot.includes(xe) || xe === vt.length) continue;
          Ot.push(xe);
          let oe = vt[xe].getBoundingClientRect();
          if (((at = Lt.heatMapCoord(oe, V.useLeft)), at)) {
            _.info(`ad click element box: ${bo(oe)}`);
            break;
          }
        }
      }
    }
    if (!at) {
      if (!st) return (_.info(`${ce(et)} no clickable box!`), new en());
      (_.info("point by hm"), (at = Lt.heatMapCoord(st, V.useLeft)));
    }
    _.info("node to click: ", ce(et), at ? `{${kt(at.x)},${kt(at.y)}}` : "");
    let It = {
      clickPoint: at,
      absBox: st ? g(st) : null,
      relPoint: st && at ? { x: at.x - st.x, y: at.y - st.y } : null,
    };
    return (
      at &&
        (_.info(Dt.Log.ad_click_coords + JSON.stringify(Da.fromClickCoords(It, Y))),
        pe.touch(at.x, at.y)),
      It
    );
  }
  Ln.clickAdElementWithoutIframe = ft;
  async function bt(U, V, Y = "") {
    let et = U.element,
      Ct = new e(et),
      at = null,
      st = null;
    if (U.click_locator) {
      let vt = rs(et, U.click_locator.value);
      if (
        (_.info(
          `find ad click point by click_xpath: ${vt.length}, ${vt.map((Ot) => ce(Ot)).join("; ")}`,
        ),
        (vt = vt.filter((Ot) => {
          let { width: ue, height: xe } = Ot.getBoundingClientRect();
          return ue > 0 && xe > 0;
        })),
        _.info(`elements after filter: ${vt.length}, ${vt.map((Ot) => ce(Ot)).join("; ")}`),
        vt.length)
      ) {
        let Ot = [];
        for (let ue = 0; ue < vt.length; ue++) {
          let xe = Lt.randomInt(0, vt.length);
          if (Ot.includes(xe) || xe === vt.length) continue;
          Ot.push(xe);
          let oe = vt[xe];
          _.info(`scroll into view element[${ue + 1}/${vt.length}]: ${ce(oe)}`);
          let Or = new Jn.ElementHandler(oe, V);
          if (
            (ne(oe) || (_.info("element not on vvp, scroll into view"), await Or.scrollIntoView()),
            (at = await Or.clickableBox()),
            at && ((st = Lt.heatMapCoord(at, V.useLeft)), st))
          ) {
            _.info(`ad click element box: ${bo(at)}`);
            break;
          }
        }
      }
    }
    if (!at && !st) {
      _.info("cant found click point, try random");
      let { height: vt, top: Ot } = et.getBoundingClientRect(),
        { height: ue } = u();
      if (vt > ue) {
        let xe = Lt.randomInt(100, 200);
        Ot < 0 && Math.abs(Ot) > 1.5 * ue && (xe *= -1);
        let oe = L(xe, !0, V);
        _.info(`click elements after scroll ${oe > 0 ? "up" : "down"} distance: ${oe}`);
      }
      ((at = await new Jn.ElementHandler(et).clickableBox(!1)),
        at &&
          ((st = Lt.heatMapCoord(at, V.useLeft)), st && _.info(`ad click element box: ${bo(at)}`)));
    }
    if (!st) {
      if (!at) return (_.info(`${ce(et)} no clickable box!`), new en());
      (_.info("point by hm"), (st = Lt.heatMapCoord(at, V.useLeft)));
    }
    _.info("node to click: ", ce(et), st ? `{${kt(st.x)},${kt(st.y)}}` : "");
    let It = {
      clickPoint: st,
      absBox: at ? Ct.rectAbsolutePosition(at) : null,
      relPoint: at && st ? { x: st.x - at.x, y: st.y - at.y } : null,
    };
    return (
      st &&
        (_.info(Dt.Log.ad_click_coords + JSON.stringify(Da.fromClickCoords(It, Y))),
        pe.touch(st.x, st.y)),
      It
    );
  }
  Ln.clickShadowRootAdElement = bt;
  async function gt(U, V, Y = "", et) {
    let { clickElements: Ct, clickBox: at } = et,
      st = null,
      It = null,
      vt = U.element,
      Ot = new e(vt),
      { width: ue, height: xe } = u(),
      oe = at || { x: 0, y: xe / 2, width: ue, height: xe / 2 },
      Or = () => {
        let Lr = Ht(3, oe, V.useLeft);
        Lr.length &&
          ((It = Lr[Lt.randomInt(0, Lr.length)]),
          (st = oe),
          _.info(`random point on box: ${bo(st)}, point: ${fn(It)}`));
      };
    if (!Ct.length) Or();
    else {
      (_.debug(`clickBox: ${bo(oe)}`),
        _.debug(`clickElements: ${Ct.length}, ${Ct.map((mn) => Ke(mn, null, !1)).join("; ")}`));
      let Lr = Ct.filter((mn) => {
        let {
          width: os,
          height: $s,
          left: $g,
          top: kC,
          right: NC,
          bottom: Ra,
        } = mn.getBoundingClientRect();
        return (
          os > 0 &&
          $s > 0 &&
          $g >= oe.x &&
          NC <= oe.x + oe.width &&
          kC >= oe.y &&
          Ra <= oe.y + oe.height
        );
      });
      _.debug(`clickElements in box: ${Lr.length}, ${Lr.map((mn) => Ke(mn, null, !1)).join("; ")}`);
      let yr = [];
      for (let mn = 0; mn < Lr.length; mn++) {
        let os = Lt.randomInt(0, Lr.length);
        if (yr.includes(os) || os === Lr.length) continue;
        yr.push(os);
        let $s = Lr[os];
        _.info(`toaster element[${mn + 1}/${P.length}]: ${ce($s)}`);
        let $g = new Jn.ElementHandler($s, V);
        if (!ne($s)) {
          _.info("element not on vvp, skip");
          continue;
        }
        if (((st = await $g.clickableBox()), st && ((It = Lt.heatMapCoord(st, V.useLeft)), It))) {
          ((vt = $s), _.info(`ad click element box: ${bo(st)}`));
          break;
        }
      }
    }
    if ((!st && !It && (_.info("cant found click point, try random"), Or()), !It)) {
      if (!st) return (_.info(`toaster ad ${U.name} no clickable box!`), new en());
      (_.info("point by hm"), (It = Lt.heatMapCoord(st, V.useLeft)));
    }
    _.info("node to click: ", ce(vt), It ? `{${kt(It.x)},${kt(It.y)}}` : "");
    let xo = {
      clickPoint: It,
      absBox: st ? Ot.rectAbsolutePosition(st) : null,
      relPoint: st && It ? { x: It.x - st.x, y: It.y - st.y } : null,
    };
    return (
      It &&
        (_.info(Dt.Log.ad_click_coords + JSON.stringify(Da.fromClickCoords(xo, Y))),
        pe.touch(It.x, It.y)),
      xo
    );
  }
  Ln.clickSwipeToasterAd = gt;
  function Tt(U) {
    let { height: V, width: Y } = u();
    return U.x > 0 && U.x < Y && U.y > 0 && U.y < V;
  }
  Ln.isPointInView = Tt;
  async function wt(U, V, Y = "", et = !1, Ct = 1) {
    let at = 10,
      st = 80,
      It = { x: 10, y: 5 };
    et && ((st = 50), (It.x = 15));
    let vt = Et(U, st, It, V);
    if (!vt.length) return (_.info(`${ce(U)} no clickable box!`), new en());
    let { height: Ot, width: ue } = u(),
      xe = 0;
    for (let oe = 0; oe < vt.length; oe++) {
      if (xe > at) {
        _.info(`click count exceed, ${xe}`);
        break;
      }
      let Or = vt[oe],
        { x: xo, y: Lr } = U.getBoundingClientRect(),
        yr = {
          clickPoint: { x: Or.x + xo, y: Or.y + Lr },
          absBox: g(U.getBoundingClientRect()),
          relPoint: Or,
        },
        mn = [],
        os = !1;
      for (;;) {
        let { x: kC, y: NC } = U.getBoundingClientRect(),
          Ra = { x: yr.relPoint.x + kC, y: yr.relPoint.y + NC };
        if (Tt(Ra)) {
          ((yr = { clickPoint: Ra, absBox: yr.absBox, relPoint: yr.relPoint }), (os = !0));
          break;
        }
        let wz = Ra.y < 0 ? 1.5 * st : Ot - 1.5 * st,
          EC = ss(Ra, { x: ue / 2, y: wz }),
          UI = (Ra.y < 0 ? -1 : 1) * EC;
        if (mn.slice(-2).every((vz) => vz === EC)) {
          _.debug(`scroll point to view failed, d: ${UI}`);
          break;
        }
        mn.push(EC);
        let Cz = L(UI, !0, V);
        _.info(`point ${fn(Ra)} not inView, scrolled ${Cz}`);
      }
      if (!os) continue;
      let $s = document.elementFromPoint(yr.clickPoint.x, yr.clickPoint.y);
      if (!U.isSameNode($s)) {
        _.info(`point: ${fn(yr.clickPoint)} not in node, top is: ${$s ? ce($s) : "empty"}, skip`);
        continue;
      }
      if (
        (_.info(
          "node to click: ",
          `[${oe + 1}/${vt.length}]`,
          ce(U),
          yr.clickPoint ? `{${kt(yr.clickPoint.x)},${kt(yr.clickPoint.y)}}` : "",
        ),
        et || _.info(Dt.Log.ad_click_coords + JSON.stringify(Da.fromClickCoords(yr, Y))),
        pe.touch(yr.clickPoint.x, yr.clickPoint.y),
        await Ge(() => document.readyState !== "complete", { timeout: 8e3, polling: 800 }))
      ) {
        _.info(`click ${fn(yr.clickPoint)} timeout, skip`);
        continue;
      }
      return yr;
    }
    return (_.info(`ad ${ce(U)} no clickable box!`), new en());
  }
  Ln.ClickSearchAdIframe = wt;
  function Et(U, V, Y, et) {
    let Ct = [],
      { height: at, width: st } = U.getBoundingClientRect();
    if (at === 0) return Ct;
    let It = Math.floor(at / V);
    (at < V || It === 0) && (It = 1);
    let vt = 0;
    for (let ue = 0; ue < It; ue++) {
      let xe = { x: Y.x, y: ue * V + (2 * ue + 1) * Y.y, width: st - 2 * Y.x, height: V - 2 * Y.y };
      if (((vt += xe.height + 2 * Y.y), vt > at)) break;
      let oe = ot(xe, 1);
      Ct.push(oe);
    }
    Ct.length && (Ct = Lt.segmentShuffle(Ct, 3));
    let Ot = Ke(U, null, !1);
    return (_.info(`maybeClickPoints, ele: ${JSON.stringify(Ot)}, point len: ${Ct.length}`), Ct);
  }
  function Vt(U) {
    let Y = { ...u(), x: 0, y: 0 },
      et = [];
    for (let Ct = 0; Ct < U; Ct++) et.push(Gt.Range.randomPoint(Y, { x: 0.1, y: 0.15 }));
    return et;
  }
  Ln.randomPoints = Vt;
  function Ht(U, V, Y = !1) {
    let et = u(),
      Ct = V || { ...et, x: 0, y: 0, width: et.width, height: et.height },
      at = [];
    for (let st = 0; st < U; st++)
      for (let It = 0; It < 5; It++) {
        let vt = Lt.heatMapCoord(Ct, Y);
        if (vt) {
          at.push(vt);
          break;
        }
      }
    return at;
  }
  Ln.randomPointsByHeatMap = Ht;
  function Ut(U) {
    return !(ze(U) || Mz(U));
  }
  Ln.isElementClickable = Ut;
  function ne(U) {
    let V = U.getBoundingClientRect(),
      Y = u();
    return Ut(U) && V.y >= 0 && V.bottom <= Y.height;
  }
  Ln.isElementOnVvp = ne;
  function le(U, V) {
    let Y = U.filter(V);
    if (!Y.length) return null;
    let et = Lt.randomInt(0, Y.length);
    return Y[et];
  }
  Ln.randomElement = le;
  function Re(U) {
    return le(U, Ut);
  }
  Ln.randomClickableLink = Re;
  function ze(U, V = 0.9) {
    let Y = U.getBoundingClientRect(),
      et = u();
    return Y.x + Y.width * V > et.width || Y.x + Y.width * (1 - V) < 0;
  }
  Ln.isHorizonHidden = ze;
  function Ke(U, V, Y = !0) {
    let et = U.getBoundingClientRect(),
      Ct = u(),
      at = {
        self: ce(U),
        vvp: [kt(Ct.width), kt(Ct.height), window.visualViewport?.scale || 1],
        rect: [kt(et.x), kt(et.y), kt(et.width), kt(et.height)],
        clickable: Ut(U),
        horizonHidden: ze(U),
        visiblePercent: C(U),
      };
    if (V) {
      at.p = fn(V);
      let st = document.elementFromPoint(V.x, V.y);
      st ? ((at.ele = ce(st)), (at.same = U.isSameNode(st))) : (at.ele = "<null>");
    }
    return (Y && _.info(`report: ${JSON.stringify(at)}`), at);
  }
  Ln.reportElement = Ke;
  function Ve(U = 0.4, V = 0.02) {
    let { width: Y, height: et } = u(),
      Ct = Y / 2,
      at = (Ot, ue) => {
        let xe = document.elementFromPoint(Ot, ue);
        return xe
          ? xe.tagName === "IFRAME"
            ? !!K(xe)
            : xe.tagName === "IFRAME" || xe.tagName === "INS"
          : !1;
      },
      st = Array.from({ length: Math.floor(U / V) })
        .fill(0)
        .map((Ot, ue) => ue * V * et),
      It = !0,
      vt = st.filter((Ot) => at(Ct, Ot));
    if ((vt.length && (vt = st.filter((Ot) => at(0, Ot))), !vt.length)) {
      It = !1;
      let Ot = st.reverse().map((ue, xe, oe) => ue + (et - oe[0]));
      ((vt = Ot.filter((ue) => at(Ct, ue))), vt.length && (vt = Ot.filter((ue) => at(0, ue))));
    }
    return vt.length
      ? [
          {
            x: 0,
            y: It ? 0 : vt[vt.length - 1],
            width: Y,
            height: Math.abs(vt[vt.length - 1] - vt[0]),
          },
          It,
        ]
      : [null, !1];
  }
  Ln.findAnchorAdBox = Ve;
  function De() {
    let [U, V] = Ve();
    if (!U) return (_.info("no anchor ad box or closed"), [null, !1]);
    let Y = document.elementFromPoint(U.x + U.width / 2, U.y + U.height / 2);
    if (!Y || !(Y instanceof HTMLIFrameElement))
      return (_.info(`center of anchor not iframe: ${ce(Y)}`), [null, !1]);
    let et = K(Y);
    return et ? [et, V] : (_.info("not anchor ad iframe"), [null, !1]);
  }
  Ln.getAnchorInsElement = De;
  async function ur(U) {
    let V, Y;
    if (U) ((V = U.getBoundingClientRect()), (Y = U));
    else {
      let [Lr] = De();
      if (!Lr) return [null, !1];
      ((V = Lr.getBoundingClientRect()), (Y = Lr));
    }
    let et = () => {
      if (Y && Y.tagName === "INS") {
        let Lr = ["anchorStatus", "anchorShown"].map((mn) => {
            let os = Y.dataset[mn] || "null";
            return `${mn}: ${os}`;
          }),
          yr = Y.getBoundingClientRect();
        _.info(
          `datasets: ${Lr.map((mn) => mn.replace("anchor", "").toLowerCase()).join("; ")}; y,t,b: ${kt(yr.y, 0)},${kt(yr.top, 0)},${kt(yr.bottom, 0)}, h: ${kt(yr.height, 0)}`,
        );
      }
    };
    et();
    let Ct = u(),
      at = () => (V.x <= 10 && V.y <= 10) || (V.left <= 10 && V.top <= 10),
      st = !1;
    ((at() || (V.bottom < Ct.height / 2 && V.top < Ct.height / 2)) && (st = !0),
      _.reportInfo(
        "---\u951A\u5B9A\u5E7F\u544A\u7684\u4F4D\u7F6E\u4FE1\u606F\u4E3A: " +
          JSON.stringify(V) +
          " |isTopAnchor: " +
          st,
      ));
    let It = { width: 80, height: 30 },
      vt = st ? V.bottom + It.height / 2 : V.y - It.height / 2,
      Ot = { x: It.width / 2, y: vt };
    Ot = Lt.nearbyPoint(Ot, [-It.width / 2, It.width / 2], [-It.height / 2, It.height / 2]);
    let ue = {
        x: 5,
        y: st ? V.bottom + 3 : V.y - It.height + 3,
        width: It.width - 5 - 5,
        height: It.height - 3 - 3,
      },
      xe = Lt.heatMapCoord(ue, !0);
    xe && (Ot = xe);
    let oe = document.elementFromPoint(Ot.x, Ot.y),
      Or = ` at ${fn(Ot)} ${Jn.pointInBox(ue, Ot) ? "in" : "out"} box ${bo(ue)}. insBox: ${bo(V)}, anchorY: ${vt}, onTop: ${st}`;
    if (!oe || !oe.classList.contains("grippy-host"))
      return (_.info(`close anchor canceled ${Or}`), [null, !1]);
    (_.info(`close anchor ${Or}`), pe.touch(Ot.x, Ot.y));
    let xo = await Ge(() => Y.dataset.anchorStatus === "dismissed", { timeout: 8e3, polling: 500 });
    return (et(), xo ? [Ot, !1] : [Ot, !0]);
  }
  Ln.closeAnchor = ur;
  async function Ge(U, V) {
    return (
      (V = se({ timeout: 5e3, polling: 1e3 }, V)),
      new Promise((Y, et) => {
        let Ct,
          at = 0,
          st = (It) => {
            at = window.setTimeout(() => {
              window.clearTimeout(at);
              try {
                if (U()) {
                  (window.clearTimeout(at), window.clearTimeout(Ct), Y(!1));
                  return;
                }
              } catch (vt) {
                (_.info("wait for error:" + Ee(vt)), Y(!1));
              }
              st(It);
            }, It);
          };
        (st(V.polling),
          (Ct = window.setTimeout(() => {
            (window.clearTimeout(at), Y(!0));
          }, V.timeout)));
      })
    );
  }
  Ln.waitForFunction = Ge;
  function rs(U, V = "") {
    let Y = [];
    if (!V || !U || !(U instanceof HTMLElement)) return Y;
    let et = U.shadowRoot;
    if (!et || et.mode !== "open") return Y;
    let Ct = V.replace(/｜/g, "|")
        .split("|")
        .map((st) => st.trim())
        .map((st) => (st.startsWith(".") ? st : `.${st}`))
        .join("|"),
      at = Array.from(et.childNodes);
    for (let st of at)
      try {
        let It = document.evaluate(Ct, st, null, XPathResult.ORDERED_NODE_ITERATOR_TYPE),
          vt;
        for (; (vt = It.iterateNext()); ) vt instanceof Element && Y.push(vt);
      } catch (It) {
        _.error(`xpathQueryAll_shadowRoot error: ${Ee(It)}`);
      }
    return Y;
  }
  Ln.xpathQueryAll_shadowRoot = rs;
  async function Hr(U, V) {
    let Y = s(V);
    await Ge(() => U(w()), Y);
  }
  Ln.waitForUrl = Hr;
  function _s(U, V = "", Y = -1) {
    let Ct = (U.ownerDocument || document).evaluate(
        V,
        U,
        null,
        XPathResult.ORDERED_NODE_ITERATOR_TYPE,
      ),
      at = Array(),
      st;
    for (
      ;
      (st = Ct.iterateNext()) && !(st instanceof Element && (at.push(st), Y && at.length === Y));

    );
    return (at.length, at);
  }
  Ln.xpathQuerySelectorAll = _s;
  async function Yn(U = 6e4, V = 12e4) {
    let Y = () => _.info("readyState:", document.readyState.charAt(0)),
      et = async (at, st) => Ge(() => document.readyState !== at, { timeout: st });
    return document.readyState === "complete" && (_.info("waiting jump"), await et("complete", U))
      ? Promise.resolve(!0)
      : (Y(), await et("loading", V), Y(), Promise.resolve(!1));
  }
  Ln.waitForLoading = Yn;
  function ns(U) {
    let V = !!U.dataset.googleQueryId,
      Y = U.ariaLabel === "Advertisement",
      et = U.id.startsWith("google_ads_iframe"),
      Ct = U.id.startsWith("aswift"),
      at = U.classList.contains("adsbygoogle"),
      st = U.dataset.type === "_mgwidget" && !!U.dataset.widgetId && !!U.shadowRoot;
    return et || Ct || V || Y || at || st;
  }
  function Ao() {
    let U = Array.from(document.querySelectorAll("iframe")),
      V = (et) => {
        let { width: Ct, height: at } = et.getBoundingClientRect();
        return Ct * at > 10;
      };
    return U.map((et) => {
      if (ns(et) && V(et)) return et;
      let Ct = et;
      for (let at of Bz(et)) {
        let st = at;
        if (st && ns(st) && V(st)) {
          Ct = at;
          break;
        }
      }
      return et.isSameNode(Ct) ? null : Ct;
    }).filter((et) => et !== null);
  }
  Ln.discoverPageAds = Ao;
})((H ||= {}));
function fn(r) {
  return `[${kt(r.x)}, ${kt(r.y)}]`;
}
function bo(r) {
  return `[${kt(r.x)}, ${kt(r.y)}, w:${kt(r.width)}, h:${kt(r.height)}]`;
}
var Jn;
((n) => {
  function r(o, s) {
    return s.x > o.x && s.x < o.x + o.width && s.y > o.y && s.y < o.y + o.height;
  }
  n.pointInBox = r;
  class t {
    constructor(s, i, a) {
      this.ele = s;
      if (!s.shadowRoot || s.shadowRoot.mode !== "open")
        throw new Error(`shadowRoot not available, ele: ${ce(s)}`);
      ((this.shadowRootHelper = new H.ShadowRootHelper(s)),
        (this.userHabit = a ?? ui.createUserHabit()),
        (this.element = s),
        (this.root = s.shadowRoot),
        (this.rootInfo = this.shadowRootHelper.getInfo()),
        (this.boxHeight = i ?? H.get_visual_viewport().height));
    }
    async clickableBox(s = !0, i) {
      let a = [...this.element.getClientRects()].map((p) => ({
          x: p.x,
          y: p.y,
          width: p.width,
          height: p.height,
        })),
        { documentWidth: l, documentHeight: c } = {
          documentWidth: this.rootInfo.clientWidth,
          documentHeight: i ?? this.boxHeight,
        };
      for (let p of a) ZI(p, l, c);
      let u = a.find((p) => p.width >= 1 && p.height >= 1);
      return (
        u ||
        (H.reportElement(this.element),
        s
          ? (_.info("retry after scroll"), this.clickableBox(!1))
          : (_.info("no box, no retry"), null))
      );
    }
    async clickablePoint(s = !0, i = !1) {
      let a = await this.clickableBox(s);
      return a
        ? i
          ? { x: a.x + a.width / 2, y: a.y + a.height / 2 }
          : Lt.heatMapCoord(a, this.userHabit.useLeft)
        : (_.info(`${ce(this.element)} no clickable box!`), null);
    }
    scroll(s, i = !1) {
      let a = s < 0;
      ((s = Math.abs(s)), _.debug(`scroll ${a ? "down" : "up"} distance: ${s}`));
      let l = { width: this.rootInfo.clientWidth, height: this.boxHeight },
        c = this.rootInfo.htmlHeight,
        u = s;
      i || (u = Gt.Range.randomPick(this.boxHeight * 0.2, Math.min(this.boxHeight * 0.3, s)));
      let p = c - (this.rootInfo.scrollTop + l.height);
      if ((a && (p = this.rootInfo.scrollTop), (u = Math.min(u, p)), u === 0))
        return (_.debug("\u53EF\u6ED1\u52A8\u8DDD\u79BB\u4E3A 0"), 0);
      _.debug("scroll distance: ", u);
      let m = this.userHabit.swipeDegree,
        f = new Gt.Range([-2, 2]).withBase(m).randomPick(),
        h = this.userHabit.swipeStartY * l.height,
        g = this.userHabit.swipeStartX * l.width,
        d = new Gt.Range([-0.01, 0.01]).withBasePercent(h).randomPick(),
        x = new Gt.Range([-0.01, 0.01]).withBasePercent(g).randomPick(),
        y = u * Math.tan((f * Math.PI) / 180),
        C = { x, y: d },
        w = { x: C.x + y, y: C.y - u },
        T = Gt.Range.randomPick(100, 500);
      if (a) {
        let R = DC(C, w);
        ((C = R[0]), (w = R[1]));
      }
      _.debug("scroll, point: ", fn(C), fn(w), T);
      let E = { x: ((C.x / l.width) * 100).toFixed(2), y: ((C.y / l.height) * 100).toFixed(2) },
        $ = { x: ((w.x / l.width) * 100).toFixed(2), y: ((w.y / l.height) * 100).toFixed(2) };
      return (
        _.debug("scroll, point percent: ", JSON.stringify(E), JSON.stringify($)),
        pe.scroll(C, w, T),
        a ? -u : u
      );
    }
  }
  n.ShadowRootElementHandler = t;
  class e {
    constructor(s, i) {
      ((this.element = s),
        i === void 0 ? (this.userHabit = ui.createUserHabit()) : (this.userHabit = i));
    }
    async clickablePoint(s = !0, i = !1) {
      if (s) {
        let l = await this.scrollIntoView();
        _.info("scroll before click: " + JSON.stringify(l));
      }
      let a = await this.clickableBox(s);
      return a
        ? i
          ? { x: a.x + a.width / 2, y: a.y + a.height / 2 }
          : Lt.heatMapCoord(a, this.userHabit.useLeft)
        : (_.info(`${ce(this.element)} no clickable box!`), null);
    }
    distanceToViewport(s = 0.9) {
      return Pz(this.element, s);
    }
    async scrollIntoView(s = !0, i = 0.9, a = 5e3, l = 12e4) {
      let { height: c } = this.element.getBoundingClientRect(),
        u = new Fg(),
        p = !1,
        m = !1,
        f = setTimeout(() => {
          p = !0;
        }, l),
        h = [],
        g = 100,
        d = 0,
        x = 0,
        y = 0;
      for (;;) {
        if (p || m) {
          _.debug(`break scroll, timeout: ${p}, ff: ${m}`);
          break;
        }
        if (Fa()) {
          (_.debug(
            "\u6ED1\u52A8\u65F6\u88AB\u63D2\u9875\u906E\u6321\uFF0C\u505C\u6B62\u6ED1\u52A8",
          ),
            (m = !0));
          break;
        }
        if (((y = this.distanceToViewport(i)), y === 0))
          if ((_.debug("distance to viewport, 0"), s)) {
            let $ = H.elementVisiblePercent(this.element);
            if ((_.debug("scroll, ele vis%: " + kt($, 2)), $ < i)) {
              if ($ === g && d > 1) {
                _.debug("break scroll, vis:" + $);
                break;
              }
              ((g = $), d++);
              let R = new Gt.Range([-0.05, 0.15]).withBasePercent(H.minScrollDistance).randomPick();
              ((y = x < 0 ? -R : R),
                _.debug(
                  `\u5143\u7D20\u88AB\u906E\u6321 ${kt((1 - $) * 100)}%\uFF0C\u518D\u6ED1\u52A8 ${y}`,
                ));
            } else break;
          } else {
            _.debug("scroll, no check covered");
            break;
          }
        _.debug("distance: ", y);
        let C = this.scroll(y);
        h.push([kt(y, 1), kt(C, 1)]);
        let w = h.slice(-3),
          T = w.length > 3 && w.every(([$]) => $ === w[0][0]);
        if (C == 0 || T) {
          (_.info(
            `\u6ED1\u52A8\u8DDD\u79BB\u4E3A ${C} \u6216\u8FDE\u7EED\u4E09\u6B21\u6ED1\u52A8\u8DDD\u79BB\u4E00\u6837\uFF0C\u63D0\u524D\u7ED3\u675F`,
          ),
            (m = !0));
          break;
        }
        let E = Math.abs(y) < c * 0.2;
        (E && _.debug("scroll faster, d: " + kt(y, 2)),
          await (E ? Zn([1e3, 3e3]) : Zn([3e3, a])),
          (x = y));
      }
      return (
        clearTimeout(f),
        (p || m) &&
          (m
            ? (u.failFast = !0)
            : (_.fatal(
                `\u5C06 ${ce(this.element)} \u6ED1\u52A8\u5230\u89C6\u53E3\u8D85\u65F6, ${h.length}, [${h.join("; ")}]`,
              ),
              (u.timeout = l))),
        (u.done = !(u.failFast || u.timeout)),
        Promise.resolve(u)
      );
    }
    fling(s, i, a = !0) {
      if (i === 0) return;
      let l = s.swipeDegree,
        c = new Gt.Range([l - 2, l + 2]).randomPick(),
        u = s.swipeStartY,
        p = s.swipeStartX,
        m = new Gt.Range([u - 0.01, u + 0.01]).randomPick(),
        f = new Gt.Range([p - 0.01, p + 0.01]).randomPick(),
        h = H.get_visual_viewport(),
        d = H.get_html_height() - (H.get_scroll_top() + h.height),
        x = 2;
      ((d / h.height < 2 || Math.abs(i) / h.height < 2) && (x = 1),
        pe.fling({ x: f, y: m }, Lz(c, a, !1), x));
    }
    scroll(s, i = !1) {
      let a = s < 0;
      ((s = Math.abs(s)), _.debug(`scroll ${a ? "down" : "up"} distance: ${s}`));
      let l = H.get_visual_viewport(),
        c = H.get_html_height(),
        u = s;
      i || (u = Gt.Range.randomPick(H.minScrollDistance, Math.min(H.maxScrollDistance, s)));
      let p = c - (H.get_scroll_top() + l.height);
      if ((a && (p = H.get_scroll_top()), (u = Math.min(u, p)), u === 0))
        return (_.debug("\u53EF\u6ED1\u52A8\u8DDD\u79BB\u4E3A 0"), 0);
      _.debug("scroll distance: ", u);
      let m = this.userHabit.swipeDegree,
        f = new Gt.Range([-2, 2]).withBase(m).randomPick(),
        h = this.userHabit.swipeStartY * l.height,
        g = this.userHabit.swipeStartX * l.width,
        d = new Gt.Range([-0.01, 0.01]).withBasePercent(h).randomPick(),
        x = new Gt.Range([-0.01, 0.01]).withBasePercent(g).randomPick(),
        y = u * Math.tan((f * Math.PI) / 180),
        C = { x, y: d },
        w = { x: C.x + y, y: C.y - u },
        T = Gt.Range.randomPick(100, 500);
      if (a) {
        let E = DC(C, w);
        ((C = E[0]), (w = E[1]));
      }
      return (_.debug("scroll up, point: ", fn(C), fn(w), T), pe.scroll(C, w, T), a ? -u : u);
    }
    async scrollUp(s) {
      ((s = Math.abs(s)), _.debug("scroll up distance: ", s));
      let i = H.get_visual_viewport(),
        a = H.get_html_height(),
        l = Gt.Range.randomPick(H.minScrollDistance, Math.min(H.maxScrollDistance, s)),
        c = a - (H.get_scroll_top() + i.height);
      if (((l = Math.min(l, c)), s === 0)) return;
      _.debug("scroll up: ", l);
      let u = this.userHabit.swipeDegree,
        p = new Gt.Range([u - 2, u + 2]).randomPick(),
        m = this.userHabit.swipeStartY,
        f = this.userHabit.swipeStartX,
        h = new Gt.Range([m - 0.01, m + 0.01]).randomPick(),
        g = new Gt.Range([f - 0.01, f + 0.01]).randomPick(),
        d = l * Math.tan((p * Math.PI) / 180),
        x = { x: g * i.width, y: h * i.height },
        y = { x: x.x + d, y: x.y - l },
        C = Gt.Range.randomPick(100, 500);
      (_.debug("scroll up, point: ", fn(x), fn(y), C), pe.scroll(x, y, C));
    }
    async scrollDown(s) {
      ((s = Math.abs(s)), _.debug("scroll down distance: ", s));
      let i = Gt.Range.randomPick(H.minScrollDistance, Math.min(H.maxScrollDistance, s)),
        a = H.get_scroll_top();
      if (((i = Math.min(i, a)), s === 0)) return;
      _.debug("scroll down: ", i);
      let l = this.userHabit.swipeDegree,
        c = new Gt.Range([l - 2, l + 2]).randomPick(),
        u = this.userHabit.swipeStartY,
        p = this.userHabit.swipeStartX,
        m = new Gt.Range([u - 0.01, u + 0.01]).randomPick(),
        f = new Gt.Range([p - 0.01, p + 0.01]).randomPick(),
        h = i * Math.tan((c * Math.PI) / 180),
        g = H.get_visual_viewport(),
        d = { x: f * g.width, y: m * g.height },
        x = { x: d.x + h, y: d.y - i },
        y = Gt.Range.randomPick(100, 500);
      (_.debug("scroll down, point: ", fn(x), fn(d), y), pe.scroll(x, d, y));
    }
    async clickableBox(s = !0) {
      let i = [...this.element.getClientRects()].map((l) => ({
        x: l.x,
        y: l.y,
        width: l.width,
        height: l.height,
      }));
      Oz(document, i);
      let a = i.find((l) => l.width >= 1 && l.height >= 1);
      return (
        a ||
        (H.reportElement(this.element),
        s
          ? (_.info("retry after scroll"),
            await this.scrollIntoView(!0, 0.7),
            this.clickableBox(!1))
          : (_.info("no box, no retry"), null))
      );
    }
    async isIntersectingViewport(s = 1) {
      let i = await this.intersectingViewportRate();
      return s === 1 ? i === 1 : i > s;
    }
    async intersectingViewportRate() {
      let s = this.#t(),
        a = ((s && s.#e()) ?? this).element;
      return await new Promise((c) => {
        let u = new IntersectionObserver((p) => {
          (c(p[0].intersectionRatio), u.disconnect());
        });
        u.observe(a);
      });
    }
    #t() {
      return this.element instanceof SVGElement ? this : null;
    }
    #e() {
      return this.element instanceof SVGSVGElement ? this.element : this.element.ownerSVGElement;
    }
    boundingBox() {
      let s = this.element;
      if (!(s instanceof Element) || s.getClientRects().length === 0) return null;
      let i = s.getBoundingClientRect(),
        a = { x: i.x, y: i.y, width: i.width, height: i.height };
      if (!a) return null;
      let l = this.#r();
      return l ? { x: a.x + l.x, y: a.y + l.y, height: a.height, width: a.width } : null;
    }
    #r() {
      let s = { x: 0, y: 0 },
        i = this.element.getBoundingClientRect(),
        a = globalThis.getComputedStyle(this.element),
        l = {
          left: i.left + parseInt(a.paddingLeft, 10) + parseInt(a.borderLeftWidth, 10),
          top: i.top + parseInt(a.paddingTop, 10) + parseInt(a.borderTopWidth, 10),
        };
      return ((s.x += l.left), (s.y += l.top), s);
    }
  }
  n.ElementHandler = e;
})((Jn ||= {}));
function ZI(r, t, e) {
  ((r.width = Math.max(r.x >= 0 ? Math.min(t - r.x, r.width) : Math.min(t, r.width + r.x), 0)),
    (r.height = Math.max(r.y >= 0 ? Math.min(e - r.y, r.height) : Math.min(e, r.height + r.y), 0)));
}
function Oz(r, t) {
  let { documentWidth: e, documentHeight: n } = {
    documentWidth: r.documentElement.clientWidth,
    documentHeight: r.documentElement.clientHeight,
  };
  for (let o of t) ZI(o, e, n);
}
function Lz(r, t = !0, e) {
  let n;
  return (e ? (n = 90 + r) : (n = 90 - r), t || (n += 180), n);
}
function XI(r, t) {
  let e = r.parentElement;
  if (e) {
    if (e.isSameNode(t) || [...e.children].some((s) => s.isEqualNode(t) || s.contains(t)))
      return !0;
  } else {
    let n = r;
    for (; (n = n.previousElementSibling) !== null; )
      if (n.isEqualNode(t) || n.contains(t)) return !0;
    let o = r;
    for (; (o = o.nextElementSibling) !== null; ) if (o.isEqualNode(t) || o.contains(t)) return !0;
  }
  return !1;
}
function YI(r, t) {
  if (r.isEqualNode(t) || r.contains(t) || XI(r, t)) return !0;
  {
    let n = r.parentElement;
    if (n && XI(n, t)) return !0;
  }
  return !1;
}
function Pz(r, t = 0.9) {
  let { height: e, y: n, top: o, bottom: s } = r.getBoundingClientRect(),
    { height: i } = H.get_visual_viewport();
  if (e < i) {
    let a = -(1 - t) * e,
      l = i - e * t;
    return n < a ? n + (1 - t) * e : n > l ? n - (i - e * t) : 0;
  } else {
    if (o > i) return o - i + i * t;
    if (s < 0) return -1 * (-s + i * t);
    if (o < 0 && s > i) return 0;
    if (o < 0) {
      let a = i * t;
      return s >= a ? 0 : -1 * (a - s);
    } else if (s > i) {
      let a = i * (1 - t);
      return o <= a ? 0 : o - a;
    } else return 0;
  }
}
function Mz(r) {
  if (!r || !r.ownerDocument) return !0;
  let t = document.body,
    e = 0.5;
  try {
    if (t && t.isSameNode(r)) return !1;
    let n = window.getComputedStyle(r),
      o = parseFloat(n.opacity);
    if (n.display === "none" || ["hidden", "collapse"].includes(n.visibility) || isNaN(o) || o <= 0)
      return !0;
    let s = r.getBoundingClientRect();
    if (!s || s.width < e || s.height < e) return !0;
  } catch (n) {
    return (_.info("isDisplayNone error: ", Ee(n)), !0);
  }
  return !1;
}
function* Bz(r) {
  let t = r;
  for (; t && !t.isSameNode(document.body); ) (yield t, (t = t.parentElement));
  return null;
}
var vr = class {
  constructor(t) {
    this.ad = t;
    this.lastUrl = H.current_url();
  }
};
var is = class extends vr {
    constructor(e) {
      super();
      this.max_times = 0;
      this.current_times = 0;
      this.fastBounce = !1;
      this.adPvCount = 0;
      this.clickMode = 0;
      ((this.pageView = e.pageView), (this.ad = e.ad));
    }
  },
  _u = class extends vr {
    constructor() {
      super();
    }
  },
  Og = class extends vr {
    constructor(e = 5) {
      super();
      this.maxBackTimes = e;
      this.currentBackTimes = 0;
    }
  };
var Fe;
((i) => {
  class r {
    constructor(l = "BaseAgent") {
      this.nextAgent = "BaseAgent";
      this.nextAgentArgs = new vr();
      this._lastAgent = "";
      this._lastAgentArgs = new vr();
      this.reopenSiteUrl = !1;
      this.in_site_jump = !1;
      this.waitHibernate = !1;
      this.sup_ad_name = "";
      this.isUnexpectedPage = !1;
      this.loggers = [];
      this.reportLoggers = [];
      this.logSeq = 0;
      this.lastReportedOffset = -1;
      this.isFirstInit = !1;
      this.route = [];
      this.pendingErrorScreenshot = "";
      (this.stage === void 0 && (this.stage = new t()), (this.nextAgent = l));
    }
  }
  i.AgentStates = r;
  class t {
    constructor() {
      this.pv = 0;
      this.impression = 0;
      this.impressions = {};
      this.click = 0;
      this.clicks = {};
      this.feedImpressions = {};
      this.feedClicks = {};
      this.reason = "";
      this.cost = 0;
      this.role = "sdk";
      this.gaid = "";
      this.trace = [];
      this.sup_success = !1;
      this.need_sup_count = 0;
      this.likely_ads = {};
    }
  }
  i.Stages = t;
  let e;
  ((h) => (
    (h.ZERO = "zero"),
    (h.SUPER_LOW = "super_low"),
    (h.LOW = "low"),
    (h.MIDDLE = "middle"),
    (h.HIGH = "high"),
    (h.SUPER_HIGH = "super_high"),
    (h.EXTREMELY_HIGH = "extremely_high")
  ))((e = i.ActionLevel ||= {}));
  function n(a, l = 1) {
    let c = ["zero", "super_low", "low", "middle", "high", "super_high", "extremely_high"];
    if (l === 0) return a;
    let u = c.indexOf(a);
    return u === -1 ? a : c[u + l] || (l > 0 ? "extremely_high" : "zero");
  }
  i.nextActionLevel = n;
  function o(a) {
    return (
      { zero: 0, super_low: 1, low: 2, middle: 3, high: 4, super_high: 5, extremely_high: 6 }[a] ||
      4
    );
  }
  i.getLevelSigmaValue = o;
  let s;
  ((u) => ((u.ZERO = "zero"), (u.GAME = "game"), (u.NEWS = "news")))(
    (s = i.OfferContentType ||= {}),
  );
})((Fe ||= {}));
var yt;
((h) => {
  class r {
    constructor() {
      this.type = "web_adx";
      this.offer = new t();
      this.pages = [];
      this.region = "";
      this.skip_click = !1;
      this.is_sup = !1;
      this.fast_bounce = !1;
      this.pv = 1;
      this.interstitial_ad_compensation = 0;
      this.ad_box_wide_ctr = 0.2;
      this.ad_page_click = !1;
      this.ad_page_bounce_rate = 0.5;
      this.max_wait = 5e3;
      this.random_swipe = !1;
      this.remove_cookie_dialog = !1;
      this.anchor_close_ctr = 0;
      this.discover_new_ad = 0.005;
      this.cookie_confirm_xpaths = [];
      this.random_swipe_level = Fe.ActionLevel.HIGH;
      this.content_type = Fe.OfferContentType.ZERO;
      this.log_level = "info";
      this.interval = 3e3;
      this.show_env = !1;
      this.tfjs = !0;
      this.save_img = !1;
      this.sdk_detect = !1;
      this.send_request_url = "";
      this.keywords = [];
      this.referrer = "";
      this.js_jump_dst_url = "";
      this.onceKeys = [];
    }
    static fromString(d) {
      if (d == "") return new r();
      let x = JSON.parse(d, qI);
      return (
        (x = se(new r(), x)),
        x.agentStates === void 0 && (x.agentStates = new Fe.AgentStates(x.type)),
        x.userHabit === void 0 && (x.userHabit = ui.createUserHabit()),
        x.max_wait < 600 && (x.max_wait *= 1e3),
        x.pages.some((y) => y.ads.some((C) => C.format === "floating")) && (x.random_swipe = !1),
        (x.agentStates.waitHibernate = !1),
        x
      );
    }
  }
  h.Setting = r;
  class t {
    constructor() {
      this.offer_id = "";
      this.job_id = "";
      this.site_url = "";
    }
  }
  h.OfferConf = t;
  class e {
    constructor() {
      this.ctr = 0;
      this.name = "";
      this.format = "banner";
      this.default_in_viewport = !1;
      this.refreshing = !1;
      this.covered = !1;
      this.visible_threshold = 0.9;
      this.container_xpath = "";
      this.expand_rate = 0;
      this.toaster_children_xpath = "";
    }
  }
  h.AdConf = e;
  let n;
  ((W) => (
    (W.BANNER = "banner"),
    (W.ANCHOR_BANNER = "anchor_banner"),
    (W.LAZY_BANNER = "lazy_banner"),
    (W.LAZY_ANCHOR = "lazy_anchor"),
    (W.INTERSTITIAL = "interstitial"),
    (W.FLOATING = "floating"),
    (W.REWARD = "reward"),
    (W.SWIPER_UP_TOASTER = "swiper_up_toaster"),
    (W.NEXT_UP_LAZY_ANCHOR = "next_up_lazy_anchor"),
    (W.GOOGLE_SEARCH_FEED = "google_search_feed"),
    (W.SEARCH_FEED_WITHOUT_IFRAME = "search_feed_without_iframe"),
    (W.SEARCH_WITH_IFRAME = "search_with_iframe"),
    (W.SEARCH_WITHOUT_IFRAME = "search_without_iframe")
  ))((n = h.AdFormat ||= {}));
  let o;
  ((L) => (
    (L.WEB_ADX = "web_adx"),
    (L.WEB_ADSENSE = "web_adsense"),
    (L.SEARCH_AFD = "search_afd"),
    (L.SEARCH_AFS = "search_afs"),
    (L.SEARCH_BING = "search_bing"),
    (L.SEARCH_GGRSOC = "search_ggrsoc"),
    (L.SEARCH_YHRSOC = "search_yhrsoc"),
    (L.SEARCH_YAHOO = "search_yahoo"),
    (L.WEB_TABOOLA = "web_taboola"),
    (L.WEB_MGID = "web_mgid")
  ))((o = h.OfferType ||= {}));
  function s(g) {
    return (
      [
        "search_afd",
        "search_afs",
        "search_bing",
        "search_ggrsoc",
        "search_yahoo",
        "search_yhrsoc",
      ].some((d) => d === g) || g.includes("search_")
    );
  }
  h.isSearchOffer = s;
  function i(g) {
    return ["anchor_banner", "interstitial", "floating", "lazy_anchor"].some((d) => d === g);
  }
  h.isStaticAd = i;
  function a(g) {
    return ["lazy_anchor", "lazy_banner", "swiper_up_toaster", "next_up_lazy_anchor"].some(
      (d) => d === g,
    );
  }
  h.isLazyAd = a;
  function l(g) {
    return ["lazy_anchor", "anchor_banner"].some((d) => d === g);
  }
  h.isAnchorAd = l;
  function c(g) {
    return ["search_without_iframe", "search_feed_without_iframe"].some((d) => d === g);
  }
  h.isWithoutIframeAd = c;
  class u {
    constructor() {
      this.pageKey = "";
      this.ads = [];
      this.xpath = "";
      this.pattern = "";
    }
  }
  h.PageSetting = u;
  class p {
    constructor() {
      this.rate = 0;
      this.xpath = "";
      this.after_find_ads = !1;
    }
  }
  h.EarlyClickConf = p;
  class m {
    constructor() {
      this.ctr = 0;
    }
  }
  h.Triggers = m;
  class f {
    constructor(d, ...x) {
      this.funcStr = d;
      try {
        this.func = new Function(x, d);
      } catch (y) {
        _.error("create fn from string error: ", Ee(y, !1));
      }
    }
    safeCall(...d) {
      let x = !1;
      if (this.func)
        try {
          (this.func(...d), (x = !0));
        } catch (y) {
          _.error("error in life cycle func: ", Ee(y, !1));
        }
      else _.error("func is empty, no call");
      return x;
    }
  }
  h.LifeCycleFunc = f;
})((yt ||= {}));
var je;
((f) => {
  class r {
    constructor(g, d, x, y) {
      this.adUrl = "";
      this.default_in_viewport = !1;
      this.refreshing = !1;
      this.nested_locators = [];
      this.click_locator = null;
      this.nested_xpaths = [];
      this.covered = !1;
      this.confirmed_click_locator = null;
      this.confirmed_cancel_locator = null;
      this.close_locator = null;
      this.container_locator = null;
      this.expand_locator = null;
      this.toaster_children_locator = null;
      ((this.name = g), (this.locator = d), (this.format = x), (this.ctr = y));
    }
  }
  f.Ad = r;
  class t {
    constructor() {
      this.pv = 1;
      this.url = "";
      this.ads = new Map();
      this.in_site_jump = !1;
    }
    set_elements(...g) {
      let d = new Map(),
        x;
      (g.forEach((y) => {
        y instanceof r ? d.set(y.locator, y) : y instanceof n && (x = y);
      }),
        (this.locator = x),
        this.locator || (this.locator = new n("xpath", "//nothing_todo_with_this")),
        (this.ads = d));
    }
    toString() {
      return JSON.stringify(this, $C);
    }
  }
  f.PageView = t;
  class e {
    constructor(g) {
      this.fast_bounce = !1;
      this.page_views = [];
      this.page_views = g;
    }
  }
  f.UserView = e;
  class n {
    constructor(g = "xpath", d = "") {
      this.by = "xpath";
      this.value = "";
      ((this.by = g), (this.value = d));
    }
    toString() {
      return `${this.by}: ${this.value}`;
    }
    merge(...g) {
      if (g.length == 0 || this.by !== "xpath") return this;
      let d = this.value;
      return (
        g.forEach((x) => {
          x.by === "xpath" && (d += ` | ${x.value}`);
        }),
        new n(this.by, d)
      );
    }
  }
  f.Locator = n;
  class o {
    constructor() {
      this.covered = !1;
      this.visible_threshold = 0.9;
      this.default_in_viewport = !1;
      this.refreshing = !1;
      this.container_xpath = "";
    }
  }
  f.AdArgs = o;
  class s extends r {
    constructor(g, d, x = yt.AdFormat.BANNER, y) {
      y = se(
        {
          xpath: `//iframe[starts-with(@id, 'google_ads_iframe_/') and contains(@id, '${g}') and @aria-label='Advertisement']`,
          nested_xpaths: x === yt.AdFormat.INTERSTITIAL ? ["//iframe[@id='ad_iframe']"] : [],
          default_in_viewport: [yt.AdFormat.ANCHOR_BANNER, yt.AdFormat.INTERSTITIAL].includes(x),
          refreshing: !1,
          click_xpath:
            "//*[contains(@href, '&adurl=') and contains(@href, '&client=')] | //*[@attributionsrc and contains(@href, '/pagead/aclk')]",
          close_xpath: "//div[@id='dismiss-button']",
          confirmed_click_xpath:
            "//*[contains(@href, '&adurl=') and contains(@href, '&client=') and contains(@id, '_anchor')]",
          confirmed_cancel_xpath: "//div[@class='dialog-cancel']",
          visible_threshold: 0.9,
          covered: !1,
          container_xpath: "//div[starts-with(@id, 'div-gpt-ad-') and not(*)]",
        },
        y,
      );
      let C = new n("xpath", y.xpath);
      (super(g, C, x, d),
        (this.xpath = y.xpath),
        (this.default_in_viewport = y.default_in_viewport),
        (this.refreshing = y.refreshing),
        (this.nested_xpaths = y.nested_xpaths),
        (this.click_xpath = y.click_xpath),
        (this.close_xpath = y.close_xpath),
        (this.confirmed_click_xpath = y.confirmed_click_xpath),
        (this.confirmed_cancel_xpath = y.confirmed_cancel_xpath),
        (this.visible_threshold = y.visible_threshold),
        (this.container_locator = new n("xpath", y.container_xpath)),
        this.nested_xpaths.forEach((w) => this.nested_locators.push(new n("xpath", w))),
        this.click_xpath && (this.click_locator = new n("xpath", this.click_xpath)),
        this.close_xpath && (this.close_locator = new n("xpath", this.close_xpath)),
        this.confirmed_click_xpath &&
          (this.confirmed_click_locator = new n("xpath", this.confirmed_click_xpath)),
        this.confirmed_cancel_xpath &&
          (this.confirmed_cancel_locator = new n("xpath", this.confirmed_cancel_xpath)));
    }
  }
  f.GoogleAd = s;
  class i extends r {
    constructor(g, d, x = yt.AdFormat.BANNER, y) {
      y = se(
        {
          xpath: ((T, E) => {
            switch (T) {
              case yt.AdFormat.INTERSTITIAL:
                return "//ins[contains(@class, 'adsbygoogle') and @data-adsbygoogle-status='done' and @data-ad-status='filled' and @data-vignette-loaded='true']//iframe[@data-load-complete='true']";
              case yt.AdFormat.ANCHOR_BANNER:
                return "//ins[contains(@class, 'adsbygoogle') and @data-adsbygoogle-status='done' and @data-ad-status='filled' and @data-anchor-status]//iframe[@data-load-complete='true']";
              default:
                return `//ins[contains(@class, 'adsbygoogle') and @data-adsbygoogle-status='done' and @data-ad-status='filled' and not (@data-vignette-loaded='true') and not(@data-anchor-status)]//iframe[starts-with(@id, '${E}') and @data-load-complete='true']`;
            }
          })(x, g),
          nested_xpaths: x === yt.AdFormat.INTERSTITIAL ? ["//iframe[@id='ad_iframe']"] : [],
          default_in_viewport: [yt.AdFormat.ANCHOR_BANNER, yt.AdFormat.INTERSTITIAL].includes(x),
          refreshing: !1,
          click_xpath:
            "//*[contains(@href, '&adurl=') and contains(@href, '&client=')] | //*[@attributionsrc and contains(@href, '/pagead/aclk')]",
          close_xpath: "//div[@id='dismiss-button']",
          confirmed_click_xpath:
            "//*[contains(@href, '&adurl=') and contains(@href, '&client=') and contains(@id, '_anchor')]",
          confirmed_cancel_xpath: "//div[@class='dialog-cancel' and count(*)>1]",
          visible_threshold: 0.9,
          covered: !1,
          container_xpath: "//div[starts-with(@id, 'div-gpt-ad-') and not(*)]",
        },
        y,
      );
      let w = new n("xpath", y.xpath);
      (super(g, w, x, d),
        (this.xpath = y.xpath),
        (this.default_in_viewport = y.default_in_viewport),
        (this.refreshing = y.refreshing),
        (this.nested_xpaths = y.nested_xpaths),
        (this.click_xpath = y.click_xpath),
        (this.close_xpath = y.close_xpath),
        (this.confirmed_click_xpath = y.confirmed_click_xpath),
        (this.confirmed_cancel_xpath = y.confirmed_cancel_xpath),
        (this.visible_threshold = y.visible_threshold),
        (this.container_locator = new n("xpath", y.container_xpath)),
        this.nested_xpaths.forEach((T) => this.nested_locators.push(new n("xpath", T))),
        this.click_xpath && (this.click_locator = new n("xpath", this.click_xpath)),
        this.close_xpath && (this.close_locator = new n("xpath", this.close_xpath)),
        this.confirmed_click_xpath &&
          (this.confirmed_click_locator = new n("xpath", this.confirmed_click_xpath)),
        this.confirmed_cancel_xpath &&
          (this.confirmed_cancel_locator = new n("xpath", this.confirmed_cancel_xpath)));
    }
  }
  f.AdSenseAd = i;
  class a extends r {
    constructor(d, x, y = yt.AdFormat.BANNER, C) {
      let w = `//div[@data-type='_mgwidget' and @data-widget-id='${d}']`;
      y === yt.AdFormat.NEXT_UP_LAZY_ANCHOR &&
        (w = "//div[@data-type='_mgwidget' and @data-widget-id and @data-next-up='true']");
      let T = ["mcimg", "mcdomain", "mctitle", "mcdesc", "mglbtn"]
          .map((G) => `contains(@class, '${G}')`)
          .join(" or "),
        E = `.//div[contains(@class, 'mgline')]//*[${T}]`;
      y == yt.AdFormat.INTERSTITIAL &&
        (E = `.//div[contains(@class, 'mgline')]//*[${T} and not(contains(@class, 'alllink'))]`);
      let $ = ".//div[contains(@class, 'mgclose-btn')]";
      y == yt.AdFormat.SWIPER_UP_TOASTER
        ? ($ =
            "//div[contains(@class, 'mgSwipeUpContainer')]//div[contains(@class, 'mgSwipeUpCloseBtn')]")
        : y === yt.AdFormat.NEXT_UP_LAZY_ANCHOR &&
          ($ = ".//*[contains(@class, 'mgNextUpCloseBtn')]");
      let R = "",
        L = "";
      (y == yt.AdFormat.SWIPER_UP_TOASTER &&
        ((L = ".//div[contains(@class, 'mgline')]"),
        (R = "//div[contains(@class, 'mgSwipeUpContainer')]")),
        (C = se(
          {
            xpath: w,
            nested_xpaths: [],
            default_in_viewport: !1,
            refreshing: !1,
            click_xpath: E,
            close_xpath: $,
            confirmed_click_xpath: "",
            confirmed_cancel_xpath: "",
            visible_threshold: 0.9,
            covered: !1,
            container_xpath: R,
            expand_xpath:
              "//div[contains(@class, 'mgSwipeUpContainer')]/*[local-name()='svg' and contains(@class, 'mgSwipeUpArrowBtn')]",
            toaster_children_xpath: L,
          },
          C,
        )));
      let P = new n("xpath", C.xpath);
      super(d, P, y, x);
      this.expand_locator = null;
      this.toaster_children_locator = null;
      ((this.xpath = C.xpath),
        (this.default_in_viewport = C.default_in_viewport),
        (this.refreshing = C.refreshing),
        (this.nested_xpaths = C.nested_xpaths),
        (this.click_xpath = C.click_xpath),
        (this.close_xpath = C.close_xpath),
        (this.confirmed_click_xpath = C.confirmed_click_xpath),
        (this.confirmed_cancel_xpath = C.confirmed_cancel_xpath),
        (this.visible_threshold = C.visible_threshold),
        (this.container_locator = new n("xpath", C.container_xpath)),
        (this.expand_xpath = C.expand_xpath),
        (this.expand_rate = C.expand_rate || 0),
        (this.toaster_children_xpath = C.toaster_children_xpath),
        this.nested_xpaths.forEach((G) => this.nested_locators.push(new n("xpath", G))),
        this.click_xpath && (this.click_locator = new n("xpath", this.click_xpath)),
        this.close_xpath && (this.close_locator = new n("xpath", this.close_xpath)),
        this.confirmed_click_xpath &&
          (this.confirmed_click_locator = new n("xpath", this.confirmed_click_xpath)),
        this.confirmed_cancel_xpath &&
          (this.confirmed_cancel_locator = new n("xpath", this.confirmed_cancel_xpath)),
        this.expand_xpath && (this.expand_locator = new n("xpath", this.expand_xpath)),
        this.toaster_children_xpath &&
          (this.toaster_children_locator = new n("xpath", this.toaster_children_xpath)));
    }
  }
  f.MgidAd = a;
  class l extends r {
    constructor(g, d, x = yt.AdFormat.BANNER, y) {
      y = se(
        {
          xpath: `//body[not (contains(@class,'tbl-vignette-show'))]//div[@id='${g}' and starts-with(@observeid,'tbl-observe')]`,
          nested_xpaths: [],
          default_in_viewport: [
            yt.AdFormat.ANCHOR_BANNER,
            yt.AdFormat.INTERSTITIAL,
            yt.AdFormat.FLOATING,
          ].includes(x),
          refreshing: !1,
          click_xpath: "//a[not (contains(@href,'taboola.com'))]",
          close_xpath: "//html/section//div[contains(@class,'tbl-vignette-close-btn-wrp')]",
          confirmed_click_xpath: "",
          confirmed_cancel_xpath: "",
          visible_threshold: 0.9,
          covered: !1,
          container_xpath: "",
        },
        y,
      );
      let C = new n("xpath", y.xpath);
      (super(g, C, x, d),
        (this.xpath = y.xpath),
        (this.default_in_viewport = y.default_in_viewport),
        (this.refreshing = y.refreshing),
        (this.nested_xpaths = y.nested_xpaths),
        (this.click_xpath = y.click_xpath),
        (this.close_xpath = y.close_xpath),
        (this.confirmed_click_xpath = y.confirmed_click_xpath),
        (this.confirmed_cancel_xpath = y.confirmed_cancel_xpath),
        (this.visible_threshold = y.visible_threshold),
        (this.container_locator = new n("xpath", y.container_xpath)),
        this.nested_xpaths.forEach((w) => this.nested_locators.push(new n("xpath", w))),
        this.click_xpath && (this.click_locator = new n("xpath", this.click_xpath)),
        this.close_xpath && (this.close_locator = new n("xpath", this.close_xpath)),
        this.confirmed_click_xpath &&
          (this.confirmed_click_locator = new n("xpath", this.confirmed_click_xpath)),
        this.confirmed_cancel_xpath &&
          (this.confirmed_cancel_locator = new n("xpath", this.confirmed_cancel_xpath)));
    }
  }
  f.TaboolaAd = l;
  class c extends r {
    constructor(g, d, x = yt.AdFormat.BANNER, y) {
      y = se(
        {
          xpath: "",
          nested_xpaths: [],
          default_in_viewport: [yt.AdFormat.ANCHOR_BANNER, yt.AdFormat.INTERSTITIAL].includes(x),
          refreshing: !1,
          click_xpath: "",
          close_xpath: "",
          confirmed_click_xpath: "",
          confirmed_cancel_xpath: "",
          visible_threshold: 1,
          covered: !1,
          container_xpath: "",
        },
        y,
      );
      let C = new n("xpath", y.xpath);
      (super(g, C, x, d),
        (this.xpath = y.xpath),
        (this.default_in_viewport = y.default_in_viewport),
        (this.refreshing = y.refreshing),
        (this.nested_xpaths = y.nested_xpaths),
        (this.click_xpath = y.click_xpath),
        (this.close_xpath = y.close_xpath),
        (this.confirmed_click_xpath = y.confirmed_click_xpath),
        (this.confirmed_cancel_xpath = y.confirmed_cancel_xpath),
        (this.visible_threshold = y.visible_threshold),
        (this.container_locator = new n("xpath", y.container_xpath)),
        this.nested_xpaths.forEach((w) => this.nested_locators.push(new n("xpath", w))),
        this.click_xpath && (this.click_locator = new n("xpath", this.click_xpath)),
        this.close_xpath && (this.close_locator = new n("xpath", this.close_xpath)),
        this.confirmed_click_xpath &&
          (this.confirmed_click_locator = new n("xpath", this.confirmed_click_xpath)),
        this.confirmed_cancel_xpath &&
          (this.confirmed_cancel_locator = new n("xpath", this.confirmed_cancel_xpath)));
    }
  }
  f.SearchCommonAd = c;
  class u extends r {
    constructor(g, d, x = yt.AdFormat.BANNER, y) {
      y = se(
        {
          xpath:
            x == yt.AdFormat.GOOGLE_SEARCH_FEED
              ? "//div[starts-with(@id,'relatedsearches')]/iframe[contains(@style,'visibility: visible;')]"
              : `//div[starts-with(@id,'${g}')]/iframe[contains(@style,'visibility: visible;')]`,
          nested_xpaths: [],
          default_in_viewport: [yt.AdFormat.ANCHOR_BANNER, yt.AdFormat.INTERSTITIAL].includes(x),
          refreshing: !1,
          click_xpath:
            x === yt.AdFormat.GOOGLE_SEARCH_FEED
              ? "//a"
              : "//a[not(@target='_self') and not(@data-nb='1') and not(@data-notrack='true')]",
          close_xpath: "",
          confirmed_click_xpath: "",
          confirmed_cancel_xpath: "",
          visible_threshold: 1,
          covered: !1,
          container_xpath: "",
        },
        y,
      );
      let C = new n("xpath", y.xpath);
      (super(g, C, x, d),
        (this.xpath = y.xpath),
        (this.default_in_viewport = y.default_in_viewport),
        (this.refreshing = y.refreshing),
        (this.nested_xpaths = y.nested_xpaths),
        (this.click_xpath = y.click_xpath),
        (this.close_xpath = y.close_xpath),
        (this.confirmed_click_xpath = y.confirmed_click_xpath),
        (this.confirmed_cancel_xpath = y.confirmed_cancel_xpath),
        (this.visible_threshold = y.visible_threshold),
        (this.container_locator = new n("xpath", y.container_xpath)),
        this.nested_xpaths.forEach((w) => this.nested_locators.push(new n("xpath", w))),
        this.click_xpath && (this.click_locator = new n("xpath", this.click_xpath)),
        this.close_xpath && (this.close_locator = new n("xpath", this.close_xpath)),
        this.confirmed_click_xpath &&
          (this.confirmed_click_locator = new n("xpath", this.confirmed_click_xpath)),
        this.confirmed_cancel_xpath &&
          (this.confirmed_cancel_locator = new n("xpath", this.confirmed_cancel_xpath)));
    }
  }
  f.AfdAd = u;
  class p extends r {
    constructor(g, d, x = yt.AdFormat.BANNER, y) {
      y = se(
        {
          xpath: "//div[@class='ads_btn']",
          nested_xpaths: [],
          default_in_viewport: [yt.AdFormat.ANCHOR_BANNER, yt.AdFormat.INTERSTITIAL].includes(x),
          refreshing: !1,
          click_xpath: "",
          close_xpath: "",
          confirmed_click_xpath: "",
          confirmed_cancel_xpath: "",
          visible_threshold: 0.9,
          covered: !1,
          container_xpath: "",
        },
        y,
      );
      let C = new n("xpath", y.xpath);
      (super(g, C, x, d),
        (this.xpath = y.xpath),
        (this.default_in_viewport = y.default_in_viewport),
        (this.refreshing = y.refreshing),
        (this.nested_xpaths = y.nested_xpaths),
        (this.click_xpath = y.click_xpath),
        (this.close_xpath = y.close_xpath),
        (this.confirmed_click_xpath = y.confirmed_click_xpath),
        (this.confirmed_cancel_xpath = y.confirmed_cancel_xpath),
        (this.visible_threshold = y.visible_threshold),
        (this.container_locator = new n("xpath", y.container_xpath)),
        this.nested_xpaths.forEach((w) => this.nested_locators.push(new n("xpath", w))),
        this.click_xpath && (this.click_locator = new n("xpath", this.click_xpath)),
        this.close_xpath && (this.close_locator = new n("xpath", this.close_xpath)),
        this.confirmed_click_xpath &&
          (this.confirmed_click_locator = new n("xpath", this.confirmed_click_xpath)),
        this.confirmed_cancel_xpath &&
          (this.confirmed_cancel_locator = new n("xpath", this.confirmed_cancel_xpath)));
    }
  }
  f.GGN2SAd = p;
  class m extends r {
    constructor(g, d, x = yt.AdFormat.BANNER, y) {
      y = se(
        {
          xpath:
            "//span[contains(text(),'Sponsored')]/ancestor::*//g-inner-card//a | //div[starts-with(@id,'tad') and @aria-label='Ads']//a | //div[@class='uEierd']//a",
          nested_xpaths: [],
          default_in_viewport: [yt.AdFormat.ANCHOR_BANNER, yt.AdFormat.INTERSTITIAL].includes(x),
          refreshing: !1,
          click_xpath: "",
          close_xpath: "",
          confirmed_click_xpath: "",
          confirmed_cancel_xpath: "",
          visible_threshold: 0.9,
          covered: !1,
          container_xpath: "",
        },
        y,
      );
      let C = new n("xpath", y.xpath);
      (super(g, C, x, d),
        (this.xpath = y.xpath),
        (this.default_in_viewport = y.default_in_viewport),
        (this.refreshing = y.refreshing),
        (this.nested_xpaths = y.nested_xpaths),
        (this.click_xpath = y.click_xpath),
        (this.close_xpath = y.close_xpath),
        (this.confirmed_click_xpath = y.confirmed_click_xpath),
        (this.confirmed_cancel_xpath = y.confirmed_cancel_xpath),
        (this.visible_threshold = y.visible_threshold),
        (this.container_locator = new n("xpath", y.container_xpath)),
        this.nested_xpaths.forEach((w) => this.nested_locators.push(new n("xpath", w))),
        this.click_xpath && (this.click_locator = new n("xpath", this.click_xpath)),
        this.close_xpath && (this.close_locator = new n("xpath", this.close_xpath)),
        this.confirmed_click_xpath &&
          (this.confirmed_click_locator = new n("xpath", this.confirmed_click_xpath)),
        this.confirmed_cancel_xpath &&
          (this.confirmed_cancel_locator = new n("xpath", this.confirmed_cancel_xpath)));
    }
  }
  f.GGComAd = m;
})((je ||= {}));
var fe;
((o) => {
  class r {
    constructor(i, a) {
      this.action = "";
      this.msg = "";
      this.time_consuming = 0;
      this.log_level = 0;
      ((this.action = `[${i}] `), a && (this.msg = a));
    }
    handle(i) {
      _.debug("event: ", this.action);
    }
  }
  o.AdxEvent = r;
  class t extends r {
    constructor(i, a = "adEvent") {
      (super(a), (this.ad = i));
    }
    handle(i) {
      _.debug("adEvent", this.action, this.ad.name);
    }
  }
  o.AdEvent = t;
  class e extends r {
    constructor(i, a) {
      (super("hibernate for " + i), (this.nextAgent = i), (this.agentArgs = a));
    }
    handle(i) {
      (super.handle(i),
        (i.setting.agentStates._lastAgent = i.setting.agentStates.nextAgent),
        (i.setting.agentStates._lastAgentArgs = i.setting.agentStates.nextAgentArgs),
        (i.setting.agentStates.nextAgent = this.nextAgent),
        (i.setting.agentStates.nextAgentArgs = this.agentArgs),
        (i.setting.agentStates.waitHibernate = !0),
        i.onDestroy());
    }
  }
  o.Hibernate = e;
  class n extends r {
    constructor(a = "BaseAgent") {
      super("nextAgent cancel");
      this.offerType = a;
    }
    handle(a) {
      (super.handle(a),
        (a.setting.agentStates.nextAgent = a.setting.agentStates._lastAgent),
        (a.setting.agentStates.nextAgentArgs = a.setting.agentStates._lastAgentArgs),
        (a.setting.agentStates.waitHibernate = !1),
        a.onDestroy());
    }
  }
  o.NextAgentCancel = n;
})((fe ||= {}));
var kr;
((u) => {
  class r extends fe.AdxEvent {
    constructor(m) {
      (super("error"), (this.msg = m));
    }
    handle(m) {
      (super.handle(m), (m.setting.agentStates.stage.reason = this.msg));
    }
  }
  u.ErrorEvent = r;
  class t extends fe.AdxEvent {
    constructor(m) {
      super("pv", m);
    }
    handle(m) {
      (super.handle(m), (m.setting.agentStates.stage.pv += 1));
    }
  }
  u.PVEvent = t;
  class e extends fe.AdEvent {
    handle(m) {
      super.handle(m);
      let f = m.setting.agentStates.stage;
      f.impression += 1;
      let h = f.impressions[this.ad.name] || 0;
      f.impressions[this.ad.name] = h + 1;
    }
  }
  u.ImpressionEvent = e;
  class n extends fe.AdEvent {
    handle(m) {
      super.handle(m);
      let f = m.setting.agentStates.stage,
        h = f.feedImpressions[this.ad.name] || 0;
      f.feedImpressions[this.ad.name] = h + 1;
    }
  }
  u.ImpressionFeedEvent = n;
  class o extends fe.AdEvent {
    handle(m) {
      super.handle(m);
      let f = m.setting.agentStates.stage;
      f.click += 1;
      let h = f.clicks[this.ad.name] || 0;
      f.clicks[this.ad.name] = h + 1;
    }
  }
  u.ClickEvent = o;
  class s extends fe.AdEvent {
    handle(m) {
      super.handle(m);
      let f = m.setting.agentStates.stage,
        h = f.feedClicks[this.ad.name] || 0;
      f.feedClicks[this.ad.name] = h + 1;
    }
  }
  u.ClickFeedEvent = s;
  class i extends fe.AdxEvent {
    constructor(f, h) {
      super("ad_record", h);
      this.adUrl = f;
    }
    handle(f) {
      (super.handle(f), this.adUrl);
    }
  }
  u.ADRecordEvent = i;
  class a extends fe.AdEvent {}
  u.ImpressionFailedEvent = a;
  class l extends fe.AdxEvent {}
  u.UVEvent = l;
  class c extends fe.AdEvent {}
  u.ImpressionFeedFailedEvent = c;
})((kr ||= {}));
var _o = class r {
    constructor(...t) {
      this.errors = new Set(
        t.reduce((e, n) => e.concat(...(n instanceof r ? n.toArray() : [n])), []),
      );
    }
    toArray() {
      return Array.from(this.errors);
    }
  },
  pi = class extends Error {
    constructor(t) {
      (super(t), (this.name = "SuppressException"));
    }
  },
  He = class extends pi {
    constructor(t) {
      (super(t), (this.name = "OutSiteJump"));
    }
  },
  as = class extends pi {
    constructor(t) {
      (super(t), (this.name = "InSiteJump"));
    }
  },
  $o = class extends pi {
    constructor(t) {
      (super(t), (this.name = "ConfirmedClickCancel"));
    }
  },
  Lg = class {
    constructor() {
      this.msg = "";
    }
  },
  wo = class extends Error {
    constructor(t) {
      (super(t?.msg), (this.name = "BaseException"));
    }
  };
function JI(r, t) {
  t && t.msg === void 0 && (t.msg = br(r));
}
var OC = class extends Lg {
    constructor() {
      super(...arguments);
      this.timeout = 0;
    }
  },
  Cn = class extends wo {
    constructor(e) {
      JI(() => `timeout for ${e.timeout}`, e);
      super(e);
      this.args = new OC();
      ((this.name = "TimeoutException"), e && (this.args = e));
    }
  },
  fc = class extends wo {
    constructor(t) {
      ((t = se({ msg: "CoveredByVignetteException" }, t)),
        super(t),
        (this.name = "CoveredByVignetteException"));
    }
  },
  LC = class extends Lg {},
  rn = class extends wo {
    constructor(e) {
      JI(() => `no such element for [${e.locator?.value}]`, e);
      super(e);
      this.args = new LC();
      (e && (this.args = e), (this.name = "NoSuchElementException"));
    }
  };
var Pn = class extends wo {
    constructor(t) {
      ((t = se({ msg: "close vignette error" }, t)), super(t), (this.name = "VignetteException"));
    }
  },
  Rs = class extends wo {
    constructor(t) {
      ((t = se({ msg: "close reword error" }, t)), super(t), (this.name = "RewordException"));
    }
  };
var Pg = class extends wo {
    constructor(t) {
      (super(t), (this.name = "WaitingException"));
    }
  },
  hc = class extends wo {
    constructor(t) {
      ((t = se({ msg: "guard chain" }, t)), super(t), (this.name = "GuardException"));
    }
  },
  $u = class extends wo {
    constructor(t) {
      ((t = se({ msg: "terminate instead reopen url" }, t)),
        super(t),
        (this.name = "TerminateInsteadReopenUrlException"));
    }
  },
  dc = class extends wo {
    constructor(e = !1, n) {
      n = se({ msg: `click search ${e ? "feed" : "ad"} failed` }, n);
      super(n);
      this.isFeed = e;
      this.name = "SearchAdClickFailedException";
    }
  };
var ve = class {
    constructor(t) {
      this.args = new ci();
      this.ignoredErrs = [];
      (t && (this.args = t), Bf("action", t), (this.startTime = Date.now()));
    }
    static {
      this.errors = new _o();
    }
    thenDo(t) {
      return new ut({}, this, new PC(this, t));
    }
    genEvt(t) {
      return new fe.AdxEvent(this.args.name, t);
    }
    hasError(t, ...e) {
      return e
        .reduce((n, o) => n.concat(...(o instanceof _o ? o.toArray() : [o])), [])
        .some((n) => t instanceof n);
    }
    async *__call() {
      ((this.startTime = Date.now()),
        yield this.genEvt("start"),
        _.reportInfo(`--[${this.args.name}] start action`));
      try {
        for await (let n of this.call()) yield n;
      } catch (n) {
        if (this.hasError(n, ...this.ignoredErrs)) yield this.genEvt("suppressed error: " + n.name);
        else throw (_.reportError(`[${this.args.name}] action error: ${Ee(n)}`), n);
      }
      let t = Date.now(),
        e = this.genEvt(`end time_consuming=${t - this.startTime}ms`);
      (_.reportInfo(`--[${this.args.name}] end action time_consuming=${t - this.startTime}ms`),
        (e.time_consuming = t - this.startTime),
        yield e);
    }
    reset() {
      this.startTime = Date.now();
    }
  },
  Vf = class extends ci {
    constructor() {
      super(...arguments);
      this.timeout = 2e3;
      this.polling = 1e3;
    }
  },
  mi = class extends ve {
    constructor(e = new Vf()) {
      Bf(() => `timeout=${e.timeout}`, e);
      super(e);
      this.args = new Vf();
      this.args = e;
    }
    static {
      this.errors = new _o(ve.errors, Cn);
    }
    async *call() {}
  },
  PC = class extends ve {
    #t;
    #e;
    constructor(t, e, n) {
      (Bf("then", n), super(n), (this.#t = t), (this.#e = e));
    }
    async *call() {
      let t = await this.#e(this.#t);
      t && (yield* t.call());
    }
    reset() {
      (this.#t.reset(), super.reset());
    }
  },
  ut = class extends ve {
    constructor(t, ...e) {
      (Bf("chain", t), super(t), (this.chain = [...e]));
    }
    async *call() {
      let t = this.args.name || "unknown group";
      _.group("group: " + t);
      try {
        for (let e of this.chain) for await (let n of br(e).call()) yield n;
      } catch (e) {
        if (this.hasError(e, as, He)) yield this.genEvt("suppressed chain error: " + Ee(e, !1));
        else throw (_.debug("chain error: ", Ee(e)), e);
      }
      _.groupEnd("group end: " + t);
    }
    reset() {
      for (let t of this.chain) br(t).reset();
      super.reset();
    }
  };
var Qn;
((n) => {
  class r {
    constructor() {
      this.event = "";
      this.desc = "";
      this.int_param1 = 0;
      this.int_param2 = 0;
      this.string_param1 = "";
      this.string_param2 = "";
      this.create_time = "";
    }
  }
  n.Event = r;
  function t(
    o,
    {
      desc: s = "",
      int_param1: i = 0,
      int_param2: a = 0,
      string_param1: l = "",
      string_param2: c = "",
    },
  ) {
    try {
      let u = {
          event: e(o),
          desc: e(s, 450),
          int_param1: i,
          int_param2: a,
          string_param1: e(l),
          string_param2: e(c),
          create_time: new Date().toISOString(),
        },
        p = JSON.stringify(u);
      try {
      } catch {}
      pe.upload_event(p);
    } catch {}
  }
  n.sandEvent = t;
  function e(o, s = 100) {
    return o ? (o.length <= s ? o : o.slice(0, s)) : "";
  }
})((Qn ||= {}));
var Mg = class extends ve {
    constructor(e, n = !1, o, s) {
      super(s);
      this.ad = e;
      this.saveImg = n;
      this.userHabit = o;
      this.clickFailed = !1;
      this.clickType = "click";
    }
    async *call() {
      let e = this.ad.format === yt.AdFormat.INTERSTITIAL && Fa(),
        n = yt.isAnchorAd(this.ad.format);
      (await H.waitForFunction(() => document.readyState === "complete", { timeout: 3e4 }),
        _.info("rs before click ad:", document.readyState));
      let o = this.ad.element,
        s = !1,
        i = !1;
      o instanceof HTMLIFrameElement &&
        ((i = o.contentDocument !== null), _.info(`iframe enterable:${i ? "T" : "F"}`));
      let a = async (c = !0) => {
        s && _.info("is retry");
        let u = await H.clickAdElement(o, this.userHabit, e, n, this.ad.name);
        return u.clickPoint
          ? (await H.waitForLoading(15e3, 5e4))
            ? (H.reportElement(o, u.clickPoint),
              this.saveImg && H.screenshot("", s ? "ad img retry" : "ad img"),
              c ? await this.handleClickFailed() : new en())
            : u
          : c
            ? ((s = !0), a(!1))
            : new en();
      };
      (this.clickType === "click" &&
        Qn.sandEvent("ClickAD", {
          desc: `{"url": "${document.URL}"}`,
          string_param1: this.ad.name,
          string_param2: this.ad.format,
        }),
        (await a()).clickPoint ||
          (i && _.info("ctr up"),
          _.info(Dt.Log.ad_click_canceled + "ad loaded: " + o.dataset?.loadComplete),
          (this.clickFailed = !0)));
    }
    reset() {
      super.reset();
    }
    async handleClickFailed() {
      let e = this.tryFindConfirmBtn(),
        n = Lt.heatMapCoord(e, this.userHabit.useLeft);
      return n
        ? (_.info(`click confirm btn: [${n.x},${n.y}]`),
          pe.touch(n.x, n.y),
          this.clickType === "click" &&
            (await H.waitForLoading(15e3, 5e4)) &&
            _.info("timeout for waiting confirm box"),
          new en(void 0, { x: n.x, y: n.y }))
        : new en();
    }
    tryFindConfirmBtn() {
      let e = this.ad.element,
        { x: n, y: o, width: s, height: i } = e.getBoundingClientRect();
      _.info(`try find confirm btn: ad element: [${n},${o},w:${s},h:${i}]`);
      let a = { width: 0, height: 0 },
        l;
      if (i > 200) {
        a = { width: 70, height: 34 };
        let c = { width: 224, height: 74 },
          u = n + s / 2 + c.width / 2 - a.width,
          p = o + i / 2 + c.height / 2 - a.height;
        if (((l = { x: u, y: p, width: a.width, height: a.height }), Lt.random() < 0.06)) {
          let f = { w: 8, h: 4 };
          ((l = {
            x: l.x - l.width + f.w,
            y: l.y + f.h,
            width: l.width - 2 * f.w,
            height: l.height - 2 * f.h,
          }),
            (this.clickType = "cancel"),
            _.info("click cancel btn"));
        }
        _.info("confirm box.");
      } else
        ((a = { width: 127, height: 34 }),
          (l = {
            x: n + s / 2 - a.width / 2,
            y: o + i / 2 - a.height / 2,
            width: a.width,
            height: a.height,
          }));
      return (_.info(`confirm btn rect: [${l.x},${l.y},w:${l.width},h:${l.height}]`), l);
    }
  },
  Bg = class extends ve {
    constructor(e, n, o) {
      super(o);
      this.ad = e;
      this.userHabit = n;
      this.clickFailed = !1;
      this.clickType = "click";
    }
    async *call() {
      let e = await H.clickAdElementWithoutIframe(this.ad, this.userHabit, this.ad.name);
      if (!e.clickPoint) {
        ((this.clickFailed = !0),
          _.info("click ad without iframe failed, click path: " + this.ad.click_locator?.value));
        return;
      }
      (await H.waitForLoading(15e3, 5e4)) &&
        (H.reportElement(this.ad.element, e.clickPoint),
        _.info("click plain search ad timeout, click path: " + this.ad.click_locator?.value),
        (this.clickFailed = !0));
    }
  };
var Gf = class extends ve {
  constructor(e, n, o) {
    super(o);
    this.ad = e;
    this.userHabit = n;
    this.clickFailed = !1;
    this.clickType = "click";
    if (
      ((this.#t = o),
      this.ad.format === yt.AdFormat.SWIPER_UP_TOASTER && !o.clickBox && !o.clickElements.length)
    )
      throw new Error("clickBox or clickElements is required for toaster ad");
  }
  #t;
  async *call() {
    let e = await (this.ad.format === yt.AdFormat.SWIPER_UP_TOASTER
      ? H.clickSwipeToasterAd(this.ad, this.userHabit, this.ad.name, this.#t)
      : H.clickShadowRootAdElement(this.ad, this.userHabit, this.ad.name));
    if (!e.clickPoint) {
      ((this.clickFailed = !0),
        _.info("click shadowRoot ad failed, click path: " + this.ad.click_locator?.value));
      return;
    }
    (await H.waitForLoading(15e3, 5e4)) &&
      (H.reportElement(this.ad.element, e.clickPoint),
      _.info("click shadowRoot ad timeout, click path: " + this.ad.click_locator?.value),
      (this.clickFailed = !0));
  }
};
function QI(r, t) {
  let e = new cv.Mat();
  cv.matchTemplate(r, t, e, cv.TM_CCOEFF_NORMED);
  let o = cv.minMaxLoc(e).maxLoc,
    s = { x: o.x, y: o.y, width: t.cols, height: t.rows };
  return (e.delete(), s);
}
function zz(r, t = !0) {
  let e = new cv.Mat();
  return (t ? cv.pyrUp(r, e) : cv.pyrDown(r, e), e);
}
function tk(r, t) {
  let e = cv.imread(t),
    n = r,
    o = Uf(e),
    s = [];
  s.push(QI(n, o));
  let i = zz(o);
  return (s.push(QI(n, i)), e.delete(), o.delete(), i.delete(), s);
}
function ek(r) {
  let t = r.cols,
    e = r.rows;
  e = Math.floor(e / 3);
  let n = new cv.Rect(0, 0, t, e);
  return r.roi(n);
}
function rk(r, t) {
  let e = cv.imread(r),
    n = cv.imread(t),
    o = Uf(e),
    s = Uf(n),
    i = new cv.Mat();
  cv.matchTemplate(o, s, i, cv.TM_CCOEFF_NORMED);
  let l = cv.minMaxLoc(i).maxLoc,
    c = new cv.Scalar(255, 0, 0, 1),
    u = new cv.Point(l.x + s.cols, l.y + s.rows),
    p = { x: l.x, y: l.y, width: s.cols, height: s.rows };
  return (e.delete(), n.delete(), o.delete(), s.delete(), i.delete(), p);
}
function Uf(r) {
  let t = cv.Mat.zeros(r.rows, r.cols, cv.CV_8UC3);
  return (cv.cvtColor(r, r, cv.COLOR_RGB2GRAY, 0), cv.Canny(r, t, 50, 150, 3, !0), t);
}

var az = (Date.now() + "").slice(7),
  PI = !1;
async function r9(r, t) {
  return new Promise((e, n) => {
    if (((t = az + t), document.getElementById(t))) {
      e(t);
      return;
    }
    let o = document.createElement("img");
    (o.setAttribute("style", "display: none"),
      o.setAttribute("id", t),
      (o.onload = () => {
        (e(t), _.debug("append img to dom: ", t));
      }),
      (o.src = r),
      document.body.appendChild(o),
      _.debug("wait img " + t + " to load"));
  });
}
async function n9() {
  let r = Object.keys(Dt.CLOSE_BTN_TEMPLATES).map((t) => r9(Dt.CLOSE_BTN_TEMPLATES[t], t));
  (await Promise.all(r), (PI = !0));
}
function o9(r, t) {
  if (!t) return null;
  let e = r.width,
    n = r.height;
  return Math.abs(e / 2 - t.x) < e / 4 || t.y > n / 2 ? null : t;
}
function s9(r, t, e) {
  let n = r.naturalWidth,
    o = r.naturalHeight;
  (e.clearRect(0, 0, e.canvas.width, e.canvas.height),
    (e.fillStyle = "#000000"),
    e.fillRect(0, 0, t.width, t.height));
  let s = Math.min(t.width / r.naturalWidth, t.height / r.naturalHeight),
    i = Math.round(n * s),
    a = Math.round(o * s),
    l = (t.width - i) / 2,
    c = (t.height - a) / 2;
  return (e.drawImage(r, 0, 0, n, o, l, c, i, a), [l, c, s]);
}
async function MI(r, t) {
  try {
    let [e, n] = Df.inputs[0].shape.slice(1, 3),
      o = document.createElement("canvas");
    ((o.width = e), (o.height = n));
    let s = o.getContext("2d"),
      [i, a, l] = s9(r, o, s);
    (_.info(`image size\uFF1A[${r.naturalWidth},${r.naturalHeight}]`),
      _.info(`crop \uFF1A[${i},${a},${l}]`));
    let c = z(() => xn.resizeBilinear(xh.fromPixels(o), [e, n]).div(255).expandDims(0));
    _.info("\u51C6\u5907\u8BC6\u522B");
    let u = await Df.executeAsync(c),
      [p, m, f, h] = u,
      g = p.dataSync(),
      d = m.dataSync(),
      x = h.dataSync()[0];
    Pt(u);
    let y = [];
    for (let E = 0; E < x; ++E) {
      let [$, R, L, P] = g.slice(E * 4, (E + 1) * 4);
      (($ *= o.width), (L *= o.width), (R *= o.height), (P *= o.height));
      let G = L - $,
        W = P - R,
        q = d[E].toFixed(2),
        X = { x: ($ - i) / l, y: (R - a) / l, width: G / l, height: W / l, score: q };
      y.push(X);
    }
    _.info(`tf \u8BC6\u522B\u7ED3\u679C\uFF1A${JSON.stringify(y)}`);
    let { naturalWidth: C, naturalHeight: w } = r,
      T = (E) => {
        let $ = E.x > 0 && E.y > 0 && E.width > 10 && E.height > 10 && E.score > 0.6,
          R = E.width > C / 2,
          L = { x: E.x + E.width / 2, y: E.y + E.height / 2 },
          P = E.x > C / 2,
          G =
            E.y < w / 2 ? (P ? ss(L, { x: C, y: 0 }) > C / 4 : ss(L, { x: 0, y: 0 }) > C / 4) : !1;
        return $ && !R && !G;
      };
    return (
      (y = y.filter(T)),
      y.length
        ? (y.sort((E, $) => $.score - E.score),
          _.info(
            `\u6700\u7EC8\u63A5\u53D7\u7684\u6309\u94AE\u5750\u6807\uFF1A[${y[0].x},${y[0].y};${y[0].width},${y[0].height}]`,
          ),
          y[0])
        : null
    );
  } catch (e) {
    return (
      _.info(`tfjs \u8BC6\u522B\u5931\u8D25\uFF1A${Ee(e, !0)}`),
      _.info(`ua: ${JSON.stringify(await a9())}`),
      null
    );
  }
}
async function lz(r, t) {
  PI || (await n9(), (PI = !0));
  let e = Date.now();
  _.debug("\u51C6\u5907\u8BC6\u522B");
  let n = { x: 0, y: 0, width: r.width, height: r.height },
    o = t;
  if (o) return o9(n, rk(r, o));
  let s = [],
    i = cv.imread(r),
    a = ek(Uf(i));
  a.rows < i.rows && _.info(`\u622A\u56FE\u88AB\u88C1\u526A\uFF1A [${i.rows} -> ${a.rows}]`);
  for (let p of Object.keys(Dt.CLOSE_BTN_TEMPLATES))
    try {
      let m = tk(a, az + p);
      m.length &&
        m.forEach((f) => {
          (_.debug(
            `\u68C0\u6D4B\u51FA\u6309\u94AE\u5750\u6807\uFF1A[${f.x},${f.y};${f.width},${f.height}]`,
          ),
            s.push(f));
        });
    } catch (m) {
      _.debug("detect single error: ", Ee(m));
    }
  if ((i.delete(), a.delete(), !s.length))
    return (_.debug("\u672A\u68C0\u6D4B\u5230\u5408\u7406\u7684\u6309\u94AE\u5750\u6807"), null);
  let l = s[0],
    c = RC(n.width, n.height),
    u = Array(4).fill(Array(4).fill({ point: l, score: c }));
  if (
    (s.forEach((p) => {
      let m = ss({ x: 0, y: 0 }, { x: p.x, y: p.y }),
        f = ss({ x: 0, y: n.height }, { x: p.x, y: p.y }),
        h = ss({ x: n.width, y: 0 }, { x: p.x, y: p.y }),
        g = ss({ x: n.width, y: n.height }, { x: p.x, y: p.y });
      [m, h, g, f].forEach((d, x) => {
        if (i9(n, x, { x: p.x + p.width / 2, y: p.y + p.height / 2 })) {
          let y = u[x];
          (y.push({ point: p, score: d }), y.sort((C, w) => C.score - w.score), y.pop());
        }
      });
    }),
    u[1][0].score < c)
  ) {
    u[1].shift();
    let p = u[1],
      m = u[1].length;
    ((l = {
      x: kt(p.reduce((f, h) => f + h.point.x, 0) / m, 0),
      y: kt(p.reduce((f, h) => f + h.point.y, 0) / m, 0),
      width: kt(p.reduce((f, h) => f + h.point.width, 0) / m, 0),
      height: kt(p.reduce((f, h) => f + h.point.height, 0) / m, 0),
    }),
      _.info(
        `\u6700\u7EC8\u63A5\u53D7\u7684\u6309\u94AE\u5750\u6807\uFF1A[${l.x},${l.y};${l.width},${l.height}]`,
      ),
      _.info(`\u8BC6\u522B\u8017\u65F6\uFF1A${Date.now() - e}ms`));
  } else l = null;
  return l;
}
function i9(r, t, e) {
  let { width: n, height: o, x: s, y: i } = r,
    a = n / 3,
    l = o / 3,
    c = [
      { x: 0, y: 0, width: a, height: l },
      { x: n * (2 / 3) + s, y: 0, width: a, height: l },
      { x: n * (2 / 3) + s, y: i + o * (2 / 3), width: a, height: l },
      { x: 0, y: i + o * (2 / 3), width: a, height: l },
    ];
  return Jn.pointInBox(c[t], e);
}
async function a9() {
  let r = {};
  try {
    r = await window.navigator.userAgentData.getHighEntropyValues(["model"]);
  } catch {}
  return r;
}
var sC = class extends mi {
    constructor(e, n) {
      n = se({ timeout: 3e3, polling: 500, name: "" }, n);
      super(n);
      this.errors = new _o(mi.errors, Cn);
      this.isTimeout = !1;
      this.#t = e;
    }
    #t;
    async *call() {
      let e = Date.now();
      for (;;) {
        this.#t && (yield* br(this.#t));
        try {
          if (await br(this.until())) break;
        } catch (n) {
          if (this.hasError(n, Pg, rn)) yield this.genEvt(`until catched error: ${n}`);
          else throw (_.error("until error: ", Ee(n)), n);
        }
        if ((await Au(this.args.polling), Date.now() - e > this.args.timeout)) {
          this.isTimeout = !0;
          break;
        }
      }
      this.isTimeout
        ? this.genEvt("until done time out for: " + this.args.timeout)
        : this.genEvt("until done");
    }
  },
  Ea = class extends sC {
    constructor(t) {
      super(void 0, t);
    }
  },
  Ng = class extends sC {
    constructor(e, n, o) {
      async function* s() {
        yield e();
      }
      super(s, o);
      this.doFn = e;
      this.untilFn = n;
    }
    until() {
      return this.untilFn;
    }
  };
var Ff = class extends Ng {
    constructor(e, n) {
      n = se({ timeout: 12e4, polling: 1e3 }, n);
      class o {
        async scrollFn() {
          let a = H.get_visual_viewport(),
            l = Lt.randomInt(a.height * 0.2, a.height * 0.8);
          H.justScroll(l, !1, n.userHabit) === 0 && (o.parent.hitBottom = !0);
        }
        async findFn() {
          if (o.parent.hitBottom) return !0;
          let a = br(e);
          return (a.length > 0 && (o.parent.foundElements = a), a.length > 0);
        }
      }
      let s = new o();
      super(s.scrollFn, s.findFn, n);
      this.hitBottom = !1;
      this.foundElements = [];
      o.parent = this;
    }
  },
  ts = class extends Ea {
    constructor(e, n) {
      super(n);
      this.predicate = e;
      this.url = "";
    }
    until() {
      let e = H.current_url(),
        n = this.predicate(e);
      return Promise.resolve(n);
    }
    reset() {
      ((this.url = ""), super.reset());
    }
  };
var xr = class extends ut {
    constructor(e, n, ...o) {
      n = se({ name: "suppress" }, n);
      super(n, ...o);
      this.exc = null;
      this.excTypes = e;
    }
    async *call() {
      try {
        for await (let e of super.call()) yield e;
      } catch (e) {
        if (this.hasError(e, ...this.excTypes))
          ((this.exc = e), yield this.genEvt("suppressed error: " + this.exc.name));
        else throw (_.error("suppress error: ", Ee(e)), e);
      }
    }
    reset() {
      ((this.exc = null), super.reset());
    }
  },
  BI = class extends ci {
    constructor() {
      super(...arguments);
      this.timeEnd = 0;
    }
  },
  Jt = class extends ve {
    constructor(e, n) {
      n = se({ name: "sleep", timeEnd: 0 }, n);
      super(n);
      this.args = new BI();
      ((this.args = n), (this.#t = e));
    }
    #t;
    async *call() {
      if (this.args.timeEnd) {
        let e = await Zn([br(this.#t), br(this.args.timeEnd)]);
        (_.debug("sleep random time: ", br(this.#t), br(this.args.timeEnd)),
          yield this.genEvt(`sleep: ${e} ms`));
      } else {
        let e = br(this.#t);
        (_.debug("sleep time: ", e), await Au(e), yield this.genEvt(`sleep: ${e} ms`));
      }
    }
  },
  Tu = class extends ut {
    constructor(t, e = { name: "times" }, ...n) {
      ((e = se({ name: "times" }, e)),
        (t = br(t)),
        e && e.name === void 0 && (e.name = "times " + t),
        super(e, ...n),
        (this.times = t),
        _.info("Repeat times: ", this.times));
    }
    async *call() {
      for (let t = 0; t < this.times; t++) {
        yield this.genEvt(`${t + 1}/${this.times}`);
        for await (let e of super.call()) yield e;
        for (let e of this.chain) br(e).reset();
      }
    }
  },
  Eg = class extends ve {
    constructor(t) {
      (super({ name: t.name }), (this.exc = t));
    }
    async *call() {
      throw this.exc;
    }
  },
  Ce = class extends ve {
    constructor(t, ...e) {
      (super({ name: t.name }), (this.evt = new t(...e)));
    }
    async *call() {
      yield this.evt;
    }
  },
  ir = class extends ve {
    constructor(t, e, n = { name: "nextAgent" }) {
      (super(n), (this.evt = new fe.Hibernate(t, e)));
    }
    async *call() {
      yield this.evt;
    }
  },
  ge = class extends ve {
    constructor(t, e) {
      ((e = se({ name: t.name }, e)), super(e), (this.exec = t));
    }
    async *call() {
      throw this.exec;
    }
  },
  xt = class extends ve {
    constructor(t) {
      super(t);
    }
    async *call() {
      yield;
    }
  },
  iC = class extends ve {
    constructor(e, n, o) {
      o = se({ name: "Guard" }, o);
      super(o);
      this.predicate = e;
      this._do = n;
    }
    async *call() {
      if (br(this.predicate)) throw (yield* this._do.__call(), new hc({ msg: this.args.name }));
    }
  },
  lt = class extends ve {
    constructor(e, ...n) {
      super();
      this.logLevel = e;
      this.msgs = n;
    }
    async *call() {
      _.log(this.logLevel, ...this.msgs.map((e) => br(e)));
    }
  },
  aC = class extends ve {
    constructor(e, n = !1, o = 1) {
      super();
      this.name = e;
      this.saveImg = n;
      this.heightCrop = o;
    }
    async *call() {
      this.saveImg && H.screenshot("", this.name, 0.1, this.heightCrop);
    }
  };
var Fn = class extends ve {
  constructor(e, n) {
    super();
    this.func = e;
    this.waitArgs = n;
    this.waitArgs = se({ timeout: 1e4, polling: 1e3 }, n);
  }
  async *call() {
    await H.waitForFunction(this.func, this.waitArgs);
  }
};
var ho = class extends ve {
    constructor(t, e) {
      ((e = se(
        {
          name: "wait click",
          autoScroll: !0,
          avoidAdClick: !1,
          userHabit: ui.createUserHabit(),
          clickCenter: !1,
        },
        e,
      )),
        super(e),
        (this.ele = t),
        (this.args = e));
    }
    async *call() {
      return (
        (this.clickPoint = await H.clickElement(
          this.ele,
          !!this.args.autoScroll,
          this.args.avoidAdClick,
          this.args.userHabit,
          this.args.clickCenter,
        )),
        this.clickPoint
      );
    }
  },
  lC = 0;
async function l9() {
  if (lC > 2) {
    _.info("\u591A\u6B21\u52A0\u8F7D\u5747\u8D85\u65F6");
    return;
  }
  let r = () => typeof window.cv == "object",
    t = Date.now(),
    e = await H.waitForFunction(r, { timeout: 3e4 });
  (e && lC++, _.info(`wait opencv to load ${(Date.now() - t) / 1e3}s, timeout: ${e}`));
}
async function cz() {
  if (lC > 2) {
    _.info("\u591A\u6B21\u52A0\u8F7D\u5747\u8D85\u65F6");
    return;
  }
  let r = () => Df !== null,
    t = Date.now();
  (await H.waitForFunction(r, { timeout: 3e4 })) && lC++;
}
var Iu = class extends ve {
    constructor(e = !0, n = !1, o = !1, s = "", i) {
      i = se({ name: "wait click", clickCenter: !0 }, i);
      super(i);
      this.useTf = e;
      this.sdkDetect = n;
      this.saveImg = o;
      this.region = s;
    }
    async *call() {
      try {
        (await H.waitForFunction(() => document.readyState === "complete", { timeout: 3e4 }),
          _.info("vig rs:", document.readyState));
        let e = pe.screenshot();
        if ((_.debug("\u5C4F\u5E55\u622A\u56FE base64 \u957F\u5EA6: ", e.length), !e))
          throw new Error("\u622A\u56FE\u4E3A\u7A7A");
        let n;
        if (this.sdkDetect) {
          if (((n = pe.detectCloseBtn()), !n))
            throw (
              _.error("SDK iframe \u5173\u95ED\u6309\u94AE\u8BC6\u522B\u5931\u8D25"),
              new Pn({ msg: "SDK iframe \u5173\u95ED\u6309\u94AE\u8BC6\u522B\u5931\u8D25" })
            );
        } else {
          this.useTf ? await cz() : await l9();
          let l = await uz(e);
          try {
            if (((n = await (this.useTf ? MI(l, e) : lz(l))), n === null))
              throw (
                _.error("iframe \u5173\u95ED\u6309\u94AE\u8BC6\u522B\u5931\u8D25"),
                new Pn({ msg: "iframe \u5173\u95ED\u6309\u94AE\u8BC6\u522B\u5931\u8D25" })
              );
          } catch (c) {
            throw (
              this.saveImg && H.screenshot(e, "detect fail"),
              _.error("\u8BC6\u522B\u5931\u8D25: " + Ee(c)),
              new Pn({ msg: Ee(c) })
            );
          }
        }
        let o = n.x + n.width / 2,
          s = n.y + n.height / 2,
          i = Lt.heatMapCoord(n, !1);
        i && ((o = i.x), (s = i.y));
        let a = globalThis.devicePixelRatio;
        (this.useTf
          ? _.info(`TF ${Dt.Log.has_detection}: [${kt(o / a)}, ${kt(s / a)}; ${o}, ${s}]`)
          : _.info(`${Dt.Log.has_detection}: [${kt(o / a)}, ${kt(s / a)}; ${o}, ${s}]`),
          (o /= a),
          (s /= a),
          _.info("\u5173\u95ED\u6309\u94AE\u70B9\u51FB\uFF0C\u5206\u6BCD"),
          Qn.sandEvent("ClickCloseVignette", {
            desc: `{"x": ${o}, "y": ${s}, "url": "${document.URL}"}`,
          }),
          (We.setting.agentStates.pendingErrorScreenshot = e),
          pe.touch(o, s));
      } catch (e) {
        throw (_.error("\u5173\u95ED\u63D2\u9875\u5F02\u5E38 ", Ee(e)), new Pn({ msg: Ee(e) }));
      }
    }
  },
  cC = class extends ve {
    constructor(e = !1, n = !1, o = "", s) {
      s = se({ name: "wait click", clickCenter: !0 }, s);
      super(s);
      this.sdkDetect = e;
      this.saveImg = n;
      this.region = o;
    }
    async *call() {
      try {
        (await H.waitForFunction(() => document.readyState === "complete", { timeout: 3e4 }),
          _.info("reward ad rs:", document.readyState),
          await Zn([5e3, 1e4]));
        let e = pe.screenshot();
        if ((_.debug("\u5C4F\u5E55\u622A\u56FE base64 \u957F\u5EA6: ", e.length), !e))
          throw new Error("\u622A\u56FE\u4E3A\u7A7A");
        let n;
        if (this.sdkDetect) {
          if (((n = pe.detectCloseBtn()), !n))
            throw (
              _.error("SDK iframe \u5173\u95ED\u6309\u94AE\u8BC6\u522B\u5931\u8D25"),
              new Rs({ msg: "SDK iframe \u5173\u95ED\u6309\u94AE\u8BC6\u522B\u5931\u8D25" })
            );
        } else {
          await cz();
          let l = await uz(e);
          try {
            if (((n = await MI(l, e)), n === null))
              throw (
                _.error("iframe \u5173\u95ED\u6309\u94AE\u8BC6\u522B\u5931\u8D25"),
                new Rs({ msg: "iframe \u5173\u95ED\u6309\u94AE\u8BC6\u522B\u5931\u8D25" })
              );
          } catch (c) {
            throw (
              this.saveImg && H.screenshot(e, "detect fail"),
              _.error("\u8BC6\u522B\u5931\u8D25: " + Ee(c)),
              new Rs({ msg: Ee(c) })
            );
          }
        }
        let o = n.x + n.width / 2,
          s = n.y + n.height / 2,
          i = Lt.heatMapCoord(n, !1);
        i && ((o = i.x), (s = i.y));
        let a = globalThis.devicePixelRatio;
        (_.info(`TF ${Dt.Log.has_detection}: [${kt(o / a)}, ${kt(s / a)}; ${o}, ${s}]`),
          (o /= a),
          (s /= a),
          _.info("\u5173\u95ED\u6309\u94AE\u70B9\u51FB\uFF0C\u5206\u6BCD"),
          Qn.sandEvent("ClickCloseVignette", {
            desc: `{"x": ${o}, "y": ${s}, "url": "${document.URL}"}`,
          }),
          (We.setting.agentStates.pendingErrorScreenshot = e),
          pe.touch(o, s));
      } catch (e) {
        throw (_.error("\u5173\u95ED\u63D2\u9875\u5F02\u5E38 ", Ee(e)), new Rs({ msg: Ee(e) }));
      }
    }
  },
  es = class extends ve {
    constructor(e, n) {
      n = se(new Rg({ name: "wait scroll into view" }), n);
      super(n.args);
      this.scrollArgs = n;
      ((this.ele = e), (this.scrollArgs = n));
    }
    async *call() {
      let { checkCovered: e, threshold: n, maxWait: o, timeout: s, silence: i } = this.scrollArgs;
      _.debug("wait scroll into view args: " + JSON.stringify(this.scrollArgs));
      let a = await H.scrollIntoViewIfNeed(this.ele, e, n, o, s);
      if (a.done) {
        _.debug("scroll done");
        return;
      }
      if (i) {
        _.error(`\u6ED1\u52A8\u5230\u89C6\u53E3\u5F02\u5E38\uFF1A ${JSON.stringify(a)}`);
        return;
      }
      if (a.failFast) throw (_.debug("scroll fail fast"), new fc());
      if (a.timeout)
        throw (
          _.info("scroll timeout report"),
          H.reportElement(this.ele),
          new Cn({ timeout: a.timeout })
        );
    }
  },
  pc = class extends ve {
    constructor(e, n) {
      n = se({ name: "goto" }, n);
      super(n);
      this.url = e;
    }
    async *call() {
      return H.open_url(this.url);
    }
  },
  Aa = class extends ve {
    async *call() {
      pe.back();
    }
  },
  go = class extends Ea {
    constructor(
      e,
      n = 5e3,
      o = Fe.ActionLevel.HIGH,
      s = Fe.OfferContentType.ZERO,
      i = new xt(),
      a,
    ) {
      a = se({ timeout: 15e4, name: "randomSwipe" }, a);
      super(a);
      this.user = e;
      this.maxWait = n;
      this.swipeLevel = o;
      this.contentType = s;
      this.preActions = i;
      this.scrollTimes = 0;
      this.scrollUp = !0;
      this.scrollTopValue = 0;
      this.swipeDownRate = 0.2;
      this.scrolledDistance = 0;
      this.viewPort = { width: 0, height: 0 };
      this.pageHeight = 0;
      this.initScrollTimes();
      let l = {
        [Fe.OfferContentType.GAME]: 0.33,
        [Fe.OfferContentType.NEWS]: 0.13,
        [Fe.OfferContentType.ZERO]: 0.2,
      };
      ((this.swipeDownRate = l[this.contentType]),
        _.info(
          `\u968F\u673A\u6ED1\u52A8[${this.contentType}, ${this.swipeLevel}], total times: ${this.scrollTimes}`,
        ));
    }
    setEnvVariables() {
      ((this.viewPort = H.get_visual_viewport()),
        (this.pageHeight = H.get_html_height()),
        (this.scrollTopValue = H.get_scroll_top()));
    }
    doScroll(e, n = !1, o) {
      return H.justScroll(e, n, o);
    }
    until() {
      this.setEnvVariables();
      let e = this.pageHeight,
        n = this.viewPort;
      _.debug(
        `random swipe: ${this.scrollTimes}, htmlHeight: ${e}, vvp.height: ${n.height}, this.scrollTopValue: ${this.scrollTopValue}`,
      );
      let o = Math.floor(e / n.height);
      this.scrollTimes > o && (this.scrollTimes = o - 1);
      let s = this.scrollTimes > 0 && n.height / e < 0.9;
      return (
        s || (this.scrollTimes = 0),
        (this.scrollUp = e - this.scrollTopValue - n.height > 60),
        this.scrollUp &&
          this.scrollTopValue > 300 &&
          (this.scrollUp = Lt.random() > this.swipeDownRate),
        _.debug(
          `\u968F\u673A\u6ED1\u52A8, times: ${this.scrollTimes}, scrollUp: ${this.scrollUp}, doScroll: ${s}`,
        ),
        new Promise(async (i, a) => {
          if (s) {
            if (this.preActions instanceof xt) _.info("pre action is noops");
            else {
              _.info("do pre action");
              for await (let u of this.preActions.__call());
            }
            let l = new Gt.Range([n.height * 0.3, n.height * 0.6]).randomPick();
            this.scrollUp || (l *= -1);
            let c = this.doScroll(l, !1, this.user);
            (_.debug(`random swipe ${c} at ${this.scrollTimes}`),
              (this.scrolledDistance += c),
              await Zn([2e3, this.maxWait]),
              this.scrollTimes--);
          }
          i(!s);
        })
      );
    }
    reset() {
      (this.initScrollTimes(),
        (this.scrollTopValue = 0),
        (this.scrollUp = !0),
        (this.scrolledDistance = 0),
        super.reset());
    }
    initScrollTimes() {
      let e = this.swipeLevel === Fe.ActionLevel.EXTREMELY_HIGH ? 25 : 14,
        n = Fe.getLevelSigmaValue(this.swipeLevel);
      this.scrollTimes = Lt.sigma_distribution_rand(n, e);
    }
  },
  Ag = class extends go {
    constructor(
      e,
      n = 5e3,
      o = Fe.ActionLevel.HIGH,
      s = Fe.OfferContentType.ZERO,
      i = new xt(),
      a,
      l,
      c,
    ) {
      c = se({ timeout: 15e4, name: "randomSwipe" }, c);
      super(e, n, o, s, i, c);
      this.user = e;
      this.maxWait = n;
      this.swipeLevel = o;
      this.contentType = s;
      this.preActions = i;
      this.ad = a;
      this.boxHeight = l;
      ((this.shadowRootHelper = new H.ShadowRootHelper(this.ad.element)),
        (this.rootInfo = this.shadowRootHelper.getInfo()),
        (this.rootInfo.clientHeight = l),
        _.debug(`shadowRootRandomSwipe: ${JSON.stringify(this.rootInfo)}, boxHeight: ${l}`));
    }
    setEnvVariables() {
      ((this.pageHeight = this.rootInfo.htmlHeight),
        (this.viewPort = { width: this.rootInfo.clientWidth, height: this.rootInfo.clientHeight }),
        (this.scrollTopValue = this.rootInfo.scrollTop));
    }
    doScroll(e, n, o) {
      return new Jn.ShadowRootElementHandler(this.ad.element, this.boxHeight, o).scroll(e, n);
    }
  },
  uC = class extends ve {
    constructor(e, n, o) {
      super(e);
      this.user = n;
      let { width: s, height: i } = H.get_visual_viewport();
      this.#t = o || { x: 0, y: 0, width: s, height: i };
    }
    #t;
    async *call() {
      let e = H.randomPointsByHeatMap(2, this.#t, this.user?.useLeft ?? !1)[0];
      if (!e) {
        _.error("random click ad action failed");
        return;
      }
      (_.info(`random click ${fn(e)}}`), (this.clickPoint = e), pe.touch(e.x, e.y));
    }
  },
  Of = class extends ve {
    constructor(e = 0, n) {
      super();
      this.closed = !1;
      this.closePoint = null;
      this.#t = 0;
      ((this.#t = e), (this.#e = Array.from(n.ads.values()).filter((o) => o instanceof je.Ad)));
    }
    #t;
    #e;
    async *call() {
      let e = this.#e.some((i) => yt.isAnchorAd(i.format));
      if (this.#e.length === 0 || !e) return;
      let [n] = H.getAnchorInsElement();
      if (n) {
        let i = n.getBoundingClientRect().height,
          { height: a } = H.get_visual_viewport();
        if (i >= a / 3) {
          let [l, c] = await H.closeAnchor(n);
          ((this.closePoint = l),
            (l ? c : !0)
              ? _.info("big anchor, first closed")
              : _.info("big anchor, first not closed, click point: " + (l ? fn(l) : "null")),
            (this.closed = c));
        }
      } else {
        _.info("no anchor ad iframe");
        return;
      }
      if (Lt.random() > this.#t) return;
      _.info("normal anchor");
      let [o, s] = await H.closeAnchor();
      this.closed = s;
    }
  },
  pC = class extends Of {
    #t = 0;
    #e;
    constructor(t = 0, e) {
      (super(t, e),
        (this.#t = t),
        (this.#e = Array.from(e.ads.values()).filter((n) => n instanceof je.Ad)));
    }
    async *call() {
      let t = this.#e.filter((i) => yt.isAnchorAd(i.format));
      if (!t.length || Lt.random() > this.#t) return;
      let e = t[0],
        n = e.close_locator?.value.startsWith(".");
      _.info(`closeAnchor findInShadowRoot: ${n}`);
      let o = async () => {
          if (n) {
            let i = H.xpathQueryAll_shadowRoot(e.element, e.close_locator.value);
            if (i.length) return i[0];
          } else {
            let i = H.xpathQuerySelectorAll(document, e.close_locator.value);
            if (i.length) return i[0];
          }
          return null;
        },
        s = await o();
      if ((_.info(`closeElement: ${s ? ce(s) : "null"}`), s)) {
        let i = await H.clickElement(s, !1, !1, void 0);
        if (i) {
          this.closePoint = i;
          let a = await o();
          if (
            (_.info(`closeElement2: ${a ? H.reportElement(a, null, !1) : "null"}`),
            !a || !H.isElementClickable(a))
          ) {
            _.info("confirm if closed failed");
            return;
          }
          this.closed = !0;
        } else {
          _.info("click close element failed");
          return;
        }
      }
    }
  },
  ku = class extends ve {
    constructor(e = !1, n = "", o = [], s) {
      super();
      this.allowRemove = e;
      this.region = n;
      this.cookieConfirmXpaths = o;
      this.user = s;
      this.eeaCountryCodes = [
        "AT",
        "BE",
        "BG",
        "HR",
        "CY",
        "CZ",
        "DK",
        "EE",
        "FI",
        "FR",
        "DE",
        "GR",
        "HU",
        "IS",
        "IE",
        "IT",
        "LV",
        "LI",
        "LT",
        "LU",
        "MT",
        "NL",
        "NO",
        "PL",
        "PT",
        "RO",
        "SK",
        "SI",
        "ES",
        "SE",
      ];
    }
    async *call() {
      if (this.cookieConfirmXpaths.length > 0) return this.closeLandingPageCookiePolicy();
      if (
        !(["GB", ...this.eeaCountryCodes].includes(this.region.toUpperCase()) || this.allowRemove)
      )
        return;
      let o = Lt.random() < 0.1,
        s =
          "//div[@class='fc-consent-root']//button[contains(@class, 'fc-button') and contains(@class, 'fc-cta-consent')]";
      o &&
        (s =
          "//div[@class='fc-consent-root']//button[contains(@class, 'fc-button') and contains(@class, 'fc-cta-do-not-consent')]");
      let i = H.xpathQuerySelectorAll(document, s, 1);
      if (i.length === 0) return;
      await Zn([1e3, 3e3]);
      let a = i[0],
        l = await H.clickElement(a, !1, !0, this.user);
      if (l) {
        await Zn([1500, 2e3]);
        let c = !1;
        (H.xpathQuerySelectorAll(document, s, 1).length === 0 && (c = !0),
          _.info(
            `[${this.region}]privacy policy \u6309\u94AE\u70B9\u51FB${c ? "\u6210\u529F" : "\u5931\u8D25"}, \u70B9\u51FB${o ? "\u4E0D\u540C\u610F" : "\u540C\u610F"}, ${H.reportElement(a, l)}`,
          ));
      } else _.error(`[${this.region}]privacy policy \u6309\u94AE\u70B9\u51FB\u5931\u8D25`);
    }
    async closeLandingPageCookiePolicy() {
      let e = this.cookieConfirmXpaths;
      if ((_.info(`[${this.region}], xpaths: ${e.length}`), e.length === 0)) return;
      let n = e.join(" | "),
        o = [];
      try {
        if (((o = H.xpathQuerySelectorAll(document, n)), o.length === 0)) {
          _.info(`[${this.region}]landing page cookie policy, \u672A\u627E\u5230\u6309\u94AE`);
          return;
        }
      } catch (a) {
        _.error(
          `[${this.region}]landing page cookie policy \u6309\u94AE\u67E5\u627E\u5931\u8D25, ${Ee(a)}`,
        );
        return;
      }
      let s = H.randomClickableLink(o);
      if (!s) {
        _.error(`[${this.region}]landing page cookie policy, no clickable button`);
        return;
      }
      (_.info(`[${this.region}]landing page cookie policy, button: ${ce(s)}`),
        await Zn([800, 3e3]));
      let i = await this.clickCookieButton(s);
      if (i) {
        await Zn([1e3, 2e3]);
        let a = !1,
          l = H.xpathQuerySelectorAll(document, n);
        ((l.length === 0 || l.filter((c) => H.isElementClickable(c)).length === 0) && (a = !0),
          _.info(
            `[${this.region}]landing page cookie policy \u6309\u94AE\u70B9\u51FB${a ? "\u6210\u529F" : "\u5931\u8D25"}, ${JSON.stringify(H.reportElement(s, i, !1))}`,
          ));
      } else
        _.error(`[${this.region}]landing page cookie policy \u6309\u94AE\u70B9\u51FB\u5931\u8D25`);
    }
    async clickCookieButton(e) {
      let n = e.getBoundingClientRect(),
        o = H.elementNotCoveredAtPoint(e, n.x + n.width / 2, n.y + n.height / 2);
      if (H.isElementClickable(e) && o)
        return (_.info("clk cookies: touch"), H.clickElement(e, !1, !0, this.user));
      {
        _.info("clk cookies: js");
        let s = e.getBoundingClientRect();
        return H.clickElementByApi(e) ? { x: s.x + s.width / 2, y: s.y + s.height / 2 } : null;
      }
    }
  };
async function uz(r) {
  if (!r.length) return Promise.reject("base64 len 0");
  let t = new Image();
  try {
    await WI(
      1e4,
      new Promise((e) => {
        ((t.onload = () => e()), (t.src = r));
      }),
    );
  } catch {
    throw new wo({ msg: "\u5B58\u5165\u56FE\u7247\u8D85\u65F6" });
  }
  return t;
}
var Nu = class extends ve {
  constructor(e) {
    super();
    this.fn = e;
  }
  async *call() {
    return this.fn();
  }
};
var Eo = class extends Ea {
    constructor(e, n) {
      n = se({ timeout: 3e3, polling: 500, name: "findAll" }, n);
      super(n);
      this.elements = [];
      this.locator = e;
    }
    static {
      this.errors = new _o(mi.errors, rn);
    }
    async until() {
      if (!this.locator) return !0;
      try {
        this.locator.by === "xpath" &&
          (this.elements = H.xpathQuerySelectorAll(document, this.locator.value));
      } catch (e) {
        this.hasError(e, this.errors);
      }
      return this.elements.length > 0;
    }
    reset() {
      ((this.elements = []), super.reset());
    }
    first() {
      return this.elements[0] || null;
    }
  },
  _a = class extends Ea {
    constructor(e, n, o) {
      o = se({ timeout: 3e3, polling: 500, name: "findAllInShadowRoot" }, o);
      super(o);
      this.root = e;
      this.elements = [];
      this.locator = n;
    }
    static {
      this.errors = new _o(mi.errors, rn);
    }
    async until() {
      if (!this.locator) return !0;
      try {
        this.locator.by === "xpath" &&
          (this.elements = H.xpathQueryAll_shadowRoot(this.root, this.locator.value));
      } catch (e) {
        this.hasError(e, this.errors);
      }
      return this.elements.length > 0;
    }
    reset() {
      ((this.elements = []), super.reset());
    }
    first() {
      return this.elements[0] || null;
    }
  },
  ai = class extends Ea {
    static {
      this.errors = new _o(mi.errors, rn, Cn);
    }
    constructor(t, e) {
      ((e = se({ name: "findAllOf", timeout: 1e4, polling: 1e3 }, e)),
        super(e),
        (this.locators = t),
        (this.elements = new Map()));
    }
    async until() {
      let t;
      for (let e of this.locators)
        if (!this.elements.has(e))
          try {
            let n = H.xpathQuerySelectorAll(document, e.value);
            n.length && this.elements.set(e, n);
          } catch (n) {
            this.hasError(n, rn) && (t = n);
          }
      return this.locators.length === this.elements.size;
    }
  };
var Lf = 0,
  tn = class {
    constructor(t, e = new vr()) {
      this.agentType = "base";
      this.url_elements = new Map();
      this.startAt = Date.now();
      if (((this.setting = this.parseSetting(t)), (this.args = e), !Lf)) {
        let n = (o) => {
          Lf = window.setTimeout(() => {
            (Lf && window.clearTimeout(Lf), this.onDestroy(), n(o));
          }, o);
        };
        n(this.setting.interval);
      }
    }
    collect_ads(t) {
      let e = [];
      return (
        t &&
          t.length > 0 &&
          t.forEach((n) => {
            e.push(new je.GoogleAd(n.name, n.ctr, n.format, { ...n }));
          }),
        e
      );
    }
    parseSetting(t = "") {
      let e = yt.Setting.fromString(t);
      return (
        this.onRecover(e),
        _.debug("stage parsed: ", JSON.stringify(e.agentStates.stage)),
        e.pages.forEach((o, s) => {
          let i = [];
          (this.url_elements.set(new RegExp(o.pattern), i),
            i.push(...this.collect_ads(o.ads)),
            o.xpath && i.push(new je.Locator("xpath", o.xpath)),
            (o.pageKey = `page_${s + 1}`));
        }),
        e
      );
    }
    async exe() {
      _.info("current url ", H.current_url());
      let t = 0;
      try {
        for await (let e of this.genChain().__call())
          e && e instanceof fe.AdxEvent && (e.handle(this), (t = e.time_consuming));
      } catch (e) {
        let n = Ee(e);
        _.fatal(`\u4EFB\u52A1\u6267\u884C\u51FA\u9519\uFF1A${n}`);
      }
      (_.debug("current action cost", t), this.done());
    }
    find_page_ads_action(t, e, n, o, s = "find_page_ads") {
      return new ut(
        { name: "find ads action" },
        new Fn(() => document.readyState === "complete", { timeout: 3e4 }),
        new ai([...(o ? [o.locator] : [...t.ads.keys()])], { name: s, timeout: n }).thenDo((i) => {
          let a = (p) => {
              let m = t.ads.get(p),
                f = p.value.match(/contains\(@id,\s?'(.*?)'\)/);
              return m ? m.name : f?.length ? f[1] : p.value;
            },
            l = [];
          for (let [p, m] of i.elements.entries()) {
            let f = !1;
            if (t.ads.has(p)) {
              let h = m[0];
              (m.length > 1 && (h = m[Lt.randomInt(0, m.length)]),
                (t.ads.get(p).element = h),
                o && t.ads.get(p).name === o.name && (o.element = h),
                (f = h.dataset.loadComplete === "true"));
            }
            l.push(a(p) + (f ? "" : ":F"));
          }
          let c = s && s === "find_page_ads" ? "" : s + " ";
          _.info(c + "\u53D1\u73B0\u7684\u5E7F\u544A\uFF1A" + l.join(", "));
          let u = [];
          if (o) u.push(new Ce(o.element ? kr.ImpressionEvent : kr.ImpressionFailedEvent, o));
          else
            for (let p of t.ads.values())
              u.push(new Ce(p.element ? kr.ImpressionEvent : kr.ImpressionFailedEvent, p));
          return (u.length && e && u.push(new Jt(e)), new ut({ name: s }, ...u));
        }),
      );
    }
    view_page_action(t) {
      return () => {
        _.info(`start view page at pv: ${t.pv}/${this.setting.pv}`);
        let e = this.page_ad_action(t);
        if (e) return e;
        _.info("\u65E0\u5E7F\u544A\u70B9\u51FB");
        let n = [];
        for (let o of t.ads.values())
          o.element && o.format === yt.AdFormat.FLOATING && n.push(this.closeFloatingAd(o));
        if (!t.locator)
          return new ut(
            {},
            ...n,
            new Jt(5e3, { timeEnd: 1e4 }),
            new lt("info", () => "\u65E0\u7AD9\u5185\u70B9\u51FB, " + H.current_url()),
            this.handleUnexpectedVignette(t),
            this.swipe_ssp_page_action(t),
          );
        if (this.setting.pv === 1) {
          if (Lt.random() >= this.setting.interstitial_ad_compensation)
            return new ut({}, ...n, this.swipe_ssp_page_action(t), this.impressionLazyAd(t));
          _.info("\u63D0\u5347\u63D2\u5C4F\u70B9\u51FB\u7387");
        } else if (t.pv === this.setting.pv)
          return (
            _.info("last pv: " + t.pv),
            new ut({}, ...n, this.swipe_ssp_page_action(t), this.impressionLazyAd(t))
          );
        return (
          _.info("\u968F\u673A\u4E00\u6B21\u7AD9\u5185\u8DF3\u8F6C"),
          new ut(
            {},
            ...n,
            new lt("info", "close anchor before in site jump"),
            this.close_anchor_action(this.setting.anchor_close_ctr, t),
            this.randomInSiteJump(t),
          )
        );
      };
    }
    showTopElementOnScreen() {
      return new xt().thenDo(() => {
        let { width: t, height: e } = H.get_visual_viewport(),
          n = document.elementFromPoint(t / 2, e / 2);
        return (_.info("top element: ", ce(n)), new xt());
      });
    }
    handleUnexpectedVignette(t, e = !0, n = !0) {
      return () => {
        if (!this.isVignetteAd()) return (_.info("not vig, quit"), new xt());
        let o = t.url;
        ((t.url = H.current_url()), this.urlChange(t));
        let s;
        if (e) {
          this.find_page_ads_action(t, new Gt.Range([1e3, 3e3]).randomPick(), 1e4);
          for (let a of t.ads.values())
            if (a.element) {
              ((s = a),
                _.info(
                  `\u975E\u9884\u671F\u63D2\u9875\u5E7F\u544A ${a.name}\uFF0C\u8BB0\u5F55 impression`,
                ));
              break;
            }
        }
        if (n) {
          let a = this.page_ad_action(t);
          if (a) return (_.info("\u70B9\u51FB\u5F39\u51FA\u7684\u63D2\u9875\u5E7F\u544A"), a);
          _.info("\u4E0D\u70B9\u51FB\u975E\u9884\u671F\u63D2\u9875\u5E7F\u544A\uFF0C\u5173\u95ED");
        }
        let i = () => (
          (t.url = o),
          this.urlChange(t),
          _.info(() => `vig, before: ${H.current_url()}`),
          new xt().thenDo(() => {
            let a = [new Ce(fe.NextAgentCancel)];
            return (
              this.isVignetteAd()
                ? a.push(
                    new lt("info", () => `url after vig: ${H.current_url()}`),
                    new lt("info", `${Dt.Log.catch_you_result}\u5931\u8D25\uFF0Cback`),
                    this.showTopElementOnScreen(),
                    new Aa(),
                    new ts((l) => !this.isVignetteAd(l), {
                      timeout: Dt.PAGE_LOADING_TIMEOUT,
                      polling: 1e3,
                    }).thenDo((l) =>
                      l.isTimeout
                        ? new ut(
                            {},
                            new lt(
                              "info",
                              () => "back close vig failed, readyState: " + document.readyState,
                            ),
                            new aC("after vig back", this.setting.save_img, 1),
                          )
                        : new xt(),
                    ),
                    new lt("info", () => `url after back: ${H.current_url()}`),
                    this.showTopElementOnScreen(),
                  )
                : a.push(
                    new lt("info", () => `url after vig: ${H.current_url()}`),
                    new lt("info", `${Dt.Log.catch_you_result}\u6210\u529F`),
                  ),
              new ut({}, ...a)
            );
          })
        );
        return new xr(
          [Pn],
          { name: "suppress at vignette" },
          new lt("info", Dt.Log.catch_you),
          new Jt(8e3, { timeEnd: 15e3 }),
          this.showTopElementOnScreen(),
          new ir(this.setting.type, new vr(s)),
          new Iu(
            this.setting.tfjs,
            this.setting.sdk_detect,
            this.setting.save_img,
            this.setting.region,
            { name: "close vignette ad" },
          ),
          new lt("info", "\u7B49\u5F85\u63D2\u9875\u5173\u95ED"),
          new ts((a) => !this.isVignetteAd(a), { timeout: Dt.PAGE_LOADING_TIMEOUT, polling: 1e3 }),
          i(),
        ).thenDo((a) =>
          a.hasError(a.exc, Pn)
            ? (a.exc.message && _.error("\u5173\u95ED\u63D2\u9875\u5F02\u5E38: ", a.exc.message),
              new ut({ name: "in site jump redo" }, i()))
            : new xt(),
        );
      };
    }
    scrollElementIntoView(t, e, n = !0, o) {
      return new xr(
        [Cn, fc],
        { name: "scroll into view" },
        n ? this.handleUnexpectedVignette(t) : new xt(),
        new es(e, o),
      ).thenDo((s) => {
        if (n) {
          if (((o.silence = !0), s.hasError(s.exc, Cn)))
            return (
              _.info(
                "\u6ED1\u52A8\u8D85\u65F6\uFF0C\u5C1D\u8BD5\u68C0\u6D4B\u662F\u5426\u88AB\u63D2\u9875\u906E\u6321",
              ),
              new ut(
                { name: "try close anchor or vig" },
                this.close_anchor_action(1, t).thenDo((i) =>
                  i.closed ? new es(e, o) : br(this.handleUnexpectedVignette(t)),
                ),
              )
            );
          if (s.hasError(s.exc, fc))
            return new ut(
              {},
              new lt(
                "info",
                "\u6ED1\u52A8\u5FEB\u901F\u4E2D\u65AD\uFF0C\u5904\u7406\u540E\u7EE7\u7EED",
              ),
              this.close_anchor_action(1, t),
              this.handleUnexpectedVignette(t),
              new es(e, o),
            );
        } else s.hasError(s.exc, Error) && _.info("\u6ED1\u52A8\u5F02\u5E38: ", Ee(s.exc));
        return new xt();
      });
    }
    async triggerElement(t) {
      let e = t.trigger || this.setting.global_trigger;
      if (!e) return (_.info("\u65E0 trigger \u914D\u7F6E"), null);
      if ((_.info("trigger: " + JSON.stringify(e)), Lt.random() >= e.ctr)) return null;
      let n = H.xpathQuerySelectorAll(document, e.trigger_xpath, 1);
      if (!n.length)
        return (_.info("\u672A\u627E\u5230 trigger \u5143\u7D20 " + e.trigger_xpath), null);
      let o = !1,
        s = null;
      for await (let p of this.close_anchor_action(1, t).call())
        if (p instanceof Of) {
          ((o = p.closed), (s = p.closePoint));
          break;
        }
      s && !o && _.info("close before trigger failed");
      let i = s ? o : !0,
        a = [() => H.clickElementByApi(n[0]), () => H.clickElement(n[0], !0)];
      i && Lt.random() < 0.3 && a.reverse();
      let l = await a[0]();
      if (
        !l &&
        (_.info(a[0] + " trigger \u70B9\u51FB\u5931\u8D25\uFF0C\u5207\u6362"),
        a.reverse(),
        (l = await a[0]()),
        !l)
      )
        return (
          _.info(a[0] + " trigger \u70B9\u51FB\u5931\u8D25\uFF0C\u4E0D\u518D\u5C1D\u8BD5"),
          null
        );
      await H.waitForFunction(() => H.xpathQuerySelectorAll(document, e.jump_xpath).length > 0, {
        timeout: 3e4,
        polling: 2e3,
      });
      let c = H.xpathQuerySelectorAll(document, e.jump_xpath),
        u = H.randomElement(c, H.isElementOnVvp);
      return (_.info("trigger jump element: ", ce(u)), u);
    }
    randomInSiteJump(t, e = "try find element") {
      return new ai([t.locator], { name: e }).thenDo(async (n) => {
        let o = n.elements.get(t.locator) || [],
          s = await this.triggerElement(t),
          i = !!s,
          a = s || H.randomClickableLink(o);
        return a
          ? (_.info("\u7AD9\u5185\u8DF3\u8F6C\u5143\u7D20\uFF1A " + ce(a)),
            new ut(
              { name: "in_site_jump" },
              i
                ? new xt()
                : new ut(
                    { name: "find in site jump" },
                    this.scrollElementIntoView(t, a, !0, {
                      threshold: 0.8,
                      maxWait: this.setting.max_wait,
                    }),
                    this.impressionLazyAd(t),
                  ),
              new xr(
                [Error],
                { name: "do in site jump" },
                this.handleUnexpectedVignette(t),
                new ir(this.setting.type, new vr()),
                new ho(a, {
                  name: "in_site_jump",
                  autoScroll: !i,
                  userHabit: this.setting.userHabit,
                  avoidAdClick: !0,
                }).thenDo((l) =>
                  l.clickPoint
                    ? new xt()
                    : new ut(
                        {},
                        new lt(
                          "info",
                          "\u7AD9\u5185\u8DF3\u8F6C\u70B9\u51FB\u4F4D\u7F6E\u53EF\u80FD\u662F\u5E7F\u544A\uFF0C\u5904\u7406\u540E\u518D\u70B9",
                        ),
                        this.handleUnexpectedVignette(t),
                        this.close_anchor_action(1, t),
                        new ho(a, {
                          name: "in_site_jump",
                          autoScroll: !i,
                          userHabit: this.setting.userHabit,
                          avoidAdClick: !0,
                        }).thenDo((c) =>
                          c.clickPoint
                            ? new xt()
                            : new ut(
                                {},
                                new lt(
                                  "info",
                                  "\u7AD9\u5185\u8DF3\u8F6C\u70B9\u51FB\u4F4D\u7F6E\u53EF\u80FD\u662F\u5E7F\u544A\uFF0C\u5904\u7406\u5931\u8D25\uFF0C\u7ED3\u675F",
                                ),
                                new ge(new He(), { name: "no forward insite jump" }),
                              ),
                        ),
                      ),
                ),
                new ts((l) => l !== t.url, {
                  timeout: Dt.PAGE_LOADING_TIMEOUT,
                  polling: 1e3,
                }).thenDo((l) =>
                  l.isTimeout ? new lt("info", "click nothing") : new lt("info", "is vig"),
                ),
                new Ce(fe.NextAgentCancel).thenDo(() => this.in_site_jump_action(t)),
                new lt("info", "after in site jump"),
              ).thenDo((l) => (l.exc instanceof He ? new ge(l.exc) : new xt())),
            ))
          : new ut(
              {},
              new lt(
                "info",
                "\u65E0\u7AD9\u5185\u8DF3\u8F6C\uFF0C\u968F\u673A\u6ED1\u52A8\u540E\u7ED3\u675F pv",
              ),
              this.swipe_ssp_page_action(t),
              new ge(new He(), { name: "no forward insite jump" }),
            );
      });
    }
    isVignetteAd(t) {
      return Fa(t);
    }
    in_site_jump_action(t) {
      t.url = H.current_url();
      let e = [];
      for (let [n, o] of this.url_elements)
        if (n.test(t.url)) {
          e = o;
          break;
        }
      return (
        t.set_elements(...e),
        this.match_page_config(t),
        _.info("in site jump url: " + t.url),
        this.isVignetteAd(t.url) ? this.vignette_ad_action(t) : new ge(new as())
      );
    }
    vignette_ad_action(t) {
      let e = (n) => {
        let o = this.page_ad_action(n);
        if (o) return (_.info("\u63D2\u9875\u5E7F\u544A\u70B9\u51FB"), o);
        let s = (i) => [
          new Ce(fe.NextAgentCancel),
          new lt("info", i),
          new ir("BackPageAgent", new _u()),
          new lt("info", () => `url before back: ${H.current_url()}`),
          this.showTopElementOnScreen(),
          new Aa(),
          new ts((a) => !this.isVignetteAd(a), { timeout: Dt.PAGE_LOADING_TIMEOUT, polling: 1e3 }),
          new lt("info", () => `url after back: ${H.current_url()}`),
          this.showTopElementOnScreen(),
          new go(
            this.setting.userHabit,
            this.setting.max_wait,
            this.setting.random_swipe_level,
            this.setting.content_type,
            new xt(),
            { name: "random swipe after vignette" },
          ),
          new Jt(5e3, { timeEnd: 1e4 }),
          new Ce(fe.NextAgentCancel),
          new lt("info", "\u70B9\u51FB\u672A\u89E6\u53D1\u8DF3\u8F6C\uFF0Cpv \u7ED3\u675F"),
          new ge(new He()),
        ];
        _.info("\u672A\u70B9\u63D2\u9875\u5E7F\u544A\uFF0C\u5173\u95ED");
        for (let i of n.ads.values())
          if (i.element && i.format === yt.AdFormat.INTERSTITIAL)
            return (
              _.info("\u63D2\u9875\u5E7F\u544A " + i.name),
              new xr(
                [Pn],
                { name: "suppress at vignette" },
                new lt("info", "\u51C6\u5907\u5173\u95ED\u63D2\u9875"),
                new Jt(5e3, { timeEnd: 1e4 }),
                this.showTopElementOnScreen(),
                new ir(this.setting.type, new vr(i)),
                new Iu(
                  this.setting.tfjs,
                  this.setting.sdk_detect,
                  this.setting.save_img,
                  this.setting.region,
                  { name: "close vignette ad" },
                ),
                new lt("info", "\u7B49\u5F85\u63D2\u9875\u5173\u95ED"),
                new ts((a) => !this.isVignetteAd(a) && document.readyState !== "complete", {
                  timeout: Dt.PAGE_LOADING_TIMEOUT,
                  polling: 1e3,
                }),
                ...s(`${Dt.Log.detect_failed}\u9519\u8BEF\uFF0C\u4F7F\u7528 back \u8865\u6551`),
              ).thenDo((a) =>
                a.hasError(a.exc, Pn)
                  ? (a.exc.message &&
                      _.error("\u5173\u95ED\u63D2\u9875\u5F02\u5E38: ", a.exc.message),
                    new ut(
                      { name: "in site jump redo" },
                      ...s(
                        `${Dt.Log.detect_failed}\u5931\u8D25\uFF0C\u4F7F\u7528 back \u5173\u95ED\u3002\u91CD\u65B0\u8FDB\u884C`,
                      ),
                    ))
                  : a.exc instanceof He
                    ? new ge(a.exc)
                    : new Ce(fe.NextAgentCancel),
              )
            );
        return new ge(new as());
      };
      return this.find_page_ads_action(
        t,
        new Gt.Range([1e3, 5e3]).randomPick(),
        1e4,
        void 0,
        "find_vignette_ad",
      ).thenDo(() => e(t));
    }
    swipe_ssp_page_action(t) {
      return new Tu(
        1,
        { name: "swipe_ssp_page" },
        new lt("info", "\u968F\u673A\u6ED1\u52A8\u9875\u9762"),
        new go(
          this.setting.userHabit,
          this.setting.max_wait,
          Fe.ActionLevel.LOW,
          this.setting.content_type,
        ),
        new Jt(2e3, { timeEnd: this.setting.max_wait }),
      );
    }
    click_ad_action(t, e, n = "") {
      let o = t.format === yt.AdFormat.INTERSTITIAL,
        s = yt.isStaticAd(t.format),
        i = (c) =>
          new Eo(t.locator, { name: "try find refresh ad" }).thenDo(
            (u) => (
              u.elements.length > 0 &&
                (_.info(`[${c}] found refresh ad, ` + ce(u.elements[0])),
                (t.element = u.elements[0])),
              new xt()
            ),
          ),
        a = () => {
          let c = s
              ? new xt()
              : new ut(
                  { name: "swipe_to_ad" },
                  this.scrollElementIntoView(e, t.element, !0, {
                    threshold: 0.8,
                    maxWait: this.setting.max_wait,
                  }),
                ),
            u = [];
          return (t.refreshing && u.push(i("swipe")), u.push(c), new ut({}, ...u));
        },
        l = () => {
          let c = t.element instanceof HTMLIFrameElement,
            u = c
              ? new Mg(t, this.setting.save_img, this.setting.userHabit, { name: n })
              : new Bg(t, this.setting.userHabit, { name: n }).thenDo((m) =>
                  m.clickFailed
                    ? new ut(
                        {},
                        new lt("info", `${c ? "click ad iframe" : "click plain ad"} cancel`),
                        new Ce(fe.NextAgentCancel),
                        new ge(new $o()),
                      )
                    : m.clickType === "cancel"
                      ? new ge(new $o())
                      : new ut(
                          { name: "waiting landing page" },
                          new lt("info", "\u7B49\u5F85\u843D\u5730\u9875\u8DF3\u8F6C"),
                          new Jt(Dt.PAGE_LOADING_TIMEOUT, {
                            timeEnd: Dt.PAGE_LOADING_TIMEOUT + 3e4,
                          }),
                          new ge(new He()),
                        ),
                ),
            p = [];
          return (
            t.refreshing && p.push(i("click")),
            p.push(new lt("info", `${c ? "click ad iframe" : "click plain ad"} click`)),
            p.push(u),
            new ut({}, ...p)
          );
        };
      return () =>
        new ut(
          { name: n },
          new lt("info", "find ad iframe"),
          a(),
          this.impressionLazyAd(e),
          new Jt(2e3, { timeEnd: 5e3, name: "impression_duration" }),
          new lt("info", Dt.Log.ad_click),
          o ? new xt() : this.handleUnexpectedVignette(e),
          new ir("LandingPageAgent", new is({ pageView: e, ad: t })),
          l(),
        );
    }
    click_page_ad_action(t, e) {
      let n = t.format === yt.AdFormat.INTERSTITIAL,
        o = yt.isAnchorAd(t.format);
      return new ut(
        { name: `click ad: ${t.name}` },
        new xr(
          [$o, He],
          {},
          new lt("info", () => "\u51C6\u5907\u70B9\u51FB\u5E7F\u544A " + t.name),
          this.click_ad_action(t, e, t.name),
        ).thenDo((s) =>
          s.exc
            ? s.exc instanceof He
              ? new ge(new He())
              : new ut(
                  { name: `not click ad, swipe: ${t.name}` },
                  new lt(
                    "info",
                    `ad click canceled, ad is: ${n ? "Vig" : o ? "Anchor" : "Banner"}`,
                  ),
                  n ? this.handleUnexpectedVignette(e, !1, !1) : new xt(),
                  o ? this.close_anchor_action(1, e) : new xt(),
                  this.swipe_ssp_page_action(e),
                  new ge(new He()),
                )
            : new xt(),
        ),
      );
    }
    close_anchor_action(t = 0, e) {
      return new Of(t, e);
    }
    click_page_ad_lazy_action(t, e) {
      if (t.element) return this.click_page_ad_action(t, e);
      let n = t.container_locator;
      return new Ff(
        () => (
          _.info("scroll find lazy ad...."),
          [t.locator, n]
            .map((o) => H.xpathQuerySelectorAll(document, o.value))
            .filter((o) => o.length > 0)
            .flat()
        ),
        { userHabit: this.setting.userHabit },
      ).thenDo((o) =>
        o.isTimeout || (o.hitBottom && o.foundElements.length < 1) || !o.foundElements.length
          ? (_.info("find lazy ad failed, click cancel"), new xt())
          : ((t.element = o.foundElements[0]),
            _.info("\u53D1\u73B0\u7684\u5E7F\u544A(lazy)\uFF1A" + t.name),
            new ut({}, new Ce(kr.ImpressionEvent, t), this.click_page_ad_action(t, e))),
      );
    }
    impressionLazyAd(t) {
      let e = [];
      for (let n of t.ads.values())
        yt.isLazyAd(n.format) &&
          e.push(this.find_page_ads_action(t, 0, 5e3, n, "find_lazy_ad " + n.name));
      return e.length ? new xr([Error], {}, ...e) : new xt();
    }
    page_ad_action(t) {
      let e = null,
        n = 0;
      for (let o of t.ads.values())
        if ((n++, this.should_click_page_ad(o, n))) {
          if (o.element) {
            let s = [];
            return (
              e
                ? s.push(new Jt(4e3, { timeEnd: 6e3 }), this.closeFloatingAd(e))
                : o.format === yt.AdFormat.FLOATING && s.push(new Jt(4e3, { timeEnd: 6e3 })),
              new ut({}, ...s, this.click_page_ad_action(o, t))
            );
          } else if (yt.isLazyAd(o.format)) return this.click_page_ad_lazy_action(o, t);
        } else o.element && o.format === yt.AdFormat.FLOATING && (e = o);
      return null;
    }
    reward_ad_action(t) {
      return new xt().thenDo(() => {
        if (![...t.ads.values()].some((a) => a.format === yt.AdFormat.REWARD && a.element))
          return new xt();
        let n = [...t.ads.values()].filter((a) => a.format === yt.AdFormat.REWARD && a.element);
        if (n.length === 0) return new xt();
        let o = [...t.ads.values()].filter((a) => a.format === yt.AdFormat.REWARD),
          s = 0,
          i;
        for (let a of n) {
          if ((s++, this.should_click_page_ad(a, s)))
            return new ut(
              {},
              new lt("info", "\u70B9\u51FB\u6FC0\u52B1\u5E7F\u544A"),
              this.click_page_ad_action(a, t),
              new Jt(1e3, { timeEnd: 2e3 }),
            );
          i = a;
        }
        return new ut(
          {},
          new lt("info", "\u5173\u95ED\u6FC0\u52B1\u5E7F\u544A"),
          new xr(
            [Rs],
            {},
            this.showTopElementOnScreen(),
            new ir(this.setting.type, new vr(i)),
            new cC(this.setting.sdk_detect, this.setting.save_img, this.setting.region, {
              autoScroll: !1,
              userHabit: this.setting.userHabit,
              avoidAdClick: !0,
              name: "close reward",
            }),
            new lt("info", "wait reword to close"),
            new Ng(
              async () => {},
              async () =>
                o.every((l) => H.xpathQuerySelectorAll(document, l.locator.value).length === 0),
              { timeout: 8e3, polling: 500 },
            ),
          ).thenDo((a) =>
            a.hasError(a.exc, Rs)
              ? (a.exc.message && _.error("\u5173\u95ED reword \u5F02\u5E38: ", a.exc.message),
                new ut(
                  { name: "close reward failed" },
                  new lt("info", "close reward failed, quit"),
                  new ge(new He()),
                ))
              : a.exc instanceof He
                ? new ge(a.exc)
                : new Ce(fe.NextAgentCancel),
          ),
        );
      });
    }
    closeFloatingAd(t) {
      return t.close_locator
        ? new Eo(t.close_locator, {
            name: "close_floating_ad",
            timeout: 15e3,
            polling: 1e3,
          }).thenDo((e) => {
            let n = e.first();
            return n
              ? new ut(
                  { name: "close_floating_ad" },
                  new lt("info", "\u5173\u95ED\u6D6E\u5C42\u5E7F\u544A"),
                  new ho(n, {
                    name: "close_floating_ad",
                    userHabit: this.setting.userHabit,
                    avoidAdClick: !1,
                  }),
                  new Jt(3e3, { timeEnd: 5e3 }),
                  new ai([t.close_locator], {
                    name: "check floating close",
                    timeout: 5e3,
                    polling: 1e3,
                  }).thenDo(
                    (o) => (
                      Array.from(o.elements.values())
                        .flat()
                        .filter((i) => H.isElementClickable(i)).length &&
                        _.info(
                          "\u5173\u95ED\u6D6E\u5C42\u5E7F\u544A\u5931\u8D25 ",
                          t.close_locator.value,
                        ),
                      new xt()
                    ),
                  ),
                )
              : (_.info("floating close btn not found"), new xt());
          })
        : (_.error(`floating[${t.name}]cfg error`), new xt());
    }
    should_click_page_ad(t, e) {
      let n = t.ctr;
      n >= 0.06 && (n = 0.046);
      let o = Lt.random() < n;
      if (this.setting.skip_click)
        return (o && this.setting.agentStates.stage.need_sup_count++, !1);
      if (o) return !0;
      if (!this.setting.is_sup || this.setting.agentStates.stage.sup_success) return !1;
      let s = this.setting.agentStates.stage.pv * 0.45,
        i = e * 0.35,
        a = 1 * s * i;
      return Lt.random() < a
        ? (_.info("\u8865\u70B9 " + t.name), (this.setting.agentStates.sup_ad_name = t.name), !0)
        : !1;
    }
    urlChange(t) {
      for (let e of this.url_elements) {
        let [n, o] = e;
        if ((_.debug("pattern match ", n.toString(), n.test(t.url)), n.test(t.url))) {
          t.set_elements(...o);
          break;
        }
      }
      this.match_page_config(t);
    }
    match_page_config(t) {
      for (let e of this.setting.pages)
        if (new RegExp(e.pattern).test(t.url)) {
          ((t.trigger = e.trigger), (t.early_click = e.early_click));
          break;
        }
    }
    early_click_action(t, e, n = "early_click") {
      let o = (i) => {
          if (i.elements.length) {
            let a = i.first();
            return new ut(
              {},
              new lt("info", "early click ele: " + ce(a)),
              this.scrollElementIntoView(t, a, !0, { maxWait: this.setting.max_wait }),
              new ho(a, {
                autoScroll: !1,
                avoidAdClick: !0,
                userHabit: this.setting.userHabit,
              }).thenDo((l) => (l.clickPoint || _.info("early click failed"), new xt())),
              new Jt(1e3, { timeEnd: 2e3 }),
            );
          } else _.info("early click ele not found");
          return new xt();
        },
        s = (t.early_click || [])
          .filter((i) => e === i.after_find_ads && Lt.random() < i.rate)
          .map((i) =>
            new Eo(new je.Locator("xpath", i.xpath), {
              name: "early_click",
              timeout: Math.max(10 - (t.pv - 1) * 2, 2) * 1e3,
              polling: 1e3,
            }).thenDo(o),
          );
      return s.length
        ? (s.unshift(new Fn(() => document.readyState === "complete", { timeout: 3e4 })),
          new xr([Error], {}, ...s))
        : (_.info(`no early click action, after: ${e}, defines: ${t.early_click?.length || 0}`),
          new xt({ name: "no early click" }));
    }
    page_view_start_action(t) {
      ((t.url = H.current_url()), this.urlChange(t));
      let e = (n) =>
        new go(
          this.setting.userHabit,
          this.setting.max_wait,
          n,
          this.setting.content_type,
          new xt(),
          {
            name: "random swipe before pv",
            timeout: Array.from(t.ads.values()).some((o) => o.format === yt.AdFormat.REWARD)
              ? 27e4
              : 15e4,
          },
        );
      return new ut(
        { name: `pv start: ${t.url}` },
        new Ce(kr.PVEvent, t.url),
        this.setting.fast_bounce
          ? new ut(
              { name: "fast_bounce" },
              this.early_click_action(t, !1),
              this.find_page_ads_action(
                t,
                0,
                new Gt.Range([2e3, 7e3]).randomPick(),
                void 0,
                "find_ads_fast",
              ),
              this.early_click_action(t, !0),
              new ge(new He(), { name: "fast_bounce" }),
            )
          : new ut(
              { name: "find_page_ads" },
              new ku(
                this.setting.remove_cookie_dialog,
                this.setting.region,
                this.setting.cookie_confirm_xpaths,
                this.setting.userHabit,
              ),
              this.early_click_action(t, !1),
              this.find_page_ads_action(t, new Gt.Range([1e3, 3e3]).randomPick(), 2e4),
              this.early_click_action(t, !0),
              this.discoverNewAds(t),
              this.reward_ad_action(t),
              this.close_anchor_action(this.setting.anchor_close_ctr, t),
              e(this.setting.random_swipe_level).thenDo((n) => new xt()),
            ),
      ).thenDo(() => new ut({ name: `view page: ${t.url}` }, this.view_page_action(t)));
    }
    discoverNewAds(t) {
      return new xr([Error], { name: "find new ads" }, () => {
        if (this.setting.discover_new_ad !== 1) return new xt();
        let e = H.discoverPageAds();
        if (e.length) {
          let n = Array.from(t.ads.values())
            .map((o) => {
              let i = H.xpathQuerySelectorAll(document, o.locator.value, 1)[0];
              return i && i.getBoundingClientRect().width * i.getBoundingClientRect().height >= 10
                ? i
                : null;
            })
            .filter(Boolean);
          e.forEach((o) => {
            if (n.every((i) => !i.isSameNode(o))) {
              let i = o.id;
              if (i) {
                i = i.split("/").pop() || i;
                let a = t.pv;
                (_.info(`find new ad: ${i} at page[${a}]`),
                  (this.setting.agentStates.stage.likely_ads[i] = a.toString()));
              }
            }
          });
        }
        return new xt();
      }).thenDo((e) => (e.exc && _.info("find new ad error: " + e.exc), new xt()));
    }
    page_view_action(t) {
      return new xt().thenDo(
        () =>
          new ut(
            { name: "before page view" },
            new lt("info", "needReopen", () => this.setting.agentStates.reopenSiteUrl),
            this.setting.agentStates.reopenSiteUrl
              ? new ut(
                  { name: "reopen site url" },
                  new Fn(() => ((this.setting.agentStates.reopenSiteUrl = !1), !0)),
                  new ir(this.setting.type, new vr()),
                  new pc(this.setting.offer.site_url),
                  new lt("info", "\u7B49\u5F85\u91CD\u5F00\u4E3B\u7AD9"),
                  new Jt(Dt.PAGE_LOADING_TIMEOUT, { timeEnd: Dt.PAGE_LOADING_TIMEOUT + 3e4 }),
                )
              : new xt(),
            new lt("info", "isWait", () => this.setting.agentStates.waitHibernate),
            new iC(
              () => this.setting.agentStates.waitHibernate,
              new ut(
                {},
                new Jt(Dt.PAGE_LOADING_TIMEOUT, { timeEnd: Dt.PAGE_LOADING_TIMEOUT + 3e4 }),
                new lt("info", "waiting page refresh, no more actions"),
              ),
              { name: "guard wait refresh" },
            ),
            new xr(
              [pi],
              { name: "page_view" },
              new Ce(fe.AdxEvent, "pv", t.toString()),
              new Fn(
                () => this.setting.pages.some((e) => new RegExp(e.pattern).test(H.current_url())),
                { timeout: 3e4, name: "load_ssp_page" },
              ).thenDo(() => this.page_view_start_action(t)),
            ).thenDo((e) => this.page_view_end_action(e, t)),
          ),
      );
    }
    page_view_end_action(t, e) {
      return ((this.setting.agentStates.reopenSiteUrl = !0), new xt({ name: "page_view_end" }));
    }
    genChain() {
      let t = [];
      for (let e = 0; e < this.setting.pv - this.setting.agentStates.stage.pv; e++) {
        let n = new je.PageView();
        ((n.pv = this.setting.agentStates.stage.pv + (e + 1)), t.push(n));
      }
      return t.length === 0
        ? new xt({ name: "no pv left" })
        : new ut(
            { name: "user_view" },
            new Ce(kr.UVEvent, `\u5269\u4F59 pv \u6570: ${t.length}-${this.setting.pv}`),
            ...t.map((e) => this.page_view_action(e)),
          );
    }
    onRecover(t) {
      _.getCollector().recover(
        t.agentStates.loggers,
        t.agentStates.logSeq,
        t.agentStates.reportLoggers,
        t.agentStates.lastReportedOffset,
      );
    }
    onDestroy() {
      let [t, e] = _.getCollector().getState();
      ((this.setting.agentStates.logSeq = t),
        (this.setting.agentStates.loggers = e),
        (this.setting.agentStates.reportLoggers = _.getCollector().getReportLoggers()),
        (this.setting.agentStates.stage.trace = e.map(
          (l) => `${l.level.toUpperCase().padStart(6)} - ${l.time} - ${l.content}`,
        )),
        (this.setting.agentStates.lastReportedOffset = _.getCollector().getLastReportedOffset()));
      let n = e.filter((l) => l.level === "fatal").map((l) => l.content).join(` 
 `);
      this.setting.agentStates.stage.reason = n;
      let o = this.setting.agentStates.stage,
        s = this.setting.interval;
      (pe.setTime(s), (o.cost = kt(pe.getTime() / 1e3, 0)));
      let i = Gt.customToString(this.setting, !0),
        a = Gt.customToString(this.setting.agentStates.stage, !1);
      pe.setConfig(i, a);
    }
    done() {
      let t = this.setting.agentStates.stage;
      ((t.cost = kt(pe.getTime() / 1e3, 0)), (t.role = "agent"), _.debug("cost;", t.cost));
      let [, e] = _.getCollector().getState();
      t.trace = e.map((i) => `${i.level.toUpperCase().padStart(6)} - ${i.time} - ${i.content}`);
      let n = e.filter((i) => i.level === "fatal").map((i) => i.content).join(` 
 `);
      ((t.reason = n), Lf && window.clearTimeout(Lf));
      let o = e.filter((i) => i.level === "fatal").length > 0,
        s = sessionStorage.getItem("webview_id_adjbfi");
      (Qn.sandEvent("Done", {
        desc: `{"reason": "${n}", "webviewId": "${s}", "eventId": "x_${Date.now().toString()}"}`,
        int_param1: o ? 1 : 0,
        int_param2: t.pv,
      }),
        pe.done(Gt.customToString(t, !1)));
    }
    once(t, e) {
      this.setting.onceKeys.includes(t) || (e(), this.setting.onceKeys.push(t));
    }
  },
  Pf = class extends tn {
    constructor(e, n) {
      super(e);
      this.url = "";
      this.adExist = !1;
      if (
        ((this.args = n), (this.url = H.current_url()), this.setting.agentStates.isUnexpectedPage)
      ) {
        (_.info(`\u6765\u81EA\u63D2\u9875 at ${this.url}`),
          _.info(`${Dt.Log.unexpected_vignette}\uFF0C\u5206\u5B50`));
        let s = H.get_visual_viewport();
        (_.info(
          "device env: " +
            JSON.stringify({
              region: this.setting.region,
              screen: `${window.screen.width}x${window.screen.height}`,
              inner: `${window.innerWidth}x${window.innerHeight}`,
              outer: `${window.outerWidth}x${window.outerHeight}`,
              viewport: `${s.width}x${s.height}:${globalThis.visualViewport ? globalThis.visualViewport.scale : 1}`,
              ua: navigator.userAgent,
            }),
        ),
          HI().then((i) => {
            Object.keys(i).length > 0 && _.info("device env2: " + JSON.stringify(i));
          }));
      }
      (this.args.ad || _.info(`\u65E0 ad \u53C2\u6570\uFF0C${Dt.Log.unexpected_landing}`),
        (this.agentType = "landing"),
        (this.adExist = !!this.args.ad));
      let o = !this.args.max_times;
      ((this.args.clickMode = this.setting.ad_page_click ? 0 : 1),
        o &&
          (this.args.clickMode === 0
            ? (this.args.max_times = Lt.choices([2, 3, 4, 5, 6], 1, {
                cumWeight: [25, 60, 85, 100],
              })[0])
            : (this.genAdPvCount(),
              (this.args.fastBounce =
                this.setting.ad_page_bounce_rate >= 1 || this.args.adPvCount === 1),
              (this.args.max_times = Math.max(this.args.adPvCount - 1, 1)))));
    }
    genChain() {
      _.info(
        "landing chain args: ",
        JSON.stringify({
          ...this.args,
          lastUrl: this.isVignetteAd(this.args.lastUrl),
          ad: this.adExist ? this.args.ad.name : "no ad",
          pageView: null,
        }),
      );
      let { current_times: e } = this.args,
        n = [];
      return (
        e === 0 &&
          (_.info(
            `landing page: clickMode: ${this.args.clickMode}, maxTimes: ${this.args.max_times}, adPv:${this.args.adPvCount}, fastBounce:${this.args.fastBounce}`,
          ),
          n.push(this.headAction())),
        n.push(this.middleActions()),
        n.push(this.tailActions()),
        new ut({}, ...n)
      );
    }
    headAction() {
      return (
        this.adExist &&
          this.args.ad.name === this.setting.agentStates.sup_ad_name &&
          (this.setting.agentStates.stage.sup_success = !0),
        new ut(
          { name: "landing page action" },
          new lt("info", "landing head, wait for page ready"),
          new Fn(() => document.readyState === "complete", {
            timeout: 3e4,
            name: "wait for landing page ready",
          }),
          this.adExist
            ? new Ce(kr.ClickEvent, this.args.ad)
            : new lt(
                "info",
                `\u843D\u5730\u9875\u6267\u884C\uFF0C\u65E0 ad \u53C2\u6570\uFF0C${Dt.Log.unexpected_landing}`,
              ),
          new lt("info", "landing page cookie policy"),
          new ku(
            !0,
            this.setting.region,
            this.setting.cookie_confirm_xpaths,
            this.setting.userHabit,
          ),
        )
      );
    }
    updateTimes() {
      return () => (
        this.args.current_times++,
        _.info("update times: ", this.args.current_times),
        new xt()
      );
    }
    middleActions() {
      let { max_times: e, current_times: n } = this.args;
      return e === n
        ? new xt()
        : this.args.clickMode === 0
          ? this.randomClick()
          : this.args.fastBounce
            ? new ut(
                {},
                new lt("info", `custom ad page ${this.setting.ad_page_bounce_rate}`),
                new Jt(5e3, { timeEnd: 15e3 }),
                new go(this.setting.userHabit, this.setting.max_wait, Fe.ActionLevel.HIGH),
                this.updateTimes(),
              )
            : this.linkClick();
    }
    tailActions() {
      return () => {
        let { max_times: e, current_times: n } = this.args;
        if (n < e) return new xt();
        ((this.args.max_times = 0),
          (this.args.current_times = 0),
          (this.args.fastBounce = !1),
          (this.args.adPvCount = 0),
          (this.args.clickMode = 0));
        let o = [];
        return (
          this.setting.pv - this.setting.agentStates.stage.pv > 0 &&
            o.push(
              new ir("BackToSiteAgent", new Og(e)),
              new lt("info", "\u7B49\u5F85\u56DE\u4E3B\u7AD9"),
              new Aa(),
              new Jt(Dt.PAGE_LOADING_TIMEOUT, { timeEnd: Dt.PAGE_LOADING_TIMEOUT + 3e4 }),
            ),
          o.length === 0 ? new xt() : new ut({}, ...o)
        );
      };
    }
    genAdPvCount() {
      if (this.setting.ad_page_bounce_rate >= 1) {
        this.args.adPvCount = 1;
        return;
      }
      if (this.args.adPvCount > 0) return;
      let e = Array.from({ length: 7 }, (i, a) => a + 1),
        n = 1 - this.setting.ad_page_bounce_rate,
        o = [this.setting.ad_page_bounce_rate];
      for (let i = 0; i < e.length - 1; i++) ((n /= 2), o.push(n));
      let s = Lt.choices(e, 1, { weights: o })[0];
      this.args.adPvCount = s || 1;
    }
    randomClick(e = "LandingPageAgent") {
      return new ut(
        { name: "landing page " + (this.adExist ? this.args.ad.name : "no ad") },
        new Jt(2e3, { timeEnd: 4e3 }),
        new lt("info", "\u843D\u5730\u9875\u968F\u610F\u70B9\u51FB"),
        new lt("info", "landing page cookie policy"),
        new ku(!0, this.setting.region, this.setting.cookie_confirm_xpaths, this.setting.userHabit),
        new Tu(
          this.args.max_times - this.args.current_times,
          { name: "ad_page_random_swipe" },
          this.updateTimes(),
          new ir(e, this.args),
          new go(
            this.setting.userHabit,
            this.setting.max_wait,
            this.setting.random_swipe_level !== Fe.ActionLevel.ZERO
              ? this.setting.random_swipe_level
              : Fe.ActionLevel.MIDDLE,
          ),
          new uC({ name: "random click ad page" }),
          new Jt(4e3, { timeEnd: 8e3 }),
        ),
        new Ce(fe.NextAgentCancel),
      );
    }
    linkClick(e = "LandingPageAgent") {
      let n = new je.Locator(
        "xpath",
        "(//a[not(@href='') and not(starts-with(@href, '#')) and not(starts-with(@href, 'mailto:')) and not(starts-with(@href, 'tel:')) ])[position() < 150]",
      );
      return new xr(
        [Error],
        {},
        new lt("info", "\u843D\u5730\u9875\u94FE\u63A5\u70B9\u51FB"),
        new lt("info", "landing page cookie policy"),
        new ku(!0, this.setting.region, this.setting.cookie_confirm_xpaths, this.setting.userHabit),
        new Tu(
          () => this.args.max_times - this.args.current_times,
          { name: "custom ad page action" },
          this.updateTimes(),
          new lt("info", "at repeat"),
          new ir(e, this.args),
          new go(
            this.setting.userHabit,
            this.setting.max_wait,
            this.setting.random_swipe_level !== Fe.ActionLevel.ZERO
              ? this.setting.random_swipe_level
              : Fe.ActionLevel.MIDDLE,
          ),
          new Eo(n).thenDo((o) => {
            if (o.elements.length === 0)
              throw (
                _.info("no link found, skip"),
                new rn({ locator: new je.Locator("xpath", "--") })
              );
            let s = H.randomClickableLink(o.elements);
            return s
              ? (_.info("click link element: "),
                H.reportElement(s, null),
                new xr(
                  [Error],
                  { name: "scroll into view" },
                  new es(s, { timeout: 6e4, silence: !0 }),
                ).thenDo((i) =>
                  i.hasError(i.exc, Error)
                    ? new xt()
                    : new ut(
                        {},
                        new ho(s, {
                          name: "click random ad element",
                          userHabit: this.setting.userHabit,
                          avoidAdClick: !1,
                        }),
                        new Jt(15e3, { timeEnd: 2e4 }),
                      ),
                ))
              : (_.info("no clickable link, skip"), new xt());
          }),
          new Ce(fe.NextAgentCancel),
        ),
      ).thenDo((o) =>
        o.exc && !(o.exc instanceof rn)
          ? new Tu(
              2,
              {},
              new go(
                this.setting.userHabit,
                this.setting.max_wait,
                this.setting.random_swipe_level !== Fe.ActionLevel.ZERO
                  ? this.setting.random_swipe_level
                  : Fe.ActionLevel.MIDDLE,
              ),
            )
          : new xt(),
      );
    }
  },
  mC = class extends tn {
    constructor(t, e) {
      (super(t), (this.args = e), (this.agentType = "back_to_site"));
    }
    genChain() {
      return Eu(this.setting.pages)
        ? new ut(
            {},
            new lt("info", `refer: ${document.referrer}`),
            new lt("info", () => `isVig: ${this.isVignetteAd()}`),
            new xt().thenDo(() =>
              this.isVignetteAd()
                ? new xt()
                : new go(
                    this.setting.userHabit,
                    this.setting.max_wait,
                    this.setting.random_swipe_level !== Fe.ActionLevel.ZERO
                      ? this.setting.random_swipe_level
                      : Fe.ActionLevel.MIDDLE,
                  ),
            ),
            new Jt(5e3, { timeEnd: 1e4 }),
            new lt("info", "\u8FD4\u56DE\u4E3B\u7AD9"),
            new ir(this.setting.type, new vr()),
            new pc(this.setting.offer.site_url),
            new Jt(Dt.PAGE_LOADING_TIMEOUT, { timeEnd: Dt.PAGE_LOADING_TIMEOUT + 3e4 }),
          )
        : this.args.currentBackTimes >= this.args.maxBackTimes
          ? new ut(
              { name: "direct open main site" },
              new lt("info", `refer: ${document.referrer}`),
              new ir(this.setting.type, new vr()),
              new pc(this.setting.offer.site_url),
              new lt(
                "info",
                "\u591A\u6B21\u8FD4\u56DE\u5931\u8D25\uFF0C\u843D\u5730\u9875\u76F4\u63A5\u56DE\u4E3B\u7AD9, max ",
                this.args.maxBackTimes,
              ),
              new Jt(Dt.PAGE_LOADING_TIMEOUT, { timeEnd: Dt.PAGE_LOADING_TIMEOUT + 3e4 }),
            )
          : (this.args.currentBackTimes++,
            new ut(
              { name: "backing to site" },
              new lt("info", `refer: ${document.referrer}`),
              new ir("BackToSiteAgent", this.args),
              new Aa(),
              new Jt(2e4, { timeEnd: 25e3 }),
              new lt("info", "back to site " + this.args.currentBackTimes),
            ));
    }
  },
  fC = class extends tn {
    constructor(e, n) {
      super(e);
      this.url = "";
      ((this.args = n), (this.url = H.current_url()), (this.agentType = "back"));
    }
    genChain() {
      return this.setting.pv - this.setting.agentStates.stage.pv > 0
        ? new ut(
            { name: "back page action" },
            new ir(this.setting.type, new vr()),
            new pc(this.setting.offer.site_url, { name: "back to site url" }),
            new lt("info", "\u63D2\u9875\u8FD4\u56DE\uFF0C\u7B49\u5F85\u8DF3\u8F6C\u4E3B\u7AD9"),
            new Jt(Dt.PAGE_LOADING_TIMEOUT, { timeEnd: Dt.PAGE_LOADING_TIMEOUT + 3e4 }),
          )
        : new xt({ name: "" });
    }
  },
  hC = class extends tn {
    constructor(e, n) {
      super(e);
      this.url = "";
      ((this.args = n), (this.url = H.current_url()), (this.agentType = "error"));
    }
    genChain() {
      return this.setting.pv - this.setting.agentStates.stage.pv > 0
        ? new ut(
            { name: "error page action" },
            new Jt(5e3, { timeEnd: 1e4 }),
            new ir(this.setting.type, new vr()),
            new pc(this.setting.offer.site_url, { name: "back to site url" }),
            new lt(
              "info",
              "\u9519\u8BEF\u9875\u8FD4\u56DE\uFF0C\u7B49\u5F85\u8DF3\u8F6C\u4E3B\u7AD9",
            ),
            new Jt(Dt.PAGE_LOADING_TIMEOUT, { timeEnd: Dt.PAGE_LOADING_TIMEOUT + 3e4 }),
          )
        : new xt({ name: "" });
    }
  };
var dC = class extends ve {
    constructor(e, n = !1, o = !1, s, i) {
      super(i);
      this.ad = e;
      this.isFeed = n;
      this.saveImg = o;
      this.userHabit = s;
      this.clickFailed = !1;
    }
    async *call() {
      (await H.waitForFunction(() => document.readyState === "complete", { timeout: 3e4 }),
        _.info(`rs before click ${this.isFeed ? "feed" : "ad"}: ${document.readyState}`));
      let e = this.ad.element,
        n = !1,
        o = !1;
      e instanceof HTMLIFrameElement &&
        ((o = e.contentDocument !== null), _.info(`iframe enterable:${o ? "T" : "F"}`));
      let s = async (a = !0) => {
        n && _.info("is retry");
        let l = await H.ClickSearchAdIframe(e, this.userHabit, this.ad.name, this.isFeed);
        return l.clickPoint
          ? (await H.waitForLoading(15e3, 5e4)) &&
            (H.reportElement(e, l.clickPoint),
            this.saveImg && H.screenshot("", n ? "ad img retry" : "ad img"),
            !a)
            ? new en()
            : l
          : a
            ? (_.debug("click feed failed, retry"), (n = !0), s(!1))
            : new en();
      };
      (await s()).clickPoint ||
        (_.info("click feed failed. iframe loaded: " + e.dataset?.loadComplete),
        (this.clickFailed = !0));
    }
    reset() {
      super.reset();
    }
  },
  gC = class extends ve {
    constructor(e, n, o, s) {
      super(s);
      this.ad = e;
      this.isFeed = n;
      this.userHabit = o;
      this.clickFailed = !1;
    }
    async *call() {
      let e = await H.clickAdElementWithoutIframe(this.ad, this.userHabit, this.ad.name);
      if (!e.clickPoint) {
        ((this.clickFailed = !0),
          _.info("click plain search ad failed, click path: " + this.ad.click_locator?.value));
        return;
      }
      (await H.waitForLoading(15e3, 5e4)) &&
        (H.reportElement(this.ad.element, e.clickPoint),
        _.info("click plain search ad timeout, click path: " + this.ad.click_locator?.value),
        (this.clickFailed = !0));
    }
  };
var li = class extends tn {
    constructor(t, e) {
      (super(t, e), (this.agentType = "search_base"));
    }
    collect_ads(t) {
      let e = [];
      return (
        t &&
          t.length > 0 &&
          t.forEach((n) => {
            e.push(new je.SearchCommonAd(n.name, n.ctr, n.format, { ...n }));
          }),
        e
      );
    }
    genChain() {
      let t = this.setting.js_jump_dst_url,
        e = new je.PageView(),
        n = () => {
          e.pv = this.setting.agentStates.stage.pv + 1;
        },
        o = this.setting.agentStates.stage.pv === 0;
      return new xr(
        [hc, $u],
        { name: "user_view" },
        new lt("info", "search, waiting page finished"),
        new Fn(() => document.readyState === "complete", {
          timeout: 3e4,
          name: "waiting_page_finished",
        }),
        new Nu(n),
        new lt("info", "start search: " + this.setting.type),
        o && t ? new lt("info", `hasDstUrl, dst: ${t}, current: ${_C(location.href)}`) : new xt(),
        new Ce(kr.UVEvent),
        this.page_view_action(e),
      ).thenDo((s) => {
        let i = [];
        return (
          s.exc instanceof $u && i.push(new lt("info", "terminate instead of reopen url")),
          s.exc instanceof hc && i.push(new lt("info", () => `guard at : ${_C(location.href)}`)),
          new ut({}, ...i)
        );
      });
    }
    page_view_action(t) {
      return new xt().thenDo(() =>
        !this.setting.agentStates.in_site_jump && t.pv > 1
          ? new ut(
              { name: "search terminate" },
              new lt("info", "search terminate, pv: " + t.pv),
              new ge(new $u()),
            )
          : new ut(
              { name: "before page view" },
              new xr(
                [pi],
                { name: "page_view" },
                new Ce(fe.AdxEvent, "pv", t.toString()),
                new Fn(
                  () => this.setting.pages.some((e) => new RegExp(e.pattern).test(H.current_url())),
                  { timeout: 3e4, name: "load_ssp_page" },
                ).thenDo(() => this.page_view_start_action(t)),
              ).thenDo((e) => this.page_view_end_action(e, t)),
            ),
      );
    }
    page_view_end_action(t, e) {
      return (
        e.pv < this.setting.pv &&
          (this.setting.agentStates.in_site_jump = !!t.exc && t.exc instanceof as),
        new xt({ name: "page_view_end" })
      );
    }
    click_ad_action(t, e, n) {
      let o = this.isFeed(t.format),
        s = yt.isWithoutIframeAd(t.format);
      return () =>
        new ut(
          { name: n },
          new lt("info", `find ${o ? "feed" : "ad"} iframe`),
          this.scrollElementIntoView(e, t.element, !0, {
            threshold: 0.8,
            maxWait: this.setting.max_wait,
          }),
          new ut(
            { name: `click ${o ? "feed" : "serp ad"}` },
            o
              ? new ir(this.setting.type, new vr())
              : new ut(
                  { name: "serp ad pre-action" },
                  new Jt(1e3, { timeEnd: 5e3, name: "impression_duration" }),
                  new ir("SearchLandingPageAgent", new is({ pageView: e, ad: t })),
                ),
            s
              ? new gC(t, o, this.setting.userHabit, { name: n }).thenDo((i) =>
                  i.clickFailed
                    ? new ut({}, new Ce(fe.NextAgentCancel, this.setting.type), new ge(new dc(o)))
                    : new xt(),
                )
              : new dC(t, o, this.setting.save_img, this.setting.userHabit, { name: n }).thenDo(
                  (i) =>
                    i.clickFailed
                      ? new ut({}, new Ce(fe.NextAgentCancel, this.setting.type), new ge(new dc(o)))
                      : new xt(),
                ),
          ),
        );
    }
    click_page_ad_action(t, e) {
      let n = this.isFeed(t.format);
      return (
        n && (this.setting.agentStates.in_site_jump = !0),
        new ut(
          { name: `click ad: ${t.name}` },
          new xr(
            [dc, He],
            {},
            new lt(
              "info",
              () => `\u51C6\u5907\u70B9\u51FB${n ? " feed" : "\u5E7F\u544A"}, ${t.name}`,
            ),
            this.click_ad_action(t, e, t.name),
          ).thenDo((o) =>
            o.exc
              ? o.exc instanceof He
                ? new ge(o.exc)
                : o.exc instanceof dc
                  ? new ut(
                      { name: `not click ${n ? "feed" : "ad"}, swipe: ${t.name}` },
                      this.swipe_ssp_page_action(e),
                      new ge(new He()),
                    )
                  : new ge(o.exc)
              : new xt(),
          ),
        )
      );
    }
    should_click_page_ad(t, e) {
      return Lt.random() < t.ctr;
    }
    page_ad_action(t) {
      let e = 0;
      for (let n of t.ads.values())
        if ((e++, this.should_click_page_ad(n, e) && n.element))
          return new ut({}, this.click_page_ad_action(n, t));
      return null;
    }
    find_page_ads_action(t, e, n, o, s = "find_page_ads") {
      e = 0;
      let i = (a) => {
        let l = !!a.element;
        return this.isFeed(a.format)
          ? new Ce(l ? kr.ImpressionFeedEvent : kr.ImpressionFeedFailedEvent, a)
          : new Ce(l ? kr.ImpressionEvent : kr.ImpressionFailedEvent, a);
      };
      return new ut(
        { name: "find ads action" },
        new Fn(() => document.readyState === "complete", { timeout: 3e4 }),
        new ai([...(o ? [o.locator] : [...t.ads.keys()])], { name: s, timeout: n }).thenDo((a) => {
          let l = (m) => {
              let f = t.ads.get(m),
                h = m.value.match(/contains\(@id,\s?'(.*?)'\)/);
              return f ? f.name : h?.length ? h[1] : m.value;
            },
            c = [],
            u = [];
          for (let [m, f] of a.elements.entries()) {
            let h = !1;
            (t.ads.has(m) &&
              ((t.ads.get(m).element = f[0]), (h = f[0].dataset.loadComplete === "true")),
              this.isFeed(t.ads.get(m).format)
                ? u.push(l(m) + (h ? "" : ":F"))
                : c.push(l(m) + (h ? "" : ":F")));
          }
          (_.info("\u53D1\u73B0\u7684\u5E7F\u544A\uFF1A" + c.join(", ")),
            u.length && _.info("\u53D1\u73B0\u7684 feed \uFF1A" + u.join(", ")));
          let p = [];
          if (o) p.push(i(o));
          else for (let m of t.ads.values()) p.push(i(m));
          return (p.length && e && p.push(new Jt(e)), new ut({ name: s }, ...p));
        }),
      );
    }
    isFeed(t) {
      return [yt.AdFormat.GOOGLE_SEARCH_FEED, yt.AdFormat.SEARCH_FEED_WITHOUT_IFRAME].includes(t);
    }
  },
  xC = class extends Pf {
    constructor(t, e) {
      (super(t, e), (this.agentType = "search_landing"));
    }
    tailActions() {
      return () => {
        let { max_times: t, current_times: e } = this.args;
        return e < t
          ? new xt()
          : ((this.args.max_times = 0),
            (this.args.current_times = 0),
            (this.args.fastBounce = !1),
            (this.args.adPvCount = 0),
            (this.args.clickMode = 0),
            new ut({}, new lt("info", "search landing done"), new ge(new He())));
      };
    }
    randomClick(t) {
      return super.randomClick("SearchLandingPageAgent");
    }
    linkClick(t) {
      return super.linkClick("SearchLandingPageAgent");
    }
  },
  _g = class extends li {
    constructor(t, e) {
      super(t, e);
    }
    collect_ads(t) {
      let e = [];
      return (
        t &&
          t.length > 0 &&
          t.forEach((n) => {
            e.push(new je.AfdAd(n.name, n.ctr, n.format, { ...n }));
          }),
        e
      );
    }
  };
var yC = class extends tn {
  constructor(t, e) {
    (super(t, e), (this.agentType = "web_adsense"));
  }
  collect_ads(t) {
    let e = [];
    return (
      t &&
        t.length > 0 &&
        t.forEach((n) => {
          e.push(new je.AdSenseAd(n.name, n.ctr, n.format, { ...n }));
        }),
      e
    );
  }
};
var bC = class extends tn {
  constructor(t, e) {
    (super(t, e), (this.agentType = "web_taboola"));
  }
  collect_ads(t) {
    let e = [];
    return (
      t &&
        t.length > 0 &&
        t.forEach((n) => {
          e.push(new je.TaboolaAd(n.name, n.ctr, n.format, { ...n }));
        }),
      e
    );
  }
  discoverNewAds(t) {
    return new xt({ name: "discover_new_ads" });
  }
};
var wC = class extends tn {
  constructor(t, e) {
    super(t, e);
  }
  genChain() {
    return new ut(
      { name: "test" },
      new lt("info", "test action chain start"),
      new xr([Error], { name: "test chain" }, this.testHold()).thenDo((t) =>
        t.exc
          ? new lt("error", "test chain error: " + t.exc.message)
          : new xt({ name: "test chain done" }),
      ),
      new lt("info", "test action chain end"),
      new lt("info", "waiting for test done"),
      new Fn(
        () => (
          _.info("waiting for test done, set window.testDone=true to exit"),
          window.testDone === !0
        ),
        { timeout: 10 * 60 * 1e3, name: "waiting for test done", polling: 5e3 },
      ),
      new Nu(() => {
        delete window.testDone;
      }),
    );
  }
  testMgidAdFind() {
    let t = this.setting.pages[0];
    if (!t) return new Eg(new Error("no page"));
    if (!t.ads.length) return new Eg(new Error("no ad"));
    let n = t.ads[1];
    return new ut(
      { name: "test mgid ad find" },
      new lt("info", "test mgid ad find start"),
      new Nu(async () => {
        await H.waitForLoading(1e3, 5e3);
      }),
      new Eo(new je.Locator("xpath", n.xpath), { timeout: 1e4 }).thenDo((o) => {
        if (o.elements.length > 0) {
          (_.info("find elements: " + o.elements.length),
            o.elements.forEach((i) => {
              H.reportElement(i, null, !0);
            }));
          let s = o.elements[0];
          return new ut(
            {},
            new es(s, { maxWait: 2e3, threshold: 1 }),
            new _a(s, new je.Locator("xpath", n.click_xpath), { timeout: 1e4 }).thenDo((i) => {
              if (i.elements.length > 0) {
                let a = H.randomClickableLink(i.elements);
                (_.info("clickable element found: " + i.elements.length),
                  H.reportElement(a, null, !0));
              } else _.info("no clickable element found");
              return new xt();
            }),
          );
        }
        return new xt({ name: "no ad found" });
      }),
      new lt("info", "test mgid ad find end"),
    );
  }
  testScroll() {
    let t = this.setting.pages[0].ads;
    if (t.length === 0) return new xt({ name: "no ads" });
    let e = t.map(
      (n) =>
        new ut(
          {},
          new lt("info", `start to find ${n.name}`),
          new Eo(new je.Locator("xpath", n.xpath), { timeout: 1e4 }).thenDo((o) =>
            o.elements.length > 0
              ? new es(o.elements[0], { timeout: 1e4, maxWait: 4e3, threshold: 1 })
              : new xt({ name: "no ad found" }),
          ),
          new Jt(3e3, { name: "wait for next ad" }),
        ),
    );
    return new ut(
      { name: "test" },
      new lt("info", "test scroll start"),
      ...e,
      new lt("info", "test scroll end"),
    );
  }
  testHold() {
    return new ut(
      { name: "test hold" },
      new lt("info", "test hold start"),
      new Jt(12e4, { name: "wait for hold" }),
      new lt("info", "test hold end"),
    );
  }
};
var $a = class r {
    constructor(t, e, n) {
      this.status = "Unknown";
      this.padding = 0;
      this.height = 0;
      ((this.status = t), (this.padding = e), (this.height = n));
    }
    static calculate(t) {
      let e = H.xpathQuerySelectorAll(document, t.container_locator.value);
      if (!e.length) return new r("Unknown", 0, 0);
      let n = e[0];
      if (!n.hasAttribute("data-status")) return new r("Unknown", 0, 0);
      let o = (c) => parseFloat(c.replace("px", "")),
        s = n,
        i = s.getAttribute("data-status"),
        a = o(s.style.getPropertyValue("--mg-padding") || "0"),
        l = o(s.style.getPropertyValue("--mg-height") || "0");
      return new r(i, a, l);
    }
    getContainerTop() {
      let t = H.get_visual_viewport().height;
      return this.status === "Opened"
        ? this.padding
        : this.status === "Toaster"
          ? t - this.height
          : t;
    }
    getContainerBoundingBox() {
      let { width: t, height: e } = H.get_visual_viewport(),
        n = this.getContainerTop();
      return { x: 0, y: n, width: t, height: e - n };
    }
  },
  CC = class extends tn {
    constructor(t, e) {
      (super(t, e), (this.agentType = "shadow_base"));
    }
    should_click_page_ad(t, e) {
      return t.format === yt.AdFormat.SWIPER_UP_TOASTER
        ? Lt.random() < (t.expand_rate || 0)
        : Lt.random() < t.ctr;
    }
    should_click_real_ad(t) {
      return Lt.random() < (t.ctr || 0);
    }
    swiper_up_toaster_action(t, e, n) {
      let o = (p) => p.value.startsWith("."),
        s = (p, m, f = { name: "find_element", timeout: 5e3, polling: 500 }) =>
          o(m) ? new _a(p, m, f) : new Eo(m, f),
        i = {
          ...this.setting.userHabit,
          swipeDegree: new Gt.Range([5, 10]).randomPick(),
          swipeStartY: new Gt.Range([0.8, 0.9]).randomPick(),
          swipeStartX: new Gt.Range([0.78, 0.88]).randomPick(),
        },
        a = !!t.close_locator,
        l = () =>
          a
            ? s(u, t.close_locator, { name: "close_toaster" }).thenDo((p) => {
                let m = p.first();
                return m
                  ? new ut(
                      { name: "close_toaster" },
                      new lt("info", "close toaster"),
                      new ho(m, { name: "close_toaster", autoScroll: !1, clickCenter: !0 }),
                      new Jt(1800, { timeEnd: 4800 }),
                      new ge(new $o("not click toaster ad, close")),
                    )
                  : (_.info("close element not found"),
                    new ge(new $o("close toaster element not found")));
              })
            : (_.info("no close locator, skip close toaster"), new xt()),
        c = () => {
          if (!this.should_click_real_ad(t)) {
            _.info("not click toaster ad, close");
            let d = $a.calculate(t).getContainerBoundingBox().height;
            return new ut(
              { name: "close_toaster" },
              new Ag(i, 5e3, Fe.ActionLevel.HIGH, Fe.OfferContentType.ZERO, new xt(), t, d),
              new Jt(2e3, { timeEnd: 4e3 }),
              l(),
            );
          }
          let m = (d, x) =>
              new ut(
                { name: "click_ad" },
                new lt("info", "click toaster ad"),
                new Jt(2e3, { timeEnd: 7e3, name: "impression_duration" }),
                new ir("LandingPageAgent", new is({ pageView: e, ad: t })),
                new Gf(t, i, { name: n, clickElements: d, clickBox: x }).thenDo((y) =>
                  y.clickFailed
                    ? new ut(
                        {},
                        new lt("info", "click toaster ad cancel"),
                        new Ce(fe.NextAgentCancel),
                        l(),
                      )
                    : y.clickType === "cancel"
                      ? new ge(new $o())
                      : new ut(
                          { name: "waiting landing page" },
                          new lt("info", "\u7B49\u5F85\u843D\u5730\u9875\u8DF3\u8F6C"),
                          new Jt(Dt.PAGE_LOADING_TIMEOUT, {
                            timeEnd: Dt.PAGE_LOADING_TIMEOUT + 3e4,
                          }),
                          new ge(new He()),
                        ),
                ),
              ),
            f = t.toaster_children_locator,
            h = t.click_locator,
            g = $a.calculate(t).getContainerBoundingBox().height;
          return new ut(
            { name: "toaster_ad" },
            new lt("info", "toaster ad"),
            new Jt(1500, { timeEnd: 4500 }),
            new Ag(i, 3500, Fe.ActionLevel.MIDDLE, Fe.OfferContentType.ZERO, new xt(), t, g).thenDo(
              (d) => {
                if (!f && !h) {
                  let x = $a.calculate(t).getContainerBoundingBox();
                  return (_.info("no locator, click random ad on box " + bo(x)), m([], x));
                } else
                  return (
                    _.info(`toaster children locator: ${f}`),
                    s(u, h.merge(f), { name: "toaster_ad", timeout: 5e3, polling: 500 }).thenDo(
                      (x) => {
                        let y = x.elements.filter((w) => {
                            let { width: T, height: E } = w.getBoundingClientRect();
                            return T > 0 && E > 0;
                          }),
                          C = $a.calculate(t).getContainerBoundingBox();
                        return (_.debug(`clickBox: ${bo(C)}`), m(y, C));
                      },
                    )
                  );
              },
            ),
          );
        },
        u = t.element;
      return new xt().thenDo(
        () =>
          new ut(
            { name: "swiper_up_toaster" },
            new lt("info", "\u5904\u7406 Toast \u5E7F\u544A"),
            s(u, t.expand_locator, { name: "expand_toaster" }).thenDo((p) => {
              let m = p.first();
              if (m)
                return new xt().thenDo((f) => {
                  let g = $a.calculate(t).status === "Opened";
                  return new ut(
                    { name: "expand_toaster" },
                    new lt("info", "expand toaster found"),
                    (g
                      ? new ho(m, { name: "expand_toaster", autoScroll: !1, clickCenter: !0 })
                      : new xt()
                    ).thenDo(async (d) => {
                      (await Zn([2e3, 5e3]),
                        d instanceof xt && _.debug("toaster already opened, skip expand"));
                      let x = $a.calculate(t).status;
                      return x !== "Opened"
                        ? (_.info(`expand toaster failed, status: ${x}, try close`), l())
                        : c();
                    }),
                  );
                });
              {
                let f = $a.calculate(t).status;
                return (_.info(`expand toaster not found, status: ${f}, try close it`), l());
              }
            }),
          ),
      );
    }
    click_ad_action(t, e, n) {
      if (!!!t.element.shadowRoot)
        return (
          _.debug(
            `ad info: ad format: ${t.format}, ad element: ${ce(t.element || null)}, shadowRoot: ${!!t.element.shadowRoot}`,
          ),
          _.info("not shadowRoot ad, use super action"),
          super.click_ad_action(t, e, n)
        );
      if (t.format === yt.AdFormat.SWIPER_UP_TOASTER) return this.swiper_up_toaster_action(t, e, n);
      let s = (a) => {
          let l = { threshold: 0.8, maxWait: this.setting.max_wait },
            c = new ut(
              { name: "swipe_to_ad" },
              new xr([Cn], { name: "scroll into view" }, new es(a.element, l)).thenDo(
                (m) => (
                  (l.silence = !0),
                  m.hasError(m.exc, Cn)
                    ? (_.info("shadowRoot ad swipe timeout"), new xt())
                    : new xt()
                ),
              ),
            ),
            u = () => new xt(),
            p = [];
          return (
            a.format === yt.AdFormat.NEXT_UP_LAZY_ANCHOR ? p.push(u()) : p.push(c),
            new ut({}, ...p)
          );
        },
        i = () => {
          let a = new Gf(t, this.setting.userHabit, { name: n, clickElements: [] }).thenDo((c) =>
              c.clickFailed
                ? new ut(
                    {},
                    new lt("info", "click shadowRoot ad cancel"),
                    new Ce(fe.NextAgentCancel),
                    new ge(new $o()),
                  )
                : c.clickType === "cancel"
                  ? new ge(new $o())
                  : new ut(
                      { name: "waiting landing page" },
                      new lt("info", "\u7B49\u5F85\u843D\u5730\u9875\u8DF3\u8F6C"),
                      new Jt(Dt.PAGE_LOADING_TIMEOUT, { timeEnd: Dt.PAGE_LOADING_TIMEOUT + 3e4 }),
                      new ge(new He()),
                    ),
            ),
            l = [];
          return (l.push(new lt("info", "click shadowRoot ad click")), l.push(a), new ut({}, ...l));
        };
      return () =>
        new ut(
          { name: n },
          new lt("info", "find shadowRoot ad"),
          s(t),
          new Jt(1e3, { timeEnd: 5e3, name: "impression_duration" }),
          new lt("info", Dt.Log.ad_click),
          new ir("LandingPageAgent", new is({ pageView: e, ad: t })),
          i(),
        );
    }
    closeFloatingAd(t) {
      if (!t.close_locator) return (_.error(`floating[${t.name}]cfg error`), new xt());
      let e = t.close_locator.value.startsWith("."),
        n = (o) => (e ? new _a(t.element, t.close_locator, o) : new Eo(t.close_locator, o));
      return n({ name: "close_floating_ad", timeout: 15e3, polling: 1e3 }).thenDo((o) => {
        let s = o.first();
        return s
          ? new ut(
              { name: "close_floating_ad" },
              new lt("info", "\u5173\u95ED\u6D6E\u5C42\u5E7F\u544A, " + ce(s)),
              new ho(s, {
                name: "close_floating_ad",
                userHabit: this.setting.userHabit,
                avoidAdClick: !1,
                autoScroll: !1,
              }),
              new Jt(3e3, { timeEnd: 5e3 }),
              n({ name: "check floating close", timeout: 5e3, polling: 1e3 }).thenDo(
                (i) => (
                  Array.from(i.elements.values())
                    .flat()
                    .filter((l) => H.isElementClickable(l)).length &&
                    _.info(
                      "\u5173\u95ED\u6D6E\u5C42\u5E7F\u544A\u5931\u8D25 ",
                      t.close_locator.value,
                    ),
                  new xt()
                ),
              ),
            )
          : (_.info("floating close btn not found"), new xt());
      });
    }
  };
var vC = class extends CC {
  constructor(t, e) {
    (super(t, e), (this.agentType = "web_mgid"));
  }
  collect_ads(t) {
    let e = [];
    return (
      t &&
        t.length > 0 &&
        t.forEach((n) => {
          e.push(new je.MgidAd(n.name, n.ctr, n.format, { ...n }));
        }),
      e
    );
  }
  #t(t) {
    return t.format === yt.AdFormat.SWIPER_UP_TOASTER
      ? (() => {
          _.debug(
            `getAdLocator: ad.locator: ${t.locator.value}, ad.container_locator: ${t.container_locator?.value}`,
          );
          let e = t.container_locator;
          return !e || t.locator.value.startsWith(e.value.trim())
            ? t.locator
            : new je.Locator("xpath", e.value.trim() + t.locator.value.trim());
        })()
      : t.locator;
  }
  #e(t) {
    return !!t.shadowRoot;
  }
  find_page_ads_action(t, e, n, o, s = "find_page_ads") {
    let i = (o ? [this.#t(o)] : [...Array.from(t.ads.values()).map((a) => this.#t(a))]).filter(
      (a) => a != null,
    );
    return (
      _.debug(`find_page_ads_action: adLocators: ${i.map((a) => a.value).join(", ")}`),
      new ut(
        { name: "find ads action" },
        new Fn(() => document.readyState === "complete", { timeout: 3e4 }),
        new ai(i, { name: s, timeout: n }).thenDo((a) => {
          let l = (m) => {
              let f = t.ads.get(m),
                h = m.value.match(/data-widget-id='(\d+)'/);
              return f ? f.name : h?.length ? h[1] : m.value;
            },
            c = [];
          for (let [m, f] of a.elements.entries()) {
            let h = !1;
            if (t.ads.has(m)) {
              let g = f[0];
              if (f.length) {
                let d = f.filter((x) => this.#e(x));
                g = (d.length ? d : f)[Lt.randomInt(0, f.length)];
              }
              ((t.ads.get(m).element = g),
                o && t.ads.get(m).name === o.name && (o.element = g),
                (h = !!g.shadowRoot && g.shadowRoot.mode === "open"));
            }
            c.push(l(m) + (h ? "" : ":F"));
          }
          let u = s && s === "find_page_ads" ? "" : s + " ";
          _.info(u + "\u53D1\u73B0\u7684\u5E7F\u544A\uFF1A" + c.join(", "));
          let p = [];
          if (o) p.push(new Ce(o.element ? kr.ImpressionEvent : kr.ImpressionFailedEvent, o));
          else
            for (let m of t.ads.values())
              p.push(new Ce(m.element ? kr.ImpressionEvent : kr.ImpressionFailedEvent, m));
          return (p.length && e && p.push(new Jt(e)), new ut({ name: s }, ...p));
        }),
      )
    );
  }
  click_page_ad_lazy_action(t, e) {
    let n = t.format === yt.AdFormat.NEXT_UP_LAZY_ANCHOR,
      o = (s) => {
        if (t.format === yt.AdFormat.SWIPER_UP_TOASTER) {
          let a = H.xpathQuerySelectorAll(document, t.container_locator.value)[0];
          (_.debug(`isAdShown: containerElement: ${ce(a)}`),
            _.debug(`isAdShown: element: ${ce(s)}`));
          let l = s;
          for (; l && !document.body.isSameNode(l); ) {
            if (l.hasAttribute("data-status")) {
              let c = l.getAttribute("data-status");
              return (
                _.debug(`isAdShown: isSame: ${l.isSameNode(a)}, status : ${c}`),
                (c === "Opened" || c === "Toaster") && a && l.isSameNode(a)
              );
            }
            l = l.parentElement;
          }
          return !1;
        } else if (n) {
          let a = H.xpathQuerySelectorAll(document, t.locator.value)[0];
          if (a.getAttribute("data-closed") === "true")
            return (_.info("next up lazy anchor is closed"), !1);
          let { width: c, height: u } = H.get_visual_viewport(),
            p = document.elementFromPoint(c / 2, 100),
            m = document.elementFromPoint(c / 2, u - 100);
          return p && p.isSameNode(a)
            ? (_.info("next up lazy anchor is at top"), !0)
            : m && m.isSameNode(a)
              ? (_.info("next up lazy anchor is at bottom"), !0)
              : !1;
        }
        return !0;
      };
    return t.element && o(t.element)
      ? this.click_page_ad_action(t, e)
      : new Ff(
          () => (
            _.info("scroll find lazy ad...."),
            [this.#t(t)]
              .map((s) => H.xpathQuerySelectorAll(document, s.value))
              .filter((s) => s.length > 0)
              .flat()
              .filter((s) => this.#e(s) && o(s))
          ),
          { userHabit: this.setting.userHabit, timeout: n ? 2e4 : void 0 },
        ).thenDo((s) =>
          s.isTimeout || (s.hitBottom && s.foundElements.length < 1) || !s.foundElements.length
            ? (_.info("find lazy ad failed, click cancel"), new xt())
            : ((t.element = s.foundElements[0]),
              _.info("\u53D1\u73B0\u7684\u5E7F\u544A(lazy)\uFF1A" + t.name),
              new ut({}, new Ce(kr.ImpressionEvent, t), this.click_page_ad_action(t, e))),
        );
  }
  isVignetteAd(t) {
    return ((t = t || H.current_url()), ["#passage-ads"].some((n) => t.endsWith(n)));
  }
  vignette_ad_action(t) {
    let e = (n) => {
      let o = this.page_ad_action(n);
      if (o) return (_.info("\u63D2\u9875\u5E7F\u544A\u70B9\u51FB"), o);
      let s = (i, a = !0) => [
        a
          ? new ut(
              { name: "close vignette ad in shadowRoot with tf" },
              new lt(
                "info",
                "mgid shadowRoot \u5185\u90E8\u5173\u95ED\u5931\u8D25\uFF0C\u5C1D\u8BD5\u8BC6\u522B",
              ),
              new Iu(!0, this.setting.sdk_detect, this.setting.save_img, this.setting.region, {
                name: "close vignette ad in shadowRoot",
              }),
              new lt("info", "\u7B49\u5F85\u63D2\u9875\u5173\u95ED"),
              new ts((l) => !this.isVignetteAd(l) && document.readyState !== "complete", {
                timeout: Dt.PAGE_LOADING_TIMEOUT,
                polling: 1e3,
              }),
              new lt("info", "\u63D2\u9875\u5173\u95ED\u8BC6\u522B\u5931\u8D25\uFF0C back"),
            )
          : new xt(),
        new Ce(fe.NextAgentCancel),
        new lt("info", i),
        new ir("BackPageAgent", new _u()),
        new lt("info", () => `url before back: ${H.current_url()}`),
        this.showTopElementOnScreen(),
        new Aa(),
        new ts((l) => !this.isVignetteAd(l), { timeout: Dt.PAGE_LOADING_TIMEOUT, polling: 1e3 }),
        new lt("info", () => `url after back: ${H.current_url()}`),
        this.showTopElementOnScreen(),
        new go(
          this.setting.userHabit,
          this.setting.max_wait,
          this.setting.random_swipe_level,
          this.setting.content_type,
          new xt(),
          { name: "random swipe after vignette" },
        ),
        new Jt(5e3, { timeEnd: 1e4 }),
        new Ce(fe.NextAgentCancel),
        new lt("info", "\u70B9\u51FB\u672A\u89E6\u53D1\u8DF3\u8F6C\uFF0Cpv \u7ED3\u675F"),
        new ge(new He()),
      ];
      _.info("\u672A\u70B9\u63D2\u9875\u5E7F\u544A\uFF0C\u5173\u95ED");
      for (let i of n.ads.values())
        if (i.element && i.format === yt.AdFormat.INTERSTITIAL)
          return (
            _.info("\u63D2\u9875\u5E7F\u544A " + i.name),
            new xr(
              [Pn, rn],
              { name: "suppress at vignette" },
              new lt("info", "\u51C6\u5907\u5173\u95ED\u63D2\u9875"),
              new Jt(5e3, { timeEnd: 1e4 }),
              this.showTopElementOnScreen(),
              new ir(this.setting.type, new vr(i)),
              this.closeMgidVignetteAd(i),
              new lt("info", "\u7B49\u5F85\u63D2\u9875\u5173\u95ED"),
              new ts((a) => !this.isVignetteAd(a) && document.readyState !== "complete", {
                timeout: 15e3,
                polling: 500,
              }),
              ...s(`${Dt.Log.detect_failed}\u9519\u8BEF\uFF0C\u8865\u6551`, !0),
            ).thenDo((a) => {
              if (a.hasError(a.exc, Pn, rn)) {
                a.exc.message && _.error("\u5173\u95ED\u63D2\u9875\u5F02\u5E38: ", a.exc.message);
                let l = a.hasError(a.exc, rn);
                return new ut(
                  { name: "in site jump redo" },
                  ...s(
                    `${Dt.Log.detect_failed}\u5931\u8D25\uFF0C\u4F7F\u7528 back \u5173\u95ED\u3002\u91CD\u65B0\u8FDB\u884C`,
                    l,
                  ),
                );
              } else if (a.exc instanceof He) return new ge(a.exc);
              return new Ce(fe.NextAgentCancel);
            })
          );
      return new ge(new as());
    };
    return this.find_page_ads_action(
      t,
      new Gt.Range([1e3, 5e3]).randomPick(),
      1e4,
      void 0,
      "find_vignette_ad",
    ).thenDo(() => e(t));
  }
  close_anchor_action(t, e) {
    return new pC(t, e);
  }
  closeMgidVignetteAd(t) {
    if (!t.close_locator) throw new rn({ msg: "close button locator not set" });
    return (
      _.debug(`closeMgidVignetteAd: ${ce(t.element)}`),
      new ut(
        { name: "close mgid vignette ad" },
        new lt(
          "info",
          "\u8FDB\u5165 shadowRoot \u5185\u90E8\u83B7\u53D6\u5173\u95ED\u6309\u94AE\u5750\u6807",
        ),
        new _a(t.element, t.close_locator).thenDo((n) => {
          if (!n.first()) throw new rn({ msg: "close button not found" });
          let o = n.first();
          return (
            o && _.info(`found mgid vig close btn, ${ce(o)}: [${bo(o.getBoundingClientRect())}]`),
            new ut(
              { name: "click close button in shadowRoot" },
              new ho(o, { name: "click close button in shadowRoot", autoScroll: !1 }),
            )
          );
        }),
      )
    );
  }
};
var pz = new Map([
  ["BaseAgent", tn],
  ["LandingPageAgent", Pf],
  ["BackPageAgent", fC],
  ["ErrorPageAgent", hC],
  ["BackToSiteAgent", mC],
  ["SearchBaseAgent", li],
  ["SearchAfdAgent", _g],
  ["SearchLandingPageAgent", xC],
  [yt.OfferType.WEB_ADX, tn],
  [yt.OfferType.WEB_ADSENSE, yC],
  [yt.OfferType.WEB_TABOOLA, bC],
  [yt.OfferType.WEB_MGID, vC],
  [yt.OfferType.SEARCH_BING, li],
  [yt.OfferType.SEARCH_AFS, li],
  [yt.OfferType.SEARCH_AFD, _g],
  [yt.OfferType.SEARCH_GGRSOC, li],
  [yt.OfferType.SEARCH_YHRSOC, li],
  [yt.OfferType.SEARCH_YAHOO, li],
  ["local_test", wC],
]);
function Eu(r, t) {
  return (t || (t = H.current_url()), r.some((e) => new RegExp(e.pattern).test(t)));
}
function mz(r, t, e) {
  let n = yt.Setting.fromString(t),
    o = n.agentStates.isFirstInit === !1,
    s = yt.isSearchOffer(n.type),
    i = H.current_url();
  if (o && s && n.js_jump_dst_url && !new RegExp(n.js_jump_dst_url).test(i)) return null;
  let a = Eu(n.pages, i),
    l = !1;
  a ||
    (Dt.ESCAPE_PAGE_URLs.includes(i)
      ? (_.info(`\u5F02\u5E38\u9875\uFF0C${i} `), (r = "ErrorPageAgent"))
      : r !== "LandingPageAgent" &&
        r !== "SearchLandingPageAgent" &&
        (_.info(
          `\u975E\u7AD9\u5185\u5730\u5740\uFF0C\u4E14\u672A\u6B63\u786E\u6307\u5B9A agent\uFF0C\u4EA4\u7ED9\u843D\u5730\u9875\u5904\u7406\uFF0C ${i} `,
        ),
        (r = s ? "SearchLandingPageAgent" : "LandingPageAgent"),
        (e = new is({ pageView: new je.PageView(), ad: e.ad })),
        (l = !0)));
  let c = pz.get(r);
  if (
    !c &&
    (_.info(`agent type ${r} not defined, use base. type: ${n.type}`), (c = pz.get(n.type)), !c)
  )
    throw new Error("unsupported type: " + n.type);
  if (!s) {
    let p =
        n.agentStates.route.length > 0 ? n.agentStates.route[n.agentStates.route.length - 1] : "",
      m = Fa(p);
    ((n.agentStates.isUnexpectedPage = l && m),
      Eu(n.pages, p) &&
        (l
          ? (Qn.sandEvent("WarningRedirect", {
              desc: `{"last": "${zf(p)}", "now": "${zf(i)}"}`,
              int_param1: n.agentStates.isUnexpectedPage ? 1 : 0,
            }),
            _.reportInfo(
              `=======\u5F02\u5E38\u9875\u622A\u56FE:  ${n.agentStates.pendingErrorScreenshot}`,
            ))
          : !a &&
            !Dt.ESCAPE_PAGE_URLs.includes(i) &&
            Qn.sandEvent("NormalRedirect", { desc: `{"last": "${zf(p)}", "now": "${zf(i)}"}` })));
  }
  return new c(t, e);
}
function On(r, t) {
  let e;
  try {
    e = r();
  } catch {
    e = t;
  }
  return e;
}
async function u9() {
  let r = {};
  try {
    r = await window.navigator.userAgentData.getHighEntropyValues([
      "bitness",
      "architecture",
      "formFactor",
      "wow64",
      "model",
      "platformVersion",
      "fullVersionList",
      "uaFullVersion",
    ]);
  } catch {}
  return r;
}
async function hz() {
  let r = On(() => p9(), {}),
    t = On(() => fz(1), {}),
    e = On(() => fz(2), {}),
    n = await u9(),
    o = On(() => y9(), {}),
    s = await f9();
  return JSON.stringify({
    ...r,
    glV1: t,
    glV2: e,
    glImpl: s,
    webglFingerprint: o,
    uaData: n,
    loc: location.href,
    matchMedia: await x9(),
  });
}
function p9() {
  let r = performance,
    t = navigator.connection;
  return {
    hwConcurrency: On(() => navigator.hardwareConcurrency, 0),
    timeOrigin: r.timeOrigin,
    connType: On(() => t.type, ""),
    downlink: On(() => t.downlink, 0),
    rtt: On(() => t.rtt, 0),
    memory: On(() => window.navigator.deviceMemory, 0),
    effType: On(() => t.effectiveType, ""),
    lang: navigator.language,
    langs: navigator.languages,
    tzOffset: new Date().getTimezoneOffset(),
    colorDepth: window.screen.colorDepth,
    resolution: `${window.screen.width}x${window.screen.height}`,
    innerHeight: window.innerHeight,
    innerWidth: window.innerWidth,
    outerHeight: window.outerHeight,
    outerWidth: window.outerWidth,
    dpr: window.devicePixelRatio,
    screenWidth: window.screen.availWidth,
    screenHeight: window.screen.availHeight,
    appName: navigator.appName,
    vendor: navigator.vendor,
    sessionStorage: On(() => {
      let e = window.sessionStorage;
      return e ? (e.setItem("aa", "aa"), e.removeItem("aa"), !0) : !1;
    }, !1),
    cookieStorage: On(() => {
      let e = window.Cookie;
      return e ? (e.set("a", 1), e.clear("a"), !0) : !1;
    }, !1),
    localStorage: On(() => {
      let e = window.localStorage;
      return e ? (e.setItem("aa", "aa"), e.removeItem("aa"), !0) : !1;
    }, !1),
    heapSize: On(() => r.memory.jsHeapSizeLimit, 0),
    dnt: On(() => navigator.doNotTrack, "null"),
    mimeTypes: [...navigator.mimeTypes].map((e) => e.type),
    platform: navigator.platform,
    ua: navigator.userAgent,
    maxTouches: navigator.maxTouchPoints || 0,
    gaid: On(() => pe.getGAID(), ""),
  };
}
async function m9() {
  let r = await navigator.gpu.requestAdapter();
  if (!r) return null;
  let t = [
      "maxTextureDimension1D",
      "maxTextureDimension2D",
      "maxTextureDimension3D",
      "maxTextureArrayLayers",
      "maxBindGroups",
      "maxBindGroupsPlusVertexBuffers",
      "maxBindingsPerBindGroup",
      "maxDynamicUniformBuffersPerPipelineLayout",
      "maxDynamicStorageBuffersPerPipelineLayout",
      "maxSampledTexturesPerShaderStage",
      "maxSamplersPerShaderStage",
      "maxStorageBuffersPerShaderStage",
      "maxStorageTexturesPerShaderStage",
      "maxUniformBuffersPerShaderStage",
      "maxUniformBufferBindingSize",
      "maxStorageBufferBindingSize",
      "minUniformBufferOffsetAlignment",
      "minStorageBufferOffsetAlignment",
      "maxVertexBuffers",
      "maxBufferSize",
      "maxVertexAttributes",
      "maxVertexBufferArrayStride",
      "maxInterStageShaderComponents",
      "maxInterStageShaderVariables",
      "maxColorAttachments",
      "maxColorAttachmentBytesPerSample",
      "maxComputeWorkgroupStorageSize",
      "maxComputeInvocationsPerWorkgroup",
      "maxComputeWorkgroupSizeX",
      "maxComputeWorkgroupSizeY",
      "maxComputeWorkgroupSizeZ",
      "maxComputeWorkgroupsPerDimension",
    ],
    e = r.limits ? t.map((s) => r.limits[s] || -1) : [],
    n = [
      "depth-clip-control",
      "depth32float-stencil8",
      "texture-compression-bc",
      "texture-compression-etc2",
      "texture-compression-astc",
      "timestamp-query",
      "indirect-first-instance",
      "shader-f16",
      "rg11b10ufloat-renderable",
      "bgra8unorm-storage",
      "float32-filterable",
    ],
    o = r.features ? [...r.features.entries()] : [];
  return {
    info: {
      arch: r.info.architecture,
      vendor: r.info.vendor,
      desc: r.info.description,
      device: r.info.device,
    },
    limits: e,
    features: o,
    isFallbackAdapter: r.isFallbackAdapter,
  };
}
async function f9() {
  try {
    let s = function (l) {
        try {
          var c = t.getParameter(l);
          return "[" + c[0] + ", " + c[1] + "]";
        } catch {
          return "[n, n]";
        }
      },
      i = function (l, c) {
        try {
          return t.getParameter(c);
        } catch {
          return null;
        }
      };
    var n = s,
      o = i,
      r = document.createElement("canvas"),
      t = r.getContext("webgl") || r.getContext("experimental-webgl");
    if (!t) return {};
    let a = await m9();
    var e = document.createElement("canvas").getContext("webgl2");
    return {
      glVersion: t.getParameter(t.VERSION) || "Unknown",
      shadingLanguageVersion: t.getParameter(t.SHADING_LANGUAGE_VERSION) || "Unknown",
      maxTextureSize: t.getParameter(t.MAX_TEXTURE_SIZE) || 0,
      maxCubeMapTextureSize: t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE) || 0,
      max3DTextureSize: e ? e.getParameter(e.MAX_3D_TEXTURE_SIZE) : 0,
      maxRenderBufferSize: t.getParameter(t.MAX_RENDERBUFFER_SIZE) || 0,
      webglAliasedLineWidthRange: s(t.ALIASED_LINE_WIDTH_RANGE),
      webglAliasedPointSizeRange: s(t.ALIASED_POINT_SIZE_RANGE),
      webglAlphaBits: i("ALPHA_BITS", t.ALPHA_BITS),
      webglAntialiasing:
        t.getContextAttributes() && t.getContextAttributes().antialias ? "yes" : "no",
      webglBlueBits: i("BLUE_BITS", t.BLUE_BITS),
      webglDepthBits: i("DEPTH_BITS", t.DEPTH_BITS),
      webglGreenBits: i("GREEN_BITS", t.GREEN_BITS),
      webglMaxTextureImageUnits: i("MAX_TEXTURE_IMAGE_UNITS", t.MAX_TEXTURE_IMAGE_UNITS),
      webglMaxVertexTextureImageUnits: i(
        "MAX_VERTEX_TEXTURE_IMAGE_UNITS",
        t.MAX_VERTEX_TEXTURE_IMAGE_UNITS,
      ),
      webglMaxViewportDims: s(t.MAX_VIEWPORT_DIMS),
      webglRedBits: i("RED_BITS", t.RED_BITS),
      maxVertexUniformVectors: t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS) || 0,
      maxFragmentUniformVectors: t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS) || 0,
      maxVaryingVectors: t.getParameter(t.MAX_VARYING_VECTORS) || 0,
      maxCombinedTextureImageUnits: t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS) || 0,
      powerPreference: t.getContextAttributes().powerPreference || "Unknown",
      maxVertexAttribs: t.getParameter(t.MAX_VERTEX_ATTRIBS) || 0,
      depthBits: t.getParameter(t.DEPTH_BITS) || 0,
      stencilBits: t.getParameter(t.STENCIL_BITS) || 0,
      maxDrawBuffers: e ? e.getParameter(e.MAX_DRAW_BUFFERS) : 0,
      maxColorAttachments: e ? e.getParameter(e.MAX_COLOR_ATTACHMENTS) : 0,
      maxSamples: e ? e.getParameter(e.MAX_SAMPLES) : 0,
      supportedExtensionsLength: (t.getSupportedExtensions() || []).length,
      supportedExtensions: t.getSupportedExtensions() || [],
      adapter: a,
    };
  } catch {
    return {};
  }
}
function fz(r = 1) {
  let t = {};
  t.versionSupported =
    (r === 2 && window.WebGL2RenderingContext) || (r === 1 && window.WebGLRenderingContext);
  let e = document.createElement("canvas");
  (e.setAttribute("width", "1px"), e.setAttribute("height", "1px"), document.body.appendChild(e));
  let n;
  var o = r === 2 ? ["webgl2", "experimental-webgl2"] : ["webgl", "experimental-webgl"],
    s = o.find(function (l) {
      return ((n = e.getContext(l, { stencil: !0 })), !!n);
    });
  if ((e.remove(), !n)) return JSON.stringify(t);
  let i = g9(n, s),
    a = d9(n);
  return (
    (t = Object.assign(t, {
      glVersion: n.getParameter(n.VERSION),
      vendor: n.getParameter(n.VENDOR),
      renderer: n.getParameter(n.RENDERER),
      unMaskedVendor: a.vendor,
      unMaskedRenderer: a.renderer,
      maxAnisotropy: h9(n),
    })),
    r > 1 && (t = Object.assign(t, {})),
    t
  );
}
function h9(r) {
  var t =
    r.getExtension("EXT_texture_filter_anisotropic") ||
    r.getExtension("WEBKIT_EXT_texture_filter_anisotropic") ||
    r.getExtension("MOZ_EXT_texture_filter_anisotropic");
  if (t) {
    var e = r.getParameter(t.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    return (e === 0 && (e = 2), e);
  }
  return "n/a";
}
function d9(r) {
  var t = { renderer: "", vendor: "" },
    e = r.getExtension("WEBGL_debug_renderer_info");
  return (
    e != null &&
      ((t.renderer = r.getParameter(e.UNMASKED_RENDERER_WEBGL)),
      (t.vendor = r.getParameter(e.UNMASKED_VENDOR_WEBGL))),
    t
  );
}
function g9(r, t) {
  var e = [
      "copyBufferSubData",
      "getBufferSubData",
      "blitFramebuffer",
      "framebufferTextureLayer",
      "getInternalformatParameter",
      "invalidateFramebuffer",
      "invalidateSubFramebuffer",
      "readBuffer",
      "renderbufferStorageMultisample",
      "texStorage2D",
      "texStorage3D",
      "texImage3D",
      "texSubImage3D",
      "copyTexSubImage3D",
      "compressedTexImage3D",
      "compressedTexSubImage3D",
      "getFragDataLocation",
      "uniform1ui",
      "uniform2ui",
      "uniform3ui",
      "uniform4ui",
      "uniform1uiv",
      "uniform2uiv",
      "uniform3uiv",
      "uniform4uiv",
      "uniformMatrix2x3fv",
      "uniformMatrix3x2fv",
      "uniformMatrix2x4fv",
      "uniformMatrix4x2fv",
      "uniformMatrix3x4fv",
      "uniformMatrix4x3fv",
      "vertexAttribI4i",
      "vertexAttribI4iv",
      "vertexAttribI4ui",
      "vertexAttribI4uiv",
      "vertexAttribIPointer",
      "vertexAttribDivisor",
      "drawArraysInstanced",
      "drawElementsInstanced",
      "drawRangeElements",
      "drawBuffers",
      "clearBufferiv",
      "clearBufferuiv",
      "clearBufferfv",
      "clearBufferfi",
      "createQuery",
      "deleteQuery",
      "isQuery",
      "beginQuery",
      "endQuery",
      "getQuery",
      "getQueryParameter",
      "createSampler",
      "deleteSampler",
      "isSampler",
      "bindSampler",
      "samplerParameteri",
      "samplerParameterf",
      "getSamplerParameter",
      "fenceSync",
      "isSync",
      "deleteSync",
      "clientWaitSync",
      "waitSync",
      "getSyncParameter",
      "createTransformFeedback",
      "deleteTransformFeedback",
      "isTransformFeedback",
      "bindTransformFeedback",
      "beginTransformFeedback",
      "endTransformFeedback",
      "transformFeedbackVaryings",
      "getTransformFeedbackVarying",
      "pauseTransformFeedback",
      "resumeTransformFeedback",
      "bindBufferBase",
      "bindBufferRange",
      "getIndexedParameter",
      "getUniformIndices",
      "getActiveUniforms",
      "getUniformBlockIndex",
      "getActiveUniformBlockParameter",
      "getActiveUniformBlockName",
      "uniformBlockBinding",
      "createVertexArray",
      "deleteVertexArray",
      "isVertexArray",
      "bindVertexArray",
    ],
    n = t.indexOf("webgl2") !== -1,
    o = [],
    s = 0,
    i = e.length;
  if (n)
    for (var a = 0; a < i; ++a) {
      var l = e[a],
        c = "extension";
      (n && r[l] ? ++s : (c += " unsupported"), o.push({ name: l, className: c }));
    }
  return {
    status: n
      ? s + " of " + i + " new functions implemented."
      : "webgl2 and experimental-webgl2 contexts not available.",
    functions: o,
  };
}
async function x9() {
  let r = {};
  try {
    let n = function (i, a = "px", l = 1e4, c = 2e3) {
        for (; 1 < c; )
          window.matchMedia("(" + i + ": " + (l + 1) + a + ")").matches
            ? ((l += c), (c = Math.floor(c / 2)))
            : (l -= c);
        return l;
      },
      o = function (i, a) {
        for (var l = 0; l < a.length; l++)
          if (window.matchMedia("(" + i + ": " + a[l] + ")").matches) return a[l];
        return -1;
      };
    var t = n,
      e = o;
    r.matchMedia = {
      "min-device-width-cm": n("min-device-width", "cm", 50, 10),
      "min-device-height-cm": n("min-device-height", "cm", 50, 10),
      "min-device-width-px": n("min-device-width"),
      "min-device-height-px": n("min-device-height"),
      pointer: o("pointer", ["coarse", "fine"]),
      "any-pointer": o("any-pointer", ["coarse", "fine", "none"]),
      hover: o("hover", ["none", "hover"]),
      "color-gamut": o("color-gamut", ["rec2020", "p3", "srgb"]),
      "dynamic-range": o("dynamic-range", ["high", "standard"]),
      "display-mode": o("display-mode", [
        "fullscreen",
        "standalone",
        "minimal-ui",
        "window-controls-overlay",
        "browser",
      ]),
      orientation: o("orientation", ["portrait", "landscape"]),
    };
    let s = await navigator.storage.estimate();
    r.storage = { usage: s.usage, quota: s.quota };
  } catch {}
  return r;
}
function y9() {
  var r = document.createElement("canvas"),
    t = r.getContext("webgl") || r.getContext("experimental-webgl");
  if (!t) return {};
  var e = {};
  function n(s, i) {
    try {
      var a = t.getShaderPrecisionFormat(s, i);
      return { precision: a.precision, rangeMin: a.rangeMin, rangeMax: a.rangeMax };
    } catch {
      return { precision: "n", rangeMin: "n", rangeMax: "n" };
    }
  }
  var o = [
    ["webgl vertex shader high float", t.VERTEX_SHADER, t.HIGH_FLOAT],
    ["webgl vertex shader medium float", t.VERTEX_SHADER, t.MEDIUM_FLOAT],
    ["webgl vertex shader low float", t.VERTEX_SHADER, t.LOW_FLOAT],
    ["webgl fragment shader high float", t.FRAGMENT_SHADER, t.HIGH_FLOAT],
    ["webgl fragment shader medium float", t.FRAGMENT_SHADER, t.MEDIUM_FLOAT],
    ["webgl fragment shader low float", t.FRAGMENT_SHADER, t.LOW_FLOAT],
    ["webgl vertex shader high int", t.VERTEX_SHADER, t.HIGH_INT],
    ["webgl vertex shader medium int", t.VERTEX_SHADER, t.MEDIUM_INT],
    ["webgl vertex shader low int", t.VERTEX_SHADER, t.LOW_INT],
    ["webgl fragment shader high int", t.FRAGMENT_SHADER, t.HIGH_INT],
    ["webgl fragment shader medium int", t.FRAGMENT_SHADER, t.MEDIUM_INT],
    ["webgl fragment shader low int", t.FRAGMENT_SHADER, t.LOW_INT],
  ];
  return (
    o.forEach(function (s) {
      var i = s[0],
        a = n(s[1], s[2]);
      ((e[i + " precision"] = a.precision),
        (e[i + " rangeMin"] = a.rangeMin),
        (e[i + " rangeMax"] = a.rangeMax));
    }),
    e
  );
}
var dz = ["fatal", "error", "info", "debug"],
  SC,
  TC = class r {
    constructor() {
      this.loggers = [];
      this.reportLoggers = [];
      this.seq = 1;
      this.lastReportedOffset = -1;
      this.existsUnreportedLogs = () =>
        this.reportLoggers.length > 0 && this.reportLoggers.length - 1 > this.lastReportedOffset;
      this.getUnreportedLogs = () =>
        this.existsUnreportedLogs() ? this.reportLoggers.slice(this.lastReportedOffset + 1) : [];
      this.updateLastReportedOffset = (t) => (this.lastReportedOffset += t.length);
      this.getLastReportedOffset = () => this.lastReportedOffset;
      this.getReportLoggers = () => this.reportLoggers;
    }
    static getInstance() {
      return SC || ((SC = new r()), SC);
    }
    recover(t, e, n, o) {
      ((this.loggers = t), (this.reportLoggers = n), (this.seq = e), (this.lastReportedOffset = o));
    }
    getState() {
      return [this.seq, this.loggers];
    }
    push(t, ...e) {
      let n = gz(t, this.seq++, ...e);
      this.loggers.push(n);
      let o = this.loggerContentCopy(n);
      this.reportLog(o);
    }
    loggerContentCopy(t) {
      return { seq: t.seq, level: t.level, time: t.time, content: [...t.content] };
    }
    onlyPushReportLog(t, ...e) {
      let n = gz(t, this.seq++, ...e);
      this.reportLog(n);
    }
    reportLog(t) {
      try {
        let e = `${t.level.toUpperCase().padStart(6)} - ${t.time} - ${t.content}`;
        pe.upload_log(e);
      } catch {}
    }
  };
function gz(r, t, ...e) {
  let n = e.map((o) => br(o));
  return { seq: t, level: r, time: Date.now(), content: jI === "prod" ? n : n.join(" ") };
}
var IC = class {
    getCollector() {
      return TC.getInstance();
    }
    log(t, ...e) {
      t !== "none" && this[t](e);
    }
    shouldLog(t, e) {
      let n = dz.findIndex((o) => o === e);
      return dz.slice(0, n + 1).includes(t);
    }
    group(t) {}
    groupEnd(t) {}
  },
  zI = class extends IC {
    info(...t) {}
    error(...t) {}
    debug(...t) {}
    fatal(...t) {}
    getCollector() {
      return TC.getInstance();
    }
    reportError(...t) {}
    reportInfo(...t) {}
  },
  VI = class extends IC {
    constructor(e) {
      super();
      this.logLevel = e;
    }
    info(...e) {
      this.shouldLog("info", this.logLevel) && this.getCollector().push("info", ...e);
    }
    error(...e) {
      this.shouldLog("error", this.logLevel) && this.getCollector().push("error", ...e);
    }
    debug(...e) {
      this.shouldLog("debug", this.logLevel) && this.getCollector().push("debug", ...e);
    }
    fatal(...e) {
      this.shouldLog("fatal", this.logLevel) && this.getCollector().push("fatal", ...e);
    }
    group(e) {
      this.debug(e);
    }
    groupEnd(e) {
      this.debug(e);
    }
    reportError(...e) {
      this.shouldLog("info", this.logLevel) && this.getCollector().onlyPushReportLog("info", ...e);
    }
    reportInfo(...e) {
      this.shouldLog("error", this.logLevel) &&
        this.getCollector().onlyPushReportLog("error", ...e);
    }
  };
function xz(r) {
  let t = new VI(r);
  function e() {
    t = new zI();
  }
  return t;
}
var GI;
((t) => {
  function r() {
    function e() {
      document.querySelectorAll("video, audio").forEach(function (l) {
        ((l.volume = 0),
          (l.muted = !0),
          l.addEventListener("volumechange", function () {
            (!l.muted || l.volume > 0) && ((l.muted = !0), (l.volume = 0));
          }));
      });
    }
    function n() {
      document.querySelectorAll("iframe").forEach(function (l) {
        try {
          let c = l.contentDocument || l.contentWindow?.document;
          c &&
            c.querySelectorAll("video, audio").forEach(function (p) {
              ((p.muted = !0), (p.volume = 0));
            });
        } catch {}
      });
    }
    function o() {
      if (typeof AudioContext < "u") {
        let a = AudioContext.prototype.createOscillator;
        AudioContext.prototype.createOscillator = function () {
          let l = a.call(this);
          return (l.connect(this.destination), l);
        };
      }
    }
    function s() {
      new MutationObserver(function (l) {
        l.forEach(function (c) {
          c.addedNodes.forEach(function (u) {
            if (u.nodeType === Node.ELEMENT_NODE) {
              let p = u;
              p instanceof HTMLElement &&
                (p.matches("video, audio") && e(), p.matches("iframe") && n());
            }
          });
        });
      }).observe(document.body, { childList: !0, subtree: !0 });
    }
    function i() {
      (e(), n(), o(), s());
    }
    document.readyState === "loading"
      ? document.addEventListener("DOMContentLoaded", function () {
          i();
        })
      : i();
  }
  t.muteWebpage = r;
})((GI ||= {}));
var b9 = H.addBackCallback,
  w9 = { version: "20260113193919" },
  C9 = "/apicmob_tf_model/model.json",
  Df,
  yz = pe.getConfig(),
  mc = yt.Setting.fromString(yz);
GI.muteWebpage();
var _ = xz(mc.log_level),
  { nextAgent: bz, nextAgentArgs: v9 } = mc.agentStates,
  We = mz(bz, yz, v9);
function S9() {
  if (!We) return;
  if (!We.setting.agentStates.isFirstInit)
    if (((We.setting.agentStates.isFirstInit = !0), Dt.ESCAPE_PAGE_URLs.includes(document.URL)))
      Qn.sandEvent("InitError", { desc: `{"url": "${document.URL}"}` });
    else {
      sessionStorage.getItem("webview_id_adjbfi") ||
        sessionStorage.setItem("webview_id_adjbfi", Date.now().toString());
      let n = sessionStorage.getItem("webview_id_adjbfi");
      Qn.sandEvent("Init", {
        desc: `{"url": "${document.URL}", "webviewId": "${n}", "eventId": "x_${Date.now().toString()}"}`,
      });
    }
  ((We.setting.agentStates.pendingErrorScreenshot = ""),
    (We.setting.agentStates.route.length === 0 ||
      We.setting.agentStates.route[We.setting.agentStates.route.length - 1] !== document.URL) &&
      (We.setting.agentStates.route.push(document.URL), We.onDestroy()),
    b9(function () {
      mc.agentStates.route.length != 0 && (mc.agentStates.route.pop(), We.onDestroy());
    }),
    t(),
    We.once("discover_new_ad", () => {
      Lt.random() < We.setting.discover_new_ad &&
        (_.info("discover new ad"), (We.setting.discover_new_ad = 1));
    }),
    Eu(We.setting.pages)
      ? ZS(C9).then((n) => {
          Df = n;
        })
      : _.info(`\u8FDB\u5165\u843D\u5730\u9875\uFF1A${document.URL}`),
    We.once("device", () => {
      We.setting.show_env &&
        hz().then((n) => {
          _.info(`dev: ${n}`);
        });
    }),
    We.once("gaid", () => {
      We.setting.agentStates.stage.gaid = pe.getGAID() || "";
    }),
    We.once("test_request", () => {
      e();
    }));
  function r(n) {
    let o = n.toString(),
      s = n.target || n.srcElement;
    s && _.info(`click: ${o} at ${s.tagName}, id=${s.id}, class=${s.className}`);
  }
  if (
    (document.removeEventListener("click", r),
    document.addEventListener("click", r),
    Eu(We.setting.pages))
  ) {
    let n = We.setting.on_page_loaded;
    if (!n) {
      let o = We.setting.pages.find((s) => new RegExp(s.pattern).test(document.URL));
      o && o.on_page_loaded && (n = o.on_page_loaded);
    }
    if (n) {
      let o = new yt.LifeCycleFunc(n),
        s = o.safeCall();
      _.info(`found page callback[${s}]: ${o.funcStr}`);
    }
  }
  We.exe().finally(() => {});
  function t() {
    let n = H.get_visual_viewport();
    ((n.width = kt(n.width)),
      (n.height = kt(n.height)),
      _.info(
        "env: " +
          JSON.stringify({
            an: We?.agentType || bz,
            v: w9.version,
            iH: globalThis.innerHeight,
            iW: globalThis.innerWidth,
            vp: n,
            dpr: H.getDpr(),
            hh: kt(H.get_html_height()),
            rs: document.readyState.charAt(0),
            scale: window.visualViewport?.scale || 1,
            skipC: We?.setting.skip_click,
            sup: We?.setting.is_sup,
            region: We?.setting.region,
          }),
      ));
  }
  function e() {
    mc.send_request_url &&
      setTimeout(() => {
        try {
          _.info(`send test request to ${mc.send_request_url}`);
          let n = mc.send_request_url,
            o = new URL(n);
          o.searchParams.set("jid", mc.offer.job_id || "");
          let i = new XMLHttpRequest();
          (i.open("GET", o.toString(), !0),
            i.setRequestHeader("Content-Type", "application/json"),
            (i.onreadystatechange = function () {
              i.readyState === 4 &&
                i.status === 200 &&
                _.info(`test request result: ${i.responseText}`);
            }),
            i.send());
        } catch (n) {
          _.error(`send test request error: ${n}`);
        }
      }, 0);
  }
}
S9();
