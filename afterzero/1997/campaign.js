import { chapters, district } from './districts.js';
import { Paths, distance } from './paths.js';
export const colors = ['#f99650', '#91dfcb', '#88b9fe'];
export const names = ['Minh', 'Linh', 'Khoa'];
export const limit = (x, a, b) => Math.max(a, Math.min(b, x));
export const heading = (a, b) => Math.atan2(b.x - a.x, a.z - b.z);
export const turnDiff = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const stats = {
  walker: [84, 1.2, 9],
  runner: [65, 3.45, 8],
  crawl: [60, 2.15, 7],
  scream: [110, 1.35, 8],
  grab: [115, 2.5, 6],
  spit: [116, 1.6, 8],
  brute: [460, 1.86, 19],
  boss: [3200, 2.5, 25],
};
const alive = (a) => a.hp > 0;
function survivor(id, hp = 100) {
  return { id, hp, down: 0, revive: 0, cool: 0, hurt: 0, flash: 0, yaw: 0, phase: 0, pin: 0, invincible: 0 };
}
export function fresh() {
  return { level: 0, health: [100, 100, 100, 100], ammo: 36, reserve: 120, kits: 1, kills: 0, time: 0 };
}
export class Campaign {
  constructor(saved, emit = () => {}, rng = Math.random) {
    this.emit = emit;
    this.random = rng;
    this.time = saved.time;
    this.kills = saved.kills;
    this.kits = saved.kits;
    this.ammo = saved.ammo;
    this.reserve = saved.reserve;
    this.team = saved.health.map((hp, i) => survivor(i, hp));
    this.player = this.team[0];
    this.allies = this.team.slice(1);
    this.enter(saved.level);
  }
  checkpoint() {
    return {
      level: this.level.id,
      health: this.team.map((a) => a.hp),
      ammo: this.ammo,
      reserve: this.reserve,
      kits: this.kits,
      kills: this.kills,
      time: this.time,
    };
  }
  enter(id) {
    this.level = district(id, this.random);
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
    this.medic = 7;
    this.jammed = false;
    this.special = null;
    this.boss = null;
    this.mode = 'play';
    this.serial = 0;
    this.sprint = 1;
    this.power = id !== 4;
    this.safe = false;
    this.hit = 0;
    this.sleep = 0;
    this.resting = 0;
    for (let a of this.team) {
      const x = this.level.start.x + [0, -1, 1, 0][a.id],
        z = this.level.start.z + [0, 1.35, 1.35, 2.5][a.id];
      Object.assign(a, survivor(a.id, a.hp), { x, z });
    }
    this.reserve = Math.max(this.reserve, 54);
    for (const e of this.level.threats) this.spawn(e, e.type, false);
    this.emit('enter', this.checkpoint());
    this.emit('line', chapters[id][2]);
  }
  get goal() {
    return this.jammed
      ? { x: 13.54, z: 1.25, title: 'Gỡ chốt kẹt bên cửa cuốn', action: 'Kéo chốt', effect: 'release' }
      : this.level.goals[this.step];
  }
  get ready() {
    return this.jammed || (!this.left && (!this.boss || !alive(this.boss)));
  }
  get waiting() {
    return this.left > 0 || (!!this.boss && alive(this.boss));
  }
  get area() {
    if (this.safe) return 'Phòng an toàn';
    const { x, z } = this.player;
    switch (this.level.id) {
      case 1:
        return x < 12.5 || x > 17.5 ? 'Căn hộ tầng 6' : 'Hành lang tầng 6';
      case 2:
        if (x > 27 && z < 11) return 'Phòng trực';
        break;
      case 4:
        if (z > 31) return 'Sảnh thang máy';
        if (x > 24) return 'Phòng máy';
        if (x > 12) return 'Đường ống';
        break;
    }
    return this.nav.floor(x, z)?.name;
  }
  get target() {
    if (this.player.hp <= 0) return 'Chờ đồng đội cứu';
    if (this.player.pin > 0) return 'Bị giữ • Chạm đẩy để thoát';
    if (this.jammed) return this.goal.title;
    if (this.boss?.hp > 0) return 'Hạ Gã Khổng Lồ';
    if (this.left > 0)
      return (this.level.id === 2 ? 'Chờ cửa nâng' : 'Giữ sân thượng') + ' · ' + Math.ceil(this.left) + ' s';
    return this.goal?.title ?? 'Đã thoát';
  }
  get action() {
    const p = this.player;
    if (this.mode !== 'play' || !alive(p)) return null;
    const close = (a, r) => distance(a, p) < r && this.nav.clear(a, p);
    let a = this.allies.find((a) => a.down && close(a, 2.3));
    if (a) return { label: 'Cứu ' + names[a.id - 1], ally: a };
    if (this.ready && this.goal?.action && close(this.goal, 2.12))
      return { label: this.goal.action, goal: this.goal };
    const item = this.level.loot
      .filter((o) => !o.used && close(o, 1.85))
      .sort((a, b) => distance(a, p) - distance(b, p))[0];
    if (item)
      return { label: { ammo: 'Lấy đạn', med: 'Lấy túi cứu thương', letter: 'Đọc thư' }[item.type], item };
    return null;
  }
  use() {
    const act = this.action;
    if (!act) return;
    if (act.ally) {
      this.revive(act.ally);
      return;
    }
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
      this.reserve += 54;
      this.emit('tip', '+54 viên');
      if (!this.ammo) this.reload();
    }
    if (o.type === 'med') {
      this.kits++;
      this.emit('tip', '+1 túi cứu thương');
    }
    if (o.type === 'letter') this.emit('line', 'letter');
    o.used = true;
    this.emit('sound', 'item');
  }
  open() {
    this.level.gate.open = true;
    this.nav.rebuild();
    this.emit('sound', 'gate');
  }
  advance() {
    const { effect, line } = this.goal;
    if (effect === 'release') {
      this.jammed = false;
      this.left = 19.9;
      this.emit('sound', 'gate');
      this.horde(5, 'runner');
      return;
    }
    if (effect === 'exit') {
      // A fallen teammate needs assistance before leaving; lost companions rejoin at the safe room.
      if (this.allies.some((a) => a.down)) {
        this.emit('tip', 'Cứu đồng đội trước khi đi');
        return;
      }
      this.enter(this.level.id + 1);
      return;
    }
    if (effect === 'finish') {
      if (this.allies.some((a) => a.down || (a.hp > 0 && distance(a, this.player) > 6))) {
        this.emit('tip', 'Chờ cả đội lên bãi đáp');
        return;
      }
      this.mode = 'won';
      this.emit('line', 'outro');
      this.emit('won');
      return;
    }
    if (this.level.id === 0 && this.step === 0) this.spawn({ x: 19.4, z: 33.8 }, 'runner');
    this.step++;
    this.emit('sound', 'item');
    if (line) this.emit('line', line);
    switch (effect) {
      case 'dark':
        this.power = false;
        this.emit('sound', 'cut');
        this.horde(11, 'grab');
        break;
      case 'open':
        this.open();
        if (this.level.id === 0) this.horde(7, 'runner');
        if (this.level.id === 3) this.horde(4, 'spit');
        break;
      case 'outage':
        this.emit('sound', 'cut');
        this.horde(6, 'grab');
        break;
      case 'power':
        this.power = true;
        this.open();
        this.horde(13, 'scream');
        break;
      case 'safe':
        this.safe = true;
        this.enemies = [];
        this.pools = [];
        this.power = true;
        this.level.gate.open = false;
        this.nav.rebuild();
        this.team.forEach((a, i) =>
          Object.assign(a, survivor(i), { x: 15 + [0, -1.8, 1.8, 0][i], z: 6 + (i ? 1.5 : 0) }),
        );
        this.reserve = Math.max(160, this.reserve);
        this.kits = Math.max(2, this.kits);
        this.wave = 0;
        this.special = null;
        this.emit('save', { ...this.checkpoint(), level: 2 });
        this.emit('tip', 'Đã lưu • Cả đội hồi phục');
        this.resting = 3.5;
        break;
      case 'defend':
        this.left = 36;
        this.emit('sound', 'gate');
        this.horde(8, 'runner');
        break;
      case 'finale':
        this.left = 74;
        this.horde(9, 'grab');
        break;
    }
  }
  heal() {
    if (!alive(this.player)) return;
    if (this.kits <= 0) {
      this.emit('tip', 'Tìm túi cứu thương');
      return;
    }
    let a = this.player;
    if (a.hp >= 96) a = this.allies.filter(alive).sort((a, b) => a.hp - b.hp)[0];
    if (!a || a.hp >= 96) {
      this.emit('tip', 'Cả đội còn khỏe');
      return;
    }
    a.hp = Math.min(100, a.hp + 65);
    this.kits--;
    this.emit('sound', 'item');
    this.emit('line', 'medic');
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
      delay: 0,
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
      if (flow[this.nav.nearest(v)] < 0 || d < 5 || !this.nav.free(v.x, v.z)) continue;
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
    if (this.safe) {
      if (this.resting > 0 && (this.resting -= dt) <= 0) this.emit('line', 'rest');
      return;
    }
    if (this.left > 0 && !this.jammed) {
      const old = this.left;
      this.left = Math.max(0, this.left - dt);
      if (this.level.id === 2) {
        if (old > 20 && this.left <= 20) {
          this.jammed = true;
          this.left = 20;
          this.emit('sound', 'cut');
        }
        if (old > 27 && this.left <= 27) {
          this.horde(6, 'brute');
          this.emit('line', 'heavy');
        }
        if (old > 9 && this.left <= 9) this.horde(6, 'runner');
        if (!this.left) {
          this.emit('tip', 'Cửa đã mở');
          this.emit('sound', 'gate');
        }
      } else {
        if (old > 57 && this.left <= 57) this.horde(9, 'spit');
        if (old > 43 && this.left <= 43) {
          this.boss = this.spawn(this.spawnPoint(true) || this.level.vents[0], 'boss');
          this.emit('line', 'boss');
          this.emit('sound', 'boss');
        }
        if (old > 23 && this.left <= 23) this.horde(7, 'runner');
        if (!this.left) this.emit('line', 'heli');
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
    const weak = this.team.filter(alive).length <= 2 || p.hp < 34;
    if (!this.waiting && this.nextScare > 0) this.nextScare -= dt * (weak ? 0.46 : 1);
    if (this.nextScare <= 0 && this.enemies.filter(alive).length < 6) {
      this.emit('aside', 'hungry');
      this.horde(weak ? 3 : 6 + Math.floor(this.random() * 4), this.random() < 0.6 ? 'runner' : 'crawl');
    }
    this.sleep -= dt;
    if (this.wave && this.sleep <= 0 && this.enemies.filter(alive).length < (weak ? 8 : 13)) {
      const pos = this.spawnPoint();
      if (pos) {
        this.spawn(
          pos,
          this.special || (this.random() < 0.48 ? 'runner' : this.random() < 0.18 ? 'crawl' : 'walker'),
        );
        this.special = null;
        this.wave--;
      }
      this.sleep = (weak ? 0.88 : 0.42) + this.random() * 0.32;
    }
  }
  closest(a, targets, range, minHeight = 1.28) {
    let best = null;
    for (const b of targets) {
      const d = distance(a, b);
      if (alive(b) && d < range && this.nav.clear(a, b, 0, minHeight)) {
        range = d;
        best = b;
      }
    }
    return best;
  }
  damage(e, amount) {
    if (!alive(e)) return;
    e.hp = Math.max(0, e.hp - amount);
    e.hit = 0.18;
    e.awake = true;
    if (!e.hp) {
      this.kills++;
      e.dead = 1.9;
      if (e === this.boss) {
        this.emit('tip', 'Gã Khổng Lồ đã gục');
        this.emit('sound', 'boss');
      }
      if ((this.kills % 6 === 0 || this.reserve < 18) && this.nav.free(e.x, e.z))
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
    let best = null,
      score = 10;
    for (const e of this.enemies) {
      if (!alive(e)) continue;
      const d = distance(p, e),
        big = e.type === 'boss' || e.type === 'brute',
        crawl = e.type === 'crawl';
      const yaw = Math.abs(turnDiff(heading(p, e) - p.yaw)),
        pitch = Math.abs(this.pitch - Math.atan2((big ? 2 : crawl ? 0.59 : 1.33) - 1.58, d));
      const angle = yaw + 0.29 * pitch + 0.003 * d;
      if (
        d < 33 &&
        angle < score &&
        yaw < 0.069 + Math.atan2(big ? 0.86 : 0.44, d) &&
        pitch < 0.199 + Math.atan2(1.23, d) &&
        this.nav.clear(p, e, 0, crawl ? 0.7 : 1.25)
      ) {
        best = e;
        score = angle;
      }
    }
    if (best) {
      this.damage(best, 43);
      this.hit = 0.136;
      const delta = turnDiff(heading(p, best) - p.yaw);
      p.yaw += limit(delta * 0.42, -0.038, 0.038);
    }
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
        this.damage(e, 34);
        this.hit = 0.1;
      }
  }
  hurt(a, n) {
    if (!alive(a) || a.invincible > 0) return;
    a.hp = Math.max(0, a.hp - n);
    a.hurt = 0.38;
    a.invincible = 0.29;
    if (a === this.player) this.emit('sound', 'blow');
    if (!a.hp) {
      a.down = 23;
      a.pin = 0;
      this.emit('line', 'help');
    }
  }
  revive(a) {
    a.hp = 45;
    a.pin = a.down = a.revive = 0;
    a.invincible = 3;
    this.emit('aside', 'recover');
  }
  companions(dt) {
    const p = this.player;
    this.medic -= dt;
    const fallen = this.team.find((a) => a.down > 0);
    const helper = fallen
      ? this.allies.filter(alive).sort((a, b) => distance(a, fallen) - distance(b, fallen))[0]
      : null;
    for (const a of this.allies) {
      if (!alive(a) || a.pin > 0) continue;
      const buddy = a === helper ? fallen : p,
        dist = distance(a, buddy);
      const enemy = this.closest(a, this.enemies, 16);
      const rescuing = a === helper && dist < 1.65 && this.nav.clear(a, buddy);
      if (rescuing) {
        buddy.revive += dt;
        if (buddy.revive > 2.85) this.revive(buddy);
      } else if (dist > (a === helper ? 1.2 : 2.15 + 0.42 * a.id) || !this.nav.clear(a, buddy, 0.25, 0)) {
        this.nav.walk(a, buddy, dt * (dist > 6 ? 5.95 : 3.55));
        a.phase += dt * 8;
      }
      const focus = enemy || buddy;
      a.yaw += turnDiff(heading(a, focus) - a.yaw) * Math.min(1, dt * 9);
      if (enemy && !rescuing && a.cool <= 0 && (enemy.awake || distance(a, enemy) < 6 || this.alert > 0)) {
        a.cool = 0.64 + this.random() * 0.47;
        a.flash = 0.11;
        this.damage(enemy, 11 + this.random() * 6);
        this.emit('sound', 'ally');
      }
      if (a.id === 2 && this.medic <= 0) {
        const patient = this.team.find(
          (t) => alive(t) && t.hp < 42 && distance(t, a) < 5 && this.nav.clear(a, t),
        );
        if (patient) {
          patient.hp += 33;
          this.medic = 44;
          this.emit('aside', 'medic');
        }
      }
    }
  }
  infected(e, dt) {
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
    let target = this.closest(e, this.team, 55);
    if (!e.awake) {
      if ((target && distance(e, target) < 8) || (this.alert > 0 && distance(e, this.player) < 20))
        e.awake = true;
      else {
        e.phase += dt * 0.54;
        return;
      }
    }
    if (!target) target = alive(this.player) ? this.player : this.allies.find(alive);
    if (!target) return;
    const d = distance(e, target);
    e.yaw = heading(e, target);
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
          if (target.id === 2) this.emit('aside', 'grab');
        }
      }
    } else {
      const speed = e.rush > 0 ? 6.7 : e.speed;
      this.nav.walk(e, target, dt * speed);
      e.phase += dt * (4 + speed * 1.68);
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
    for (const a of this.team) {
      for (const field of ['cool', 'flash', 'hurt', 'pin', 'invincible'])
        a[field] = Math.max(0, a[field] - dt);
      if (a.down > 0) a.down = Math.max(0, a.down - dt);
    }
    if (!this.team.some(alive) || (!alive(p) && !p.down)) {
      this.mode = 'lost';
      this.emit('lost');
      return;
    }
    if (this.reloadTime > 0 && (this.reloadTime = Math.max(0, this.reloadTime - dt)) === 0) {
      const n = Math.min(36 - this.ammo, this.reserve);
      this.ammo += n;
      this.reserve -= n;
    }
    if (alive(p) && !p.pin) {
      const { side, forward } = control;
      const fast = control.run && this.sprint > 0 && forward > 0.1;
      this.sprint = limit(this.sprint + dt * (fast ? -0.16 : 0.107), 0, 1);
      const rate = (dt * (fast ? 4.6 : 2.62)) / Math.max(1, Math.hypot(side, forward));
      const dx = rate * (Math.cos(p.yaw) * side + Math.sin(p.yaw) * forward);
      const dz = rate * (Math.sin(p.yaw) * side - Math.cos(p.yaw) * forward);
      this.nav.slide(p, dx, dz);
      p.phase += Math.hypot(dx, dz) * 2.68;
      if (control.fire) this.fire();
      if (this.goal && !this.goal.action && distance(p, this.goal) < 2 && this.nav.clear(p, this.goal))
        this.advance();
    }
    this.direct(dt);
    this.companions(dt);
    for (const e of this.enemies) this.infected(e, dt);
    this.enemies = this.enemies.filter((e) => e.hp || e.dead > 0);
    for (const pool of this.pools) {
      pool.life -= dt;
      if (pool.life < 5.1) for (const a of this.team) if (distance(a, pool) < 1.9) this.hurt(a, 3);
    }
    this.pools = this.pools.filter((pool) => pool.life > 0);
    const crowd = [...this.allies, ...this.enemies];
    for (const a of crowd)
      if (alive(a))
        for (const b of [p, ...crowd]) {
          if (a === b || !alive(b)) continue;
          const gap = b === p && a.id <= 3 && this.allies.includes(a) ? 1.28 : 0.72;
          const d = distance(a, b);
          if (d < gap && d > 0.001) {
            const f = ((gap - d) / d) * dt * 5;
            this.nav.slide(a, (a.x - b.x) * f, (a.z - b.z) * f);
          }
        }
  }
}
