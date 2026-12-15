import { streets } from './streets.js?hu97=1';
import { atStreet } from './paths.js?hu97=1';

// Title, time, opening radio message, darkness, rain density.
export const chapters = [
  ['Cầu Trường Tiền', '17:18', 'radio', 0.57, 0.36],
  ['Hùng Vương', '17:36', 'hung', 0.66, 0.76],
  ['Ngã Sáu', '17:54', 'circle', 0.73, 1],
  ['Đường Hà Nội', '18:12', 'hanoi', 0.82, 0.58],
  ['Bệnh viện Trung ương Huế', '18:34', 'rain', 0.92, 0.32],
  ['Tầng hầm bệnh viện', '18:48', 'cold', 0.97, 0],
  ['Lê Lợi', '19:03', 'river', 0.93, 0.11],
  ['Quốc Học Huế', '19:20', 'school', 0.99, 0.36],
];
export function district(id, random = Math.random, modern = false) {
  const night = chapters[id][3],
    rain = chapters[id][4];
  const trees = [];
  let route = null;
  const floors = [],
    solids = [],
    props = [],
    lights = [],
    signs = [],
    loot = [],
    goals = [],
    threats = [],
    vents = [],
    triggers = [];
  let start,
    gate,
    wallTile = id === 7 ? 0 : 8;
  const point = (x, z) => ({ x, z });
  const room = (x, z, w, d, tile, outdoor = false, name = '') =>
    floors.push({ x, z, w, d, tile, outdoor, name });
  const prop = (type, x, z, angle = 0, extra = 0) => props.push({ type, x, z, angle, extra });
  function barrier(x, z, w, d, h = 3.55, tile = wallTile, kind = 'wall') {
    const b = { x, z, w, d, h, tile, kind, open: false };
    solids.push(b);
    return b;
  }
  function across(z, a, b, doors = [], tile = wallTile) {
    let edge = a;
    for (const [mid, width] of doors) {
      if (mid - width / 2 > edge)
        barrier((mid - width / 2 + edge) / 2, z, mid - width / 2 - edge, 0.24, 3.55, tile);
      prop('lintel', mid, z, 0, width);
      edge = mid + width / 2;
    }
    if (b > edge) barrier((edge + b) / 2, z, b - edge, 0.24, 3.55, tile);
  }
  function along(x, a, b, doors = [], tile = wallTile) {
    let edge = a;
    for (const [mid, width] of doors) {
      if (mid - width / 2 > edge)
        barrier(x, (mid - width / 2 + edge) / 2, 0.24, mid - width / 2 - edge, 3.55, tile);
      prop('lintel', x, mid, Math.PI / 2, width);
      edge = mid + width / 2;
    }
    if (b > edge) barrier(x, (edge + b) / 2, 0.24, b - edge, 3.55, tile);
  }
  function object(type, x, z, w, d, h = 1, angle = 0, extra = 0) {
    prop(type, x, z, angle, extra);
    barrier(x, z, w, d, h, -1, 'prop');
  }
  const lamp = (x, z, color = 0xccf8ed, y = 3.26, range = 5) => lights.push({ x, z, color, y, range });
  function sign(text, x, y, z, w, angle = 0, color = '#16483f') {
    signs.push({ text, x, y, z, w, angle, color });
  }
  function door(x, z, label, angle = 0) {
    prop('door', x, z, angle);
    sign(label, x + Math.sin(angle) * 0.06, 2.69, z + Math.cos(angle) * 0.06, 2.63, angle);
  }
  function item(x, z, type = 'ammo') {
    loot.push({ x, z, type });
  }
  function supplies(spots) {
    const first = Math.floor(random() * spots.length);
    spots.forEach(([x, z], i) => {
      const order = (i + first) % spots.length;
      if (order < 2 || random() > 0.17)
        item(x, z, order === 0 ? 'med' : order === 1 ? 'ammo' : random() < 0.33 ? 'med' : 'ammo');
    });
  }
  const goal = (x, z, title, action = '', effect = '', line = '') =>
    goals.push({ x, z, title, action, effect, line });
  const enemy = (x, z, type = 'walker') => threats.push({ x, z, type });
  const vent = (...pairs) => vents.push(...pairs.map(([x, z]) => point(x, z)));
  const cue = (x, z, r, line, ambush = 0) => triggers.push({ x, z, r, line, ambush });
  const bed = (x, z, hospital = true) =>
    object(hospital ? 'gurney' : 'bed', x, z, hospital ? 1.02 : 1.8, 2.16, 0.92);
  const desk = (x, z, type = 'desk') => object(type, x, z, 2.6, 0.92, 1.04);
  const bike = (x, z) => object('bike', x, z, 0.74, 1.95, 1.2);
  const car = (x, z, type = 'sedan', a = 0) =>
    object(type, x, z, 2.02, type === 'sedan' ? 4.35 : 5.35, type === 'sedan' ? 1.56 : 2.1, a);
  const half = Math.PI / 2;
  const seal = (x, z, w, d, tile = 3) => (gate = barrier(x, z, w, d, 2.5, tile, 'gate'));

  const street = (key, lo, hi, width, name) => {
    const data = streets[key];
    const nodes = data.nodes;
    route = { ...data, key, lo, hi, width };
    floors.push({ x: -width / 2, z: lo, w: width, d: hi - lo, road: nodes, outdoor: true, tile: 4, name });
    return (z) => atStreet(nodes, z);
  };
  const tree = (x, z, h = 10, style = 0, solid = false) => {
    trees.push({ x, z, h, style });
    if (solid) barrier(x, z, 0.48, 0.48, 3, -1, 'prop');
  };
  // Lampposts and approaches are anchored to each road's surveyed centre.
  function avenue(axis, lo, hi, radius) {
    for (let i = 0, z = hi - 8; z > lo; z -= 18, i++) {
      const side = i % 2 ? -1 : 1,
        x = axis(z);
      if (!route.junctions.some((j) => Math.abs(j[1] - z) < 9)) {
        prop('pole', x + radius * side, z, side === 1 ? Math.PI : 0);
        lamp(x + (radius - 1.55) * side, z, i % 5 ? 0xffac5d : 0x9fe8dd, 4.78, 11);
        for (const sign of [-1, 1]) {
          const offset = id === 6 ? 9 : radius + 0.75;
          tree(x + sign * offset, z, 8 + (((i + sign + 1) * 7) % 6), (i + (sign + 1)) % 5);
        }
      }
      if (i % 2 === 0) vent([x + side * 1.96, z], [x - side * 1.86, z - 9]);
    }
  }
  if (id === 0) {
    const cx = street('bridge', -8, 456, 5.44, 'Cầu Trường Tiền');
    start = point(0, 452);
    room(-12, -8, 24, 52, 4, true, 'Bờ Nam • Lê Lợi');
    sign('CẦU TRƯỜNG TIỀN', -1.56, 3.44, 441, 2.54, 0, '#254d5a');
    for (let z = 450, i = 0; z > 46; z -= 17, i++) {
      const side = i % 2 ? 1 : -1;
      lamp(cx(z) + side * 2.58, z, 0xffac5b, 4.6, 9);
      if (i % 2 === 0) vent([cx(z) + side * 2, z]);
    }
    for (let i = 0; i < 9; i++) {
      for (let side of [-1, 1]) tree(side * (7 + (i % 3) * 3), 41 - i * 7, 9 + (i % 3), (i + 2) % 5);
    }
    for (const [x, z, t] of [
      [-1.39, 429, 'sedan'],
      [1.07, 375, 'van'],
      [-1.74, 311, 'sedan'],
      [0.88, 252, 'van'],
      [-1.73, 194, 'sedan'],
      [0.77, 147, 'sedan'],
      [-1.85, 94, 'van'],
      [1.15, 38, 'sedan'],
    ])
      car(x, z, t);
    for (const [x, z] of [
      [1.78, 440],
      [1.42, 398],
      [-2.26, 345],
      [1.66, 206],
      [-2.37, 162],
      [1.42, 69],
    ])
      bike(x, z);
    prop('fire', -1.42, 309);
    lamp(-1.4, 309, 0xff5113, 4.1, 10);
    prop('radio', -0.94, 426.2);
    lamp(-1.1, 426, 0xff9844, 4.1, 5);
    sign('LÊ LỢI', -5.2, 2.65, 7, 2.8, 0, '#1c405f');
    sign('HÙNG VƯƠNG', 1.2, 3.15, -6, 4.7, 0, '#1c405f');
    prop('pole', -5.4, 7);
    vent([1, 454], [-1, 27], [6, 2]);
    goal(-0.36, 426.5, 'Tìm máy bộ đàm cạnh xe', 'Nhặt bộ đàm', '', 'pickup');
    goal(0.5, 310, 'Qua chiếc xe đang cháy');
    goal(-0.42, 249, 'Lục xe cứu thương', 'Lấy tiếp tế', 'search', 'alarm');
    goal(-0.5, 135, 'Vượt hai nhịp cầu cuối');
    goal(0, 1, 'Qua Lê Lợi vào Hùng Vương', 'Qua đường', 'exit');
    for (const [x, z, t] of [
      [0.8, 433],
      [-1.4, 415],
      [0.3, 370, 'runner'],
      [-0.9, 362],
      [1.17, 318],
      [0.7, 285, 'crawl'],
      [-1, 230],
      [1.24, 212, 'runner'],
      [-1, 169],
      [0.1, 138, 'scream'],
      [-1.2, 78, 'runner'],
      [2.2, 17],
    ])
      enemy(x, z, t);
    cue(0, 359, 5, 'behind', 3);
    cue(-0.3, 105, 6, 'fog', 4);
    item(1.3, 391);
    item(-1.85, 258, 'med');
    item(0.91, 175);
    item(-1.72, 66, 'med');
  } else if (id === 1) {
    const cx = street('hung', 51, 635, 19, 'Hùng Vương');
    start = point(0.2, 624);
    avenue(cx, 60, 630, 7.4);
    // A cassette shop recessed behind the pavement on the west side.
    room(7.3, 390, 14.7, 10, 5, false, 'Tiệm băng đĩa');
    across(390, 7.3, 22);
    across(400, 7.3, 22);
    along(22, 390, 400);
    along(7.3, 390, 400, [[395, 3.8]]);
    sign('BĂNG NHẠC • HƯƠNG GIANG', 7.04, 3, 395, 7, -half, '#843522');
    desk(18, 393, 'tv');
    prop('radio', 16, 396);
    prop('shelf', 18, 390.44);
    prop('shelf', 13, 399.54, Math.PI);
    lamp(15, 395, 0xffcf83);
    item(20, 392, 'med');
    item(11, 398);
    for (const [side, z, t] of [
      [1, 602],
      [-1, 565],
      [-1, 502, 'van'],
      [1, 474],
      [1, 430, 'van'],
      [-1, 365],
      [1, 322],
      [-1, 232, 'van'],
      [-1, 201],
      [1, 152],
      [-1, 109],
      [1, 67],
    ])
      car(cx(z) + side * 3.72, z, t, side < 0 ? Math.PI : 0);
    for (let z = 589, i = 0; z > 64; z -= 37, i++) {
      bike(cx(z) + (i % 2 ? -1 : 1) * 5.85, z);
      if (i % 3 === 0) item(cx(z) - 3.2, z + 6, i % 2 ? 'med' : 'ammo');
      if (i % 2 === 0) enemy(cx(z) + 1.25, z, ['walker', 'runner', 'spit', 'walker', 'crawl'][i % 5]);
    }
    enemy(19, 397, 'grab');
    cue(-1, 541, 11, 'intersection', 4);
    cue(-1.6, 264, 11, 'run', 5);
    object('bus', -4.6, 281, 2.61, 9, 3);
    lamp(-4.7, 282, 0xff7342, 4.1, 10);
    prop('fire', -5.12, 284);
    goal(-0.3, 554, 'Đến ngã ba Trương Định');
    goal(-2.1, 406, 'Tìm tiệm băng gần Trần Cao Vân');
    goal(15.9, 395, 'Tìm băng ghi âm trong tiệm', 'Nghe băng', 'alarm', 'tape');
    goal(-1.6, 274, 'Qua đường Nguyễn Tri Phương');
    goal(0, 55, 'Tiến đến Ngã Sáu', 'Đến Ngã Sáu', 'exit');
  } else if (id === 2) {
    start = { x: 55, z: -56, yaw: -2.37 };
    // Six-way junction, looking east from the Hùng Vương approach.
    room(13, -68, 52, 61, 4, true, 'Hùng Vương • Bến Nghé');
    room(-40, -46, 78, 85, 4, true, 'Ngã Sáu');
    room(-3, -135, 38, 95, 4, true, 'Hà Nội • Ngã Sáu');
    room(-34, -104, 31, 32, 5, false, modern ? 'Vincom Huế' : 'Nhà bách hóa');
    across(-104, -34, -3);
    across(-72, -34, -3);
    along(-34, -104, -72);
    along(-3, -104, -72, [[-84, 5]]);
    sign(modern ? 'VINCOM PLAZA HUẾ' : 'BÁCH HÓA • NGÃ SÁU', -2.68, 3.06, -84, 9.4, half, '#882d24');
    prop('guard', -25, -87, half);
    prop('radio', -25, -86);
    for (let z of [-99, -92, -80, -75]) {
      for (let x of [-29, -20, -11]) {
        object('shelf', x, z, 4, 0.83, 1.91);
        lamp(x + 1, z + 1, 0xf9ca9a);
      }
    }
    for (let z of [-97, -82]) for (let x of [-23, -14]) object('column', x, z, 0.7, 0.7, 3.5);
    // Edges of the shop, roundabout and flanking lots.
    barrier(-20, -59, 34, 26, 6, 0, 'prop');
    barrier(-20, -120, 34, 32, 6, 0, 'prop');
    for (const z of [-62, -75, -93, -112]) lamp(2, z, 0xffad62, 5.4, 10);
    for (const [x, z] of [
      [-27, 22],
      [36, 18],
      [36, -59],
      [-21, -32],
      [32, -79],
      [32, -120],
    ]) {
      tree(x, z, 11, 1, true);
    }
    for (let k = 0; k < 18; k++) {
      const a = (k * 2 * Math.PI) / 18;
      barrier(15 * Math.sin(a), 15 * Math.cos(a), 5.39, 5.39, 1.18, 0, 'prop');
      lamp(19 * Math.sin(a), 19 * Math.cos(a), 0xffbc68, 4.2, 8);
      if (k % 3 === 0) tree(9 * Math.sin(a), 9 * Math.cos(a), 12, k % 5);
    }
    for (let z = -50; z > -132; z -= 19) {
      prop('pole', 31, z, Math.PI);
      lamp(30, z, 0xffbd74, 4.7, 13);
    }
    for (const [x, z] of [
      [17, -33],
      [29, -2],
      [-6, 26],
      [-28, -18],
      [24, -102],
      [7, -71],
      [4, -111],
      [42, -48],
    ])
      car(x, z);
    prop('fire', 17, -34);
    lamp(17, -34, 0xff6524, 4, 10);
    goal(26, -26, 'Đến vòng xoay Ngã Sáu');
    goal(6, -59, modern ? 'Tìm cửa Vincom phía Hà Nội' : 'Tìm nhà bách hóa phía Hà Nội');
    goal(-24, -86, 'Mở máy điện báo trong quầy', 'Nhận điện', 'defend', 'wire');
    goal(19, -130, 'Rời Ngã Sáu theo đường Hà Nội', 'Đi tiếp', 'exit');
    vent(
      [54, -57],
      [32, -6],
      [0, 30],
      [-29, 5],
      [4, -44],
      [25, -128],
      [-31, -101],
      [-29, -77],
      [3, -97],
      [26, -65],
    );
    enemy(35, -32);
    enemy(13, -51, 'runner');
    enemy(27, -25, 'spit');
    enemy(-13, -95, 'crawl');
    enemy(-20, -84);
    enemy(2, -108, 'grab');
    supplies([
      [-18, -97],
      [-30, -86],
      [3, -78],
      [21, -98],
      [29, 7],
      [49, -59],
    ]);
    item(-28, -90);
  } else if (id === 3) {
    const cx = street('hanoi', -15, 796, 36, 'Đường Hà Nội');
    start = point(2.21, 771);
    avenue(cx, 30, 780, 10.1);
    room(-116, -116, 120, 120, 4, true, 'Lê Lợi • Bờ Nam');
    // The last leg follows the bend from Hà Nội onto Lê Lợi at Phú Xuân.
    for (let k = 0; k < 11; k++) {
      const v = 8 + k * 10;
      barrier(-v, -v - 23, 10, 12, 2, 0, 'prop');
      if (v > 28) barrier(-v, -v + 26, 10, 10, 4, 0, 'prop');
    }
    for (let z = 741, i = 0; z > 15; z -= 41, i++) {
      const x = cx(z);
      car(x + (i % 2 ? 2 : -3), z, i % 4 ? 'sedan' : 'van');
      if (i % 2 === 0) bike(x + 6, z - 6);
      if (i % 4 === 0) item(x + 1, z + 6, i % 8 ? 'med' : 'ammo');
      enemy(x + (i % 2 ? -1 : 2), z - 11, ['walker', 'crawl', 'walker', 'runner', 'spit'][i % 5]);
    }
    for (let z of [739, 548, 474, 239, 107, 47]) object('bus', -9, z, 2.65, 9.1, 3);
    lamp(3, 456, 0xff8647, 4.5, 11);
    prop('fire', 3.5, 454);
    prop('notice', -8.7, 553);
    prop('radio', -7.4, 548);
    cue(3, 661, 18, 'empty', 4);
    cue(5, 309, 18, 'sirens', 5);
    cue(-40, -39, 13, 'west', 3);
    sign('← LÊ LỢI', 1.4, 3.3, -7, 5, 0, '#1d4359');
    prop('pole', -0.5, -7);
    sign('CẦU PHÚ XUÂN', 11, 3.5, 2, 5, -half, '#1d4359');
    sign('BỆNH VIỆN TRUNG ƯƠNG HUẾ', -94, 4, -77, 15, 0.8, '#116150');
    for (let i = 1; i < 9; i++) {
      tree(-10 * i + 10, -10 * i - 9, 12, i % 4);
      lamp(-10 * i + 5, -10 * i - 3, 0xffb257, 4.7, 10);
    }
    vent([-41, -42], [-97, -92], [-65, -58], [1, 5]);
    goal(-7.35, 547, 'Lục xe buýt mắc kẹt', 'Lấy tiếp tế', 'search', 'bus');
    goal(6, 450, 'Qua nút giao Hoàng Hoa Thám');
    goal(3, 116, 'Qua đường Trương Định');
    goal(0, 0, 'Rẽ trái ở đầu cầu Phú Xuân', '', '', 'turn');
    goal(-87, -84, 'Đến cổng viện trên đường Lê Lợi', 'Vào viện', 'exit');
  } else if (id === 4) {
    start = point(17, 54);
    room(0, 34, 36, 26, 4, true, '16 Lê Lợi');
    room(0, 17, 36, 17, 6, false, 'Khoa cấp cứu');
    room(0, 0, 36, 17, 9, false, 'Khu cách ly');
    along(0, 0, 60);
    along(36, 0, 60);
    across(0, 0, 36);
    across(60, 0, 36);
    across(
      34,
      0,
      36,
      [
        [12, 5],
        [30, 3],
      ],
      8,
    );
    across(17, 0, 36, [[18, 3]], 9);
    seal(18, 17, 3, 0.26, 14);
    along(25, 17, 34, [
      [22, 3],
      [30, 2.5],
    ]);
    for (let z of [39, 47, 55]) {
      tree(1.7, z, 11, z % 4, true);
      tree(34.6, z, 10, 2, true);
    }
    prop('hospital', 18, 34);
    sign('BỆNH VIỆN TRUNG ƯƠNG HUẾ', 17.8, 4.9, 35.94, 15, 0, '#126957');
    sign('CẤP CỨU', 12, 2.98, 34.45, 4.8, 0, '#a52819');
    sign('XE CẤP CỨU', 30, 2.92, 34.45, 3.8, 0, '#9c281e');
    sign('KHU CÁCH LY', 18, 2.83, 17.31, 3.85, 0, '#9c281e');
    sign('TRỰC Y TÁ', 4.8, 2.5, 17.32, 3.2);
    for (let x of [5, 10, 16, 22, 30]) lamp(x, 35, 0xb1eadc, 3, 7);
    car(27, 39, 'van');
    car(7, 45, 'van', 3.14);
    car(19, 43);
    car(26, 52, 'van');
    object('bus', 4, 54, 2.65, 9.1, 3);
    for (let x of [12, 22, 32]) {
      bed(x, 40);
      prop('tent', x, 40);
    }
    prop('cables', 12, 51);
    desk(5, 20, 'nurse');
    desk(4, 28, 'tv');
    for (let x of [9, 14, 22]) prop('notice', x, 17.23);
    for (let z of [10, 21, 30]) prop('emergency', 0.24, z, half);
    for (let x of [9, 15, 21, 30])
      for (let z of [22, 29]) {
        lamp(x, z);
        bed(x + 1, z);
        object('curtain', x + 2.4, z, 0.19, 2.7, 2.2, half);
      }
    along(12, 0, 17, [
      [6, 3],
      [13, 2.4],
    ]);
    along(24, 0, 17, [
      [5, 2.6],
      [12, 3],
    ]);
    across(8, 0, 12, [[8, 2.5]]);
    across(8, 24, 36, [[31, 2.5]]);
    for (let x of [5, 18, 30])
      for (let z of [4, 12]) {
        lamp(x, z, 0x89cccd);
        bed(x - 1, z);
        prop('monitor', x - 2.1, z);
      }
    door(32, 0.23, 'XUỐNG TẦNG HẦM');
    door(18, 0.23, 'THANG MÁY');
    goal(17, 31, 'Vào viện qua một trong hai cửa', '', '', 'er');
    goal(5, 21, 'Tìm chìa khóa ở quầy y tá', 'Lấy bộ chìa khóa');
    goal(18, 18.3, 'Mở khu cách ly', 'Mở khóa', 'open', 'ward');
    goal(18, 1.3, 'Kiểm tra thang máy', 'Gọi thang', 'outage', 'power');
    goal(32, 1.2, 'Tìm cầu thang xuống hầm', 'Đi xuống', 'exit');
    supplies([
      [30, 20],
      [6, 4],
      [4, 14],
      [20, 30],
      [28, 45],
      [5, 39],
    ]);
    enemy(13, 43);
    enemy(33, 30, 'runner');
    enemy(4, 23, 'crawl');
    enemy(20, 12, 'scream');
    enemy(30, 3, 'spit');
    vent([2, 40], [33, 57], [22, 26], [4, 32], [3, 5], [33, 14], [15, 2]);
  } else if (id === 5) {
    start = point(6, 38);
    room(0, 0, 34, 42, 9, false, 'Nhà xác');
    across(0, 0, 34);
    across(42, 0, 34);
    along(0, 0, 42);
    along(34, 0, 42);
    across(31, 0, 34, [
      [7, 3],
      [30, 2.5],
    ]);
    along(12, 0, 31, [[5, 3]]);
    along(24, 0, 31, [[25, 3]]);
    across(13, 24, 34, [[29, 2.5]]);
    seal(30, 31, 2.5, 0.21, 3);
    for (let z of [5, 11, 17, 23, 29]) {
      prop('drawers', 0.4, z, half);
      prop('drawers', 11.6, z, -half);
      lamp(6, z, 0x73c6d9);
      if (z < 29) bed(z % 4 === 1 ? 4 : 8, z);
      lamp(18, z, 0xacc7be);
      object('column', z % 4 === 1 ? 15 : 20, z, 1, 1, 3.5);
    }
    for (let x of [4, 18, 30]) lamp(x, 37, 0xff9164);
    for (let z of [6, 23]) lamp(29, z, 0xff8363);
    object('generator', 29, 6, 4, 2, 2.2);
    prop('switch', 29, 0.26);
    door(20, 41.76, 'THANG MÁY', Math.PI);
    sign('NHÀ ĐẠI THỂ', 7, 2.8, 31.2, 3);
    sign('PHÒNG MÁY', 29, 2.89, 13.2, 3);
    cue(6, 19, 5, 'noise', 3);
    goal(6, 5, 'Đi qua nhà đại thể');
    goal(18, 25, 'Lần theo đường ống màu đỏ');
    goal(29, 1.3, 'Khôi phục điện bệnh viện', 'Khởi động máy', 'power', 'current');
    goal(20, 40.6, 'Về thang máy qua lối vừa mở', 'Ra cổng Lê Lợi', 'exit');
    supplies([
      [3, 12],
      [15, 15],
      [32, 7],
      [29, 28],
      [12, 37],
    ]);
    enemy(16, 10, 'grab');
    enemy(31, 18, 'spit');
    enemy(27, 3, 'runner');
    vent([6, 37], [19, 38], [3, 8], [18, 4], [16, 29], [28, 21], [32, 3]);
  } else if (id === 6) {
    const cx = street('le', 40, 533, 17.6, 'Đường Lê Lợi');
    start = point(-4, 510);
    avenue(cx, 53, 514, 6.8);
    for (let i = 0; i < 46; i++) tree(14 + 5 * Math.cos(i * 4), 53 + i * 11, 10 + (i % 4), i % 5);
    for (const z of [463, 385, 301, 239, 144, 66])
      car(cx(z) + (z % 2 ? 2.8 : -2.8), z, z === 463 ? 'van' : 'sedan');
    for (let i = 0; i < 11; i++) {
      const z = 483 - i * 36;
      enemy(cx(z) + (i % 2 ? -1 : 1), z, ['walker', 'runner', 'walker', 'grab'][i % 4]);
      if (i % 3 === 1) item(cx(z) + 4, z + 5, i === 4 ? 'med' : 'ammo');
    }
    cue(-2, 336, 10, 'bell', 4);
    cue(-1, 172, 10, 'red', 5);
    const [gateX, gateZ] = streets.le.school;
    goal(-2.2, 312.46, 'Qua đường Lê Lai');
    goal(-1.65, 182.8, 'Qua đường Nguyễn Trường Tộ');
    goal(gateX + 1.6, gateZ, 'Rẽ trái vào cổng Quốc Học', 'Vào trường', 'exit');
    sign('QUỐC HỌC', gateX + 0.8, 4.34, gateZ, 4.34, half, '#671f14');
    lamp(gateX + 1.8, gateZ, 0xffaf5d, 4.3, 12);
  } else {
    start = point(0, 30);
    room(-28, -40, 56, 73, 2, true, 'Sân Quốc Học');
    room(-40, -22, 12, 36, 5, false, 'Dãy lớp phía Tây');
    room(28, -22, 12, 36, 5, false, 'Dãy lớp phía Đông');
    along(-40, -22, 14);
    along(40, -22, 14);
    for (const side of [-1, 1]) {
      const x = side * 28;
      along(x, -22, 14, [
        [-15, 3],
        [1, 3.2],
        [10, 3],
      ]);
      for (const z of [-22, -6, 5, 14])
        across(
          z,
          Math.min(x, side * 40),
          Math.max(x, side * 40),
          z === -6 || z === 5 ? [[side * 37, 2]] : [],
        );
      for (const z of [-18, -14, -10, -3, 1, 8, 12]) {
        desk(side * 33.6, z);
        lamp(side * 35, z, 0xffda93, 3.2, 5);
      }
      for (const z of [-29, -12, 8, 24]) {
        tree(side * 18, z, 14, 1, true);
        lamp(side * 16, z, 0xfaae59, 4.6, 10);
        prop('pole', side * 18, z, side === 1 ? Math.PI : 0);
        bike(side * 20, z + 1);
      }
      for (const z of [-31, -24, 18, 26]) barrier(side * 28, z, 1, 8, 4, 0, 'prop');
      for (const z of [23, -27]) object('baggage', side * 12, z, 2.4, 1.5, 1);
    }
    prop('radio', -37, -17);
    prop('mast', -26, -23);
    prop('notice', -35, -21.7);
    prop('map', 35, -21.7);
    sign('PHÒNG PHÁT THANH', -27.77, 2.88, -15, 5.37, half, '#801d18');
    sign('PHÒNG Y TẾ', 27.77, 2.88, 10, 4.3, -half, '#801d18');
    sign('QUỐC HỌC', 0, 4.34, 30.12, 4.3, Math.PI, '#651710');
    prop('landing', 0, -10);
    barrier(0, -40, 56, 0.4, 4, 0, 'prop');
    barrier(-15, 31, 25, 1.1, 2.3, 0, 'prop');
    barrier(15, 31, 25, 1.1, 2.3, 0, 'prop');
    for (const x of [-9, 9]) {
      barrier(x, 2, 5, 0.95, 1.26, 3, 'fragile');
      lamp(x, -12, 0xa9e6eb, 4, 12);
    }
    goal(-27, -15, 'Vào phòng phát thanh');
    goal(-36, -17, 'Dò sóng cứu hộ sông Hương', 'Dò sóng', 'finale', 'answer');
    goal(-12, -10, 'Ra sân Quốc Học để đón trực thăng', '', 'hold');
    goal(0, -10, 'Đến bãi đáp giữa sân', 'Lên trực thăng', 'finish');
    item(-36, -19);
    item(-31, -13, 'med');
    item(34, 10, 'med');
    item(36, 8);
    item(13, 12);
    item(-12, -25);
    item(21, -13, 'med');
    vent(
      [-25, -36],
      [24, -32],
      [0, -38],
      [-37, 10],
      [37, 10],
      [0, 29],
      [-21, 25],
      [25, 25],
      [38, -19],
      [-38, -20],
    );
    enemy(16, 13);
    enemy(-21, 3, 'runner');
    enemy(-35, -11, 'crawl');
  }
  // Each spawn requires enough clearance for the actor and a path to the street.
  for (let i = vents.length - 1; i >= 0; i--) {
    const v = vents[i];
    const free = (x, z) =>
      !solids.some((o) => Math.abs(x - o.x) < o.w / 2 + 0.4 && Math.abs(z - o.z) < o.d / 2 + 0.4);
    if (free(v.x, v.z)) continue;
    const dz = [-4, 4, 7, -7].find(
      (dz) => free(v.x, v.z + dz) && floors.some((r) => v.z + dz > r.z && v.z + dz < r.z + r.d),
    );
    if (dz) v.z += dz;
    else vents.splice(i, 1);
  }
  return {
    id,
    start,
    gate,
    floors,
    solids,
    props,
    signs,
    lights,
    loot,
    goals,
    threats,
    vents,
    triggers,
    trees,
    route,
    night,
    rain,
    modern,
  };
}
