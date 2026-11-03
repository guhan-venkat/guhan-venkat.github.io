import{b as c,V as oe,H as it,T as Ke,J as Mt,Z as Nt,K as Ot,a as Je,_ as St,d as le,O as zt,r as Ae,S as dt,F as qt,X as Ft,$ as Pt,M as W,P as Oe,s as Te,v as Ie,m as Vt,I as nt,x as ne,Y as Dt,a0 as Wt,Q as fe,G as ke,a1 as Ut,a2 as Ht,a3 as Bt,a4 as _t,a5 as Gt,B as re,E as At,a6 as Kt,t as Xe,a7 as Xt,N as jt,a8 as Et,a9 as Jt,g as $t}from"./intro-Dbr13Wi7.js";import"./preload-helper-CLcXU_4U.js";const Ct=`
uniform sampler2D tH0; uniform sampler2D tH1; uniform sampler2D tH2; uniform vec3 uExt;   // extents of the three levels
uniform float uMinLevel;   // seen from high up, the finer maps would alias: 1 skips the 12.5 cm map, 2 the 1 m map too
float hLevel(sampler2D t, float ext, vec2 p) { return texture2D(t, p / ext + 0.5).r; }
float heightAt(vec2 p) {
  float m = max(abs(p.x), abs(p.y));
  float h2 = hLevel(tH2, uExt.z, p);
  if (m > uExt.y * 0.48 || uMinLevel > 1.5) return h2;
  float h1 = hLevel(tH1, uExt.y, p);
  float b1 = smoothstep(uExt.y * 0.40, uExt.y * 0.48, m); h1 = mix(h1, h2, b1);
  if (m > uExt.x * 0.48 || uMinLevel > 0.5) return h1;
  float h0 = hLevel(tH0, uExt.x, p);
  return mix(h0, h1, smoothstep(uExt.x * 0.38, uExt.x * 0.48, m));
}
// texel size of the level that serves p (for finite-difference normals)
float hStep(vec2 p) { float m = max(abs(p.x), abs(p.y)); return (m < uExt.x * 0.45 && uMinLevel < 0.5) ? uExt.x / 2048.0 : ((m < uExt.y * 0.45 && uMinLevel < 1.5) ? uExt.y / 2048.0 : uExt.z / 1024.0); }
vec3 groundNormal(vec2 p) {
  float e = hStep(p) * 1.5;
  float hx = heightAt(p + vec2(e, 0.0)) - heightAt(p - vec2(e, 0.0));
  float hz = heightAt(p + vec2(0.0, e)) - heightAt(p - vec2(0.0, e));
  return normalize(vec3(-hx, 2.0 * e, -hz));
}
`,P={foil:3,panel:4,dark:5,metal:6,truss:11,body:15,neuron:16},De=24,Qe=96,Le=12,mt=e=>Array.from({length:e},()=>new c),rt=e=>Array.from({length:e},()=>new Je),_={uSun:{value:new c(0,1,0)},uCamPos:{value:new c},uPx:{value:1},tH0:{value:null},tH1:{value:null},tH2:{value:null},uExt:{value:new c(256,2048,32768)},uMinLevel:{value:0},uCapA:{value:rt(De)},uCapB:{value:mt(De)},uNCap:{value:0},uSph:{value:rt(Qe)},uNSph:{value:0},uPrN:{value:mt(Le*5)},uPrI:{value:rt(Le*5)},uPrK:{value:new Array(Le).fill(0)},uNPr:{value:0},uMarks:{value:1},uHaloAmt:{value:1},uTerrain:{value:1},uDust:{value:0},uDustC:{value:new oe},uDustT:{value:0}},Rt=`
float h12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 h22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float vn2(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h12(i), h12(i + vec2(1, 0)), u.x), mix(h12(i + vec2(0, 1)), h12(i + vec2(1, 1)), u.x), u.y); }
`,Qt=`
#define MAX_CAP ${De}
#define MAX_SPH ${Qe}
#define MAX_PRISM ${Le}
uniform vec3 uSun; uniform float uTerrain; uniform vec4 uCapA[MAX_CAP]; uniform vec3 uCapB[MAX_CAP]; uniform int uNCap; uniform vec4 uSph[MAX_SPH]; uniform int uNSph;
uniform vec3 uPrN[MAX_PRISM * 5]; uniform vec4 uPrI[MAX_PRISM * 5]; uniform int uPrK[MAX_PRISM]; uniform int uNPr;
// iq's ray-capsule
float capHit(vec3 ro, vec3 rd, vec3 pa, vec3 pb, float ra) {
  vec3 ba = pb - pa, oa = ro - pa; float baba = dot(ba, ba), bard = dot(ba, rd), baoa = dot(ba, oa), rdoa = dot(rd, oa), oaoa = dot(oa, oa);
  float a = baba - bard * bard, b = baba * rdoa - baoa * bard, c = baba * oaoa - baoa * baoa - ra * ra * baba, h = b * b - a * c;
  if (h >= 0.0) { float t = (-b - sqrt(h)) / max(a, 1e-8); float y = baoa + t * bard; if (y > 0.0 && y < baba && t > 0.0) return t;
    vec3 oc = (y <= 0.0) ? oa : ro - pb; b = dot(rd, oc); c = dot(oc, oc) - ra * ra; h = b * b - c; if (h > 0.0) { float t2 = -b - sqrt(h); if (t2 > 0.0) return t2; } }
  return -1.0;
}
bool prismHit(vec3 ro, vec3 rd, int k) {
  float tn = 0.0, tf = 1e9;
  for (int s = 0; s < 5; s++) {
    if (s >= uPrK[k]) break;
    vec3 n = uPrN[k * 5 + s]; vec2 iv = uPrI[k * 5 + s].xy; float o = dot(ro, n), d = dot(rd, n);
    if (abs(d) < 1e-6) { if (o < iv.x || o > iv.y) return false; continue; }
    float t0 = (iv.x - o) / d, t1 = (iv.y - o) / d; if (t0 > t1) { float tt = t0; t0 = t1; t1 = tt; }
    tn = max(tn, t0); tf = min(tf, t1); if (tn > tf) return false;
  }
  return tf > 0.0;
}
// 1 when something stands between p and the sun
float castShadow(vec3 p, vec3 n) {
  vec3 ro = p + n * 0.012 + uSun * 0.004;
  for (int i = 0; i < MAX_CAP; i++) { if (i >= uNCap) break; if (capHit(ro, uSun, uCapA[i].xyz, uCapB[i], uCapA[i].w) > 0.0) return 1.0; }
  for (int i = 0; i < MAX_SPH; i++) { if (i >= uNSph) break; vec3 oc = ro - uSph[i].xyz; float b = dot(oc, uSun), c = dot(oc, oc) - uSph[i].w * uSph[i].w;
    if (c > 0.0 && b < 0.0 && b * b - c > 0.0) return 1.0; }
  for (int i = 0; i < MAX_PRISM; i++) { if (i >= uNPr) break; if (prismHit(ro, uSun, i)) return 1.0; }
  // the ground: march toward the sun through the nested height maps, steps growing 22% each (12 cm .. 14 km)
  // bias grows with the texel size of the level being sampled (coarse levels would shadow themselves in stripes)
  if (uTerrain < 0.5) return 0.0;
  float t = max(0.03, hStep(p.xz) * 1.2);
  for (int i = 0; i < 64; i++) { vec3 q = ro + uSun * t; if (q.y < heightAt(q.xz) - 0.004 * t - hStep(q.xz) * 0.35) return 1.0; t = t * 1.22 + 0.02; if (t > 14000.0) break; }
  return 0.0;
}
`,Yt=`
${Ct}
varying vec3 vW; varying vec3 vN; varying vec3 vO;
void main() { vec3 w = position; w.y = heightAt(w.xz); vW = w; vO = w; vN = vec3(0, 1, 0); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,Zt=`
varying vec3 vW; varying vec3 vN; varying vec3 vO;
void main() {
  vec4 p = vec4(position, 1.0); vec3 n = normal; vO = position;
  #ifdef USE_INSTANCING
    p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
  #endif
  vec4 w = modelMatrix * p; vW = w.xyz; vN = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,ea=`
${Ct}
${Rt}
${Qt}
uniform float uId; uniform int uKind; uniform vec3 uCamPos; uniform float uPx; uniform float uMarks; uniform float uHaloAmt; uniform float uDust; uniform vec2 uDustC; uniform float uDustT;
varying vec3 vW; varying vec3 vN; varying vec3 vO;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;

// screen-round dots on the ground, world-locked; cells sized so neighbours sit ~7 px apart along the most foreshortened
// screen axis; Jinv maps a world xz offset to screen px
float dotsLevel(vec2 w, float s, float dens, mat2 Jinv, float rad) {
  vec2 c = floor(w / s); float cov = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 cc = c + vec2(float(i), float(j)); float keep = step(h12(cc * 1.731 + s * 7.17), dens);
    vec2 ctr = (cc + 0.15 + 0.7 * h22(cc + s * 13.1)) * s; float d = length(Jinv * (w - ctr));
    cov = max(cov, keep * (1.0 - smoothstep(rad - 0.6, rad + 0.6, d)));
  }
  return cov;
}
// short horizontal dashes (~6 px long), world-locked, round-ended
float ticksLevel(vec2 w, float s, float dens, mat2 Jinv) {
  vec2 c = floor(w / s); float cov = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 cc = c + vec2(float(i), float(j)); float keep = step(h12(cc * 2.913 + s * 3.3), dens);
    vec2 ctr = (cc + 0.15 + 0.7 * h22(cc * 1.37 + s * 5.9)) * s; vec2 d = Jinv * (w - ctr);
    float e = length(vec2(max(abs(d.x) - 2.6 * uPx, 0.0), d.y));
    cov = max(cov, keep * (1.0 - smoothstep(0.55 * uPx - 0.5, 0.55 * uPx + 0.5, e)));
  }
  return cov;
}
float ticks(vec2 w, float dens, mat2 Jinv, float fpMax) {
  float L = log2(max(fpMax * 14.0 * uPx, 1e-5)); float l0 = floor(L);
  return mix(ticksLevel(w, exp2(l0), dens, Jinv), ticksLevel(w, exp2(l0 + 1.0), dens, Jinv), smoothstep(0.2, 0.8, L - l0));
}
float vn3c(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = h12(i.xy + i.z * 17.0), b = h12(i.xy + vec2(1, 0) + i.z * 17.0), c = h12(i.xy + vec2(0, 1) + i.z * 17.0), d = h12(i.xy + vec2(1, 1) + i.z * 17.0);
  float e = h12(i.xy + (i.z + 1.0) * 17.0), f2 = h12(i.xy + vec2(1, 0) + (i.z + 1.0) * 17.0), g = h12(i.xy + vec2(0, 1) + (i.z + 1.0) * 17.0), h = h12(i.xy + vec2(1, 1) + (i.z + 1.0) * 17.0);
  return mix(mix(mix(a, b, f.x), mix(c, d, f.x), f.y), mix(mix(e, f2, f.x), mix(g, h, f.x), f.y), f.z); }
float isoAt(float f, float s, float gpx, float w) { float d = abs(fract(f / s + 0.5) - 0.5) * s / max(gpx, 1e-7); return 1.0 - smoothstep(w * 0.5 - 0.5, w * 0.5 + 0.5, d); }
float stipple(vec2 w, float dens, mat2 Jinv, float fpMax) {
  float L = log2(max(fpMax * 7.0 * uPx, 1e-5)); float l0 = floor(L);
  float a = dotsLevel(w, exp2(l0), dens, Jinv, 0.8 * uPx), b = dotsLevel(w, exp2(l0 + 1.0), dens, Jinv, 0.8 * uPx);
  return mix(a, b, smoothstep(0.2, 0.8, L - l0));
}
// iso-lines of a field f whose screen gradient is gpx (units of f per px): ~spacing px apart, width px wide
float isoLines(float f, float gpx, float spacing, float width) {
  float L = log2(max(spacing * gpx, 1e-6)); float l0 = floor(L), r = 0.0;
  for (int k = 0; k < 2; k++) { float df = exp2(l0 + float(k)); float d = abs(fract(f / df + 0.5) - 0.5) * df / max(gpx, 1e-7);
    float c = 1.0 - smoothstep(width * 0.5 - 0.5, width * 0.5 + 0.5, d); r += c * (k == 0 ? 1.0 - smoothstep(0.2, 0.8, L - l0) : smoothstep(0.2, 0.8, L - l0)); }
  return r;
}
// the Moebius way to draw a small crater: a "c" on the rim that faces the sun (its inner wall there is in shadow)
float cArcs(vec2 w, mat2 J, vec2 sunXZ) {
  float s = 3.0, cov = 0.0; vec2 c = floor(w / s);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 cc = c + vec2(float(i), float(j)); if (h12(cc * 3.17 + 1.3) > 0.6) continue;
    vec2 ctr = (cc + 0.2 + 0.6 * h22(cc * 1.9)) * s; float R = 0.16 + 0.75 * pow(h12(cc * 5.3), 2.0);
    vec2 d = w - ctr; float r = length(d); vec2 g = d / max(r, 1e-4);
    float gpx = length(vec2(dot(g, J[0]), dot(g, J[1])));                 // metres of radius per screen px
    float dpx = abs(r - R) / max(gpx, 1e-6); float facing = dot(g, sunXZ);
    float rpx = R / max(gpx, 1e-6);                                        // the crater's radius on screen
    cov = max(cov, (1.0 - smoothstep(0.5 * uPx - 0.5, 0.5 * uPx + 0.5, dpx)) * smoothstep(0.1, 0.55, facing) * smoothstep(2.5 * uPx, 6.0 * uPx, rpx));
  }
  return cov;
}

void main() {
  bool ground = uKind == 0;
  vec3 n = ground ? groundNormal(vW.xz) : normalize(vN);
  if (!ground && !gl_FrontFacing) n = -n;
  float ndl = dot(n, uSun);
  float sh = castShadow(vW, n);
  float lit = step(0.015, ndl) * (1.0 - sh);
  float depth = -(viewMatrix * vec4(vW, 1.0)).z;
  // the down-sun halo (opposition surge): the ground brightens toward the point opposite the sun, where every grain
  // hides its own shadow (Apollo 11 frames show it around the shadow's head); printed as less of the grey block
  vec3 V = normalize(uCamPos - vW); float g = acos(clamp(dot(V, uSun), -1.0, 1.0));
  float halo = (1.0 - smoothstep(0.035, 0.18, g + (vn2(vW.xz * 0.35) - 0.5) * 0.025)) * uHaloAmt;

  // derivatives (uniform control flow)
  vec3 dx = dFdx(vW), dy = dFdy(vW);
  mat2 J = mat2(dx.xz, dy.xz); mat2 Jinv = inverse(J);
  float fpMax = max(length(dx.xz), length(dy.xz));
  float hgx = dFdx(vW.y), hgy = dFdy(vW.y); float hgpx = length(vec2(hgx, hgy));
  float marks = 0.0;
  if (ground && uMarks > 0.5) {
    float near = smoothstep(2.5, 9.0, depth), far = 1.0 - smoothstep(140.0, 700.0, depth);
    // stipple toward the terminator (lit ground that barely catches the sun)
    float term = lit * (1.0 - smoothstep(0.015, 0.11, ndl));
    marks = max(marks, stipple(vW.xz, term * 0.85, Jinv, fpMax) * near * far);
    // contour hatching on steep walls in form shadow, near the terminator
    float steep = smoothstep(0.985, 0.955, n.y);
    float band = (1.0 - lit) * (1.0 - sh) * smoothstep(-0.32, -0.04, ndl) * steep;
    marks = max(marks, isoLines(vW.y, hgpx, 14.0 * uPx, 1.0 * uPx) * band * near * far);
    // little craters
    marks = max(marks, cArcs(vW.xz, J, normalize(uSun.xz)) * lit * near * (1.0 - smoothstep(90.0, 380.0, depth)));
    // Moebius's ground: short horizontal ticks in the middle distance, stipple on walls turned from the sun
    marks = max(marks, ticks(vW.xz, 0.38, Jinv, fpMax) * lit * smoothstep(9.0, 22.0, depth) * (1.0 - smoothstep(160.0, 520.0, depth)));
    float formSh = (1.0 - step(0.015, ndl)) * (1.0 - sh);
    marks = max(marks, stipple(vW.xz + 7.7, formSh * 0.55, Jinv, fpMax) * near * far);
    // strata on the far massifs: level lines on their steep lit faces (Moebius's horizontal rock strata, ~20 px)
    float massif = smoothstep(40.0, 120.0, vW.y + dot(vW.xz, vW.xz) / 3474800.0) * smoothstep(0.995, 0.96, n.y);
    marks = max(marks, isoLines(vW.y, hgpx, 20.0 * uPx, 1.0 * uPx) * massif * 0.55);
    // the descent engine's dust sheet: thin radial streaks racing outward, fast and flat (no air: nothing billows),
    // hiding the ground under a pale wash near the lander
    if (uDust > 0.0) {
      vec2 dv = vW.xz - uDustC; float r = length(dv); float ang = atan(dv.y, dv.x) / 6.2831853 * 140.0;
      float ga = length(vec2(dFdx(ang), dFdy(ang))); float ray = floor(ang + 0.5);
      float onRay = 1.0 - smoothstep(0.5 * uPx - 0.5, 0.5 * uPx + 0.5, abs(ang - ray) / max(ga, 1e-6));
      float dash = fract(r / (2.5 + 3.0 * h12(vec2(ray, 3.0))) - uDustT * (3.0 + 2.0 * h12(vec2(ray, 7.0))));
      float st = onRay * step(0.45, h12(vec2(ray, 1.0))) * step(dash, 0.55) * smoothstep(3.0, 6.0, r) * (1.0 - smoothstep(28.0, 60.0, r));
      marks = mix(marks, st, uDust);
      halo = max(halo, uDust * (1.0 - smoothstep(14.0, 50.0, r)));
    }
  }
  if (uKind == 1 && uMarks > 0.5) {
    // rocks: dense hatching in form shadow (~6 px), lines along a fixed direction in the rock's own space
    float f = dot(vO, normalize(vec3(0.7, 1.0, 0.25)));
    float gpx = length(vec2(dFdx(f), dFdy(f)));
    marks = max(marks, isoLines(f, gpx, 5.0 * uPx, 1.15 * uPx) * (1.0 - step(0.015, ndl)) * (1.0 - smoothstep(30.0, 120.0, depth)));
  }
  float paperHoles = 0.0;
  if (uKind == 2 && uId > 9.5 && uId < 10.5) {     // solar array blankets: the cell grid as paper hairlines
    float gx = length(vec2(dFdx(vO.x), dFdy(vO.x))), gy = length(vec2(dFdx(vO.y), dFdy(vO.y)));
    paperHoles = max(isoAt(vO.x + 2.8, 0.7, gx, 1.0 * uPx), isoAt(vO.y, 1.05, gy, 1.0 * uPx)) * (1.0 - smoothstep(0.35, 0.6, max(gx, gy) * 2.0));
  }
  float winHoles = 0.0;
  if (uKind == 2 && uId > 11.5 && uId < 12.5 && abs(n.y) < 0.5) {   // the city: windows as tiny paper cut-outs, ~1 in 3 lit
    vec2 side = normalize(vec2(-n.z, n.x)); float fy = vW.y / 3.7, fx = dot(vW.xz, side) / 3.3;
    float gy = length(vec2(dFdx(fy), dFdy(fy))), gx = length(vec2(dFdx(fx), dFdy(fx)));
    vec2 cell = floor(vec2(fx, fy)), f = fract(vec2(fx, fy));
    float lit = step(h12(cell * 1.37 + floor(vW.xz / 40.0) * 3.1), 0.3);
    float inWin = step(0.22, f.x) * step(f.x, 0.78) * step(0.3, f.y) * step(f.y, 0.85);
    float sizePx = 1.0 / max(gx, gy);                             // a window cell's size on screen
    winHoles = mix(0.3 * 0.31, lit * inWin, smoothstep(2.5, 6.0, sizePx)) * step(1.0, vW.y);
  }
  if (uKind == 2 && uId > 10.5 && uId < 11.5) {    // the truss: its lattice, two families of diagonals
    float f1 = vO.x + vO.y, f2 = vO.x - vO.y; float g1 = length(vec2(dFdx(f1), dFdy(f1))), g2 = length(vec2(dFdx(f2), dFdy(f2)));
    marks = max(isoAt(f1, 3.0, g1, 1.0 * uPx), isoAt(f2, 3.0, g2, 1.0 * uPx)) * 0.8 * (1.0 - smoothstep(0.4, 0.9, max(g1, g2)));
  }
  if (uKind == 2 && uMarks > 0.5) {
    float fade = 1.0 - smoothstep(60.0, 160.0, depth);
    if (uId > 3.5 && uId < 4.5) {          // panel seams on the ascent stage
      float gx = length(vec2(dFdx(vO.x), dFdy(vO.x))), gy = length(vec2(dFdx(vO.y), dFdy(vO.y)));
      marks = max(isoAt(vO.x + 0.45, 0.9, gx, 1.0 * uPx), isoAt(vO.y + 0.1, 0.62, gy, 1.0 * uPx)) * 0.8 * fade;
    }
    if (uId > 2.5 && uId < 3.5) {          // the foil's crinkles: a few wandering creases
      // one contour of a coarse field, drawn only in patches: a few long creases per face, not a map
      float fn = vn3c(vO * 1.7) * 0.75 + vn3c(vO * 4.3) * 0.25; float gn = length(vec2(dFdx(fn), dFdy(fn)));
      float d = abs(fn - 0.5) / max(gn, 1e-7);
      marks = (1.0 - smoothstep(0.5 * uPx - 0.5, 0.5 * uPx + 0.5, d)) * smoothstep(0.45, 0.7, vn3c(vO * 0.9 + 4.0)) * 0.8 * fade;
    }
  }
  o0 = vec4(uId / 255.0, lit > 0.5 ? 0.0 : 1.0, clamp(marks, 0.0, 1.0), ground ? halo : (uId > 9.5 && uId < 10.5 ? paperHoles : (uId > 11.5 && uId < 12.5 ? winHoles : halo * 0.6)));
  o1 = vec4(normalize((viewMatrix * vec4(n, 0.0)).xyz), depth);
}`;function Me(e,t=2){return new dt({glslVersion:Pt,vertexShader:t===0?Yt:Zt,fragmentShader:ea,uniforms:{..._,uId:{value:e},uKind:{value:t}},side:t===0?qt:Ft})}const ta=`
${Rt}
#define PI 3.14159265
#define NFL 12
uniform sampler2D t0; uniform sampler2D t1; uniform vec2 uRes; uniform float uPx;
uniform mat4 uCamWorld; uniform vec2 uTan;   // tan(half fov) x, y
uniform vec3 uSunP; uniform vec3 uEarth; uniform float uEarthR; uniform mat3 uEarthM; uniform float uEarthOn; uniform float uAtmo;
uniform sampler2D tWorld; uniform sampler2D tNyc; uniform vec4 uNycBox;
uniform vec3 uPaper; uniform vec3 uGrey; uniform vec3 uShadow; uniform vec3 uSky; uniform vec3 uSea; uniform vec3 uLand; uniform vec3 uFoil; uniform vec3 uDark; uniform vec3 uKey; uniform vec3 uKeyFar;
uniform vec3 uNight; uniform vec3 uMare; uniform vec3 uWarm; uniform vec3 uAtmoInk; uniform vec3 uSky2; uniform float uLights;
uniform vec3 uRed; uniform vec3 uNightSea; uniform vec3 uNightLand; uniform vec3 uNightCloud; uniform vec3 uNeuron[9];
uniform vec2 uOffGrey; uniform vec2 uOffShadow; uniform vec2 uOffSky; uniform vec2 uOffEarth; uniform vec2 uOffFoil; uniform vec2 uOffDark;
uniform float uLineW; uniform float uSeed; uniform float uEarthHalo;
uniform float uComic; uniform float uPrintIn; uniform vec3 uDisc; uniform float uLid; uniform float uComicMoon; uniform float uPrintMoon; uniform float uPrintBox; uniform sampler2D tComicSky; uniform float uComicSkyOn;   // the Act 3 handoff: comic look, print-in progress, the Moon's disc on screen (px)
uniform vec4 uFl[NFL]; uniform float uFlA[NFL]; uniform int uNFl; uniform vec4 uTrack; uniform float uTrackOn;
uniform float uSkyMode; uniform vec3 uDuskLow; uniform vec3 uCrescent; uniform float uCrescentR; uniform vec3 uUp; uniform vec3 uGrainUp;
varying vec2 vUv;

vec4 S0(vec2 px) { return texture2D(t0, (px + 0.5) / uRes); }
vec4 S1(vec2 px) { return texture2D(t1, (px + 0.5) / uRes); }
int idOf(vec4 a) { return int(a.r * 255.0 + 0.5); }
vec3 rayDir(vec2 px) { vec2 ndc = (px + 0.5) / uRes * 2.0 - 1.0; return normalize((uCamWorld * vec4(ndc.x * uTan.x, ndc.y * uTan.y, -1.0, 0.0)).xyz); }
vec3 viewPos(vec2 px, float d) { vec2 ndc = (px + 0.5) / uRes * 2.0 - 1.0; return vec3(ndc * uTan * d, -d); }
float fbm2(vec2 p) { float a = 0.0, w = 0.5; for (int i = 0; i < 4; i++) { a += w * vn2(p); p = p * 2.03 + 17.1; w *= 0.5; } return a; }
float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float n = dot(i, vec3(1.0, 57.0, 113.0));
  vec4 a = fract(sin(vec4(n, n + 1.0, n + 57.0, n + 58.0)) * 43758.5453); vec4 b = fract(sin(vec4(n + 113.0, n + 114.0, n + 170.0, n + 171.0)) * 43758.5453);
  return mix(mix(mix(a.x, a.y, f.x), mix(a.z, a.w, f.x), f.y), mix(mix(b.x, b.y, f.x), mix(b.z, b.w, f.x), f.y), f.z); }
float fbm3(vec3 p) { float a = 0.0, w = 0.5; for (int i = 0; i < 5; i++) { a += w * vn3(p); p = p * 2.07 + 3.1; w *= 0.5; } return a; }
// (the print-in's progress at this pixel: the Moon and the flight box can print on their own clocks (uPrintMoon,
// uPrintBox >= 0), so the floor's moon can hand over already printed while the sky prints in around it, and the box can
// print in once the dive arrives (T4, 2026-11-02); set in main from the pixel's own id)
float PIN = 1.0;
float gate(float th) { return step(th, PIN); }

// Earth as the sky shows it at this pixel: x = 1 inside the disc; y = day; z = cloud; w = land; lights = city lights
// (night side). Land and towns from Natural Earth (public domain): the world at 50m, New York's region at 10m.
vec4 earthAt(vec3 dir, out float edgePx, out float lights) {
  lights = 0.0; edgePx = 1e4;
  if (uEarthOn < 0.5) return vec4(0.0);
  float ca = dot(dir, uEarth); float ang = acos(clamp(ca, -1.0, 1.0));
  float pxPerRad = uRes.y * 0.5 / uTan.y;
  edgePx = (ang - uEarthR) * pxPerRad;
  if (ang > uEarthR) return vec4(0.0);
  // the hit point on the sphere seen within the cone of half-angle uEarthR
  vec3 e1 = normalize(cross(uEarth, abs(uEarth.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0))), e2 = cross(e1, uEarth);
  float sr = sin(uEarthR), cr = cos(uEarthR);
  // exact: ray-sphere with the sphere at distance 1/sin(R) (units of Earth radii)
  float D = 1.0 / sr; float b = D * ca; float h = b * b - (D * D - 1.0); float t = b - sqrt(max(h, 0.0));
  vec3 nrm = normalize(dir * t - uEarth * D);
  float day = step(0.0, dot(nrm, uSunP) + (fbm3(nrm * 40.0) - 0.5) * 0.012);
  vec3 g = uEarthM * nrm; float lat = asin(clamp(g.z, -1.0, 1.0)), lon = atan(g.y, g.x);
  vec4 wt = texture2D(tWorld, vec2(lon / (2.0 * PI) + 0.5, 0.5 - lat / PI));
  float land = wt.r; lights = wt.g;
  float ld = degrees(lon), la = degrees(lat);
  vec2 nb = vec2((ld - uNycBox.x) / (uNycBox.y - uNycBox.x), (uNycBox.w - la) / (uNycBox.w - uNycBox.z));
  float inNy = step(0.0, nb.x) * step(nb.x, 1.0) * step(0.0, nb.y) * step(nb.y, 1.0);
  if (inNy > 0.5) { vec4 nt = texture2D(tNyc, nb); float edge = smoothstep(0.0, 0.06, min(min(nb.x, 1.0 - nb.x), min(nb.y, 1.0 - nb.y)));
    land = mix(land, nt.r, edge); lights = mix(lights, nt.g, edge); }
  land = step(0.5, land);
  vec3 wq = g * 2.2 + vec3(fbm3(g * 3.0 + 1.0), fbm3(g * 3.0 + 7.0), fbm3(g * 3.0 + 3.0)) * 1.3;
  float cloud = step(0.53, fbm3(wq * vec3(2.0, 2.0, 3.6) + 9.0) + 0.06 * abs(g.z)) * (1.0 - inNy * 0.6);
  // city lights twinkle as specks at the town's density, cells ~1.5 km on the ground (lat/lon locked)
  vec2 cc = vec2(ld, la) / 0.006, ci = floor(cc), cf = fract(cc) - 0.2 - 0.6 * h22(ci + 3.3);
  float dotm = 1.0 - smoothstep(0.12, 0.2, length(cf));
  lights = smoothstep(0.12, 0.65, lights) * step(h12(ci + 7.1), lights * 1.3) * dotm * (1.0 - cloud * 0.8) * uLights;
  return vec4(1.0, day, cloud, land);
}

// keyblock lines: a boundary within half the line width (id change, a step in depth off the local surface, or a crease
// on hardware/rock)
float keyLine(vec2 px, out float dC) {
  vec4 a = S0(px), b = S1(px); int id = idOf(a); dC = b.w;
  vec3 pc = viewPos(px, max(b.w, 1e-3)); vec3 nc = b.xyz; float r = uLineW * 0.5; float hit = 0.0;
  for (int k = 0; k < 8; k++) {
    float an = float(k) * 0.78539816; vec2 o = vec2(cos(an), sin(an)) * r; vec2 q = px + o;
    vec4 a2 = S0(q), b2 = S1(q); int id2 = idOf(a2);
    if (id2 != id && !((id == 1 && id2 == 8) || (id == 8 && id2 == 1))) { hit = 1.0; break; }
    if (id == 0 || id == 8 || id2 == 8) continue;
    vec3 pn = viewPos(q, max(b2.w, 1e-3));
    if (abs(dot(pn - pc, nc)) > 0.009 * b.w + 0.015 && abs(b2.w - b.w) > 0.015 * b.w) { hit = 1.0; break; }
    if (id >= 2 && dot(nc, b2.xyz) < 0.86) { hit = 1.0; break; }
  }
  return hit;
}

// the coverage of one block at its registration offset
float cov(vec2 px, vec2 off, int which) {
  vec4 a = S0(px + off * uPx); int id = idOf(a); float shadow = step(0.3, a.g); float night = step(0.8, a.g); float halo = a.a;
  if (which == 0) return (id == 1 || id == 2 || id == 6 || id == 9 || id == 11) ? mix(1.0 - halo * 0.95, 1.0, shadow) : (id == 8 ? 1.0 : 0.0);   // grey (the globe's lit ground too)
  if (which == 1) return (id >= 1 && id != 7 && id != 8 && id != 12 && id != 13) ? shadow * (id == 3 ? 0.2 : 1.0) : (id == 8 ? shadow * (1.0 - night) : 0.0);  // shadow
  if (which == 2) return id == 3 ? 1.0 : 0.0;                                                          // foil
  if (which == 3) return (id == 5 || id == 7) ? 1.0 : (id == 10 ? 1.0 - halo * 0.85 : (id == 12 ? (shadow > 0.5 ? 1.0 : 0.74) * (1.0 - halo) : 0.0));   // dark (arrays minus their cells; the city minus its windows)
  if (which == 4) return id == 8 ? night : 0.0;                                                        // the Moon's night side
  if (which == 5) return id == 8 ? halo * (1.0 - night * 0.6) : 0.0;                                   // maria
  return 0.0;
}

// a light flash: paper carved out of the dark (x, y in screen units, y up, x scaled by aspect; kind 0 dot, 1 streak, 2 cloud)
float flash(vec2 sp, vec4 f, float ang) {
  vec2 d = sp - f.xy; float px = uRes.y * 0.5;
  if (f.z < 0.5) {      // a carved star: an irregular 4-6 point hole, 5-8 px (Hasui's stars), a bright point at its heart
    float r = (7.0 + 5.0 * fract(f.x * 13.7)) * uPx / px, a = atan(d.y, d.x), n = 4.0 + floor(fract(f.y * 7.3) * 3.0);
    float star = r * (0.42 + 0.58 * pow(abs(cos(a * n * 0.5 + f.x * 9.0)), 6.0)); return 1.0 - smoothstep(star * 0.8, star, length(d)); }
  if (f.z < 1.5) { vec2 dir = vec2(cos(ang), sin(ang)); float t = clamp(dot(d, dir) / f.w + 0.5, 0.0, 1.0); vec2 c = f.xy + dir * (t - 0.5) * f.w;
    float w = (2.3 * uPx / px) * (0.35 + 0.65 * sin(PI * t)); return 1.0 - smoothstep(w * 0.7, w, length(sp - c)); }
  float r = f.w; return (1.0 - smoothstep(r * 0.3, r, length(d * vec2(1.0, 1.4)))) * 0.55;
}

void main() {
  vec2 px = floor(vUv * uRes);
  vec2 sheet = px / uPx;                                    // the paper, in 1080p pixels
  float fib = h12(sheet * 1.37 + uSeed) - 0.5, mot = fbm2(sheet / 90.0) - 0.5;
  vec3 paper = uPaper * (1.0 + fib * 0.03 + mot * 0.025);
  vec3 col = paper;
  float speck = smoothstep(0.62, 0.97, h12(floor(sheet * 1.6) + 3.7)) * 0.55 + (vn2(sheet * 0.9) - 0.5) * 0.12;
  vec4 a0 = S0(px); int id0 = idOf(a0);
  PIN = (uPrintMoon >= 0.0 && id0 == 8) ? uPrintMoon : (uPrintBox >= 0.0 && (id0 == 5 || id0 == 6 || id0 == 15)) ? uPrintBox : uPrintIn;

  // blocks, light to dark (gated while a scene prints in)
  col *= mix(vec3(1.0), uGrey, clamp(cov(px, uOffGrey, 0) * (1.0 - speck * 0.25), 0.0, 1.0) * gate(0.12));
  col *= mix(vec3(1.0), uFoil, cov(px, uOffFoil, 2) * gate(0.25));
  { int idg = idOf(S0(px + uOffGrey * uPx));
    if (idg == 15) col *= mix(vec3(1.0), uRed, gate(0.12));                                   // the flight box's red anodizing
    if (idg >= 16 && idg <= 24) col *= mix(vec3(1.0), uNeuron[idg - 16], gate(0.12)); }      // each neuron its own colour
  col *= mix(vec3(1.0), uMare, cov(px, uOffDark, 5) * gate(0.62));
  // Earth (printed blocks) and the sky, at their offsets
  float skyCov = 0.0;
  {
    vec2 pe = px + uOffEarth * uPx; float ePx, li; vec4 e = earthAt(rayDir(pe), ePx, li);
    bool skyE = idOf(S0(pe)) == 0;
    if (skyE && e.x > 0.5) {
      float sea = e.y * (1.0 - e.z) * (1.0 - e.w), land = e.y * (1.0 - e.z) * e.w;
      col *= mix(vec3(1.0), uSea, sea); col *= mix(vec3(1.0), uLand, land);
      // the night side has its own blocks (deep sea, dark land, slate clouds), so the globe stays whole against space;
      // the towns are holes in them, printed warm
      float n = 1.0 - e.y;
      vec3 nInk = e.z > 0.5 ? uNightCloud : (e.w > 0.5 ? uNightLand : uNightSea);
      col *= mix(vec3(1.0), nInk, n * (1.0 - li));
      col *= mix(vec3(1.0), uWarm, n * li);
    }
    vec2 ps = px + uOffSky * uPx; float sPx, liS; vec3 d = rayDir(ps); vec4 es = earthAt(d, sPx, liS); vec4 aS = S0(ps);
    if (idOf(aS) == 0) {
      // the sky's grain runs vertical against the local up (the site's y on the Moon, the zenith on Earth)
      vec3 gU = uGrainUp, g1 = normalize(cross(gU, abs(gU.z) < 0.9 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0))), g2 = cross(gU, g1);
      float az = atan(dot(d, g1), dot(d, g2)), el = asin(clamp(dot(d, gU), -1.0, 1.0));
      float wav = fbm2(vec2(az * 18.0, el * 9.0)) * 1.6; float grain = smoothstep(0.35, 0.75, fbm2(vec2(az * 230.0 + wav * 6.0, el * 16.0)));
      float c = 1.0;
      if (es.x > 0.5) c = 0.0;                                             // Earth is a hole in the sky (its night side has its own inks)
      // the halo: the printer wiped the sky's ink thinner around Earth (out to ~2.4 radii)
      float rpx = uEarthR * uRes.y * 0.5 / uTan.y;
      float hr = clamp(sPx / max(rpx, 1.0) / 2.4, 0.0, 1.0);
      c *= 1.0 - uEarthHalo * (1.0 - smoothstep(0.0, 1.0, hr)) * step(0.0, sPx) * step(rpx, 400.0);
      // the air at Earth's edge: a thin band of pale blue where its limb meets space
      float atm = uAtmo * uRes.y * 0.5 / uTan.y; float inAtm = step(0.0, sPx) * (1.0 - smoothstep(atm * 0.4, atm, sPx)) * step(1.5, atm) * (1.0 - uSkyMode);
      if (uSkyMode > 0.0) {
        // dusk from inside the air: a broad bokashi, palest low toward the set sun, deep Prussian overhead
        // (measured against the local vertical where you are: on Earth that isn't the site frame's y)
        vec3 sh = normalize(uSunP - uUp * dot(uSunP, uUp)); float toward = 0.5 + 0.5 * dot(normalize(d - uUp * dot(d, uUp)), sh);
        float elL = asin(clamp(dot(d, uUp), -1.0, 1.0));
        float low = (1.0 - smoothstep(0.0, 0.2 + 0.14 * toward + (vn2(vec2(az * 3.0, 1.0)) - 0.5) * 0.05, elL)) * step(-0.004, elL) * (es.x > 0.5 ? 0.0 : 1.0);
        col *= mix(vec3(1.0), uDuskLow, low * (0.2 + 0.8 * toward) * uSkyMode);
        c *= 1.0 - low * (0.35 + 0.6 * toward) * uSkyMode;
        // the crescent: the Moon, low in the west, its lit side toward the sun
        float cm = acos(clamp(dot(d, uCrescent), -1.0, 1.0));
        if (cm < uCrescentR) { vec3 m1 = normalize(cross(uCrescent, vec3(0.0, 1.0, 0.0))), m2 = cross(m1, uCrescent); vec2 q = vec2(dot(d, m1), dot(d, m2)) / sin(uCrescentR);
          vec3 mn = q.x * m1 + q.y * m2 - sqrt(max(0.0, 1.0 - dot(q, q))) * uCrescent; c = dot(mn, uSunP) > 0.0 ? mix(c, 0.0, uSkyMode) : c * mix(1.0, 0.8, uSkyMode); }
        c *= 1.0 - 0.18 * uSkyMode * (1.0 - smoothstep(uCrescentR, uCrescentR * 3.0, cm));
      }
      c *= 0.97 + 0.03 * grain + (h12(sheet * 2.1) - 0.5) * 0.02;
      float top = 1.0 - smoothstep(0.025, 0.06 + (vn2(vec2(sheet.x / 140.0, 2.0)) - 0.5) * 0.02, 1.0 - (px.y + 0.5) / uRes.y);
      col *= mix(vec3(1.0), uSky2, top);
      skyCov = clamp(c * (1.0 - inAtm * 0.75), 0.0, 1.0);
      col *= mix(vec3(1.0), uSky, skyCov);
      col *= mix(vec3(1.0), uAtmoInk, inAtm * 0.8);
    }
  }
  col *= mix(vec3(1.0), uNight, cov(px, uOffSky, 4) * gate(0.45));
  col *= mix(vec3(1.0), uDark, cov(px, uOffDark, 3) * gate(0.5));
  if (id0 == 12) col *= mix(vec3(1.0), uWarm, a0.a * gate(0.5));   // lit windows: warm paper
  if (id0 == 13) col *= uWarm;                                      // the boardroom, lit
  if (id0 == 14) col *= mix(vec3(1.0), uSky, 0.93);                  // the city's land at night: Earth's own night ink
  float sgrain = smoothstep(0.3, 0.8, fbm2(vec2(sheet.x / 5.0 + fbm2(sheet / 60.0) * 4.0, sheet.y / 38.0)));
  // (Brainbow neurons take the shadow block lightly: their colour is the point)
  float shK = (id0 >= 16 && id0 <= 24) ? 0.4 : 1.0;
  col *= mix(vec3(1.0), uShadow, clamp(cov(px, uOffShadow, 1) * (0.97 + 0.03 * sgrain) * (1.0 - speck * 0.15), 0.0, 1.0) * gate(0.7) * shK);

  // keyblock: lines + carved marks, one transparent dark ink, lighter in the distance
  float dC; float line = keyLine(px, dC);
  float marks = a0.b;
  float ePx, li0; vec4 e0 = earthAt(rayDir(px), ePx, li0);
  float rpx0 = uEarthR * uRes.y * 0.5 / uTan.y;
  float earthLine = (id0 == 0 && rpx0 < 900.0) ? (1.0 - smoothstep(uLineW * 0.5 - 0.5, uLineW * 0.5 + 0.5, abs(ePx))) : 0.0;
  float far = smoothstep(250.0, 6000.0, dC) * step(0.5, float(id0)) * (id0 == 8 ? 0.0 : 1.0);
  vec3 key = mix(uKey, uKeyFar, far);
  float k = clamp(max(max(line * (1.0 - far * 0.35), marks), earthLine * 0.8), 0.0, 1.0) * gate(0.85);
  if ((id0 >= 16 && id0 <= 24) || id0 == 3) k *= 0.3;   // (a neuron's fine branches and the ray's track are a pixel or two wide: a full keyline would ink them out)
  col *= mix(vec3(1.0), key, k);

  // light flashes: paper carved out of the dark (log 1), and the one that stays
  vec2 sp = ((px + 0.5) / uRes * 2.0 - 1.0) * vec2(uRes.x / uRes.y, 1.0);
  float fl = 0.0;
  for (int i = 0; i < NFL; i++) { if (i >= uNFl) break; fl = max(fl, flash(sp, uFl[i], uFlA[i])); }
  if (uTrackOn > 0.0) { vec2 a = uTrack.xy, b = mix(uTrack.xy, uTrack.zw, uTrackOn); vec2 ab = b - a; float t = clamp(dot(sp - a, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0);
    fl = max(fl, 1.0 - smoothstep(1.2 * uPx / (uRes.y * 0.5), 2.0 * uPx / (uRes.y * 0.5), length(sp - a - ab * t))); }
  col = mix(col, paper, fl);

  // the handoff from Act 3: its printed moon (flat white disc, pale blue maria, a blue halo to ~1.95 radii, deep blue
  // beyond), replaced block by block as the act's own inks print in
  if (uComic > 0.5) {
    float r = length(px + 0.5 - uDisc.xy) / max(uDisc.z, 1.0);
    if (id0 == 0 && uPrintIn < 0.33) col = (uPrintIn < 0.15 && r < 1.95) ? vec3(0.051, 0.337, 0.745) : vec3(0.024, 0.263, 0.627);
    // (T4 A: the floor's own last frame, so the sky the Moon hands over in is the floor's exactly; it prints over in one)
    if (uComicSkyOn > 0.5 && id0 == 0 && uPrintIn < 0.33) col = texture2D(tComicSky, (px + 0.5) / uRes).rgb;
    if (id0 == 8 && uPrintIn < 0.45 && uComicMoon > 0.5) col = a0.a > 0.5 ? vec3(0.831, 0.902, 0.988) : vec3(0.992);
  }
  // eyelids: a blink closes from the top and bottom edges toward the middle (uLid 1 open, 0 shut)
  if (uLid < 1.0) { float ny = abs((px.y + 0.5) / uRes.y * 2.0 - 1.0); float lidEdge = uLid * (1.0 + 0.04 * sin(sheet.x / 160.0));
    col = mix(col, paper * uSky, smoothstep(lidEdge - 0.004, lidEdge, ny)); }
  gl_FragColor = vec4(col, 1.0);
}`,aa=`
uniform sampler2D tSrc; uniform vec2 uSrc; uniform float uK; varying vec2 vUv;
void main() {
  vec2 base = floor(vUv * uSrc / uK) * uK; vec3 c = vec3(0.0);
  for (float j = 0.0; j < 4.0; j++) for (float i = 0.0; i < 4.0; i++) { if (i >= uK || j >= uK) continue; c += texture2D(tSrc, (base + vec2(i, j) + 0.5) / uSrc).rgb; }
  gl_FragColor = vec4(c / (uK * uK), 1.0);
}`,oa=[15222682,3523816,10147914,16743018,10514672,15749194,4183728,16163016,5939455],B=e=>new c((e>>16&255)/255,(e>>8&255)/255,(e&255)/255),j=(e,t)=>new c(e.x/t.x,e.y/t.y,e.z/t.z);function na(e){const t=B(e.paper),a=B(e.grey);return{uPaper:t,uGrey:j(a,t),uShadow:j(B(e.shadow),a),uSky:j(B(e.sky),t),uSea:j(B(e.sea),t),uLand:j(B(e.land),t),uFoil:j(B(e.foil),t),uDark:j(B(e.dark),t),uNight:j(B(e.night??e.sky),a),uMare:j(B(e.mare??e.grey),a),uWarm:j(B(e.warm??15254138),t),uAtmoInk:j(B(e.atmo??10273766),t),uDuskLow:j(B(e.duskLow??e.paper),t),uRed:j(B(e.red??13120058),t),uNightSea:j(B(e.nightSea??1919628),t),uNightLand:j(B(e.nightLand??2902590),t),uNightCloud:j(B(e.nightCloud??5662863),t),uNeuron:(e.neurons??oa).map(i=>j(B(i),t)),uKey:B(e.key),uKeyFar:B(e.keyFar),uSky2:B(e.sky2??13684950)}}function ra(e,{world:t=null,nyc:a=null}={}){const i=new it(1,1,{count:2,type:Mt,minFilter:Ke,magFilter:Ke,depthBuffer:!0}),n=new it(1,1,{type:Nt,minFilter:Ke,magFilter:Ke,depthBuffer:!1}),s=(b,I)=>{const w=new W(new Oe(2,2),new dt({vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:b,uniforms:I,depthTest:!1,depthWrite:!1})),l=new Te;return l.add(w),{s:l,U:w.material.uniforms}},o=()=>new c,v=()=>new oe,h=new Ot(new Uint8Array(4),1,1);h.needsUpdate=!0;const r=s(ta,{t0:{value:i.textures[0]},t1:{value:i.textures[1]},uRes:{value:v()},uPx:{value:1},uCamWorld:{value:new le},uTan:{value:v()},uSunP:{value:o()},uEarth:{value:o()},uEarthR:{value:.0166},uEarthM:{value:new St},uEarthOn:{value:1},uAtmo:{value:0},uEarthHalo:{value:.09},tWorld:{value:t??h},tNyc:{value:a??h},uNycBox:{value:new Je(-76.6,-71.4,38.6,42.8)},uPaper:{value:o()},uGrey:{value:o()},uShadow:{value:o()},uSky:{value:o()},uSea:{value:o()},uLand:{value:o()},uFoil:{value:o()},uDark:{value:o()},uKey:{value:o()},uKeyFar:{value:o()},uNight:{value:o()},uMare:{value:o()},uWarm:{value:o()},uAtmoInk:{value:o()},uDuskLow:{value:o()},uRed:{value:o()},uNightSea:{value:o()},uNightLand:{value:o()},uNightCloud:{value:o()},uNeuron:{value:Array.from({length:9},()=>new c)},uOffGrey:{value:new oe(.8,-.4)},uOffShadow:{value:new oe(-.9,.6)},uOffSky:{value:new oe(.3,.6)},uOffEarth:{value:new oe(-.4,-.3)},uOffFoil:{value:new oe(1,-.7)},uOffDark:{value:new oe(-.3,.5)},uLineW:{value:1.3},uSeed:{value:.37},uSky2:{value:new c(.82,.82,.84)},uComic:{value:0},uPrintIn:{value:1},uDisc:{value:o()},uLid:{value:1},uComicMoon:{value:1},uPrintMoon:{value:-1},uPrintBox:{value:-1},tComicSky:{value:null},uComicSkyOn:{value:0},uFl:{value:Array.from({length:12},()=>new Je)},uFlA:{value:new Array(12).fill(0)},uNFl:{value:0},uTrack:{value:new Je},uTrackOn:{value:0},uLights:{value:1},uSkyMode:{value:0},uCrescent:{value:o()},uCrescentR:{value:0},uUp:{value:new c(0,1,0)},uGrainUp:{value:new c(0,1,0)}}),p=s(aa,{tSrc:{value:n.texture},uSrc:{value:v()},uK:{value:2}}),x=new zt(-1,1,1,-1,0,1);let g=2;return{U:r.U,get scale(){return g},setSize(b,I,w=2){g=w;const l=Math.round(b*w),d=Math.round(I*w);i.setSize(l,d),n.setSize(l,d),r.U.uRes.value.set(l,d),r.U.uPx.value=d/1080,r.U.uLineW.value=1.5*d/1080,_.uPx.value=d/1080,p.U.uSrc.value.set(l,d),p.U.uK.value=w},setInks(b){for(const[I,w]of Object.entries(b))Array.isArray(w)?w.forEach((l,d)=>r.U[I].value[d].copy(l)):r.U[I].value.copy(w)},render(b,I=null,w=null){const l=w??b[b.length-1].camera;l.updateMatrixWorld(),_.uCamPos.value.setFromMatrixPosition(l.matrixWorld),r.U.uCamWorld.value.copy(l.matrixWorld);const d=Math.tan(Ae.degToRad(l.fov)/2);r.U.uTan.value.set(d*l.aspect,d),r.U.uSunP.value.copy(_.uSun.value);const y=e.autoClear;e.autoClear=!1,e.setRenderTarget(i),e.setClearColor(0,0),e.clear(!0,!0,!0),b.forEach((R,k)=>{k>0&&e.clearDepth(),R.before&&R.before(),e.render(R.scene,R.camera)}),e.setRenderTarget(g===1?I:n),e.render(r.s,x),g!==1&&(e.setRenderTarget(I),e.render(p.s,x)),e.setRenderTarget(null),e.autoClear=y}}}function sa({capsules:e=[],spheres:t=[],prisms:a=[]}){e.slice(0,De).forEach((i,n)=>{_.uCapA.value[n].set(i[0],i[1],i[2],i[6]),_.uCapB.value[n].set(i[3],i[4],i[5])}),_.uNCap.value=Math.min(e.length,De),t.slice(0,Qe).forEach((i,n)=>_.uSph.value[n].set(i[0],i[1],i[2],i[3])),_.uNSph.value=Math.min(t.length,Qe),a.slice(0,Le).forEach((i,n)=>{i.slice(0,5).forEach((s,o)=>{_.uPrN.value[n*5+o].set(s[0],s[1],s[2]).normalize(),_.uPrI.value[n*5+o].set(s[3],s[4],0,0)}),_.uPrK.value[n]=Math.min(i.length,5)}),_.uNPr.value=Math.min(a.length,Le)}const ge=1737400,he=6371e3,ia=3844e5,Y=Ae.degToRad,It=(e,t)=>new c(Math.sin(Y(e))*Math.cos(Y(t)),Math.sin(Y(t)),-Math.cos(Y(e))*Math.cos(Y(t))),$=It(192,6.5),He=It(-14,12),se=new c(0,-ge,0),te=se.clone().addScaledVector(He,ia),Ye={lat:40.758,lon:-73.979},qe={lat:40.3,lon:-66.2,alt:41e4},Lt=(e,t)=>new c(Math.cos(Y(e))*Math.cos(Y(t)),Math.cos(Y(e))*Math.sin(Y(t)),Math.sin(Y(e)));function la(){const e=He.clone().negate(),t=$.dot(e),a=Math.sin(Y(-6)),n=(Math.sin(Y(12))-t*a)/(1-t*t),s=a-t*n,o=$.clone().multiplyScalar(s).addScaledVector(e,n),v=Math.sqrt(Math.max(0,1-o.lengthSq())),h=new c().crossVectors($,e).normalize(),r=[1,-1].map(k=>{const M=o.clone().addScaledVector(h,k*v).normalize(),S=$.clone().addScaledVector(M,-M.dot($)).normalize(),O=Y(255),N=S.clone().multiplyScalar(Math.cos(O)).addScaledVector(new c().crossVectors(M,S),Math.sin(O)).normalize(),X=new c().crossVectors(N,M),f=e.clone().addScaledVector(M,-M.dot(e)).normalize(),m=(Math.atan2(f.dot(X),f.dot(N))*180/Math.PI+360)%360;return{n:M,N,moonAz:m}}),{n:p,N:x,moonAz:g}=r.reduce((k,M)=>Math.abs(M.moonAz-235)<Math.abs(k.moonAz-235)?M:k),b=Y(Ye.lat),I=Y(Ye.lon),w=p.clone().multiplyScalar(Math.sin(b)).addScaledVector(x,Math.cos(b)).normalize(),l=p.clone().addScaledVector(w,-Math.sin(b)).divideScalar(Math.cos(b)),d=l.clone().multiplyScalar(Math.cos(I)).addScaledVector(new c().crossVectors(w,l),-Math.sin(I)).normalize(),y=new c().crossVectors(w,d);return{M:new St().set(d.x,y.x,w.x,d.y,y.y,w.y,d.z,y.z,w.z),moonAz:g}}const et=la(),Tt=(e,t,a=0)=>Lt(e,t).applyMatrix3(et.M).multiplyScalar(he+a).add(te),ca=(e,t)=>Lt(e,t).applyMatrix3(et.M);function ua(e,t){const a=ca(e,t),i=new c(0,0,1).applyMatrix3(et.M),n=new c().crossVectors(i,a).normalize(),s=new c().crossVectors(a,n);return{up:a,east:n,north:s}}const Fe=Tt(qe.lat,qe.lon,qe.alt);Tt(Ye.lat,Ye.lon,0);const Pe=(()=>{const{up:e,east:t,north:a}=ua(qe.lat,qe.lon),n=t.clone().multiplyScalar(Math.cos(Ae.degToRad(35))).addScaledVector(a,Math.sin(Ae.degToRad(35))).normalize().clone().negate(),s=e.clone(),o=new c().crossVectors(s,n).normalize();return{x:o,y:s,z:n,m:new le().makeBasis(o,s,n)}})(),vt=e=>Fe.clone().addScaledVector(Pe.x,e.x).addScaledVector(Pe.y,e.y).addScaledVector(Pe.z,e.z),da=8,fa=`
uniform vec3 uCamRel; uniform mat4 uCamWorld; uniform vec2 uTan; uniform vec3 uSun; uniform vec3 uE; uniform vec3 uRight0; uniform vec3 uUp0; uniform float uViewH;
uniform mat4 uViewM;
varying vec2 vNdc;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
vec3 h33(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float h13(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
// one scale of craters: the slope (tangent-plane gradient of height) at n
vec3 craters(vec3 n, float f) {
  vec3 p = n * f, c = floor(p), grad = vec3(0.0);
  for (int k = -1; k <= 1; k++) for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec3 cc = c + vec3(float(i), float(j), float(k)); vec3 h = h33(cc);
    if (h.z > 0.7) continue;
    vec3 fp = cc + 0.2 + 0.6 * h33(cc + 17.0);
    float rad = 0.1 + 0.32 * h.x * h.x;
    vec3 dv = p - fp; dv -= n * dot(dv, n); float r = length(dv) / rad;
    if (r > 2.6 || r < 1e-4) continue;
    float age = 0.35 + 0.65 * h.y;                                  // fresh 1 .. old 0.35
    float s = r < 1.0 ? 0.96 * r : -0.24 * pow(r, -4.0) * 0.5;      // bowl slope rises to ~44 deg at the rim; the rim falls away outside
    grad += age * s * (dv / (r * rad));
  }
  return grad;
}
void main() {
  vec3 d = normalize((uCamWorld * vec4(vNdc.x * uTan.x, vNdc.y * uTan.y, -1.0, 0.0)).xyz);
  // ray-sphere in Moon radii (stable at any distance)
  float b = dot(uCamRel, d), c = dot(uCamRel, uCamRel) - 1.0, h = b * b - c;
  if (h < 0.0) discard;
  float tHit = -b - sqrt(h); if (tHit < 0.0) discard;
  vec3 n0 = normalize(uCamRel + d * tHit);
  // detail by scale: each crater scale only where its cells are 6+ px (fwidth of the normal ~ radians per pixel)
  float fw = max(length(fwidth(n0)), 1e-7);
  vec3 grad = vec3(0.0); float f = 6.0;
  for (int o = 0; o < 9; o++) {
    float cellPx = (1.0 / f) / fw; float w = smoothstep(6.0, 18.0, cellPx) * (1.0 - smoothstep(1400.0, 2600.0, cellPx));
    if (w > 0.002) grad += craters(n0, f) * w;
    f *= 2.2;
  }
  // under the landing area's own ground (its 16 km disc) the globe stays plain, so nothing shows through at its edge
  float site = smoothstep(0.0084, 0.0094, acos(clamp(n0.y, -1.0, 1.0)));
  vec3 n = normalize(n0 - grad * 0.9 * site);
  float ndl0 = dot(n0, uSun), ndl = dot(n, uSun);
  float band = ndl0 < -0.004 ? 1.0 : (ndl < 0.02 ? 0.6 : 0.0);
  // earthshine: the night side is lit faintly from Earth, so its craters still show: their walls turned from Earth carve
  // as keyblock marks (the ashen glow Leonardo drew)
  float es = band > 0.9 ? step(dot(n, uE), 0.03) * step(0.0, dot(n0, uE)) * 0.55 : 0.0;
  // maria: Act 3's blobs, seen from Earth, on the near side
  vec2 q = vec2(dot(n0, uRight0), dot(n0, uUp0)); float near = step(0.0, dot(n0, uE));
  q += 0.035 * vec2(sin(q.y * 13.0), sin(q.x * 11.0)) + 0.012 * vec2(sin(q.y * 41.0 + 1.3), sin(q.x * 37.0 + 2.1));
  float m = 0.0;
  m = max(m, step(length((q - vec2(0.30, 0.34)) * vec2(1.0, 1.25)), 0.25));
  m = max(m, step(length((q - vec2(-0.16, 0.30)) * vec2(1.2, 1.0)), 0.15));
  m = max(m, step(length((q - vec2(-0.30, 0.04)) * vec2(1.0, 1.4)), 0.17));
  m = max(m, step(length((q - vec2(0.55, -0.05)) * vec2(1.8, 0.9)), 0.22));
  m = max(m, step(length((q - vec2(0.12, -0.42)) * vec2(1.3, 1.0)), 0.14));
  m = max(m, step(length((q - vec2(-0.06, 0.02)) * vec2(1.0, 1.0)), 0.07));
  m *= near;
  vec3 wp = uCamRel + d * tHit;                                   // in Moon radii, relative to the camera's origin
  float depth = tHit * ${ge.toFixed(1)} * dot(d, normalize((uCamWorld * vec4(0.0, 0.0, -1.0, 0.0)).xyz));
  o0 = vec4(${da}.0 / 255.0, band, es, m);
  o1 = vec4(normalize((uViewM * vec4(n0, 0.0)).xyz), abs(depth));
}`;function pa(){const e=new dt({glslVersion:Pt,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vNdc; void main(){ vNdc = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:fa,uniforms:{uCamRel:{value:new c},uCamWorld:{value:new le},uTan:{value:new oe},uSun:{value:new c},uE:{value:He.clone()},uRight0:{value:new c(1,0,0)},uUp0:{value:new c(0,1,0)},uViewH:{value:1080},uViewM:{value:new le}}}),t=new W(new Oe(2,2),e);t.frustumCulled=!1;const a=new Te;a.add(t);const i=new zt(-1,1,1,-1,0,1);return{scene:a,cam:i,U:e.uniforms,sync(n,s,o){n.updateMatrixWorld(),this.U.uCamRel.value.copy(n.position).sub(se).divideScalar(ge),this.U.uCamWorld.value.copy(n.matrixWorld),this.U.uViewM.value.copy(n.matrixWorldInverse);const v=Math.tan(Ae.degToRad(n.fov)/2);this.U.uTan.value.set(v*n.aspect,v),this.U.uSun.value.copy(s),o&&(this.U.uRight0.value.copy(o.right0),this.U.uUp0.value.copy(o.up0))}}}const ha=new c(-.45,.78,.43).normalize();function ma(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let a=t;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}function Ce(e,t,a,i=7){const n=new Dt(e,!1,"centripetal"),s=Math.max(4,e.length*3),o=new Wt(n,s,1,i,!1),v=o.attributes.position;for(let h=0;h<=s;h++){const r=n.getPointAt(h/s),p=t+(a-t)*(h/s);for(let x=0;x<=i;x++){const g=h*(i+1)+x,b=new c().fromBufferAttribute(v,g).sub(r).multiplyScalar(p).add(r);v.setXYZ(g,b.x,b.y,b.z)}}return o.computeVertexNormals(),{g:o,curve:n}}function Re(e,t,a,i,n=4,s=.28,o=null){const v=[t.clone()],h=a.clone().normalize(),r=t.clone();for(let p=0;p<i;p+=n)h.add(new c(e()-.5,e()-.5,e()-.5).multiplyScalar(s)),o&&h.addScaledVector(o,.06),h.normalize(),r.addScaledVector(h,n),v.push(r.clone());return v}function va(){const e=ma(21),t=[],a=[],i=new Te;let n=-1;const s=new c(0,1,0),o=[[-34,-18,-10],[6,-26,14],[40,-14,-22],[-8,4,-38],[26,18,20],[-46,22,18],[58,30,-6],[-20,-40,30],[14,-6,-60]];for(const[f,m,z]of o){n++,t[n]=[];const A=new c(f,m,z),L=4.2+e()*2.4,u=new Ie(L,18,14);u.scale(1,1.35,1),u.translate(f,m,z),t[n].push(u);const E=Re(e,A.clone().add(new c(0,L*1.2,0)),new c((e()-.5)*.2,1,(e()-.5)*.2),70+e()*30,4,.16,s),q=Ce(E,1.5,.6);t[n].push(q.g),a.push([q.curve,.9,1.6,n]);for(let G=0;G<4;G++){const Q=q.curve.getPointAt(.25+G*.17),H=new c(e()-.5,.35,e()-.5),ae=Re(e,Q,H,22+e()*16,3.5,.3),ce=Ce(ae,.6,.3,6);t[n].push(ce.g),a.push([ce.curve,.3,1.5,n])}const V=E[E.length-1];for(let G=0;G<4;G++){const Q=Re(e,V,new c(e()-.5,.6,e()-.5),20+e()*14,3.5,.35),H=Ce(Q,.55,.28,6);t[n].push(H.g),a.push([H.curve,.28,1.4,n])}for(let G=0;G<5;G++){const Q=G/5*Math.PI*2+e(),H=new c(Math.cos(Q),-.45-e()*.3,Math.sin(Q)),ae=Re(e,A.clone().add(new c(0,-L*.6,0)),H,26+e()*18,3.5,.3),ce=Ce(ae,.95,.4,6);t[n].push(ce.g),a.push([ce.curve,.55,1.5,n]);const Ee=Re(e,ce.curve.getPointAt(.55),H.clone().add(new c(e()-.5,-.2,e()-.5)),16+e()*10,3,.35),pe=Ce(Ee,.42,.25,6);t[n].push(pe.g),a.push([pe.curve,.35,1.3,n])}const U=Re(e,A.clone().add(new c(0,-L*1.3,0)),new c((e()-.5)*.1,-1,(e()-.5)*.1),70,5,.08);t[n].push(Ce(U,.4,.32,5).g)}t.forEach((f,m)=>{const z=new W(Vt(f.map(A=>A.index?A.toNonIndexed():A)),Me(P.neuron+m,1));z.frustumCulled=!1,i.add(z)});const v=[],h=[];for(const[f,m,z,A]of a){const L=f.getLength();for(let u=2;u<L;u+=z*(.7+e()*.6)){const E=f.getPointAt(u/L),q=f.getTangentAt(u/L),V=new c(e()-.5,e()-.5,e()-.5).projectOnPlane(q).normalize();v.push(E.clone().addScaledVector(V,m+.9)),h.push(A)}}const r=new le,p=new Ie(.36,8,6);t.forEach((f,m)=>{const z=v.filter((L,u)=>h[u]===m),A=new nt(p,Me(P.neuron+m,1),z.length);A.frustumCulled=!1,z.forEach((L,u)=>A.setMatrixAt(u,r.makeTranslation(L.x,L.y,L.z))),A.userData.spines=!0,i.add(A)});const x=new c(-97.4,58,-29.7),g=new c(98.2,-47.6,41.4),b=g.clone().sub(x),I=b.length(),w=b.clone().normalize(),l=new W(new ne(.32,.32,1,8,1),Me(P.foil,2));l.frustumCulled=!1,i.add(l);const d=[];for(let f=0;f<260;f++){const m=e(),z=new c(e()-.5,e()-.5,e()-.5).projectOnPlane(w).normalize(),A=.6+Math.pow(e(),3)*6;d.push({s:m,o:z,len:A,a:x.clone().addScaledVector(w,m*I)})}const y=new nt(new ne(.08,.08,1,4,1),Me(P.foil,2),d.length);y.frustumCulled=!1,i.add(y);const R=v.map((f,m)=>{const z=f.clone().sub(x).dot(w),A=f.clone().sub(x).addScaledVector(w,-z).length();return{i:m,t:z/I,d:A,h:f}}).filter(f=>f.d<1.1&&f.t>0&&f.t<1),k=new nt(new Ie(.62,12,10),Me(P.panel,2),Math.max(1,R.length));k.count=R.length,k.frustumCulled=!1,i.add(k);const M=new c(0,1,0),S=new fe,O=new c;function N(f,m=1,{hair:z=m,hit:A=m*1.5}={}){const L=I*f;S.setFromUnitVectors(M,w),l.position.copy(x).addScaledVector(w,L/2),l.quaternion.copy(S),l.scale.set(m,Math.max(.001,L),m),l.visible=f>0,d.forEach((u,E)=>{const q=u.s<=f?1:0,V=new fe().setFromUnitVectors(M,u.o);r.compose(u.a.clone().addScaledVector(u.o,u.len*z/2),V,O.set(m,q?u.len*z:1e-4,m)),y.setMatrixAt(E,r)}),y.instanceMatrix.needsUpdate=!0,R.forEach((u,E)=>{r.compose(u.h,S.identity(),O.setScalar(u.t<=f?A:1e-4)),k.setMatrixAt(E,r)}),k.instanceMatrix.needsUpdate=!0}return N(0),{scene:i,update:N,camAt:(f,m=16/9)=>{const z=new c(14,10,215+(m<.8?90:0)).addScaledVector(w,f*3.2);return{pos:z,q:new fe().setFromRotationMatrix(new le().lookAt(z,new c(4,-2,0).addScaledVector(w,f*3.2),M)),fov:m<.8?62:46}},A:x,B:g,hits:R.length,spines:v.length}}const lt={w:.1,h:.2,d:.1,winY:.04,winR:.024},ct=new c(0,lt.winY,lt.d/2-.035);function xa(){const e=new ke,t=(f,m,z=2)=>{const A=new W(f,Me(m,z));return A.frustumCulled=!1,e.add(A),A},{w:a,h:i,d:n,winY:s,winR:o}=lt,v=.007,h=.003,r=new Ut,p=-a/2+h,x=a/2-h,g=-i/2+h,b=i/2-h;r.moveTo(p+v,g),r.lineTo(x-v,g),r.quadraticCurveTo(x,g,x,g+v),r.lineTo(x,b-v),r.quadraticCurveTo(x,b,x-v,b),r.lineTo(p+v,b),r.quadraticCurveTo(p,b,p,b-v),r.lineTo(p,g+v),r.quadraticCurveTo(p,g,p+v,g);const I=new Ht;I.absarc(0,s,o,0,Math.PI*2,!0),r.holes.push(I);const w=new Bt(r,{depth:n-2*h,bevelEnabled:!0,bevelThickness:h,bevelSize:h,bevelSegments:1,curveSegments:40});w.translate(0,0,-.094/2),t(w,P.body);const l=new ne(o-4e-4,o-4e-4,n/2+.012,48,1,!0);l.rotateX(Math.PI/2),l.translate(0,s,n/2-(n/2+.012)/2),t(l,P.dark);const d=new _t(o,48);d.translate(0,s,-.012),t(d,P.dark),new ke;const y=new Gt(o,o+.007,64);y.translate(0,s,n/2+.005),t(y,P.metal);const R=new ne(o+.007,o+.007,.005,64,1,!0);R.rotateX(Math.PI/2),R.translate(0,s,n/2+.0025),t(R,P.metal);const k=new ne(o,o,.005,64,1,!0);k.rotateX(Math.PI/2),k.translate(0,s,n/2+.0025),t(k,P.metal);const M=(f,m,z=.0026)=>{const A=new ne(z,z,.002,20);A.rotateX(Math.PI/2),A.translate(f,m,n/2+.001),t(A,P.dark)};for(let f=0;f<6;f++){const m=f/6*Math.PI*2+.26,z=new ne(.0014,.0014,.0015,12);z.rotateX(Math.PI/2),z.translate(Math.cos(m)*(o+.0035),s+Math.sin(m)*(o+.0035),n/2+.0058),t(z,P.dark)}for(const f of[-1,1])for(const m of[-1,1])M(f*(a/2-.011),m*(i/2-.011));const S=new Oe(.068,.05);S.translate(0,-.052,n/2+4e-4),t(S,P.metal),[[.05,-.04],[.038,-.05],[.052,-.06]].forEach(([f,m],z)=>{const A=new Oe(f,z===0?.0042:.0024);A.translate(-.026+f/2,m,n/2+7e-4),t(A,P.dark)});const O=new Oe(.009,.009);O.translate(.024,-.072,n/2+7e-4),t(O,P.body);for(let f=0;f<9;f++){const m=new re(.014,i-.03,.0022);m.translate(a/2+.007,0,-.04+f*.01),t(m,P.body)}const N=new re(.03,.006,.014);N.translate(-.015,i/2+.003,-.02),t(N,P.dark);const X=new Te;return X.add(e),{scene:X,group:e}}const xt=10,Ze=[0,44,63,77],ga=["0 g","⅓ g","⅔ g","1 g"],ye={stepT:[0,1.2,2.4,3.6],ramp:.45,RPM:Ze};function ya(e){let t=0;const a=i=>Ze[i]*2*Math.PI/60;for(let i=1;i<4;i++){const n=ye.stepT[i],s=i<3?ye.stepT[i+1]:1e9,o=a(i-1),v=a(i);if(e<=n)break;const h=Math.min(e,s)-n,r=Math.min(h,ye.ramp);t+=(o+(v-o)*(r/ye.ramp)*.5)*r+v*Math.max(0,h-ye.ramp)}return t}function wa(e){let t=0;for(let a=0;a<4;a++)e>=ye.stepT[a]&&(t=a);return t}function ba({sun:e}){const t=new ke,a={},i=(l,d=2)=>a[`${l}:${d}`]??=Me(l,d),n=(l,d,y,R,k=P.panel,M=24,S=[0,Math.PI*2])=>{const O=new ne(l,l,d,M,1,!1,S[0],S[1]);y==="x"&&O.rotateZ(Math.PI/2),y==="z"&&O.rotateX(Math.PI/2);const N=new W(O,i(k));return N.position.set(...R),t.add(N),N},s=(l,d,y,R,k=P.panel,M=[0,0,0])=>{const S=new W(new re(l,d,y),i(k));return S.position.set(...R),S.rotation.set(...M),t.add(S),S};s(110,3,4.2,[0,4.6,-2],P.truss);for(const l of[-30,30])s(1.6,3.6,4.8,[l,4.6,-2],P.metal);const o=new c(0,e.y,e.z).normalize(),v=new c(1,0,0).cross(o).normalize();for(const l of[-52,-39,39,52])for(const d of[-1,1]){const R=new c(l,4.6,-2).addScaledVector(v,d*18.2);for(const M of[-3.3,3.3]){const S=new W(new re(5.6,34,.08),i(xt,2));S.position.copy(R).add(new c(M,0,0)),S.quaternion.setFromRotationMatrix(new le().makeBasis(new c(1,0,0),v,o)),t.add(S)}const k=new W(new ne(.18,.18,36,6),i(P.metal));k.position.copy(R),k.quaternion.setFromUnitVectors(new c(0,1,0),v),t.add(k)}const h=new c(1,0,0).cross(v).normalize();for(const l of[-15,15])for(let d=0;d<3;d++){const y=new W(new re(3.2,.1,13),i(P.panel));y.position.set(l+(d-1)*3.6,4.6-8.5,-2),y.quaternion.setFromRotationMatrix(new le().makeBasis(new c(1,0,0),h,new c(0,0,1).projectOnPlane(h).normalize())),t.add(y)}n(2.3,5.5,"z",[0,0,0]),n(2.15,8.5,"z",[0,0,-7]),n(2.2,7.2,"z",[0,0,-14.8]),n(2.2,6.9,"x",[5.8,0,-14.8]),n(2.05,12.6,"z",[0,0,9]),n(2.1,13,"z",[0,0,21.8],P.panel),n(1.2,2,"z",[0,0,29.2],P.metal);for(const l of[-1,1]){const d=new W(new re(13,.08,3.4),i(xt));d.position.set(l*9.2,0,24),t.add(d)}const r={axis:"x",c:new c(-9.2,0,-14.8),r:2.2,L:11.2},p=Math.PI*110/180,x=Math.PI*.25-p/2;n(r.r,r.L,"x",r.c.toArray(),P.panel,40,[x+p,Math.PI*2-p]),n(r.r*.98,r.L*.995,"x",r.c.toArray(),P.dark,40,[x+p,Math.PI*2-p]),n(2.2,4.2,"y",[-7.4,4.2,-14.8]),s(5.6,1,5,[-18.6,-.6,-14.8],P.metal),s(1.2,1,1.2,[-17,.2,-16.6],P.foil),s(1.6,.9,1,[-20,.2,-13.2],P.panel);for(let l=0;l<6;l++){const d=r.c.x+4.6-l*1.15;for(const[y,R,k]of[[0,-1.25,0],[-1.25,0,Math.PI/2]]){const M=new W(new re(1.05,1.9,.4),i(P.panel));M.position.set(d,y,R+r.c.z),M.rotation.x=k,t.add(M);const S=new W(new re(.7,.32,.02),i(P.dark));S.position.set(d,y+(k?0:.45),R+r.c.z+(k?0:.21)),S.rotation.x=k,t.add(S)}}const g=new c(r.c.x+4.6-2*1.15,.05,r.c.z-1.25+.21);s(.62,.5,.04,[g.x,g.y,g.z+.02],P.dark),s(.6,.48,.03,[g.x+.33,g.y,g.z+.3],P.panel,[0,-1.9,0]);const b=new ke;b.position.set(g.x,g.y,g.z+.17),t.add(b);const I=new ke;b.add(I);{const l=new W(new ne(.19,.19,.012,48),i(P.metal));l.rotation.x=Math.PI/2,l.position.z=-.03,I.add(l);const d=new W(new ne(.03,.03,.05,16),i(P.foil));d.rotation.x=Math.PI/2,I.add(d)}const w=[];for(let l=0;l<6;l++){const d=l/6*Math.PI*2,y=new ke;y.rotation.z=d,I.add(y);const R=new W(new re(.008,.07,.06),i(P.panel));R.position.set(.183,0,0),y.add(R);for(const X of[-1,1]){const f=new W(new re(.075,.006,.06),i(P.panel));f.position.set(.147,X*.035,0),y.add(f)}const k=new W(new re(.075,.07,.006),i(P.dark));k.position.set(.147,0,-.028),y.add(k);const M=new ke,S=new W(new Ie(.012,12,8),i(P.panel));S.scale.set(1,1.6,1.05),M.add(S);const O=new W(new Ie(.0085,10,8),i(P.panel));O.position.set(-.002,.023,0),O.scale.set(1,1.3,1),M.add(O);for(const X of[-1,1]){const f=new W(new Ie(.0042,8,6),i(P.panel));f.position.set(-.009,.026,X*.006),M.add(f)}const N=new W(new ne(.0013,7e-4,.032,5),i(P.panel));N.position.set(.004,-.034,0),N.rotation.z=.25,M.add(N),y.add(M),w.push({m:M,a:d,seed:l*1.7})}return{group:t,rotor:b,cbef:g,kibo:r,update(l,d=0){const y=wa(l);I.rotation.z=ya(l)+Ze[y]*2*Math.PI/60*d;const R=y===0?0:[0,1/3,2/3,1][y],k=Math.min(1,R*3),M=Math.floor((l+d)*12)/12;return w.forEach(({m:S,seed:O})=>{const N=(1-k)*(.012+.01*Math.sin(M*1.3+O));S.position.set(.167-N,Math.sin(M*.9+O)*.008*(1-k),0),S.rotation.set(0,(1-k)*Math.sin(M*.7+O)*.8,(1-k)*(M*.6+O))}),{step:y,label:ga[y],rpm:Ze[y]}}}}const ka={paper:14866368,grey:13287076,shadow:4087174,sky:1518930,sea:1929128,land:10786922,foil:14064181,dark:2240586,key:7109524,keyFar:10464189,sky2:8622765,night:2306379,mare:11050118,warm:15254138,atmo:10273766,duskLow:14866368},ve={paper:15524034,grey:15258268,shadow:2972848,sky:1126511,sea:1279704,land:9809478,foil:15901988,dark:2043750,key:5926566,keyFar:9676496,sky2:7308996,night:1914224,mare:12889464,warm:16762194,atmo:7915263,duskLow:15524034,red:13904437,nightSea:1522308,nightLand:2050618,nightCloud:4019343},We={surface:ve,space:{...ve,sky:861536,sky2:7045309,night:2375552},dark:{...ve,sky:660002,sky2:8817818},brain:{...ve,sky:861536,sky2:7045309,dark:1317958,shadow:2768794},iss:{...ve,sky:728917,sky2:7045309,dark:2241402,grey:15654846},dusk:{...ve,sky:1585231,sky2:8425640,duskLow:15121812,dark:1914436,grey:10463142,shadow:2375770,warm:15843964},surfaceSumi:{...ve,paper:14471872,grey:12235168,shadow:7038330,sky:2762543,sea:1793926,land:10718816,foil:12816450,dark:4144197,key:9209750,keyFar:11841466,sky2:10394790},surfaceBlue:{...ve,paper:14471872,grey:12235168,shadow:5137526,sky:1386555,sea:1796752,land:10718816,foil:12816450,dark:2897216,key:8359061,keyFar:11187386,sky2:9411757}};We.surfaceMoebius=We.surface;We.muted=ka;const Ma=[{head:"mission log 01",name:"NEUROXSPACE",role:"leading a team with a Stanford lab",body:"Past Earth's magnetic field, cosmic rays cross an astronaut's brain the whole way to Mars. I lead a team working with a Stanford lab to test, at connectome scale, what that radiation actually does to brain circuits.",note:"The gold line is one cosmic ray crossing the tissue. It touches only the few spines that light up."},{head:"mission log 02",name:"ANALOG2ORBIT",role:"co-lead · a group of NASA researchers",body:"On Earth we study spaceflight with stand-ins, like mice whose hind legs are lifted off the ground. I co-lead Analog2Orbit, a group of NASA researchers testing whether those stand-ins predict the real thing, using retinas from mice that flew on the ISS and were spun at four levels of gravity.",note:"Japan's mouse centrifuge in Kibo: 0, ⅓, ⅔ and 1 g, spun at 0, 44, 63 and 77 rpm."}],Sa=`
.a4ui { position: absolute; inset: 0; pointer-events: none; --u: calc(100vh / 1080); color: #2f2b36; font-family: "Shippori Mincho", Georgia, serif; }
.a4ui .cart { position: absolute; background: #e1d7c4; border: calc(2 * var(--u)) solid #4a4552; outline: calc(1 * var(--u)) solid #4a4552; outline-offset: calc(-7 * var(--u)); }
.a4ui .ttl { top: calc(70 * var(--u)); right: calc(96 * var(--u)); padding: calc(16 * var(--u)) calc(30 * var(--u)) calc(14 * var(--u)); text-align: center; }
.a4ui .ttl .t { font: 600 calc(40 * var(--u)) / 1 "Shippori Mincho", serif; letter-spacing: .18em; margin-right: -.18em; }
.a4ui .ttl .s { font: 500 calc(15 * var(--u)) / 1 "Shippori Mincho", serif; letter-spacing: .32em; margin: calc(10 * var(--u)) -.32em 0 0; text-transform: uppercase; color: #5a5562; }
.a4ui .seal { position: absolute; width: calc(40 * var(--u)); height: calc(40 * var(--u)); background: #b0402c; border-radius: calc(4 * var(--u)); color: #e4d6c0;
  font: 700 calc(19 * var(--u)) / calc(40 * var(--u)) "Shippori Mincho", serif; text-align: center; letter-spacing: .02em; opacity: .93; }
.a4ui .ttl + .seal { top: calc(160 * var(--u)); right: calc(80 * var(--u)); }
.a4ui .log { left: calc(84 * var(--u)); bottom: calc(80 * var(--u)); width: calc(640 * var(--u)); padding: calc(24 * var(--u)) calc(34 * var(--u)) calc(26 * var(--u)); }
.a4ui .log .h { font: 500 calc(14 * var(--u)) / 1 "Shippori Mincho", serif; letter-spacing: .3em; text-transform: uppercase; color: #5a5562; }
.a4ui .log .n { font: 600 calc(38 * var(--u)) / 1.05 "Shippori Mincho", serif; letter-spacing: .12em; margin: calc(12 * var(--u)) 0 calc(6 * var(--u)); }
.a4ui .log .r { font: 500 calc(14 * var(--u)) / 1.3 "Shippori Mincho", serif; letter-spacing: .2em; text-transform: uppercase; color: #5a5562; padding-bottom: calc(14 * var(--u)); border-bottom: calc(1 * var(--u)) solid #4a4552; }
.a4ui .log .b { font: 500 calc(20 * var(--u)) / 1.55 "Shippori Mincho", serif; margin-top: calc(14 * var(--u)); }
.a4ui .log .o { font: 500 calc(15.5 * var(--u)) / 1.5 "Shippori Mincho", serif; margin-top: calc(12 * var(--u)); color: #5a5562; }
.a4ui .log + .seal { left: calc(84 * var(--u) + 640 * var(--u) - 22 * var(--u)); bottom: calc(80 * var(--u) - 18 * var(--u)); }
.a4ui .tag { right: calc(96 * var(--u)); bottom: calc(80 * var(--u)); padding: calc(12 * var(--u)) calc(22 * var(--u)) calc(11 * var(--u)); text-align: center; min-width: calc(150 * var(--u)); }
.a4ui .tag .g { font: 600 calc(40 * var(--u)) / 1 "Shippori Mincho", serif; letter-spacing: .06em; }
.a4ui .tag .p { font: 500 calc(14 * var(--u)) / 1 "Shippori Mincho", serif; letter-spacing: .24em; margin-top: calc(8 * var(--u)); color: #5a5562; text-transform: uppercase; }
.a4ui .er { left: 50%; bottom: calc(64 * var(--u)); transform: translateX(-50%); padding: calc(12 * var(--u)) calc(26 * var(--u)) calc(11 * var(--u)); text-align: center; white-space: nowrap; }
.a4ui .er .t { font: 600 calc(26 * var(--u)) / 1 "Shippori Mincho", serif; letter-spacing: .3em; margin-right: -.3em; }
.a4ui .er .s { font: 500 calc(13.5 * var(--u)) / 1 "Shippori Mincho", serif; letter-spacing: .14em; margin-top: calc(8 * var(--u)); color: #5a5562; }
@media (max-aspect-ratio: 4/5) {
  .a4ui { --u: calc(100vw / 600); }
  .a4ui .ttl { top: calc(60 * var(--u)); right: 50%; transform: translateX(50%); }
  .a4ui .ttl + .seal { top: calc(150 * var(--u)); right: calc(50% - 150 * var(--u)); }
  .a4ui .log { left: calc(24 * var(--u)); right: calc(24 * var(--u)); width: auto; bottom: calc(40 * var(--u)); padding: calc(20 * var(--u)) calc(24 * var(--u)); }
  .a4ui .log .b { font-size: calc(21 * var(--u)); } .a4ui .log .n { font-size: calc(34 * var(--u)); }
  .a4ui .log + .seal { left: auto; right: calc(10 * var(--u)); bottom: calc(22 * var(--u)); }
  .a4ui .er { bottom: calc(40 * var(--u)); }
  .a4ui .tag { right: calc(24 * var(--u)); bottom: auto; top: calc(96 * var(--u)); min-width: calc(120 * var(--u)); }
  .a4ui .log .b { font-size: calc(19 * var(--u)); } .a4ui .log .o { font-size: calc(15 * var(--u)); }
}`;function za(e){if(!document.getElementById("a4ui-css")){const s=document.createElement("style");s.id="a4ui-css",s.textContent=Sa,document.head.appendChild(s)}const t=document.createElement("div");t.className="a4ui",e.appendChild(t);let a="";function i(s){if(!s){t.innerHTML="";return}{const o=Ma[s.k];t.innerHTML=`<div class="cart log"><div class="h">${o.head}</div><div class="n">${o.name}</div><div class="r">${o.role}</div><div class="b">${o.body}</div><div class="o">${o.note}</div></div><div class="seal" aria-hidden="true">GV</div>`}}function n(s){const o=s?`${s.mode}:${s.k??""}`:"";if(o!==a&&(a=o,i(s)),!s)return;s.tag||t.querySelector(".tag")?.remove();const v=t.querySelector(".cart:not(.tag)"),h=t.querySelector(".seal"),r=v?[...v.children]:[];if(s.out!=null){const g=Math.floor(s.out*12);r.forEach(b=>b.style.visibility=g>=1?"hidden":"visible"),v&&(v.style.visibility=g>=2?"hidden":"visible"),h&&(h.style.visibility=g>=3?"hidden":"visible");return}const p=Math.floor(s.lt*12);v&&(v.style.visibility=p>=0?"visible":"hidden"),r.forEach(g=>g.style.visibility=p>=1?"visible":"hidden"),h&&(h.style.visibility=p>=3?"visible":"hidden");let x=t.querySelector(".tag");s.tag?(x||(x=document.createElement("div"),x.className="cart tag",x.innerHTML='<div class="g"></div><div class="p"></div>',t.appendChild(x)),x.querySelector(".g").textContent=s.tag.label,x.querySelector(".p").textContent=`${s.tag.rpm} rpm`,x.style.visibility="visible"):x&&x.remove()}return{el:t,apply:n}}const ie={dive:5,log1:12.4,move:7.3,log2:11,out:1.5},st={reprint:.75},Pa=He.clone().lerp($,.6).normalize(),xe={printIn:.9,zoom:2.4,zoomDur:2.8,track:5.5,grow:.6,cap:6.4},je={pull:1.6};let Aa=.5;const me={dolly:2.6,at:5.4},gt={land:{half:86,off:{x:.42,y:.1}},port:{half:150,off:{x:0,y:.36}}},$e={alt:11e4,phiEnd:108,rate:.0504*3,swing:-40},K=e=>e*e*e*(e*(e*6-15)+10),F=e=>Math.min(1,Math.max(0,e)),ze=Ae.degToRad,ut=new c(0,1,0),Ea=new le,Se=(e,t,a=ut)=>new fe().setFromRotationMatrix(Ea.lookAt(e,t,a)),Ve=(e,t,a)=>Math.exp(Math.log(e)+(Math.log(t)-Math.log(e))*a),Ue=He.clone(),Ca=$.clone().addScaledVector(Ue,-$.dot(Ue)).normalize(),Ra=Ca.clone().applyAxisAngle(Ue,ze($e.swing)),yt=e=>Ue.clone().multiplyScalar(Math.cos(ze(e))).addScaledVector(Ra,Math.sin(ze(e)));function wt({portrait:e=!1}={}){const t=u=>e?Math.min(72,u*1.5):u,a={};{const u=Ue.clone().negate(),E=$.clone().addScaledVector(u,-$.dot(u)).normalize(),q=new c().crossVectors(u,E).normalize(),V=ze(32),U=E.clone().multiplyScalar(Math.cos(V)).addScaledVector(q,Math.sin(V));a.moon0={right0:U,up0:new c().crossVectors(U,u)}}const i=u=>se.clone().addScaledVector(yt(u),ge+$e.alt),n=u=>{const E=i(u),q=yt(u),V=te.clone().sub(E).normalize();return Se(E,E.clone().add(V.addScaledVector(q,e?.03:.035).normalize()),q)};a.handoff={m:new c(0,0,-1),fov:e?3.7:1.75,ang:.012},a.setHandoff=u=>{a.handoff={m:u.m.clone().normalize(),fov:u.fov,ang:u.ang},a.diveA=s()};const s=()=>{const u=a.handoff,E=Pa.clone(),q=ge/Math.sin(u.ang),V=se.clone().addScaledVector(E,q),U=a.moon0.right0.clone().addScaledVector(E,-a.moon0.right0.dot(E)).normalize(),G=new c().crossVectors(E,U),Q=new fe().setFromRotationMatrix(new le().makeBasis(U,G,E)),H=new fe().setFromUnitVectors(u.m.clone().normalize(),new c(0,0,-1));return{pos:V,q0:Q,X:H,q:Q.clone().multiply(H),fov:u.fov}};a.view1=u=>{const E=$e.phiEnd+(ie.log1-Math.min(u,ie.log1))*$e.rate;return{pos:i(E),q:n(E),fov:e?18:12.6}},a.diveA=s();const o=new fe,v=new fe,h=[.3,1],r=.12;a.dive=u=>{const E=a.diveA,q=a.view1(0),V=K(F(u)),U=E.pos.distanceTo(se)-ge,G=q.pos.distanceTo(se)-ge,Q=Ve(U,G,V),H=E.pos.clone().sub(se).normalize(),ae=q.pos.clone().sub(se).normalize(),ce=H.clone().applyQuaternion(o.clone().slerp(v.setFromUnitVectors(H,ae),K(F(u*1.08)))),Ee=se.clone().addScaledVector(ce,ge+Q),pe=K(F((u-h[0])/(h[1]-h[0]))),tt=new c(0,1,0).applyQuaternion(E.q0),at=Se(Ee,se,tt).slerp(q.q,pe).multiply(o.clone().slerp(E.X,1-K(F(u/.3))));return{pos:Ee,q:at,fov:Ve(E.fov,q.fov,K(F((u-r)/(1-r))))}};const p=e?{p:new c(0,.17,-2.4),yaw:-28,pitch:12}:{p:new c(.26,.085,-2.6),yaw:-30,pitch:10},x=new fe().setFromEuler(new At(ze(p.pitch),ze(p.yaw),0,"YXZ"));a.box={pos:p.p,q:x};const g=ct.clone().applyQuaternion(x).add(p.p),b=new c(0,0,1).applyQuaternion(x),I=ut.clone().applyQuaternion(x),w=e?18:12.6,l=e?40:28,d=gt[e?"port":"land"].half*1e-6,y=e?.46:1.78,R=gt[e?"port":"land"].off;a.tissueHalf=d*1e6;const k=d/Math.tan(ze(l)/2),M=g.clone().addScaledVector(b,k),S=Se(M,g,I),O=g.clone().addScaledVector(new c(1,0,0).applyQuaternion(S),-R.x*d*y).addScaledVector(new c(0,1,0).applyQuaternion(S),-R.y*d),N=g.length(),X=g.clone().negate().normalize();a.zoom=u=>{const E=K(F(u)),q=Ve(N,k,E),V=X.clone().lerp(b,K(F(E/.4))).normalize(),U=g.clone().addScaledVector(V,q),G=new c(0,0,-N).lerp(g,K(F(u/.35))).lerp(O,K(F((u-.7)/.3))),Q=ut.clone().lerp(I,K(F(u/.5))).normalize();return{pos:U,q:Se(U,G,Q),fov:w+(l-w)*K(F((u-.45)/.55)),toTissue:U.distanceTo(g),onAxis:U.clone().sub(g).normalize().dot(b)}};const f=(u,E,q)=>{const V=vt(new c(...u)),U=vt(new c(...E));return{pos:V,q:Se(V,U,Pe.y),fov:q}},m=new c(-6.9,.05,-15.67);a.issOut=f([-34,46,52],[-6,-2,-12],t(40)),a.issIn=f([-11.6,1.7,-12.3],[-6.9,0,-15.6],t(46)),a.issRotor=e?f([m.x+.02,m.y-.02,m.z+.78],[m.x,m.y-.2,m.z],62):f([m.x+.02,m.y+.1,m.z+.62],m.toArray(),t(36));const z=[];let A=0;const L=u=>{u.t0=A,A+=u.dur,u.t1=A,z.push(u)};return L({kind:"dive",dur:ie.dive}),L({kind:"log1",dur:ie.log1,wait:!0}),L({kind:"move",dur:ie.move}),L({kind:"log2",dur:ie.log2,wait:!0}),L({kind:"out",dur:ie.out,wait:!0}),{segs:z,total:A,P:a,portrait:e}}const Ia=(e,t)=>e.segs.find(a=>t<a.t1)??e.segs[e.segs.length-1];function bt(e,t){const a=Ia(e,t),i=F((t-a.t0)/a.dur),n=t-a.t0,s=e.P,o={t,seg:a.kind,lt:n,u:i,cam:null,frame:"moon",pal:"brain",layers:{globe:!1,iss:!1},box:null,tissue:!1,printIn:1,printMoon:-1,printBox:-1,comic:null,lookK:1,track:0,rotor:null,hud:null},v=(r,p)=>({pos:r.pos.clone().add(p.pos.clone().applyQuaternion(r.q)),q:r.q.clone().multiply(p.q),fov:p.fov}),h=(r,p)=>{const x=r.q.clone().multiply(s.box.q),g=x.clone().invert(),b=p.pos.clone().sub(r.pos).applyQuaternion(r.q.clone().invert()).sub(s.box.pos).applyQuaternion(s.box.q.clone().invert());return b.length()>600?null:{pos:b,q:g.clone().multiply(p.q),sun:$.clone().applyQuaternion(g)}};if(a.kind==="dive"){const r=F((n-st.reprint)/(a.dur-st.reprint));o.cam=s.dive(r),o.layers.globe=!0,o.printIn=F(Math.floor(n*12)/12/st.reprint),o.printMoon=1,o.comic={printIn:o.printIn},o.lookK=K(F(r/.6)),o.dive=r}else if(a.kind==="log1"){const r=s.view1(n),p=s.zoom((n-xe.zoom)/xe.zoomDur);o.cam=v(r,p),o.layers.globe=p.toTissue>.03,o.box=h(r,o.cam),o.tissue=p.toTissue<.15&&p.onAxis>.9,o.printIn=1,o.printBox=F(Math.floor(n*12)/12/xe.printIn),o.track=F((n-xe.track)/xe.grow),n>=xe.cap&&(o.hud={mode:"log",k:0,lt:n-xe.cap})}else if(a.kind==="move"){o.hud={mode:"log",k:0,lt:99,out:n};const r=s.view1(ie.log1);if(n<je.pull){const f=s.zoom(1-n/je.pull);return o.cam=v(r,f),o.layers.globe=f.toTissue>.03,o.box=h(r,o.cam),o.tissue=f.toTissue<.15&&f.onAxis>.9,o.track=1,o}const p=s.view1(ie.log1),x=s.issOut,g=Fe.clone().sub(te).normalize(),b=p.pos.clone().sub(te).normalize(),I=g.clone().multiplyScalar(.65).addScaledVector(b,.35).normalize(),w=he+1e7,l=F((n-je.pull)/(a.dur-je.pull));let d;if(l<.5){const f=l/.5,m=te.clone().addScaledVector(I,w),z=m.distanceTo(p.pos),A=z/1e5,L=U=>1/(1+Math.pow(A,1-2*U)),u=(L(f)-L(0))/(L(1)-L(0)),E=p.pos.clone().sub(se).normalize(),q=m.clone().sub(p.pos).normalize().addScaledVector(E,Aa).normalize(),V=p.pos.clone().addScaledVector(q,z*.3);d=p.pos.clone().multiplyScalar((1-u)*(1-u)).addScaledVector(V,2*u*(1-u)).addScaledVector(m,u*u)}else{const f=x.pos.clone().sub(te).normalize(),m=he+3e6,z=K(F((l-.5)/.2));if(l<=.7)d=te.clone().addScaledVector(I.clone().lerp(f,z*.85).normalize(),Ve(w,m,z));else{const A=te.clone().addScaledVector(I.clone().lerp(f,.85).normalize(),m),L=A.distanceTo(x.pos),u=A.clone().sub(x.pos).normalize(),E=K((l-.7)/.3);d=x.pos.clone().addScaledVector(u,Math.max(0,Ve(L,1,E)-E))}}const y=te.clone().lerp(Fe,K(F((l-.5)/.2))),R=new c(0,1,0).applyQuaternion(p.q),k=F((l-.02)/.74),M=Se(d,y,R).slerp(Se(d,y,Pe.y),k*k*(3-2*k)),S=p.q.clone().slerp(M,K(F(l/.25))).slerp(x.q,K(F((l-.72)/.28))),O=Math.asin(Math.min(1,he/d.distanceTo(te))),N=Math.asin(he/p.pos.distanceTo(te));o.cam={pos:d,q:S,fov:Math.min(x.fov,p.fov*Math.sqrt(O/N))};const X=d.distanceTo(te)-he;o.layers.globe=l<.1,o.layers.iss=X<2e6,o.pal=l<.05?"brain":"iss",o.frame=X<2e6?"iss":"moon",o.box=h(r,o.cam)}else{const r=a.kind==="out"?ie.log2:n,p=K(F((r-me.dolly)/1.6)),x=K(F((r-me.dolly-1.4)/(me.at-me.dolly-1.4))),g=s.issOut.pos.clone().lerp(s.issIn.pos,p),b=g.clone().lerp(s.issRotor.pos,x),I=s.issOut.pos.clone().sub(Fe).normalize().multiplyScalar(-r*.6*(1-p));o.cam={pos:b.add(I),q:s.issOut.q.clone().slerp(s.issIn.q,p).slerp(s.issRotor.q,x),fov:s.issOut.fov+(s.issIn.fov-s.issOut.fov)*p+(s.issRotor.fov-s.issIn.fov)*x},o.pal="iss",o.layers.iss=!0,o.frame="iss",o.rotor={lt:Math.max(0,(a.kind==="out"?ie.log2+n:n)-me.at)},o.hud={mode:"log",k:1,lt:a.kind==="out"?99:n}}return o}function La(e){const t=h=>e.segs.find(r=>r.kind===h),a=t("dive"),i=t("log1"),n=t("log2"),s=t("out"),o=[],v=(h,r,p)=>o.push(p?{t:h,id:r,params:p}:{t:h,id:r});return v(0,"song"),a&&[.04,.17,.42].forEach((h,r)=>v(a.t0+h,"print",{i:r})),[0,.17,.6,.78].forEach((h,r)=>v(i.t0+h,"print",{i:r+1})),v(i.t0+xe.track,"zip"),v(n.t0+me.dolly+1,"station",{dur:s.t1-(n.t0+me.dolly+1)}),v(n.t0+me.at,"centrifuge",{dur:s.t1-(n.t0+me.at),steps:ye.stepT.slice(1).map((h,r)=>[h,ye.RPM[r+1]])}),o.sort((h,r)=>h.t-r.t)}const Ta="/assets/world-C-Hh2IK_.png",Na="/assets/nyc-CzAvIDdN.png",kt=e=>new Promise((t,a)=>new Xt().load(e,i=>{i.flipY=!1,i.colorSpace=jt,i.minFilter=Et,i.generateMipmaps=!1,i.wrapS=Jt,t(i)},void 0,a));async function Fa(e,{width:t=innerWidth,height:a=innerHeight,root:i=document.body,scale:n=2,maxDpr:s=null}={}){await Promise.all(['500 20px "Shippori Mincho"','600 20px "Shippori Mincho"','700 20px "Shippori Mincho"'].map(C=>document.fonts.load(C)));const[o,v]=await Promise.all([kt(Ta),kt(Na)]);v.wrapS=Kt,_.uSun.value.copy($),_.uTerrain.value=0,_.uHaloAmt.value=0,sa({});const h=pa(),r=va(),p=xa(),x=new c(6,12,0),g=new Te,b=$.clone().applyMatrix4(new le().copy(Pe.m).invert()),I=ba({sun:b});I.group.quaternion.setFromRotationMatrix(Pe.m),g.add(I.group);const w=new Xe(40,t/a,1,1e9),l=new Xe(40,t/a,.5,4e4),d=new Xe(40,t/a,.001,50),y=new Xe(40,t/a,.01,4e3),R=ra(e,{world:o,nyc:v});R.U.uEarthM.value.copy(et.M).transpose();const k=za(i);let M=t/a<.8,S=wt({portrait:M}),O="",N="",X=0;const f=new Te;z(t,a);let m=null;function z(C,J){t=C,a=J;const Z=C/J<.8;Z!==M&&(M=Z,S=wt({portrait:M}),m&&S.P.setHandoff(m)),e.setSize(C,J,!1);const ue=e.getPixelRatio();R.setSize(Math.round(C*ue),Math.round(J*ue),n)}function A(C){C!==O&&(O=C,R.setInks(na(We[C]??We.space)))}const L=new oe,u=new fe,E=new At,q=C=>.003*Math.sin(C*.52+.7)+.0016*Math.sin(C*1.31+2.2),V=C=>.0024*Math.sin(C*.43+1.9)+.0012*Math.sin(C*1.09);function U(C,J=null,Z=C,ue=null){const T=bt(S,C);T.seg!==N&&(N=T.seg,X=Z-C);const Ne=Math.max(0,Z-C-X);A(T.pal);const we=window.__bake?0:T.lookK*Math.min(1,T.cam.fov/12.6),D=R.U,de={...T.cam,q:T.cam.q.clone().multiply(u.setFromEuler(E.set((L.y*.02+V(Z))*we,(-L.x*.03+q(Z))*we,0)))},Be=t/a;w.position.copy(de.pos),w.quaternion.copy(de.q),w.fov=de.fov,w.aspect=Be,w.updateProjectionMatrix(),w.updateMatrixWorld();const ft=te.clone().sub(de.pos),_e=ft.length();if(D.uEarth.value.copy(ft).divideScalar(_e),D.uEarthR.value=Math.asin(Math.min(.9999,he/_e)),D.uAtmo.value=6e4/Math.sqrt(Math.max(1,_e*_e-he*he)),D.uEarthOn.value=1,D.uComic.value=0,D.uLid.value=1,D.uNFl.value=0,D.uTrackOn.value=0,D.uSkyMode.value=0,D.uLights.value=1,D.uCrescentR.value=0,D.uPrintIn.value=T.printIn,D.uPrintMoon.value=T.printMoon,D.uPrintBox.value=T.printBox,T.comic){const ee=G();D.uComic.value=1,D.uComicMoon.value=0,D.uDisc.value.set(ee.x,ee.y,ee.r),D.uComicSkyOn.value=ae?1:0,D.tComicSky.value=ae}else D.uComicMoon.value=1,D.uComicSkyOn.value=0;D.uGrainUp.value.copy(new c(0,1,0).applyQuaternion(de.q));const be=[];if(T.layers.globe&&be.push({scene:h.scene,camera:h.cam,before:()=>{_.uSun.value.copy($),h.sync(w,$,S.P.moon0)}}),T.box){const ee=T.box,Ge=ee.pos.length();if(d.position.copy(ee.pos),d.quaternion.copy(ee.q).multiply(u),d.fov=de.fov,d.aspect=Be,d.near=Math.max(2e-6,Math.min(.05,ee.pos.distanceTo(ct)*.02)),d.far=Ge+2,d.updateProjectionMatrix(),d.updateMatrixWorld(),be.push({scene:p.scene,camera:d,before:()=>{_.uSun.value.copy(ee.sun)}}),T.tissue){const pt=ee.pos.clone().sub(ct).multiplyScalar(1e6),ht=pt.length();l.position.copy(pt).add(x),l.quaternion.copy(ee.q).multiply(u),l.fov=de.fov,l.aspect=Be,l.near=Math.max(.5,ht*.01),l.far=ht+2e3,l.updateProjectionMatrix(),l.updateMatrixWorld();{const ot=S.P.tissueHalf/86;r.update(T.track,1.5*ot,{hair:ot,hit:2.4*ot})}be.push({scene:r.scene,camera:l,before:()=>{_.uSun.value.copy(ha)}})}}if(T.layers.iss){const ee=de.pos.clone().sub(Fe),Ge=ee.length();y.position.copy(ee),y.quaternion.copy(de.q),y.fov=de.fov,y.aspect=Be,y.near=Math.max(.01,Math.min(5,Ge*.002)),y.far=Math.max(4e3,Ge*3),y.updateProjectionMatrix(),y.updateMatrixWorld(),T.rotor?T.rotorState=I.update(T.rotor.lt,T.seg==="log2"||T.seg==="out"?Ne:0):I.update(0),be.push({scene:g,camera:y,before:()=>{_.uSun.value.copy($)}})}return be.length||be.push({scene:f,camera:w}),R.render(be,ue,w),ue||k.apply(J?null:T.hud&&T.rotorState&&T.rotor?{...T.hud,tag:T.rotorState,tagLt:T.rotor.lt}:T.hud),T}function G(){const C=S.P.handoff,J=e.getPixelRatio(),Z=Math.round(t*J),ue=Math.round(a*J),T=Math.tan(Ae.degToRad(C.fov)/2),Ne=T*t/a;return{x:(C.m.x/-C.m.z/Ne*.5+.5)*Z,y:(C.m.y/-C.m.z/T*.5+.5)*ue,r:Math.tan(C.ang)/T*ue/2}}function Q(C){m={m:C.m.clone(),fov:C.fov,ang:C.ang},S.P.setHandoff(m)}let H=null,ae=null;const ce=C=>{ae=C};function Ee(){const C=e.getPixelRatio(),J=Math.round(t*C),Z=Math.round(a*C);(!H||H.width!==J||H.height!==Z)&&(H?.dispose(),H=new it(J,Z,{type:Mt,depthBuffer:!1,generateMipmaps:!0,minFilter:$t,magFilter:Et}));const ue=L.x,T=L.y,Ne=ae;ae=null,L.set(0,0),N="",U(0,null,0,H),L.set(ue,T),N="",ae=Ne;const we=G();return{texture:H.texture,uv:new oe(we.x/J,we.y/Z),uvR:new oe(we.r/J,we.r/Z)}}let pe=null;function tt(){s&&(pe=e.getPixelRatio(),e.setPixelRatio(Math.min(window.devicePixelRatio||1,s))),z(t,a)}function at(){pe!=null&&(e.setPixelRatio(pe),pe=null)}return{camera:w,frame:U,resize:z,activate:tt,deactivate:at,setLook:(C,J)=>L.set(C,J),setHandoff:Q,renderHandoff:Ee,setComicSky:ce,get script(){return S},get total(){return S.total},get portrait(){return M},stateAt:C=>bt(S,C),cues:()=>La(S),hideCaptions:()=>k.apply(null),debug:{brainCam:l,brain:r,BRAIN_C:x,caps:k}}}export{He as EARTH,$ as SUN,Fa as makeAct4};
