{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, ...kids) => {
  const svg = /^(svg|g|path|circle|rect|text|tspan|line|title|defs|linearGradient|radialGradient|stop|filter|feGaussianBlur|feDropShadow)$/.test(tag);
  const e = svg ? document.createElementNS(NS, tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) k.startsWith("on") ? e.addEventListener(k.slice(2), v) : e.setAttribute(k, v);
  e.append(...kids.flat(Infinity));
  return e;
};
const css = (name, node = document.body) => { const p = el("i", { style: `color:var(${name})` }); node.append(p); const c = getComputedStyle(p).color; p.remove(); return c; };
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const redraws = [];
/* Motion runs only while its section is on screen; an entrance runs once, the first time it is seen. */
const whileSeen = (node, anims) => new IntersectionObserver((e) => anims.forEach((a) => { e[0].isIntersecting ? a.play() : a.pause(); })).observe(node);
const whenSeen = (node, f, threshold = .3) => { if (calm.matches) return; const io = new IntersectionObserver((e) => { if (e.at(-1).isIntersecting) { io.disconnect(); f(); } }, { threshold }); io.observe(node); };
const stops = (list) => list.map(([o, c, a = 1]) => el("stop", { offset: o, style: `stop-color:${c};stop-opacity:${a}` }));
/* A soft round light, drawn once and stamped wherever it is needed. */
function light(color, r) {
  const c = el("canvas", { width: r * 2, height: r * 2 }), x = c.getContext("2d"), g = x.createRadialGradient(r, r, 0, r, r, r);
  g.addColorStop(0, `rgba(${color},1)`); g.addColorStop(.18, `rgba(${color},.55)`); g.addColorStop(.5, `rgba(${color},.13)`); g.addColorStop(1, `rgba(${color},0)`);
  x.fillStyle = g; x.fillRect(0, 0, r * 2, r * 2); return c;
}
/* The 3D scenes need a real graphics chip. Without one the flat drawings below are used. */
const webgl = (() => { try { const g = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true }), info = g.getExtension("WEBGL_debug_renderer_info"), name = g.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : g.RENDERER); g.getExtension("WEBGL_lose_context")?.loseContext(); return !/swiftshader|llvmpipe|software|basic render/i.test(name); } catch { return false; } })();
const KAD = window.KAD = { gl: webgl };

/* A canvas that keeps its pixel size, and a loop that runs only while it is on screen. */
function stage(canvas, draw) {
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, raf = 0, last = 0, seen = false;
  const s = { ctx, once: () => { if (W) { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); draw(ctx, W, H, 0); } }, run: true, layout: null };
  let dpr = 1;
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W * dpr; canvas.height = H * dpr; s.layout?.(W, H); s.once(); };
  const tick = (t) => { raf = 0; const dt = Math.min((t - last) / 1000, .05); last = t; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); draw(ctx, W, H, dt); if (seen && s.run) raf = requestAnimationFrame(tick); };
  s.start = () => { if (!raf && seen && s.run) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  s.init = () => { const ro = new ResizeObserver(size); ro.observe(canvas); const io = new IntersectionObserver((e) => { seen = e[0].isIntersecting; s.start(); }); io.observe(canvas); };
  redraws.push(() => s.once());
  return s;
}

/* A polyline with rounded corners, as an SVG path string. */
function rounded(pts, r = 26) {
  pts = pts.filter((p, i) => !i || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > .5);
  let d = `M${pts[0]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [p, c, n] = [pts[i - 1], pts[i], pts[i + 1]];
    const a = Math.hypot(c[0] - p[0], c[1] - p[1]), b = Math.hypot(n[0] - c[0], n[1] - c[1]), k = Math.min(r, a / 2, b / 2);
    d += `L${c[0] + (p[0] - c[0]) * k / a},${c[1] + (p[1] - c[1]) * k / a}Q${c}  ${c[0] + (n[0] - c[0]) * k / b},${c[1] + (n[1] - c[1]) * k / b}`;
  }
  return d + `L${pts.at(-1)}`;
}
function track(pts, r) {
  const d = rounded(pts, r), node = el("path", { d }), len = node.getTotalLength(), n = Math.ceil(len / 4), at = [];
  for (let i = 0; i <= n; i++) { const p = node.getPointAtLength(len * i / n); at.push([p.x, p.y]); }
  return { path: new Path2D(d), len, at: (f) => at[clamp(Math.round(f * n), 0, n)] };
}

const tip = $("#tip");
function showTip(e, head, body) {
  tip.replaceChildren(el("b", {}, head), body); tip.hidden = false;
  const x = e.clientX ?? e.target.getBoundingClientRect().left, y = e.clientY ?? e.target.getBoundingClientRect().bottom;
  tip.style.left = clamp(x + 14, 8, innerWidth - tip.offsetWidth - 8) + "px";
  tip.style.top = (y + 18 + tip.offsetHeight > innerHeight ? y - tip.offsetHeight - 14 : y + 18) + "px";
}
const hideTip = () => { tip.hidden = true; };
addEventListener("scroll", hideTip, { passive: true });

/* ---------- Hero: the recorded events, replayed ---------- */
{
  const REACH = 1.7, LEAVE = 1.5;
  let sum = 0;
  const at = EVENTS.map((e, i) => (sum += i ? clamp((e[0] - EVENTS[i - 1][0]) * .3, .07, .75) : .3));
  const total = sum + REACH + LEAVE + 2.5;
  // The built-in rule: five failures on one server inside five minutes, one alert each.
  const alerts = [];
  KC.forEach((_, k) => {
    const f = EVENTS.map((e, i) => [e, i]).filter(([e]) => e[1] === k && e[2] === 2);
    const hit = f.findIndex(([e], i) => i >= 4 && e[0] - f[i - 4][0][0] <= 300);
    if (hit >= 0) alerts.push({ k, p: at[f[hit][1]] + REACH, t: f[hit][0][0] });
  });
  const clockAt = (s) => { const v = 15 * 3600 + 240 + Math.round(s); return [v / 3600 | 0, (v / 60 | 0) % 60, v % 60].map((n) => String(n).padStart(2, "0")).join(":"); };
  let P = calm.matches ? 12.5 : 5.5, playing = !calm.matches, G = null;
  const F = '"Red Hat Text",system-ui,sans-serif';

  const s = stage($("#river"), (c, W, H, dt) => {
    if (playing) { P += dt; if (P > total) P = 0; }
    const { src, out, hub, tall } = G;
    c.lineCap = "round"; c.lineJoin = "round";
    const live = alerts.filter((a) => P > a.p && P < a.p + 5);
    src.forEach((t, k) => { c.strokeStyle = live.some((a) => a.k === k) ? "#a34b3c" : "#2b7565"; c.lineWidth = 9; c.stroke(t.path); });
    out.forEach((t, k) => { c.strokeStyle = k === 1 && live.length ? "#a34b3c" : "#2b7565"; c.lineWidth = 9; c.stroke(t.path); });
    const car = (t, f, col, len = 15, w = 9) => {
      if (f < 0 || f > 1) return;
      const a = t.at(clamp(f - len / t.len / 2, 0, 1)), b = t.at(clamp(f + len / t.len / 2, 0, 1));
      c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke();
    };
    const counts = [0, 0, 0, 0, 0];
    EVENTS.forEach((e, i) => {
      const a = P - at[i], bad = e[2] === 2 || e[2] === 4;
      if (a >= 0) counts[e[1]]++;
      if (a >= 0 && a <= REACH) car(src[e[1]], a / REACH, bad ? "#ff6f59" : "#e6f5c8");
      else if (a > REACH && a < REACH + LEAVE) car(out[0], (a - REACH) / LEAVE, bad ? "#ff6f59" : "#e6f5c8");
    });
    alerts.forEach((a) => { const f = (P - a.p) / 2.2; for (let j = 0; j < 4; j++) car(out[1], f - j * .07, "#ff6f59", 18, 13); });
    const end = P - (total - 3.6); if (end > 0) car(out[2], end / 2.4, "#fff", 34, 11);
    // The hub: a keyhole every line runs into.
    const [hx, hy, R] = hub, beat = live.length ? 1 - Math.min(1, (P - live.at(-1).p) / 1.4) : 0;
    if (beat > 0) { c.strokeStyle = `rgba(255,111,89,${beat})`; c.lineWidth = 5; c.beginPath(); c.arc(hx, hy, R + 10 + (1 - beat) * 44, 0, 7); c.stroke(); }
    c.fillStyle = "#e6f5c8"; c.beginPath(); c.arc(hx, hy, R, 0, 7); c.fill();
    c.fillStyle = "#00463c"; c.beginPath(); c.arc(hx, hy, R - 11, 0, 7); c.fill();
    c.fillStyle = live.length ? "#ff6f59" : "#fff"; const u = R / 58;
    c.beginPath(); c.arc(hx, hy - 9 * u, 13 * u, 0, 7); c.fill(); c.beginPath(); c.moveTo(hx - 6 * u, hy); c.lineTo(hx + 6 * u, hy); c.lineTo(hx + 13 * u, hy + 27 * u); c.lineTo(hx - 13 * u, hy + 27 * u); c.fill();
    // Stations and their names.
    const stop = (x, y) => { c.fillStyle = "#00463c"; c.strokeStyle = "#fff"; c.lineWidth = 4; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); c.stroke(); };
    c.textBaseline = "alphabetic";
    G.stops.forEach(([x, y], k) => {
      stop(x, y); c.textAlign = tall ? "center" : "left";
      const hot = live.some((a) => a.k === k);
      c.fillStyle = "#fff"; c.font = `600 ${tall ? 14 : 17}px ${F}`;
      if (tall) { c.fillText(KC[k].slice(9), x, y - 38); c.font = `500 14px "Red Hat Mono",monospace`; c.fillStyle = hot ? "#ffb3a6" : "#b9d4c9"; c.fillText(counts[k], x, y - 20); }
      else { c.fillText(KC[k], x - 9, y - 18); const w = c.measureText(KC[k] + " ").width; c.font = `500 16px "Red Hat Mono",monospace`; c.fillStyle = hot ? "#ffb3a6" : "#b9d4c9"; c.fillText(counts[k], x + w, y - 18); if (hot) { c.font = `500 16px ${F}`; c.fillText("under attack", x + w + 34, y - 18); } }
    });
    const last = alerts.filter((a) => P > a.p + 1.2).at(-1);
    const names = [["Event explorer", "every event, searchable"], ["Alerts", last ? `${KC[last.k].slice(9)}, ${clockAt(last.t)}` : "none yet"], ["Evidence reports", "drawn from the same events"]];
    G.ends.forEach(([x, y], k) => {
      stop(x, y); c.textAlign = tall ? "center" : "left";
      const [a, b] = names[k], ty = tall ? y + 32 : y - 38;
      c.fillStyle = "#fff"; c.font = `600 ${tall ? 14 : 17}px ${F}`;
      if (tall) c.fillText(a, x, ty); else { c.fillText(a, x - 9, ty); c.font = `400 15px ${F}`; c.fillStyle = k === 1 && last ? "#ffb3a6" : "#b9d4c9"; c.fillText(b, x - 9, ty + 20); }
    });
    sync();
  });
  s.layout = (W, H) => {
    const tall = W < 940, gut = Math.max(clamp(W * .05, 18, 64), (W - 1240) / 2), R = tall ? 44 : clamp(W * .045, 44, 62);
    const L = tall ? H : W, B = tall ? W : H, hub = tall ? H * .52 : W * .57, mid = B / 2 + (tall ? 0 : 6), gap = tall ? 11 : 12;
    const flip = (p) => tall ? [p[1], p[0]] : p;
    const span = Math.min(B, 400), side = (B - span) / 2, first = tall ? side + 34 : 40, step = tall ? (span - 68) / 4 : (B - 66) / 4;
    const src = KC.map((_, k) => { const y = first + step * k, to = mid + (k - 2) * gap, x = hub - R - (tall ? 20 : 46) - (2 - Math.abs(k - 2)) * 5; return track([[tall ? 62 : -12, y], [x - Math.abs(y - to), y], [x, to], [hub, to]].map(flip), tall ? 14 : 22); });
    const ends = tall ? [side + span * .17, mid, side + span * .83] : [60, mid, B - 26], endX = tall ? L - 52 : Math.max(Math.min(W - gut - 200, W * .8), hub + R + 42 + Math.max(mid - 60, B - 26 - mid));
    const out = ends.map((y, k) => { const from = mid + (k - 1) * 14, x = hub + R + (tall ? 16 : 34); return track([[hub, from], [x, from], [x + Math.abs(y - from), y], [tall ? endX : W + 14, y]].map(flip), tall ? 14 : 22); });
    G = { tall, src, out, hub: tall ? [mid, hub, R] : [hub, mid, R], stops: KC.map((_, k) => flip([tall ? 62 : gut + 9, first + step * k])), ends: ends.map((y) => flip([endX, y])) };
  };

  const strip = $("#strip"), scrub = $("#scrub"), play = $("#play"), clock = $("#clock");
  const st = stage(strip, (c, W, H) => {
    c.fillStyle = "#3a7466"; c.fillRect(0, H - 2, W, 2);
    EVENTS.forEach((e, i) => { const bad = e[2] === 2 || e[2] === 4, x = at[i] / total * W; c.fillStyle = bad ? "#ff6f59" : at[i] <= P ? "#e6f5c8" : "#5f9486"; const h = bad ? 28 : 18; c.fillRect(x, H - 4 - h, 2.5, h); });
    c.fillStyle = "#fff"; c.fillRect(P / total * W - 1.5, 0, 3, H);
  });
  st.run = false;
  const icon = () => { play.innerHTML = playing ? '<svg viewBox="0 0 20 20"><path d="M4 3h4v14H4zM12 3h4v14h-4z"/></svg>' : '<svg viewBox="0 0 20 20"><path d="M5 2l13 8-13 8z"/></svg>'; play.setAttribute("aria-label", playing ? "Pause the replay" : "Play the replay"); };
  let shown = "";
  function sync() {
    const n = at.filter((a) => a + REACH <= P).length, bad = EVENTS.filter((e, i) => e[2] === 2 && at[i] + REACH <= P).length, al = alerts.filter((a) => a.p <= P).length;
    const now = at.findLastIndex((a) => a <= P), k = `${n}|${bad}|${al}|${now}`;
    if (k !== shown) { shown = k; $("#f-ev").textContent = n; $("#f-fail").textContent = bad; $("#f-al").textContent = al; clock.textContent = clockAt(EVENTS[Math.max(0, now)][0]); }
    if (document.activeElement !== scrub || playing) scrub.value = P / total * 1000;
    st.once();
  }
  scrub.addEventListener("input", () => { P = scrub.value / 1000 * total; KAD.hero.changed(); sync(); });
  play.addEventListener("click", () => { playing = !playing; s.run = playing; icon(); s.start(); KAD.hero.changed(); });
  calm.addEventListener("change", () => { playing = !calm.matches; s.run = playing; icon(); s.start(); });
  s.run = playing; icon(); s.init(); st.init();
  const hero = $("#start");
  KAD.flat = () => { KAD.gl = false; hero.classList.remove("gl", "lit"); $("#land").classList.remove("gl"); KAD.hero.changed = () => s.once(); };
  KAD.hero = { EVENTS, KC, at, REACH, LEAVE, alerts, total, clockAt, get P() { return P; }, get playing() { return playing; }, changed: () => s.once(), advance: (dt) => { P += dt; if (P > total) P = 0; sync(); } };
  hero.classList.toggle("gl", webgl); if (webgl) sync();
  $("#scenes").addEventListener("error", KAD.flat);
}

/* ---------- Capability map ---------- */
{
  const all = LINES.flatMap((l, i) => l.stations.map((s) => ({ i, line: l, id: s[0], name: s[1], label: s[2], x: s[3], y: s[4], side: s[5], roles: s[6], shot: s[7], state: s[8], text: s[9] })));
  const HUB = { i: -1, line: { name: "Every line" }, id: "scope", name: "Fleet scope", x: 640, y: 360, roles: "AUN", shot: "scope", state: "", text: "Choose Keycloaks and a realm in the header once. Every page, count, alert and report then shows that part of the fleet, and links keep the choice." };
  const order = [HUB, ...all];
  $$("[data-count=caps]").forEach((n) => { n.textContent = order.length; });
  const STATE = { "": "Shown working in the live run", part: "Partly shown in the live run", cand: "Candidate: local testing only, off in production", built: "Built and covered by tests, not part of the live run" };
  const ROLE = { A: "admin", U: "auditor", N: "analyst" };
  const who = (r) => { const w = [...r].map((c) => ROLE[c]); return w.length > 1 ? w.slice(0, -1).join(", ") + " and " + w.at(-1) : w[0]; };
  const alt = (s) => `${s.name} in the dashboard`;
  const svg = $("#metro");
  const rails = el("svg", { id: "rails", viewBox: "0 48 1280 624", "aria-hidden": "true" }), haze = el("g", { filter: "url(#haze)", class: "haze" });
  rails.append(el("defs", {}, el("filter", { id: "haze", x: "-10%", y: "-10%", width: "120%", height: "120%" }, el("feGaussianBlur", { stdDeviation: 9 }))), haze);
  LINES.forEach((l, i) => { const d = rounded(l.path, 30); haze.append(el("path", { class: "ln", d, style: `stroke:var(--l${i})` })); rails.append(el("path", { class: "ln", d, style: `stroke:var(--l${i})` })); });
  LINES.forEach((l) => rails.append(el("path", { class: "shine", d: rounded(l.path, 30) })));
  const lights = el("canvas", { id: "lights", "aria-hidden": "true" }); svg.before(rails, lights);
  whenSeen(svg, () => {
    haze.animate([{ opacity: 0 }, { opacity: 0, offset: .5 }, { opacity: 1 }], { duration: 2600 });
    $$("#rails>path").forEach((n, i) => { const len = n.getTotalLength(); n.animate([{ strokeDasharray: `0 ${len}` }, { strokeDasharray: `${len} ${len}` }], { duration: 1700, delay: (i % 6) * 110, easing: "cubic-bezier(.4,0,.1,1)", fill: "backwards" }); });
  });
  {
    const RGB = ["70,240,190", "130,175,255", "255,140,115", "200,170,255", "255,205,90", "255,140,200"], TAIL = 26;
    const runs = LINES.map((l, i) => ({ t: track(l.path, 30), glow: light(RGB[i], 26), rgb: RGB[i] }));
    let time = 6;
    const lit = stage(lights, (c, W, H, dt) => {
      time += dt; const k = W / 1280; c.scale(k, k); c.translate(0, -48); c.globalCompositeOperation = "lighter"; c.lineCap = "round";
      runs.forEach((r, i) => [0, .37, .71].forEach((o, j) => {
        const way = j % 2 ? -1 : 1, f0 = (time * 74 / r.t.len + o + i * .13) % 1, f = way > 0 ? f0 : 1 - f0, fade = Math.min(1, f0 * 12, (1 - f0) * 12), step = 5 / r.t.len;
        for (let n = TAIL; n > 0; n--) { const a = r.t.at(f - way * n * step), b = r.t.at(f - way * (n - 1) * step); c.strokeStyle = `rgba(255,255,255,${(1 - n / TAIL) ** 2 * .75 * fade})`; c.lineWidth = 2 + 4 * (1 - n / TAIL); c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); }
        const [x, y] = r.t.at(f); c.globalAlpha = fade; c.drawImage(r.glow, x - 26, y - 26); c.globalAlpha = 1;
      }));
      c.globalCompositeOperation = "source-over";
    });
    lit.run = !calm.matches; lit.init();
  }
  const PLATE = { fleet: [60, 292], investigate: [67, 360], detect: [1220, 292], posture: [1218, 360], report: [1212, 610], govern: [60, 428] };
  const INK = ["#fff", "#fff", "#10231d", "#fff", "#10231d", "#fff"];
  LINES.forEach((l, i) => {
    const w = l.name.length * 9.4 + 28, [x, y] = PLATE[l.id];
    svg.append(el("g", { class: "nm" }, el("rect", { x: x - w / 2, y: y - 17, width: w, height: 34, style: `fill:var(--l${i})` }), el("text", { x, y: y + 6, "text-anchor": "middle", style: `fill:light-dark(${INK[i]},#06251d)` }, l.name)));
  });
  const nodes = new Map();
  const node = (s, ...kids) => { const g = el("g", { class: "st " + s.state, tabindex: 0, role: "button", "aria-label": s.name, onclick: () => pick(s), onkeydown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(s); } } }, ...kids); nodes.set(s.id, g); svg.append(g); };
  all.forEach((s) => {
    const two = s.label.length > 1, side = s.side[0], A = side === "l" ? "end" : side === "r" ? "start" : s.side === "te" ? "end" : "middle";
    const x = s.x + (side === "l" ? -21 : side === "r" ? 21 : s.side === "te" ? 14 : 0), y = side === "t" ? s.y - (two ? 38 : 20) : side === "b" ? s.y + 32 : s.y + (two ? -4 : 5) + (s.x > 100 && s.x < 1200 ? (s.y < 360 ? 11 : -11) : 0);
    node(s, el("circle", { class: "h", cx: s.x, cy: s.y, r: 24, fill: "transparent" }), el("circle", { class: "d", cx: s.x, cy: s.y, r: 9 }),
      el("text", { "text-anchor": A, y }, s.label.map((t, j) => el("tspan", { x, dy: j ? 18 : 0 }, t))));
  });
  node(HUB, el("g", { class: "hub" }, el("rect", { x: 578, y: 326, width: 124, height: 68, rx: 34 }), el("text", { x: 640, y: 355 }, "Fleet"), el("text", { x: 640, y: 376 }, "scope")));

  const box = $("#station");
  let cur = 0;
  function pick(s) {
    cur = order.indexOf(s);
    nodes.forEach((g, id) => { g.classList.toggle("on", id === s.id); g.setAttribute("aria-pressed", id === s.id); });
    const move = (d) => () => pick(order[(cur + d + order.length) % order.length]);
    box.replaceChildren(el("div", {},
      el("span", { class: "tag", style: `background:${s.i < 0 ? "#10231d" : `var(--l${s.i});color:light-dark(${INK[s.i]},#06251d)`}` }, s.line.name),
      el("h3", {}, s.name), el("p", {}, s.text),
      el("p", { class: "meta" }, el("b", {}, STATE[s.state]), el("br"), `For ${who(s.roles)}`),
      el("div", { class: "step" }, el("button", { type: "button", "aria-label": "Previous station", onclick: move(-1) }, "←"), el("button", { type: "button", "aria-label": "Next station", onclick: move(1) }, "→"))),
      s.shot ? el("div", { class: "screen" + (s.shot === "phone" ? " slim" : ""), style: `--c:${s.i < 0 ? "#8fd3b6" : `var(--l${s.i})`}` }, el("img", { src: `/keycloak-audit-dashboard/shots/${s.shot}.webp`, alt: alt(s), ...(s.shot === "phone" ? {} : { width: 1280, height: 800 }) })) : tenants());
  }
  // Tenant isolation has no screen: draw the rows each tenant can reach.
  const tenants = () => el("svg", { viewBox: "0 0 560 300", role: "img", "aria-label": "Table rows of three tenants. A session of tenant A reaches only the rows of tenant A" },
    Array.from({ length: 8 }, (_, r) => { const mine = [0, 3, 4, 7].includes(r), y = 16 + r * 34; return [el("rect", { x: 190, y, width: 350, height: 26, rx: 4, style: `fill:${mine ? "var(--l5)" : "var(--rule)"}` }), ...(mine ? [el("path", { d: `M96,150C150,150 140,${y + 13} 186,${y + 13}`, style: "fill:none;stroke:var(--l5);stroke-width:2.5" })] : [])]; }),
    el("circle", { cx: 60, cy: 150, r: 42, style: "fill:var(--bg);stroke:var(--ink);stroke-width:4" }), el("text", { x: 60, y: 155, "text-anchor": "middle", style: "font:700 15px var(--disp);fill:var(--ink)" }, "Tenant A"));

  // The same map as six vertical lines, for narrow screens.
  const card = (s) => el("details", { "data-id": s.id, style: `--c:var(--l${Math.max(0, s.i)})` }, el("summary", {}, s.name), el("p", {}, s.text), el("p", {}, el("b", {}, STATE[s.state]), `. For ${who(s.roles)}.`), ...(s.shot ? [el("img", { src: `/keycloak-audit-dashboard/shots/${s.shot}.webp`, alt: alt(s), loading: "lazy" })] : []));
  $("#lines").append(...LINES.map((l, i) => el("section", {}, el("h3", { style: `background:var(--l${i});color:light-dark(${INK[i]},#06251d)` }, l.name), ...(i ? [] : [card({ ...HUB, i: 0 })]), ...all.filter((s) => s.i === i).map(card))));

  const seg = $$("#map .seg button");
  seg.forEach((b) => b.addEventListener("click", () => {
    seg.forEach((o) => o.setAttribute("aria-pressed", o === b));
    const r = b.dataset.role, on = order.filter((s) => s.roles.includes(r));
    order.forEach((s) => { const off = !s.roles.includes(r); nodes.get(s.id).classList.toggle("off", off); $(`#lines [data-id=${s.id}]`).classList.toggle("off", off); });
    $("#rolecount").textContent = r ? `${on.length} of ${order.length} stations` : "";
  }));
  pick(all.find((s) => s.id === "fleet"));
}

/* ---------- Detect: try the brute-force rule ---------- */
{
  const outs = [["In-app", 1], ["E-mail", 1], ["Webhook", 1], ["Slack", 0], ["Microsoft Teams", 0], ["PagerDuty", 0], ["SMS", 0]];
  const ring = $("#ring"), C = 220, pol = (r, a) => [C + r * Math.cos(a), C + r * Math.sin(a)], T = Math.PI * 2;
  const arc = (r, a, b) => `M${pol(r, a)}A${r},${r} 0 0 1 ${pol(r, b)}`;
  const seg = [0, 1, 2, 3, 4].map((k) => { const a = -T / 4 + k * T / 5 + .062, b = a + T / 5 - .124; return { a, b, d: arc(166, a, b) }; });
  const heat = el("circle", { cx: C, cy: C, r: 150, fill: "url(#r-heat)" }), hole = el("path", { d: "M220,140a38,38 0 0 1 17,72l15,66h-64l15,-66a38,38 0 0 1 17,-72Z" }), count = el("text", { x: C, y: 318, "text-anchor": "middle" }), fx = el("g");
  ring.append(el("defs", {},
    el("radialGradient", { id: "r-heat" }, stops([[0, "#ff8a5c", .95], [.45, "#ff5a40", .4], [1, "#ff5a40", 0]])),
    el("radialGradient", { id: "r-disc", cx: "38%", cy: "28%", r: "85%" }, stops([[0, "#6b2114"], [.5, "#3a1009"], [1, "#1c0603"]])),
    el("linearGradient", { id: "r-rim", x1: 0, y1: 0, x2: 1, y2: 1 }, stops([[0, "#ffd2c6"], [.3, "#a63a26"], [.6, "#4a150c"], [1, "#e0684f"]])),
    el("filter", { id: "r-glow", filterUnits: "userSpaceOnUse", x: -40, y: -40, width: 520, height: 520 }, el("feGaussianBlur", { stdDeviation: 9 }))),
  fx, el("circle", { cx: C, cy: C, r: 206, fill: "url(#r-disc)", stroke: "url(#r-rim)", "stroke-width": 7 }), heat);
  seg.forEach((q) => { q.soft = el("path", { class: "sg soft", d: q.d, filter: "url(#r-glow)" }); q.node = el("path", { class: "sg", d: q.d }); ring.append(el("path", { class: "sg off", d: q.d }), q.soft, q.node); });
  ring.append(hole, count);
  let n = 0;
  const strike = () => {
    if (calm.matches) return;
    const k = Math.min(n, 5) - 1, q = seg[k], m = (q.a + q.b) / 2, [x, y] = pol(166, m), narrow = innerWidth <= 860, [x0, y0] = narrow ? [C, -190] : [-330, C + 40];
    const ang = Math.atan2(y - y0, x - x0) * 180 / Math.PI, far = Math.hypot(x - x0, y - y0);
    const shot = el("g", { transform: `translate(${x0},${y0}) rotate(${ang})` }, el("path", { d: "M0,0L-120,-5V5Z", fill: "#fff", "fill-opacity": .8 }), el("circle", { r: 8, fill: "#fff" }));
    const run = el("g", {}, shot); ring.append(run);
    let t0; const fly = (t) => { t0 ??= t; const f = Math.min(1, (t - t0) / 260), e = f * f; shot.setAttribute("transform", `translate(${x0 + (x - x0) * e},${y0 + (y - y0) * e}) rotate(${ang})`); if (f < 1 && far) requestAnimationFrame(fly); else { run.remove(); land(); } }; requestAnimationFrame(fly);
    const land = () => {
      [q.node, q.soft].forEach((z) => z.animate([{ opacity: 0, strokeWidth: 60 }, { opacity: 1, strokeWidth: 60, offset: .3 }, { opacity: 1, strokeWidth: 34 }], { duration: 420, easing: "ease-out" }));
      ring.animate([{ transform: "none" }, { transform: `translate(${Math.cos(m) * -7}px,${Math.sin(m) * -7}px)` }, { transform: `translate(${Math.cos(m) * 4}px,${Math.sin(m) * 4}px)` }, { transform: "none" }], { duration: 260 });
      if (n < 5) return;
      for (let j = 0; j < 3; j++) { const c = el("circle", { cx: C, cy: C, r: 206, fill: "none", stroke: "#fff", "stroke-width": 7 }); c.style.transformOrigin = "220px 220px"; fx.append(c); c.animate([{ transform: "scale(1)", opacity: .95 }, { transform: `scale(${1.55 + j * .22})`, opacity: 0 }], { duration: 1100 + j * 160, delay: j * 130, easing: "cubic-bezier(.1,.7,.3,1)", fill: "both" }).finished.then(() => c.remove(), () => {}); }
      for (let j = 0; j < 30; j++) { const a = j / 30 * T, l = el("line", { x1: pol(212, a)[0], y1: pol(212, a)[1], x2: pol(236 + j * 7 % 26, a)[0], y2: pol(236 + j * 7 % 26, a)[1], stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round" }), f = 46 + j * 37 % 90; fx.append(l); l.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${Math.cos(a) * f}px,${Math.sin(a) * f}px)`, opacity: 0 }], { duration: 760 + j * 13 % 300, easing: "cubic-bezier(.1,.7,.3,1)", fill: "forwards" }).finished.then(() => l.remove(), () => {}); }
      $("#ticket").animate([{ transform: "translateY(26px) scale(.94)" }, { transform: "translateY(-5px) scale(1.02)", offset: .6 }, { transform: "none" }], { duration: 520, easing: "ease-out" });
      $$("#outs .sent").forEach((o, j) => o.animate([{ transform: "scale(.6)", opacity: 0 }, { transform: "scale(1.12)", opacity: 1, offset: .7 }, { transform: "none" }], { duration: 380, delay: 260 + j * 170, fill: "backwards" }));
    };
  };
  const show = () => {
    const up = n >= 5, t = $("#ticket");
    seg.forEach((q, k) => { q.node.style.display = q.soft.style.display = k < n ? "" : "none"; });
    heat.style.opacity = Math.min(1, n / 5) ** 1.4; hole.style.fill = up ? "#fff" : `color-mix(in srgb,#ff6f59 ${n * 20}%,#120402)`; count.textContent = `${Math.min(n, 5)} of 5`;
    t.classList.toggle("raised", up);
    t.replaceChildren(...(up ? [el("b", {}, "Brute force attack detected"), el("span", {}, `${n} failed sign-ins from 172.20.0.1 within 5 minutes`), el("span", {}, "High severity. ATT&CK T1110, Credential Access" + (n > 5 ? ". Still one alert, not " + (n - 4) + "." : ""))]
      : [el("b", {}, n ? `${n} of 5 in the window` : "Quiet so far"), el("span", {}, n ? "A person mistyping looks like this. No alert yet." : "The window is empty. Send a wrong password.")]));
    $("#outs").replaceChildren(...[1, 0].map((g) => el("div", {}, el("p", {}, g ? "Delivered in the live run" : "Built, still to be proven against their providers"), el("ul", {}, outs.filter((o) => o[1] === g).map(([o]) => el("li", { class: up && g ? "sent" : "" }, o))))));
    ring.setAttribute("aria-label", `${Math.min(n, 5)} of 5 failed sign-ins in the five-minute window`);
  };
  $("#wrong").addEventListener("click", () => { n = Math.min(n + 1, 99); show(); if (n <= 5) strike(); });
  $("#attack-reset").addEventListener("click", () => { n = 0; show(); });
  n = 3; show();
}

/* ---------- Rules to techniques to tactics ---------- */
{
  const R = [["Brute force", "High", 0, 0], ["API abuse", "Critical", 1, 0], ["Impossible travel", "Critical", 2, 1], ["Unusual access", "Medium", 2, 2], ["Privilege escalation", "High", 3, 3], ["Admin anomaly", "High", 3, 4], ["SCIM drift", "High", 3, 4], ["Data exfiltration", "Critical", 4, 5]];
  const WHY = ["5 failed sign-ins from one address in 5 minutes", "Token endpoint abuse and client credential spikes", "Two sign-ins over 500 km apart within an hour", "Hours or places this person never signs in from", "A sensitive role such as realm-admin is granted", "A first admin action, a new address or odd hours", "Failed provisioning, or use after removal", "Bulk reads or exports far above the person's norm"];
  const T = [["T1110", "Brute Force"], ["T1550", "Alternate Authentication"], ["T1078", "Valid Accounts"], ["T1098", "Account Manipulation"], ["T1530", "Data from Cloud Storage"]];
  const C = ["Credential Access", "Initial Access", "Defense Evasion", "Privilege Escalation", "Persistence", "Exfiltration"];
  const COL = { Critical: "var(--l2)", High: "var(--l4)", Medium: "var(--l1)" };
  const svg = $("#flow"), H = 40, G = 12, top = 40;
  const y0 = R.map((_, i) => top + i * (H + G)), slot = (key, at) => { const seen = {}; return R.map((r) => { const j = seen[r[key]] = (seen[r[key]] ?? -1) + 1; const n = R.filter((o) => o[key] === r[key]).length, first = R.findIndex((o) => o[key] === r[key]); const c = (y0[first] + y0[first + n - 1]) / 2 + H / 2; return c - n * H / 2 + j * H; }); };
  const y1 = slot(2), y2 = slot(3), X = [330, 560, 574, 830, 844];
  const band = (xa, ya, xb, yb) => { const m = (xa + xb) / 2; return `M${xa},${ya}C${m},${ya} ${m},${yb} ${xb},${yb}V${yb + H - 2}C${m},${yb + H - 2} ${m},${ya + H - 2} ${xa},${ya + H - 2}Z`; };
  svg.append(el("defs", {}, Object.entries(COL).flatMap(([k, c]) => [[X[0], X[1], "a"], [X[2], X[3], "b"]].map(([x1, x2, n]) => el("linearGradient", { id: `f-${k}-${n}`, gradientUnits: "userSpaceOnUse", x1, x2, y1: 0, y2: 0 }, stops([[0, c, .5], [.3, c, .3], [1, c, .95]]))))));
  const sparks = el("g", { "aria-hidden": "true" }), runs = [];
  ["Rule", "Technique", "Tactic"].forEach((t, i) => svg.append(el("text", { class: "h", x: [0, 566, 862][i], y: 20 }, t)));
  R.forEach((r, i) => {
    const on = (e) => { svg.classList.add("hov"); $$(".on", svg).forEach((n) => n.classList.remove("on")); $$(`[data-r~="${i}"]`, svg).forEach((n) => n.classList.add("on")); showTip(e, `${r[0]}: ${r[1].toLowerCase()}`, WHY[i]); };
    const off = () => { svg.classList.remove("hov"); hideTip(); };
    svg.append(el("path", { class: "rb", "data-r": i, d: band(X[0], y0[i], X[1], y1[i]), fill: `url(#f-${r[1]}-a)` }), el("path", { class: "rb", "data-r": i, d: band(X[2], y1[i], X[3], y2[i]), fill: `url(#f-${r[1]}-b)` }),
      el("rect", { class: "rb", "data-r": i, x: X[0] - 12, y: y0[i], width: 10, height: H - 2, rx: 2, style: `fill:${COL[r[1]]}` }),
      el("g", { class: "lb", "data-r": i }, el("text", { x: 0, y: y0[i] + 17, style: "font-weight:600" }, r[0]), el("text", { class: "s", x: 0, y: y0[i] + 35 }, WHY[i]), el("text", { class: "s", x: X[0] + 8, y: y0[i] + 24, style: "fill:var(--ink);font-weight:500" }, r[1])),
      el("rect", { class: "hit", x: 0, y: y0[i] - 4, width: 520, height: H + 8, tabindex: 0, "aria-label": `${r[0]}, ${r[1]}: ${WHY[i]}. ${T[r[2]].join(" ")}, ${C[r[3]]}`, onpointermove: on, onpointerleave: off, onfocus: on, onblur: off }));
  });
  if (!calm.matches && CSS.supports("offset-path", "path('M0,0L1,1')")) R.forEach((r, i) => [0, 1, 2, 3, 4].forEach((j) => {
    const o = 5 + (i * 7 + j * 11) % 28, mid = (a, b) => (a + b) / 2, g = el("g", { class: "rb", "data-r": i }, el("rect", { x: -13, y: -1.6, width: 26, height: 3.2, rx: 1.6 }));
    g.firstChild.style.offsetPath = `path("M${X[0]},${y0[i] + o}C${mid(X[0], X[1])},${y0[i] + o} ${mid(X[0], X[1])},${y1[i] + o} ${X[1]},${y1[i] + o}L${X[2]},${y1[i] + o}C${mid(X[2], X[3])},${y1[i] + o} ${mid(X[2], X[3])},${y2[i] + o} ${X[3] - 8},${y2[i] + o}")`;
    sparks.append(g); const a = g.firstChild.animate([{ offsetDistance: "0%", opacity: 0 }, { opacity: 0, offset: .13 }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .46 }, { opacity: 0, offset: .52 }, { opacity: 0, offset: .8 }, { opacity: 1, offset: .86 }, { opacity: 1, offset: .95 }, { offsetDistance: "100%", opacity: 0 }], { duration: 3600 + (i * 5 + j * 3) % 7 * 260, delay: -((i * 613 + j * 911) % 3600), iterations: Infinity }); a.pause(); runs.push(a);
  }));
  svg.append(sparks, ...$$(".lb,.hit", svg)); whileSeen(svg, runs);
  const cap = (list, key, ys, x, label) => list.forEach((t, k) => { const idx = R.map((r, i) => i).filter((i) => R[i][key] === k), a = ys[idx[0]], h = idx.length * H - 2; svg.append(el("rect", { class: "rb", "data-r": idx.join(" "), x, y: a, width: 14, height: h, rx: 2, style: "fill:var(--ink)" }), label(t, a + h / 2, idx.join(" "))); });
  cap(T, 2, y1, 560, (t, y, r) => el("g", { class: "lb", "data-r": r }, el("text", { x: 584, y: y - 2, style: "font-weight:600" }, t[0]), el("text", { class: "s", x: 584, y: y + 16, style: "fill:var(--ink)" }, t[1])));
  cap(C, 3, y2, 830, (t, y, r) => el("g", { class: "lb", "data-r": r }, el("text", { x: 862, y: y + 5, style: "font-weight:600" }, t)));
}

/* ---------- Investigate: lanes ---------- */
{
  const svg = $("#lanes"), seg = $("#people"), LANE = 62;
  let who = 1;
  const hue = "light-dark(#00463c,#8fd3b6)";
  function draw() {
    const W = Math.max(svg.clientWidth, 760), H = KC.length * LANE + 44, L = 132, sx = (i) => L + 14 + i * (W - L - 24) / (EVENTS.length - 1), sy = (k) => 24 + k * LANE + LANE / 2 - 8;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.style.height = H + "px"; svg.replaceChildren();
    KC.forEach((n, k) => svg.append(el("line", { x1: L, x2: W, y1: sy(k), y2: sy(k), style: "stroke:light-dark(#c3d9a0,#2b5647);stroke-width:8;stroke-linecap:round" }), el("text", { x: 0, y: sy(k) + 5 }, n)));
    let m = -1;
    EVENTS.forEach((e, i) => { const q = e[0] / 60 | 0; if (q !== m) { if (m < 0 || i - (draw.lastI ?? -9) > 7) { svg.append(el("line", { x1: sx(i), x2: sx(i), y1: 14, y2: H - 30, style: "stroke:light-dark(#c3d9a0,#2b5647)" }), el("text", { class: "t", x: sx(i), y: H - 10, "text-anchor": "middle" }, `15:${String(4 + q).padStart(2, "0")}`)); draw.lastI = i; } m = q; } });
    draw.lastI = undefined;
    const mine = EVENTS.map((e, i) => [e, i]).filter(([e]) => who < 0 || e[3] === who);
    if (who >= 0) { let d = ""; mine.forEach(([e, i], j) => { const x = sx(i), y = sy(e[1]); if (!j) d += `M${x},${y}`; else { const [p, pi] = mine[j - 1], px = sx(pi), mx = (px + x) / 2; d += `C${mx},${sy(p[1])} ${mx},${y} ${x},${y}`; } }); const soft = el("path", { d, class: "trail soft" }), core = el("path", { d, class: "trail" }); svg.append(soft, core);
      if (!calm.matches && draw.go) { const len = core.getTotalLength(), t = { duration: 1700, easing: "cubic-bezier(.35,0,.15,1)" }; [soft, core].forEach((p) => p.animate([{ strokeDasharray: `0 ${len}` }, { strokeDasharray: `${len} ${len}` }], t));
        const spot = el("circle", { r: 7, class: "spot" }); spot.style.offsetPath = `path("${d}")`; svg.append(spot); spot.animate([{ offsetDistance: "0%" }, { offsetDistance: "100%" }], { ...t, fill: "forwards" }).finished.then(() => spot.remove(), () => {}); draw.stagger = 1700; } }
    EVENTS.forEach((e, i) => {
      const on = who < 0 || e[3] === who, x = sx(i), y = sy(e[1]), bad = e[2] === 2, lock = e[2] === 4;
      const g = el("g", { style: on ? "" : "opacity:.16", onpointermove: (ev) => showTip(ev, `${TYPES[e[2]]}`, `${PEOPLE[e[3]]} on ${KC[e[1]]}, 15:${String(4 + (e[0] / 60 | 0)).padStart(2, "0")}:${String(Math.floor(e[0] % 60)).padStart(2, "0")}`), onpointerleave: hideTip });
      g.append(lock ? el("circle", { cx: x, cy: y, r: 9, style: "fill:var(--limebg);stroke:var(--coral);stroke-width:4" }) : bad ? el("circle", { cx: x, cy: y, r: 6, style: "fill:var(--coral);stroke:var(--limebg);stroke-width:1.5" }) : el("rect", { x: x - 2.5, y: y - 13, width: 5, height: 26, rx: 2.5, style: `fill:${hue}` }), el("rect", { x: x - 8, y: y - 20, width: 16, height: 40, fill: "transparent" }));
      svg.append(g);
      if (on && draw.stagger) g.animate([{ opacity: 0, transform: "translateY(5px)" }, { opacity: 1, transform: "none" }], { duration: 240, delay: draw.stagger * .86 * i / EVENTS.length, fill: "backwards" });
    });
    draw.stagger = 0; draw.go = false;
    const kcs = new Set(mine.map(([e]) => e[1])).size, bad = mine.filter(([e]) => e[2] === 2).length, lock = mine.filter(([e]) => e[2] === 4).length;
    $("#trail").textContent = `${who < 0 ? "Everyone" : PEOPLE[who]}: ${mine.length} events on ${kcs} Keycloak${kcs > 1 ? "s" : ""}, ${bad} failed sign-in${bad === 1 ? "" : "s"}${lock ? `, locked out ${lock} times` : ""}.` + (who === 1 ? " Three servers saw one attack each. Read together, it is one account under attack." : "");
  }
  [["Everyone", -1], ["analyst-user", 1], ["testuser", 2], ["auditor-user", 3], ["admin-user", 0]].forEach(([n, k]) => seg.append(el("button", { type: "button", "aria-pressed": k === who, onclick: (e) => { who = k; $$("button", seg).forEach((b) => b.setAttribute("aria-pressed", b === e.currentTarget)); draw.go = true; draw(); } }, n)));
  const laneSize = new ResizeObserver(() => { if (Math.abs((draw.w ?? 0) - svg.clientWidth) > 1) { draw.w = svg.clientWidth; draw(); } });
  laneSize.observe(svg); whenSeen(svg, () => { draw.go = true; draw(); });
}

/* ---------- Posture: two keys ---------- */
{
  const D = [["Access token lifespan", "Realm", "300 seconds", "3600 seconds"], ["Self-registration", "Realm", "false", "true"], ["Default role", "Realm", "its own id", "a different id"], ["Redirect URIs", "Client dashboard-spa", "http://localhost:3100/*", "*"], ["Direct access grants", "Client dashboard-spa", "false", "true"], ["Web origins", "Client dashboard-spa", "http://localhost:3100", "http://evidence.example.test, http://localhost:3100"], ["Protocol mappers", "Client dashboard-spa", "its own ids", "different ids"], ["Description", "Client dashboard-spa", "changed on delta", "changed again on gamma"]];
  $("#drift tbody").append(...D.map((r) => el("tr", {}, ...r.map((c, i) => el("td", { "data-l": ["Setting", "On", "delta", "gamma"][i] }, c)))));
  const svg = $("#keys");
  // Teeth: depth on each key. A pair that differs is one of the eight settings above.
  const teeth = [[22, 22], [34, 14, 0], [18, 18], [12, 34, 1], [28, 28], [30, 12, 2], [14, 14], [20, 38, 3], [34, 34], [36, 16, 4], [16, 16], [14, 32, 5], [26, 26], [32, 14, 6], [20, 20], [16, 34, 7], [24, 24]];
  function draw() {
    if (!svg.clientWidth) return; // hidden: drawn when the page is shown
    const W = svg.clientWidth, narrow = W < 700, H = narrow ? 250 : 330, k = H / 330;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.style.height = H + "px"; svg.replaceChildren();
    const bow = 74 * k, x0 = bow * 2 + 6, x1 = W - 14, w = (x1 - x0 - 24) / teeth.length;
    const metal = (id, y1, y2, c) => el("linearGradient", { id, gradientUnits: "userSpaceOnUse", x1: 0, x2: 0, y1, y2 }, stops(c));
    const DARK = [[0, "#0a5a4b"], [.12, "#7fdcc0"], [.24, "#0f7461"], [.55, "#00392f"], [.8, "#0c6552"], [1, "#00241e"]], PALE = [[0, "#9db5a5"], [.12, "#ffffff"], [.26, "#c4d4c6"], [.55, "#7f9a8a"], [.8, "#d3e0d2"], [1, "#6a8576"]];
    const ya = 82 * k, yb = 248 * k, hot = [], defs = el("defs", {}, el("filter", { id: "k-drop", x: "-5%", y: "-20%", width: "110%", height: "160%" }, el("feDropShadow", { dx: 0, dy: 9 * k, stdDeviation: 7 * k, "flood-color": "#001a15", "flood-opacity": .32 })), el("filter", { id: "k-glow", x: "-80%", y: "-40%", width: "260%", height: "180%" }, el("feGaussianBlur", { stdDeviation: 8 * k })), metal("k-hot", 0, 1, [[0, "#ffb09f"], [.35, "#ff6f59"], [1, "#d63b24"]]));
    defs.lastChild.setAttribute("gradientUnits", "objectBoundingBox"); svg.append(defs);
    const key = (cy, up, j, c, id) => {
      const s = up ? -1 : 1, edge = cy + s * 17 * k; // teeth point at the other key
      defs.append(metal(id + "s", cy - 17 * k, cy + 17 * k, c), metal(id + "t", up ? edge - 38 * k : cy - 17 * k, up ? cy + 17 * k : edge + 38 * k, c), metal(id + "b", cy - bow, cy + bow, c));
      let d = `M${x0 - 12},${cy - s * 17 * k}H${x1}L${x1 + 8},${cy}L${x1},${edge}`;
      for (let i = teeth.length - 1; i >= 0; i--) { const a = x0 + 12 + i * w, h = teeth[i][j] * k * .95; d += `H${a + w - 2}V${edge + s * h}H${a + 3}V${edge}`; }
      d += `H${x0 - 12}Z`;
      const from = narrow ? x0 + 150 : x0 + 206, body = el("g", { filter: "url(#k-drop)" }, el("path", { d, fill: `url(#${id}t)` }), el("path", { d: `M${x0 - 12},${cy - 17 * k}H${x1}L${x1 + 8},${cy}L${x1},${cy + 17 * k}H${x0 - 12}Z`, fill: `url(#${id}s)` }),
        el("path", { d: `M${bow - bow + 4},${cy}a${bow - 4},${bow - 4} 0 1 0 ${2 * bow - 8},0a${bow - 4},${bow - 4} 0 1 0 ${8 - 2 * bow},0ZM${bow * .4},${cy}a${16 * k},${16 * k} 0 1 1 ${32 * k},0a${16 * k},${16 * k} 0 1 1 ${-32 * k},0Z`, "fill-rule": "evenodd", fill: `url(#${id}b)` }));
      svg.append(body, el("circle", { cx: bow, cy, r: bow - 13 * k, style: "fill:none;stroke:#fff;stroke-opacity:.28;stroke-width:1.5" }), el("circle", { cx: bow, cy, r: bow - 15 * k, style: "fill:none;stroke:#001a15;stroke-opacity:.35;stroke-width:1.5" }),
        el("path", { d: `M${from},${cy}H${x1 - 6}`, style: `stroke:#001a15;stroke-opacity:.45;stroke-width:${5 * k};stroke-linecap:round` }), el("path", { d: `M${from},${cy + 3.4 * k}H${x1 - 6}`, style: "stroke:#fff;stroke-opacity:.35;stroke-width:1.2" }));
    };
    key(ya, false, 0, DARK, "kd"); key(yb, true, 1, PALE, "kg");
    const glow = el("g", { filter: "url(#k-glow)", opacity: .75 }); svg.append(glow);
    teeth.forEach((t, i) => {
      if (t[2] === undefined) return;
      const a = x0 + 12 + i * w + 3, ww = w - 5, r = D[t[2]], tipOn = (e) => showTip(e, r[0], `delta: ${r[2]}. gamma: ${r[3]}.`);
      const at = [{ x: a, y: ya + 17 * k, width: ww, height: t[0] * k * .95 }, { x: a, y: yb - 17 * k - t[1] * k * .95, width: ww, height: t[1] * k * .95 }];
      at.forEach((q) => { glow.append(el("rect", { ...q, fill: "#ff6f59" })); const n = el("rect", { ...q, rx: 1.5, fill: "url(#k-hot)" }); svg.append(n); hot.push(n); });
      svg.append(el("rect", { x: a - 3, y: ya, width: ww + 6, height: yb - ya, fill: "transparent", onpointermove: tipOn, onpointerleave: hideTip }));
    });
    const lab = (t, y, c) => svg.append(el("text", { class: "m", x: x0 + 14, y, style: `fill:${c}` }, t));
    lab("keycloak-delta", ya + 6, "#fff"); lab("keycloak-gamma", yb + 6, "#10231d");
    if (draw.go) { draw.go = false; hot.forEach((n, i) => n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 200 + (i >> 1) * 110, fill: "backwards" })); glow.animate([{ opacity: 0 }, { opacity: 0, offset: .6 }, { opacity: .75 }], 1500); }
  }
  const keySize = new ResizeObserver(() => { if (draw.w !== svg.clientWidth) { draw.w = svg.clientWidth; draw(); } });
  keySize.observe(svg); whenSeen(svg, () => { draw.go = true; draw(); });

  const v = (...k) => el("svg", { viewBox: "0 0 260 120", preserveAspectRatio: "xMinYMid", "aria-hidden": "true" }, ...k);
  const quad = [
    ["Configuration timeline", "Any client or realm, at two moments, with every field that changed in between.", v(el("line", { x1: 10, x2: 250, y1: 60, y2: 60, style: "stroke:var(--l3);stroke-width:8;stroke-linecap:round" }), [40, 210].map((x, i) => [el("circle", { cx: x, cy: 60, r: 11, style: "fill:var(--bg);stroke:var(--ink);stroke-width:4" }), el("text", { x, y: 96, "text-anchor": "middle" }, ["15:07", "16:09"][i])]), el("text", { x: 125, y: 40, "text-anchor": "middle" }, "2 fields changed"))],
    ["Change impact", "One update on keycloak-gamma, failure rate before and after. The verdict was honest: not enough traffic to tell.", v([10, 160].map((x) => el("line", { x1: x, x2: x, y1: 4, y2: 100, style: "stroke:var(--rule);stroke-width:2" })), el("path", { d: "M10,81L160,12", style: "stroke:var(--coral);stroke-width:4;fill:none" }), el("circle", { cx: 10, cy: 81, r: 8, style: "fill:var(--coral)" }), el("circle", { cx: 160, cy: 12, r: 8, style: "fill:var(--coral)" }), el("text", { x: 26, y: 97 }, "20%, 1 of 5"), el("text", { x: 176, y: 17 }, "100%, 7 of 7"))],
    ["Identity posture", "Six rules over 24 observed resources turned up five findings to review: two high, three medium.", v(Array.from({ length: 24 }, (_, i) => el("circle", { cx: 16 + (i % 8) * 31, cy: 20 + (i / 8 | 0) * 34, r: 9, style: "fill:none;stroke:var(--soft);stroke-width:1.5" })), el("text", { x: 6, y: 118 }, "24 resources read, 6 rules each"))],
    ["Upgrade readiness", "What a newer Keycloak will treat differently, found before you upgrade, with the fix beside it.", v(el("rect", { x: 0, y: 10, width: 118, height: 62, rx: 6, style: "fill:var(--l2)" }), el("rect", { x: 128, y: 10, width: 118, height: 62, rx: 6, style: "fill:var(--l4)" }), el("text", { x: 14, y: 50, style: "fill:#fff;font:800 28px var(--disp)" }, "1"), el("text", { x: 142, y: 50, style: "fill:#10231d;font:800 28px var(--disp)" }, "1"), el("text", { x: 0, y: 96 }, "breaking"), el("text", { x: 128, y: 96 }, "changed behavior"))]
  ];
  $("#quad").append(...quad.map(([h, p, s]) => el("div", {}, s, el("h3", {}, h), el("p", {}, p))));
}

/* ---------- Behaviour: an isolation forest, for real ---------- */
{
  let seed = 7;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const pois = (m) => { let k = 0, p = Math.exp(-m), s = p; const u = rnd(); while (u > s && k < 60) { k++; p *= m / k; s += p; } return k; };
  const hours = Array.from({ length: 420 }, (_, i) => { const h = i % 24, work = h > 7 && h < 19 && i % 168 < 120; return [pois(work ? 7 : .8), pois(work ? .8 : .1)]; }).filter(([a, b]) => a + b > 0);
  const X = hours.map(([a, b]) => [Math.log1p(a), Math.log1p(b)]), psi = Math.min(256, X.length), deep = Math.ceil(Math.log2(psi));
  const cn = (n) => { if (n <= 1) return 0; let h = 0; for (let i = 1; i < n; i++) h += 1 / i; return 2 * h - 2 * (n - 1) / n; };
  const grow = (S, d) => {
    if (d >= deep || S.length <= 1) return { c: cn(S.length) };
    const live = [0, 1].map((f) => { let lo = 1e9, hi = -1e9; for (const p of S) { lo = Math.min(lo, p[f]); hi = Math.max(hi, p[f]); } return [f, lo, hi]; }).filter((q) => q[2] > q[1]);
    if (!live.length) return { c: cn(S.length) };
    const [f, lo, hi] = live[rnd() * live.length | 0], at = lo + rnd() * (hi - lo);
    return { f, at, l: grow(S.filter((p) => p[f] < at), d + 1), r: grow(S.filter((p) => p[f] >= at), d + 1) };
  };
  const trees = Array.from({ length: 256 }, () => { const a = X.slice(); for (let i = 0; i < psi; i++) { const j = i + (rnd() * (a.length - i) | 0); [a[i], a[j]] = [a[j], a[i]]; } return grow(a.slice(0, psi), 0); });
  const score = (p) => { let s = 0; for (let t of trees) { let d = 0; while (t.l) { t = p[t.f] < t.at ? t.l : t.r; d++; } s += d + t.c; } return 2 ** (-(s / 256) / cn(psi)); };
  const M = Math.log1p(40), MY = Math.log1p(15), N = 76, K = 52, grid = Array.from({ length: N * K }, (_, i) => score([(i % N + .5) / N * M, ((i / N | 0) + .5) / K * MY]));
  const pts = X.map((p, i) => ({ p, s: score(p), j: [(i * 37 % 11 - 5) / 5, (i * 53 % 13 - 6) / 6] }));
  const ramp = (t, a, b) => { t = clamp(t, 0, 1); return `rgb(${a.map((v, i) => v + (b[i] - v) * t | 0)})`; };
  const ok = $("#ok-n"), bad = $("#bad-n"), thr = $("#thr");
  let box = [0, 0, 1, 1];
  const s = stage($("#forest"), (c, W, H) => {
    const L = 46, B = 46, w = W - L - 4, h = H - B - 4, T = +thr.value; box = [L, 4, w, h];
    const px = (v) => L + v / M * w, py = (v) => 4 + h - v / MY * h;
    let lo = 1, hi = 0; for (const g of grid) { lo = Math.min(lo, g); hi = Math.max(hi, g); }
    grid.forEach((g, i) => { const x = L + (i % N) / N * w, y = 4 + h - ((i / N | 0) + 1) / K * h; c.fillStyle = g >= T ? ramp((g - T) / (hi - T || 1), [112, 44, 36], [214, 88, 70]) : ramp((g - lo) / (T - lo), [4, 62, 53], [70, 158, 128]); c.fillRect(x, y, w / N + .6, h / K + .6); });
    c.font = '400 14px "Red Hat Text",sans-serif'; c.fillStyle = "#c9ded4"; c.textBaseline = "middle";
    for (const n of [0, 1, 3, 10, 35]) { const t = Math.log1p(n); c.textAlign = "center"; c.fillText(n, px(t) + (n ? 0 : 8), 4 + h + 16); }
    for (const n of [0, 1, 2, 4, 8, 14]) { c.textAlign = "right"; c.fillText(n, L - 10, py(Math.log1p(n)) - (n ? 0 : 6)); }
    c.textAlign = "center"; c.fillText("Successful sign-ins in the hour", L + w / 2, H - 9);
    c.save(); c.translate(9, 4 + h / 2); c.rotate(-Math.PI / 2); c.fillText("Failed sign-ins in the hour", 0, 0); c.restore();
    for (const q of pts) { c.fillStyle = q.s >= T ? "#ff6f59" : "#e6f5c8"; c.globalAlpha = q.s >= T ? 1 : .6; c.beginPath(); c.arc(clamp(px(q.p[0]) + q.j[0] * 5, L + 4, W), clamp(py(q.p[1]) + q.j[1] * 5, 0, 4 + h - 4), 3.4, 0, 7); c.fill(); } c.globalAlpha = 1;
    const you = [px(Math.log1p(+ok.value)), py(Math.log1p(+bad.value))]; c.strokeStyle = "#fff"; c.lineWidth = 4; c.beginPath(); c.arc(clamp(you[0], L + 11, W - 13), clamp(you[1], 14, h - 8), 11, 0, 7); c.stroke();
    c.fillStyle = "#fff"; c.font = '600 15px "Red Hat Text",sans-serif'; const right = you[0] > W - 110; c.textAlign = right ? "right" : "left"; c.fillText("Your hour", you[0] + (right ? -20 : 20), clamp(you[1], 14, h - 8));
  });
  const update = () => {
    const v = score([Math.log1p(+ok.value), Math.log1p(+bad.value)]), hot = v >= +thr.value;
    $("#score").textContent = v.toFixed(2); $("#verdict").textContent = hot ? "Unusual. It would become a finding to review." : "Within the normal range. No finding.";
    $(".score").classList.toggle("hot", hot); $("#ok-o").textContent = ok.value; $("#bad-o").textContent = bad.value; $("#thr-o").textContent = (+thr.value).toFixed(3); s.once();
  };
  [ok, bad, thr].forEach((i) => i.addEventListener("input", update));
  $("#forest").addEventListener("click", (e) => { const r = e.currentTarget.getBoundingClientRect(); ok.value = Math.round(Math.expm1(clamp((e.clientX - r.left - box[0]) / box[2], 0, 1) * M)); bad.value = Math.round(Math.expm1(clamp(1 - (e.clientY - r.top - box[1]) / box[3], 0, 1) * MY)); update(); });
  s.run = false; s.init(); update();
  KAD.forest = { N, K, M, MY, grid, pts, score, ok, bad, thr }; $("#land").classList.toggle("gl", webgl);
}

/* ---------- Outage ---------- */
{
  const btn = $("#stop"), F = '"Red Hat Text",sans-serif', host = $("#outage");
  let up = false, auto = true, rest = 0, made = 58, stored = 31, wait = 27, gen = 0, send = 0, cars = [], G = null, C = null, time = 0;
  const shades = () => { const dark = getComputedStyle(host).backgroundColor !== "rgb(230, 245, 200)"; C = { ink: css("--ink", host), soft: dark ? "#b8cfc2" : "#3d5138", belt: dark ? "#2b6353" : "#b9d38c", lip: dark ? "#1b4a3d" : "#9dba6c", box: dark ? ["#4fc4a4", "#1f7e69", "#125546"] : ["#14806a", "#004a3f", "#002f28"], off: dark ? ["#3f4f49", "#2c3a35", "#1f2a26"] : ["#6d7d70", "#4d5c51", "#39453c"], cube: dark ? ["#c9f7e4", "#5fd0b0", "#2f9c82"] : ["#2ab394", "#00795f", "#005a47"], hot: ["#ffb3a4", "#ff6f59", "#cf402b"], shade: dark ? "0,0,0" : "40,70,20" }; };
  const poly = (c, p, f) => { c.fillStyle = f; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.closePath(); c.fill(); };
  // A block seen from above at an angle: x, y is the centre of its foot, a half its width.
  const block = (c, x, y, a, h, [t, l, r]) => { const b = a / 2, z = y - h; poly(c, [[x - a, z], [x, z + b], [x, y + b], [x - a, y]], l); poly(c, [[x + a, z], [x, z + b], [x, y + b], [x + a, y]], r); poly(c, [[x - a, z], [x, z - b], [x + a, z], [x, z + b]], t); };
  const shadow = (c, x, y, a) => { c.save(); c.translate(x, y + a * .16); c.scale(1, .5); const g = c.createRadialGradient(0, 0, a * .4, 0, 0, a * 1.5); g.addColorStop(0, `rgba(${C.shade},.34)`); g.addColorStop(1, `rgba(${C.shade},0)`); c.fillStyle = g; c.beginPath(); c.arc(0, 0, a * 1.5, 0, 7); c.fill(); c.restore(); };
  const machine = (c, x, y, a, h, on) => {
    shadow(c, x, y, a); block(c, x, y, a, h, on ? C.box : C.off); const b = a / 2, rows = 4;
    for (let r = 0; r < rows; r++) for (const side of [-1, 1]) {
      const z = y - h * (.84 - r * .22), at = (u, v) => [x + side * a * (1 - u), z + b * u + v], th = h * .11;
      poly(c, [at(.1, 0), at(.9, 0), at(.9, th), at(.1, th)], "rgba(0,0,0,.28)");
      for (let j = 0; j < 3; j++) { const u = .18 + j * .14, blink = on ? .35 + .65 * (Math.sin(time * (2.2 + j) + r * 1.9 + side) > -.2) : j || r ? 0 : 1; c.globalAlpha = blink; poly(c, [at(u, th * .22), at(u + .09, th * .22), at(u + .09, th * .78), at(u, th * .78)], on ? "#e6f5c8" : "#ff6f59"); c.globalAlpha = 1; }
    }
  };
  const drum = (c, x, y, a, h, part) => { shadow(c, x, y, a); const b = a / 2, n = 3, each = h / n; for (let i = 0; i < n; i++) { const y1 = y - i * each - 2, y0 = y1 - each + 5, g = c.createLinearGradient(x - a, 0, x + a, 0); g.addColorStop(0, C.box[1]); g.addColorStop(.3, C.box[0]); g.addColorStop(.62, C.box[1]); g.addColorStop(1, C.box[2]); c.fillStyle = g; c.beginPath(); c.ellipse(x, y1, a, b, 0, 0, Math.PI); c.lineTo(x - a, y0); c.ellipse(x, y0, a, b, 0, Math.PI, 0, true); c.closePath(); c.fill(); c.fillStyle = C.box[0]; c.beginPath(); c.ellipse(x, y0, a, b, 0, 0, 7); c.fill(); }
    c.globalAlpha = part; c.fillStyle = "#e6f5c8"; c.beginPath(); c.ellipse(x, y - h + 3, a * .72, b * .72, 0, 0, 7); c.fill(); c.globalAlpha = 1; };
  let taken = 0;
  const s = stage($("#pipe"), (c, W, H, dt) => {
    if (!dt || !C) shades();
    time += dt; gen += dt; send += dt; taken = Math.max(0, taken - dt * 3); rest = up && wait < 2 ? rest + dt : 0;
    if (auto && dt && (up ? rest > 6 : wait >= 60)) turn();
    if (gen > .32) { gen = 0; made++; cars.push({ leg: 0, f: 0 }); }
    if (up && wait && send > (wait > 6 ? .07 : .2)) { send = 0; wait--; cars.push({ leg: 1, f: 0 }); }
    cars.forEach((k) => { k.f += dt * [.9, 1.1, 1.3][k.leg]; });
    cars = cars.filter((k) => { if (k.f < 1) return true; if (k.leg === 0) { wait++; return false; } if (k.leg === 1) { k.leg = 2; k.f = 0; return true; } stored++; taken = 1; return false; });
    const { x, y, a, tray, h, small } = G, bw = small ? 9 : 17, cube = small ? 5 : 9;
    const cut = [[x[0], x[1]], [x[1], x[2]], [x[2], x[3]]];
    cut.forEach(([p, q], i) => { const dead = i && !up; c.fillStyle = dead ? "#d9543e" : C.lip; c.fillRect(p, y + bw / 2, q - p, small ? 3 : 6); c.fillStyle = dead ? "#ff9685" : C.belt; c.fillRect(p, y - bw / 2, q - p, bw);
      c.strokeStyle = dead ? "rgba(120,20,5,.35)" : `rgba(${C.shade},.25)`; c.lineWidth = 2; const off = dead ? 0 : (time * 60) % 16; c.beginPath(); for (let v = p + off; v < q; v += 16) { c.moveTo(v, y - bw / 2); c.lineTo(v, y + bw / 2); } c.stroke(); });
    const ride = (leg) => cars.filter((k) => k.leg === leg).forEach((k) => { const [p, q] = cut[leg]; block(c, p + (q - p) * k.f, y + 1, cube, cube, C.cube); });
    ride(0); ride(1); ride(2);
    machine(c, x[0], y, a, h, true);
    // The listener's own disk: one cube for every event that waits.
    shadow(c, x[1], y, tray); block(c, x[1], y + (small ? 4 : 8), tray, small ? 7 : 12, C.box);
    const n = 4, step = tray / n * .92, base = y - (small ? 3 : 4), q = Math.min(wait, n * n * 6), col = up ? C.cube : C.hot;
    for (let i = 0; i < q; i++) { const lv = i / (n * n) | 0, j = i % (n * n), r = j / n | 0, k = j % n; block(c, x[1] + (k - r) * step, base + (k + r - n + 1) * step / 2 - lv * step * .98, step * .9, step * .9, col); }
    machine(c, x[2], y, a, h, up); drum(c, x[3], y, a, h * .92, taken * .8);
    const names = small ? [["Keycloak"], ["Queue", "on disk"], [up ? "Backend" : "Stopped"], ["Database"]] : [["Keycloak"], ["Listener queue,", "on its own disk"], [up ? "Backend" : "Backend stopped"], ["PostgreSQL 16"]];
    names.forEach((t, i) => { c.fillStyle = i === 2 && !up ? css("--stop", host) : C.ink; c.font = `600 ${small ? 14 : 17}px ${F}`; c.textAlign = "center"; t.forEach((z, j) => c.fillText(z, clamp(x[i], c.measureText(z).width / 2, W - c.measureText(z).width / 2), y + tray / 2 + (small ? 24 : 36) + j * 20)); });
    $("#p-in").textContent = made; $("#p-q").textContent = wait; $("#p-db").textContent = stored;
  });
  s.layout = (W, H) => { const small = W < 640, tray = small ? 38 : clamp(W * .082, 60, 98), a = small ? 28 : clamp(W * .055, 44, 66); G = { small, tray, a, h: small ? 62 : clamp(W * .1, 84, 128), y: H - tray / 2 - (small ? 52 : 64), x: small ? [a + 4, W * .355, W * .68, W - a - 4] : [a * 1.5, W * .36, W * .68, W - a * 1.5] }; };
  const turn = () => { up = !up; btn.textContent = up ? "Stop the backend" : "Start the backend"; };
  const flip = () => { auto = false; turn(); if (calm.matches) { if (up) { stored = made; wait = 0; } else { made += 20; wait = 20; } cars = []; s.once(); } };
  btn.addEventListener("click", flip);
  s.run = !calm.matches;
  s.init();
}

/* ---------- Onboarding checks ---------- */
$("#checks").append(...["Public address answers", "Admin address answers", "Issuer matches", "Token endpoint published", "Signing keys published", "Credential signs in", "Realms can be listed", "Realm settings can be read", "Events can be read", "Read-only roles, nothing more"].map((t) => el("li", {}, t)));

/* ---------- Reports ---------- */
{
  const F = [["soc2", "SOC 2", 386, [["User access reviews", 164], ["Authentication events", 205], ["Admin actions", 0], ["Configuration changes", 17]]], ["hipaa", "HIPAA", 229, [["Access logs", 164], ["Security incidents", 41], ["PHI access tracking", 0, "n"], ["User provisioning", 24]]], ["gdpr", "GDPR", 29, [["Data subject access", 0, "p"], ["Consent tracking", 0, "p"], ["Data processing", 29], ["Personal data access", 0]]], ["iso27001", "ISO 27001", 251, [["Access control", 164], ["User management", 29], ["Cryptographic controls", 0], ["Operations security", 17], ["Incident management", 41]]], ["pcidss", "PCI DSS", 1387, [["Access control", 166], ["Audit trails", 682], ["Network security", 496], ["Authentication", 2], ["Security testing", 41]]]];
  const word = { undefined: "complete", p: "partial", n: "not applicable" };
  const sheets = F.map(([id, name]) => el("img", { src: `/keycloak-audit-dashboard/shots/p-${id}.webp`, width: 910, height: 1287, loading: "lazy", alt: `First page of the ${name} evidence report` })); $("#fan").append(...sheets);
  const front = (i) => sheets.forEach((n, k) => { const d = (k - i + F.length) % F.length; n.style.setProperty("--d", d); n.style.zIndex = 9 - d; d ? n.setAttribute("aria-hidden", "true") : n.removeAttribute("aria-hidden"); });
  front(0);
  $("#frames").append(...F.map(([id, name, n, cats], i) => el("button", { class: "fw", type: "button", "aria-pressed": i === 0, onclick: (e) => { $$(".fw").forEach((b) => b.setAttribute("aria-pressed", b === e.currentTarget)); front(i); } },
    el("span", { class: "t" }, el("b", {}, name), el("span", {}, `${n.toLocaleString("en-US")} evidence items`)),
    el("span", { class: "cells" }, ...cats.map(([c, k, st]) => el("i", { class: st ?? "", onpointermove: (e) => showTip(e, `${k} items, ${word[st]}`, c), onpointerleave: hideTip }, c))))));
}

/* ---------- Roles ---------- */
{
  const M = [["Search events, follow a trail, read alerts and posture", "AUN"], ["Acknowledge and resolve alerts", "AUN"], ["Save searches", "AUN"], ["Export events", "AU"], ["Create compliance and custom reports", "AU"], ["Schedule reports by e-mail", "AU"], ["Change threat rules", "A"], ["Suppress alerts, set up channels", "A"], ["Set retention, hold an event", "A"], ["Onboard a Keycloak", "A"]];
  $("#matrix").append(el("thead", {}, el("tr", {}, el("th", {}, "What they can do"), ...["Admin", "Auditor", "Analyst"].map((r) => el("th", {}, r)))),
    el("tbody", {}, ...M.map(([t, r]) => el("tr", {}, el("td", {}, t), ...[["A", "--l0"], ["U", "--l1"], ["N", "--l3"]].map(([k, c]) => el("td", {}, el("i", { class: r.includes(k) ? "y" : "", role: "img", style: `--c:var(${c})`, "aria-label": r.includes(k) ? "Yes" : "No" })))))));
}

/* ---------- Screens ---------- */
{
  const S = [["overview", "Security overview", "Five Keycloaks in one count, or any one of them."], ["fleet", "Fleet overview", "Every server, and whether its listener is reporting."], ["toast", "An alert, as it happens", "The toast that appeared one second after the attack."], ["rules", "Threat rules", "Built-in rules with their ATT&CK coverage."], ["events", "Event search", "Failed sign-ins across the fleet."], ["activity", "Admin activity", "Who changed what, and on which Keycloak."], ["drift", "Configuration drift", "The differences between two servers, field by field."], ["custom", "Custom report", "The first pages of a generated PDF."], ["channels", "Notification channels", "Where alerts go."], ["audit", "Audit log", "The dashboard's record of itself."]];
  const reel = $("#reel");
  reel.append(...S.map(([f, h, p]) => el("figure", {}, el("div", { class: "pane" }, el("img", { src: `/keycloak-audit-dashboard/shots/${f}.webp`, width: 1280, height: 800, loading: "lazy", alt: `${h}: ${p}` })), el("figcaption", {}, el("b", {}, h), p))));
  const figs = [...reel.children];
  const curve = () => { const mid = reel.scrollLeft + reel.clientWidth / 2; figs.forEach((f) => { const d = clamp((f.offsetLeft + f.offsetWidth / 2 - mid) / f.offsetWidth, -2, 2), a = Math.abs(d); f.style.zIndex = 10 - Math.round(a * 3); f.firstChild.style.transform = a < .004 ? "" : `perspective(1500px) translateX(${(-d * 13).toFixed(2)}%) translateZ(${(-a * 210).toFixed(1)}px) rotateY(${(-d * 30).toFixed(2)}deg)`; f.firstChild.style.setProperty("--dim", Math.min(.62, a * .55).toFixed(3)); f.lastChild.style.opacity = clamp(1 - a * 1.5, 0, 1).toFixed(3); }); };
  let due = 0; const bend = () => { due ||= requestAnimationFrame(() => { due = 0; curve(); }); };
  reel.addEventListener("scroll", bend, { passive: true }); new ResizeObserver(() => { if (!curve.set && reel.clientWidth) { curve.set = true; reel.scrollTo({ left: figs[2].offsetLeft + figs[2].offsetWidth / 2 - reel.clientWidth / 2, behavior: "instant" }); } bend(); }).observe(reel); figs.forEach((f, i) => f.addEventListener("click", () => reel.scrollTo({ left: f.offsetLeft + f.offsetWidth / 2 - reel.clientWidth / 2, behavior: calm.matches ? "auto" : "smooth" })));
  const go = (d) => reel.scrollBy({ left: d * (figs[1].offsetLeft - figs[0].offsetLeft), behavior: calm.matches ? "auto" : "smooth" });
  $("#prev").addEventListener("click", () => go(-1)); $("#next").addEventListener("click", () => go(1));
  reel.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1); } });
}

/* ---------- Proof ---------- */
{
  const line = $("#tile"), show = (j, b) => { $$("#tiles button").forEach((o) => o.setAttribute("aria-pressed", o === b)); line.textContent = `${j[0]}. ${j[1].replace(/ \(ADV-\d+\)/, "")}. ${j[2] ? "Works" : "Partly shown"}: ${j[3]}`; };
  JOURNEYS.forEach((j) => { const b = el("button", { type: "button", class: j[2] ? "" : "p", "aria-label": `Journey ${j[0]}: ${j[1]}`, onclick: () => show(j, b), onpointerenter: () => show(j, b), onfocus: () => show(j, b) }, String(j[0])); $("#tiles").append(b); if (j[0] === 38) show(j, b); });
  whenSeen($("#tiles"), () => $$("#tiles button").forEach((b, i) => b.animate([{ transform: "scale(.2)", opacity: 0 }, { transform: "scale(1.08)", opacity: 1, offset: .7 }, { transform: "none" }], { duration: 420, delay: i * 26, fill: "backwards", easing: "ease-out" })));
  $("#next-list").append(...["Threat-intelligence enrichment", "SIEM connectors", "Incident workflows", "Shared dashboards", "Investigation notes", "Command line", "Installable mobile app", "White-labeling", "Custom dashboards"].map((t) => el("li", {}, t)));
}

/* Canvases resolve colours when they draw, so draw again when the theme changes. */
const again = () => redraws.forEach((f) => f());
document.fonts?.ready.then(again);
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", again);
const themed = new MutationObserver(again); themed.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
}
