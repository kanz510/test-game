// Local game coordinates. Room connections are fictional.
export function interior() {
  const solids = [],
    floors = [];
  const room = (name, x, z, w, d, outdoor = false, tile = 0) =>
    floors.push({ name, x, z, w, d, outdoor, tile });
  const add = (kind, x, z, w, d, h = 5) => {
    const obj = { kind, x, z, w, d, h };
    solids.push(obj);
    return obj;
  };
  const wall = (x, z, w, d) => add('wall', x, z, w, d);
  room('Sảnh Morin', -10, 18, 20, 14);
  room('Hành lang', -3, 2, 6, 16);
  room('Jules Ferry', 3, 2, 12, 12, false, 5);
  room('Mái hiên', -15, -2, 30, 4, true);
  room('Le Rendez-vous', -15, -25, 30, 23, true);
  room('Lối ra', -2, -31, 4, 6, true);
  wall(0, 32, 20, 0.35);
  for (const side of [-1, 1]) {
    wall(side * 10, 25, 0.35, 14);
    wall(side * 6, 18, 8, 0.35);
    wall(side * 3, 16, 0.32, 4);
    wall(side * 3, 6.5, 0.32, 9);
    wall(side * 15, -11.5, 0.4, 27);
    wall(side * 8.5, -25, 13, 0.4);
    wall(side * 2, -28, 0.3, 6);
    for (const z of [21, 28]) add('column', side * 2.7, z, 0.72, 0.72);
    for (const x of [2.5, 7.5, 12.5]) add('column', side * x, -1.5, 0.72, 0.72);
    for (const z of [-6, -16]) add('tree', side * 12, z, 3.2, 3.2, 2.2);
    for (const z of [-6.4, -15.6]) add('cafe', side * 7.8, z, 3.1, 3.1, 1);
    for (const z of [7, 11]) add('dinner', 9 + side * 3, z, 3, 2.8, 1);
    add('pot', side * 2.35, 15, 1, 1, 1.5);
  }
  wall(-3, 12.5, 0.32, 3);
  wall(9, 14, 12, 0.35);
  wall(15, 8, 0.35, 12);
  wall(-8.25, 2, 13.5, 0.35);
  wall(4.5, 2, 6, 0.35);
  wall(12.75, 2, 4.5, 0.35);
  add('desk', -5.8, 22.4, 6.6, 1.15, 1.16);
  add('bar', 8, 24.5, 1.2, 7, 1.2);
  add('vase', 0, 25, 1.5, 1.5, 2);
  add('screen', 4.7, 9.25, 3.2, 0.32, 2.25);
  add('screen', -1.7, 9, 2.6, 0.35, 2.35);
  add('screen', 1.85, 5, 2.3, 0.35, 2.35);
  add('sofa', -6.9, 31.15, 2.04, 0.83, 0.9);
  add('coffee', -6.9, 29.95, 1.2, 0.64, 0.45);
  add('luggage', 4.8, 30.8, 1.1, 0.62, 1.9);
  add('case', 5.8, 30.8, 0.48, 0.32, 0.96);
  add('cabinet', -9.45, 26.1, 0.48, 1.38, 2.1);
  add('box', -8.75, 20.2, 0.64, 0.7, 0.42);
  add('fountain', 0, -11, 7, 7, 1.4);
  const gate = add('gate', 0, -25, 4, 0.36, 3.5);
  return {
    id: 1,
    hotel: true,
    intro: false,
    rain: 0,
    start: { x: 0.35, z: 30.6, yaw: -0.28 },
    floors,
    solids,
    gate,
    pending: [],
    threats: [],
    vents: [],
    triggers: [],
    loot: [
      { type: 'med', x: -7, z: 23.65 },
      { type: 'ammo', x: 6.5, z: 25 },
      { type: 'ammo', x: 9, z: 6 },
    ],
    canisters: [
      { id: 'ext-morin-lobby', kind: 'extinguisher', x: -1.6, y: 0, z: 21.4, radius: 4.8, damage: 175, exploded: false },
      { id: 'can-morin-bar', kind: 'canister', x: 6.5, y: 0, z: 21.5, radius: 5.5, damage: 220, exploded: false },
      { id: 'can-morin-dining', kind: 'canister', x: 9.0, y: 0, z: 9.0, radius: 5.5, damage: 220, exploded: false },
      { id: 'ext-morin-courtyard', kind: 'extinguisher', x: -4.8, y: 0, z: -12.5, radius: 4.8, damage: 175, exploded: false },
      { id: 'can-morin-gate-in', kind: 'canister', x: 4.4, y: 0, z: -20.5, radius: 5.5, damage: 220, exploded: false },
    ],
    goals: [
      { x: -4, z: 23.7, title: 'Lục quầy lễ tân', action: 'Lục ngăn kéo', effect: 'drawer' },
      { x: 0, z: 13, title: 'Theo hành lang ra sân' },
      { x: 0, z: 1, title: 'Ra sân • Phòng ăn có đạn' },
      { x: 0, z: -23.9, title: 'Qua sân • Gạt chốt cửa', action: 'Gạt chốt', effect: 'unlock' },
      { x: 0, z: -30, title: 'Chạy qua cửa', effect: 'finish' },
    ],
  };
}

export function hotelEvents(game) {
  const { player: p, level: hotel } = game;
  function warn(x, z, types, delay) {
    const source = { x, z };
    game.emit('warning', source);
    if (p.hp < 34) types = types.slice(0, 1).map(t => t === 'brute' ? 'walker' : t);
    types.forEach((type, i) => hotel.pending.push({ x, z, type, at: game.elapsed + delay + i * 0.48 }));
  }
  if (!hotel.hall && (p.z < 17 || game.elapsed >= 25)) {
    hotel.hall = true;
    const side = game.random() < 0.5;
    warn(side ? -2 : 2, side ? 7.6 : 3.8, ['grab'], 1.1);
    hotel.chase = game.elapsed + 2.1;
  }
  if (hotel.chase && game.elapsed >= hotel.chase) {
    hotel.chase = 0;
    warn(-7.9, 20, ['walker', 'runner'], 1.1);
  }
  if (game.step === 1 && p.z < 13) game.advance();
  if (game.step === 2) {
    if (p.x > 3 && p.z > 2) {
      game.goal.x = 9;
      if (!hotel.dining) {
        hotel.dining = true;
        // A dormant crawler beside the table can be spotted and hit early.
        const hidden = game.spawn({x:7.95,z:7.25},'crawl',false);
        if(hidden) hidden.lurking=true;
        else warn(4.1, 8.4, ['crawl'], 0.95);
      }
    } else if (p.z > 2) game.goal.x = 0;
    if (p.z < 1.8) game.advance();
  }
  if (!hotel.garden && p.z < 2 && game.step >= 3) {
    hotel.garden = true;
    const side = p.x > 4 ? -1 : game.random() < 0.5 ? -1 : 1;
    warn(p.x > 4 ? 9 : -1.7, 6.8, ['runner', 'walker', 'runner'], 0.85);
    hotel.flank = p.x>4 ? side : (hotel.gardenSide ?? side);
    hotel.second = game.elapsed + 1.35 + game.random() * 0.65;
  }
  if (hotel.second && game.elapsed >= hotel.second) {
    hotel.second = 0;
    const group=game.random()<.5 ? ['brute','walker','runner','walker'] : ['spit','runner','grab'];
    warn(hotel.flank * 11.8,-19.2,group,1);
  }
  for (let i = hotel.pending.length - 1; i >= 0; i--) {
    const event = hotel.pending[i];
    if (game.elapsed < event.at) continue;
    if (Math.hypot(event.x - p.x, event.z - p.z) > 2.6 && game.enemies.filter((e) => e.hp).length < 10) {
      game.spawn(event, event.type);
    }
    hotel.pending.splice(i, 1);
  }
  game.wave = hotel.pending.length;
}
