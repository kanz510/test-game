// Left 4 Dead style AI Director: tracks combat stress/intensity from damage,
// kills, ammo/reload pressure, and nearby threats to pace BUILD -> PEAK -> RELAX
// cycles, dynamic horde timers, and special infected cooldowns.

export const PHASES = Object.freeze({
  BUILD: 'BUILD',
  PEAK: 'PEAK',
  RELAX: 'RELAX',
});

const DEFAULT_OPTIONS = Object.freeze({
  minBuild: 6,
  maxBuild: 34,
  peakThreshold: 0.68,
  peakMin: 9,
  peakMax: 22,
  relaxDuration: 11,
  relaxMax: 18,
  hordeInterval: 28,
  specialInterval: 16,
});

const SPECIAL_POOL = ['runner', 'grab', 'spit', 'crawl', 'scream', 'brute'];
const SPECIAL_COOLDOWNS = {
  runner: 14,
  grab: 18,
  spit: 20,
  crawl: 16,
  scream: 28,
  brute: 36,
};

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

export class Director {
  constructor(options = {}, rng = Math.random) {
    this.opts = { ...DEFAULT_OPTIONS, ...options };
    this.reset(rng);
  }

  reset(rng = this.rng || Math.random) {
    this.rng = rng;
    this.phase = PHASES.BUILD;
    this.phaseTime = 0;
    this.intensity = 0;
    this.peakIntensity = 0;
    this.damageStress = 0;
    this.killStress = 0;
    this.ammoPressure = 0;
    this.threatPressure = 0;
    this.nearbyCount = 0;
    this.hordeTimer = this.opts.hordeInterval * (0.85 + 0.3 * this.rng());
    this.specialTimer = this.opts.specialInterval * 0.6;
    this.specialCooldowns = Object.fromEntries(SPECIAL_POOL.map((t) => [t, 0]));
    this.lastSpecial = null;
    this.hordesTriggered = 0;
  }

  recordDamage(amount) {
    const spike = Math.max(0, amount) / 28;
    this.damageStress = clamp(this.damageStress + spike, 0, 1.25);
    this.intensity = clamp(Math.max(this.intensity, this.damageStress * 0.55));
  }

  recordKill(isSpecial = false) {
    this.killStress = clamp(this.killStress + (isSpecial ? 0.18 : 0.08), 0, 0.75);
  }

  recordShot(ammo, magSize = 36, reserve = 150) {
    if (ammo <= 0 && reserve <= 0) this.ammoPressure = Math.max(this.ammoPressure, 0.65);
    else if (magSize > 0 && ammo / magSize <= 0.2) this.ammoPressure = Math.max(this.ammoPressure, 0.35);
  }

  onHorde(size = 0) {
    if (size <= 0) return;
    this.hordesTriggered++;
    this.hordeTimer = this.opts.hordeInterval * (0.9 + 0.3 * this.rng());
    if (this.phase === PHASES.BUILD) {
      this.phase = PHASES.PEAK;
      this.phaseTime = 0;
      this.peakIntensity = this.intensity;
    }
  }

  computeIntensity(game, dt = 0) {
    const p = game?.player || {};
    const enemies = game?.enemies || [];
    const hp = p.hp ?? 100;
    const magSize = Math.max(1, game?.magSize || 36);
    const ammo = game?.ammo ?? magSize;
    const reserve = game?.reserve ?? 150;
    const reloading = (game?.reloadTime || 0) > 0;

    if (dt > 0) {
      this.damageStress *= Math.exp(-dt * 0.22);
      this.killStress *= Math.exp(-dt * 0.35);
    }

    let near = 0;
    let close = 0;
    for (const e of enemies) {
      if (!e || e.hp <= 0 || !e.awake) continue;
      const d = Math.hypot((e.x || 0) - (p.x || 0), (e.z || 0) - (p.z || 0));
      if (d < 15) near++;
      if (d < 5) close++;
    }
    this.nearbyCount = near;

    const hurtFloor = (p.hurt || 0) > 0 ? 0.36 : 0;
    const damageTerm = Math.max(this.damageStress, hurtFloor);
    const lowMag = ammo <= 0 ? 0.32 : (1 - clamp(ammo / magSize)) * 0.24;
    const lowReserve = reserve < 24 ? 0.26 : reserve < 60 ? 0.12 : 0;
    const lowHp = hp < 34 ? 0.34 : hp < 60 ? 0.14 : 0;
    const pinTerm = (p.pin || 0) > 0 ? 0.48 : 0;
    this.ammoPressure = clamp(lowMag + (reloading ? 0.22 : 0) + lowReserve + lowHp + pinTerm);
    this.threatPressure = clamp(near * 0.08 + close * 0.15 + Math.min(6, game?.wave || 0) * 0.055);

    const target = clamp(
      damageTerm * 0.46 + this.killStress * 0.22 + this.ammoPressure * 0.34 + this.threatPressure * 0.56,
    );
    if (dt > 0) {
      const rate = target > this.intensity ? 4.5 : 1.4;
      this.intensity = clamp(this.intensity + (target - this.intensity) * (1 - Math.exp(-dt * rate)));
    } else {
      this.intensity = target;
    }
    return this.intensity;
  }

  pickSpecial(game, rng = this.rng) {
    const hp = game?.player?.hp ?? 100;
    const elapsed = game?.elapsed ?? 0;
    const weak = hp < 34;
    const basePool = weak
      ? ['runner', 'crawl']
      : elapsed < 22
        ? ['runner', 'grab', 'spit', 'crawl', 'scream']
        : SPECIAL_POOL;
    let eligible = basePool.filter((t) => this.specialCooldowns[t] <= 0 && t !== this.lastSpecial);
    if (!eligible.length) eligible = basePool.filter((t) => this.specialCooldowns[t] <= 0);
    if (!eligible.length) eligible = basePool;

    const chosen = eligible[Math.floor(rng() * eligible.length) % eligible.length];
    this.specialCooldowns[chosen] = SPECIAL_COOLDOWNS[chosen] ?? 18;
    this.specialTimer = this.opts.specialInterval * (weak ? 1.35 : 1);
    this.lastSpecial = chosen;
    return chosen;
  }

  update(game, dt) {
    const step = Math.max(0, dt || 0);
    const p = game?.player || {};
    const weak = (p.hp ?? 100) < 34;
    const waiting = !!game?.waiting;
    const wave = game?.wave || 0;

    this.phaseTime += step;
    for (const type of SPECIAL_POOL) {
      if (this.specialCooldowns[type] > 0) {
        this.specialCooldowns[type] = Math.max(0, this.specialCooldowns[type] - step);
      }
    }

    this.computeIntensity(game, step);

    let triggerHorde = false;

    if (this.phase === PHASES.BUILD) {
      if (!waiting) {
        this.hordeTimer = Math.max(0, this.hordeTimer - step * (weak ? 0.46 : 1));
      }
      this.specialTimer = Math.max(0, this.specialTimer - step * (weak ? 0.5 : 1));

      if (wave > 0) {
        this.phase = PHASES.PEAK;
        this.phaseTime = 0;
        this.peakIntensity = this.intensity;
      } else if (this.phaseTime >= this.opts.minBuild && this.intensity >= this.opts.peakThreshold) {
        this.phase = PHASES.PEAK;
        this.phaseTime = 0;
        this.peakIntensity = this.intensity;
      } else if (this.hordeTimer <= 0 && !waiting) {
        triggerHorde = true;
        this.hordeTimer = this.opts.hordeInterval * (0.9 + 0.3 * this.rng());
        this.phase = PHASES.PEAK;
        this.phaseTime = 0;
        this.peakIntensity = this.intensity;
      }
    } else if (this.phase === PHASES.PEAK) {
      this.peakIntensity = Math.max(this.peakIntensity, this.intensity);
      this.specialTimer = Math.max(0, this.specialTimer - step * 0.65);

      const calmNow = wave === 0 && (this.intensity < 0.52 || this.nearbyCount === 0);
      const emergencyRelief = weak && (p.hurt || 0) > 0 && this.phaseTime >= 3.5;
      if ((this.phaseTime >= this.opts.peakMin && calmNow) || this.phaseTime >= this.opts.peakMax || emergencyRelief) {
        this.phase = PHASES.RELAX;
        this.phaseTime = 0;
      }
    } else if (this.phase === PHASES.RELAX) {
      this.hordeTimer = Math.max(this.hordeTimer, this.opts.hordeInterval * 0.65);
      const relaxTarget = weak ? this.opts.relaxDuration * 1.25 : this.opts.relaxDuration;
      if ((this.phaseTime >= relaxTarget && this.intensity < 0.48) || this.phaseTime >= this.opts.relaxMax) {
        this.phase = PHASES.BUILD;
        this.phaseTime = 0;
        this.hordeTimer = this.opts.hordeInterval * (0.85 + 0.3 * this.rng());
      }
    }

    const allowHorde = this.phase !== PHASES.RELAX && !waiting;
    const allowSpecial = this.phase !== PHASES.RELAX && this.specialTimer <= 0;
    const maxAwake = weak ? 5 : this.phase === PHASES.PEAK ? 11 : 8;
    const spawnInterval =
      this.phase === PHASES.RELAX ? 1.4 : weak ? 1.16 : this.phase === PHASES.PEAK ? 0.58 : 0.76;

    return {
      phase: this.phase,
      intensity: this.intensity,
      phaseTime: this.phaseTime,
      allowHorde,
      allowSpecial,
      triggerHorde,
      spawnInterval,
      maxAwake,
      hordeTimer: this.hordeTimer,
      specialTimer: this.specialTimer,
    };
  }

  snapshot() {
    return {
      phase: this.phase,
      intensity: this.intensity,
      phaseTime: this.phaseTime,
      hordeTimer: this.hordeTimer,
      specialTimer: this.specialTimer,
      damageStress: this.damageStress,
      killStress: this.killStress,
      ammoPressure: this.ammoPressure,
      threatPressure: this.threatPressure,
    };
  }
}

export function createDirector(options = {}, rng = Math.random) {
  return new Director(options, rng);
}
