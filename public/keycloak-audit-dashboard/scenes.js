/* The two 3D scenes: the lock in the opening, and the landscape of normal hours.
   app.js runs without them. If WebGL or this file is missing, its flat drawings stay. */
import * as T from "./three.min.js";

const $ = (s) => document.querySelector(s), KAD = window.KAD;
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
const LIME = new T.Color("#e6f5c8"), CORAL = new T.Color("#ff4a2e"), GLOW = new T.Color("#b9f07e");

/* ---------- Renderer with a soft glow around bright things ---------- */
function film(canvas) {
  const gl = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  gl.setPixelRatio(1);
  const tri = new T.Mesh(new T.PlaneGeometry(2, 2)), flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), room = new T.Scene(); room.add(tri); tri.frustumCulled = false;
  const pass = (uniforms, frag) => new T.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: "varying vec2 v;" + frag });
  const half = { type: T.HalfFloatType, depthBuffer: false };
  const full = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, samples: 4 });
  const A = [1, 2, 3].map(() => new T.WebGLRenderTarget(1, 1, half)), B = [1, 2, 3].map(() => new T.WebGLRenderTarget(1, 1, half));
  const bright = pass({ t: { value: null } }, "uniform sampler2D t;void main(){vec3 c=min(texture2D(t,v).rgb,vec3(12.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.75,1.7,l),1.);}");
  const blur = pass({ t: { value: null }, d: { value: new T.Vector2() } }, "uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}");
  const out = pass({ t: { value: null }, a: { value: null }, b: { value: null }, c: { value: null }, g: { value: 1 } }, `uniform sampler2D t,a,b,c;uniform float g;
    void main(){vec3 x=texture2D(t,v).rgb+g*(texture2D(a,v).rgb*.35+texture2D(b,v).rgb*.45+texture2D(c,v).rgb*.6);
    float m=max(x.r,max(x.g,x.b));x=mix(x,x/m*(1.-exp(-m*1.25)),smoothstep(.55,1.2,m));
    x+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(x,1.);
    #include <colorspace_fragment>
    }`);
  const pace = { sum: 0, n: 0 };
  const put = (m, target) => { tri.material = m; gl.setRenderTarget(target); gl.render(room, flat); };
  return {
    gl, glow: out.uniforms.g, quality: 1,
    // Too slow for this machine: draw fewer pixels.
    slow(dt) { pace.sum += dt; if (++pace.n < 45) return false; const mean = pace.sum / pace.n; pace.sum = pace.n = 0; if (mean < .029 || this.quality < .5) return false; this.quality *= .75; return true; },
    size(w, h, dpr) { const W = Math.round(w * dpr), H = Math.round(h * dpr); gl.setSize(W, H, false); full.setSize(W, H); [2, 4, 8].forEach((k, i) => { A[i].setSize(Math.max(1, W / k | 0), Math.max(1, H / k | 0)); B[i].setSize(A[i].width, A[i].height); }); },
    render(scene, camera) {
      gl.setRenderTarget(full); gl.render(scene, camera);
      let from = full.texture;
      A.forEach((t, i) => {
        if (i) { blur.uniforms.t.value = from; blur.uniforms.d.value.set(0, 0); put(blur, t); } else { bright.uniforms.t.value = from; put(bright, t); }
        for (const s of [1, 2]) { blur.uniforms.t.value = t.texture; blur.uniforms.d.value.set(s / t.width, 0); put(blur, B[i]); blur.uniforms.t.value = B[i].texture; blur.uniforms.d.value.set(0, s / t.height); put(blur, t); }
        from = t.texture;
      });
      out.uniforms.t.value = full.texture; ["a", "b", "c"].forEach((k, i) => { out.uniforms[k].value = A[i].texture; }); put(out, null);
    },
  };
}

/* Soft boxes for the metal to reflect. */
function studio(gl) {
  const s = new T.Scene(), box = (x, y, z, w, h, c, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new T.Mesh(new T.SphereGeometry(20, 24, 12), new T.MeshBasicMaterial({ color: "#04332b", side: T.BackSide })));
  box(-7, 7, 6, 7, 3, "#ffffff", 7); box(8, 4, 5, 2, 8, "#d9ffe9", 5); box(0, 9, -5, 12, 2, "#8fe3c4", 4); box(0, -6, 6, 10, 2, "#1c8a6e", 2); box(-9, 0, -2, 1.5, 9, "#ffffff", 3);
  const p = new T.PMREMGenerator(gl), t = p.fromScene(s, .03).texture; p.dispose(); return t;
}

/* Draws while the canvas is on screen: every frame when moving, otherwise once per change. */
function loop(node, moving, frame) {
  let seen = false, raf = 0, last = 0, dirty = true;
  const tick = (t) => { raf = 0; const dt = Math.min((t - last) / 1000, .05); last = t; if (moving() || dirty) { dirty = false; frame(dt); } if (seen) raf = requestAnimationFrame(tick); };
  new IntersectionObserver((e) => { seen = e[0].isIntersecting; if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }).observe(node);
  return () => { dirty = true; };
}

const keyhole = (k, into) => { const s = into ?? new T.Shape(), a = Math.asin(.52); s.moveTo(-.44 * k, -.78 * k); s.lineTo(-.2 * k, .02 * k); s.absarc(0, .34 * k, .385 * k, -Math.PI / 2 - a, -Math.PI / 2 + a, true); s.lineTo(.44 * k, -.78 * k); s.lineTo(-.44 * k, -.78 * k); return s; };

/* ---------- The opening: every event runs down a line of light into the lock ---------- */
function lockScene() {
  const hero = $("#start"), canvas = $("#scene"), H = KAD.hero, N = H.EVENTS.length;
  const f = film(canvas), scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 80), env = studio(f.gl);
  const uTime = { value: 0 }, uLight = { value: GLOW.clone() }, uBg = { value: new T.Color() }, uAt = { value: new T.Vector2(.5, .5) }, uAsp = { value: 1 };

  scene.add(Object.assign(new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { uBg, uAt, uAsp, uLight }, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",
    fragmentShader: "varying vec2 v;uniform vec3 uBg,uLight;uniform vec2 uAt;uniform float uAsp;void main(){vec2 d=(v-uAt)*vec2(uAsp,1.);float r=length(d);vec3 c=mix(uBg*.28,uBg,smoothstep(0.,1.,v.y*1.05));float up=1.-smoothstep(.72,1.,v.y);c+=uBg*1.7*exp(-r*r*7.)*up;c+=uLight*.03*exp(-r*r*16.)*up;gl_FragColor=vec4(c,1.);}" })), { frustumCulled: false, renderOrder: -10 }));

  // Lines of light. One texture row per line holds where its events are; the tubes read it.
  const COLS = 384, data = new Uint8Array(COLS * 8 * 4), tex = new T.DataTexture(data, COLS, 8); tex.magFilter = tex.minFilter = T.LinearFilter;
  const V = (x, y, z) => new T.Vector3(x, y, z), C = 2.72, BIG = 1.36;
  const seats = [V(-5, 1.35, -1.2), V(-4.25, 4.55, -2.2), V(0, 6.55, -3.2), V(4.25, 4.55, -2.2), V(5, 1.35, -1.2)];
  const goals = [V(-3.4, .06, 4.1), V(0, .06, 4.9), V(3.4, .06, 4.1)];
  const curves = [...seats.map((p) => new T.CubicBezierCurve3(p.clone().add(V(0, 0, .1)), V(p.x * .98, mix(p.y, C, .12), p.z + 1.6), V(p.x * .55, mix(p.y, C, .6), -1.2), V(p.x * .06, mix(p.y, C, .96), -.3))),
    ...goals.map((p) => new T.CubicBezierCurve3(V(0, C - .62, .1), V(p.x * .12, C - .85, 1.9), V(p.x * .72, -.1, 2), p))];
  const hot = curves.map(() => ({ value: 0 }));
  const lines = new T.Group(); scene.add(lines);
  curves.forEach((c, i) => {
    const u = { map: { value: tex }, row: { value: (i + .5) / 8 }, hot: hot[i] };
    const vs = "varying float u;varying vec3 n,e;void main(){u=uv.x;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-p.xyz;gl_Position=projectionMatrix*p;}";
    lines.add(new T.Mesh(new T.TubeGeometry(c, 90, .042, 10), new T.ShaderMaterial({ uniforms: u, vertexShader: vs, fragmentShader: "varying float u;varying vec3 n,e;uniform sampler2D map;uniform float row,hot;void main(){float k=abs(dot(normalize(n),normalize(e)));vec3 c=mix(vec3(.035,.26,.2),vec3(.55,.07,.04),hot)*(.35+.9*k);c+=texture2D(map,vec2(u,row)).rgb*5.5;gl_FragColor=vec4(c,1.);}" })));
    lines.add(new T.Mesh(new T.TubeGeometry(c, 90, .19, 12), new T.ShaderMaterial({ uniforms: u, vertexShader: vs, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fragmentShader: "varying float u;varying vec3 n,e;uniform sampler2D map;uniform float row,hot;void main(){float k=pow(abs(dot(normalize(n),normalize(e))),3.);gl_FragColor=vec4((texture2D(map,vec2(u,row)).rgb*.75+vec3(.3,.03,.01)*hot*.3)*k,1.);}" })));
  });

  // The lock.
  const lock = new T.Group(); lock.position.y = C; lock.scale.setScalar(BIG);
  const metal = (color, metalness, roughness, k = 1) => new T.MeshStandardMaterial({ color, metalness, roughness, envMap: env, envMapIntensity: k });
  const disc = new T.Shape(); disc.absarc(0, 0, 1.3, 0, Math.PI * 2); disc.holes.push(keyhole(.86, new T.Path()));
  const plate = new T.Mesh(new T.ExtrudeGeometry(disc, { depth: .3, bevelEnabled: true, bevelSize: .045, bevelThickness: .06, bevelSegments: 4, curveSegments: 72 }), metal("#0b5c4d", .92, .33)); plate.position.z = -.15;
  const ring = new T.Mesh(new T.TorusGeometry(1.45, .17, 32, 128), metal("#eef7d6", .55, .2, 1.15));
  const groove = new T.Mesh(new T.TorusGeometry(1.06, .018, 10, 100), metal("#e6f5c8", .9, .25)); groove.position.z = .215;
  const lamp = new T.Mesh(new T.PlaneGeometry(1.7, 1.9), new T.ShaderMaterial({ uniforms: { uLight }, vertexShader: "void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "uniform vec3 uLight;void main(){gl_FragColor=vec4(uLight*2.1,1.);}" })); lamp.position.z = -.12;
  lock.add(plate, ring, groove, lamp);
  // Around it, one tick for every recorded event, in the order they arrived.
  const ticks = new T.InstancedMesh(new T.BoxGeometry(.028, .19, .05), new T.MeshBasicMaterial(), N), put = new T.Object3D(), off = new T.Color("#0d5a4b"), tint = new T.Color();
  for (let i = 0; i < N; i++) { const a = Math.PI / 2 - (i + .5) / N * Math.PI * 2; put.position.set(Math.cos(a) * 1.84, Math.sin(a) * 1.84, 0); put.rotation.z = a - Math.PI / 2; put.updateMatrix(); ticks.setMatrixAt(i, put.matrix); ticks.setColorAt(i, off); }
  lock.add(ticks); scene.add(lock);
  const mirror = lock.clone(); mirror.scale.y = -BIG; mirror.position.y = -C; scene.add(mirror);
  // Light through the keyhole.
  const beam = new T.Group(), hole = new T.ShapeGeometry(keyhole(.86), 24);
  for (let i = 0; i < 26; i++) { const t = i / 25, m = new T.Mesh(hole, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { uLight, a: { value: .042 * (1 - t) ** 1.6 } }, vertexShader: "void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "uniform vec3 uLight;uniform float a;void main(){gl_FragColor=vec4(uLight*a,1.);}" })); m.position.set(0, C - t * .7, .3 + t * 3); m.scale.setScalar(BIG * (1 + t)); beam.add(m); }
  scene.add(beam);

  // The five servers.
  const SW = 1.3, SH = 1.66, r = .13, slab = new T.Shape(); slab.moveTo(-SW / 2 + r, -SH / 2); slab.lineTo(SW / 2 - r, -SH / 2); slab.absarc(SW / 2 - r, -SH / 2 + r, r, -Math.PI / 2, 0); slab.lineTo(SW / 2, SH / 2 - r); slab.absarc(SW / 2 - r, SH / 2 - r, r, 0, Math.PI / 2); slab.lineTo(-SW / 2 + r, SH / 2); slab.absarc(-SW / 2 + r, SH / 2 - r, r, Math.PI / 2, Math.PI); slab.lineTo(-SW / 2, -SH / 2 + r); slab.absarc(-SW / 2 + r, -SH / 2 + r, r, Math.PI, Math.PI * 1.5);
  const slabGeo = new T.ExtrudeGeometry(slab, { depth: .42, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 3, curveSegments: 8 }); slabGeo.translate(0, 0, -.21);
  const COLSN = 6, ROWSN = 7, LEDS = COLSN * ROWSN, servers = seats.map((p, k) => {
    const g = new T.Group(); g.position.copy(p); g.rotation.y = -p.x * .075;
    const skin = metal("#0c5748", .7, .3, 1.25), leds = new T.InstancedMesh(new T.PlaneGeometry(.11, .055), new T.MeshBasicMaterial(), LEDS);
    for (let i = 0; i < LEDS; i++) { put.rotation.set(0, 0, 0); put.position.set(-.44 + (i % COLSN) * .176, .58 - (i / COLSN | 0) * .193, .25); put.updateMatrix(); leds.setMatrixAt(i, put.matrix); leds.setColorAt(i, off); }
    const edge = new T.MeshBasicMaterial(), rim = new T.Mesh(slabGeo, edge); rim.scale.set(1.045, 1.036, .5); rim.position.z = -.06;
    g.add(new T.Mesh(slabGeo, skin), leds, rim); scene.add(g); return { g, skin, leds, edge, y: p.y, k };
  });

  // The floor, and the waves an alert sends out.
  const uWave = { value: -1 };
  const floor = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uBg, uLight, uWave }, vertexShader: "varying vec2 p;void main(){p=vec2(position.x,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 p;uniform vec3 uBg,uLight;uniform float uWave;void main(){float r=length(p);float g=abs(fract(r*.8)-.5),w=fwidth(r*.8);float l=smoothstep(w*1.6,0.,.5-g);
      vec3 c=uBg*.42+uBg*.5*exp(-r*.35)+uBg*l*.55*exp(-r*.16);c+=uLight*.34*exp(-(p.x*p.x*.8+(p.y-2.2)*(p.y-2.2)*.34));
      if(uWave>0.){float d=abs(r-uWave*7.);c+=vec3(1.,.16,.07)*(exp(-d*d*70.)*2.4+exp(-d*d*6.)*.35)*(1.-uWave);}
      float q=length(vec2(p.x,min(p.y,0.)));gl_FragColor=vec4(c,mix(.8,1.,smoothstep(.2,2.7,p.y))*smoothstep(11.5,4.5,q));}` })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const shock = new T.Mesh(new T.RingGeometry(.978, 1, 160), new T.MeshBasicMaterial({ color: CORAL.clone().multiplyScalar(3), transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide })); shock.position.y = C; scene.add(shock);
  // Dust in the light.
  const D = 240, dust = new Float32Array(D * 3); for (let i = 0; i < D; i++) { dust[i * 3] = (Math.random() - .5) * 13; dust[i * 3 + 1] = Math.random() * 7.5; dust[i * 3 + 2] = (Math.random() - .5) * 9; }
  const motes = new T.Points(new T.BufferGeometry().setAttribute("position", new T.BufferAttribute(dust, 3)), new T.PointsMaterial({ color: "#a8dcc4", size: .035, transparent: true, opacity: .5, depthWrite: false, blending: T.AdditiveBlending })); scene.add(motes);
  const sun = new T.DirectionalLight("#fff", 1.4); sun.position.set(-4, 7, 6); scene.add(sun);

  // Names over the servers and at the ends of the lines.
  const tags = $("#tags"), tag = (cls) => { const d = document.createElement("div"); d.className = cls; d.append(document.createElement("b"), document.createElement("span")); tags.append(d); return d; };
  const names = [...H.KC.map((n, k) => ({ d: tag("sv"), at: seats[k].clone().add(V(0, 1.02, 0)), n })), ...["Event explorer", "Alerts", "Evidence reports"].map((n, k) => ({ d: tag("end"), at: goals[k].clone().add(V(0, -.02, .25)), n, k }))];

  let W = 1, HH = 1, dist = 14, narrow = false; const look = { x: 0, y: 0, tx: 0, ty: 0 }, p3 = V(0, 0, 0), heat = [0, 0, 0, 0, 0]; let jump = true;
  const theme = () => uBg.value.set(getComputedStyle(hero).backgroundColor);
  const size = () => {
    W = hero.clientWidth; HH = hero.clientHeight; if (!W || !HH) return; narrow = W < 940;
    const dpr = Math.min(devicePixelRatio || 1, narrow ? 1.6 : 1.75, Math.sqrt(2.8e6 / (W * HH))) * f.quality; f.size(W, HH, dpr);
    const o = hero.getBoundingClientRect(), s = $("#stagebox").getBoundingClientRect(), x = s.left - o.left, y = s.top - o.top;
    const unit = Math.min(s.width / (narrow ? 11.9 : 12.6), s.height / 10.7);
    dist = HH / (2 * Math.tan(cam.fov * Math.PI / 360) * unit); cam.aspect = W / HH;
    const cx = x + s.width / 2, cy = y + s.height / 2; cam.setViewOffset(W, HH, W / 2 - cx, HH / 2 - cy, W, HH); uAt.value.set(cx / W, 1 - cy / HH); uAsp.value = W / HH; wake();
  };
  const frame = (dt) => {
    if (H.playing) { H.advance(dt); uTime.value += dt; if (f.slow(dt)) size(); }
    const P = H.P, t = uTime.value, { at, REACH, LEAVE, EVENTS } = H, live = H.alerts.filter((a) => P > a.p && P < a.p + 5);
    data.fill(0);
    const splat = (row, x, c, k = 1) => { const tail = COLS * .085, head = x * COLS; for (let i = Math.max(0, Math.floor(head - tail * 2.4)); i <= Math.min(COLS - 1, head + 3); i++) { const d = head - i, e = d < 0 ? Math.exp(-d * d * .4) : Math.exp(-d / tail * 2.2), j = (row * COLS + i) * 4; data[j] = Math.min(255, data[j] + c.r * e * 255 * k); data[j + 1] = Math.min(255, data[j + 1] + c.g * e * 255 * k); data[j + 2] = Math.min(255, data[j + 2] + c.b * e * 255 * k); } };
    const power = [0, 0, 0, 0, 0], counts = [0, 0, 0, 0, 0];
    EVENTS.forEach((e, i) => {
      const a = P - at[i], bad = e[2] === 2 || e[2] === 4, c = bad ? CORAL : LIME, hue = bad ? CORAL : GLOW;
      if (a >= 0) { counts[e[1]]++; power[e[1]] += Math.exp(-a * 2.6); }
      if (a >= 0 && a <= REACH + .15) splat(e[1], a / REACH, hue); else if (a > REACH && a < REACH + LEAVE) splat(5, (a - REACH) / LEAVE, hue, .9);
      const got = a - REACH; tint.copy(got < 0 ? off : c); if (got >= 0) tint.multiplyScalar((bad ? 1.15 : .8) + 3 * Math.exp(-got * 2.2)); ticks.setColorAt(i, tint);
    });
    H.alerts.forEach((a) => { const x = (P - a.p) / 2; for (let j = 0; j < 4; j++) if (x - j * .09 > 0 && x - j * .09 < 1.1) splat(6, x - j * .09, CORAL, 1); });
    const end = (P - (H.total - 3.6)) / 2.4; if (end > 0 && end < 1.1) splat(7, end, GLOW);
    tex.needsUpdate = true; ticks.instanceColor.needsUpdate = true;
    const ease = H.playing && !jump ? 1 - Math.exp(-dt * 7) : 1; jump = false;
    heat.forEach((v, k) => { heat[k] = mix(v, live.some((a) => a.k === k) ? 1 : 0, ease); hot[k].value = heat[k]; });
    const alarm = Math.max(...heat); hot[6].value = alarm; uLight.value.copy(GLOW).lerp(CORAL, alarm).multiplyScalar(1 + alarm * .5 + Math.min(.35, power.reduce((x, y) => x + y) * .05));
    const age = live.length ? (P - live.at(-1).p) / 1.7 : -1; uWave.value = age > 0 && age < 1 ? age : -1; shock.visible = uWave.value > 0; if (shock.visible) { shock.scale.setScalar(2.5 + age * 4.4); shock.material.opacity = (1 - age) ** 2; }
    servers.forEach((s) => {
      s.g.position.y = s.y + Math.sin(t * .7 + s.k * 1.7) * .05; s.skin.emissive.copy(CORAL).multiplyScalar(heat[s.k] * .12); s.edge.color.setRGB(.05, .42, .3).multiplyScalar(1 + Math.min(1.6, power[s.k] * .7)).lerp(tint.copy(CORAL).multiplyScalar(1.7), heat[s.k]);
      for (let i = 0; i < LEDS; i++) { const wink = .5 + .5 * Math.sin(t * (1.4 + (i * 7 % 5) * .5) + i * 2.1 + s.k), on = (i * 13 + s.k * 5) % 7 < 3 ? .16 + wink * .3 : .07; tint.copy(LIME).lerp(CORAL, heat[s.k]).multiplyScalar(on + Math.min(1.6, power[s.k] * .8) * ((i * 5 + s.k) % 3 ? 1 : .35)); s.leds.setColorAt(i, tint); }
      s.leds.instanceColor.needsUpdate = true;
    });
    motes.rotation.y = t * .012;
    look.x += (look.tx - look.x) * Math.min(1, dt * 3); look.y += (look.ty - look.y) * Math.min(1, dt * 3);
    const gone = clamp(-hero.getBoundingClientRect().top / HH), yaw = -.2 + Math.sin(t * .17) * .11 + look.x * .16, pitch = .17 + Math.sin(t * .13 + 1) * .025 - look.y * .07, d = dist * (1 - gone * .32);
    cam.position.set(Math.sin(yaw) * Math.cos(pitch) * d, 2.95 + Math.sin(pitch) * d, Math.cos(yaw) * Math.cos(pitch) * d); cam.lookAt(0, 2.95, 0); cam.updateMatrixWorld();
    f.render(scene, cam);
    const last = H.alerts.filter((a) => P > a.p + 1.2).at(-1);
    names.forEach(({ d, at: a, n, k }, i) => {
      p3.copy(a); if (i < 5) p3.y += Math.sin(t * .7 + i * 1.7) * .05; p3.project(cam); const [b, s] = d.children;
      d.style.transform = `translate(${((p3.x * .5 + .5) * W).toFixed(1)}px,${((.5 - p3.y * .5) * HH).toFixed(1)}px) translate(-50%,${i < 5 ? "-100%" : "0"})`;
      const say = i < 5 ? [narrow ? n.slice(9) : n, String(counts[i])] : [narrow ? ["Explorer", "Alerts", "Reports"][k] : n, narrow ? "" : ["every event, searchable", last ? `${H.KC[last.k].slice(9)}, ${H.clockAt(last.t)}` : "none yet", "drawn from the same events"][k]];
      if (b.textContent !== say[0]) b.textContent = say[0]; if (s.textContent !== say[1]) s.textContent = say[1]; d.classList.toggle("hot", i < 5 ? heat[i] > .5 : k === 1 && !!last);
    });
  };
  const wake = loop(canvas, () => H.playing, frame);
  H.changed = () => { jump = true; wake(); };
  theme(); size(); new ResizeObserver(size).observe(hero); document.fonts?.ready.then(size);
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { theme(); wake(); }); new MutationObserver(() => { theme(); wake(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  if (!calm.matches && matchMedia("(hover:hover)").matches) hero.addEventListener("pointermove", (e) => { look.tx = e.clientX / innerWidth * 2 - 1; look.ty = e.clientY / innerHeight * 2 - 1; });
  addEventListener("scroll", wake, { passive: true });
  canvas.addEventListener("webglcontextlost", () => { hero.classList.remove("gl"); });
  frame(0); hero.classList.add("lit");
}

/* ---------- The landscape of normal hours: height is the anomaly score, water stands at the threshold ---------- */
function landscape() {
  const host = $("#land"), canvas = $("#terrain"), F = KAD.forest, { N, K, M, MY } = F;
  const f = film(canvas), scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .1, 60); f.glow.value = .8;
  let g = F.grid.slice(); // smoothed, so it reads as land and not as steps
  for (let k = 0; k < 3; k++) g = g.map((_, i) => { const x = i % N, y = i / N | 0; let s = 0, n = 0; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) if (x + a >= 0 && x + a < N && y + b >= 0 && y + b < K) { s += g[(y + b) * N + x + a]; n++; } return s / n; });
  const lo = Math.min(...g), hi = Math.max(...g), SX = 8.4, SZ = 5.6, SY = 2.5, up = (v) => (v - lo) / (hi - lo) * SY;
  const read = (u, v) => { const x = clamp(u * N - .5, 0, N - 1.001), y = clamp(v * K - .5, 0, K - 1.001), i = x | 0, j = y | 0, a = x - i, b = y - j, q = (m, n) => g[Math.min(n, K - 1) * N + Math.min(m, N - 1)]; return mix(mix(q(i, j), q(i + 1, j), a), mix(q(i, j + 1), q(i + 1, j + 1), a), b); };
  const place = (u, v, y) => new T.Vector3((u - .5) * SX, y, (.5 - v) * SZ);
  const NX = 150, NZ = 100, geo = new T.PlaneGeometry(SX, SZ, NX, NZ); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) pos.setY(i, up(read(pos.getX(i) / SX + .5, .5 - pos.getZ(i) / SZ))); geo.computeVertexNormals();
  const uT = { value: 0 }, uTime = { value: 0 };
  const land = new T.Mesh(geo, new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { uT }, vertexShader: "varying vec3 n,p;void main(){n=normal;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec3 n,p;uniform float uT;void main(){vec3 m=normalize(n);float l=.35+.8*max(0.,dot(m,normalize(vec3(-.5,.8,.35))));float d=p.y-uT;
      vec3 c=mix(vec3(.01,.12,.1),vec3(.05,.42,.32),smoothstep(0.,1.,p.y/max(uT,.01)));if(d>0.)c=mix(vec3(.62,.13,.08),vec3(1.25,.34,.2),smoothstep(0.,1.1,d));
      float k=p.y*7.,w=fwidth(k);float iso=1.-smoothstep(0.,1.4,abs(fract(k-.5)-.5)/max(w,.0001));c=c*l+iso*(d>0.?vec3(.5,.2,.13):vec3(.05,.24,.18));
      float s=abs(d)/max(fwidth(d),.0001);c=mix(c,vec3(1.9,2.2,1.5),(1.-smoothstep(.8,2.4,s)));gl_FragColor=vec4(c,1.);}` }));
  // The block is cut on all four sides, down to a flat foot.
  const FOOT = -.42, side = [], rim = (n, f) => { for (let i = 0; i < n; i++) { const a = f(i / n), b = f((i + 1) / n), [A, B] = [a, b].map(([u, v]) => place(u, v, up(read(u, v)))); side.push(A.x, A.y, A.z, A.x, FOOT, A.z, B.x, FOOT, B.z, A.x, A.y, A.z, B.x, FOOT, B.z, B.x, B.y, B.z); } };
  rim(NX, (t) => [t, 0]); rim(NX, (t) => [t, 1]); rim(NZ, (t) => [0, t]); rim(NZ, (t) => [1, t]);
  const walls = new T.Mesh(new T.BufferGeometry().setAttribute("position", new T.BufferAttribute(new Float32Array(side), 3)), new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { uT }, vertexShader: "varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: "varying vec3 p;uniform float uT;void main(){vec3 c=mix(vec3(.004,.05,.04),vec3(.012,.17,.13),smoothstep(-.42,1.2,p.y));if(p.y>uT)c=vec3(.42,.075,.045);float k=p.y*7.,w=fwidth(k);c+=(1.-smoothstep(0.,1.3,abs(fract(k-.5)-.5)/max(w,.0001)))*vec3(.02,.1,.075);gl_FragColor=vec4(c,1.);}" }));
  const sea = new T.Mesh(new T.BoxGeometry(SX + .03, 1, SZ + .03), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime }, vertexShader: "varying vec2 q;varying float top;void main(){q=position.xz;top=normal.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: "varying vec2 q;varying float top;uniform float uTime;void main(){if(top<.5){gl_FragColor=vec4(.04,.42,.34,.2);return;}float w=sin(q.x*3.1+uTime*.7)+sin(q.y*4.3-uTime*.9)+sin((q.x+q.y)*5.7+uTime*1.1);float s=smoothstep(1.9,2.9,w);gl_FragColor=vec4(vec3(.03,.3,.25)+s*vec3(.18,.36,.28),.4+s*.16);}" }));
  scene.add(land, walls, sea);
  const dots = new T.InstancedMesh(new T.SphereGeometry(.045, 10, 8), new T.MeshBasicMaterial(), F.pts.length), o = new T.Object3D(), c = new T.Color();
  const spots = F.pts.map((q) => { const u = clamp(q.p[0] / M + q.j[0] * .012, .006, .994), v = clamp(q.p[1] / MY + q.j[1] * .016, .01, .99); return { u, v, s: q.s, y: up(read(u, v)) }; });
  spots.forEach((q, i) => { o.position.copy(place(q.u, q.v, q.y + .05)); o.updateMatrix(); dots.setMatrixAt(i, o.matrix); dots.setColorAt(i, c); }); scene.add(dots);
  const you = new T.Group(), glowing = new T.MeshBasicMaterial(), pole = new T.Mesh(new T.CylinderGeometry(.018, .018, 1, 8), glowing), head = new T.Mesh(new T.SphereGeometry(.13, 24, 16), glowing), foot = new T.Mesh(new T.RingGeometry(.16, .2, 40), glowing); foot.rotation.x = -Math.PI / 2; you.add(pole, head, foot); scene.add(you);
  const tags = [["x", "", .86, -.3], ["z", "", -.04, 1.2], ...[0, 1, 3, 10, 35].map((n) => ["n", n, Math.log1p(n) / M, -.035]), ...[1, 2, 4, 8, 14].map((n) => ["n", n, -.025, Math.log1p(n) / MY])].map(([k, t, u, v]) => { const d = document.createElement("span"); d.className = k; d.textContent = t; host.append(d); return { d, at: place(u, v, FOOT), k }; });
  const mine = document.createElement("span"); mine.className = "you"; host.append(mine);
  const goal = { p: new T.Vector3(), t: 0 }, now = { p: new T.Vector3(), t: 0 };
  let hotNow = false, W = 1, H = 1, yaw = -.5, turn = 0, drag = null, first = true;
  const update = () => {
    const u = clamp(Math.log1p(+F.ok.value) / M), v = clamp(Math.log1p(+F.bad.value) / MY), s = F.score([Math.log1p(+F.ok.value), Math.log1p(+F.bad.value)]), t = +F.thr.value; hotNow = s >= t;
    goal.p.copy(place(clamp(u, .01, .99), clamp(v, .012, .988), up(read(u, v)))); goal.t = up(clamp(t, lo, hi + .03)); mine.textContent = `Your hour ${s.toFixed(2)}`; mine.classList.toggle("hot", hotNow);
    spots.forEach((q, i) => dots.setColorAt(i, q.s >= t ? c.copy(CORAL).multiplyScalar(1.7) : c.copy(LIME).multiplyScalar(.85))); dots.instanceColor.needsUpdate = true; wake?.();
  };
  const v3 = new T.Vector3();
  const frame = (dt) => {
    const e = first || calm.matches ? 1 : 1 - Math.exp(-dt * 8); first = false; now.p.lerp(goal.p, e); now.t = mix(now.t, goal.t, e); uTime.value += dt; if (!drag) turn += dt; if (!calm.matches && f.slow(dt)) size();
    uT.value = now.t; sea.scale.y = Math.max(.01, now.t - FOOT); sea.position.y = (now.t + FOOT) / 2; you.position.copy(now.p); const top = Math.max(1, now.t - now.p.y + .7); pole.scale.y = top; pole.position.y = top / 2; head.position.y = top; foot.position.y = .06; glowing.color.copy(hotNow ? CORAL : LIME).multiplyScalar(2.2);
    const a = yaw + Math.sin(turn * .22) * (calm.matches ? 0 : .16), fit = Math.max(14, 14.6 * (1.6 / (W / H))), p = .62;
    cam.position.set(Math.sin(a) * Math.cos(p) * fit, .7 + Math.sin(p) * fit, Math.cos(a) * Math.cos(p) * fit); cam.lookAt(0, .42, 0); cam.updateMatrixWorld(); f.render(scene, cam);
    const at = (d, q, dy = "-50%") => { v3.copy(q).project(cam); const w = d.offsetWidth / 2; d.style.transform = `translate(${clamp((v3.x * .5 + .5) * W, w, W - w).toFixed(1)}px,${((.5 - v3.y * .5) * H).toFixed(1)}px) translate(-50%,${dy})`; };
    tags.forEach((q) => at(q.d, q.at)); at(mine, v3.copy(now.p).setY(now.p.y + top + .3).clone(), "-100%");
  };
  const wake = loop(canvas, () => !calm.matches || !!drag, frame);
  const size = () => { W = host.clientWidth; H = host.clientHeight; if (!W || !H) return; ["Successful", "Failed"].forEach((n, i) => { tags[i].d.textContent = W < 560 ? n : n + " sign-ins"; }); cam.aspect = W / H; cam.updateProjectionMatrix(); f.size(W, H, Math.min(devicePixelRatio || 1, 1.75) * f.quality); f.gl.setClearColor(getComputedStyle($("#behaviour")).backgroundColor); wake(); };
  canvas.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, yaw }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => { if (drag) { yaw = clamp(drag.yaw - (e.clientX - drag.x) * .006, -1.25, .55); wake(); } });
  ["pointerup", "pointercancel"].forEach((n) => canvas.addEventListener(n, () => { drag = null; }));
  [F.ok, F.bad, F.thr].forEach((i) => i.addEventListener("input", update));
  canvas.addEventListener("webglcontextlost", () => host.classList.remove("gl"));
  host.classList.add("gl"); update(); size(); new ResizeObserver(size).observe(host); frame(0);
}

if (KAD?.gl) {
  try { lockScene(); } catch (e) { KAD.flat(); console.warn("3D opening not available", e); }
  const near = new IntersectionObserver((e) => { if (!e[0].isIntersecting) return; near.disconnect(); try { landscape(); } catch (x) { $("#land").classList.remove("gl"); console.warn("3D landscape not available", x); } }, { rootMargin: "600px" });
  near.observe($("#land"));
}
