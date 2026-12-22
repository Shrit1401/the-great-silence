// Camera to screen: ambient occlusion, depth of field, glow, film grade.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { N8AOPass } from 'n8ao';
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const DOF = `uniform sampler2D tD, tZ; uniform vec2 px; uniform float near, far, focus, amount; varying vec2 vUv;
float z(vec2 u){ float d = texture2D(tZ,u).x*2.-1.; return 2.*near*far/(far+near-d*(far-near)); }
float coc(float d){ return clamp(abs(d-focus)/max(d,.05)*amount, 0., 1.)*(d<focus?.6:1.); }
void main(){ vec3 c = texture2D(tD,vUv).rgb; float d0 = z(vUv), r0 = coc(d0); if (amount < .01) { gl_FragColor = vec4(c,1.); return; }
 vec3 s = c; float w = 1.; float a = fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)*6.283;
 for (int i=1;i<30;i++){ float f = float(i); float r = sqrt(f/30.)*13.; vec2 o = vec2(cos(a+f*2.39996),sin(a+f*2.39996))*r; vec2 u = vUv+o*px; float d = z(u), k = coc(d);
  if (d > d0) k = min(k, r0*1.2); float q = smoothstep(r-2., r+1., k*13.); vec3 t = min(texture2D(tD,u).rgb, vec3(6.)); s += t*q; w += q; }
 gl_FragColor = vec4(s/w,1.); }`;
const FIN = `uniform sampler2D tD; uniform float t, black, drug, sat, vig, expo; uniform vec2 px; varying vec2 vUv;
vec3 agx(vec3 v){ const mat3 A = mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
 const mat3 B = mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
 v = A*v; v = clamp((log2(max(v,1e-6))+12.47393)/(4.026069+12.47393),0.,1.); vec3 x2=v*v, x4=x2*x2; v = 15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
 float l = dot(v,vec3(.2126,.7152,.0722)); v = pow(v,vec3(1.18)); v = l + 1.18*(v-l); v = B*v; return clamp(v,0.,1.); }
float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec2 u = vUv, c = u-.5; if (drug > .001) u += vec2(sin(t*1.3+u.y*5.),cos(t*1.1+u.x*4.))*.012*drug;
 float ca = .0009+.006*drug; vec3 col; col.r = texture2D(tD,u+c*ca).r; col.g = texture2D(tD,u).g; col.b = texture2D(tD,u-c*ca).b;
 if (drug > .001) { vec3 b = vec3(0.); for (int i=0;i<8;i++){ float a = float(i)*.785; b += texture2D(tD,u+vec2(cos(a),sin(a))*.012*drug).rgb; } col = mix(col,b/8.,min(1.,drug)); }
 col *= expo*2.5; col *= 1.-vig*smoothstep(.25,.95,length(c*vec2(1.05,1.)));
 col = agx(col); float l = dot(col,vec3(.3,.59,.11)); col = mix(vec3(l),col,sat); col = mix(col, col*vec3(.94,1.,1.06), 1.-smoothstep(0.,.45,l));
 float g = h(gl_FragCoord.xy+fract(t)*91.7)-.5; col += g*.022*(1.-l*.6); col *= 1.-black; gl_FragColor = vec4(pow(max(col,0.),vec3(1.)),1.); }`;
class Quad extends Pass {
  constructor(fs, u, pre) { super(); this.m = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false }); this.q = new FullScreenQuad(this.m); this.u = u; this.pre = pre; }
  render(r, w, rd) { if (this.pre) this.pre(this.u); this.u.tD.value = rd.texture; r.setRenderTarget(this.renderToScreen ? null : w); this.q.render(r); }
}
export class View {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(62, 1, .05, 220); this.scene.add(this.cam); this.q = 1; this.focus = 3; this.dof = 0; this.black = 1; this.drug = 0; this.t = 0; this.expo = 1.25; this.sat = .92; this.vig = .6;
    this.comp = new EffectComposer(r, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }));
    this.ao = new N8AOPass(this.scene, this.cam, 4, 4); Object.assign(this.ao.configuration, { aoRadius: .7, distanceFalloff: .6, intensity: 2.4, gammaCorrection: false, halfRes: true, depthAwareUpsampling: true }); this.ao.setQualityMode('Medium'); this.comp.addPass(this.ao);
    this.pD = new Quad(DOF, { tD: { value: null }, tZ: { value: null }, px: { value: new THREE.Vector2() }, near: { value: .05 }, far: { value: 220 }, focus: { value: 3 }, amount: { value: 0 } }, u => { u.tZ.value = this.ao.beautyRenderTarget.depthTexture; u.focus.value = this.focus; u.amount.value = this.dof; }); this.comp.addPass(this.pD);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .32, .75, .9); this.comp.addPass(this.bloom);
    this.pF = new Quad(FIN, { tD: { value: null }, t: { value: 0 }, black: { value: 1 }, drug: { value: 0 }, sat: { value: 1 }, vig: { value: .7 }, expo: { value: 1 }, px: { value: new THREE.Vector2() } }, u => { u.t.value = this.t; u.black.value = this.black; u.drug.value = this.drug; u.sat.value = this.sat; u.vig.value = this.vig; u.expo.value = this.expo; }); this.pF.m.fragmentShader = FIN.replace('gl_FragColor = vec4(pow(max(col,0.),vec3(1.)),1.)', 'gl_FragColor = vec4(max(col,0.),1.)'); this.comp.addPass(this.pF);
    this.smaa = new SMAAPass(); this.comp.addPass(this.smaa);
    this.size(); addEventListener('resize', () => this.size());
  }
  size() { const w = innerWidth, h = innerHeight, cap = [1.0e6, 1.6e6, 2.4e6, 4e6][this.q]; const dpr = Math.min(devicePixelRatio || 1, Math.sqrt(cap / (w * h)), 2); this.r.setPixelRatio(dpr); this.r.setSize(w, h); this.comp.setPixelRatio(dpr); this.comp.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.pD.u.px.value.set(1 / (w * dpr), 1 / (h * dpr)).multiplyScalar(Math.max(1, h * dpr / 900)); this.ao.enabled = true; this.ao.configuration.aoSamples = this.q > 1 ? 16 : 8; this.bloom.enabled = this.q > 0; }
  setQ(q) { this.q = q; this.size(); }
  render(dt) { this.t += dt; this.pD.enabled = this.dof > .01; this.comp.render(dt); }
}
