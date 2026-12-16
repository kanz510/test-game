import { chapters, district } from './districts.js?hu97=1';
import { Paths, distance } from './paths.js?hu97=1';
export const limit = (x, a, b) => Math.max(a, Math.min(b, x));
export const heading = (a, b) => Math.atan2(b.x - a.x, a.z - b.z);
export const turnDiff = (a) => Math.atan2(Math.sin(a), Math.cos(a));
// Health, movement speed and contact damage for one survivor.
const stats = {
  walker: [178, 1.42, 10],
  runner: [143, 3.56, 8],
  crawl: [125, 2.31, 7],
  scream: [212, 1.5, 10],
  grab: [213, 2.72, 7],
  spit: [204, 1.75, 9],
  brute: [710, 1.9, 17],
  boss: [2880, 2.34, 19],
};
const alive = (a) => a.hp > 0;
export function fresh() {
  return { level: 0, hp: 100, ammo: 36, reserve: 180, kits: 2, kills: 0, time: 0 };
}
export const heightScale = (type) => ({ boss: 1.92, brute: 1.47, crawl: 0.44 })[type] || 1;
export const damageByZone = { head: 104, body: 34, arm: 16, leg: 19 };

// Project the sight line into the enemy's vertical plane. Resolve the frontmost
// visible silhouette, using the same pitch and kick as the rendered camera.
export function trace(game) {
  const p = game.player,
    pitch = game.pitch + p.kick,
    dx = Math.sin(p.yaw),
    dz = -Math.cos(p.yaw);
  let best = null,
    nearest = 53;
  for (const e of game.enemies) {
    if (!alive(e)) continue;
    const x = e.x - p.x,
      z = e.z - p.z,
      depth = x * dx + z * dz;
    if (depth <= 0 || depth >= nearest) continue;
    const height = heightScale(e.type);
    const width = height > 1 ? height * 1.3 : 1;
    const side = Math.abs(x * dz - z * dx) / width;
    const y = game.eyeHeight + Math.tan(pitch) * depth;
    const h = y / height;
    const tolerance = Math.min(0.16, depth * (game.aiming ? 0.003 : 0.007));
    if (h < -0.02 || h > 1.92 + tolerance * 0.45 || side > 0.51 + tolerance) continue;
    let zone;
    if (h >= 1.61) {
      if (side > 0.18 + tolerance * 0.44) continue;
      zone = 'head';
    } else if (h < 0.92) {
      if (side > 0.31 + tolerance) continue;
      zone = 'leg';
    } else zone = side > 0.245 + tolerance * 0.46 ? 'arm' : 'body';
    if (!game.nav.visible(p, e, game.eyeHeight, y)) continue;
    nearest = depth;
    best = { e, zone, x: p.x + dx * depth, z: p.z + dz * depth, y };
  }
  return best;
}
export class Campaign {
  constructor(saved, emit = () => {}, rng = Math.random, modern = false, buildLevel = district) {
    this.modern = modern;
    this.buildLevel = buildLevel;
    this.emit = emit;
    this.random = rng;
    this.time = saved.time;
    this.kills = saved.kills;
    this.kits = saved.kits;
    this.ammo = saved.ammo;
    this.reserve = saved.reserve;
    this.player = { hp: saved.hp };
    this.enter(saved.level);
  }
  checkpoint() {
    return {
      level: this.level.id,
      hp: this.player.hp,
      ammo: this.ammo,
      reserve: this.reserve,
      kits: this.kits,
      kills: this.kills,
      time: this.time,
    };
  }
  enter(id) {
    this.level = this.buildLevel(id, this.random, this.modern);
    this.nav = new Paths(this.level);
    this.enemies = [];
    this.pools = [];
    this.step = 0;
    this.elapsed = 0;
    this.reloadTime = 0;
    this.pitch = 0;
    this.left = 0;
    this.wave = 0;
    this.nextScare = 32 + this.random() * 19;
    this.alert = 0;
    this.special = null;
    this.boss = null;
    this.mode = 'play';
    this.serial = 0;
    this.power = id !== 5;
    this.hit = this.sleep = 0;
    this.hits = [];
    this.blood = [];

    this.circuit = this.station = this.dial = undefined;
    this.player = {
      ...this.level.start,
      hp: Math.max(this.player.hp, 60),
      cool: 0,
      hurt: 0,
      flash: 0,
      yaw: this.level.start.yaw || 0,
      phase: 0,
      pin: 0,
      invincible: 1,
      kick: 0,
      vx: 0,
      vz: 0,
      pace: 0,
    };
    this.pitch = -0.036;
    this.aiming = false;
    this.reserve = Math.max(this.reserve, id === 7 ? 252 : 108);
    this.kits = Math.max(id === 7 ? 2 : 1, this.kits);
    for (const e of this.level.threats) this.spawn(e, e.type, false);
    this.emit('enter', this.checkpoint());
    if (this.level.intro !== false) this.emit('line', chapters[id][2]);
  }
  get eyeHeight() {
    return 1.565 + this.player.pace * 0.019 * Math.sin(this.player.phase * 2);
  }
  get goal() {
    return this.level.goals[this.step];
  }
  get ready() {
    return !this.waiting;
  }
  get waiting() {
    return this.left > 0 || !!this.boss?.hp;
  }
  get area() {
    const { x, z } = this.player;
    if (this.level.id === 5) {
      if (z > 31) return 'Sảnh thang máy';
      if (x > 24) return 'Phòng máy';
      if (x > 12) return 'Đường ống';
    }
    return this.nav.floor(x, z)?.name;
  }
  get target() {
    if (this.player.pin > 0) return 'Bị giữ • Chạm đẩy để thoát';
    if (this.boss?.hp > 0) return 'Hạ Gã Khổng Lồ';
    if (this.left > 0)
      return (this.level.id === 7 ? 'Giữ sân trường' : 'Chờ điện báo') + ' · ' + Math.ceil(this.left) + ' s';
    return this.goal?.title ?? 'Đã thoát';
  }
  canCollect(item) {
    return !item.used;
  }
  get action() {
    const p = this.player;
    if (this.mode !== 'play' || !alive(p)) return null;
    const close = (a, r) => distance(a, p) < r && this.nav.clear(a, p);
    if (this.ready && this.goal?.action && close(this.goal, 2.12))
      return { label: this.goal.action, goal: this.goal };
    let item, nearest = 1.85;
    for (const o of this.level.loot) {
      const d = distance(o, p);
      if (d < nearest && this.canCollect(o) && this.nav.clear(o, p)) {
        nearest = d;
        item = o;
      }
    }
    if (item) return { label: { ammo: 'Lấy đạn', med: 'Lấy túi cứu thương' }[item.type], item };
    return null;
  }
  use() {
    const act = this.action;
    if (!act) return;
    if (act.goal) {
      this.advance();
      return;
    }
    const o = act.item;
    if (o.type === 'med' && this.kits >= 4) {
      this.emit('tip', 'Đã đủ 4 túi cứu thương');
      return;
    }
    if (o.type === 'ammo') {
      this.reserve = Math.min(324, this.reserve + 60);
      this.emit('tip', 'Đã lấy đạn');
      if (!this.ammo) this.reload();
    }
    if (o.type === 'med') {
      this.kits++;
      this.emit('tip', '+1 túi cứu thương');
    }
    o.used = true;
    this.emit('sound', 'item');
  }
  open() {
    this.level.gate.open = true;
    this.nav.rebuild();
    this.emit('sound', 'gate');
  }
  grantSearchSupplies() {
    this.reserve = Math.min(324, this.reserve + 72);
  }
  tickReload(dt) {
    if (this.reloadTime > 0 && (this.reloadTime = Math.max(0, this.reloadTime - dt)) === 0) {
      const n = Math.min(36 - this.ammo, this.reserve);
      this.ammo += n;
      this.reserve -= n;
    }
  }
  advance() {
    const { effect, line } = this.goal;
    if (effect === 'exit') {
      this.enter(this.level.id + 1);
      return;
    }
    if (effect === 'finish') {
      this.mode = 'won';
      this.emit('line', 'outro');
      this.emit('won');
      return;
    }
    this.step++;
    this.emit('sound', 'item');
    if (line) this.emit('line', line);
    switch (effect) {
      case 'search':
        this.grantSearchSupplies();
        this.emit('tip', 'Đã lấy tiếp tế');
        this.horde(4, 'runner');
        break;
      case 'open':
        this.open();
        this.horde(4, 'spit');
        break;
      case 'outage':
        this.power = false;
        this.emit('sound', 'cut');
        this.horde(4, 'grab');
        break;
      case 'power':
        this.power = true;
        this.open();
        this.horde(7, 'scream');
        break;
      case 'defend':
        this.left = 23;
        this.horde(6, 'runner');
        break;
      case 'finale':
        this.horde(3, 'runner');
        break;
      case 'hold':
        this.left = 66;
        this.horde(6, 'grab');
        break;
      case 'alarm':
        this.horde(6, 'runner');
        break;
    }
  }
  heal() {
    const p = this.player;
    if (!alive(p)) return;
    if (!this.kits) {
      this.emit('tip', 'Tìm túi cứu thương');
      return;
    }
    if (p.hp >= 96) {
      this.emit('tip', 'Máu còn đầy');
      return;
    }
    p.hp = Math.min(100, p.hp + 65);
    this.kits--;
    this.emit('sound', 'item');
  }
  reload() {
    if (!this.reloadTime && this.ammo < 36 && this.reserve > 0 && alive(this.player)) {
      this.reloadTime = 1.42;
      this.emit('sound', 'reload');
    }
  }
  spawn(pos, type, awake = true) {
    if (!pos || !this.nav.free(pos.x, pos.z)) return;
    const [hp, speed, damage] = stats[type];
    const e = {
      x: pos.x,
      z: pos.z,
      type,
      hp,
      max: hp,
      speed,
      damage,
      id: ++this.serial,
      awake,
      phase: this.random() * 6,
      yaw: 0,
      cool: 0.7,
      reveal: 0,
      stagger: 0,
      hit: 0,
      swipe: 0,
      dead: 0,
      skill: type === 'scream' ? 1.8 : 3 + this.random() * 3,
      stun: 0,
    };
    this.enemies.push(e);
    return e;
  }
  spawnPoint(far = false) {
    const p = this.player,
      flow = this.nav.field(p);
    let best = null,
      score = -Infinity;
    for (let v of this.level.vents) {
      const d = distance(p, v);
      if (d < 8 || d > 55 || flow[this.nav.nearest(v)] < 0 || !this.nav.free(v.x, v.z)) continue;
      let value = this.random() * 10 - Math.abs(d - (far ? 19 : 10)) * 0.48;
      if (!this.nav.clear(p, v) || Math.abs(turnDiff(heading(p, v) - p.yaw)) > 1.45) value += 5;
      if (this.enemies.some((e) => alive(e) && distance(e, v) < 1.5)) value -= 8;
      if (value > score) {
        score = value;
        best = v;
      }
    }
    return best;
  }
  horde(size, special) {
    this.wave = Math.min(18, this.wave + size);
    if (special) this.special = special;
    this.sleep = 0.4;
    this.nextScare = 40 + this.random() * 22;
    this.emit('sound', 'howl');
  }
  direct(dt) {
    if (this.left > 0) {
      const was = this.left;
      this.left = Math.max(0, this.left - dt);
      if (this.level.id === 7) {
        if (was > 54 && this.left <= 54) this.horde(6, 'spit');
        if (was > 42 && this.left <= 42) {
          this.boss = this.spawn(
            this.level.vents
              .slice(0, 3)
              .sort((a, b) => distance(b, this.player) - distance(a, this.player))[0],
            'boss',
          );
          this.emit('line', 'boss');
          this.emit('sound', 'boss');
        }
        if (was > 20 && this.left <= 20) this.horde(5, 'runner');
        if (!this.left) this.emit('line', 'heli');
      } else {
        if (was > 12 && this.left <= 12) this.horde(4, 'brute');
        if (!this.left) this.emit('line', 'message');
      }
    }
    const p = this.player;
    for (const t of this.level.triggers) {
      if (!t.done && distance(t, p) < t.r && this.nav.clear(t, p)) {
        t.done = true;
        this.emit('line', t.line);
        if (t.ambush) this.horde(t.ambush);
      }
    }
    for (const o of this.level.loot)
      if (!o.used && !o.called && distance(p, o) < 4.4 && this.nav.clear(p, o)) {
        o.called = true;
        if (this.elapsed > 12 && this.random() < 0.25) this.emit('aside', 'stash');
      }
    const weak = p.hp < 34;
    if (!this.waiting && this.nextScare > 0) this.nextScare -= dt * (weak ? 0.46 : 1);
    if (this.nextScare <= 0 && this.enemies.filter((e) => e.hp && e.awake).length < 6) {
      this.emit('aside', 'hungry');
      this.horde(weak ? 3 : 4 + Math.floor(this.random() * 3), this.random() < 0.6 ? 'runner' : 'crawl');
    }
    this.sleep -= dt;
    if (
      this.wave &&
      this.sleep <= 0 &&
      this.enemies.filter((e) => e.hp && e.awake).length < (weak ? 5 : 10)
    ) {
      const pos = this.spawnPoint();
      if (pos) {
        this.spawn(
          pos,
          this.special || (this.random() < 0.48 ? 'runner' : this.random() < 0.18 ? 'crawl' : 'walker'),
        );
        this.special = null;
        this.wave--;
      }
      this.sleep = (weak ? 1.16 : 0.65) + this.random() * 0.32;
    }
  }
  damage(e, amount, impact) {
    if (!alive(e)) return;
    const loss = Math.min(e.hp, amount);
    e.hp -= loss;
    e.reveal = 1.6;
    if (impact) {
      const { x, y, z, zone } = impact;
      this.hits.push({ x, y, z, zone, loss, age: 0, seed: this.ammo });
      this.blood.push({ x: e.x, z: e.z, age: 0, scale: e.hp ? 0.38 : 0.94, angle: this.ammo * 2.4 });
      if (this.blood.length > 48) this.blood.shift();
      const heavy = e.type === 'boss' || e.type === 'brute';
      e.stagger = heavy ? 0.053 : zone === 'head' ? 0.19 : 0.105;
      if (zone === 'leg') e.limp = 1.4;
      this.emit('sound', zone === 'head' ? 'critical' : 'impact');
    }
    e.hit = 0.18;
    e.awake = true;
    if (!e.hp) {
      this.kills++;
      e.dead = 1.9;
      if (e === this.boss) {
        this.emit('tip', 'Gã Khổng Lồ đã gục');
        this.emit('sound', 'boss');
      }
      if ((this.kills % 9 === 0 || this.reserve < 18) && this.nav.free(e.x, e.z))
        this.level.loot.push({ x: e.x, z: e.z, type: 'ammo' });
    }
  }
  fire() {
    const p = this.player;
    if (p.cool > 0 || this.reloadTime || !alive(p) || p.pin > 0) return;
    if (!this.ammo) {
      if (this.reserve) this.reload();
      else this.push();
      return;
    }
    this.ammo--;
    p.cool = 0.13;
    p.flash = 0.098;
    this.alert = 3.5;
    this.emit('sound', 'shot');
    const impact = trace(this);
    if (impact) {
      this.damage(impact.e, damageByZone[impact.zone], impact);
      this.hit = 0.114;
      this.critical = impact.zone === 'head';
    }
    p.kick = Math.min(0.085, p.kick + (this.aiming ? 0.026 : 0.043));
    if (!this.ammo) this.reload();
  }
  push() {
    const p = this.player;
    if (!alive(p) || p.pushTime > 0) return;
    p.pushTime = 0.95;
    p.pin = 0;
    this.emit('sound', 'blow');
    for (const e of this.enemies)
      if (alive(e) && distance(e, p) < 2.55 && this.nav.clear(p, e)) {
        if (e !== this.boss) {
          const d = Math.max(0.1, distance(e, p));
          for (let j = 0; j < 5; j++) this.nav.slide(e, ((e.x - p.x) * 0.14) / d, ((e.z - p.z) * 0.14) / d);
          e.stun = 1.3;
        }
        this.damage(e, 16, { x: e.x, y: 1.04 * heightScale(e.type), z: e.z, zone: 'body' });
        this.critical = false;
        this.hit = 0.1;
      }
  }
  hurt(a, n) {
    if (!alive(a) || a.invincible > 0) return;
    a.hp = Math.max(0, a.hp - n);
    a.hurt = 0.38;
    a.invincible = 0.29;
    if (a === this.player) this.emit('sound', 'blow');
  }
  walkEnemy(e, target, dt, speed) {
    const x = e.x, z = e.z, stride = dt * speed;
    if (!(stride > 0)) return;
    this.nav.walk(e, target, stride);
    // Sliding along a wall shortens the stride. Separation pushes cannot speed it up.
    const travelled = Math.hypot(e.x - x, e.z - z);
    e.phase += dt * (4 + speed * 1.68) * Math.min(1, travelled / stride);
  }
  infected(e, dt) {
    e.reveal = Math.max(0, e.reveal - dt);
    if (!alive(e)) {
      e.dead -= dt;
      return;
    }
    e.hit = Math.max(0, e.hit - dt);
    e.cool -= dt;
    e.stun -= dt;
    e.swipe = Math.max(0, e.swipe - dt * 2.7);
    if (e.stun > 0) return;
    const boss = e.type === 'boss';
    const target = this.player,
      d = distance(e, target);
    if (!e.awake) {
      if ((d < 13 && this.nav.clear(e, target)) || (this.alert > 0 && d < 27)) e.awake = true;
      else {
        e.phase += dt * 0.47;
        return;
      }
    }
    e.yaw += turnDiff(heading(e, target) - e.yaw) * (1 - Math.exp(-dt * 9));
    e.limp = Math.max(0, (e.limp || 0) - dt);
    if (e.stagger > 0) {
      this.nav.slide(e, -Math.sin(e.yaw) * dt * 1.15, Math.cos(e.yaw) * dt * 1.15);
      e.stagger -= dt;
    }
    e.skill -= dt;
    if (boss) {
      for (const o of this.level.solids)
        if (o.kind === 'fragile' && !o.open && Math.abs(o.x - e.x) < 3.55 && Math.abs(o.z - e.z) < 2) {
          o.open = true;
          this.nav.rebuild();
          this.emit('sound', 'gate');
        }
      if (e.skill <= 0) {
        e.skill = 6;
        e.rush = 1.5;
        this.emit('sound', 'boss');
        this.emit('tip', 'Tránh cú lao tới!');
      }
      e.rush = Math.max(0, (e.rush || 0) - dt);
    }
    if (e.type === 'scream' && e.skill <= 0 && d < 12) {
      e.skill = 18;
      this.emit('aside', 'shriek');
      this.horde(4);
    }
    if (e.type === 'spit' && d < 11 && e.skill <= 0 && this.nav.clear(e, target)) {
      this.pools.push({ x: target.x, z: target.z, life: 6 });
      e.skill = 6;
      this.emit('sound', 'acid');
    }
    if (d < (boss ? 2.34 : 1.28) && this.nav.clear(e, target)) {
      if (e.cool <= 0) {
        e.cool = boss ? 1.55 : 1.04;
        e.swipe = 1;
        this.hurt(target, e.damage);
        if (e.type === 'grab' && alive(target) && e.skill <= 0) {
          target.pin = 3.7;
          e.skill = 8;
          this.emit('aside', 'grab');
        }
      }
    } else {
      const speed = e.rush > 0 ? 6.7 : e.speed * (e.limp > 0 ? 0.58 : 1) * (e.stagger > 0 ? 0.45 : 1);
      this.walkEnemy(e, target, dt, speed);
    }
  }
  update(dt, control) {
    if (this.mode !== 'play') return;
    const p = this.player;
    this.time += dt;
    this.elapsed += dt;
    this.hit = Math.max(0, this.hit - dt);
    this.alert -= dt;
    p.pushTime = Math.max(0, (p.pushTime || 0) - dt);
    for (const field of ['cool', 'flash', 'hurt', 'pin', 'invincible']) p[field] = Math.max(0, p[field] - dt);
    p.kick *= Math.exp(-18 * dt);
    for (const f of this.hits) f.age += dt;
    while (this.hits.length && this.hits[0].age > 0.78) this.hits.shift();
    for (const f of this.blood) f.age += dt;
    if (!alive(p)) {
      this.mode = 'lost';
      this.emit('lost');
      return;
    }
    this.tickReload(dt);
    if (alive(p) && !p.pin) {
      const { side, forward } = control;
      const speed = control.run && forward > 0.1 ? 5.75 : this.aiming ? 2.38 : 3.4;
      const rate = speed / Math.max(1, Math.hypot(side, forward));
      const dx = rate * (Math.cos(p.yaw) * side + Math.sin(p.yaw) * forward);
      const dz = rate * (Math.sin(p.yaw) * side - Math.cos(p.yaw) * forward);
      const ease = 1 - Math.exp(-dt * (side || forward ? 14 : 21));
      p.vx += (dx - p.vx) * ease;
      p.vz += (dz - p.vz) * ease;
      const x = p.x,
        z = p.z;
      this.nav.slide(p, p.vx * dt, p.vz * dt);
      const travel = Math.hypot(x - p.x, z - p.z);
      p.phase += travel * (1.82 + Math.min(1.18, 3.8 / speed));
      p.pace += (Math.min(1, travel / (dt * 3.8)) - p.pace) * ease;
      if (control.fire) this.fire();
      if (
        this.goal &&
        !this.goal.action &&
        distance(p, this.goal) < (this.level.route || this.level.id === 2 ? 4.2 : 2) &&
        this.nav.clear(p, this.goal)
      )
        this.advance();
    }
    this.direct(dt);

    for (const e of this.enemies) this.infected(e, dt);
    this.enemies = this.enemies.filter((e) =>
      e.hp ? e === this.boss || !e.awake || distance(e, p) < 94 : e.dead > 0,
    );
    for (const pool of this.pools) {
      pool.life -= dt;
      if (pool.life < 5.1 && distance(p, pool) < 1.9) this.hurt(p, 3);
    }
    this.pools = this.pools.filter((pool) => pool.life > 0);
    const crowd = this.enemies;
    for (const a of crowd)
      if (alive(a))
        for (const b of [p, ...crowd]) {
          if (a === b || !alive(b)) continue;
          const gap = b === p ? 0.87 : 0.72;
          const d = distance(a, b);
          if (d < gap && d > 0.001) {
            const f = ((gap - d) / d) * dt * 5;
            this.nav.slide(a, (a.x - b.x) * f, (a.z - b.z) * f);
          }
        }
  }
}
