import * as T from '../three.js';
import { trace } from '../1997/campaign.js?morning=1';

// Retract immediately before an obstruction. Ease out after clearing it.
export function shoulderCamera(cam) {
  const start = new T.Vector3(),
    end = new T.Vector3(),
    forward = new T.Vector3(),
    target = new T.Vector3(),
    test = new T.Vector3();
  let prevLevel = null,
    reach = 1;
  return (game, zoom, dt) => {
    if (!game.third || game.explore) {
      prevLevel = null;
      return false;
    }
    const { player: p, nav } = game;
    const hotel = !!game.level.hotel;
    start.copy(cam.position);
    cam.getWorldDirection(forward);
    const length = (hotel ? 2.65 : 3.42) * (1 - 0.59 * zoom);
    const side = Math.min(1, cam.aspect * 0.66) * (0.86 - 0.29 * zoom);
    end.copy(start).addScaledVector(forward, -length);
    end.x += Math.cos(p.yaw) * side;
    end.z += Math.sin(p.yaw) * side;
    end.y = T.MathUtils.clamp(end.y + 0.36 - 0.15 * zoom, 0.48, hotel ? 3.07 : 5.6);
    const clear = (f) => {
      test.lerpVectors(start, end, f);
      return nav.floor(test.x, test.z) && nav.visible(start, test, start.y, test.y, 0.19);
    };
    let allowed = 1;
    if (!clear(1)) {
      let hi = 1;
      allowed = 0;
      for (let i = 0; i < 7; i++) {
        const mid = (allowed + hi) * 0.5;
        if (clear(mid)) allowed = mid;
        else hi = mid;
      }
    }
    reach =
      prevLevel !== game.level
        ? allowed
        : Math.min(allowed, reach + (allowed - reach) * (1 - Math.exp(-dt * 11)));
    prevLevel = game.level;
    if (reach * start.distanceTo(end) < 0.74) return false;
    cam.position.lerpVectors(start, end, reach);
    const hit = trace(game);
    if (hit) target.set(hit.x, hit.y, hit.z);
    else target.copy(start).addScaledVector(forward, 10);
    cam.lookAt(target);
    cam.rotateZ(p.hurt * 0.08);
    return true;
  };
}
