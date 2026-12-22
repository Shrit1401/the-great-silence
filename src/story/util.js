// Helpers that every story module shares. Keep this file small.
import * as THREE from 'three';
export const V = THREE.Vector3;
/** state shared between scenes and tick (not saved) */
export const st = { bellT: 0, watch: null, hint: '', lead: 0 };
export const LISTEN = 'Nothing to press now. Watch and listen.';
/** a place on the floor (x, z), or higher up (y) */
export const at = (x, z, y = 0) => new V(x, y, z);
export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const ROOM = { cloister: 'Courtyard', church: 'Church', dorm: 'Cells', refectory: 'Dining hall', library: 'Library', abbot: 'Abbot\'s room', crypt: 'Crypt', infirmary: 'Sick room' };
export const later = f => { Promise.resolve().then(f).catch(e => console.error('STORY', e && e.stack || e)); };
/** run a scene from an action, one at a time */
export const scene = (G, f) => () => { if (G.locks) return; G.locks++; f().catch(e => console.error('STORY', e && e.stack || e)).finally(() => { G.locks--; G.speaker = null; }); };
export const offset = (p, d) => { const y = p.yaw, r = p.root.position; return new V(r.x + Math.sin(y) * d, 0, r.z + Math.cos(y) * d); };
export const stand = (G, v, look) => { G.pos.set(v.x, 0, v.z); G.faceTo(look); };
export const mid = o => new THREE.Box3().setFromObject(o).getCenter(new V());
export const yawTo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
/** walk up to someone: a standing man turns to face me, so the close shot never ends up inside the wall he was facing */
export async function approach(G, p, o) { G.speaker = p; p.look = 'cam'; G.bars(1); if (p.clip === 'stand' && !p.dead) { const r = p.root.position, y = Math.atan2(G.pos.x - r.x, G.pos.z - r.z); let d = y - p.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) > .5) { if (p.home === undefined) p.home = p.yaw; p.yaw = y; G.turned = p; await G.wait(.45); } } G.frame(p, o); await G.wait(.7); }
export const leave = G => { G.cut(); G.bars(0); const p = G.turned; if (p) { G.turned = null; if (p.home !== undefined && p.root.visible) { p.yaw = p.home; p.home = undefined; } } };
