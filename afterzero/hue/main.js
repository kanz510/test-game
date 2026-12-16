import { infectedPreview } from './special-preview.js?day=32';
import { lens } from './lens.js?day=23';
import { Software } from '../1997/software.js?day=3';
import * as T from '../three.js';
import { heading, turnDiff, limit, trace, heightScale } from '../1997/campaign.js?morning=32';
import { distance } from '../1997/paths.js?hu97=1';
import { soundscape } from '../1997/sound.js?day=21';
import { soundtrack, direction } from './score.js?day=7';
import { Crossing, views } from './route.js?day=32';
import { activeWeapon, formatWeaponHud } from './weapons.js?day=30';
import { gameView, loadArt } from './view.js?day=32';
import { createTouchController, createFramePacer } from './touch-control.js?day=27';
const $ = (id) => document.getElementById(id);
const key = 'afterzero.hue.day';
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
let prefs = read('.prefs', { quality: 1, sensitivity: 1, muted: false });

let game,
  view,
  renderer,
  mode = 'home',
  hardware = 1,
  last = 0,
  frameCount = 0,
  perfTime = 0;
let tipEnd = 0,
  subEnd = 0;
const buttons = new Set(),
  vector = new T.Vector3();
prefs.music ??= 56;
const score = soundtrack();
const sound = soundscape((who, line, duration) => {
  $('subtitle').firstElementChild.textContent = who;
  $('subtitle').lastElementChild.textContent = line;
  subEnd = performance.now() + duration * 1000;
}, score);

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
icon('jump', (_, line) => line('M4 12L12 4L20 12M12 4V18M5 21H19'));
icon('heal', (_, line) => line('M9 4H15V9H20V15H15V20H9V15H4V9H9Z'));
icon('reload', (_, line) => line('M19.5 10A8 8 0 1 0 18.5 17 M20 4V10H14'));
icon('weapon', (_, line) => line('M4 8H19L15 4 M20 16H5L9 20'));
icon('places', (ring, line) => {
  ring(3, 12, 10);
  line('M20 10C20 15 12 22 12 22S4 15 4 10a8 8 0 0 1 16 0Z');
});
icon('shove', (_, line) =>
  line(
    'M5 14V6Q6 4 8 6V12V4Q10 2 11 4V12V3Q13 1 14 3V12V5Q17 3 17 6V14L20 11Q23 11 21 14L17 20Q12 24 7 20L3 15Q2 12 5 14Z',
  ),
);
function volume() {
  sound.setMute(prefs.muted);
  score.setVolume(prefs.music / 100, prefs.muted);
  icon('audio', (_, line) => {
    line('M3 9H7L12 5V19L7 15H3Z');
    line(prefs.muted ? 'M16 9L22 15 M22 9L16 15' : 'M16 8Q20 12 16 16 M19 5Q26 12 19 19');
  });
}
volume();
function panel(title, description, actions, settings = false) {
  if (mode === 'play') clear();
  mode = 'panel';
  $('panel').hidden = false;
  $('panel').querySelector('h2').textContent = title;
  $('actions').className = '';
  $('message').textContent = description;
  $('prefs').hidden = !settings;
  $('listening').hidden = true;
  $('actions').replaceChildren();
  for (const [name, fn] of actions) {
    const b = document.createElement('button');
    b.textContent = name;
    if (!$('actions').childElementCount) b.className = 'gold';
    b.onclick = fn;
    $('actions').append(b);
  }
}
// Coalesce viewport changes and apply them just before the next draw.
let pendingResize = false;
function resize() {
  if (!view || contextLost || innerWidth < innerHeight || innerHeight <= 0) return;
  stickHome = null;
  view.resize(innerWidth, innerHeight, renderer.software ? 0 : prefs.quality, hardware);
  pendingResize = false;
}

let chosen = -1,
  audition = 0;
const clips = [$('calm'), $('danger')];
function showLevels() {
  $('mixLevel').value = $('musicLevel').value = prefs.music;
  $('mixNumber').textContent = $('musicNumber').textContent = prefs.music + '%';
}
function endPreview() {
  audition++;
  chosen = -1;
  score.stop();
  sound.pause();
  for (const btn of clips) btn.setAttribute('aria-pressed', 'false');
}
async function listen(index) {
  const version = ++audition;
  chosen = index;
  for (let i = 0; i < clips.length; i++) clips[i].setAttribute('aria-pressed', String(i === index));
  if (prefs.muted || !prefs.music) {
    $('trackState').textContent = prefs.muted ? 'Âm thanh đang tắt' : 'Kéo thanh âm lượng để nghe thử';
    return;
  }
  sound.init();
  $('trackState').textContent = 'Đang tải nhạc…';
  const ok = await score.preview(index);
  if (version !== audition) return;
  $('trackState').textContent = ok
    ? index
      ? 'Trống và dây trầm khi bị vây'
      : 'Đàn tranh và sáo khi qua cầu'
    : 'Chưa tải được nhạc. Mở lại để thử tiếp.';
}
function musicPanel() {
  const actions = [
    [
      'Xong',
      () => {
        endPreview();
        showTitle();
      },
    ],
  ];
  if (prefs.muted)
    actions.push([
      'Bật âm thanh',
      () => {
        prefs.muted = false;
        write('.prefs', prefs);
        volume();
        $('actions').lastElementChild.remove();
        listen(Math.max(0, chosen));
      },
    ]);
  panel('Nhạc nền', '', actions);
  $('listening').hidden = false;
  showLevels();
  listen(0);
}
$('music').onclick = musicPanel;
clips.forEach(
  (btn, i) =>
    (btn.onclick = () => {
      if (chosen === i) {
        endPreview();
        $('trackState').textContent = 'Chọn một bản để nghe thử';
      } else listen(i);
    }),
);
$('mixLevel').oninput = () => {
  const silent = prefs.music === 0;
  prefs.music = Number($('mixLevel').value);
  score.setVolume(prefs.music / 100, prefs.muted);
  $('mixNumber').textContent = prefs.music + '%';
  if (chosen >= 0 && (silent || !prefs.music)) listen(chosen);
};
$('mixLevel').onchange = () => write('.prefs', prefs);
$('musicLevel').oninput = () => {
  $('musicNumber').textContent = $('musicLevel').value + '%';
};

function options(back) {
  showLevels();
  $('counter').checked = !!prefs.counter;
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
          const changed = Number($('quality').value) !== prefs.quality;
          prefs = {
            quality: Number($('quality').value),
            sensitivity: Number($('sensitivity').value),
            music: Number($('musicLevel').value),
            muted: !$('volume').checked,
            counter: $('counter').checked,
          };
          write('.prefs', prefs);
          volume();
          if (changed) {
            autoLite = false;
            if (game && !$('game').hidden) selectGraphics();
          }
          back();
        },
      ],
      ['Quay lại', back],
    ],
    true,
  );
}

function showTitle() {
  mode = 'home';
  $('menuRate').hidden = !prefs.counter;
  menuElapsed = menuFrames = 0;
  $('home').hidden = false;
  $('game').hidden = $('panel').hidden = true;
  score.stop();
  clear();
  sound.pause();
}
function instructions(back) {
  const mobile = matchMedia('(pointer: coarse)').matches;
  const move = mobile
    ? 'Kéo bên trái để đi, kéo hết cỡ về trước để chạy. Vuốt bên phải để nhìn. Giữ nút bắn và rê để chỉnh hướng. Chạm nút đổi súng để chuyển M4A1 / M870 / M9.'
    : 'WASD để đi, Shift để chạy, kéo chuột để nhìn. Chuột trái để bắn, 1/2/3 hoặc Tab đổi súng, E lấy đồ, R nạp, H hồi máu, Q đẩy, C ngắm, Esc tạm dừng.';
  panel(
    'Cách chơi',
    move +
      '\n\nSinh tồn · Lấy tiếp tế cạnh xe đỏ, vào Morin, lục quầy rồi thoát qua sân vườn. Phòng ăn bên phải có thêm đạn.\nCả tuyến · Từ đầu cầu Bắc tới ngã tư Lê Lợi – Hùng Vương.\nDạo phố · Chọn Đổi điểm để đến một trong năm góc nhìn. Chạm biểu tượng con mắt để ẩn nút.',
    [['Đã hiểu', back]],
  );
}
function pause() {
  if (!game || game.mode !== 'play') return;
  sound.pause();
  panel('Tạm dừng', game.preview ? game.preview.title : game.explore ? 'Dạo phố  /  ' + game.area : game.target, [
    ['Tiếp tục', resume],
    ['Cài đặt', () => options(pause)],
    ['Cách chơi', () => instructions(pause)],
    ['Về menu', showTitle],
  ]);
}
function resume() {
  if (innerHeight > innerWidth || document.hidden) {
    pause();
    return;
  }
  mode = 'play';
  $('panel').hidden = true;
  $('rate').hidden = !prefs.counter;
  sound.resume();
  last = performance.now();
  pacer.reset(last);
  perfTime = frameCount = 0;
}
function notify(msg) {
  $('tip').textContent = msg;
  tipEnd = performance.now() + 2250;
}
function event(type, value) {
  switch (type) {
    case 'enter':
      if (mode !== 'play') sound.reset();
      else sound.changeRoom();
      clear();
      $('labels').replaceChildren();
      subEnd = tipEnd = 0;
      break;
    case 'warning':
      sound.warning(direction(game.player, value).pan);
      break;
    case 'sound':
      sound.fx(value);
      break;
    case 'line':
      if (value !== 'outro') sound.talk(value);
      break;
    case 'aside':
      sound.talk(value, true);
      break;
    case 'tip':
      notify(value);
      break;
    case 'won':
      sound.pause();
      panel(
        game.morinRun ? 'Đã thoát khỏi Morin' : 'Đã qua cầu',
        (game.morinRun ? 'Cầu Trường Tiền – Morin\n' : 'Ngã tư Lê Lợi – Hùng Vương\n') +
          game.kills +
          ' xác sống  ·  ' +
          Math.floor(game.time / 60) +
          ' phút ' +
          Math.floor(game.time % 60) +
          ' giây',
        [
          ['Chơi lại', () => start(false, game.morinRun, hotelLink && game.morinRun)],
          [game.morinRun ? 'Cả tuyến' : 'Nhịp cầu cuối', () => start(false, !game.morinRun)],
          ['Về menu', showTitle],
        ],
      );
      break;
    case 'lost':
      sound.pause();
      panel('Đã gục ngã', game.area + '  ·  ' + game.kills + ' xác sống', [
        [game.level.hotel ? 'Thử lại từ sảnh' : 'Thử lại', () => start(false, game.morinRun, game.arrival)],
        ['Về menu', showTitle],
      ]);
  }
}
function cleanUI(enabled) {
  $('game').classList.toggle('clean', enabled);
  $('clean').setAttribute('aria-label', enabled ? 'Hiện giao diện' : 'Ẩn giao diện');
  icon('clean', (ring, line) => {
    line('M2 12 Q12 -2 22 12 Q12 26 2 12 Z');
    ring(3.1);
    if (enabled) line('M3 3L21 21');
  });
}
function showModel(bike) {
  game.bike = bike;
  Object.assign(game.player, bike ? { x: 0.5, z: 31, yaw: 1.59 } : { x: 0, z: 83.45, yaw: 0 });
  game.pitch = bike ? -0.44 : -0.09;
  $('places').lastChild.textContent = bike ? 'Zombie' : 'Xe máy';
}
function places() {
  if (game.portrait || game.displayProp || game.preview) {
    start(false, true);
    return;
  }
  if (game.compare) return showModel(!game.bike);
  if (!game.explore || mode !== 'play') return;
  sound.pause();
  const stops = views.map(({ name }, i) => [
    name,
    () => {
      game.visit(i);
      resume();
      notify(name);
    },
  ]);
  panel('Đổi điểm', '', [...stops, ['Quay lại', resume]]);
  $('actions').className = 'stops';
}
function paintLoading() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}
let art,
  gpu,
  cpu,
  autoLite = false,
  slowWindows = 0,
  menuFps = 0;
function selectGraphics() {
  if (!art || !game) return;
  // Keep one scene per backend. Menus and mode changes never reload textures,
  // restart the simulation or discard the current camera position.
  const wantCPU = prefs.quality === 3 || autoLite;
  if (!wantCPU && gpu === undefined) {
    const canvas = $('world');
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      stencil: false,
      antialias: prefs.quality === 2 || (prefs.quality === 1 && devicePixelRatio > 1.4),
      powerPreference: 'high-performance',
    });
    if (gl) {
      const device = new T.WebGLRenderer({ canvas, context: gl });
      gpu = {
        renderer: device,
        view: gameView(
          device,
          art,
          game.street ?? game.level,
          gl.getParameter(gl.MAX_TEXTURE_SIZE) < 4096 || prefs.quality === 0,
        ),
      };
    } else gpu = null;
  }
  if ((wantCPU || !gpu) && !cpu) {
    const device = new Software($('lite'), true);
    cpu = { renderer: device, view: gameView(device, art, game.street ?? game.level, true) };
  }
  const active = wantCPU || !gpu ? cpu : gpu;
  view = active.view;
  renderer = active.renderer;
  $('lite').hidden = !renderer.software;
  $('world').hidden = !!renderer.software;
  $('rate').textContent = '';
  hardware = 1;
  slowWindows = 0;
  resize();
}
let menuElapsed = 0,
  menuFrames = 0;
function menuMeter(delta) {
  if (delta <= 0 || document.hidden) return;
  menuFrames++;
  menuElapsed += delta;
  if (menuElapsed < 1200) return;
  menuFps = (1000 * menuFrames) / menuElapsed;
  if (prefs.counter) text($('menuRate'), 'Menu · ' + Math.round(menuFps) + ' FPS');
  menuElapsed = menuFrames = 0;
}

let contextLost = false;
async function start(explore, shortRoute = true, hotelStart = false, compare = false) {
  if (mode === 'loading') return;
  sound.init();
  panel('Trường Tiền', 'Đang tải cảnh…', []);
  mode = 'loading';
  try {
    await paintLoading();
    game = new Crossing(explore, event, Math.random, shortRoute);
    if (!art) {
      [art] = await Promise.all([
        loadArt((frac) => {
          $('message').textContent = 'Đang tải cảnh… ' + Math.round(frac * 100) + '%';
        }),
        document.fonts.load('24px az'),
        sound.prepare(),
      ]);
      $('message').textContent = 'Đang dựng ánh nắng trên cầu…';
      await paintLoading();
    }
    selectGraphics();
    if (contextLost) return;
    if (explore) game.visit(2);
    game.compare = compare;
    $('game').classList.toggle('compare', compare);
    $('compare').hidden = !compare;
    $('compare').textContent = 'Xem cũ';
    $('places').lastChild.textContent = 'Đổi điểm';
    game.displayProp = compare && propLink;
    game.portrait = compare && heroLink && !propLink;
    $('gait').hidden = !game.portrait;
    $('gait').textContent = 'Đi bộ';
    if (compare && infectedLink && !game.displayProp && !game.portrait) {
      game.preview = infectedPreview(game, art);
      $('gait').hidden = false;
      $('gait').textContent = 'Cận cảnh';
      $('compare').textContent = 'Mẫu tiếp';
      $('places').lastChild.textContent = 'Sinh tồn';
    } else if (game.displayProp) {
      Object.assign(game.player, { x: 0, z: 84, yaw: 0 });
      game.pitch = -0.1;
      game.turn = 1.05;
      game.tilt = 0.22;
      $('compare').textContent = 'Xem trên tay';
      $('places').lastChild.textContent = 'Sinh tồn';
    } else if (game.portrait) {
      Object.assign(game.player, { x: 0, z: 84.75, yaw: 0 });
      game.pitch = -0.237;
      game.turn = -0.32;
      $('compare').textContent = 'Cận cảnh';
      $('places').lastChild.textContent = 'Sinh tồn';
    } else if (compare) {
      game.time = 2.37;
      for (const [x, z] of [
        [0, 82],
        [-0.87, 81],
        [1, 81.4],
      ]) {
        const actor = game.spawn({ x, z }, 'walker');
        if (actor) {
          actor.yaw = Math.PI;
          actor.phase = 2.22 + Math.abs(x);
        }
      }
      showModel(false);
    }
    if (hotelStart) {
      if (typeof hotelStart === 'object') {
        const { hp, ...stats } = hotelStart;
        Object.assign(game, stats);
        game.player.hp = hp;
      }
      game.enterHotel();
    }
    cleanUI(false);
    $('rate').textContent = '';
    $('game').classList.toggle('walk', explore);
    $('home').hidden = true;
    // Keep the loading panel over the first frame while WebKit compiles the shaders.
    view.render(game);
    await paintLoading();
    if (contextLost) return;
    $('game').hidden = false;
    resume();
    hud(performance.now());
    if (renderer.software && prefs.quality !== 3) notify('Đang dùng đồ họa tối giản');
    last = performance.now();
    pacer.reset(last);
  } catch (error) {
    console.error(error);
    sound.pause();
    panel('Chưa tải được màn chơi', error.message || 'Không tải được dữ liệu cảnh. Kiểm tra lại kết nối.', [
      ['Tải lại', () => location.reload()],
      ['Về menu', showTitle],
    ]);
  }
}
const hotelLink = new URLSearchParams(location.search).has('morin');
const propLink = new URLSearchParams(location.search).has('prop');
const heroLink = new URLSearchParams(location.search).has('hero');
const infectedLink = new URLSearchParams(location.search).has('infected');
const sampleLink = infectedLink || propLink || heroLink || new URLSearchParams(location.search).has('mau');
$('gait').onclick = () => {
  if (game.preview) {
    game.preview.close = !game.preview.close;
    game.preview.camera();
    $('gait').textContent = game.preview.close ? 'Toàn thân' : 'Cận cảnh';
    return;
  }
  game.gait = ((game.gait || 0) + 1) % 3;
  $('gait').textContent = ['Đi bộ', 'Chạy', 'Đứng yên'][game.gait];
};
$('compare').onclick = () => {
  if (game.preview) return game.preview.next();
  if (game.displayProp) {
    game.inHand = !game.inHand;
    $('compare').textContent = game.inHand ? 'Xoay 360°' : 'Xem trên tay';
    return;
  }
  if (game.portrait) {
    game.close = !game.close;
    game.player.z = game.close ? 82.74 : 84.75;
    game.pitch = game.close ? 0.042 : -0.237;
    $('compare').textContent = game.close ? 'Toàn thân' : 'Cận cảnh';
    return;
  }
  game.original = !game.original;
  $('compare').textContent = game.original ? 'Xem mới' : 'Xem cũ';
};
if (propLink) {
  $('start').firstChild.textContent = 'Xem mẫu ';
  document.querySelector('.chapter').lastChild.textContent = 'Đạo cụ Afterzero • Vuốt để xoay';
} else if (heroLink) {
  $('start').firstChild.textContent = 'Xem nhân vật ';
  document.querySelector('.chapter').lastChild.textContent = 'Người sống sót • Vuốt ngang để xoay';
} else if (infectedLink) {
  $('start').firstChild.textContent = 'Xem zombie ';
  document.querySelector('.chapter').lastChild.textContent = '6 zombie đặc biệt • Vuốt ngang để xoay';
} else if (sampleLink) {
  $('start').firstChild.textContent = 'So sánh ';
  document.querySelector('.chapter').lastChild.textContent = 'Zombie Tripo • So sánh với mẫu áo xanh';
} else if (hotelLink) {
  $('start').firstChild.textContent = 'Vào sảnh ';
  document.querySelector('.chapter').lastChild.textContent = 'Tầng trệt Morin • Thoát qua sân vườn';
}
$('start').onclick = () => start(sampleLink, true, hotelLink && !sampleLink, sampleLink);
$('full').onclick = () => start(false, false);
$('walk').onclick = () => start(true);
$('places').onclick = places;
$('clean').onclick = () => cleanUI(!$('game').classList.contains('clean'));
$('settings').onclick = () => options(showTitle);
$('guide').onclick = () => instructions(showTitle);
$('audio').onclick = () => {
  prefs.muted = !prefs.muted;
  write('.prefs', prefs);
  volume();
};
$('pause').onclick = pause;
$('start').disabled = $('full').disabled = $('walk').disabled = false;
$('status').hidden = true;

const stick = $('joystick'),
  knob = stick.firstElementChild;
let stickHome = null;
function getStickCenter() {
  if (!stickHome && stick.offsetWidth > 0 && !stick.style.translate) {
    const b = stick.getBoundingClientRect();
    stickHome = { x: b.left + b.width / 2, y: b.top + b.height / 2 };
  }
  return stickHome;
}
const touch = createTouchController({
  onDrag: (dx, dy) => drag(dx, dy),
  onFireStart: () => game?.fire(),
  onFireState: (held) => $('fire').classList.toggle('held', held),
  onStickMove: (x, y, r) => {
    knob.style.transform = 'translate(' + x * r + 'px,' + -y * r + 'px)';
  },
  onStickReset: () => {
    knob.style.transform = 'none';
    stick.style.translate = '';
  },
  onAimChange: (on) => {
    if (game) game.aiming = on;
    $('aim').classList.toggle('on', on);
    $('aim').classList.toggle('held', on);
  },
});
const pacer = createFramePacer(13.5);
function clear() {
  buttons.clear();
  for (const id of ['jump', 'use', 'heal', 'reload', 'shove', 'weapon']) $(id).classList.remove('held');
  touch.clear();
}
const acts = {
  jump: () => game.jump(),
  use: () => game.use(),
  heal: () => game.heal(),
  reload: () => game.reload(),
  shove: () => game.push(),
  aim: () => touch.toggleAim(),
  weapon: () => game.cycleWeapon(1),
};
// A secondary touch does not reliably synthesize a click on iOS.
for (const [id, fn] of Object.entries(acts)) {
  const button = $(id);
  const activate = () => {
    if (mode === 'play' && !game.explore) fn();
  };
  button.onpointerdown = (e) => {
    if (e.button !== 0 || mode !== 'play' || game.explore) return;
    e.stopPropagation();
    e.preventDefault();
    if (id !== 'aim') button.classList.add('held');
    activate();
  };
  button.onlostpointercapture =
    button.onpointercancel =
    button.onpointerup =
      () => {
        if (id !== 'aim') button.classList.remove('held');
      };
  // Keep keyboard and assistive activation, ignore the click following a press.
  button.onclick = (e) => {
    if (e.detail === 0 && !e.pointerType) activate();
  };
}
const keys = { KeyJ: 'jump', KeyE: 'use', KeyH: 'heal', KeyR: 'reload', KeyQ: 'shove', KeyC: 'aim' };
window.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  if (e.code === 'Escape' && mode === 'panel' && !$('listening').hidden) {
    endPreview();
    showTitle();
    return;
  }
  if (e.code === 'Escape' && mode === 'play') {
    pause();
    return;
  }
  if (mode !== 'play') return;
  e.preventDefault();
  buttons.add(e.code);
  if (game.explore && e.code === 'KeyM') places();
  if (!game.explore) {
    if (keys[e.code]) acts[keys[e.code]]();
    else if (e.code === 'Digit1') game.selectWeapon(1);
    else if (e.code === 'Digit2') game.selectWeapon(2);
    else if (e.code === 'Digit3') game.selectWeapon(3);
    else if (e.code === 'Tab') game.cycleWeapon(1);
  }
});
window.addEventListener('keyup', (e) => buttons.delete(e.code));
function drag(viewX, viewY) {
  const factor = (prefs.sensitivity * (touch.getState().aiming ? 1.1 : 2.1)) / Math.max(330, innerHeight);
  if (game.displayProp && !game.inHand) {
    game.turn += viewX * factor * 2.45;
    game.tilt = limit(game.tilt + viewY * factor * 1.8, -1.48, 1.48);
    return;
  }
  if (game.portrait || game.preview) {
    game.turn += viewX * factor * 2.8;
    return;
  }
  game.player.yaw += viewX * factor;
  game.pitch = limit(game.pitch - viewY * factor, -1.47, 1.13);
}
for (const name of ['look', 'joystick', 'fire']) {
  const button = $(name);
  button.onpointerdown = (e) => {
    if (mode !== 'play') return;
    e.stopPropagation();
    e.preventDefault();
    const home = getStickCenter();
    const res = touch.down({
      pointerId: e.pointerId,
      source: name,
      pointerType: e.pointerType,
      button: e.button,
      x: e.clientX,
      y: e.clientY,
      width: innerWidth,
      compare: game.compare,
      explore: game.explore,
      stickCenter: home,
    });
    if (!res.accepted) return;
    if (res.floating && home) {
      stick.style.translate = res.anchorX - home.x + 'px ' + (res.anchorY - home.y) + 'px';
    }
    try {
      button.setPointerCapture?.(e.pointerId);
    } catch {}
    if (res.role === 'joystick' && name === 'joystick') button.onpointermove(e);
  };
  button.onpointermove = (e) => {
    if (mode !== 'play') return;
    touch.move({
      pointerId: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      radius: (stick.offsetWidth || 120) * 0.41,
    });
  };
  button.onlostpointercapture =
    button.onpointercancel =
    button.onpointerup =
      (e) => touch.up(e.pointerId);
}
window.addEventListener('contextmenu', (e) => e.preventDefault());
window.addEventListener('resize', () => {
  stickHome = null;
  if (innerHeight > innerWidth && mode === 'play') pause();
  if (mode === 'play' || mode === 'panel') pendingResize = true;
  else if (mode === 'loading') resize();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && mode === 'play') pause();
  if (document.hidden && !$('panel').hidden && !$('listening').hidden) {
    endPreview();
    $('trackState').textContent = 'Chọn một bản để nghe thử';
  }
});
window.addEventListener('blur', () => {
  if (mode === 'play') pause();
});
$('world').addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  sound.pause();
  contextLost = true;
  clear();
  panel('Đồ họa bị gián đoạn', 'Chọn đồ họa tối giản để chơi tiếp ngay hoặc tải lại trang.', [
    [
      'Chuyển đồ họa tối giản',
      () => {
        contextLost = false;
        autoLite = true;
        selectGraphics();
        resume();
      },
    ],
    ['Tải lại', () => location.reload()],
  ]);
});
$('world').addEventListener('webglcontextrestored', () => {
  contextLost = false;
  gpu = undefined;
  if (art && game) {
    selectGraphics();
    if (mode === 'panel') resume();
  }
});
function control() {
  const pressed = (code) => Number(buttons.has(code));
  const st = touch.getState();
  return {
    side: st.joyX + pressed('KeyD') - pressed('KeyA'),
    forward: st.joyY + pressed('KeyW') - pressed('KeyS'),
    run: st.joyY > 0.92 || pressed('ShiftLeft') || pressed('ShiftRight'),
    fire: !game.explore && (pressed('Space') || st.firing),
  };
}
function text(el, s) {
  if (el.textContent !== s) el.textContent = s;
}
function put(el, x, y) {
  el.style.left = x + '%';
  el.style.top = y + '%';
}
const updateLens=lens($('game'));
function hud(now) {
  updateLens(game,!renderer.software && prefs.quality>0);
  $('blackout').style.opacity=game.level.dark||0;
  $('lightning').style.opacity=(game.level.lightning||0)*.27;
  const p = game.player,
    nav = game.nav;
  text(
    $('area'),
    game.compare
      ? renderer.software
        ? 'Cần WebGL'
        : game.preview
          ? game.preview.title
          : game.displayProp
            ? art.displayFile && art.displayMap
              ? 'AFTERZERO'
              : 'Thiếu mẫu 3D'
            : game.portrait
              ? 'Người sống sót'
              : game.original
                ? 'Bản cũ'
                : 'Bản mới'
      : game.area || 'Cầu Trường Tiền',
  );
  $('tip').hidden = now > tipEnd;
  if (game.explore) return;
  text($('objective'), game.target);
  text($('health').querySelector('strong'), String(Math.ceil(p.hp)));
  $('health').querySelector('em').style.width = p.hp + '%';
  $('health').style.color = p.hp < 35 ? '#ff8658' : '#c3ead8';
  $('wound').style.opacity = Math.min(0.86, p.hurt * 2 + (p.hp < 34 ? 0.24 : 0));
  const confirm = game.hitConfirm;
  const hitActive = game.hit > 0 || !!confirm;
  $('sight').classList.toggle('hit', hitActive);
  const wHud = game.loadout ? formatWeaponHud(game.loadout) : null;
  const ammo = wHud
    ? '<span class="wname">' + wHud.name + '</span> ' + wHud.ammoHtml
    : game.reloadTime > 0
      ? 'Đang nạp…'
      : game.ammo + ' <small>/ ' + game.reserve + '</small>';
  if ($('ammo').dataset.value !== ammo) {
    $('ammo').dataset.value = ammo;
    $('ammo').innerHTML = ammo;
  }
  if (wHud) {
    text($('weapon').lastElementChild, String(wHud.slot));
    $('weapon').setAttribute('aria-label', 'Đổi vũ khí · ' + wHud.label);
  }
  text($('heal').lastElementChild, String(game.kits));
  $('aim').classList.toggle('on', touch.getState().aiming);

  const action = game.action;
  $('use').hidden = !action;
  if (action) text($('use'), action.label);
  enemyLabels();
  drawCompass(now);
  $('sight').classList.toggle('critical', hitActive && !!(game.critical || confirm?.critical));
  $('sight').classList.toggle('kill', !!confirm?.kill);
  const spreadExtra = game.loadout && activeWeapon(game.loadout).id === 'm870' ? 0.3 : 0;
  const bloom =
    1 +
    spreadExtra +
    Math.min(0.65, p.kick * 6.5) +
    (confirm ? 0.22 * (1 - confirm.age / confirm.life) : 0) -
    (game.aiming ? 0.14 : 0);
  $('sight').style.scale = bloom.toFixed(3);
  $('subtitle').hidden = now > subEnd;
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
  const target = game.aiming ? trace(game)?.e : null;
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
  const radius = level.hotel ? 19 : game.morinRun ? 38 : level.route ? 64 : level.id === 2 ? 70 : 33;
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
    stroke(road.nodes, 9.85, '#859f9f');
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
    if (mode === 'home' && last > 0) menuMeter(now - last);
    last = now;
    pacer.reset(now);
    return;
  }
  const paced = pacer.shouldRender(now);
  if (!paced.render) return;
  const delta = paced.delta;
  last = now;
  const input = control(),
    moving = Math.abs(input.forward) + Math.abs(input.side) > 0.1;
  let budget = Math.min(renderer.software ? 0.18 : 0.1, delta / 1000);
  game.player.yaw +=
    ((buttons.has('ArrowRight') ? 1 : 0) - (buttons.has('ArrowLeft') ? 1 : 0)) * budget * 2.3;
  while (budget > 0 && game.mode === 'play') {
    const dt = Math.min(budget, 1 / 60);
    if (game.preview) game.preview.tick(dt);
    else if (game.portrait) game.time += dt;
    else if (!game.compare) game.update(dt, input);

    budget -= dt;
  }
  if (mode !== 'play') return;
  if (pendingResize) resize();
  view.render(game);
  hud(now);
  sound.update(game, moving);
  frameCount++;
  perfTime += delta;
  if (perfTime >= 1550) {
    const fps = (frameCount * 1000) / perfTime;
    if (prefs.counter) text($('rate'), Math.round(fps) + ' FPS' + (renderer.software ? ' · CPU' : ''));
    // A browser-wide frame cap is not a GPU problem. Compare against the
    // menu before dropping to the optional CPU path. High stays on WebGL.
    const capped = menuFps > 0 && menuFps < 13 && fps >= menuFps * 0.62;
    slowWindows = !capped && menuFps > 15 && fps < 9 && hardware < 0.8 ? slowWindows + 1 : 0;
    if (!game.compare && !renderer.software && prefs.quality !== 2 && slowWindows >= 2) {
      autoLite = true;
      selectGraphics();
      notify('Máy đang chậm · Chuyển sang đồ họa tối giản');
      last = performance.now();
      pacer.reset(last);
      perfTime = frameCount = 0;
      return;
    }
    // Avoid repeatedly reallocating buffers on a capped 30 Hz display.
    // Use a cheaper lighting pass before reducing the number of pixels further.
    const adjustment =
      fps < 20 ? -0.21 : fps < 28 ? -0.115 : fps > 34 && fps < 42 ? -0.055 : fps > 56 ? 0.04 : 0;
    const newScale = capped ? 1 : limit(hardware + adjustment, 0.61, 1);
    if (!renderer.software && Math.abs(newScale - hardware) > 0.01) {
      hardware = newScale;
      pendingResize = true;
    }
    frameCount = perfTime = 0;
  }
}
showTitle();
requestAnimationFrame(loop);
