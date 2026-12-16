// The asset IDs come from the pinned asset-inbox manifest. The first eleven
// clips share the civilian rig's order. The remaining slots are type-specific.
export const specialIds = { runner: 34, grab: 35, spit: 36, brute: 37, scream: 38, crawl: 39 };
export const clipCount = [13, 14, 14, 13, 14, 13];
const cycle = (t) => t - Math.floor(t);
const saturate = (t) => Math.min(1, Math.max(0, t));

export function specialMotion(a, clock, down, dist) {
  if (!a.hp) return [9 + (a.id % 2), saturate(down / (a.type === 'crawl' ? 0.76 : 1.23))];
  const step = a.phase / (Math.PI * 2);
  const m = a.move;
  if (m) {
    const prep = saturate(1 + m.t / m.delay),
      travel = saturate(m.t / m.travel);
    switch (a.type) {
      case 'runner': // Lower the shoulders, sprint, then stretch out on the last stride.
        if (m.t < 0) return [12, prep * 0.26];
        return travel < 0.52 ? [11, cycle(step)] : [12, 0.26 + (travel - 0.52) * 0.66];
      case 'grab':
        return m.t < 0 ? [11, prep] : [12, 0.16 + travel * 0.57];
      case 'brute':
        return m.t < 0 ? [12, prep * 0.34] : [11, cycle(step)];
      case 'crawl':
        return [12, m.t < 0 ? prep * 0.21 : 0.21 + travel * 0.34];
      case 'spit':
      case 'scream': {
        // Start the visible release just before the pool or horde appears.
        const breakAt = a.type === 'spit' ? 0.8 : 0.73;
        return prep < breakAt ? [11, prep / breakAt] : [12, (0.43 * (prep - breakAt)) / (1 - breakAt)];
      }
    }
  }
  const follow = a.follow;
  if (follow && clock >= follow.start && clock < follow.end && !a.hit && !a.buckle) {
    const t = (clock - follow.start) / (follow.end - follow.start);
    switch (a.type) {
      case 'spit':
      case 'scream':
        return t < 0.55 ? [12, 0.43 + (0.57 * t) / 0.55] : [13, (t - 0.55) / 0.45];
      case 'grab':
        return follow.contact ? [13, t] : [12, 0.73 + t * 0.27];
      case 'brute':
        if (follow.contact) return [12, 0.34 + 0.66 * t];
        break;
      case 'runner':
        return [12, 0.58 + 0.42 * t];
      case 'crawl':
        return [12, 0.55 + 0.45 * t];
    }
  }
  // A crawler never switches to an upright attack or hit reaction.
  if (a.type === 'crawl') {
    if (a.swipe > 0 && a.stun <= 0) return [12, 1 - a.swipe];
    return [
      11,
      a.lurking || !a.awake || a.stun > 0 || dist < 1.28 ? 0.5 + 0.022 * Math.sin(clock * 3) : cycle(step),
    ];
  }
  if (a.hit > 0) return [Math.abs(a.twist) > 0.23 ? (a.twist > 0 ? 6 : 7) : 5, saturate(1 - a.hit / 0.18)];
  if (a.stun > 0) return [8, saturate(1 - a.stun / 1.3)];
  if (a.swipe > 0) return [3 + (a.id % 2), 1 - a.swipe];
  if (a.ambush || !a.awake || dist < 1.28) {
    if (a.type === 'grab') return [11, cycle((clock + a.id) / 1.6)];
    return [0, cycle((clock + a.id) / 3)];
  }
  return [a.speed > 2.5 ? 2 : 1, cycle(step)];
}

// Slots in the render pool are sorted again each frame. Blend per creature
// so a different zombie entering the foreground never inherits its pose.
export function poseBlender() {
  const poses = new WeakMap();
  return function blend(a, clip, clock, dst) {
    let state = poses.get(a);
    if (!state) {
      state = { clip, previous: dst.slice(), last: dst.slice(), since: -1, stamp: clock };
      poses.set(a, state);
      return;
    }
    if (state.clip !== clip) {
      state.clip = clip;
      state.since = clock;
      state.previous.set(state.last);
    }
    if (clock - state.stamp > 0.3) state.since = -1;
    state.stamp = clock;
    const k = saturate((clock - state.since) / (a.hp ? 0.083 : 0.12));
    if (k < 1) for (let j = 0; j < dst.length; j++) dst[j] = state.previous[j] * (1 - k) + dst[j] * k;
    state.last.set(dst);
  };
}
