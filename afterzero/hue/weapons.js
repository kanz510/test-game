// Standalone Left 4 Dead 3-weapon loadout and deterministic ballistic state helpers.

export const WEAPON_ORDER = Object.freeze(['m4a1', 'm870', 'm9']);

export const WEAPONS = Object.freeze({
  m4a1: Object.freeze({
    id: 'm4a1',
    slot: 1,
    index: 0,
    role: 'primary',
    name: 'M4A1',
    label: 'M4A1 Carbine',
    auto: true,
    magSize: 30,
    startReserve: 150,
    reserveMax: 180,
    infinite: false,
    cooldown: 0.095,
    reloadTime: 1.8,
    pellets: 1,
    damage: 34,
    headMultiplier: 3.0,
    armMultiplier: 0.55,
    legMultiplier: 0.6,
    range: 64,
    falloffStart: 28,
    falloffEnd: 64,
    minFalloff: 0.72,
    stagger: 0.11,
    knockback: 0.14,
    spreadBase: 0.0045,
    spreadAim: 0.0018,
    spreadBloom: 0.0065,
    spreadMax: 0.042,
    bloomDecay: 4.8,
    recoilKick: 0.022,
    recoilAimScale: 0.62,
    recoilMax: 0.085,
    yawKick: 0.0045,
    screenKick: 0.022,
    muzzleColor: 0xffb347,
    muzzleHex: '#ffb347',
    muzzleScale: 0.68,
    muzzleSpread: 0.028,
    tracerColor: 0xffe29a,
    tracerLength: 2.8,
    tracerSpeed: 120,
    sound: 'rifle',
  }),
  m870: Object.freeze({
    id: 'm870',
    slot: 2,
    index: 1,
    role: 'primary',
    name: 'M870',
    label: 'M870 Pump',
    auto: false,
    magSize: 8,
    startReserve: 32,
    reserveMax: 48,
    infinite: false,
    cooldown: 0.78,
    reloadTime: 2.1,
    pellets: 8,
    damage: 22,
    headMultiplier: 2.0,
    armMultiplier: 0.75,
    legMultiplier: 0.75,
    range: 34,
    falloffStart: 8,
    falloffEnd: 30,
    minFalloff: 0.25,
    stagger: 0.24,
    knockback: 0.42,
    spreadBase: 0.058,
    spreadAim: 0.042,
    spreadBloom: 0.012,
    spreadMax: 0.082,
    bloomDecay: 2.4,
    recoilKick: 0.056,
    recoilAimScale: 0.75,
    recoilMax: 0.11,
    yawKick: 0.008,
    screenKick: 0.056,
    muzzleColor: 0xff8a30,
    muzzleHex: '#ff8a30',
    muzzleScale: 0.95,
    muzzleSpread: 0.075,
    tracerColor: 0xffc670,
    tracerLength: 1.6,
    tracerSpeed: 95,
    sound: 'shotgun',
  }),
  m9: Object.freeze({
    id: 'm9',
    slot: 3,
    index: 2,
    role: 'secondary',
    name: 'M9',
    label: 'Beretta M9',
    auto: false,
    magSize: 15,
    startReserve: Infinity,
    reserveMax: Infinity,
    infinite: true,
    cooldown: 0.16,
    reloadTime: 1.35,
    pellets: 1,
    damage: 28,
    headMultiplier: 2.85,
    armMultiplier: 0.6,
    legMultiplier: 0.65,
    range: 52,
    falloffStart: 20,
    falloffEnd: 52,
    minFalloff: 0.65,
    stagger: 0.09,
    knockback: 0.1,
    spreadBase: 0.0075,
    spreadAim: 0.0032,
    spreadBloom: 0.0055,
    spreadMax: 0.032,
    bloomDecay: 5.5,
    recoilKick: 0.018,
    recoilAimScale: 0.65,
    recoilMax: 0.07,
    yawKick: 0.003,
    screenKick: 0.018,
    muzzleColor: 0xffcf6e,
    muzzleHex: '#ffcf6e',
    muzzleScale: 0.52,
    muzzleSpread: 0.022,
    tracerColor: 0xfff0b8,
    tracerLength: 2.1,
    tracerSpeed: 110,
    sound: 'pistol',
  }),
});

export function resolveWeaponId(target) {
  if (typeof target === 'string' && Object.hasOwn(WEAPONS, target)) return target;
  if (typeof target === 'number' && Number.isInteger(target) && target >= 1 && target <= WEAPON_ORDER.length) {
    return WEAPON_ORDER[target - 1];
  }
  return null;
}

export function createLoadout(initialSlot = 'm4a1') {
  const active = resolveWeaponId(initialSlot) || 'm4a1';
  const slots = {};
  for (const id of WEAPON_ORDER) {
    const spec = WEAPONS[id];
    slots[id] = {
      id,
      slot: spec.slot,
      mag: spec.magSize,
      reserve: spec.startReserve,
      cooldown: 0,
      reloadTime: 0,
      bloom: 0,
      shotsFired: 0,
    };
  }
  return {
    active,
    order: [...WEAPON_ORDER],
    slots,
  };
}

export function activeWeapon(loadout) {
  const id = resolveWeaponId(loadout?.active) || 'm4a1';
  const spec = WEAPONS[id];
  const state = loadout.slots[id];
  return { id, slot: spec.slot, spec, state };
}

export function selectSlot(loadout, target) {
  const nextId = resolveWeaponId(target);
  const prevId = loadout.active;
  if (!nextId || nextId === prevId) {
    return {
      changed: false,
      previous: prevId,
      active: prevId,
      weapon: activeWeapon(loadout),
    };
  }
  const prevState = loadout.slots[prevId];
  if (prevState && prevState.reloadTime > 0) {
    prevState.reloadTime = 0;
  }
  loadout.active = nextId;
  return {
    changed: true,
    previous: prevId,
    active: nextId,
    weapon: activeWeapon(loadout),
  };
}

export function cycleSlot(loadout, step = 1) {
  const len = WEAPON_ORDER.length;
  const idx = WEAPON_ORDER.indexOf(loadout.active);
  const delta = Number.isFinite(step) ? Math.trunc(step) : 1;
  const nextIdx = (((idx < 0 ? 0 : idx) + delta) % len + len) % len;
  return selectSlot(loadout, WEAPON_ORDER[nextIdx]);
}

export function canFire(loadout, { held = false, alive = true, pinned = false } = {}) {
  if (!alive || pinned) return false;
  const { spec, state } = activeWeapon(loadout);
  if (held && !spec.auto) return false;
  return state.cooldown <= 0 && state.reloadTime <= 0 && state.mag > 0;
}

export function computePelletSpreads(spec, state, { aiming = false, moving = false, rng = Math.random } = {}) {
  const base = aiming ? spec.spreadAim : spec.spreadBase;
  const bloom = (state?.bloom || 0) * (aiming ? 0.65 : 1);
  const movePenalty = moving ? spec.spreadBase * 0.45 : 0;
  const cone = Math.min(spec.spreadMax * 1.35, base + bloom + movePenalty);
  const count = spec.pellets;
  const rays = [];

  if (count === 1) {
    const angle = rng() * Math.PI * 2;
    const radius = Math.sqrt(Math.max(0, Math.min(1, rng()))) * cone;
    rays.push({
      index: 0,
      yaw: Math.cos(angle) * radius,
      pitch: Math.sin(angle) * radius,
      angle,
      radius,
    });
    return rays;
  }

  // Stratified core + outer ring so multi-pellet buckshot stays well-distributed even with a constant rng.
  const coreAngle = rng() * Math.PI * 2;
  const coreRadius = cone * (0.12 + 0.18 * rng());
  rays.push({
    index: 0,
    yaw: Math.cos(coreAngle) * coreRadius,
    pitch: Math.sin(coreAngle) * coreRadius,
    angle: coreAngle,
    radius: coreRadius,
  });

  const ringCount = count - 1;
  const sectorWidth = (Math.PI * 2) / ringCount;
  for (let i = 0; i < ringCount; i++) {
    const angle = (i + 0.5) * sectorWidth + (rng() - 0.5) * sectorWidth * 0.55;
    const radius = cone * (0.55 + 0.45 * rng());
    rays.push({
      index: i + 1,
      yaw: Math.cos(angle) * radius,
      pitch: Math.sin(angle) * radius,
      angle,
      radius,
    });
  }
  return rays;
}

export function startReload(loadout) {
  const { spec, state } = activeWeapon(loadout);
  if (state.reloadTime > 0) {
    return { started: false, reason: 'already-reloading', weapon: spec.id, duration: state.reloadTime, mag: state.mag, reserve: state.reserve };
  }
  if (state.mag >= spec.magSize) {
    return { started: false, reason: 'mag-full', weapon: spec.id, duration: 0, mag: state.mag, reserve: state.reserve };
  }
  if (!spec.infinite && state.reserve <= 0) {
    return { started: false, reason: 'no-reserve', weapon: spec.id, duration: 0, mag: state.mag, reserve: state.reserve };
  }
  state.reloadTime = spec.reloadTime;
  return {
    started: true,
    reason: 'ok',
    weapon: spec.id,
    duration: spec.reloadTime,
    mag: state.mag,
    reserve: state.reserve,
  };
}

export function consumeShot(
  loadout,
  { aiming = false, moving = false, held = false, alive = true, pinned = false, autoReload = true, rng = Math.random } = {},
) {
  const { spec, state } = activeWeapon(loadout);
  const emptyResult = (reason, extra = {}) => ({
    fired: false,
    reason,
    weapon: spec.id,
    slot: spec.slot,
    mag: state.mag,
    reserve: state.reserve,
    infinite: spec.infinite,
    pellets: [],
    recoil: { pitch: 0, yaw: 0, maxKick: spec.recoilMax, screenKick: 0 },
    muzzle: null,
    tracer: null,
    sound: null,
    autoReloaded: false,
    ...extra,
  });

  if (!alive || pinned) return emptyResult('blocked');
  if (held && !spec.auto) return emptyResult('semi-locked');
  if (state.reloadTime > 0) return emptyResult('reloading');
  if (state.cooldown > 0) return emptyResult('cooldown');
  if (state.mag <= 0) {
    const reloaded = autoReload && (spec.infinite || state.reserve > 0) ? startReload(loadout).started : false;
    return emptyResult('empty', { autoReloaded: reloaded });
  }

  const pellets = computePelletSpreads(spec, state, { aiming, moving, rng });
  state.mag -= 1;
  state.shotsFired += 1;
  state.cooldown = spec.cooldown;
  state.bloom = Math.min(spec.spreadMax, state.bloom + spec.spreadBloom * (aiming ? 0.7 : 1));

  const aimScale = aiming ? spec.recoilAimScale : 1;
  const pitchKick = spec.recoilKick * aimScale;
  const yawKick = spec.yawKick * aimScale * (rng() - 0.5) * 2;
  const screenKick = spec.screenKick * aimScale;

  let autoReloaded = false;
  if (state.mag === 0 && autoReload && (spec.infinite || state.reserve > 0)) {
    autoReloaded = startReload(loadout).started;
  }

  return {
    fired: true,
    reason: 'ok',
    weapon: spec.id,
    slot: spec.slot,
    mag: state.mag,
    reserve: state.reserve,
    infinite: spec.infinite,
    damage: spec.damage,
    headMultiplier: spec.headMultiplier,
    armMultiplier: spec.armMultiplier,
    legMultiplier: spec.legMultiplier,
    range: spec.range,
    falloffStart: spec.falloffStart,
    falloffEnd: spec.falloffEnd,
    minFalloff: spec.minFalloff,
    stagger: spec.stagger,
    knockback: spec.knockback,
    pellets,
    recoil: {
      pitch: pitchKick,
      yaw: yawKick,
      maxKick: spec.recoilMax,
      screenKick,
    },
    muzzle: {
      color: spec.muzzleColor,
      hex: spec.muzzleHex,
      scale: spec.muzzleScale,
      spread: spec.muzzleSpread,
      flashDuration: Math.min(0.12, spec.cooldown * 0.85),
    },
    tracer: {
      color: spec.tracerColor,
      length: spec.tracerLength,
      speed: spec.tracerSpeed,
    },
    sound: spec.sound,
    autoReloaded,
  };
}

export function tickWeapon(loadout, dt) {
  const step = Math.max(0, Number.isFinite(dt) ? dt : 0);
  for (const id of WEAPON_ORDER) {
    const s = loadout.slots[id];
    const spec = WEAPONS[id];
    if (s.cooldown > 0) s.cooldown = Math.max(0, s.cooldown - step);
    if (s.bloom > 0) {
      const decayed = s.bloom * Math.exp(-spec.bloomDecay * step) - 0.0005 * step;
      s.bloom = decayed > 1e-6 ? decayed : 0;
    }
  }

  const { spec, state } = activeWeapon(loadout);
  let completedReload = false;
  let loaded = 0;

  if (state.reloadTime > 0) {
    state.reloadTime = Math.max(0, state.reloadTime - step);
    if (state.reloadTime === 0) {
      const needed = Math.max(0, spec.magSize - state.mag);
      if (spec.infinite) {
        loaded = needed;
        state.mag += loaded;
      } else {
        loaded = Math.min(needed, state.reserve);
        state.mag += loaded;
        state.reserve -= loaded;
      }
      completedReload = true;
    }
  }

  return {
    active: spec.id,
    completedReload,
    loaded,
    mag: state.mag,
    reserve: state.reserve,
    reloadTime: state.reloadTime,
    cooldown: state.cooldown,
  };
}

export function refillAmmo(loadout, targetOrAmount = 'all', amount = Infinity) {
  let target = 'all';
  let grant = amount;
  let fillMag = false;

  if (typeof targetOrAmount === 'number') {
    target = 'active';
    grant = targetOrAmount;
  } else if (targetOrAmount && typeof targetOrAmount === 'object') {
    target = targetOrAmount.slot ?? targetOrAmount.weapon ?? 'active';
    grant = targetOrAmount.amount ?? Infinity;
    fillMag = !!targetOrAmount.fillMag;
  } else if (typeof targetOrAmount === 'string') {
    target = targetOrAmount;
  }

  let ids;
  if (target === 'all') {
    ids = WEAPON_ORDER;
  } else if (target === 'active') {
    ids = [loadout.active];
  } else {
    const resolved = resolveWeaponId(target);
    ids = resolved ? [resolved] : [];
  }

  const byWeapon = {};
  let totalAdded = 0;
  for (const id of ids) {
    const spec = WEAPONS[id];
    const s = loadout.slots[id];
    let added = 0;
    if (!spec.infinite) {
      const space = Math.max(0, spec.reserveMax - s.reserve);
      const inc = Math.max(0, Math.min(space, grant));
      s.reserve += inc;
      added += inc;
    }
    if (fillMag) {
      const magSpace = Math.max(0, spec.magSize - s.mag);
      s.mag += magSpace;
      added += magSpace;
    }
    byWeapon[id] = added;
    totalAdded += added;
  }

  return {
    added: totalAdded,
    byWeapon,
    reserve: activeWeapon(loadout).state.reserve,
  };
}

export function weaponDamageAt(specOrId, distance, zone = 'body') {
  const spec = typeof specOrId === 'string' ? WEAPONS[resolveWeaponId(specOrId)] : specOrId;
  if (!spec || distance > spec.range) return 0;
  const zoneMult =
    zone === 'head'
      ? spec.headMultiplier
      : zone === 'arm'
        ? spec.armMultiplier
        : zone === 'leg'
          ? spec.legMultiplier
          : 1;
  let falloff = 1;
  if (distance > spec.falloffStart && spec.falloffEnd > spec.falloffStart) {
    const t = Math.min(1, (distance - spec.falloffStart) / (spec.falloffEnd - spec.falloffStart));
    falloff = 1 - t * (1 - spec.minFalloff);
  }
  return Math.round(spec.damage * zoneMult * falloff);
}

export function formatWeaponHud(loadout) {
  const { spec, state } = activeWeapon(loadout);
  const reloading = state.reloadTime > 0;
  const reserveText = spec.infinite ? '∞' : String(state.reserve);
  const ammoText = reloading ? 'Đang nạp…' : `${state.mag} / ${reserveText}`;
  const ammoHtml = reloading ? 'Đang nạp…' : `${state.mag} <small>/ ${reserveText}</small>`;

  return {
    id: spec.id,
    slot: spec.slot,
    name: spec.name,
    label: spec.label,
    mag: state.mag,
    magSize: spec.magSize,
    reserve: state.reserve,
    reserveText,
    infinite: spec.infinite,
    reloading,
    reloadProgress: reloading ? 1 - state.reloadTime / spec.reloadTime : 0,
    ammoText,
    ammoHtml,
    text: `[${spec.slot}] ${spec.name} · ${reloading ? 'Đang nạp…' : `${state.mag}/${reserveText}`}`,
    slots: WEAPON_ORDER.map((id) => {
      const w = WEAPONS[id];
      const s = loadout.slots[id];
      return {
        id,
        slot: w.slot,
        name: w.name,
        active: id === loadout.active,
        mag: s.mag,
        magSize: w.magSize,
        reserve: s.reserve,
        reserveText: w.infinite ? '∞' : String(s.reserve),
        infinite: w.infinite,
        reloading: s.reloadTime > 0,
      };
    }),
  };
}
