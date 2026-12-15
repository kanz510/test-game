// Dimensions in metres. North is negative Z. The same floor plan drives collision,
// visibility, the team's route finding and the rendered architecture.
export const chapters = [
  ['Đại lộ thất thủ', '17:42', 'radio'],
  ['Chung cư Vĩnh Hội', '18:06', 'flats'],
  ['Bãi xe khu B', '18:21', 'parking'],
  ['Bệnh viện An Bình', '18:34', 'rain'],
  ['Tầng hầm bệnh viện', '18:49', 'cold'],
  ['Chuyến bay cuối', '19:02', 'roof'],
];

export function district(id, random = Math.random) {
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
    wallTile = id === 0 ? 0 : id === 2 || id === 5 ? 2 : 8;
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
  const couch = (x, z) => object('sofa', x, z, 2.5, 1, 0.94);
  const car = (x, z, type = 'sedan', a = 0) =>
    object(type, x, z, 2.02, type === 'sedan' ? 4.35 : 5.35, type === 'sedan' ? 1.56 : 2.1, a);
  const half = Math.PI / 2;
  const seal = (x, z, w, d, tile = 3) => (gate = barrier(x, z, w, d, 2.5, tile, 'gate'));
  const shift = random() < 0.5;
  if (id === 0) {
    start = point(7.4, 53);
    room(0, 0, 14, 58, 4, true, 'Đại lộ');
    room(14, 23, 16, 15, 5, false, 'Tạp hóa cô Sáu');
    room(19, 10, 7, 13, 2, true, 'Hẻm 12');
    room(13, 0, 23, 10, 6, false, 'Sảnh chung cư');
    along(0, 0, 58);
    along(14, 10, 58, [[31, 3.8]]);
    across(58, 0, 14);
    across(0, 0, 36);
    across(38, 14, 30);
    along(30, 23, 38);
    across(23, 14, 30, [[22, 2.4]]);
    along(19, 10, 23);
    along(26, 10, 23);
    along(13, 0, 10);
    along(36, 0, 10);
    across(10, 13, 36, [[22, 3.4]]);
    across(16, 0, 14, [], 3);
    along(27, 0, 6.5, [[4, 2.2]]);
    seal(22, 23, 2.4, 0.22);
    for (let z = 4; z < 58; z += 6) {
      prop('front', 0, z, half, z);
      if (z < 23 || z > 38) prop('front', 14, z, -half, z + 1);
    }
    for (let z of [13, 19]) {
      prop('front', 19, z, half, z);
      prop('front', 26, z, -half, z + 1);
    }
    prop('upper', 14, 31, -half);
    prop('upper', 22, 10);
    prop('cables', 7, 52);
    prop('cables', 7, 34);
    prop('cables', 7, 16);
    for (let z of [43, 29, 19]) {
      prop('pole', 1, z);
      lamp(2, z, 0xffac58, 4.6, 7);
    }
    for (let z of [20, 26, 35, 47]) {
      prop('plant', 12.88, z);
      prop('baggage', 0.94, z + 2);
    }
    for (let z of [46, 35, 25]) lamp(12.8, z, 0xffcb79, 3, 6);
    sign('TẠP HÓA CÔ SÁU', 13.67, 2.98, 31, 5.7, -half, '#922d20');
    sign('CHUNG CƯ VĨNH HỘI', 22, 2.96, 10.26, 6.4);
    sign('HẺM 12', 22, 2.76, 23.2, 2.4);
    sign('BẢO VỆ', 27.25, 2.75, 4, 2, half);
    object('bus', 4.5, 24, 2.65, 9.1, 3);
    car(11.1, 42);
    car(2.3, 50);
    car(10, 19, 'sedan', Math.PI);
    prop('fire', 11, 40);
    lamp(11, 40, 0xff6424, 1.2, 6);
    for (let z of [34, 36.5, 39, 46.4]) bike(1.4, z);
    bike(20, 16);
    bike(25, 13);
    prop('line', 22.5, 17);
    for (let x of [17.7, 21, 24.4, 28.5]) object('shelf', x, 34.1, 1, 4, 2.2, half);
    for (let x of [16, 19, 26, 28.5]) object('shelf', x, 23.62, 2.5, 0.85, 2.2);
    desk(27, 28, 'cash');
    desk(32, 4, 'guard');
    couch(16, 8);
    for (const x of [17, 23, 28]) lamp(x, 30);
    lamp(22, 6);
    lamp(32, 3, 0xffb262);
    door(16, 0.21, 'CẦU THANG');
    goal(16, 31, 'Vào tiệm tạp hóa', '', '', 'shop');
    goal(27, 29, 'Tìm chìa khóa dưới quầy', 'Lấy chìa khóa');
    goal(22, 24, 'Mở cửa sau ra hẻm', 'Mở khóa', 'open', 'alley');
    goal(22, 8, 'Băng qua hẻm vào chung cư', '', '', 'guard');
    goal(32, 5, 'Xem sơ đồ ở phòng bảo vệ', 'Xem sơ đồ', '', 'stairs');
    goal(16, 1, 'Đến cầu thang khu A', 'Lên tầng 6', 'exit');
    cue(7, 39, 6, 'key');
    supplies([
      [18, 27],
      [27.4, 36.6],
      [3, 39],
      [34, 2],
      [21.7, 25.5],
    ]);
    enemy(4, 36);
    enemy(9, 24, 'runner');
    enemy(26, 35, 'crawl');
    enemy(23, 12);
    vent([2, 55], [8, 19], [27, 36], [16, 25], [24, 11], [18, 2], [34, 8]);
  } else if (id === 1) {
    start = point(15, 47);
    room(0, 0, 30, 52, 5, false, 'Tầng 6');
    across(0, 0, 30);
    across(52, 0, 30);
    along(0, 0, 52);
    along(30, 0, 52);
    across(10, 0, 30, [[15, 2.6]]);
    seal(15, 10, 2.6, 0.2, 14);
    for (let side of [-1, 1]) {
      const x = 15 + side * 9;
      along(15 + side * 2.4, 10, 52, [
        [17, 2.3],
        [31, 2.3],
        [45, 2.3],
      ]);
      for (let z of [10, 24, 38]) {
        if (z > 10) across(z, x - 6, x + 6);
        along(x + side * 0.5, z, z + 8, [[z + 4, 2]], 7);
        bed(x + side * 3.5, z + 2, false);
        prop('window', x + side * 5.83, z + 7, -side * half);
        desk(x + side * 3, z + 11, 'kitchen');
        couch(x - side * 3, z + 2);
        desk(x - side * 3.3, z + 11, 'tv');
        prop('fan', x, z + 6);
        lamp(x - side * 3, z + 6, 0xffc886);
        lamp(x + side * 3, z + 6, 0xaad4e4);
        sign(
          'P. 60' + (1 + (38 - z) / 7 + (side === 1 ? 1 : 0)),
          15 + side * 2.24,
          2.73,
          z + 7,
          1.75,
          -side * half,
        );
        if (z === 24 && side === 1) prop('laundry', 17.18, z + 5, -half);
        if (z === 38 && side === -1) {
          prop('letter', 4, 45);
          item(4, 45, 'letter');
        }
        if (z === 10 && side === -1) prop('toys', 5, 18);
        prop('portrait', x - side * 3, z + 0.18);
        prop('notice', x + side * 2, z + 0.19);
        prop('plant', x + side * 4.8, z + 11.7);
        prop('coat', x + side * 0.54, z + 6, side * half);
        if (z === 24 && side === 1) prop('letter', 26.5, 34);
      }
    }
    for (let z of [14, 24, 34, 44]) lamp(15, z, 0xb0d6dc);
    for (let z of [12, 26, 40]) {
      prop('notice', 12.81, z, half);
      prop('plant', 16.68, z);
      prop('emergency', 17.25, z + 1, -half);
    }
    prop('baggage', 13.32, 37);
    prop('baggage', 16.63, 22);
    lamp(15, 6, 0xffc078);
    sign('BAN QUẢN LÝ', 15, 2.8, 10.2, 3.6);
    door(15, 0.24, 'LỐI XUỐNG BÃI XE');
    desk(9, 4, 'guard');
    couch(20, 3);
    prop('map', 9, 0.17);
    goal(26.5, 34, 'Tìm chìa khóa ở nhà treo áo vàng', 'Đọc thư chú Tư', '', 'note');
    goal(15, 26, 'Quay ra hành lang', '', 'dark', 'blackout');
    goal(15, 11, 'Mở phòng quản lý', 'Mở cửa', 'open');
    goal(15, 6, 'Vào phòng an toàn', 'Chốt cửa', 'safe', 'safe');
    goal(15, 1, 'Nghỉ ngơi và bổ sung đồ', 'Xuống bãi xe', 'exit');
    supplies([
      [7, 19],
      [20, 18],
      [4, 33],
      [27, 48],
      [21, 42],
      [9, 6],
      [11, 6],
    ]);
    enemy(3, 29, 'grab');
    enemy(22, 16, 'runner');
    enemy(27, 42, 'crawl');
    vent([15, 50], [20, 42], [11, 21], [5, 14], [27, 36], [28, 16]);
  } else if (id === 2) {
    start = point(9, 37);
    room(0, 0, 40, 42, 2, false, 'Bãi xe khu B');
    across(0, 0, 40);
    across(42, 0, 40);
    along(0, 0, 42);
    along(40, 0, 42);
    across(11, 27, 40, [[34, 2.4]]);
    along(27, 0, 11);
    for (let x of [5, 15, 25, 35]) {
      for (let z of [14, 27, 38]) {
        object('column', x, z, 1, 1, 3.5);
        lamp(x - 1.5, z, 0xd2e5ca);
      }
      for (let i = 0; i < 3; i++) bike(x - 2 + i * 1.4, shift ? 20 : 23);
      car(x, 8);
      car(x, 32, 'sedan', Math.PI);
    }
    desk(36, 4, 'guard');
    lamp(34, 5, 0xffbf62);
    sign('PHÒNG TRỰC', 34, 2.91, 11.22, 3.5);
    prop('shutter', 10, 0.23);
    prop('switch', 13.54, 0.26);
    sign('CỬA RA', 10, 2.91, 0.48, 3.4);
    lamp(10, 3, 0xff633d);
    prop('switch', 32, 0.28);
    goal(32, 1.3, 'Tìm công tắc trong phòng trực', 'Nâng cửa cuốn', 'defend', 'gate');
    goal(10, 1.3, 'Rút qua cửa cuốn', 'Ra đường', 'exit');
    supplies([
      [38, 6],
      [12, 20],
      [26, 3],
      [6, 39],
      [17, 14],
      [8, 2],
    ]);
    enemy(22, 12, 'scream');
    enemy(31, 7, 'crawl');
    enemy(17, 30);
    enemy(8, 22, 'runner');
    vent([2, 3], [1, 39], [32, 40], [21, 22], [38, 12], [2, 25], [20, 3]);
  } else if (id === 3) {
    start = point(17, 54);
    room(0, 34, 36, 26, 4, true, 'Đường vào bệnh viện');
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
    for (let z of [39, 45, 51, 57]) {
      prop('front', 0, z, half, z);
      prop('front', 36, z, -half, z + 1);
    }
    prop('hospital', 18, 34);
    sign('BỆNH VIỆN AN BÌNH', 17.8, 5.3, 34.23, 13, 0, '#126957');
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
    goal(5, 21, 'Tìm thẻ trực ở quầy y tá', 'Lấy bộ chìa khóa');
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
  } else if (id === 4) {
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
    goal(20, 40.6, 'Về thang máy qua lối vừa mở', 'Lên sân thượng', 'exit');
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
  } else {
    start = point(18, 38);
    room(0, 0, 38, 43, 2, true, 'Sân thượng');
    for (const [x, z, w, d] of [
      [0, 21.5, 0.32, 43],
      [38, 21.5, 0.32, 43],
      [19, 0, 38, 0.32],
      [19, 43, 38, 0.32],
    ]) {
      barrier(x, z, w, d, 1.1, 2);
    }
    for (let x of [6, 31])
      for (let z of [9, 27]) {
        object('tank', x, z, 3.65, 3.65, 4);
        lamp(x, z, 0xff6742, 4.3, 7);
        object('vent', x + (x === 6 ? 5 : -5), z + 5, 3, 2, 1.74);
      }
    for (let x of [14, 24]) barrier(x, 21, 5, 0.45, 1.45, 7, 'fragile');
    desk(7, 36, 'guard');
    prop('mast', 4, 36);
    prop('radio', 7, 36);
    prop('landing', 19, 11);
    lamp(7, 36, 0xffcb65);
    lamp(19, 11, 0xc6e8ff, 5, 10);
    goal(7, 35, 'Liên lạc trạm An Bình', 'Gọi cứu hộ', 'finale', 'answer');
    goal(19, 11, 'Tập hợp tại bãi đáp', 'Lên trực thăng', 'finish');
    supplies([
      [11, 37],
      [32, 34],
      [29, 12],
      [5, 15],
      [18, 24],
      [17, 5],
    ]);
    enemy(13, 13, 'runner');
    enemy(25, 28);
    vent([3, 3], [35, 3], [3, 40], [34, 40], [1, 20], [37, 19], [19, 2]);
  }
  return { id, start, gate, floors, solids, props, signs, lights, loot, goals, threats, vents, triggers };
}
