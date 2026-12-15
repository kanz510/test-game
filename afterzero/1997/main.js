import * as T from '../three.js';
import { Campaign, fresh, heading, turnDiff, limit, trace, heightScale } from './campaign.js?hu97=1';
import { chapters } from './districts.js?hu97=1';
import { distance } from './paths.js?hu97=1';
import { gameView, loadArt } from './view.js?hu97=1';
import { soundscape } from './sound.js?hu97=1';

const $ = (id) => document.getElementById(id);
const key = 'afterzero.hue.1997';
function read(field, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key + field)) ?? fallback;
  } catch {
    return fallback;
  }
}
function write(field, value) {
  try {
    localStorage.setItem(key + field, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
let saved = read('.save', null);
if (!saved || !chapters[saved.level] || !(saved.hp > 0)) saved = null;
let prefs = read('.prefs', { quality: 2, sensitivity: 1, muted: false });
let modern = read('.vincom', false);
let game,
  view,
  renderer,
  mode = 'home',
  hardware = 1,
  last = 0,
  frameCount = 0,
  perfTime = 0;
let tipEnd = 0,
  subEnd = 0,
  cutEnd = 0,
  torch = false,
  aiming = false;
const buttons = new Set(),
  pointers = new Map(),
  vector = new T.Vector3();
const sound = soundscape((who, line, duration) => {
  $('subtitle').firstElementChild.textContent = who;
  $('subtitle').lastElementChild.textContent = line;
  subEnd = performance.now() + duration * 1000;
});

function icon(id, draw) {
  const c = $(id).querySelector('canvas');
  c.width = c.height = 96;
  const ctx = c.getContext('2d');
  ctx.scale(4, 4);
  ctx.lineJoin = ctx.lineCap = 'round';
  ctx.strokeStyle = '#fff8e4';
  ctx.lineWidth = 1.85;
  const ring = (r, x = 12, y = 12) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
  };
  const line = (s) => ctx.stroke(new Path2D(s));
  draw(ring, line);
}
icon('pause', (_, line) => line('M8 5V19 M16 5V19'));
icon('settings', (ring, line) => {
  ring(7);
  ring(2.5);
  line('M12 2V5 M12 19V22 M2 12H5 M19 12H22 M5 5L7 7 M17 17L19 19 M5 19L7 17 M17 7L19 5');
});
icon('fire', (ring, line) => {
  ring(8);
  ring(1.5);
  line('M12 1V6 M12 18V23 M1 12H6 M18 12H23');
});
icon('aim', (ring, line) => {
  ring(5);
  line('M3 8V3H8 M16 3H21V8 M21 16V21H16 M8 21H3V16');
});
icon('heal', (_, line) => line('M9 4H15V9H20V15H15V20H9V15H4V9H9Z'));
icon('reload', (_, line) => line('M19.5 10A8 8 0 1 0 18.5 17 M20 4V10H14'));
icon('torch', (_, line) => line('M6 4H18V8L15 12V21H9V12L6 8Z M6 8H18 M12 14V16'));
icon('shove', (_, line) =>
  line(
    'M5 14V6Q6 4 8 6V12V4Q10 2 11 4V12V3Q13 1 14 3V12V5Q17 3 17 6V14L20 11Q23 11 21 14L17 20Q12 24 7 20L3 15Q2 12 5 14Z',
  ),
);
function volume() {
  sound.setMute(prefs.muted);
  icon('audio', (_, line) => {
    line('M3 9H7L12 5V19L7 15H3Z');
    line(prefs.muted ? 'M16 9L22 15 M22 9L16 15' : 'M16 8Q20 12 16 16 M19 5Q26 12 19 19');
  });
}
volume();
function era() {
  $('era').textContent = modern ? 'Ngã Sáu · Vincom' : 'Ngã Sáu · 1997';
  $('era').setAttribute('aria-pressed', modern);
}
$('era').onclick = () => {
  modern = !modern;
  write('.vincom', modern);
  era();
};
era();
function showTitle() {
  mode = 'home';
  $('home').hidden = false;
  $('game').hidden = $('panel').hidden = true;
  $('start').textContent = saved ? 'Tiếp tục' : 'Bắt đầu';
  $('restart').hidden = !saved;
  $('saveLabel').textContent = saved ? 'Đã lưu  /  ' + chapters[saved.level][0] : '';
  clear();
  sound.pause();
}
function panel(title, description, actions, settings = false) {
  if (mode === 'play') clear();
  mode = 'panel';
  $('panel').hidden = false;
  $('panel').querySelector('h2').textContent = title;
  $('console').hidden = true;
  $('message').textContent = description;
  $('prefs').hidden = !settings;
  $('actions').replaceChildren();
  for (const [name, fn] of actions) {
    const b = document.createElement('button');
    b.textContent = name;
    if (!$('actions').childElementCount) b.className = 'gold';
    b.onclick = fn;
    $('actions').append(b);
  }
}
function resize() {
  view?.resize(innerWidth, innerHeight, prefs.quality, hardware);
}
function options(back) {
  $('quality').value = prefs.quality;
  $('sensitivity').value = prefs.sensitivity;
  $('volume').checked = !prefs.muted;
  panel(
    'Cài đặt',
    '',
    [
      [
        'Lưu',
        () => {
          prefs = {
            quality: Number($('quality').value),
            sensitivity: Number($('sensitivity').value),
            muted: !$('volume').checked,
          };
          write('.prefs', prefs);
          hardware = 1;
          volume();
          resize();
          back();
        },
      ],
      ['Quay lại', back],
    ],
    true,
  );
}
function instructions(back) {
  const phone =
    'Kéo bên trái để đi, kéo hết cỡ về trước để chạy. Vuốt bên phải để nhìn. Giữ nút bắn và rê để chỉnh hướng. Dùng bàn tay để đẩy đám đông, dấu cộng để hồi máu.';
  const desktop =
    'W A S D để đi, Shift để chạy. Kéo chuột để nhìn, giữ chuột trái hoặc Space để bắn. Q đẩy, R nạp, F đèn pin, H hồi máu, E tương tác, Esc tạm dừng.';
  panel(
    'Cách chơi',
    (matchMedia('(pointer: coarse)').matches ? phone : desktop) +
      '\n\nTheo hình thoi vàng. Tiến lại gần để lục đồ, mở cửa. Mỗi chặng có điểm lưu.\nNút Ngã Sáu ở menu cho phép thay nhà bách hóa bằng Vincom hiện đại.',
    [['Đã hiểu', back]],
  );
}
function pause() {
  if (!game || game.mode !== 'play') return;
  sound.pause();
  panel('Tạm dừng', chapters[game.level.id][0] + '  /  ' + game.target, [
    ['Tiếp tục', resume],
    ['Cài đặt', () => options(pause)],
    ['Cách chơi', () => instructions(pause)],
    ['Menu', showTitle],
  ]);
}
function resume() {
  if (innerHeight > innerWidth) return;
  mode = 'play';
  $('panel').hidden = true;
  sound.resume();
  last = performance.now();
  perfTime = frameCount = 0;
}
function notify(msg) {
  $('tip').textContent = msg;
  tipEnd = performance.now() + 2250;
}
function event(type, value) {
  switch (type) {
    case 'enter': {
      sound.reset();
      clear();
      aiming = false;
      torch = value.level >= 2;
      $('labels').replaceChildren();
      subEnd = 0;
      const [title, time] = chapters[value.level];
      $('cut').firstElementChild.textContent = 'Huế • ' + time + ' • 1997';
      $('cut').lastElementChild.textContent = title;
      $('cut').hidden = false;
      delete $('cut').dataset.shown;
      $('cut').style.opacity = 1;
      cutEnd = performance.now() + 1400;
      tipEnd = 0;
      saved = value;
      if (!write('.save', value)) notify('Chỉ lưu trong lượt chơi này');
      break;
    }
    case 'save':
      saved = value;
      if (!write('.save', value)) notify('Chỉ lưu trong lượt chơi này');
      break;
    case 'sound':
      sound.fx(value);
      break;
    case 'line':
      sound.talk(value);
      break;
    case 'aside':
      sound.talk(value, true);
      break;
    case 'tip':
      notify(value);
      break;
    case 'won': {
      saved = null;
      write('.save', null);

      const minutes = Math.floor(game.time / 60),
        seconds = Math.floor(game.time % 60);
      panel(
        'Thoát khỏi Huế',
        game.kills +
          ' xác sống  •  ' +
          minutes +
          ' phút ' +
          seconds +
          ' giây\n\n“Đã đón được người sống sót. Rời Huế.”',
        [
          ['Về menu', showTitle],
          ['Chơi lại', () => start(fresh())],
        ],
      );
      break;
    }
    case 'lost':
      sound.pause();
      panel('Đã gục ngã', 'Điểm lưu gần nhất · ' + chapters[saved.level][0], [
        ['Thử lại', () => start(saved)],
        ['Về menu', showTitle],
      ]);
      break;
  }
}
async function start(snapshot) {
  if (mode === 'loading') return;
  sound.init();
  panel('Huế 1997', 'Đang vào ' + chapters[snapshot.level][0] + '…', []);
  mode = 'loading';
  try {
    if (!view) {
      const canvas = $('world');
      const gl = canvas.getContext('webgl2', {
        alpha: false,
        antialias: false,
        stencil: false,
        powerPreference: 'high-performance',
      });
      if (gl) renderer = new T.WebGLRenderer({ canvas, context: gl });
      else {
        const { Software } = await import('./software.js?hu97=1');
        renderer = new Software(canvas);
      }
      const [art] = await Promise.all([loadArt(), document.fonts.load('24px az'), sound.prepare()]);
      view = gameView(renderer, art);
      resize();
    }
    game = new Campaign(snapshot, event, Math.random, modern);
    $('home').hidden = true;
    $('game').hidden = false;
    resume();
    if (innerHeight > innerWidth) pause();
  } catch (error) {
    sound.pause();
    panel('Chưa tải được màn chơi', error.message, [
      ['Tải lại', () => location.reload()],
      ['Quay lại', showTitle],
    ]);
  }
}
$('start').onclick = () => start(saved || fresh());
$('restart').onclick = () =>
  panel('Bắt đầu lại?', 'Tiến độ đang lưu sẽ được thay bằng chuyến đi mới.', [
    ['Bắt đầu', () => start(fresh())],
    ['Hủy', showTitle],
  ]);
$('settings').onclick = () => options(showTitle);
$('guide').onclick = () => instructions(showTitle);
$('audio').onclick = () => {
  prefs.muted = !prefs.muted;
  write('.prefs', prefs);
  volume();
};
$('pause').onclick = pause;

let joyX = 0,
  joyY = 0;
const stick = $('joystick'),
  knob = stick.firstElementChild;
function resetStick() {
  joyX = joyY = 0;
  knob.style.transform = 'none';
  stick.style.translate = '';
}
function clear() {
  buttons.clear();
  pointers.clear();
  resetStick();
  $('fire').classList.remove('held');
}
// Inspection pauses the single-player simulation.
function interact() {
  const task = game.action?.goal;
  if (!task || !['power', 'finale'].includes(task.effect)) {
    game.use();
    return;
  }
  const power = task.effect === 'power';
  let ready = false;
  const submit = () => {
    if (!ready) return;
    resume();
    if (game.goal === task) game.use();
  };
  panel(
    power ? 'Tủ điện dự phòng' : 'Đài cứu hộ',
    power
      ? 'Bật sáng cả bốn đèn. Mỗi công tắc đổi trạng thái của nó và đèn ngay bên cạnh.'
      : 'Dò đài sông Hương theo vạch sóng. Khi nghe rõ tín hiệu, gọi trạm để báo vị trí.',
    [
      [power ? 'Cấp điện' : 'Gọi trạm', submit],
      ['Trở lại', resume],
    ],
  );
  $('console').hidden = false;
  $('receiver').hidden = power;
  $('switches').hidden = !power;
  const confirm = $('actions').firstElementChild;
  function update(ok) {
    ready = ok;
    confirm.disabled = !ok;
    confirm.style.opacity = ok ? '1' : '.45';
    if (ok) sound.fx('item');
  }
  if (power) {
    const row = $('switches'),
      bits = (game.circuit ??= [false, true, true, false]);
    row.replaceChildren();
    const reflect = () => {
      for (let i = 0; i < bits.length; i++) row.children[i].setAttribute('aria-pressed', bits[i]);
      update(bits.every(Boolean));
    };
    bits.forEach((_, i) => {
      const b = document.createElement('button');
      b.textContent = String.fromCharCode(65 + i);
      b.onclick = () => {
        for (let j = 0; j < 4; j++) if (Math.abs(i - j) <= 1) bits[j] = !bits[j];
        sound.fx('reload');
        reflect();
      };
      row.append(b);
    });
    reflect();
  } else {
    const dial = $('receiver').querySelector('input');
    const station = (game.station ??= 936 + Math.floor(Math.random() * 112));
    dial.value = game.dial ?? 883;
    function tune() {
      game.dial = Number(dial.value);
      const error = Math.abs(game.dial - station);
      const bars = limit(Math.round(8 - error / 8), 0, 7);
      $('receiver').querySelector('output').textContent =
        (game.dial / 10).toFixed(1) +
        ' MHz   ' +
        (error <= 3 ? 'SÔNG HƯƠNG' : '▮'.repeat(bars) + '▯'.repeat(8 - bars));
      update(error <= 3);
      if (error > 3 && error < 60 && game.dial % 4 === 0) sound.fx('tick');
    }
    dial.oninput = tune;
    tune();
  }
}
const acts = {
  torch: () => (torch = !torch),
  use: interact,
  heal: () => game.heal(),
  reload: () => game.reload(),
  shove: () => game.push(),
  aim: () => {
    game.aiming = aiming = !aiming;
  },
};
for (const [id, fn] of Object.entries(acts))
  $(id).onclick = () => {
    if (mode === 'play') fn();
  };
const keys = { KeyE: 'use', KeyH: 'heal', KeyF: 'torch', KeyR: 'reload', KeyQ: 'shove', KeyC: 'aim' };
window.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  if (e.code === 'Escape' && mode === 'play') {
    pause();
    return;
  }
  if (mode !== 'play') return;
  e.preventDefault();
  buttons.add(e.code);
  if (keys[e.code]) acts[keys[e.code]]();
});
window.addEventListener('keyup', (e) => buttons.delete(e.code));
function drag(viewX, viewY) {
  const factor = (prefs.sensitivity * (aiming ? 1.1 : 2.1)) / Math.max(330, innerHeight);
  game.player.yaw += viewX * factor;
  game.pitch = limit(game.pitch - viewY * factor, -1.02, 1.13);
}
for (const name of ['look', 'joystick', 'fire']) {
  const button = $(name);
  button.onpointerdown = (e) => {
    if (mode !== 'play') return;
    e.preventDefault();
    const mouse = e.pointerType === 'mouse';
    let role = name;
    if (name === 'look' && !mouse && e.clientX < innerWidth * 0.4) role = 'joystick';
    if (name === 'look' && mouse) role = e.button === 2 ? 'look' : 'fire';
    const p = { role, x: e.clientX, y: e.clientY };
    if (role === 'joystick') {
      resetStick();
      const b = stick.getBoundingClientRect();
      if (name === role) {
        p.x = b.left + b.width / 2;
        p.y = b.top + b.height / 2;
      } else stick.style.translate = p.x - b.left - b.width / 2 + 'px ' + (p.y - b.top - b.height / 2) + 'px';
    }
    pointers.set(e.pointerId, p);
    button.setPointerCapture(e.pointerId);
    if (role === 'fire') {
      $('fire').classList.add('held');
      game.fire();
    }
    if (role === 'joystick') button.onpointermove(e);
  };
  button.onpointermove = (e) => {
    const p = pointers.get(e.pointerId);
    if (!p || mode !== 'play') return;
    const dx = e.clientX - p.x,
      dy = e.clientY - p.y;
    if (p.role === 'joystick') {
      const r = stick.offsetWidth * 0.41,
        s = Math.max(r, Math.hypot(dx, dy));
      joyX = dx / s;
      joyY = -dy / s;
      knob.style.transform = 'translate(' + joyX * r + 'px,' + -joyY * r + 'px)';
    } else {
      drag(dx, dy);
      p.x = e.clientX;
      p.y = e.clientY;
    }
  };
  button.onlostpointercapture =
    button.onpointercancel =
    button.onpointerup =
      (e) => {
        const p = pointers.get(e.pointerId);
        if (p?.role === 'joystick') resetStick();
        if (p?.role === 'fire') $('fire').classList.remove('held');
        pointers.delete(e.pointerId);
      };
}
window.addEventListener('contextmenu', (e) => e.preventDefault());
window.addEventListener('resize', () => {
  if (innerHeight > innerWidth && mode === 'play') pause();
  resize();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && mode === 'play') pause();
});
window.addEventListener('blur', () => {
  if (mode === 'play') pause();
});
$('world').addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  sound.pause();
  panel('Đồ họa bị gián đoạn', 'Tiếp tục từ điểm lưu gần nhất.', [['Tải lại', () => location.reload()]]);
});
function control() {
  const pressed = (code) => Number(buttons.has(code));
  return {
    side: joyX + pressed('KeyD') - pressed('KeyA'),
    forward: joyY + pressed('KeyW') - pressed('KeyS'),
    run: joyY > 0.92 || pressed('ShiftLeft') || pressed('ShiftRight'),
    fire: pressed('Space') || [...pointers.values()].some((p) => p.role === 'fire'),
  };
}
function text(el, s) {
  if (el.textContent !== s) el.textContent = s;
}
function put(el, x, y) {
  el.style.left = x + '%';
  el.style.top = y + '%';
}
function hud(now) {
  const p = game.player,
    nav = game.nav;
  text($('area'), game.area || chapters[game.level.id][0]);
  text($('objective'), game.target);
  text($('health').querySelector('strong'), String(Math.ceil(p.hp)));
  $('health').querySelector('em').style.width = p.hp + '%';
  $('health').style.color = p.hp < 35 ? '#ff8658' : '#c3ead8';
  $('wound').style.opacity = Math.min(0.86, p.hurt * 2 + (p.hp < 34 ? 0.24 : 0));
  $('sight').classList.toggle('hit', game.hit > 0);
  const ammo = game.reloadTime > 0 ? 'Đang nạp…' : game.ammo + ' <small>/ ' + game.reserve + '</small>';
  if ($('ammo').dataset.value !== ammo) {
    $('ammo').dataset.value = ammo;
    $('ammo').innerHTML = ammo;
  }
  text($('heal').lastElementChild, String(game.kits));
  $('aim').classList.toggle('on', aiming);
  $('torch').classList.toggle('on', torch);
  const action = game.action;
  $('use').hidden = !action;
  if (action) text($('use'), action.label);
  enemyLabels();
  drawCompass(now);
  $('sight').classList.toggle('critical', game.hit > 0 && game.critical);
  $('subtitle').hidden = now > subEnd;
  $('tip').hidden = now > tipEnd;
  $('cut').hidden = now > cutEnd + 350;
  $('cut').style.opacity = now < cutEnd ? 1 : 0;
  const goal = game.goal,
    way = $('waypoint');
  way.hidden = !game.ready || !goal || !!action?.goal;
  if (!way.hidden) {
    const q = nav.towards(p, goal) || goal,
      angle = turnDiff(heading(p, q) - p.yaw);
    vector.set(q.x, 1.45, q.z).project(view.cam);
    const off = Math.abs(angle) > 1.25 || Math.abs(vector.x) > 0.84;
    way.className = off ? (angle < 0 ? 'left' : 'right') : '';
    put(way, off ? (angle < 0 ? 9 : 91) : 50 + 48 * vector.x, off ? 41 : limit(33 - 33 * vector.y, 26, 53));
    text(way.lastElementChild, Math.ceil(distance(p, goal)) + ' m');
  }
}
const typeNames = {
  boss: 'Gã Khổng Lồ',
  brute: 'Hộ pháp',
  spit: 'Phun độc',
  scream: 'Gào thét',
  grab: 'Bám giữ',
};
function enemyLabels() {
  const root = $('labels'),
    p = game.player;
  const target = trace(game)?.e;
  let index = 0;
  function slot(kind) {
    let el = root.children[index++];
    if (!el) {
      el = document.createElement('div');
      root.append(el);
    }
    el.hidden = false;
    if (el.className !== kind) {
      el.className = kind;
      el.style.opacity = '';
      if (kind === 'hpTag') el.innerHTML = '<span></span><i><b></b></i>';
      else el.replaceChildren();
    }
    return el;
  }
  for (const e of game.enemies) {
    if (e !== target && !(e.reveal > 0)) continue;
    if (!e.hp && e.dead < 1.55) continue;
    const h = heightScale(e.type);
    if (!game.nav.visible(p, e, game.eyeHeight, 1.51 * h)) continue;
    vector.set(e.x, h * 1.95 + 0.23, e.z).project(view.cam);
    if (vector.z > 1 || vector.z < 0 || Math.abs(vector.x) > 1 || vector.y < -0.96) continue;
    const row = slot('hpTag');
    text(row.firstChild, (typeNames[e.type] ? typeNames[e.type] + '  ' : '') + e.hp + ' / ' + e.max);
    row.lastChild.firstChild.style.width = (100 * e.hp) / e.max + '%';
    put(row, 50 + 50 * vector.x, limit(50 - 50 * vector.y, 23, 88));
  }
  for (const hit of game.hits) {
    vector.set(hit.x, hit.y, hit.z).project(view.cam);
    if (vector.z > 1 || vector.z < 0 || Math.abs(vector.x) > 1) continue;
    const el = slot(hit.zone === 'head' ? 'loss fatal' : 'loss');
    text(el, '−' + hit.loss + (hit.zone === 'head' ? '  ĐẦU' : ''));
    const life = hit.age / 0.78;
    put(
      el,
      50 + 50 * vector.x + (hit.seed % 2 ? 1 : -1) * (3.1 + 3 * life),
      50 - 50 * vector.y - 3 - 14 * life,
    );
    el.style.opacity = limit(1.9 - life * 2, 0, 1);
  }
  while (index < root.children.length) root.children[index++].hidden = true;
}
const dial = $('compass').getContext('2d');
let lastDraw = -Infinity;
function drawCompass(now) {
  if (now - lastDraw < 66) return;
  lastDraw = now;
  const ctx = dial,
    p = game.player,
    level = game.level;
  const radius = level.route ? 64 : level.id === 2 ? 70 : 33;
  ctx.clearRect(0, 0, 220, 220);
  ctx.save();
  ctx.translate(110, 110);
  ctx.rotate(-p.yaw);
  ctx.scale(106 / radius, 106 / radius);
  ctx.translate(-p.x, -p.z);
  ctx.fillStyle = '#65888c88';
  for (const r of level.floors) {
    if (!r.road) ctx.fillRect(r.x, r.z, r.w, r.d);
  }
  function stroke(points, width, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    for (let [x, z] of points) ctx.lineTo(x, z);
    ctx.stroke();
  }
  const road = level.route;
  if (road) {
    for (const [x, z, a] of road.junctions)
      stroke(
        [
          [x, z],
          [x + Math.sin(a) * 48, z + Math.cos(a) * 48],
        ],
        6,
        '#728c918c',
      );
    stroke(road.nodes, road.key === 'hanoi' ? 12 : road.width, '#859f9f');
    if (road.south) stroke(road.south, 12, '#859f9f');
  }
  ctx.fillStyle = '#08151ccc';
  for (const b of level.solids)
    if (!b.open && Math.abs(p.z - b.z) < radius + 10)
      ctx.fillRect(b.x - b.w / 2, b.z - b.d / 2, Math.max(0.65, b.w), Math.max(0.65, b.d));
  ctx.restore();
  const goal = game.goal;
  if (goal && game.ready) {
    const angle = heading(p, goal) - p.yaw,
      len = Math.min(92, (distance(p, goal) * 106) / radius);
    ctx.beginPath();
    ctx.arc(110 + len * Math.sin(angle), 110 - len * Math.cos(angle), 8, 0, Math.PI * 2);
    ctx.fillStyle = '#ffc360';
    ctx.fill();
  }
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.moveTo(110, 91);
  ctx.lineTo(124, 128);
  ctx.lineTo(110, 122);
  ctx.lineTo(96, 128);
  ctx.closePath();
  ctx.fill();
}
function loop(now) {
  requestAnimationFrame(loop);
  if (mode !== 'play') {
    last = now;
    return;
  }
  const delta = Math.max(0, now - last);
  if (delta < 7) return;
  last = now;
  if (cutEnd > now) {
    if (!$('cut').dataset.shown) {
      view.render(game, false, false, torch);
      $('cut').dataset.shown = '1';
    }
    hud(now);
    return;
  }
  const input = control(),
    moving = Math.abs(input.forward) + Math.abs(input.side) > 0.1;
  let budget = Math.min(renderer.software ? 0.18 : 0.1, delta / 1000);
  game.player.yaw +=
    ((buttons.has('ArrowRight') ? 1 : 0) - (buttons.has('ArrowLeft') ? 1 : 0)) * budget * 2.3;
  while (budget > 0 && game.mode === 'play') {
    const dt = Math.min(budget, 1 / 60);
    game.update(dt, input);
    if (cutEnd > now) break;
    budget -= dt;
  }
  if (mode !== 'play') return;
  view.render(game, moving, aiming, torch);
  hud(now);
  sound.update(game, moving);
  frameCount++;
  perfTime += delta;
  if (perfTime >= 2700) {
    const fps = (frameCount * 1000) / perfTime;
    const newScale = limit(hardware + (fps < 26 ? -0.1 : fps > 48 ? 0.04 : 0), 0.6, 1);
    if (!renderer.software && Math.abs(newScale - hardware) > 0.01) {
      hardware = newScale;
      resize();
    }
    frameCount = perfTime = 0;
  }
}
showTitle();
requestAnimationFrame(loop);
