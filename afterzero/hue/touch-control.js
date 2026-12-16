export function createTouchController({
  onDrag,
  onFireStart,
  onFireState,
  onStickMove,
  onStickReset,
  onAimChange,
} = {}) {
  const pointers = new Map();
  let joyId = null;
  let lookOwner = null;
  let joyX = 0;
  let joyY = 0;
  let aiming = false;

  function reassignLookOwner() {
    for (const [id, p] of pointers) {
      if (p.role === 'look') return id;
    }
    for (const [id, p] of pointers) {
      if (p.role === 'fire') return id;
    }
    return null;
  }

  function down({
    pointerId,
    source,
    pointerType = 'touch',
    button = 0,
    x = 0,
    y = 0,
    width = 932,
    compare = false,
    explore = false,
    stickCenter = null,
  }) {
    let role = source;
    if (source === 'look' && !compare && pointerType !== 'mouse' && x < width * 0.4) {
      role = 'joystick';
    } else if (source === 'look' && pointerType === 'mouse' && !explore) {
      role = button === 2 ? 'look' : 'fire';
    }

    if (role === 'joystick') {
      if (joyId !== null) return { accepted: false, role };
      joyId = pointerId;
      const anchor = source === 'joystick' && stickCenter ? stickCenter : { x, y };
      pointers.set(pointerId, { role, x: anchor.x, y: anchor.y });
      return {
        accepted: true,
        role,
        floating: source !== 'joystick',
        anchorX: anchor.x,
        anchorY: anchor.y,
      };
    }

    if (role === 'look') {
      pointers.set(pointerId, { role, x, y });
      if (lookOwner === null || pointers.get(lookOwner)?.role === 'fire') {
        lookOwner = pointerId;
      }
      return { accepted: true, role };
    }

    if (role === 'fire') {
      pointers.set(pointerId, { role, x, y });
      if (lookOwner === null) {
        lookOwner = pointerId;
      }
      onFireState?.(true);
      onFireStart?.();
      return { accepted: true, role };
    }

    pointers.set(pointerId, { role, x, y });
    return { accepted: true, role };
  }

  function move({ pointerId, x, y, radius = 48 }) {
    const p = pointers.get(pointerId);
    if (!p) return false;
    const dx = x - p.x;
    const dy = y - p.y;
    if (p.role === 'joystick') {
      const r = Math.max(1, radius);
      const s = Math.max(r, Math.hypot(dx, dy));
      joyX = dx / s;
      joyY = -dy / s;
      onStickMove?.(joyX, joyY, r);
      return true;
    }
    p.x = x;
    p.y = y;
    if (pointerId === lookOwner) {
      onDrag?.(dx, dy);
    }
    return true;
  }

  function up(pointerId) {
    const p = pointers.get(pointerId);
    if (!p) return false;
    pointers.delete(pointerId);
    if (pointerId === joyId) {
      joyId = null;
      joyX = 0;
      joyY = 0;
      onStickReset?.();
    }
    if (p.role === 'fire' && ![...pointers.values()].some((other) => other.role === 'fire')) {
      onFireState?.(false);
    }
    if (pointerId === lookOwner) {
      lookOwner = reassignLookOwner();
    }
    return true;
  }

  function setAim(value) {
    aiming = !!value;
    onAimChange?.(aiming);
    return aiming;
  }

  function toggleAim() {
    return setAim(!aiming);
  }

  function clear() {
    pointers.clear();
    joyId = null;
    lookOwner = null;
    joyX = 0;
    joyY = 0;
    onStickReset?.();
    onFireState?.(false);
    setAim(false);
  }

  function getState() {
    return {
      joyX,
      joyY,
      aiming,
      firing: [...pointers.values()].some((p) => p.role === 'fire'),
      joyId,
      lookOwner,
      pointerCount: pointers.size,
    };
  }

  return { down, move, up, setAim, toggleAim, clear, getState };
}

export function createFramePacer(minIntervalMs = 13.5) {
  let last = 0;

  function reset(now = 0) {
    last = now;
  }

  function shouldRender(now) {
    if (last === 0) {
      last = now;
      return { render: true, delta: 16.667 };
    }
    const delta = Math.max(0, now - last);
    if (delta < minIntervalMs) {
      return { render: false, delta };
    }
    last = now;
    return { render: true, delta };
  }

  return { reset, shouldRender };
}
