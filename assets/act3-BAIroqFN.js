const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/stopscreens-Ch1D7-Wb.js","assets/intro-Dbr13Wi7.js","assets/preload-helper-CLcXU_4U.js","assets/intro-vD91QVYW.css"])))=>i.map(i=>d[i]);
import{_ as jo}from"./preload-helper-CLcXU_4U.js";import{C as Z,L as X,V as pe,S as ne,F as $o,a as _e,b as z,G as Et,M as N,P as Y,B as fe,c as Zo,I as Fe,d as Ne,Q as st,m as yo,E as Vt,e as et,D as Ko,A as jt,f as vt,N as mt,g as bo,h as Xo,i as eo,j as _t,k as tt,W as Jo,l as $t,n as Mo,o as At,U as So,p as Rt,q as Yo,r as Qo,s as Zt,t as Ft,u as e0,v as t0,w as ko,x as Ao,y as o0,z as a0,H as Ro,J as Eo,O as n0,K as s0,R as i0,T as to,X as Co,Y as r0}from"./intro-Dbr13Wi7.js";import{SONG3 as Lo}from"./music3-DZJqbup3.js";const ae=o=>new Z().setHex(o,X);[66319,132895,465214,599642,472437,806808].map(ae);ae(3776466);const To={navy:ae(30),green:ae(6672),amber:ae(1771009)},He={dark:ae(140828),mid:ae(743994),phos:ae(3137674),hot:ae(13041625),glass:ae(404253)},Oe={dark:ae(3019269),mid:ae(8010760),phos:ae(16753958),hot:ae(16769702),glass:ae(2954500)};ae(16054267);const Wt=ae(16758630),Ce=28,at=6,Je=o=>Array.from({length:o},()=>new z),ot={uLA:{value:Je(Ce)},uLB:{value:Je(Ce)},uLN:{value:Je(Ce)},uLC:{value:Je(Ce)},uLR:{value:new Array(Ce).fill(.6)},uLP:{value:new Array(Ce).fill(0)},uNL:{value:0},uPool:{value:new Array(16).fill(1)},uPP:{value:Je(at)},uPC:{value:Je(at)},uPR:{value:new Array(at).fill(1)},uNP:{value:0},uAmbUp:{value:new Z().setHex(1448496,X)},uAmbSide:{value:new Z().setHex(1185063,X)},uAmbDown:{value:new Z().setHex(723994,X)},uShL:{value:new Z().setHex(13782271,X).multiplyScalar(1.7)},uShR:{value:new Z().setHex(2008831,X).multiplyScalar(1.7)},uWinZ:{value:-24},uWinCol:{value:new Z(867960)},uRes:{value:new pe(1920,1080)},uT2:{value:0}},it=`
// 45-degree dot screen in device pixels; c in [0,1] = how much of the cell the dot covers (area), so a band edge made
// of these dots reads as "more dots, bigger dots" toward the lit side. pitch in device px.
float halftone(float c, float pitch) {
  vec2 p = mat2(0.70710678, -0.70710678, 0.70710678, 0.70710678) * (gl_FragCoord.xy / pitch);
  vec2 f = fract(p) - 0.5; float d = length(f);
  float r = sqrt(clamp(c, 0.0, 1.0)) * 0.7072;
  float aa = max(fwidth(d), 1e-4) * 0.75;
  return 1.0 - smoothstep(r - aa, r + aa, d);
}
// One-direction line screen (hatching): period and line width in device px, angle in radians.
// cheap value noise for painted texture
float h12(vec2 p) { p = fract(p * vec2(233.34, 851.73)); p += dot(p, p + 23.45); return fract(p.x * p.y); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h12(i), h12(i + vec2(1, 0)), f.x), mix(h12(i + vec2(0, 1)), h12(i + vec2(1, 1)), f.x), f.y); }
float hatchLines(float period, float width, float ang) {
  float s = dot(gl_FragCoord.xy, vec2(cos(ang), sin(ang))) / period;
  float h = abs(fract(s) - 0.5) * period;
  float aa = 0.6;
  return 1.0 - smoothstep(width * 0.5 - aa, width * 0.5 + aa, h);
}
`,l0=`
#define MAX_LINES ${Ce}
#define MAX_POINTS ${at}
uniform vec3 uLA[MAX_LINES]; uniform vec3 uLB[MAX_LINES]; uniform vec3 uLN[MAX_LINES]; uniform vec3 uLC[MAX_LINES];
uniform float uLR[MAX_LINES]; uniform float uLP[MAX_LINES]; uniform int uNL; uniform float uPool[16];
uniform vec3 uPP[MAX_POINTS]; uniform vec3 uPC[MAX_POINTS]; uniform float uPR[MAX_POINTS]; uniform int uNP;
uniform vec3 uAmbUp; uniform vec3 uAmbSide; uniform vec3 uAmbDown;
uniform float uWinZ; uniform vec3 uWinCol;
// Rows of screens as line lights: they only shine forward (uLN), falloff with distance to the row (radius uLR).
vec3 gHue1; vec3 gHue2; float gV1; float gV2;
void track(vec3 c) { float v = max(c.r, max(c.g, c.b)); if (v > gV1) { gV2 = gV1; gHue2 = gHue1; gV1 = v; gHue1 = c / max(v, 1e-4); } else if (v > gV2) { gV2 = v; gHue2 = c / max(v, 1e-4); } }
vec3 roomLight(vec3 p, vec3 n) {
  vec3 sum = vec3(0.0); gV1 = 0.0; gV2 = 0.0; gHue1 = vec3(1.0); gHue2 = vec3(1.0);
  for (int i = 0; i < MAX_LINES; i++) {
    if (i >= uNL) break;
    vec3 a = uLA[i], ab = uLB[i] - a;
    float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0);
    vec3 d = p - (a + ab * t); float dist = length(d); vec3 dn = d / max(dist, 1e-4);
    float facing = clamp(dot(dn, uLN[i]) * 1.15, 0.0, 1.0);
    float ndl = clamp(dot(n, -dn) * 0.85 + 0.15, 0.0, 1.0);
    float r = uLR[i]; float att = 1.0 / (1.0 + (dist * dist) / (r * r));
    // a row of separate fixtures (troffers): pools centred every uLP metres along the line, starting at a
    if (uLP[i] > 0.0) { float along = t * length(ab); float dc = abs(fract(along / uLP[i] + 0.5) - 0.5) * uLP[i]; att *= 1.0 / (1.0 + (dc * dc) / 0.16);
      int pi = int(clamp(floor(along / uLP[i] + 0.5), 0.0, 15.0)); att *= uPool[pi]; }
    vec3 c = uLC[i] * facing * ndl * att; sum += c; track(c);
  }
  for (int i = 0; i < MAX_POINTS; i++) {
    if (i >= uNP) break;
    vec3 d = uPP[i] - p; float dist = length(d); vec3 l = d / max(dist, 1e-4);
    float ndl = clamp(dot(n, l) * 0.8 + 0.2, 0.0, 1.0);
    float r = uPR[i]; vec3 c = uPC[i] * ndl / (1.0 + (dist * dist) / (r * r)); sum += c; track(c);
  }
  // the city glow through the window wall: faces turned toward the window, strongest near it
  float w = clamp(dot(n, vec3(0.0, 0.25, -1.0)), 0.0, 1.0) * exp(-max(p.z - uWinZ, 0.0) / 7.0);
  sum += uWinCol * w; track(uWinCol * w);
  return sum;
}
vec3 ambientFor(vec3 n) { return n.y > 0.55 ? uAmbUp : (n.y < -0.55 ? uAmbDown : uAmbSide); }
// complementary shadow colour by side (Spider-Verse colour logic): opposite the green key the darks lean violet-magenta,
// opposite the amber key they lean deep teal-blue; the switch in the aisle is a dot screen, not a blend
uniform vec3 uShL; uniform vec3 uShR;
`,c0=`
varying vec3 vW; varying vec3 vN; varying vec3 vAlb; varying vec3 vL;
uniform vec3 uAlbedo;
void main() {
  vec4 p = vec4(position, 1.0); vec3 n = normal; vL = position;
  #ifdef USE_INSTANCING
    p = instanceMatrix * p; n = transpose(inverse(mat3(instanceMatrix))) * n;
  #endif
  vec4 w = modelMatrix * p; vW = w.xyz; vN = normalize(transpose(inverse(mat3(modelMatrix))) * n);
  vAlb = uAlbedo;
  #ifdef USE_INSTANCING_COLOR
    vAlb *= instanceColor;
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`,u0=`
varying vec3 vW; varying vec3 vN; varying vec3 vAlb; varying vec3 vL;
uniform vec4 uKeys; uniform vec2 uKeysO; uniform float uKeysY; uniform vec2 uRes; uniform float uHatch; uniform vec3 uInk; uniform float uDot; uniform float uGain; uniform float uLift; uniform float uGrid; uniform vec3 uGridCol; uniform float uTex;
${it}
${l0}
void main() {
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  float sc = uRes.y / 1080.0;
  vec3 L = roomLight(vW, n) * uGain;
  float v = max(L.r, max(L.g, L.b));
  float pitch = uDot * sc;
  // the strongest light's colour; where the runner-up is close, its colour comes through as dots
  vec3 hue = gHue1;
  if (halftone(smoothstep(0.55, 1.0, gV2 / max(gV1, 1e-4)) * 0.5, pitch) > 0.5) hue = gHue2;
  // three flat bands; the edges between them are dot screens (bigger dots toward the light)
  float b1 = halftone(smoothstep(0.095, 0.15, v), pitch);
  float b2 = halftone(smoothstep(0.38, 0.47, v), pitch);
  float level = b2 > 0.5 ? 1.0 : (b1 > 0.5 ? 0.42 : 0.0);
  vec3 amb = ambientFor(n) * uLift;
  float right = halftone(smoothstep(-1.4, 1.4, vW.x), uDot * uRes.y / 1080.0);
  amb *= mix(uShL, uShR, step(0.5, right));
  vec3 col = vAlb * (amb + hue * level * 1.35);
  // keys on top faces (keyboards, phone keypads): a grid of caps in local x/z, dark gaps between (uKeys = cols, rows, w, d)
  vec2 kl = vL.xz - uKeysO;
  if (uKeys.x > 0.0 && n.y > 0.5 && abs(kl.x) < uKeys.z * 0.5 && abs(kl.y) < uKeys.w * 0.5 && vL.y > uKeysY) { vec2 kq = (kl / uKeys.zw + 0.5) * uKeys.xy; vec2 kf = abs(fract(kq) - 0.5); vec2 kw = max(fwidth(kq), vec2(1e-4));
    float gap = max(smoothstep(0.5 - kw.x * 1.5, 0.5, kf.x + 0.12), smoothstep(0.5 - kw.y * 1.5, 0.5, kf.y + 0.12));
    col = mix(col, col * 0.35, gap * (1.0 - smoothstep(0.25, 0.5, max(kw.x, kw.y)))); }
  // painted texture: dry-brush streaks in world space (along the surface's longest axis), a few percent of value
  vec3 an = abs(n); vec2 sp = an.y > 0.5 ? vW.xz : (an.x > 0.5 ? vW.zy : vW.xy);
  // flat patches (stepped, never a gradient): three values a few percent apart, like dry-brushed paint
  float br = vnoise(sp * vec2(2.2, 14.0)) * 0.65 + vnoise(sp * vec2(7.0, 45.0)) * 0.35;
  col *= 1.0 + 0.045 * (step(0.62, br) - step(br, 0.36)) * uTex;
  // the printed feel: a faint tone-dot screen inside the mid band (rule 7: low contrast on tone areas)
  float midBand = step(0.5, b1) * (1.0 - step(0.5, b2));
  col *= 1.0 - 0.07 * midBand * halftone(0.3, 3.7 * sc);
  // hatching in the dark band only, in the zone's ink, low contrast (restraint)
  float dark = (1.0 - step(0.5, b1)) * uHatch;
  float h = hatchLines(5.8 * sc, 1.3 * sc, 0.72);
  col = mix(col, uInk, h * dark * 0.7);
  // an optional world grid on horizontal surfaces (the ceiling's T-bars), faded out where it would get denser than ~5 px
  if (uGrid > 0.0) {
    vec2 q = vW.xz / uGrid; vec2 d = abs(fract(q) - 0.5); vec2 w = max(fwidth(q), vec2(1e-5));
    float ln = max(smoothstep(0.5 - w.x * 1.2, 0.5 - w.x * 0.15, d.x), smoothstep(0.5 - w.y * 1.2, 0.5 - w.y * 0.15, d.y));
    float broken = step(0.32, vnoise(vW.xz * 1.7));   // drawn lines with gaps, not a perfect grid
    col = mix(col, uGridCol, ln * broken * (1.0 - smoothstep(0.1, 0.22, max(w.x, w.y))) * 0.55);
  }
  gl_FragColor = vec4(col, 1.0);
}`;function re({albedo:o=16777215,hatch:e=0,ink:t=To.navy,dot:s=4.5,gain:a=1,lift:i=1,side:n=$o,grid:c=0,gridCol:r=1319487,tex:l=1,keys:u=[0,0,1,1],keysAt:f=[0,0,-1]}={}){return new ne({uniforms:{...ot,uAlbedo:{value:new Z().setHex(o,X)},uHatch:{value:e},uInk:{value:t.clone()},uDot:{value:s},uGain:{value:a},uLift:{value:i},uGrid:{value:c},uGridCol:{value:new Z().setHex(r,X)},uTex:{value:l},uKeys:{value:new _e(...u)},uKeysO:{value:new pe(f[0],f[1])},uKeysY:{value:f[2]}},vertexShader:c0,fragmentShader:u0,side:n})}function d0({lines:o=[],points:e=[]}){const t=ot;o.slice(0,Ce).forEach((s,a)=>{t.uLA.value[a].copy(s.a),t.uLB.value[a].copy(s.b),t.uLN.value[a].copy(s.n),t.uLC.value[a].set(s.color.r*s.power,s.color.g*s.power,s.color.b*s.power),t.uLR.value[a]=s.radius??.6,t.uLP.value[a]=s.period??0}),t.uNL.value=Math.min(o.length,Ce),e.slice(0,at).forEach((s,a)=>{t.uPP.value[a].copy(s.p),t.uPC.value[a].set(s.color.r*s.power,s.color.g*s.power,s.color.b*s.power),t.uPR.value[a]=s.radius??1}),t.uNP.value=Math.min(e.length,at)}const d={x:12,zNear:4,zWin:-24,ceil:3.3,aisle:1.65,podEnd:11.2,pods:[-2.8,-6.7,-10.6,-14.5,-18.4],spineD:.85,spineH:.95,deskD:.75,deskH:.755,seat:1.55,office:{z0:-20.6,x0:3},columns:[[-1.95,-8.65],[1.95,-8.65],[-1.95,-16.45],[1.95,-16.45]],crt:{w:.4,h:.36,d:.4,sw:.29,sh:.22},ticker:{z0:3.6,z1:-20.4,y0:2.86,y1:3.1}};function gt(o=1){let e=o>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}const V=(o,e,t,s=0,a=0,i=0)=>new fe(o,e,t).translate(s,a,i),Po=new Ne,zo=new st,f0=new z(1,1,1),Oo=new z,p0=new Vt,h0=(o,e,t,s=0,a=f0)=>Po.compose(Oo.set(o,e,t),zo.setFromEuler(p0.set(0,s,0)),a);function Ye(o,e,t){const s=new Fe(o,e,t.length),a=new Z;return t.forEach((i,n)=>{s.setMatrixAt(n,h0(i.x,i.y,i.z,i.ry??0)),s.setColorAt(n,a.setHex(i.color??16777215,X))}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.frustumCulled=!1,s}function oo(){const o=[V(.48,.07,.46,0,.47,0),V(.46,.5,.06,0,.8,.22),V(.06,.36,.06,0,.27,0),V(.62,.035,.06,0,.07,0),V(.06,.035,.62,0,.07,0),V(.05,.22,.05,-.25,.6,0),V(.05,.22,.05,.25,.6,0)];return yo(o.map(e=>e.toNonIndexed()))}function v0(){const o=V(.2,.06,.22,0,0,0),e=V(.09,.012,.11,.04,.035,.04),t=V(.22,.04,.055,0,.05,-.07),s=V(.055,.03,.07,-.09,.035,-.07),a=V(.055,.03,.07,.09,.035,-.07);return yo([o,e,t,s,a].map(i=>i.toNonIndexed()))}function be(o,e,t,s,a,i,n,c,r,l="all",u=.75){const f=i/2,p=n/2,x=c/2,m=(A,T,w)=>[A*f,T*p,w*x],M=[[m(-1,-1,1),m(1,-1,1)],[m(-1,1,1),m(1,1,1)],[m(-1,-1,1),m(-1,1,1)],[m(1,-1,1),m(1,1,1)],[m(-1,1,-1),m(1,1,-1)],[m(-1,1,-1),m(-1,1,1)],[m(1,1,-1),m(1,1,1)],[m(-1,-1,-1),m(-1,1,-1)],[m(1,-1,-1),m(1,1,-1)],[m(-1,-1,-1),m(1,-1,-1)],[m(-1,-1,-1),m(-1,-1,1)],[m(1,-1,-1),m(1,-1,1)]],h=l==="all"?M.map((A,T)=>T):l,y=Math.cos(r),R=Math.sin(r),O=A=>[t+A[0]*y+A[2]*R,s+A[1],a-A[0]*R+A[2]*y];for(const A of h){if(e()>u)continue;const[T,w]=M[A],C=[(T[0]+w[0])/2,(T[1]+w[1])/2,(T[2]+w[2])/2],g=Math.hypot(w[0]-T[0],w[1]-T[1],w[2]-T[2]),E=.008+e()*.01,S=Math.hypot(C[0],C[1],C[2])||1,L=[C[0]/S*E,C[1]/S*E,C[2]/S*E],b=.03*g+.01,k=[(w[0]-T[0])/g,(w[1]-T[1])/g,(w[2]-T[2])/g],I=[T[0]-k[0]*b*e()+L[0],T[1]-k[1]*b*e()+L[1],T[2]-k[2]*b*e()+L[2]],H=[w[0]+k[0]*b*e()+L[0],w[1]+k[1]*b*e()+L[1],w[2]+k[2]*b*e()+L[2]],K=Math.hypot(H[0]-I[0],H[1]-I[1],H[2]-I[2])>.25&&e()<.7?(()=>{const B=.15+e()*.6,ce=.08+e()*.12;return[[0,B],[Math.min(1,B+ce),1]]})():[[0,1]];for(const[B,ce]of K){const he=O([I[0]+(H[0]-I[0])*B,I[1]+(H[1]-I[1])*B,I[2]+(H[2]-I[2])*B]),de=O([I[0]+(H[0]-I[0])*ce,I[1]+(H[1]-I[1])*ce,I[2]+(H[2]-I[2])*ce]);o.push(...he,...de)}}}function m0(){const o=gt(7),e=new Et,t=[],s=[],a=[],i=[],n={floor:re({albedo:4606558,hatch:0,gain:.45}),ceil:re({albedo:8292246,hatch:.9,ink:To.navy,gain:.32,lift:.75,grid:.6,gridCol:1451850,tex:0}),wall:re({albedo:9146268,hatch:.7,gain:.45}),spine:re({albedo:7170662,hatch:.8,gain:1}),desk:re({albedo:10787983,hatch:.6,gain:1}),crt:re({albedo:11050112,hatch:.7,gain:.95}),chair:re({albedo:3816004,hatch:.4,gain:1}),column:re({albedo:9343904,hatch:.85,gain:.5}),mullion:re({albedo:2764604,hatch:0,gain:1}),prop:re({albedo:14208176,hatch:.3,gain:1.1}),keyboard:re({albedo:13616038,hatch:.3,gain:1.1,keys:[16,5,.45,.17]}),phone:re({albedo:16777215,hatch:.3,gain:1.1,keys:[3,4,.09,.11],keysAt:[.04,.04,.038]}),paper:re({albedo:15328988,hatch:0,gain:1.2})},c=new N(new Y(d.x*2,d.zNear-d.zWin).rotateX(-Math.PI/2).translate(0,0,(d.zNear+d.zWin)/2),n.floor),r=new N(new Y(d.x*2,d.zNear-d.zWin).rotateX(Math.PI/2).translate(0,d.ceil,(d.zNear+d.zWin)/2),n.ceil),l=new N(new Y(d.zNear-d.zWin,d.ceil).rotateY(Math.PI/2).translate(-12,d.ceil/2,(d.zNear+d.zWin)/2),n.wall),u=new N(new Y(d.zNear-d.zWin,d.ceil).rotateY(-Math.PI/2).translate(d.x,d.ceil/2,(d.zNear+d.zWin)/2),n.wall);e.add(c,r,l,u);const f=[],p=[],x=[],m=[],M=[],h=[],y=[],R=[];for(const w of d.pods)for(const C of[-1,1]){const g=C*d.aisle,E=C*d.podEnd,S=(g+E)/2,L=Math.abs(E-g);f.push({x:S,y:d.spineH/2,z:w,color:16777215,len:L}),be(t,o,S,d.spineH/2,w,L,d.spineH,d.spineD,0,[1,4,2,3],.9);for(const b of[-1,1]){const k=w+b*(d.spineD/2),I=k+b*(d.deskD/2);p.push({x:S,y:d.deskH-.0175,z:I,len:L}),be(t,o,S,d.deskH-.0175,I,L,.035,d.deskD,0,b>0?[0,1]:[4],.9);const H=Math.floor(L/d.seat);for(let $=0;$<H;$++){const K=g+C*(d.seat/2+$*d.seat+.1),B=o()<.18?1:o()<.12?3:2;for(let de=0;de<B;de++){const Ae=K+(de-(B-1)/2)*(d.crt.w+.06),Ie=k-b*(d.crt.d/2+.01),Xe=d.spineH+d.crt.h/2,Re=b>0?0:Math.PI,rt=(o()-.5)*.12;x.push({x:Ae,y:Xe,z:Ie,ry:Re+rt,color:16777215}),be(t,o,Ae,Xe,Ie,d.crt.w,d.crt.h,d.crt.d,Re+rt,"all",.72),s.push({x:Ae,y:Xe+.01,z:k+b*.0045,ry:Re+rt,nz:b,zone:Ae<0?"green":"amber",page:Math.floor(o()*12),row:a.length})}M.push({x:K+(o()-.5)*.2,y:d.deskH+.015,z:k+b*.32,ry:(b>0?0:Math.PI)+(o()-.5)*.25,color:16777215}),o()<.8&&h.push({x:K+C*.48*(o()<.5?1:-1),y:d.deskH+.035,z:k+b*.25,ry:(o()-.5)*.6,color:o()<.5?2829104:14274486}),o()<.6&&y.push({x:K+(o()-.5)*.9,y:d.deskH+.002,z:k+b*(.45+o()*.2),ry:o()*6.28,color:16777215}),R.push({x:K+C*.45,y:.32,z:k+b*.3,color:16777215});const ce=.85+o()*.45,he=(o()-.5)*.7;m.push({x:K+(o()-.5)*.3,y:0,z:k+b*ce,ry:(b>0?0:Math.PI)+he,color:16777215})}a.push({a:new z(g+C*.4,d.spineH+.19,k+b*.02),b:new z(E-C*1.1,d.spineH+.19,k+b*.02),n:new z(0,0,b),color:C<0?He.phos:Oe.phos,power:1,radius:.85})}}const O=(w,C,g,E)=>{const S=new Fe(w,C,g.length);return g.forEach((L,b)=>{S.setMatrixAt(b,Po.compose(Oo.set(L.x,L.y,L.z),zo.identity(),new z(L.len,E[1],E[2])))}),S.instanceMatrix.needsUpdate=!0,S.frustumCulled=!1,S};e.add(O(new fe(1,1,1),n.spine,f,[1,d.spineH,d.spineD])),e.add(O(new fe(1,1,1),n.desk,p,[1,.035,d.deskD])),e.add(Ye(new fe(d.crt.w,d.crt.h,d.crt.d),n.crt,x)),e.add(Ye(oo(),n.chair,m)),e.add(Ye(new fe(.45,.03,.17),n.keyboard,M)),e.add(Ye(v0(),n.phone,h)),e.add(Ye(new fe(.21,.003,.29),n.paper,y)),e.add(Ye(new fe(.4,.64,.55),n.spine,R));for(const w of m)be(t,o,w.x+Math.sin(w.ry)*.22,.8,w.z+Math.cos(w.ry)*.22,.46,.5,.06,w.ry,[0,1,2,3],.8);for(const[w,C]of d.columns){const g=new N(V(.62,d.ceil,.62,w,d.ceil/2,C),n.column);e.add(g),be(t,o,w,d.ceil/2,C,.62,d.ceil,.62,0,[2,3,7,8],.95)}const A=new Et;A.add(new N(V(d.x*2,.32,.3,0,.16,d.zWin),n.wall)),A.add(new N(V(d.x*2,.36,.3,0,d.ceil-.18,d.zWin),n.wall));for(let w=-12;w<=d.x+1e-6;w+=1.5)A.add(new N(V(.075,d.ceil,.16,w,d.ceil/2,d.zWin),n.mullion)),be(t,o,w,d.ceil/2,d.zWin,.075,d.ceil,.16,0,[2,3],.7);e.add(A);for(const w of[-1,1]){const C=w*d.office.x0,g=w*d.x,E=d.office.z0;for(let S=C;Math.abs(S)<=d.x+1e-6;S+=w*1.2)e.add(new N(V(.05,d.ceil,.06,S,d.ceil/2,E),n.mullion)),be(t,o,S,d.ceil/2,E,.05,d.ceil,.06,0,[2,3],.6);e.add(new N(V(Math.abs(g-C),.08,.06,(C+g)/2,2.4,E),n.mullion));for(let S=E-1.2;S>d.zWin+.3;S-=1.2)e.add(new N(V(.06,d.ceil,.05,C,d.ceil/2,S),n.mullion));e.add(new N(V(.06,.08,Math.abs(d.zWin-E),C,2.4,(E+d.zWin)/2),n.mullion));for(const S of[w*5.4,w*9.6]){e.add(new N(V(1.6,.74,.8,S,.37,-22.6),n.desk)),be(t,o,S,.37,-22.6,1.6,.74,.8,0,[0,1,2,3],.9),e.add(new N(V(1.8,.62,.45,S,.31,-23.6),n.spine));const L=new N(oo(),n.chair);L.position.set(S+.1,0,-23.1),L.rotation.y=Math.PI,e.add(L)}}i.push({p:new z(5.75,1.18,-22.75),color:Wt,power:.95,radius:1.5}),i.push({p:new z(-9.3,1.18,-22.75),color:Wt,power:.45,radius:1.1});const T=[[5.75,-22.75],[-9.3,-22.75]];for(const[w,C]of T)e.add(new N(V(.05,.42,.05,w,.95,C),n.chair)),e.add(new N(new Zo(.16,.18,16,1,!0).translate(w,1.24,C),n.prop));return{group:e,lines:t,screens:s,lightLines:a,pointLights:i,lamps:T,materials:n}}const $e=[{name:"SEQUOIA-HCM",nct:"NCT05186818",drug:"AFICAMTEN",ind:"OHCM",ph:"PH3",result:"MET",readout:"2023-12",key:"pVO2 +1.74 mL/kg/min vs placebo (95% CI 1.04-2.44), p=0.000002",sponsor:"Cytokinetics",src:"https://ir.cytokinetics.com/press-releases/press-release-details/2023/Cytokinetics-Announces-Positive-Results-From-SEQUOIA-HCM-the-Pivotal-Phase-3-Clinical-Trial-of-Aficamten-in-Patients-With-Obstructive-Hypertrophic-Cardiomyopathy-12-27-2023/default.aspx"},{name:"ACACIA-HCM",nct:"NCT06081894",drug:"AFICAMTEN",ind:"NHCM",ph:"PH3",result:"MET",readout:"2026-05",key:"KCCQ-CSS +3.0 (p=0.021); pVO2 +0.67 mL/kg/min (p=0.003)",sponsor:"Cytokinetics",src:"https://ir.cytokinetics.com/press-releases/press-release-details/2026/Cytokinetics-Announces-Positive-Topline-Results-from-ACACIA-HCM-the-Pivotal-Phase-3-Clinical-Trial-of-Aficamten-in-Patients-with-Non-Obstructive-Hypertrophic-Cardiomyopathy/default.aspx"},{name:"ODYSSEY-HCM",nct:"NCT05582395",drug:"MAVACAMTEN",ind:"NHCM",ph:"PH3",result:"MISSED",readout:"2025-04",key:"KCCQ-CSS +2.7 (p=0.06); pVO2 +0.47 mL/kg/min (p=0.07)",sponsor:"Bristol Myers Squibb",src:"https://www.biospace.com/press-releases/bristol-myers-squibb-provides-update-on-phase-3-odyssey-hcm-trial"},{name:"ATTRIBUTE-CM",nct:"NCT03860935",drug:"ACORAMIDIS",ind:"ATTR-CM",ph:"PH3",result:"MET",readout:"2023-07",key:"Win ratio 1.8 (95% CI 1.4-2.2), p<0.001",sponsor:"BridgeBio (Eidos)",src:"https://doi.org/10.1056/NEJMoa2305434"},{name:"HELIOS-B",nct:"NCT04153149",drug:"VUTRISIRAN",ind:"ATTR-CM",ph:"PH3",result:"MET",readout:"2024-06",key:"HR 0.72 (95% CI 0.56-0.93), p=0.01 overall; HR 0.67 monotherapy",sponsor:"Alnylam",src:"https://hfsa.org/alnylam-reports-positive-topline-results-helios-b-phase-3-study-vutrisiran-achieving-statistical"},{name:"CARDIO-TTRANSFORM",nct:"NCT04136171",drug:"EPLONTERSEN",ind:"ATTR-CM",ph:"PH3",result:"MISSED",readout:"2026-07",key:"Rate ratio 0.89 (95% CI 0.73-1.09), p=0.28",sponsor:"Ionis / AstraZeneca",src:"https://www.sec.gov/Archives/edgar/data/0000874015/000114036126028092/ef20077664_ex99-1.htm"},{name:"ARISE-HF",nct:"NCT04083339",drug:"CAFICRESTAT",ind:"DIAB CM",ph:"PH3",result:"MISSED",readout:"2024-01",key:"pVO2 +0.30 mL/kg/min vs placebo, p=0.21",sponsor:"Applied Therapeutics",src:"https://www.biospace.com/applied-therapeutics-announces-topline-results-from-the-arise-hf-phase-3-study-of-at-001-in-diabetic-cardiomyopathy"},{name:"STEP-HFPEF",nct:"NCT04788511",drug:"SEMAGLUTIDE",ind:"HFPEF+OB",ph:"PH3",result:"MET",readout:"2023-08",key:"KCCQ-CSS +7.8 (95% CI 4.8-10.9); weight -10.7 pts; both p<0.001",sponsor:"Novo Nordisk",src:"https://doi.org/10.1056/NEJMoa2306963"},{name:"SUMMIT",nct:"NCT04847557",drug:"TIRZEPATIDE",ind:"HFPEF+OB",ph:"PH3",result:"MET",readout:"2024-08",key:"HR 0.62 (95% CI 0.41-0.95), p=0.026; KCCQ-CSS +6.9 (p<0.001)",sponsor:"Eli Lilly",src:"https://investor.lilly.com/news-releases/news-release-details/lillys-tirzepatide-successful-phase-3-study-showing-benefit"},{name:"FINEARTS-HF",nct:"NCT04435626",drug:"FINERENONE",ind:"HFMREF/PEF",ph:"PH3",result:"MET",readout:"2024-08",key:"Rate ratio 0.84 (95% CI 0.74-0.95), p=0.007",sponsor:"Bayer",src:"https://www.hcplive.com/view/topline-data-prove-finerenone-s-hfpef-benefit-in-finerarts-hf-trial"},{name:"VICTOR",nct:"NCT05093933",drug:"VERICIGUAT",ind:"HFREF",ph:"PH3",result:"MISSED",readout:"2025-08",key:"HR 0.93 (95% CI 0.83-1.04), p=0.22",sponsor:"Merck (MSD) / Bayer",src:"https://www.merck.com/news/merck-provides-new-results-for-verquvo-vericiguat-in-patients-with-chronic-heart-failure-and-reduced-ejection-fraction/"},{name:"HEART-FID",nct:"NCT03037931",drug:"FCM",ind:"HFREF + ID",ph:"PH3",result:"MISSED",readout:"2023-08",key:"Win ratio 1.10 (99% CI 0.99-1.23), p=0.019 vs required 0.0099",sponsor:"American Regent (Daiichi Sankyo)",src:"https://www.americanregent.com/media/cn4dgl2h/heart-fid_data-publication-and-presentation-scenario-press-release_final.pdf"},{name:"TRAILBLAZER-ALZ 2",nct:"NCT04437511",drug:"DONANEMAB",ind:"EARLY AD",ph:"PH3",result:"MET",readout:"2023-05",key:"iADRS +3.25 (low/medium tau) and +2.92 (combined), both p<0.001",sponsor:"Eli Lilly",src:"https://www.alzheimer-europe.org/news/eli-lilly-announces-positive-top-line-results-trailblazer-alz2-trial-donanemab"},{name:"SELECT",nct:"NCT03574597",drug:"SEMAGLUTIDE",ind:"OBESITY+CVD",ph:"PH3",result:"MET",readout:"2023-08",key:"HR 0.80 (95% CI 0.72-0.90), p<0.001",sponsor:"Novo Nordisk",src:"https://www.novonordisk.com/news-and-media/news-and-ir-materials/news-details.html?id=166301"},{name:"ATTAIN-1",nct:"NCT05869903",drug:"ORFORGLIPRON",ind:"OBESITY",ph:"PH3",result:"MET",readout:"2025-08",key:"36 mg: -11.2% vs -2.1% placebo, p<0.001",sponsor:"Eli Lilly",src:"https://www.hcplive.com/view/attain-1-orforglipron-achieves-up-to-12-weight-loss-in-phase-3-obesity-trial"},{name:"EV-302",nct:"NCT04223856",drug:"EV + PEMBRO",ind:"UROTHELIAL",ph:"PH3",result:"MET",readout:"2023-09",key:"PFS HR 0.45; OS HR 0.47; both p<0.001",sponsor:"Astellas / Pfizer (Seagen)",src:"https://www.sec.gov/Archives/edgar/data/1060736/000119312523239983/d558859dex991.htm"},{name:"DELLPHI-304",nct:"NCT05740566",drug:"TARLATAMAB",ind:"SCLC 2L",ph:"PH3",result:"MET",readout:"2025-04",key:"OS HR 0.60 (95% CI 0.47-0.77), p<0.001",sponsor:"Amgen",src:"https://www.tipranks.com/news/the-fly/amgen-says-phase-3-dellphi-304-trial-of-imdelltra-met-primary-endpoint"},{name:"HERCULES",nct:"NCT04411641",drug:"TOLEBRUTINIB",ind:"NRSPMS",ph:"PH3",result:"MET",readout:"2024-09",key:"HR 0.69 (95% CI 0.55-0.88), p=0.003",sponsor:"Sanofi",src:"https://www.sanofi.com/en/media-room/press-releases/2024/2024-09-02-05-00-00-2938875"},{name:"EVOKE",nct:"NCT04777396",drug:"ORAL SEMAGLUTIDE",ind:"EARLY AD",ph:"PH3",result:"MISSED",readout:"2025-11",key:"CDR-SB -0.08 (95% CI -0.35 to 0.20), p=0.57",sponsor:"Novo Nordisk",src:"https://www.novonordisk.com/news-and-media/news-and-ir-materials/news-details.html?id=916462"},{name:"RETHINK-ALZ",nct:"NCT04994483",drug:"SIMUFILAM",ind:"AD",ph:"PH3",result:"MISSED",readout:"2024-11",key:"ADAS-Cog12 -0.39 (p=0.43); ADCS-ADL +0.51 (p=0.40)",sponsor:"Cassava Sciences",src:"https://www.sec.gov/Archives/edgar/data/1069530/000117184324006545/exh_991.htm"},{name:"PHOENIX",nct:"NCT05021536",drug:"AMX0035",ind:"ALS",ph:"PH3",result:"MISSED",readout:"2024-03",key:"No ALSFRS-R difference vs placebo, p=0.667",sponsor:"Amylyx",src:"https://www.businesswire.com/news/home/20240308462671/en/Amylyx-Pharmaceuticals-Announces-Topline-Results-From-Global-Phase-3-PHOENIX-Trial-of-AMX0035-in-ALS"},{name:"EMBARK",nct:"NCT05096221",drug:"DELANDISTROGENE",ind:"DMD",ph:"PH3",result:"MISSED",readout:"2023-10",key:"NSAA +0.65 (95% CI -0.45 to 1.74), p=0.24",sponsor:"Sarepta (with Roche)",src:"https://www.parentprojectmd.org/?p=21821"},{name:"PADOVA",nct:"NCT04777331",drug:"PRASINEZUMAB",ind:"EARLY PD",ph:"PH2b",result:"MISSED",readout:"2024-12",key:"HR 0.84 (95% CI 0.69-1.01), p=0.066",sponsor:"Roche (with Prothena)",src:"https://www.biospace.com/press-releases/roches-phase-iib-study-of-prasinezumab-missed-primary-endpoint-but-suggests-possible-clinical-benefit-in-early-stage-parkinsons-disease"},{name:"ENHANCE-3",nct:"NCT05079230",drug:"MAGROLIMAB",ind:"AML",ph:"PH3",result:"FUTILITY",readout:"2024-02",key:"Stopped at interim for futility; final OS HR 1.18 (95% CI 0.85-1.64)",sponsor:"Gilead",src:"https://www.gilead.com/company/company-statements/2024/gilead-statement-on-discontinuation-of-phase-3-enhance-3-study-in-aml"}],ue={w:256,h:192,cols:8,rows:3};function g0(){const o=document.createElement("canvas");o.width=ue.w*ue.cols,o.height=ue.h*ue.rows;const e=o.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,o.width,o.height);const t=gt(31),s=(l,u)=>{const f=l%ue.cols*ue.w,p=Math.floor(l/ue.cols)*ue.h;e.save(),e.translate(f,p),e.beginPath(),e.rect(0,0,ue.w,ue.h),e.clip(),u(),e.restore()},a=(l,u,f,p=16,x=1)=>{e.globalAlpha=x,e.font=`${p}px VT323`,e.fillStyle="#fff",e.fillText(l,u,f),e.globalAlpha=1},i=(l,u,f,p,x=1)=>{e.globalAlpha=x,e.fillStyle="#fff",e.fillRect(l,u,f,p),e.globalAlpha=1},n=(l,u)=>(l+" ".repeat(u)).slice(0,u);for(let l=0;l<12;l++)s(l,()=>{const u=l%4;if(u===0||u===2){a("CT.GOV // PH2-3 READOUTS",8,18),a(`PG ${l+1}/12`,196,18,16,.7),i(8,24,240,1,.6);for(let f=0;f<9;f++){const p=$e[(l*5+f*3)%$e.length];a(n(p.name,13)+n(p.ph,5)+p.result,8,44+f*16,16,p.result==="MET"?1:.62)}a(">",8,186),i(18,176,8,12,.9)}else if(u===1){const f=$e[l*7%$e.length];a("TRIAL CARD",8,18),a(f.nct,150,18,16,.75),i(8,24,240,1,.6),a("NAME  "+f.name,8,44),a("DRUG  "+f.drug.slice(0,18),8,60),a("IND   "+f.ind,8,76),a("PHASE "+f.ph,8,92),a("READ  "+f.readout,8,108),i(8,118,240,1,.4),a("RESULT",8,140),a(f.result,90,142,28),a(f.key.slice(0,30),8,166,14,.7),a(f.key.slice(30,60),8,180,14,.7)}else{a("POS MODEL // CALIBRATION",8,18),i(8,24,240,1,.6),e.strokeStyle="#fff",e.lineWidth=1.5,e.globalAlpha=.5,e.strokeRect(14,34,104,104),e.strokeRect(138,34,104,104),e.globalAlpha=1,e.beginPath(),e.moveTo(14,138),e.lineTo(118,34),e.globalAlpha=.35,e.stroke(),e.globalAlpha=1,e.lineWidth=2,e.beginPath(),[0,.08,.2,.33,.47,.6,.71,.83,.93].forEach((f,p)=>{const x=14+p*13,m=138-(f+(t()-.5)*.05)*104;p?e.lineTo(x,m):e.moveTo(x,m)}),e.stroke(),e.beginPath(),e.moveTo(138,138);for(let f=1;f<=20;f++){const p=f/20,x=Math.pow(p,.32);e.lineTo(138+p*104,138-x*104)}e.stroke(),a("PRED vs OBS",22,156,14,.8),a("ROC",176,156,14,.8),a("LLM + GBM STACK",8,182,16,.85)}});const c=[["NQ Z6",21534.25],["ES Z6",6012.5],["YM Z6",44120],["RTY Z6",2391.4],["ZN Z6",111.78],["GC Z6",2718.9],["CL Z6",71.42],["VX X6",16.85]];for(let l=12;l<24;l++)s(l,()=>{const u=l%3;if(u===0)a("MONITOR  FUTURES",8,18),a("21:30",206,18,16,.75),i(8,24,240,1,.6),c.forEach(([f,p],x)=>{const m=(t()-.45)*p*.006;a(n(f,7)+n(p.toFixed(2),10)+(m>=0?"+":"")+m.toFixed(2),8,44+x*17,16,x===0?1:.78)});else if(u===1){a("NQ Z6  1-MIN  VWAP",8,18),i(8,24,240,1,.6);let f=120;const p=[];for(let m=0;m<46;m++){const M=f;f+=(t()-.46)*9+(m>18?1.2:0);const h=Math.max(M,f)+t()*4,y=Math.min(M,f)-t()*4,R=10+m*5.2;i(R+1.6,190-h*.9-10,.9,(h-y)*.9,.8),i(R,190-Math.max(M,f)*.9-10,4,Math.max(1.5,Math.abs(f-M)*.9),f>=M?1:.55),p.push(f)}e.strokeStyle="#fff",e.lineWidth=1.2,e.setLineDash([3,2]),e.beginPath();let x=0;p.forEach((m,M)=>{x+=m;const h=190-x/(M+1)*.9-10;M?e.lineTo(12+M*5.2,h):e.moveTo(12,h)}),e.stroke(),e.setLineDash([])}else{a("TIME & SALES  NQ Z6",8,18),i(8,24,240,1,.6);let f=21534.25;for(let p=0;p<10;p++)f+=Math.round((t()-.5)*6)*.25,a(`21:29:${String(58-p*5).padStart(2,"0")}  ${f.toFixed(2)}  ${1+Math.floor(t()*12)}`,8,44+p*15,16,p?.75:1)}});const r=new vt(o);return r.colorSpace=mt,r.generateMipmaps=!0,r.minFilter=bo,r.anisotropy=8,r}const w0=`
attribute float aPage; attribute float aZone; attribute float aOn;
varying vec2 vUv; varying float vPage; varying float vZone; varying float vOn;
void main() { vUv = uv; vPage = aPage; vZone = aZone; vOn = aOn;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`,x0=`
uniform sampler2D uAtlas; uniform vec2 uRes; uniform vec3 uBgG; uniform vec3 uTxG; uniform vec3 uBgA; uniform vec3 uTxA; uniform float uOn;
varying vec2 vUv; varying float vPage; varying float vZone; varying float vOn;
float rrect(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main() {
  vec2 p = (vUv - 0.5) * vec2(1.32, 1.0);
  float d = rrect(p, vec2(0.66, 0.5), 0.08);
  if (d > 0.0) discard;
  float page = vZone > 0.5 ? 12.0 + mod(vPage, 12.0) : mod(vPage, 12.0);
  vec2 cell = vec2(mod(page, ${ue.cols}.0), floor(page / ${ue.cols}.0));
  // canvas rows run down from the top; the texture's v runs up
  vec2 uv = vec2((cell.x + 0.03 + vUv.x * 0.94) / ${ue.cols}.0, 1.0 - (cell.y + 0.04 + (1.0 - vUv.y) * 0.92) / ${ue.rows}.0);
  float lum = texture2D(uAtlas, uv).r;
  vec3 bg = vZone > 0.5 ? uBgA : uBgG, tx = vZone > 0.5 ? uTxA : uTxG;
  vec3 col = mix(bg, tx, lum);
  float sc = uRes.y / 1080.0;
  col *= 0.86 + 0.14 * step(0.5, fract(gl_FragCoord.y / (4.5 * sc)));               // scanline grid, screen space
  float g = vUv.x * 0.75 + vUv.y * 0.55;                                              // two diagonal glare bands
  col += vec3(0.10) * (step(0.62, g) - step(0.70, g)) + vec3(0.06) * (step(0.78, g) - step(0.81, g));
  // switching on: dark until on, then the picture comes up dim and steadies (a warming tube)
  gl_FragColor = vec4(col * uOn * vOn * (vOn < 0.999 ? 0.6 : 1.0), 1.0);
}`,y0=`
attribute float aZone; attribute float aOn; varying vec2 vQ; varying float vZone; varying float vOn;
uniform vec2 uQuad;
void main() { vQ = (uv - 0.5) * uQuad; vZone = aZone; vOn = aOn;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`,b0=`
uniform vec2 uSize; uniform vec2 uRes; uniform vec3 uG; uniform vec3 uA; uniform float uOn;
varying vec2 vQ; varying float vZone; varying float vOn;
${it}
float rrect(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main() {
  float d = rrect(vQ, uSize * 0.5, 0.02) / uSize.y;       // distance from the screen edge, in screen heights
  if (d <= 0.0) discard;
  float aa = fwidth(d);
  float disc1 = 1.0 - smoothstep(0.17 - aa, 0.17 + aa, d), disc2 = 1.0 - smoothstep(0.42 - aa, 0.42 + aa, d);
  float sc = uRes.y / 1080.0;
  float cover = clamp(1.0 - d / 0.95, 0.0, 1.0); cover = cover * cover * 0.55;
  float dots = halftone(cover, 5.6 * sc) * step(0.17, d);
  float a = disc1 * 0.20 + disc2 * 0.085 + dots * 0.22;
  vec3 c = vZone > 0.5 ? uA : uG;
  gl_FragColor = vec4(c * a * uOn * vOn, 1.0);
}`;function M0(o,{res:e}={}){const t=g0(),s=o.length,a=new Y(d.crt.sw,d.crt.sh),i=new Float32Array(s),n=new Float32Array(s);o.forEach((A,T)=>{i[T]=A.page,n[T]=A.zone==="amber"?1:0});const c=new et(new Float32Array(s).fill(1),1);c.setUsage(Ko),a.setAttribute("aPage",new et(i,1)),a.setAttribute("aZone",new et(n,1)),a.setAttribute("aOn",c);const r={value:1},l=new ne({vertexShader:w0,fragmentShader:x0,uniforms:{uAtlas:{value:t},uRes:e,uOn:r,uBgG:{value:He.mid},uTxG:{value:He.hot},uBgA:{value:Oe.mid},uTxA:{value:Oe.hot}}}),u=new Fe(a,l,s),f=2.6,p=new Y(d.crt.sw*f,d.crt.sh*f*1.25);p.setAttribute("aZone",new et(n,1)),p.setAttribute("aOn",c);const x=new ne({vertexShader:y0,fragmentShader:b0,transparent:!0,depthWrite:!1,blending:jt,uniforms:{uSize:{value:new pe(d.crt.sw,d.crt.sh)},uQuad:{value:new pe(d.crt.sw*f,d.crt.sh*f*1.25)},uRes:e,uOn:r,uG:{value:He.phos},uA:{value:Oe.phos}}}),m=new Fe(p,x,s),M=new Ne,h=new st,y=new Vt,R=new z(1,1,1),O=new z;return o.forEach((A,T)=>{h.setFromEuler(y.set(0,A.ry,0)),u.setMatrixAt(T,M.compose(O.set(A.x,A.y,A.z),h,R));const w=new z(0,0,1).applyQuaternion(h);m.setMatrixAt(T,M.compose(O.set(A.x,A.y,A.z).addScaledVector(w,.006),h,R))}),u.frustumCulled=!1,m.frustumCulled=!1,m.renderOrder=2,{screens:u,glows:m,atlas:t,on:r,aOn:c}}const ao=new $t,wt=new z;class No extends Xo{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],s=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(s),this.setAttribute("position",new eo(e,3)),this.setAttribute("uv",new eo(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,s=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),s.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const s=new _t(t,6,1);return this.setAttribute("instanceStart",new tt(s,3,0)),this.setAttribute("instanceEnd",new tt(s,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const s=new _t(t,6,1);return this.setAttribute("instanceColorStart",new tt(s,3,0)),this.setAttribute("instanceColorEnd",new tt(s,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Jo(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $t);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ao.setFromBufferAttribute(t),this.boundingBox.union(ao))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mo),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const s=this.boundingSphere.center;this.boundingBox.getCenter(s);let a=0;for(let i=0,n=e.count;i<n;i++)wt.fromBufferAttribute(e,i),a=Math.max(a,s.distanceToSquared(wt)),wt.fromBufferAttribute(t,i),a=Math.max(a,s.distanceToSquared(wt));this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}Rt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new pe(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};At.line={uniforms:So.merge([Rt.common,Rt.fog,Rt.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class Io extends ne{static get type(){return"LineMaterial"}constructor(e){super({uniforms:So.clone(At.line.uniforms),vertexShader:At.line.vertexShader,fragmentShader:At.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Nt=new _e,no=new z,so=new z,Q=new _e,ee=new _e,xe=new _e,It=new z,Ut=new Ne,oe=new Yo,io=new z,xt=new $t,yt=new Mo,ye=new _e;let Se,Ke;function ro(o,e,t){return ye.set(0,0,-e,1).applyMatrix4(o.projectionMatrix),ye.multiplyScalar(1/ye.w),ye.x=Ke/t.width,ye.y=Ke/t.height,ye.applyMatrix4(o.projectionMatrixInverse),ye.multiplyScalar(1/ye.w),Math.abs(Math.max(ye.x,ye.y))}function S0(o,e){const t=o.matrixWorld,s=o.geometry,a=s.attributes.instanceStart,i=s.attributes.instanceEnd,n=Math.min(s.instanceCount,a.count);for(let c=0,r=n;c<r;c++){oe.start.fromBufferAttribute(a,c),oe.end.fromBufferAttribute(i,c),oe.applyMatrix4(t);const l=new z,u=new z;Se.distanceSqToSegment(oe.start,oe.end,u,l),u.distanceTo(l)<Ke*.5&&e.push({point:u,pointOnLine:l,distance:Se.origin.distanceTo(u),object:o,face:null,faceIndex:c,uv:null,uv1:null})}}function k0(o,e,t){const s=e.projectionMatrix,i=o.material.resolution,n=o.matrixWorld,c=o.geometry,r=c.attributes.instanceStart,l=c.attributes.instanceEnd,u=Math.min(c.instanceCount,r.count),f=-e.near;Se.at(1,xe),xe.w=1,xe.applyMatrix4(e.matrixWorldInverse),xe.applyMatrix4(s),xe.multiplyScalar(1/xe.w),xe.x*=i.x/2,xe.y*=i.y/2,xe.z=0,It.copy(xe),Ut.multiplyMatrices(e.matrixWorldInverse,n);for(let p=0,x=u;p<x;p++){if(Q.fromBufferAttribute(r,p),ee.fromBufferAttribute(l,p),Q.w=1,ee.w=1,Q.applyMatrix4(Ut),ee.applyMatrix4(Ut),Q.z>f&&ee.z>f)continue;if(Q.z>f){const O=Q.z-ee.z,A=(Q.z-f)/O;Q.lerp(ee,A)}else if(ee.z>f){const O=ee.z-Q.z,A=(ee.z-f)/O;ee.lerp(Q,A)}Q.applyMatrix4(s),ee.applyMatrix4(s),Q.multiplyScalar(1/Q.w),ee.multiplyScalar(1/ee.w),Q.x*=i.x/2,Q.y*=i.y/2,ee.x*=i.x/2,ee.y*=i.y/2,oe.start.copy(Q),oe.start.z=0,oe.end.copy(ee),oe.end.z=0;const M=oe.closestPointToPointParameter(It,!0);oe.at(M,io);const h=Qo.lerp(Q.z,ee.z,M),y=h>=-1&&h<=1,R=It.distanceTo(io)<Ke*.5;if(y&&R){oe.start.fromBufferAttribute(r,p),oe.end.fromBufferAttribute(l,p),oe.start.applyMatrix4(n),oe.end.applyMatrix4(n);const O=new z,A=new z;Se.distanceSqToSegment(oe.start,oe.end,A,O),t.push({point:A,pointOnLine:O,distance:Se.origin.distanceTo(A),object:o,face:null,faceIndex:p,uv:null,uv1:null})}}}class A0 extends N{constructor(e=new No,t=new Io({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,s=e.attributes.instanceEnd,a=new Float32Array(2*t.count);for(let n=0,c=0,r=t.count;n<r;n++,c+=2)no.fromBufferAttribute(t,n),so.fromBufferAttribute(s,n),a[c]=c===0?0:a[c-1],a[c+1]=a[c]+no.distanceTo(so);const i=new _t(a,2,1);return e.setAttribute("instanceDistanceStart",new tt(i,1,0)),e.setAttribute("instanceDistanceEnd",new tt(i,1,1)),this}raycast(e,t){const s=this.material.worldUnits,a=e.camera;a===null&&!s&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const i=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Se=e.ray;const n=this.matrixWorld,c=this.geometry,r=this.material;Ke=r.linewidth+i,c.boundingSphere===null&&c.computeBoundingSphere(),yt.copy(c.boundingSphere).applyMatrix4(n);let l;if(s)l=Ke*.5;else{const f=Math.max(a.near,yt.distanceToPoint(Se.origin));l=ro(a,f,r.resolution)}if(yt.radius+=l,Se.intersectsSphere(yt)===!1)return;c.boundingBox===null&&c.computeBoundingBox(),xt.copy(c.boundingBox).applyMatrix4(n);let u;if(s)u=Ke*.5;else{const f=Math.max(a.near,xt.distanceToPoint(Se.origin));u=ro(a,f,r.resolution)}xt.expandByScalar(u),Se.intersectsBox(xt)!==!1&&(s?S0(this,t):k0(this,a,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Nt),this.material.uniforms.resolution.value.set(Nt.z,Nt.w))}}function R0(o,{width:e=.011,color:t=30}={}){const s=new No;s.setPositions(o);const a=new Io({linewidth:e,worldUnits:!0});a.color.setHex(t,X),a.polygonOffset=!0,a.polygonOffsetFactor=-2,a.polygonOffsetUnits=-6;const i=new A0(s,a);return i.frustumCulled=!1,i.renderOrder=1,{lines:i,material:a,setResolution:(n,c)=>a.resolution.set(n,c)}}const le={street:-150,moonAz:.05,moonEl:.036,moonR:.012},E0=`
attribute vec4 aInfo;   // x: band (0 near .. 2 far), y: lit fraction, z: seed, w: warm share
varying vec3 vW; varying vec3 vN; varying vec4 vInfo; varying vec3 vSize;
void main() {
  vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vW = w.xyz; vInfo = aInfo;
  mat3 m3 = mat3(instanceMatrix); vSize = vec3(length(m3[0]), length(m3[1]), length(m3[2]));
  vN = normalize(m3 * normal / (vSize * vSize));
  gl_Position = projectionMatrix * viewMatrix * w;
}`,C0=`
uniform vec3 uBand0; uniform vec3 uBand1; uniform vec3 uBand2; uniform vec3 uWin; uniform vec3 uWin2; uniform vec3 uWarm; uniform vec3 uRim;
uniform vec3 uMoonDir; uniform vec2 uRes;
varying vec3 vW; varying vec3 vN; varying vec4 vInfo; varying vec3 vSize;
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main() {
  vec3 n = normalize(vN);
  float band = vInfo.x;
  vec3 base = band < 0.5 ? uBand0 : (band < 1.5 ? uBand1 : uBand2);
  if (n.y > 0.5) { gl_FragColor = vec4(base * 0.8, 1.0); return; }   // roofs
  // facade coordinates in metres: along the face and up
  vec2 f = abs(n.x) > 0.5 ? vec2(vW.z, vW.y) : vec2(vW.x, vW.y);
  vec2 cell = floor(f / vec2(3.1, 3.8)); vec2 inC = fract(f / vec2(3.1, 3.8));
  float r = h21(cell + vInfo.z * 17.0);
  float lit = step(1.0 - vInfo.y, r) * step(0.25, inC.x) * step(inC.x, 0.75) * step(0.3, inC.y) * step(inC.y, 0.72);
  // whole dark floors and dark columns, like real towers at night
  lit *= step(0.18, h21(vec2(cell.y, vInfo.z))) * step(0.12, h21(vec2(cell.x * 3.1, vInfo.z + 2.0)));
  vec3 wc = r > 0.97 - vInfo.w ? uWarm : mix(uWin, uWin2, step(0.55, h21(cell + 3.0)));
  vec3 col = mix(base, wc * (band > 1.5 ? 0.75 : 1.0), lit);
  // a thin rim on the side of the tower facing the moon
  float facing = dot(n, normalize(vec3(uMoonDir.x, 0.0, uMoonDir.z)));
  col = mix(col, uRim, step(0.35, facing) * (band < 1.5 ? 0.55 : 0.3));
  gl_FragColor = vec4(col, 1.0);
}`,L0=`
uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uLow; uniform vec2 uRes; uniform vec3 uMoonDir; uniform float uMoonR;
uniform vec3 uMoon; uniform vec3 uHalo;
// (T4, option A, his pick 2026-11-02: the moon through the window IS Act 4's printed Moon. uMoon4: Act 4's own first
// frame (act4.renderHandoff), seen through the floor's last camera (uMoon4VP): each sky point is looked up where that
// camera saw it, so the picture is fixed in the sky while the camera flies out, and on the last frame it is Act 4's
// first, pixel for pixel. Inside its disc (uMoon4UV, radius uMoon4R, uv units) it replaces the comic face; the halos stay
// the floor's. The floor's grade (post3: saturation, gamma, gain) is undone first, so the print keeps its own inks.)
uniform sampler2D uMoon4; uniform float uMoon4On; uniform mat4 uMoon4VP; uniform vec2 uMoon4UV; uniform vec2 uMoon4R; uniform vec3 uGrade;
varying vec3 vDir;
vec3 ungrade(vec3 y) { vec3 c1 = pow(max(y / uGrade.z, 0.0), vec3(1.0 / uGrade.y)); float lu = dot(c1, vec3(0.299, 0.587, 0.114)); return lu + (c1 - lu) / uGrade.x; }
${it}
void main() {
  vec3 d = normalize(vDir); float el = d.y; float sc = uRes.y / 1080.0;
  // flat bands with dot-screen edges: the glow dome just above the skyline
  float b1 = halftone(smoothstep(0.16, 0.06, el), 4.3 * sc), b2 = halftone(smoothstep(0.07, 0.015, el), 4.3 * sc);
  vec3 col = b2 > 0.5 ? uLow : (b1 > 0.5 ? uMid : uTop);
  // the moon: flat disc, two hard halo discs (1 : 1.6), a dot ring
  float a = acos(clamp(dot(d, uMoonDir), -1.0, 1.0));
  float aa = fwidth(a);
  float disc = 1.0 - smoothstep(uMoonR - aa, uMoonR + aa, a);
  float h1 = 1.0 - smoothstep(uMoonR * 1.9 - aa, uMoonR * 1.9 + aa, a), h2 = 1.0 - smoothstep(uMoonR * 3.0 - aa, uMoonR * 3.0 + aa, a);
  float ring = halftone(clamp(1.0 - (a - uMoonR * 3.0) / (uMoonR * 2.4), 0.0, 1.0) * 0.5, 5.6 * sc) * step(uMoonR * 3.0, a);
  col = mix(col, mix(col, uHalo, 0.55), h2); col = mix(col, uHalo, h1 * 0.75); col = mix(col, uHalo, ring * 0.6);
  // the face: three flat pale-grey maria blobs (no gradient)
  vec2 mp = vec2(dot(d, normalize(cross(vec3(0.0, 1.0, 0.0), uMoonDir))), d.y - uMoonDir.y) / uMoonR;
  // the near side's maria as flat shapes (Imbrium upper left, Serenitatis + Tranquillitatis right of centre, Procellarum
  // down the left edge, Nubium low), wobbly edges, one pale grey: a comic moon, not a target
  vec2 q = mp + 0.035 * vec2(sin(mp.y * 13.0), sin(mp.x * 11.0));
  float maria = 0.0;
  maria = max(maria, step(length((q - vec2(-0.30, 0.34)) * vec2(1.0, 1.25)), 0.25));
  maria = max(maria, step(length((q - vec2(0.16, 0.30)) * vec2(1.2, 1.0)), 0.15));
  maria = max(maria, step(length((q - vec2(0.30, 0.04)) * vec2(1.0, 1.4)), 0.17));
  maria = max(maria, step(length((q - vec2(-0.55, -0.05)) * vec2(1.8, 0.9)), 0.22));
  maria = max(maria, step(length((q - vec2(-0.12, -0.42)) * vec2(1.3, 1.0)), 0.14));
  maria = max(maria, step(length((q - vec2(0.06, 0.02)) * vec2(1.0, 1.0)), 0.07));
  col = mix(col, mix(uMoon, vec3(0.80, 0.84, 0.90), maria), disc);
  if (uMoon4On > 0.5) {
    vec4 cl = uMoon4VP * vec4(vDir, 1.0); vec2 uv = cl.xy / max(cl.w, 1e-6) * 0.5 + 0.5;
    vec3 m4 = texture2D(uMoon4, uv).rgb;   // (sampled outside the branch: the mip level needs this pixel's neighbours)
    float in4 = step(length((uv - uMoon4UV) / uMoon4R), 1.0) * step(0.0, cl.w);
    col = mix(col, ungrade(m4), in4);
  }
  gl_FragColor = vec4(col, 1.0);
}`;function T0({res:o}){const e=new Zt,t=new Ft(40,16/9,15,9e3),s=gt(91),a=new z(Math.sin(le.moonAz)*Math.cos(le.moonEl),Math.sin(le.moonEl),-Math.cos(le.moonAz)*Math.cos(le.moonEl)),i=h=>new Z().setHex(h,X),n=new ne({side:e0,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w; }",fragmentShader:L0,uniforms:{uTop:{value:i(132895)},uMid:{value:i(465214)},uLow:{value:i(862814)},uRes:o,uMoonDir:{value:a},uMoonR:{value:le.moonR},uMoon:{value:i(16054267)},uHalo:{value:i(2776478)},uMoon4:{value:null},uMoon4On:{value:0},uMoon4VP:{value:new Ne},uMoon4UV:{value:new pe(.5,.5)},uMoon4R:{value:new pe(.1,.1)},uGrade:{value:new z(1,1,1)}}}),c=new N(new t0(8e3,32,16),n);c.renderOrder=-1,e.add(c);const r=[];for(let h=0;h<1400;h++){const y=(s()-.5)*1.5,R=260+Math.pow(s(),1.5)*3400,O=Math.sin(y)*R,A=-Math.cos(y)*R-30,T=18+s()*34,w=18+s()*34;let C=Math.exp(3.9+s()*1+(s()<.14?.75:0));R>900&&R<1900&&y<-.08&&y>-.5&&(C*=1.5),Math.abs(y-le.moonAz)<.09&&(C=Math.min(C,150+R*Math.tan(le.moonEl-.03)));const g=R<380?0:R<1200?1:2;r.push({x:O,z:A,w:T,d:w,h:C,band:g,lit:.22+s()*.3,seed:s(),warm:s()<.3?.06:0})}const l=[{x:-330,z:-1650,w:70,d:60,h:420,band:1,lit:.45,seed:.33,warm:.04,spire:!0},{x:420,z:-2300,w:50,d:50,h:360,band:2,lit:.5,seed:.71,warm:0,spire:!0}];for(const h of l)r.push(h);const u=new fe(1,1,1).translate(0,.5,0),f=new Float32Array(r.length*4),p=new ne({vertexShader:E0,fragmentShader:C0,uniforms:{uBand0:{value:i(264994)},uBand1:{value:i(662596)},uBand2:{value:i(1323103)},uWin:{value:i(3776466)},uWin2:{value:i(6720182)},uWarm:{value:i(14721626)},uRim:{value:i(5211844)},uMoonDir:{value:a},uRes:o}}),x=new Fe(u,p,r.length),m=new Ne;r.forEach((h,y)=>{m.makeScale(h.w,h.h,h.d).setPosition(h.x,le.street,h.z),x.setMatrixAt(y,m),f.set([h.band,h.lit,h.seed,h.warm],y*4)}),u.setAttribute("aInfo",new et(f,4)),x.frustumCulled=!1,e.add(x);const M=new ko({color:i(10470376)});for(const h of l){const y=le.street+h.h;new N(new fe(h.w*.62,40,h.d*.62).translate(0,20,0),p.clone()).position.set(h.x,y,h.z);const O=new N(new fe(h.w*.34,26,h.d*.34).translate(0,13,0),M);O.position.set(h.x,y+40,h.z);const A=new N(new Ao(.8,2.6,70,6).translate(0,35,0),M);A.position.set(h.x,y+66,h.z),e.add(O,A)}return{scene:e,camera:t,moonDir:a,skyMat:n,sync(h){t.position.copy(h.position),t.quaternion.copy(h.quaternion),t.fov=h.fov,t.aspect=h.aspect,t.updateProjectionMatrix()}}}const P0=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform vec2 uRes; uniform float uNear; uniform float uFar;
uniform float uFocus; uniform float uRange; uniform float uMis; uniform float uPlane; uniform float uRim; uniform float uSat; uniform float uGamma; uniform float uGain;   // 0: shift G, 1: shift R
varying vec2 vUv;
float linDepth(vec2 uv) { float z = texture2D(tDepth, uv).r * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
void main() {
  vec3 col = texture2D(tColor, vUv).rgb;
  // rim light (rule 13): a silhouette standing in front of something bright gets a hard ~3 px line of that light along
  // its edge, like the films' coloured rims; no blur, just the nearest bright neighbour behind it
  {
    float sc0 = uRes.y / 1080.0; float zc = linDepth(vUv); vec3 rim = vec3(0.0);
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.78539816; vec2 o = vec2(cos(a), sin(a)) * 3.0 * sc0 / uRes;
      float zn = linDepth(vUv + o); vec3 cn = texture2D(tColor, vUv + o).rgb;
      float ln = max(cn.r, max(cn.g, cn.b));
      if (zn > zc + 0.1 + zc * 0.05 && ln > 0.42) rim = max(rim, cn);
    }
    float hasRim = step(0.001, max(rim.r, max(rim.g, rim.b)));
    col = mix(col, rim * 0.95, hasRim * 0.9 * uRim);
  }
  if (uMis > 0.0) {
    float sc = uRes.y / 1080.0;
    float z = linDepth(vUv);
    float coc = clamp(abs(z - uFocus) / uRange, 0.0, 1.0);
    float off = floor(coc * uMis * sc + 0.5) / uRes.x;            // whole pixels: the plate is shifted, not smeared
    vec2 suv = vUv + vec2(off, 0.0);
    vec3 sh = texture2D(tColor, suv).rgb;
    // shift within the same depth layer only: an in-focus figure never smears onto the wall behind it
    float zs = linDepth(suv);
    if (abs(zs - z) < max(0.6, z * 0.3)) { if (uPlane < 0.5) col.g = sh.g; else col.r = sh.r; }
  }
  // grade (his note: punchier, more colour): deeper blacks, a little more saturation; flat inks stay flat
  float lu = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(lu), col, uSat);
  col = pow(max(col, 0.0), vec3(uGamma)) * uGain;
  gl_FragColor = vec4(col, 1.0);
}`;function z0(o,{msaa:e=4}={}){new pe;const t=new o0(1,1);t.type=a0;const s=new Ro(1,1,{samples:e,depthTexture:t,type:Eo}),a=new N(new Y(2,2),new ne({vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:P0,depthTest:!1,depthWrite:!1,uniforms:{tColor:{value:s.texture},tDepth:{value:t},uRes:{value:new pe},uNear:{value:.05},uFar:{value:120},uFocus:{value:5},uRange:{value:12},uMis:{value:0},uPlane:{value:0},uRim:{value:1},uSat:{value:1.45},uGamma:{value:1.12},uGain:{value:1.1}}})),i=new Zt;i.add(a);const n=new n0(-1,1,1,-1,0,1),c=a.material.uniforms;return{rt:s,U:c,setSize(r,l){const u=o.getPixelRatio();s.setSize(Math.round(r*u),Math.round(l*u)),c.uRes.value.set(Math.round(r*u),Math.round(l*u))},render(r,l,u,f=null){c.uNear.value=u.near,c.uFar.value=u.far;const p=o.autoClear;o.autoClear=!1,o.setRenderTarget(s),o.setClearColor(0,1),o.clear(!0,!0,!0),r.sync(u),o.render(r.scene,r.camera),o.clear(!1,!0,!1),o.render(l,u),o.setRenderTarget(f),o.render(i,n),o.setRenderTarget(null),o.autoClear=p}}}const pt=" ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-./+&'",bt={rate:8,drop:.04},Uo=[["TRIAL",17],["DRUG",14],["INDICATION",11],["PH",4],["READOUT",7],["RESULT",8]],nt=Uo.reduce((o,[,e])=>o+e+1,-1),ze=7,D={w:3072,h:640,m:26,head:74,lab:36},Ge=(D.w-D.m*2)/nt,Ve=(D.h-D.m-D.head-D.lab-10)/ze,je=(o,e)=>(o+" ".repeat(e)).slice(0,e).toUpperCase().replace(/[^ A-Z0-9\-./+&']/g," ");function O0(o){const e=o.result==="FUTILITY"?"FUTILITY":o.result;return[je(o.name,17),je(o.drug,14),je(o.ind,11),je(o.ph,4),je(o.readout.replace("-","."),7),je(e,8)].join(" ")}const N0=Array.from({length:Math.ceil($e.length/ze)},(o,e)=>$e.slice(e*ze,e*ze+ze).map(O0)),I0=["","","         T H E   F L O O R","","       N E W   Y O R K   2 1 : 3 0","",""].map(o=>je(o,nt));function U0(o,e,t,s){const a=pt.length,i=Math.max(0,s-t),n=Math.floor(i*bt.rate),c=i-n/bt.rate,r=[];for(let l=0;l<ze;l++)for(let u=0;u<nt;u++){const f=Math.max(0,pt.indexOf((o[l]??"")[u]??" ")),p=Math.max(0,pt.indexOf((e[l]??"")[u]??" ")),x=(p-f+a)%a;if(n>=x){r.push([p,p,1]);continue}const m=(f+n)%a,M=(f+n+1)%a;r.push(c<bt.drop?[m,M,c/bt.drop]:[M,M,1])}return r}function D0({res:o}){const e=document.createElement("canvas");e.width=D.w,e.height=D.h;const t=e.getContext("2d"),s=M=>{const h=document.createElement("canvas");h.width=Math.ceil(Ge)*pt.length,h.height=Math.ceil(Ve);const y=h.getContext("2d");return y.fillStyle="#121418",y.fillRect(0,0,h.width,h.height),y.font=`600 ${Math.round(Ve*.78)}px Oswald`,y.textAlign="center",y.textBaseline="middle",y.fillStyle=M,[...pt].forEach((R,O)=>y.fillText(R,O*Math.ceil(Ge)+Ge/2,Ve*.53)),h},a={cream:s("#efe8d4"),met:s("#46ec98"),miss:s("#ff5a6e")},i=nt-8,n=new vt(e);n.colorSpace=mt,n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=bo;function c(){t.fillStyle="#08090c",t.fillRect(0,0,D.w,D.h),t.font=`600 ${D.head*.62}px Oswald`,t.fillStyle="#efe8d4",t.textBaseline="middle",t.textAlign="left",t.fillText("CLINICAL TRIALS",D.m,D.m+D.head*.45),t.textAlign="right",t.fillStyle="#b9b2a0",t.fillText("PHASE 2-3  ·  READOUTS 2023-2026",D.w-D.m,D.m+D.head*.45),t.font=`500 ${D.lab*.62}px Oswald`,t.textAlign="left",t.fillStyle="#8f897b";let M=0;for(const[h,y]of Uo)t.fillText(h,D.m+M*Ge+4,D.m+D.head+D.lab*.5),M+=y+1}function r(M,h,y,R,O,A){const T=D.m+h*Ge,w=D.m+D.head+D.lab+6+M*Ve,C=Ge-3,g=Ve-5,E=Math.ceil(Ge),S=(L,b,k,I)=>t.drawImage(A,L*E,b?0:Ve/2,E-3,Ve/2-2.5,T,k,C,I);if(S(R,!0,w,g/2),S(y,!1,w+g/2,g/2),O<1){const L=Math.PI*O*O,b=Math.cos(L);t.save(),b>0?(S(y,!0,w+g/2-g/2*b,g/2*b),t.fillStyle="rgba(0,0,0,"+(.35*(1-b)).toFixed(3)+")",t.fillRect(T,w+g/2-g/2*b,C,g/2*b)):(S(R,!1,w+g/2,g/2*-b),t.fillStyle="rgba(255,255,255,"+(.12*(1+b)).toFixed(3)+")",t.fillRect(T,w+g/2,C,g/2*-b)),t.restore()}t.fillStyle="#000",t.fillRect(T,w+g/2-1.5,C,3)}let l="";function u(M,h){const y=M.map(R=>R.join(",")).join(";")+h.join("");y!==l&&(l=y,c(),M.forEach(([R,O,A],T)=>{const w=Math.floor(T/nt),C=T%nt,g=C>=i?h[w]:null;r(w,C,R,O,A,g==="MET"?a.met:g?a.miss:a.cream)}),n.needsUpdate=!0)}const f=new ne({uniforms:{uMap:{value:n},uRes:o,uLit:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D uMap; uniform vec2 uRes; uniform float uLit; varying vec2 vUv;
      ${it}
      void main(){ vec3 c = texture2D(uMap, vUv).rgb; float sc = uRes.y / 1080.0;
        float lit = halftone(smoothstep(0.08, 0.3, vUv.y), 4.5 * sc);
        c *= mix(0.62, 1.0, lit) * uLit; gl_FragColor = vec4(c, 1.0); }`}),p=8.6,x=8.6*D.h/D.w;return{face:new N(new Y(p,x),f),W:p,H:x,tex:n,draw:u,canvas:e}}const lo={A:"01110 10001 10001 11111 10001 10001 10001",B:"11110 10001 10001 11110 10001 10001 11110",C:"01110 10001 10000 10000 10000 10001 01110",D:"11100 10010 10001 10001 10001 10010 11100",E:"11111 10000 10000 11110 10000 10000 11111",F:"11111 10000 10000 11110 10000 10000 10000",G:"01110 10001 10000 10111 10001 10001 01111",H:"10001 10001 10001 11111 10001 10001 10001",I:"01110 00100 00100 00100 00100 00100 01110",J:"00111 00010 00010 00010 00010 10010 01100",K:"10001 10010 10100 11000 10100 10010 10001",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",N:"10001 10001 11001 10101 10011 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 10001 10001 11110 10000 10000 10000",Q:"01110 10001 10001 10001 10101 10010 01101",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",T:"11111 00100 00100 00100 00100 00100 00100",U:"10001 10001 10001 10001 10001 10001 01110",V:"10001 10001 10001 10001 10001 01010 00100",W:"10001 10001 10001 10101 10101 10101 01010",X:"10001 10001 01010 00100 01010 10001 10001",Y:"10001 10001 10001 01010 00100 00100 00100",Z:"11111 00001 00010 00100 01000 10000 11111",0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11111 00010 00100 00010 00001 10001 01110",4:"00010 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 01110 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",".":"00000 00000 00000 00000 00000 01100 01100",",":"00000 00000 00000 00000 01100 00100 01000","-":"00000 00000 00000 11111 00000 00000 00000","+":"00000 00100 00100 11111 00100 00100 00000","/":"00000 00001 00010 00100 01000 10000 00000",":":"00000 01100 01100 00000 01100 01100 00000","^":"00000 00100 01110 11111 00000 00000 00000",v:"00000 00000 11111 01110 00100 00000 00000","@":"01110 10001 10111 10101 10111 10000 01110","%":"11000 11001 00010 00100 01000 10011 00011","(":"00010 00100 01000 01000 01000 00100 00010",")":"01000 00100 00010 00010 00010 00100 01000","*":"00000 00000 00100 01110 00100 00000 00000"," ":"00000 00000 00000 00000 00000 00000 00000"};function co(o){const e=[];for(const i of o.toUpperCase().replace(/[▲]/g,"^").replace(/[▼]/g,"v")){const n=(lo[i]??lo[" "]).split(" ");for(let c=0;c<5;c++)e.push(n.map(r=>r[c]==="1"?255:0));e.push([0,0,0,0,0,0,0])}const t=e.length,s=new Uint8Array(t*7);e.forEach((i,n)=>i.forEach((c,r)=>{s[r*t+n]=c}));const a=new s0(s,t,7,i0);return a.needsUpdate=!0,a.magFilter=to,a.minFilter=to,{tex:a,w:t}}const lt={rows:9,height:.26,pitch:.26/9,colsPerStep:2};function H0({length:o,res:e,message:t}){let s=co(t);const a=Math.round(o/lt.pitch),i=new ne({uniforms:{uMsg:{value:s.tex},uLen:{value:s.w},uScroll:{value:0},uCols:{value:a},uRes:e,uOn:{value:Oe.phos},uHot:{value:Oe.hot},uOff:{value:new Z().setHex(2756612,X)},uLit:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D uMsg; uniform float uLen; uniform float uScroll; uniform float uCols; uniform vec3 uOn; uniform vec3 uHot; uniform vec3 uOff; uniform float uLit;
      varying vec2 vUv;
      void main(){
        vec2 g = vec2(vUv.x * uCols, vUv.y * ${lt.rows}.0); vec2 cell = floor(g); vec2 f = fract(g) - 0.5;
        float row = ${lt.rows-2}.0 - cell.y;                    // bitmap row 0 = top LED row (cell.y = 7)
        float col = mod(cell.x + uScroll, uLen);
        float on = ((row >= 0.0 && row <= 6.0) ? texelFetch(uMsg, ivec2(int(col), int(row)), 0).r : 0.0) * uLit;
        float d = length(f); float aa = fwidth(d) * 0.8;
        float led = 1.0 - smoothstep(0.36 - aa, 0.36 + aa, d), core = 1.0 - smoothstep(0.17 - aa, 0.17 + aa, d);
        vec3 c = mix(vec3(0.012, 0.006, 0.004), uOff, led);
        c = mix(c, uOn, led * on); c = mix(c, uHot, core * on);
        // far away the dots average to the glow, so the band never shimmers
        float far = smoothstep(0.35, 0.9, fwidth(g.x));
        c = mix(c, mix(uOff * 0.5, uOn * 0.62, on), far);
        gl_FragColor = vec4(c, 1.0); }`});return{mesh:new N(new Y(o,lt.height),i),mat:i,cols:a,setMessage(c){s=co(c),i.uniforms.uMsg.value=s.tex,i.uniforms.uLen.value=s.w},update(c){i.uniforms.uScroll.value=Math.round(c*12)*lt.colsPerStep}}}function B0(o,{y:e,res:t}){const s=new Y(1.2,.6).rotateX(Math.PI/2),a=new Float32Array(o.length);o.forEach((r,l)=>{a[l]=r.on??0}),s.setAttribute("aOn",new et(a,1));const i=new ne({uniforms:{uRes:t,uOff:{value:new Z().setHex(857126,X)},uCell:{value:new Z().setHex(1976900,X)},uLit:{value:new Z().setHex(14674678,X)},uLitCell:{value:new Z().setHex(9414340,X)}},vertexShader:"attribute float aOn; varying vec2 vUv; varying float vOn; void main(){ vUv = uv; vOn = aOn; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 uOff; uniform vec3 uCell; uniform vec3 uLit; uniform vec3 uLitCell; varying vec2 vUv; varying float vOn;
      void main(){
        // parabolic louvre: 8 x 4 cells, drawn as cell edges; far away the edges average out (no shimmer)
        vec2 q = vUv * vec2(8.0, 4.0); vec2 d = abs(fract(q) - 0.5); vec2 w = max(fwidth(q), vec2(1e-5));
        float edge = max(smoothstep(0.5 - w.x * 1.1, 0.5 - w.x * 0.1, d.x), smoothstep(0.5 - w.y * 1.1, 0.5 - w.y * 0.1, d.y));
        float far = smoothstep(0.22, 0.5, max(w.x, w.y)); edge = mix(edge, 0.3, far);
        vec2 pe = min(vUv, 1.0 - vUv) / max(fwidth(vUv), vec2(1e-5));
        float rim = 1.0 - smoothstep(1.2, 2.0, min(pe.x, pe.y));
        vec3 c = vOn > 0.5 ? mix(uLit, uLitCell, edge * 0.7) : mix(uOff, uCell, edge);
        c = mix(c, vOn > 0.5 ? uLit : vec3(0.02, 0.03, 0.07), rim);
        gl_FragColor = vec4(c, 1.0); }`}),n=new Fe(s,i,o.length),c=new Ne;return o.forEach((r,l)=>n.setMatrixAt(l,c.makeTranslation(r.x,e,r.z))),n.frustumCulled=!1,{mesh:n,mat:i,aOn:s.attributes.aOn}}function _0(o,{top:e,res:t}){const s=new Et,a=new ne({transparent:!0,depthWrite:!1,blending:jt,uniforms:{uRes:t,uC:{value:new Z().setHex(6281456,X)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec2 uRes; uniform vec3 uC; varying vec2 vUv;
      ${it}
      void main(){ float v = 1.0 - vUv.y;                       // 0 at the fixture, 1 at the floor
        float hw = mix(0.36, 0.5, v); float x = abs(vUv.x - 0.5);
        if (x > hw) discard;
        float cover = pow(max(1.0 - v * 1.8, 0.0), 2.0) * 0.22 * (1.0 - smoothstep(hw * 0.4, hw * 0.8, x));
        float d = halftone(cover, 4.6 * uRes.y / 1080.0);
        gl_FragColor = vec4(uC * d * 0.32, 1.0); }`}),i=o.map(n=>{const c=new N(new Y(1.5,e).translate(0,-e/2,0),a);return c.position.set(n.x,e,n.z),c.renderOrder=5,c.frustumCulled=!1,s.add(c),c});return{group:s,face(n){for(const c of i)c.rotation.y=Math.atan2(n.position.x-c.position.x,n.position.z-c.position.z)}}}const F0=[["NEW YORK",21,30],["LONDON",2,30],["TOKYO",11,30],["HONG KONG",10,30]];function W0(){const e=document.createElement("canvas");e.width=256*4,e.height=320;const t=e.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,e.width,e.height),F0.forEach(([a,i,n],c)=>{const r=c*256+128,l=256/2,u=256*.44;t.fillStyle="#e9e3cf",t.beginPath(),t.arc(r,l,u,0,Math.PI*2),t.fill(),t.lineWidth=10,t.strokeStyle="#1b1c22",t.stroke(),t.strokeStyle="#1b1c22";for(let x=0;x<12;x++){const m=x/12*Math.PI*2;t.lineWidth=x%3?4:8,t.beginPath(),t.moveTo(r+Math.sin(m)*u*.78,l-Math.cos(m)*u*.78),t.lineTo(r+Math.sin(m)*u*.92,l-Math.cos(m)*u*.92),t.stroke()}const f=(i%12+n/60)/12*Math.PI*2,p=n/60*Math.PI*2;t.lineCap="round",t.lineWidth=12,t.beginPath(),t.moveTo(r,l),t.lineTo(r+Math.sin(f)*u*.5,l-Math.cos(f)*u*.5),t.stroke(),t.lineWidth=7,t.beginPath(),t.moveTo(r,l),t.lineTo(r+Math.sin(p)*u*.78,l-Math.cos(p)*u*.78),t.stroke(),t.fillStyle="#e9e3cf",t.font="600 40px Oswald",t.textAlign="center",t.textBaseline="middle",t.fillText(a,r,286)});const s=new vt(e);return s.colorSpace=mt,s.anisotropy=8,s}function q0({res:o,lines:e}){const t=gt(17),s=new Et,a=W0(),i=g=>new ne({uniforms:{uMap:{value:a},uI:{value:g}},transparent:!0,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D uMap; uniform float uI; varying vec2 vUv;
      void main(){ vec2 uv = vec2((uI + vUv.x) / 4.0, vUv.y); vec4 c = texture2D(uMap, uv);
        float a = max(c.r, max(c.g, c.b)) > 0.05 ? 1.0 : 0.0; if (a < 0.5) discard; gl_FragColor = vec4(c.rgb * vec3(0.78, 0.82, 0.9), 1.0); }`}),n=new Y(.26,.26*320/256);[[-1.95-.145,0],[-1.95+.145,1],[1.95-.145,2],[1.95+.145,3]].forEach(([g,E])=>{const S=new N(n,i(E));S.position.set(g,2.62,-8.65+.312),s.add(S)});const c=document.createElement("canvas");c.width=1024,c.height=64;const r=c.getContext("2d");r.fillStyle="#d9d2bd",r.fillRect(0,0,1024,64),r.fillStyle="#16161c",r.font="600 44px Oswald",r.textAlign="center",r.textBaseline="middle";for(let g=0;g<16;g++)r.fillText(String(g+1).padStart(2,"0"),g*64+32,34);const l=new vt(c);l.colorSpace=mt,d.pods.forEach((g,E)=>{for(const S of[-1,1]){const L=E*2+(S>0?1:0),b=new Y(.16,.16),k=b.attributes.uv;for(let H=0;H<k.count;H++)k.setX(H,(L+k.getX(H))/16);const I=new N(b,new ko({map:l,color:new Z(.55,.58,.68)}));I.rotation.y=S<0?Math.PI/2:-Math.PI/2,I.position.set(S*(d.aisle-.004),.78,g),s.add(I)}});const u=[],f=[],p=[8002594,1981304,2829104,8022570,2054714];d.pods.forEach(g=>{for(const E of[-1,1])for(let S=0;S<6;S++){if(t()<.45){const L=E*(d.aisle+.5+S*1.55+t()*.6),b=2+Math.floor(t()*4);for(let k=0;k<b;k++)u.push({x:L+k*.06*E,y:d.spineH+.15,z:g+(t()-.5)*.15,ry:(t()-.5)*.15,color:p[Math.floor(t()*p.length)]})}t()<.5&&f.push({x:E*(d.aisle+.8+S*1.55+t()*.5),y:d.deskH+.055,z:g+(t()<.5?1:-1)*(d.spineD/2+.2+t()*.3),color:15328472})}});const x=re({albedo:16777215,hatch:.5,gain:1}),m=new Fe(new fe(.05,.3,.28),x,u.length),M=new Fe(new Ao(.04,.034,.11,10),re({albedo:15328472,gain:1.1}),f.length),h=new Ne,y=new st,R=new Vt,O=new z,A=new z(1,1,1),T=new Z;u.forEach((g,E)=>{m.setMatrixAt(E,h.compose(O.set(g.x,g.y,g.z),y.setFromEuler(R.set(0,g.ry,0)),A)),m.setColorAt(E,T.setHex(g.color,X)),be(e,t,g.x,g.y,g.z,.05,.3,.28,g.ry,[2,3,1],.7)}),f.forEach((g,E)=>M.setMatrixAt(E,h.makeTranslation(g.x,g.y,g.z))),m.frustumCulled=M.frustumCulled=!1,s.add(m,M);const w=new ne({transparent:!0,depthWrite:!1,side:Co,uniforms:{uRes:o},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vW;
      void main(){ float s = (abs(vW.x) + abs(vW.z)) * 0.55 + vW.y * 0.8;
        float k = fract(s / 3.1); float stroke = step(0.1, k) * step(k, 0.135) + step(0.18, k) * step(k, 0.19);
        gl_FragColor = vec4(vec3(0.62, 0.74, 0.92) * stroke + vec3(0.02, 0.05, 0.12), 0.1 + stroke * 0.22); }`});for(const g of[-1,1]){const E=g*d.office.x0,S=d.x-d.office.x0,L=new N(new Y(S,d.ceil),w);L.position.set(g*(d.office.x0+S/2),d.ceil/2,d.office.z0),L.renderOrder=3;const b=new N(new Y(Math.abs(d.zWin-d.office.z0),d.ceil),w);b.rotation.y=Math.PI/2,b.position.set(E,d.ceil/2,(d.office.z0+d.zWin)/2),b.renderOrder=3,s.add(L,b)}const C=new ne({transparent:!0,depthWrite:!1,blending:jt,uniforms:{uRes:o,uC:{value:Wt}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(0.0,0.0,0.0,1.0); mv.xy += position.xy; gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform vec2 uRes; uniform vec3 uC; varying vec2 vUv;
      ${it}
      void main(){ float d = length(vUv - 0.5) * 2.0; float aa = fwidth(d);
        float d1 = 1.0 - smoothstep(0.3 - aa, 0.3 + aa, d), d2 = 1.0 - smoothstep(0.48 - aa, 0.48 + aa, d);
        float dots = halftone(clamp(1.0 - d, 0.0, 1.0) * 0.5, 5.6 * uRes.y / 1080.0) * step(0.48, d) * step(d, 1.0);
        gl_FragColor = vec4(uC * (d1 * 0.32 + d2 * 0.16 + dots * 0.3), 1.0); }`});for(const[g,E,S]of[[5.75,-22.75,1.3],[-9.3,-22.75,.85]]){const L=new N(new Y(S,S),C);L.position.set(g,1.2,E+.05),L.renderOrder=4,L.frustumCulled=!1,s.add(L)}return{group:s}}const dt={H:1.95,cardW:1.5,cardH:2.4,cardY0:-.14},ke=Math.PI/180,qt=23,Pt=12,Ct=10,Do=18,Kt=14,G0=o=>o-Math.floor(o),F=o=>G0(Math.sin(o*127.1+311.7)*43758.5453123),Ho=(o,e,t)=>Math.min(t,Math.max(e,o)),uo=o=>(o=Ho(o,0,1),o*o*o*(o*(o*6-15)+10)),Lt={A:{px:.03,py:.995,knock:.042,tilt:-5,sp:-4,hunch:.35,shTilt:5,shrug:0,nk:10,hd:12,L:{ua:9,fa:-50,ha:-62,spread:.3,curl:.55},R:{ua:5,fa:9,ha:24,spread:.65,curl:.1},anL:[-.118,.03],anR:[.126,.03]},B:{px:0,py:.982,knock:.044,tilt:2,sp:2,hunch:.5,shTilt:-3,shrug:.03,nk:-6,hd:-11,L:{ua:20,fa:-118,ha:-148,spread:.25,curl:.62},R:{ua:18,fa:-112,ha:-140,spread:.4,curl:.5},anL:[-.104,.03],anR:[.112,.03]},C:{px:-.032,py:1,knock:.035,tilt:6,sp:5,hunch:.25,shTilt:-6,shrug:.01,nk:4,hd:19,L:{ua:6,fa:3,ha:-16,spread:.75,curl:.05},R:{ua:128,fa:-68,ha:-142,spread:.3,curl:.82},anL:[-.12,.03],anR:[.12,.03]},D:{px:.014,py:.988,knock:.042,tilt:-2,sp:-2,hunch:.42,shTilt:2,shrug:0,nk:7,hd:-7,L:{ua:-5,fa:-22,ha:-18,spread:.3,curl:.7},R:{ua:-3,fa:-24,ha:-26,spread:.35,curl:.62},anL:[-.11,.03],anR:[.116,.03]}},De=[["A",2.2,9],["B",1.6,9],["A",1.6,11],["C",1.8,11],["A",1.8,6],["D",1.6,6]],Dt=De.reduce((o,e)=>o+e[1],0);function Bo(o,e,t){if(typeof o=="number")return o+(e-o)*t;if(Array.isArray(o))return o.map((a,i)=>a+(e[i]-a)*t);const s={};for(const a in o)s[a]=Bo(o[a],e[a],t);return s}function V0(o){let e=(o%Dt+Dt)%Dt,t=0;for(;e>=De[t][1];)e-=De[t][1],t++;const s=Lt[De[t][0]],a=Lt[De[(t+1)%De.length][0]],i=De[t][2]/12,n=uo((e-(De[t][1]-i))/i),c=Bo(s,a,n);c.px+=.011*Math.sin(o*2*Math.PI/5.2);const r=Math.floor(o/.9),l=(F(r*3.1)-.5)*12,u=(F((r-1)*3.1)-.5)*12;c.hd+=u+(l-u)*uo((o-r*.9)/(2/12));const f=Math.floor(o/2.1),p=f*2.1+F(f*1.9)*1.2,x=F(f*5.3)<.5?"L":"R";return o>=p&&o<p+3/12&&(c[x].spread+=.32,c[x].curl-=.15),c.shrug+=.005*Math.sin(o*2*Math.PI/3.6),c}const Ee=(o,e)=>[o*Math.sin(e*ke),-Math.cos(e*ke)],Mt=o=>[Math.sin(o*ke),Math.cos(o*ke)],G=(o,e,t=1)=>[o[0]+e[0]*t,o[1]+e[1]*t],me={spine:.69,neck:.07,ua:.42,fa:.39,palm:.13,finger:.155,thigh:.52,shin:.49,foot:.078};function fo(o,e,t,s){const a=e[0]-o[0],i=e[1]-o[1],n=Math.hypot(a,i),c=me.thigh/(me.thigh+me.shin);let r=-i/n,l=a/n;return Math.sign(r)===Math.sign(s)&&(r=-r,l=-l),[o[0]+a*c+r*t,o[1]+i*c+l*t]}function Xt(o){const e=[o.px,o.py],t=o.sp,s=o.hunch,a=me.spine*(1-.06*s),i=G(e,Mt(t),a),n=G(e,Mt(t),.22),c=[Math.cos(t*ke),-Math.sin(t*ke)],r=(t+o.shTilt)*ke,l=[Math.cos(r),-Math.sin(r)],u=o.shrug-.05-s*.025,f=G(G(i,l,-.19),[0,u]),p=G(G(i,l,.19),[0,u]),x=G(i,Mt(t+o.nk),me.neck*(1-.4*s)),m=t+o.nk+o.hd,M=G(x,Mt(m),.105),h=(L,b,k)=>{const I=G(b,Ee(L,k.ua),me.ua),H=G(I,Ee(L,k.fa),me.fa),$=G(H,Ee(L,k.ha),me.palm),K=Ee(L,k.ha+90),B=[];for(let he=0;he<4;he++){const de=(he-1.5)/1.5,Ae=k.ha+de*k.spread*38*L*L-k.curl*55*(.6+.4*(1-Math.abs(de))),Ie=G($,K,de*.013);B.push([Ie,G(Ie,Ee(L,Ae),me.finger*(1-.42*k.curl)*(he===0||he===3?.86:1))])}const ce=G(H,Ee(L,k.ha),.045);return B.push([G(ce,K,-.014),G(G(ce,K,-.014),Ee(L,k.ha-48-k.spread*20),.085)]),{el:I,wr:H,pe:$,fingers:B}},y=h(-1,f,o.L),R=h(1,p,o.R),O=o.tilt*ke,A=[Math.cos(O),Math.sin(O)],T=G(G(e,A,-.085),[0,.045]),w=G(G(e,A,.085),[0,.045]),C=fo(T,o.anL,o.knock,-1),g=fo(w,o.anR,o.knock,1),E=G(o.anL,Ee(-1,40),me.foot),S=G(o.anR,Ee(1,40),me.foot);return{pel:e,waist:n,neckBase:i,perp:c,shL:f,shR:p,headBase:x,head:M,hAng:m,aL:y,aR:R,hipL:T,hipR:w,knL:C,knR:g,anL:o.anL,anR:o.anR,toeL:E,toeR:S}}function j0(o){const e=[[o.neckBase,o.headBase,.045,.036]];for(const[t,s]of[[o.aL,o.shL],[o.aR,o.shR]]){e.push([s,t.el,.05,.035],[t.el,t.wr,.034,.02],[t.wr,t.pe,.022,.026]);for(const[a,i]of t.fingers)e.push([a,i,.0115,.0075])}return e.push([o.hipL,o.knL,.07,.045],[o.knL,o.anL,.047,.026],[o.anL,o.toeL,.027,.018]),e.push([o.hipR,o.knR,.07,.045],[o.knR,o.anR,.047,.026],[o.anR,o.toeR,.027,.018]),e}const $0={torso:o=>[o.pel,o.neckBase,e=>.12+.05*e],uaL:o=>[o.shL,o.aL.el,()=>.036],uaR:o=>[o.shR,o.aR.el,()=>.036],faL:o=>[o.aL.el,o.aL.wr,e=>.026-.01*e],faR:o=>[o.aR.el,o.aR.wr,e=>.026-.01*e],thL:o=>[o.hipL,o.knL,e=>.066-.02*e],thR:o=>[o.hipR,o.knR,e=>.066-.02*e],shL:o=>[o.knL,o.anL,e=>.044-.017*e],shR:o=>[o.knR,o.anR,e=>.044-.017*e]},Tt=["torso","torso","torso","thL","thR","uaL","uaR","faL","faR","shL","shR","thL","thR","torso"],Z0=[["torso",.8,-.38,.042,1],["torso",.6,.48,.05,0],["torso",.36,-.08,.037,1],["torso",.13,.5,.03,0],["uaL",.42,.25,.033,1],["uaR",.66,-.3,.037,0],["faR",.5,0,.027,1],["thL",.36,.3,.048,1],["thR",.6,-.2,.037,0],["thL",.86,-.35,.03,1],["shL",.4,.1,.032,0],["shR",.68,.22,.027,1]];function ft(o,e,t,s){const[a,i,n]=$0[e](o),c=a[0]+(i[0]-a[0])*t,r=a[1]+(i[1]-a[1])*t,l=Math.hypot(i[0]-a[0],i[1]-a[1])||1,u=-(i[1]-a[1])/l,f=(i[0]-a[0])/l;return[c+u*s*n(t),r+f*s*n(t),l]}const _o=(()=>{const o=[];let e=.9;for(let t=0;t<400;t++)o.push({T:e,d0:Math.floor(e*12),j:Math.floor(F(t*1.7+3)*Pt),bone:Tt[Math.floor(F(t*2.3+1)*Tt.length)],u:.15+.7*F(t*3.1+2),v:(F(t*4.7+5)-.5)*1.2}),e+=.5+1.5*F(t*9.13+.5);return o})(),K0=[.62,.3,0,.4,1.12,1];let Ze=null;function po(o,e,t,s){if(!e.sl)return e.u;Ze||(Ze=Xt(Lt.A));const a=(.1+.15*F(o*5.1))*dt.H,i=(e.bone==="torso"?.09:.18)+.12*F(o*6.7),n=ft(Ze,e.bone,.5,0)[2],c=2*Math.PI*i*n/a;return Ho(e.u+i*Math.sin(2*Math.PI*s/c+F(o*8.9)*6.28),.08,.92)}function X0(o,e){Ze||(Ze=Xt(Lt.A));const t=Z0.map(([r,l,u,f,p],x)=>({bone:r,u:l,v:u,R:f,sl:p,seed:x*7.31+1.7}));t.map(()=>null);const s=[],a=new Array(Pt).fill(null);for(const r of _o){if(r.d0>e)break;const l=e-r.d0,u=t[r.j],f=()=>({bone:u.bone,u:po(r.j,u,o,(r.d0+1)/12),v:u.v,R:u.R});if(l>=3){const p=f();if(!r.pick){let x=null,m=-1;for(let M=0;M<6;M++){const h=Tt[Math.floor(F(r.d0*1.37+M*2.9)*Tt.length)],y=.15+.7*F(r.d0*.91+M*4.1),R=(F(r.d0*2.17+M)-.5)*1.2,[O,A]=ft(Ze,h,y,R);let T=9;t.forEach((w,C)=>{if(C!==r.j){const[g,E]=ft(Ze,w.bone,w.u,w.v);T=Math.min(T,Math.hypot(O-g,A-E)-w.R)}}),T>m&&(m=T,x={bone:h,u:y,v:R})}r.pick=x}u.bone=r.pick.bone,u.u=r.pick.u,u.v=r.pick.v,u.seed=r.j*7.31+r.d0*.013,l<24&&s.push({...p,r:p.R*.3,age:l-2})}else if(l===2){const p=f();s.push({...p,r:p.R*.3,age:0})}l<6&&(a[r.j]={d:l,e:r})}const i=e/12,n=[];t.forEach((r,l)=>{const u=po(l,r,o,i);let f=1;const p=a[l];p&&(f=K0[p.d]);const[x,m]=ft(o,r.bone,u,r.v+.06*Math.sin(i*1.7+l));n.push([x,m,r.R*f,r.seed])});const c=s.slice(-Ct).map(r=>{const[l,u]=ft(o,r.bone,r.u,r.v),f=r.age<20?1:r.age<22?.5:0;return[l,u,r.r*f,1]});return{spots:n,drops:c}}function J0(o){const e=[];for(let t=0;t<Kt;t++){const s=2.4+2.6*F(t*1.31+.2),a=F(t+9)*s,i=t===0||t===3?.78:.55,n=(4+Math.floor(F(t+3)*5))/12,c=(3+Math.floor(F(t+5)*4))/12,r=s*i,l=((o+a)%s+s)%s;e.push(l<n?[0,l/n]:l<n+r?[0,1]:l<n+r+c?[(l-n-r)/c,1]:[1,1])}return e}function Y0(o){const e=_o.some(i=>o-i.d0===2&&F(i.d0*.77)<.4),t=F(o*.731+.3)<.03||e?1:0,s=F(Math.floor(o/2)*1.33+7)<.022&&o%2===0?1:0,a=F(o*2.1+3)<.025?1:0;return[t,s,a,F(o*.37)]}const Q0=`
varying vec2 vP;
void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,ea=`
#define NCAP ${qt}
#define NSPOT ${Pt}
#define NDROP ${Ct}
#define NCONS ${Kt}
uniform vec4 uCapAB[NCAP]; uniform vec2 uCapR[NCAP];
uniform vec2 uJ[${Do}];        // 0 pel, 1 waist, 2 neckBase, 3 shL, 4 shR, 5 elL, 6 elR, 7 hipL, 8 hipR, 9 knL, 10 knR, 11 head, 12 perp, 13 headDir
uniform vec4 uSpot[NSPOT]; uniform vec4 uDrop[NDROP]; uniform vec2 uCons[NCONS];
uniform vec4 uGlitch; uniform float uDraw; uniform vec2 uRes; uniform float uNight;
varying vec2 vP;
float h1(float n) { return fract(sin(n * 127.1 + 311.7) * 43758.5453); }
float h2(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
float smin(float a, float b, float k) { float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }
float dot2(vec2 v) { return dot(v, v); }
float sdUneven(vec2 p, vec2 a, vec2 b, float ra, float rb) {
  vec2 ba = b - a; float l = length(ba); if (l < 1e-5) return length(p - a) - ra;
  vec2 d = ba / l; vec2 q = p - a; q = vec2(abs(dot(q, vec2(d.y, -d.x))), dot(q, d));
  float bb = (ra - rb) / l; float aa = sqrt(max(1.0 - bb * bb, 0.0)); float k = dot(q, vec2(-bb, aa));
  if (k < 0.0) return length(q) - ra;
  if (k > aa * l) return length(q - vec2(0.0, l)) - rb;
  return dot(q, vec2(aa, bb)) - ra;
}
float sdTrap(vec2 p, float r1, float r2, float he) {     // r1 bottom half width, r2 top, he half height
  vec2 k1 = vec2(r2, he), k2 = vec2(r2 - r1, 2.0 * he);
  p.x = abs(p.x);
  vec2 ca = vec2(p.x - min(p.x, (p.y < 0.0) ? r1 : r2), abs(p.y) - he);
  vec2 cb = p - k1 + k2 * clamp(dot(k1 - p, k2) / dot2(k2), 0.0, 1.0);
  float s = (cb.x < 0.0 && ca.y < 0.0) ? -1.0 : 1.0;
  return s * sqrt(min(dot2(ca), dot2(cb)));
}
vec2 toFrame(vec2 p, vec2 a, vec2 b) {   // into the frame of segment a->b: x across, y along from its midpoint
  vec2 d = normalize(b - a); vec2 q = p - (a + b) * 0.5; return vec2(dot(q, vec2(d.y, -d.x)), dot(q, d));
}
float sdEgg(vec2 p, vec2 c, vec2 up, float w, float h) {   // wider at the crown, narrower at the chin
  vec2 q = p - c; q = vec2(dot(q, vec2(up.y, -up.x)), dot(q, up));
  float hw = q.y > 0.0 ? w : w * mix(1.0, 0.8, clamp(-q.y / h, 0.0, 1.0));
  vec2 s = q / vec2(hw, h); return (length(s) - 1.0) * min(hw, h);
}
float body(vec2 p) {
  vec2 pel = uJ[0], waist = uJ[1], nb = uJ[2];
  // chest: a rounded trapezoid from the waist to the shoulder line; pelvis: waist to crotch
  vec2 qc = toFrame(p, waist, nb); float dc = sdTrap(qc, 0.078, 0.118, length(nb - waist) * 0.5 - 0.03) - 0.034;
  vec2 qp = toFrame(p, pel - (nb - pel) * 0.035, waist); float dp = sdTrap(qp, 0.118, 0.092, length(waist - pel) * 0.5 + 0.02) - 0.02;
  float d = smin(dc, dp, 0.045);
  d = smin(d, length(p - uJ[3]) - 0.044, 0.08); d = smin(d, length(p - uJ[4]) - 0.044, 0.08);   // deltoids, blended into a sloped shoulder
  for (int i = 0; i < NCAP; i++) {
    vec4 ab = uCapAB[i]; vec2 r = uCapR[i];
    float k = i < 1 ? 0.03 : (i == 1 || i == 9 ? 0.02 : (i >= 17 && (i == 17 || i == 20) ? 0.035 : 0.006));
    d = smin(d, sdUneven(p, ab.xy, ab.zw, r.x, r.y), k);
  }
  d = smin(d, sdEgg(p, uJ[11], uJ[13], 0.0725, 0.1075), 0.012);
  return d;
}
float blob(vec2 p, vec4 s, float draw, float px) {   // an ink blot: merged lobes, warped, wicking fibres, satellites
  float R = s.z; if (R <= 0.0) return 1e3;
  vec2 q = (p - s.xy) / R; float sd = s.w;
  float d = length(q) - 0.74;
  for (int i = 0; i < 3; i++) { float fi = float(i);
    float a = h1(sd + fi * 3.1) * 6.2832, rr = 0.3 + 0.25 * h1(sd + fi * 5.7);
    d = smin(d, length(q - vec2(cos(a), sin(a)) * (0.42 + 0.2 * h1(sd + fi))) - rr, 0.28); }
  d += (vnoise(q * 2.6 + sd * 11.0 + draw * 0.61) - 0.5) * 0.28;               // edges reshape every drawing
  float fib = vnoise(normalize(q + 1e-5) * 7.5 + sd * 3.0 + draw * 0.23);       // wicking fibres (sampled on a circle: no seam)
  float band = clamp(d * R / (2.5 * px), 0.0, 1.0);
  d -= step(0.62, fib) * (1.0 - band) * 2.5 * px / R * smoothstep(0.62, 0.9, fib);
  for (int i = 0; i < 3; i++) { float fi = float(i);
    float a = h1(sd * 1.7 + fi * 9.3) * 6.2832, dist = 1.2 + 0.5 * h1(sd + fi * 2.2), rr = 0.07 + 0.12 * h1(sd * 3.3 + fi);
    if (h1(sd + fi * 4.4) < 0.75) d = min(d, length(q - vec2(cos(a), sin(a)) * dist) - rr); }
  return d * R;
}
float segParam(vec2 p, vec2 a, vec2 b, out float t) { vec2 ab = b - a; t = clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0); return length(p - a - ab * t); }
float strokeMask(float dist, float w, float t, vec2 se) { if (t < se.x || t > se.y) return 0.0; return 1.0 - smoothstep(w * 0.5 - w * 0.35, w * 0.5 + w * 0.35, dist); }
float circleStroke(vec2 p, vec2 c, float r, float a0, vec2 se, float w) {
  vec2 q = p - c; float t = fract((atan(q.y, q.x) - a0) / 6.2832); return strokeMask(abs(length(q) - r), w, t, se);
}
float ellArc(vec2 p, vec2 c, vec2 up, vec2 rad, float a0, float a1, vec2 se, float w) {
  vec2 q = p - c; q = vec2(dot(q, vec2(up.y, -up.x)), dot(q, up));
  float k = length(q / rad); float dist = abs(k - 1.0) * min(rad.x, rad.y);
  float ang = atan(q.y / rad.y, q.x / rad.x); float t = (ang - a0) / (a1 - a0); if (t < 0.0 || t > 1.0) return 0.0;
  return strokeMask(dist, w, t, se);
}
void main() {
  vec2 p = vP;
  float px = length(fwidth(vP)) * 0.7071;                  // metres per device pixel here
  float sc = uRes.y / 1080.0, draw = uDraw;
  float figPx = 1.95 / px;                                  // the figure's height on screen, in device px
  // glitch: horizontal scan-smear strips shift rows of the drawing sideways
  if (uGlitch.z > 0.5) { float rowH = (2.0 + floor(h1(draw * 1.9) * 5.0)) * sc; float row = floor(gl_FragCoord.y / rowH);
    float hr = h1(row * 0.37 + draw * 13.1); if (hr > 0.6) p.x += (h1(row + draw) - 0.5) * 2.0 * (5.0 + 25.0 * h1(row * 2.3)) * sc * px; }
  float e = max(px, 0.002);
  float d = body(p);
  float aa = px * 0.75;
  float cov = 1.0 - smoothstep(-aa, aa, d);
  // paint: the wash only on the shadow side (light from the upper left, in front), two washes, ragged boundaries
  vec2 g = vec2(body(p + vec2(e, 0.0)) - body(p - vec2(e, 0.0)), body(p + vec2(0.0, e)) - body(p - vec2(0.0, e)));
  vec2 n2 = normalize(g + 1e-6);
  float s = clamp(-d / 0.045, 0.0, 1.0);
  vec3 N = normalize(vec3(n2 * (1.0 - s), 0.22 + s));
  float lam = dot(N, normalize(vec3(-0.5, 0.62, 0.62)));
  float rag = (vnoise(p * vec2(26.0, 9.0) + draw * 0.0) - 0.5) * 0.14;
  vec3 lit = mix(vec3(0.925, 0.945, 0.949), vec3(0.776, 0.867, 0.949), uNight);    // #ecf1f2 / #c6ddf2
  vec3 wash = mix(vec3(0.780, 0.831, 0.824), vec3(0.651, 0.757, 0.843), uNight);   // #c7d4d2 / #a6c1d7
  vec3 deep = mix(vec3(0.604, 0.678, 0.741), vec3(0.565, 0.620, 0.682), uNight);   // #9aadbd / #909eae
  vec3 col = lam + rag > 0.16 ? lit : (lam + rag > -0.08 ? wash : deep);
  col *= 1.0 + (vnoise(vec2(p.x * 55.0, p.y * 7.0)) - 0.5) * 0.06;                 // brush streaks
  // a faint pencil line just inside the shadow-side contour, broken
  float pen = (1.0 - smoothstep(0.6 * px, 1.6 * px, abs(d + 1.4 * px))) * step(lam, 0.05) * step(0.45, vnoise(p * 18.0 + 3.0));
  col = mix(col, deep * 0.72, pen * 0.55 * smoothstep(110.0, 300.0, figPx));
  // construction lines (cool grey, 1-2 px, drawn on and erased; fresh jitter each drawing)
  float w = 1.4 * sc * px, cons = 0.0;
  vec2 jit = vec2(h1(draw * 1.1), h1(draw * 2.3)) - 0.5;
  for (int i = 0; i < NCONS; i++) {
    vec2 se = uCons[i]; if (se.x >= se.y) continue;
    vec2 pj = p + (vec2(h1(draw + float(i) * 3.7), h1(draw * 1.3 + float(i))) - 0.5) * 1.3 * px;
    float t, m = 0.0;
    vec2 up = normalize(uJ[2] - uJ[0]);
    if (i == 0) { float dd = segParam(pj, uJ[2] + up * -0.03, uJ[0], t); m = strokeMask(dd, w, t, se);
      dd = segParam(pj + vec2(1.1 * px, 0.4 * px), uJ[2] + up * -0.03, uJ[0], t); m = max(m, 0.7 * strokeMask(dd, w, t, se)); }
    else if (i == 1) m = ellArc(pj, mix(uJ[2], uJ[1], 0.42), up, vec2(0.14, 0.075), -2.9, -0.24, se, w);
    else if (i == 2) m = ellArc(pj, uJ[1], up, vec2(0.1, 0.035), -2.9, -0.24, se, w);
    else if (i == 3) { m = ellArc(pj, uJ[11] + uJ[13] * 0.006, uJ[13], vec2(0.061, 0.097), -3.14159, 3.14159, se, w);
      m = max(m, 0.6 * ellArc(pj + vec2(0.9 * px, -0.8 * px), uJ[11], uJ[13], vec2(0.064, 0.1), -3.14159, 3.14159, se, w)); }
    else if (i <= 5) m = circleStroke(pj, uJ[i - 1], 0.048, float(i) * 1.7, se, w);           // shoulders (3, 4)
    else if (i <= 7) m = circleStroke(pj, uJ[i - 1], 0.028, float(i) * 1.3, se, w);           // elbows (5, 6)
    else if (i <= 9) m = circleStroke(pj, uJ[i + 1], 0.04, float(i) * 0.9, se, w);            // knees (9, 10)
    else if (i <= 11) m = circleStroke(pj, uJ[i - 3], 0.05, float(i) * 2.1, se, w);           // hips (7, 8)
    else if (i == 12) { float dd = segParam(pj, uJ[3] + vec2(0.0, -0.025), uJ[4] + vec2(0.0, -0.025), t); m = strokeMask(dd, w, t, se); }
    else { float dd = segParam(pj, uJ[7], uJ[9], t); m = strokeMask(dd, w, t, se); }
    cons = max(cons, m);
  }
  cons *= step(d, 0.5 * px) * mix(0.5, 1.0, smoothstep(150.0, 500.0, figPx));
  vec3 consCol = mix(vec3(0.698, 0.741, 0.753), vec3(0.545, 0.627, 0.722), uNight); // #b2bdc0 / blue-grey at night
  col = mix(col, consCol, cons * 0.85);
  // ink: the face oval, the body spots (clipped to the paint), droplets anywhere
  vec3 INKC = vec3(0.020, 0.027, 0.051);
  vec2 hu = uJ[13]; vec2 hq = p - (uJ[11] - hu * 0.006); hq = vec2(dot(hq, vec2(hu.y, -hu.x)), dot(hq, hu));
  float face = (length(hq / vec2(0.05, 0.088)) - 1.0) * 0.05 + (vnoise(hq * 60.0 + draw * 0.4) - 0.5) * 0.006;
  float sp = face;
  for (int i = 0; i < NSPOT; i++) sp = min(sp, blob(p, uSpot[i], draw, px));
  float spot = (1.0 - smoothstep(-aa, aa, sp)) * step(d, 0.5 * px);
  float drop = 0.0;
  for (int i = 0; i < NDROP; i++) { vec4 dr = uDrop[i]; if (dr.z <= 0.0) continue;
    float dd = length(p - dr.xy) - dr.z + (vnoise((p - dr.xy) / dr.z * 2.0 + float(i)) - 0.5) * dr.z * 0.5;
    drop = max(drop, 1.0 - smoothstep(-aa, aa, dd)); }
  float inkA = max(spot, drop);
  if (uGlitch.y > 0.5) {   // an inverted drawing: black body, white spots and lines
    vec3 paper = lit; col = mix(INKC, paper, max(cons, spot)); inkA = drop;
  }
  col = mix(col, INKC, inkA * (1.0 - step(0.5, uGlitch.y) * spot));
  float alpha = max(cov, drop);
  // glitch: the contour re-scribbled in two or three offset colour passes (cyan, blue, magenta), broken by noise
  if (uGlitch.x > 0.5) {
    vec3 C[3]; C[0] = vec3(0.380, 0.796, 0.949); C[1] = vec3(0.196, 0.557, 0.741); C[2] = vec3(0.698, 0.365, 0.706);
    for (int k = 0; k < 3; k++) { float fk = float(k);
      if (k == 2 && (h1(draw * 0.9) < 0.4 || figPx < 260.0 * sc)) continue;   // two passes when he's small
      float a = h1(draw * 3.3 + fk * 1.7) * 6.2832, off = (2.0 + 4.0 * h1(draw + fk * 5.1)) * sc * px * clamp(figPx / (420.0 * sc), 0.4, 1.0);
      float dk = body(p - vec2(cos(a), sin(a)) * off);
      // broken into screen-sized dashes (6-12 px), so the pass reads the same at 120 px tall as at full frame
      float ln = (1.0 - smoothstep(0.4 * w, 0.9 * w, abs(dk))) * step(0.52, vnoise(gl_FragCoord.xy / (7.0 * sc) + fk * 7.0 + draw * 3.1));
      col = mix(col, C[k], ln * (1.0 - cov * 0.15)); alpha = max(alpha, ln);
    }
  }
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(col, alpha);
}`;function ta({res:o}){const e=new Y(dt.cardW,dt.cardH).translate(0,dt.cardH/2+dt.cardY0,0),t=u=>Array.from({length:u},()=>new pe),s=u=>Array.from({length:u},()=>new _e),a={uCapAB:{value:s(qt)},uCapR:{value:t(qt)},uJ:{value:t(Do)},uSpot:{value:s(Pt)},uDrop:{value:s(Ct)},uCons:{value:t(Kt)},uGlitch:{value:new _e},uDraw:{value:0},uRes:o,uNight:{value:1}},i=new ne({vertexShader:Q0,fragmentShader:ea,uniforms:a,transparent:!0,depthWrite:!0,side:Co}),n=new N(e,i);n.frustumCulled=!1,n.renderOrder=3;let c=null;function r(u){if(u===c)return;c=u;const f=u/12,p=Xt(V0(f));j0(p).forEach(([h,y,R,O],A)=>{a.uCapAB.value[A].set(h[0],h[1],y[0],y[1]),a.uCapR.value[A].set(R,O)});const x=[Math.sin(p.hAng*ke),Math.cos(p.hAng*ke)];[p.pel,p.waist,p.neckBase,p.shL,p.shR,p.aL.el,p.aR.el,p.hipL,p.hipR,p.knL,p.knR,p.head,p.perp,x].forEach((h,y)=>a.uJ.value[y].set(h[0],h[1]));const{spots:m,drops:M}=X0(p,u);m.forEach((h,y)=>a.uSpot.value[y].set(...h));for(let h=0;h<Ct;h++)a.uDrop.value[h].set(...M[h]??[0,0,0,0]);J0(f).forEach((h,y)=>a.uCons.value[y].set(h[0],h[1])),a.uGlitch.value.set(...Y0(u)),a.uDraw.value=u}function l(u,f){if(r(Math.floor(u*12+1e-6)),f){const p=f.getWorldPosition(new z),x=n.getWorldPosition(new z);n.rotation.y=Math.atan2(p.x-x.x,p.z-x.z)}}return l(0,null),{mesh:n,update:l,uniforms:a}}const ho={title:"THE FLOOR",sub:"NEW YORK · 9:30 PM"},oa=[{key:"convexia",title:"CONVEXIA",role:"ML ENGINEER · CONVEXIA (YC S25)",screen:"pipeline",zone:"green",boxes:["At Convexia I build the *best models in the world* at predicting whether a clinical trial will succeed, using only what's known before the result.","An LLM reads a blinded version of the trial, a gradient-boosted model reads its design from the registry, and the two combine into *one call*."],stat:null},{key:"sunlab",title:"SUN LAB",role:"RESEARCHER · UIUC · JIMENG SUN'S LAB",screen:"registry",zone:"green",boxes:["Jimeng Sun's lab built HINT and CTO, the model and dataset the field *measures itself against* for predicting clinical trial outcomes.","I'm working with the people who built them, *helping substantially improve* on those numbers: my own model, with no LLM, beats HINT on trials it never saw."],stat:null},{key:"trading",title:"THE DESK",role:"WITH MY DAD · NASDAQ-100 FUTURES",screen:"session",zone:"amber",boxes:["My dad and I built an automated strategy for Nasdaq-100 futures. When price breaks out of the day's *normal range* it goes with the move, and it gets out when price crosses back through VWAP.","We tested it on ten years of data and against eight AI forecasting models. It's now trading forward *on paper*."],stat:{big:"1.5",label:"SHARPE · BACKTESTED 2016–2026"}}],St=["21:30:00  NIGHTLY RUN","> LOAD MODELS ........ OK","> PULL CT.GOV ........ OK","> NQ SESSION ......... OK","> RUN"],aa=`
uniform sampler2D uMap; uniform vec2 uRes; uniform vec3 uBg; uniform vec3 uTx; uniform float uOn; uniform float uWarm; uniform float uRoll;
varying vec2 vUv;
float rrect(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main() {
  vec2 p = (vUv - 0.5) * vec2(1.32, 1.0);
  if (rrect(p, vec2(0.66, 0.5), 0.08) > 0.0) discard;
  // warming up, the raster blooms slightly and the picture is dimmer
  vec2 uv = 0.5 + (vUv - 0.5) * mix(1.06, 1.0, uWarm);
  float lum = texture2D(uMap, vec2(0.03 + uv.x * 0.94, 0.04 + uv.y * 0.92)).r;
  vec3 col = mix(uBg, uTx, lum) * mix(0.25, 1.0, uWarm);
  float sc = uRes.y / 1080.0;
  col *= 0.86 + 0.14 * step(0.5, fract(gl_FragCoord.y / (4.5 * sc)));
  float hb = fract(1.0 - vUv.y - uRoll * 0.085); col *= 1.0 + 0.11 * step(hb, 0.16) * smoothstep(0.0, 0.03, hb);
  float g = vUv.x * 0.75 + vUv.y * 0.55;
  col += vec3(0.10) * (step(0.62, g) - step(0.70, g)) * uOn + vec3(0.06) * (step(0.78, g) - step(0.81, g)) * uOn;
  gl_FragColor = vec4(col * uOn, 1.0);
}`;function na({res:o}){const e=document.createElement("canvas");e.width=1024,e.height=768;const t=e.getContext("2d"),s=new vt(e);s.colorSpace=mt;const a=new ne({vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:aa,uniforms:{uMap:{value:s},uRes:o,uBg:{value:He.mid.clone()},uTx:{value:He.hot.clone()},uOn:{value:0},uWarm:{value:1},uRoll:{value:0}}}),i=new N(new Y(d.crt.sw,d.crt.sh),a);i.renderOrder=1,i.visible=!1;let n=-1;function c(r){if(r===n)return;n=r,t.fillStyle="#000",t.fillRect(0,0,1024,768),t.fillStyle="#fff",t.font="64px VT323",t.textBaseline="top";let l=r;if(St.forEach((u,f)=>{if(l<=0)return;const p=u.slice(0,l);l-=u.length,t.fillText(p,48,70+f*92)}),Math.floor(r/6)%2===0||r>=St.join("").length){const u=St.length-1;t.fillRect(48+t.measureText(St[u]).width+12,70+u*92+6,30,56)}s.needsUpdate=!0}return{mesh:i,place(r){i.position.set(r.x,r.y,r.z),i.rotation.set(0,r.ry,0),i.translateZ(.0012);const l=r.zone==="amber";a.uniforms.uBg.value.copy(l?Oe.mid:He.mid),a.uniforms.uTx.value.copy(l?Oe.hot:He.hot)},boot(r){a.uniforms.uMap.value=s;const l=Math.floor(r*12)/12;a.uniforms.uOn.value=r<.35?0:1,a.uniforms.uWarm.value=Math.min(1,Math.max(0,(l-.4)/1.2)),c(Math.max(0,Math.floor((l-1.7)*28)))},show(r){a.uniforms.uMap.value=r,a.uniforms.uOn.value=1,a.uniforms.uWarm.value=1},roll(r){a.uniforms.uRoll.value=r},get on(){return a.uniforms.uOn.value}}}const sa=`
uniform float uR; uniform float uSeed; uniform vec2 uRes; varying vec2 vUv;
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21) + uSeed); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
void main() {
  vec2 p = (vUv - 0.5) * 2.0;                       // -1..1 across the decal
  float a = atan(p.y, p.x), r = length(p);
  // merged lobes + a frayed edge: radius varies with angle (low freq lobes, high freq fray)
  float edge = uR * (0.82 + 0.12 * sin(a * 3.0 + 1.7) + 0.07 * sin(a * 5.0 - 0.4) + 0.06 * (vn(vec2(a * 7.0, 3.1)) - 0.5) + 0.05 * (vn(vec2(a * 31.0, 9.4)) - 0.5));
  float aa = fwidth(r) * 1.2;
  float core = 1.0 - smoothstep(edge - aa, edge + aa, r);
  float halo = (1.0 - smoothstep(edge * 1.12 - aa, edge * 1.12 + aa, r)) * (1.0 - core);
  // spatter: a few droplets just outside the rim
  vec2 cell = floor(p * 9.0); vec2 f = fract(p * 9.0) - 0.5; float rnd = h21(cell);
  float drop = step(0.86, rnd) * (1.0 - smoothstep(0.12, 0.16, length(f))) * step(edge * 1.1, r) * step(r, edge * 1.55);
  float ink = max(core, drop);
  vec3 col = mix(vec3(0.294, 0.286, 0.192), vec3(0.02, 0.027, 0.05), ink);
  float alpha = max(ink, halo * 0.85);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha);
}`;function ia({res:o,size:e=2.6}){const t=new ne({fragmentShader:sa,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",uniforms:{uR:{value:0},uSeed:{value:.37},uRes:o}}),s=new N(new Y(e,e).rotateX(-Math.PI/2),t);return s.position.y=.003,s.renderOrder=2,s.visible=!1,{mesh:s,set(a){if(!a||a.open<=0&&a.close<=0){s.visible=!1;return}s.visible=!0,s.position.x=a.x,s.position.z=a.z;const i=Math.floor(a.open*4)/4,n=Math.floor(a.close*10)/10;t.uniforms.uR.value=(i<1?i*1.12:1)*.55*(1-n),t.uniforms.uR.value<=.001&&(s.visible=!1)}}}const J=Lo.beat,Jt=Lo.firstBeat,Me={power:Jt+4*J,pull:4*J,hero:4*J,move:4*J,stops:[12*J,8*J,10*J],exit:10*J,out:4*J},Le={wake:J/2,strike:2*J,board:2*J-.5},Te={role:J/2,box:o=>(1+2*o)*J,stat:4*J,sub:J},Qe={panEnd:6*J,pipe0:6*J,pipe1:8*J},Be={end:[.35,-21.6],board:[-11.35,-8.95],sunlab:[.2,-21.6],trading:[3.4,-20.1]},ve=o=>o*o*o*(o*(o*6-15)+10),te=o=>Math.min(1,Math.max(0,o)),_=o=>new z(...o),Yt=new Ne,ht=new z(0,1,0);function Pe(o,e,t=46,s=0,a=5,i=10){const n=_(o),c=new st().setFromRotationMatrix(Yt.lookAt(n,_(e),ht));return{pos:n,q:c,fov:t,mis:s,focus:a,range:i}}function ct(o,e,t,s=null){return{pos:s?s.getPoint(t):o.pos.clone().lerp(e.pos,t),q:o.q.clone().slerp(e.q,t),fov:o.fov+(e.fov-o.fov)*t,mis:o.mis+(e.mis-o.mis)*t,focus:o.focus+(e.focus-o.focus)*t,range:o.range+(e.range-o.range)*t}}const ra=o=>o<=0?0:2.2*o-4.905*o*o,la=o=>{if(o<=0)return-2.2;const e=-2.2+6.93*o-4.905*o*o;return o>.7&&e<0?0:e};let Gt=!1;function kt(o,{dist:e=.78,side:t=.22,up:s=.08,fov:a=38,mis:i=11}={}){Gt&&(t=0,a=Math.min(74,a*1.6),e*=1.05);const n=new z(0,0,1).applyAxisAngle(ht,o.ry),c=new z(1,0,0).applyAxisAngle(ht,o.ry),r=new z(o.x,o.y,o.z),l=r.clone().addScaledVector(n,e).addScaledVector(c,t).add(new z(0,s,0)),u=r.clone().addScaledVector(c,t*.35).add(new z(0,Gt?-.085:0,0));return{...Pe(l.toArray(),u.toArray(),a,i,e,Math.max(e*3,2.2)),screen:o}}function vo(o,{portrait:e=!1}={}){Gt=e;const t=b=>e?Math.min(76,b*1.45):b,s=o.screens,a=(b,k,I,H)=>s.reduce(($,K,B)=>K.nz===I&&K.zone===H&&Math.hypot(K.x-b,K.z-k)<Math.hypot(s[$].x-b,s[$].z-k)?B:$,s.findIndex($=>$.nz===I&&$.zone===H)),i=a(-2.3,-2.37,1,"green"),n=a(-2.75,-10.2,1,"green"),c=a(-4.4,-14.1,1,"green"),r=a(4.4,-14.1,1,"amber"),l=kt(s[i],{dist:e?.68:.46,side:0,up:e?.06:0,fov:40,mis:12}),u=Pe([0,1.38,.9],[0,e?1:1.3,-24],t(50),9,21,26),f=e?Pe([-2.3,1.55,-8.5],[-11.9,1.95,-6.4],72,10,9.7,9):Pe([-3.25,1.5,-8.45],[-12,1.7,-7.1],52,10,8.7,9),p=e?Pe([-2.3,1.55,-8.5],[-11.9,1.95,-13],72,10,9.7,9):f,x=kt(s[n],{dist:.8,side:-.27}),m=kt(s[c],{dist:.8,side:-.27}),M=kt(s[r],{dist:.82,side:-.26}),h=b=>new r0(b,!1,"centripetal"),y=[{from:u,to:f,path:h([u.pos.clone(),_([0,1.62,-3.6]),_([-.25,1.75,-7.4]),_([-1.5,1.68,-8.5]),f.pos.clone()]),turn:[.3,.95]},{from:x,to:m,path:h([x.pos.clone(),_([-1.6,1.8,-9]),_([-.8,1.85,-11.2]),_([-2.6,1.78,-12.6]),_([-4.1,1.55,-13]),m.pos.clone()]),turn:[.15,.9]},{from:m,to:M,path:h([m.pos.clone(),_([-3,1.72,-12.6]),_([0,1.85,-12.5]),_([3,1.72,-12.6]),M.pos.clone()]),turn:[.1,.9],via:_([0,1.4,-14.4])}],R=new z(Math.sin(le.moonAz)*Math.cos(le.moonEl),Math.sin(le.moonEl),-Math.cos(le.moonAz)*Math.cos(le.moonEl)),O=h([M.pos.clone(),_([2.4,1.5,-12.8]),_([.7,1.5,-15]),_([.75,1.5,-19]),_([.75,1.55,d.zWin+.6]),_([.75,1.9,d.zWin-6]),_([.6,6,-70]),_([.5,12,-120])]),A={pos:_([.5,12,-120]),q:new st().setFromRotationMatrix(Yt.lookAt(_([.5,12,-120]),_([.5,12,-120]).addScaledVector(R,100),ht)),fov:e?3.7:1.75,mis:0,focus:50,range:50},T=Pe([.75,1.55,d.zWin+.6],[.75,1.6,-60],t(50),0,20,30),w=[];let C=0;const g=b=>{b.t0=C,C+=b.dur,b.t1=C,w.push(b)};g({kind:"power",dur:Me.power}),g({kind:"pull",dur:Me.pull,path:h([l.pos.clone(),_([s[i].x,1.3,s[i].z+1.2]),_([-.9,1.4,.4]),u.pos.clone()])}),g({kind:"hero",dur:Me.hero,wait:!0});const E=[{pose:f,screen:n,spot:Be.board},{pose:m,screen:c,spot:Be.sunlab},{pose:M,screen:r,spot:Be.trading}];let S=Be.end,L=i;return E.forEach((b,k)=>{g({kind:"move",dur:Me.move,k,...y[k],spotA:S,spotB:b.spot,screenA:L,screenB:b.screen}),g({kind:"stop",dur:Me.stops[k],k,...b,wait:!0}),S=b.spot,L=b.screen}),g({kind:"exit",dur:Me.exit,path:O}),g({kind:"out",dur:Me.out,wait:!0}),{segs:w,total:C,poses:{boot:l,hero:u,board:f,boardEnd:p,pipe:x,sunlab:m,trading:M,moonPose:A,aislePose:T},screens:{iBoot:i,iPipe:n,iReg:c,iSes:r},moonDir:R}}const ca=(o,e)=>o.segs.find(t=>e<t.t1)??o.segs[o.segs.length-1];function ut(o,e){const t=ca(o,e),s=te((e-t.t0)/t.dur),a=e-t.t0,i=o.poses,n={t:e,seg:t.kind,k:t.k??-1,lt:a,u:s,cam:null,wakeT:-1,strikeT:-1,board:null,tape:"tape",spot:{at:Be.end,y:0,visible:!0},hole:null,hud:null,hero:null},c=o.segs[1].t0;if(n.wakeT=e-(c+Le.wake),n.strikeT=e-(c+Le.strike),n.bootT=e,t.kind==="power")n.cam={...i.boot},n.hero={kind:"boot",screen:o.screens.iBoot,u:a/t.dur},n.wakeT=-1,n.strikeT=-1;else if(t.kind==="pull"){const r=ve(s);n.cam=ct(i.boot,i.hero,r,t.path),n.hero={kind:"boot",screen:o.screens.iBoot,u:e/o.segs[0].dur}}else if(t.kind==="hero")n.cam={...i.hero,pos:i.hero.pos.clone().add(new z(Math.sin(a*.4)*.03,Math.sin(a*.27)*.015,-a*.05))},n.hud={mode:"opening",lt:a};else if(t.kind==="move"){const r=ve(s),[l,u]=t.turn,f=ve(te((s-l)/(u-l)));if(n.cam=ct(t.from,t.to,r,t.path),n.cam.q=t.from.q.clone().slerp(t.to.q,f),t.via){const x=new st().setFromRotationMatrix(Yt.lookAt(n.cam.pos,t.via,ht)),m=Math.sin(Math.PI*te((s-.15)/.7))*.55;n.cam.q.slerp(x,m)}if(n.cam.mis=t.to.mis*ve(te((s-.6)/.4)),t.k>0?n.hud={mode:"stop",k:t.k-1,lt:99,out:a}:n.hud={mode:"opening",lt:99,out:a},t.spotA[0]===t.spotB[0]&&t.spotA[1]===t.spotB[1])n.spot.at=t.spotB;else if(a<1.4)n.spot.at=t.spotA,n.spot.y=ra(a-.35),n.spot.visible=n.spot.y>-2.2,n.hole={x:t.spotA[0],z:t.spotA[1],open:te(a/.33),close:te((a-1.3)/.45)};else{const x=a-(t.dur-1.05);n.spot.at=t.spotB,n.spot.y=la(x),n.spot.visible=x>0,n.hole={x:t.spotB[0],z:t.spotB[1],open:te((a-(t.dur-1.2))/.33),close:0}}n.hero={kind:s<.5?t.k===0?"boot":["pipeline","registry","session"][t.k-1]:["pipeline","registry","session"][t.k],screen:s<.5?t.screenA:t.screenB,u:s<.5?1:0}}else if(t.kind==="stop"){const r=ve(te(a/t.dur))*.12,l=new z(0,0,-1).applyQuaternion(t.pose.q);if(n.cam={...t.pose,pos:t.pose.pos.clone().addScaledVector(l,r)},t.k===0){i.boardEnd!==i.board&&(n.cam=ct(i.board,i.boardEnd,ve(te(a/Qe.panEnd))));const u=ve(te((a-Qe.pipe0)/(Qe.pipe1-Qe.pipe0)));u>0&&(n.cam=ct(i.boardEnd,i.pipe,u))}n.spot.at=t.spot,n.hud={mode:"stop",k:t.k,lt:a},a<.7&&t.k<2&&(n.hole={x:t.spot[0],z:t.spot[1],open:1,close:te(a/.6)}),n.hero={kind:["pipeline","registry","session"][t.k],screen:t.screen,u:t.k===0?te((a-Qe.pipe1+.6)/(t.dur-Qe.pipe1+.2)):te((a-.4)/(t.dur-1.2))},t.k===0&&(n.board={from:"title",to:0,t0:t.t0}),t.k===2&&(n.tape="fills")}else if(t.kind==="exit"){const r=ve(s);n.cam=ct(i.trading,s<.62?i.aislePose:i.moonPose,r,t.path);const l=i.aislePose.q,u=i.moonPose.q;n.cam.q=s<.35?i.trading.q.clone().slerp(l,ve(s/.35)):l.clone().slerp(u,ve(te((s-.55)/.4))),n.cam.fov=Math.exp(Math.log(i.aislePose.fov)+(Math.log(i.moonPose.fov)-Math.log(i.aislePose.fov))*ve(te((s-.66)/.34))),n.cam.mis=0,n.tape="fills",n.hud={mode:"stop",k:2,lt:99,out:a};const f=a-2.35;n.spot.at=Be.trading,n.hole={x:Be.trading[0],z:Be.trading[1],open:te((a-1.95)/.33),close:te((a-4.9)/.8)},f>0&&(n.spot.y=2.2*f-.5*9.81*f*f,n.spot.y<-2.2&&(n.spot.visible=!1)),n.board={from:0,to:0,t0:0}}else t.kind==="out"&&(n.cam={...i.moonPose},n.spot.visible=!1,n.board={from:0,to:0,t0:0},n.cam.mis=[18,11,5][Math.floor(a*12)]??0);return n.board||(n.board=(t.kind==="stop"||t.kind==="move")&&!(t.kind==="move"&&t.k===0)?{from:"title",to:0,t0:0}:{from:"title",to:"title",t0:0}),n}const ua=`
.a3cap { position: absolute; inset: 0; pointer-events: none; font-family: 'Short Stack', 'Comic Neue', system-ui, sans-serif; }
.a3cap .ttl { position: absolute; left: 4.2vw; top: 6.5vh; transform-origin: 0 100%; }
.a3cap .ttl .blk { position: absolute; inset: -0.9vw -1.6vw -0.5vw -1.2vw; transform: rotate(-2.2deg); }
.a3cap .ttl .dots { position: absolute; inset: -3.2vw -5vw -2.6vw -3vw; background: radial-gradient(circle, var(--dot) 34%, transparent 37%) 0 0 / 11px 11px; transform: rotate(-2deg); opacity: .9; }
.a3cap .ttl h2 { position: relative; margin: 0; font: 400 clamp(44px, 7.4vw, 140px)/0.92 Bangers, 'Anton', sans-serif; letter-spacing: .02em; color: #0b0a0c;
  text-shadow: 0.25vw 0.25vw 0 #fff; transform: skewX(-6deg); }
.a3cap .role { position: absolute; left: 4.6vw; top: calc(6.5vh + clamp(44px, 7.4vw, 140px) + 2.2vh); background: #0b0a0c; color: #f2efe6; padding: .45em .8em;
  font: 400 clamp(11px, 1.05vw, 19px)/1.1 'Short Stack', sans-serif; letter-spacing: .06em; transform: rotate(-1.2deg); text-transform: uppercase; }
.a3cap .box { position: absolute; left: 4.4vw; width: min(32vw, 600px); }
.a3cap .box .back { position: absolute; inset: 0; transform: translate(-1.05vw, 1.6vh); background: #1c141d radial-gradient(circle, #3a2a3a 30%, transparent 34%) 0 0 / 7px 7px; }
.a3cap .box .face { position: relative; background: #dacf0c radial-gradient(circle, rgba(240, 138, 28, .55) 28%, transparent 31%) 0 0 / 11px 11px; color: #0b0a0c;
  padding: .9em 1.1em; font: 400 clamp(12px, 1.12vw, 21px)/1.32 'Short Stack', sans-serif; text-transform: uppercase; transform: skewX(-4deg) rotate(-.6deg); border: 2px solid #0b0a0c; }
.a3cap .box em { font-style: normal; font-size: 1.45em; line-height: 1; }
.a3cap .stat { position: absolute; right: 4vw; bottom: 8vh; text-align: right; }
.a3cap .stat .big { font: 400 clamp(60px, 9vw, 170px)/.9 Bangers, sans-serif; color: #fff; -webkit-text-stroke: .35vw #0b0a0c; paint-order: stroke fill;
  text-shadow: .5vw .5vw 0 #0b0a0c; transform: skewX(-6deg); }
.a3cap .stat .lab { display: inline-block; margin-top: .6vh; background: #0b0a0c; color: #f2efe6; padding: .4em .7em; font: 400 clamp(11px, 1vw, 18px)/1.1 'Short Stack', sans-serif; letter-spacing: .06em; }
.a3cap .stat .burst { position: absolute; inset: -4vw -3vw -2vw -6vw; background: radial-gradient(circle, var(--dot) 34%, transparent 37%) 0 0 / 12px 12px; z-index: -1;
  clip-path: polygon(50% 0, 61% 30%, 96% 18%, 74% 47%, 100% 64%, 66% 70%, 74% 100%, 49% 78%, 22% 100%, 30% 70%, 0 62%, 26% 46%, 6% 16%, 38% 30%); }
.a3cap .sub { position: absolute; left: 4.6vw; top: calc(6.5vh + clamp(44px, 7.4vw, 140px) + 2.2vh); }
@media (max-aspect-ratio: 4/5) {
  .a3cap .ttl { left: 6vw; top: 4.5vh; } .a3cap .ttl h2 { font-size: clamp(38px, 13vw, 72px); }
  .a3cap .role, .a3cap .sub { left: 6.4vw; top: calc(4.5vh + clamp(38px, 13vw, 72px) + 1.6vh); font-size: clamp(10px, 2.9vw, 14px); }
  .a3cap .box { left: 6vw; width: 88vw; } .a3cap .box .face { font-size: clamp(11.5px, 3.45vw, 16px); padding: .75em .95em; }
  .a3cap .stat { right: 6vw; bottom: auto; } .a3cap .stat .big { font-size: clamp(40px, 12vw, 72px); } .a3cap .stat .lab { font-size: clamp(9px, 2.5vw, 12px); }
}`,da=o=>o.replace(/[&<>]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[e]).replace(/\*(.+?)\*/g,"<em>$1</em>"),Ht=(o,e)=>{const t=Math.floor((o-e)*12);return t<0?null:t===0?1.28:t===1?.94:1},Bt=(o,e)=>{const t=Math.floor((o-e)*12);return t<0?null:t===0?.6:t===1?1.06:1};function fa(o){if(!document.getElementById("a3cap-css")){const i=document.createElement("style");i.id="a3cap-css",i.textContent=ua,document.head.appendChild(i)}const e=document.createElement("div");e.className="a3cap",o.appendChild(e);let t="";function s(i){if(!i){e.innerHTML="";return}if(i.mode==="opening"){e.innerHTML=`<div class="ttl" style="--dot:#ff3fa4"><div class="dots"></div><div class="blk" style="background:#9ff4ff"></div><h2>${ho.title}</h2></div>
        <div class="box sub" style="width:auto"><div class="back"></div><div class="face">${ho.sub}</div></div>`;return}const n=oa[i.k],c=n.zone==="amber"?"#ffb13d":"#46ec98",r=n.zone==="amber"?"#1ea6ff":"#d24cff";e.innerHTML=`<div class="ttl" style="--dot:${r}"><div class="dots"></div><div class="blk" style="background:${c}"></div><h2>${n.title}</h2></div>
      <div class="role">${n.role}</div>
      ${n.boxes.map((l,u)=>`<div class="box" data-i="${u}"><div class="back"></div><div class="face">${da(l)}</div></div>`).join("")}
      ${n.stat?`<div class="stat" style="--dot:${r}"><div class="burst"></div><div class="big">${n.stat.big}</div><div class="lab">${n.stat.label}</div></div>`:""}`}function a(i){const n=i?`${i.mode}:${i.k??""}`:"";if(n!==t&&(t=n,s(i)),!i)return;if(i.out!=null){const y=Math.floor(i.out*12);if(e.style.display=y>=3?"none":"",e.style.transform=y===0?"scale(0.97)":y===1?"translateX(-6%) scale(0.92)":"translateX(-18%) scale(0.85)",e.style.opacity=y===2?"0.5":"1",y>=3)return}else e.style.display="",e.style.transform="",e.style.opacity="1";const c=Math.floor(i.lt*12)/12,r=(y,R,O="")=>{const A=e.querySelector(y);A&&(A.style.visibility=R==null?"hidden":"visible",R!=null&&(A.style.transform=`scale(${R})${O}`))};if(i.mode==="opening"){r(".ttl",Ht(c,0)),r(".sub",Bt(c,Te.sub));return}r(".ttl",Ht(c,0)),r(".role",Bt(c,Te.role)," rotate(-1.2deg)");const l=e.querySelectorAll(".box");let u=0;const f=innerWidth/innerHeight<.8,p=e.querySelector(".role")?.getBoundingClientRect().bottom??innerHeight*.3,x=[...l].map(y=>y.getBoundingClientRect().height),m=innerHeight*(f?.018:.03);let M=innerHeight*.035+x.reduce((y,R)=>y+R+m,0);l.forEach((y,R)=>{f?(M-=x[R]+m,y.style.top=`${innerHeight-M-x[R]-m}px`):y.style.top=`${p+innerHeight*.03+u}px`,u+=x[R]+m;const O=Bt(c,Te.box(R));y.style.visibility=O==null?"hidden":"visible",O!=null&&(y.style.transform=`scale(${O})`),y.style.transformOrigin="0 0"}),r(".stat",Ht(c,Te.stat));const h=e.querySelector(".stat");h&&f&&l[0]&&(h.style.bottom="auto",h.style.top=`${parseFloat(l[0].style.top)-h.getBoundingClientRect().height-innerHeight*.012}px`)}return{el:e,apply:a}}function pa(o,e=null){const t=o.segs,s=(r,l)=>t.find(u=>u.kind===r&&(l===void 0||u.k===l)),a=s("pull"),i=s("hero"),n=s("exit"),c=[{t:0,id:"song"},{t:0,id:"room",params:{dur:o.total}},{t:Jt,id:"power"}];c.push({t:a.t0+Le.wake,id:"screensOn",params:{count:240,spread:2.3}});for(let r=0;r<10;r++)c.push({t:a.t0+Le.strike+r*.12,id:"strike",params:{i:r}});c.push({t:a.t0+Le.strike+Le.board,id:"strike",params:{i:12}}),c.push({t:a.t0+Le.wake+1.2,id:"ticker",params:{dur:o.total-a.t0-Le.wake-1.2}}),c.push({t:i.t0,id:"title"},{t:i.t0+Te.sub,id:"caption",params:{i:0}});for(let r=0;r<3;r++){const l=s("move",r),u=s("stop",r);if((l.spotA[0]!==l.spotB[0]||l.spotA[1]!==l.spotB[1])&&c.push({t:l.t0,id:"spotHole"},{t:l.t1-1.2,id:"spotHole"}),c.push({t:u.t0,id:"title"},{t:u.t0+Te.role,id:"caption",params:{i:0}},{t:u.t0+Te.box(0),id:"caption",params:{i:1}},{t:u.t0+Te.box(1),id:"caption",params:{i:2}}),r===0&&c.push({t:u.t0,id:"flapRain",params:{dur:5.4,modules:455}}),r===2){c.push({t:u.t0+Te.stat,id:"title"});const f=e?.bars?.length??390,p=x=>.4+(.04+.82*x/f)*(u.dur-1.2);for(const x of e?.trades??[])c.push({t:u.t0+p(x.entryT),id:"fill",params:{side:.5}},{t:u.t0+p(x.exitT),id:"fill",params:{side:.6}})}}return c.push({t:n.t0,id:"exit",params:{dur:Me.exit}},{t:n.t0+1.95,id:"spotHole"},{t:n.t0+Me.exit*.62,id:"moon"}),c.sort((r,l)=>r.t-l.t)}const mo="   NQZ6 21534.25 ^45.75   ESZ6 6012.50 ^11.25   YMZ6 44120 ^88   RTYZ6 2391.4 v3.6   ZNZ6 111-25 v0-04   GCZ6 2718.9 ^6.3   CLZ6 71.42 v0.38   VXX6 16.85 v0.40   ",go={hero:Pe([0,1.38,.9],[0,1.3,-24],50,9,21,26),board:Pe([-4.6,1.55,-4.2],[-12,2.25,-10.4],46,10,8.6,9),desk:Pe([3.55,1.3,-.9],[3.75,1.12,-2.4],42,12,1.5,3.5)},wo=Object.assign({"./stopscreens.js":()=>jo(()=>import("./stopscreens-Ch1D7-Wb.js"),__vite__mapDeps([0,1,2,3]))}),xo=(o,e=0)=>{const t=Math.sin(o*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};async function ga(o,{width:e=innerWidth,height:t=innerHeight,root:s=document.body}={}){await Promise.all(["16px VT323","20px Bangers",'20px "Short Stack"',"600 20px Oswald","500 20px Oswald"].map(v=>document.fonts.load(v)));const a=ot.uRes,i=new Zt,n=m0();i.add(n.group);const c=D0({res:a});c.face.rotation.y=Math.PI/2,c.face.position.set(-12+.1,2.3,-9.9),i.add(c.face);const r=new N(new fe(.14,c.H+.14,c.W+.14),re({albedo:2764086,hatch:.6,gain:.8}));r.position.set(-12+.02,2.3,-9.9),i.add(r),be(n.lines,gt(3),-12+.02,2.3,-9.9,.14,c.H+.14,c.W+.14,0,[0,1,2,3],1);const l=H0({length:d.ticker.z0-d.ticker.z1,res:a,message:mo});l.mesh.rotation.y=-Math.PI/2,l.mesh.position.set(d.x-.06,(d.ticker.y0+d.ticker.y1)/2,(d.ticker.z0+d.ticker.z1)/2),i.add(l.mesh);const u=[];for(let v=2.4,P=0;v>d.zWin+1;v-=2.4,P++)for(const U of[-10.8,-8.4,-6,-3.6,-1.2,1.2,3.6,6,8.4,10.8]){const W=U===-10.8&&v<-5&&v>-15,q=Math.abs(U)===1.2;u.push({x:U,z:v,j:P,kind:q?"aisle":W?"board":"off",on:q||W?1:0})}const f=B0(u,{y:d.ceil-.004,res:a});i.add(f.mesh);const p=u.filter(v=>v.on),x=_0(p,{top:d.ceil-.01,res:a});i.add(x.group);const m=new Z().setHex(10482943,X),M=n.lightLines.length,h=[...n.lightLines,{a:new z(-1.2,d.ceil-.05,2.4),b:new z(-1.2,d.ceil-.05,-21.6),n:new z(0,-1,0),color:m,power:.62,radius:1.75,period:2.4},{a:new z(1.2,d.ceil-.05,2.4),b:new z(1.2,d.ceil-.05,-21.6),n:new z(0,-1,0),color:m,power:.62,radius:1.75,period:2.4},{a:new z(-10.8,d.ceil-.05,-5.2),b:new z(-10.8,d.ceil-.05,-14.6),n:new z(0,-1,0),color:new Z().setHex(14083317,X),power:1,radius:1.5},{a:new z(d.x-.1,2.98,d.ticker.z0),b:new z(d.x-.1,2.98,d.ticker.z1),n:new z(-1,0,0),color:Oe.phos,power:.75,radius:.55}],y=h.map(v=>v.power),R=M0(n.screens,{res:a});i.add(R.screens,R.glows);const O=q0({res:a,lines:n.lines});i.add(O.group);const A=ta({res:a});i.add(A.mesh);const T=ia({res:a});i.add(T.mesh);const w=na({res:a});i.add(w.mesh);const C=R0(n.lines,{width:.0105});i.add(C.lines);const g=T0({res:a}),E=new Ft(40,e/t,.05,120),S=z0(o,{msaa:o.getPixelRatio()>=1.75?0:4}),L=fa(s);let b=e/t<.8,k=vo(n,{portrait:b});const I=v=>v==="title"?[]:$e.slice(v*ze,v*ze+ze).map(P=>P.result),H=v=>v==="title"?I0:N0[v];let $=null,K=null;if(wo["./stopscreens.js"]){const v=await wo["./stopscreens.js"]();K=v.SESSION,$={pipeline:v.makeStopScreen("pipeline"),registry:v.makeStopScreen("registry"),session:v.makeStopScreen("session")};const P=v.SESSION.trades.map(U=>`${U.side} 1 NQ @ ${U.entryPx.toFixed(2)}  ${U.entry}    EXIT VWAP @ ${U.exitPx.toFixed(2)}  ${U.exit}    ${U.points>=0?"+":""}${U.points.toFixed(2)} PTS`).join("     ");$.fills=`   NQ  ${v.SESSION.date}  NOISE AREA ${v.SESSION.trades[0]?.side==="SHORT"?"BREAKDOWN":"BREAKOUT"}    ${P}     ONE REAL SESSION  BACKTEST RULE   `}const B=n.screens,ce=B[k.screens.iBoot],he=Math.max(...B.map(v=>Math.hypot(v.x-ce.x,v.z-ce.z))),de=B.map((v,P)=>Math.hypot(v.x-ce.x,v.z-ce.z)/he*2+xo(P)*.3),Ae=new Array(M).fill(0);B.forEach(v=>Ae[v.row]++),Ie(e,t);function Ie(v,P){const U=v/P<.8;U!==b&&(b=U,k=vo(n,{portrait:b})),E.aspect=v/P,E.updateProjectionMatrix(),S.setSize(v,P);const W=o.getPixelRatio();a.value.set(Math.round(v*W),Math.round(P*W)),C.setResolution(v*W,P*W),o.setSize(v,P,!1)}const Xe=(v,P)=>{if(v<0)return 0;if(v>=.5)return 1;const U=Math.floor(v*12);return U===0||xo(P,U)>.5?1:0};function Re(v,P){const U=new Array(M).fill(0);for(let j=0;j<B.length;j++){let ie=v.wakeT<0||v.wakeT-de[j]<0?0:v.wakeT-de[j]<.08333333333333333?.5:1;j===k.screens.iBoot&&(ie=0),R.aOn.setX(j,ie),U[B[j].row]+=ie}R.aOn.needsUpdate=!0;const W=ot.uPool.value;for(let j=0;j<16;j++)W[j]=Xe(Math.floor((v.strikeT-j*.12)*12)/12,j);const q=Xe(Math.floor((v.strikeT-Le.board)*12)/12,20);u.forEach((j,ie)=>f.aOn.setX(ie,j.kind==="aisle"?W[j.j]:j.kind==="board"?q:0)),f.aOn.needsUpdate=!0,p.forEach((j,ie)=>{x.group.children[ie].visible=(j.kind==="aisle"?W[j.j]:q)>.5});const se=v.wakeT>1.2?1:0,ge=h.map((j,ie)=>({...j,power:y[ie]*(ie<M?U[ie]/Math.max(1,Ae[ie])*(ie===B[k.screens.iBoot].row,1)+(ie===B[k.screens.iBoot].row&&w.on?.08:0):ie===M+2?Math.max(.12,q):ie===M+3?se:1)}));d0({lines:ge,points:n.pointLights});const we=v.board;c.draw(U0(H(we.from),H(we.to),we.t0,P),I(we.to==="title"?"title":we.to)),c.face.material.uniforms.uLit.value=Math.max(.15,q),l.mat.uniforms.uLit.value=se,v.tape!==Re.tape&&(Re.tape=v.tape,l.setMessage(v.tape==="fills"?$?.fills??rt:mo)),l.update(P),T.set(v.hole),L.apply(v.hud)}const rt="   NQZ6  NOISE AREA BREAKOUT  LONG 1 @ 21488.00  10:00   EXIT VWAP @ 21532.75  15:05   +44.75 PTS   ";function zt(v){if(!v){w.mesh.visible=!1;return}if(w.mesh.visible=!0,w.place(B[v.screen]),v.kind==="boot")w.boot(v.u*Me.power+.35-Jt);else if($){const P=$[v.kind];P.draw(v.u,0),w.show(P.texture)}else w.boot(99)}const We=new pe,Fo=v=>.0042*Math.sin(v*.86)+.0022*Math.sin(v*2.03+1.1),Wo=v=>.0032*Math.sin(v*.71+2)+.0016*Math.sin(v*1.57+.4);function Ot(v,P,U=0,W=!0,q=0,se=1){const ge=window.__bake?0:se*Math.min(1,v.fov/46);E.position.copy(v.pos),E.quaternion.copy(v.q),E.rotateY((-We.x*.03+Fo(q))*ge),E.rotateX((We.y*.02+Wo(q))*ge),E.fov=v.fov,E.updateProjectionMatrix(),S.U.uMis.value=v.mis??0,S.U.uFocus.value=v.focus??5,S.U.uRange.value=v.range??10,A.mesh.position.set(P[0],U,P[1]),A.mesh.visible=W,A.update(q,E),x.face(E)}function qo(v,P=null,U=v){const W=Math.floor(U*12)/12;if(ot.uT2.value=W,P&&go[P]){const we=ut(k,k.segs[2].t0+2);we.hud=null,Re(we,W),zt({kind:"boot",screen:k.screens.iBoot,u:1}),Ot(go[P],[.35,-21.6],0,!0,U),S.render(g,i,E),L.apply(null);return}const q=ut(k,v);Re(q,W),zt(q.hero??(q.seg==="hero"?{kind:"boot",screen:k.screens.iBoot,u:1}:null)),w.roll?.(W);const se=k.segs.find(we=>we.kind==="out"),ge=q.seg==="out"?1-Math.min(1,(v-se.t0)/se.dur):1;Ot(q.cam,q.spot.at,q.spot.y,q.spot.visible,U,ge*ge*(3-2*ge)),S.render(g,i,E)}const Ue=new Ft(40,1,15,9e3);function Qt(){const v=k.segs.find(se=>se.kind==="out"),P=ut(k,v.t1-1e-4).cam;Ue.position.copy(P.pos),Ue.quaternion.copy(P.q),Ue.fov=P.fov,Ue.aspect=E.aspect,Ue.updateProjectionMatrix(),Ue.updateMatrixWorld();const U=g.moonDir.clone().multiplyScalar(8e3),W=U.clone().sub(P.pos);return{m:W.clone().applyQuaternion(P.q.clone().invert()).normalize(),fov:P.fov,ang:Math.atan(Math.tan(le.moonR)*8e3/W.length()),VP:new Ne().multiplyMatrices(Ue.projectionMatrix,Ue.matrixWorldInverse)}}let qe=null;function Go(){const v=o.getDrawingBufferSize(new pe);(!qe||qe.width!==v.x||qe.height!==v.y)&&(qe?.dispose(),qe=new Ro(v.x,v.y,{type:Eo,depthBuffer:!1}));const P=We.x,U=We.y;We.set(0,0);const W=k.segs.find(ge=>ge.kind==="out"),q=W.t1-1e-4,se=ut(k,q);return ot.uT2.value=0,Re(se,0),zt(se.hero??null),Ot(se.cam,se.spot.at,se.spot.y,se.spot.visible,0,0),S.render(g,i,E,qe),L.apply(null),We.set(P,U),qe.texture}function Vo(v){const P=g.skyMat.uniforms;if(!v){P.uMoon4On.value=0;return}P.uMoon4.value=v.texture,P.uMoon4On.value=1,P.uMoon4VP.value.copy(Qt().VP),P.uMoon4UV.value.copy(v.uv),P.uMoon4R.value.copy(v.uvR).multiplyScalar(1.03),P.uGrade.value.set(S.U.uSat.value,S.U.uGamma.value,S.U.uGain.value)}return{handoff:Qt,setMoon4:Vo,renderLast:Go,scene:i,camera:E,floor:n,scr:R,ink:C,city:g,post:S,board:c,ticker:l,trof:f,spot:A,hero:w,script:k,frame:qo,resize:Ie,setLook:(v,P)=>We.set(v,P),hideCaptions:()=>L.apply(null),stateAt:v=>ut(k,v),cues:()=>pa(k,$?.session?K:null),get total(){return k.total},get portrait(){return b}}}export{go as SHOTS,ga as makeAct3};
