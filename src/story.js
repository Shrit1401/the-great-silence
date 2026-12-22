// The case. Short scenes, few words; the player does the thinking.
// The scenes live in story/act1.js, story/day.js and story/act3.js. They are joined here into one object,
// so inside any scene `this` is the whole story (this.goals, this.body, this.redress and so on all work).
import { st } from './story/util.js';
import { CLUES } from './story/data.js';
import { tickWatch } from './story/tools.js';
import { act1 } from './story/act1.js';
import { day } from './story/day.js';
import { act3 } from './story/act3.js';
export { CLUES };
/** where the wrong bell is heard from, and how loud */
const BELL = { dorm: .32, cloister: .62, church: .9 };
export const story = {
  V: 2, asking: G => !!G.S && !['arrive', 'supper', 'cell', 'bell', 'body'].includes(G.S.phase),
  onClue(G) { if (G.S.phase === 'free') this.goals(G); },
  /** start, or go on from a saved place */
  async run(G) {
    const S = G.S; Object.assign(st, { bellT: 0, watch: null, hint: '', lead: 0, door: 0, first: 0, dark: 0, points: '', gk: '', pass: null }); G.onClue = () => this.onClue(G); G.w.warm = 1; G.w.warmT = undefined; G.w.lMul = undefined; G.v.drug = 0; G.w.sky = 1; G.w.lOn = 0; for (const k of ['asked', 'shown', 'solved', 'clues', 'once']) S[k] ||= {}; S.said ||= [];
    if (S.phase === 'duel' && !S.clues.below) S.phase = 'vigil';
    await { arrive: this.arrive, supper: this.supper, cell: this.cell, bell: this.bell, body: this.bodyPh, free: this.free, prayer: this.prayer, watch: this.watchPh, vigil: this.vigilPh, duel: this.nightPh, truth: this.nightPh, dawn: this.dawn, last: this.last, lost: this.lost, bad: this.badCard }[S.phase].call(this, G);
  },
  tick(G, dt) {
    const S = G.S; if (!S) return; if (!G.panel) S.played = (S.played || 0) + dt; tickWatch(G, dt); this.dayTick(G, dt);
    if (st.bellT > 0) { this.bt = (this.bt || 0) - dt; if (this.bt < 0) { this.bt = st.bellT + Math.random() * 2.4; const r = G.w.cur && G.w.cur.id; G.a.sfx('bell_wrong', { vol: BELL[r] || .3, vary: .03 }); } }
  }
};
Object.assign(story, act1, day, act3);
