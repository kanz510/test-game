import * as T from '../three.js';

// Painted lettering shares an atlas with the recessed joinery. Use canvas text
// so Vietnamese names stay legible from across the street.
export const board = {
  morin: 16,
  leLoi: 17,
  hung: 18,
  bridge: 19,
  cafe: 20,
  riverside: 21,
  bank: 22,
  coffee: 23,
  school: 24,
  flag: 25,
  bike: 26,
  plate: 27,
  portal: 28,
  balcony: 29,
  attic: 30,
  office: 31,
  hotel: 32,
  shop: 33,
  crest: 34,
  lattice: 35,
};
export function makeDetails() {
  const sheet = document.createElement('canvas');
  sheet.width = 2048;
  sheet.height = 1536;
  const c = sheet.getContext('2d');
  const rect = (x, y, w, h, col) => {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  };
  const line = (points, w, color) => {
    c.beginPath();
    for (const [x, y] of points) c.lineTo(x, y);
    c.strokeStyle = color;
    c.lineWidth = w;
    c.stroke();
  };
  const text = (s, y, h, color, max = 482, font = 'az, sans-serif') => {
    c.fillStyle = color;
    c.font = (s === 'HOTEL SAIGON MORIN' ? '700 ' : '') + h + 'px ' + font;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(s, 256, y, max);
  };
  const tile = (id, paint) => {
    const i = id - 16;
    c.save();
    c.translate((i % 4) * 512, i < 12 ? Math.floor(i / 4) * 128 : 384 + Math.floor((i - 12) / 4) * 512);
    c.beginPath();
    c.rect(0, 0, 512, i < 12 ? 128 : 512);
    c.clip();
    paint();
    c.restore();
  };
  for (const [i, label, bg, fg] of [
    [board.morin, 'HOTEL SAIGON MORIN', '#fffaf0', '#775029'],
    [board.leLoi, 'LÊ LỢI', '#145692', '#fffef4'],
    [board.hung, 'HÙNG VƯƠNG', '#145692', '#fffef4'],
    [board.bridge, 'CẦU TRƯỜNG TIỀN', '#246096', '#fbf9ec'],
    [board.cafe, 'Phê La', '#56362b', '#f4caa4'],
    [board.riverside, 'BẾN THUYỀN DU LỊCH', '#2e7685', '#fff1c2'],
    [board.bank, 'VIB', '#115b96', '#f7fbff'],
    [board.coffee, 'CÀ PHÊ  •  HUẾ', '#354232', '#f7e7ba'],
    [board.school, 'TRUNG TÂM VĂN HÓA', '#ebe4cf', '#86311d'],
    [board.plate, '75A  –  097.16', '#eeeade', '#222525'],
  ]) {
    tile(i, () => {
      rect(0, 0, 512, 128, bg);
      const name = i === board.leLoi || i === board.hung;
      if (name || i === board.bridge) {
        c.strokeStyle = '#efeede';
        c.lineWidth = 4;
        c.strokeRect(9, 8, 494, 112);
        if (name) text('ĐƯỜNG', 30, 29, fg);
      }
      text(
        label,
        name ? 77 : 64,
        i === board.morin ? 76 : name ? 66 : 76,
        fg,
        461,
        [16, 20].includes(i) ? 'Georgia, serif' : 'az, sans-serif',
      );
    });
  }
  tile(board.flag, () => {
    rect(0, 0, 512, 128, '#ce2017');
    c.scale(2.65, 1);
    c.translate(96.6, 64);
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 15 : 39;
      c.lineTo(r * Math.sin((i * Math.PI) / 5), -r * Math.cos((i * Math.PI) / 5));
    }
    c.fillStyle = '#ffdb27';
    c.fill();
  });
  tile(board.bike, () => {
    rect(0, 0, 512, 128, '#191c20');
    rect(8, 3, 496, 122, '#f6f3e7');
    c.scale(3, 1);
    c.translate(-171, 0);
    text('75-B1', 37, 64, '#171921', 142);
    text('036.82', 94, 62, '#171921', 142);
  });
  for (const i of [board.portal, board.balcony, board.attic, board.office, board.hotel, board.shop]) {
    tile(i, () => {
      const classic = i <= board.attic,
        wood = classic ? '#352021' : '#353d3d';
      rect(0, 0, 512, 512, '#f4eee2');
      c.beginPath();
      c.moveTo(0, 512);
      c.lineTo(0, classic ? 74 : 0);
      if (classic) c.quadraticCurveTo(256, -48, 512, 74);
      else c.lineTo(512, 0);
      c.lineTo(512, 512);
      c.closePath();
      c.clip();
      c.fillStyle = wood;
      c.fill();
      const gradient = c.createLinearGradient(0, 0, 60, 512);
      gradient.addColorStop(0, '#162022');
      gradient.addColorStop(0.36, classic ? '#44515b' : '#607886');
      gradient.addColorStop(0.74, '#1e3033');
      gradient.addColorStop(1, '#171e20');
      c.fillStyle = gradient;
      c.fillRect(15, 26, 482, 475);
      for (let n = 0; n < 80; n++) {
        const x = n * 6.35;
        if (i !== board.portal && i !== board.shop && (x < 118 || x > 391 || i === board.hotel))
          rect(x, 22, 6.3, 467, 'rgba(241,225,205,' + (0.135 + 0.16 * Math.cos(n * 1.03) ** 2) + ')');
        rect(x, 293 + 30 * Math.sin(n * 0.21), 6.7, 217, 'rgba(5,18,15,.18)');
      }
      if (i === board.shop || i === board.portal)
        for (let j = 0; j < 8; j++) {
          rect(62 * j + 14, 183 + Math.sin(j * 3) * 8, 23, 4, '#ffdc96');
          for (let n = 0; n < 5; n++) rect(62 * j + 14, 320 + n * 16, 36, 7, n === 2 ? '#935b43' : '#5c5140');
        }
      for (let u of [0, 128, 256, 384, 512]) {
        rect(u - 9, 0, 18, 512, wood);
        rect(u + 6, 55, 2, 457, '#755c55');
      }
      for (const v of classic ? [138, 325, 489] : [148, 498]) rect(0, v, 512, 14, wood);
      if (classic)
        line(
          Array.from({ length: 33 }, (_, j) => [j * 16, 36 + 0.00084 * (j * 16 - 256) ** 2]),
          22,
          wood,
        );
      if (i === board.balcony) {
        for (let j = 0; j < 19; j++) {
          rect(28 * j, 369, 5, 135, '#231d1e');
          c.strokeStyle = '#231d1e';
          c.lineWidth = 4;
          c.beginPath();
          c.ellipse(j * 28 + 15, 440, 12, 42, 0, 0, Math.PI * 2);
          c.stroke();
        }
        rect(0, 368, 512, 10, '#1c1816');
        rect(0, 381, 512, 3, '#806653');
      }
    });
  }
  tile(board.crest, () => {
    rect(0, 0, 512, 512, '#f5f3ef');
    for (let j = -1; j < 2; j++) {
      c.beginPath();
      c.arc(256 + j * 68, 241, 93, Math.PI, 2 * Math.PI);
      c.lineTo(349 + j * 68, 362);
      c.moveTo(163 + j * 68, 241);
      c.lineTo(163 + j * 68, 362);
      c.lineWidth = 22;
      c.strokeStyle = '#882c4d';
      c.stroke();
    }
    text('1901', 426, 53, '#85684c');
  });
  tile(board.lattice, () => {
    rect(0, 0, 512, 512, '#293438');
    for (let x = 0; x < 512; x += 32) rect(x, 0, 4, 512, '#a3a59e');
    for (let y = 0; y < 512; y += 42) rect(0, y, 512, 3, '#747468');
  });
  c.save();
  c.translate(0, 1408);
  rect(0, 0, 512, 128, '#f8d895');
  rect(10, 9, 492, 110, '#78371c');
  rect(15, 14, 482, 100, '#f8d895');
  text('BẾP HUẾ', 68, 84, '#522d24');
  c.restore();
  const map = new T.CanvasTexture(sheet);
  map.anisotropy = 4;
  return map;
}
