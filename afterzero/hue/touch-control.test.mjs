import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as T from '../three.js';
import { createTouchController, createFramePacer } from './touch-control.js';
import { district } from './district.js';
import { patinaMap } from './patina.js?day=24';
import { fpsArms } from './fps-arms.js';

function pack(name) {
  const bytes = readFileSync(new URL(name + '.bin', import.meta.url));
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}

test('Simultaneous left joystick + right look multi-touch works without interference', () => {
  const drags = [];
  let stick = [0, 0];
  const tc = createTouchController({
    onDrag: (dx, dy) => drags.push([dx, dy]),
    onStickMove: (x, y) => {
      stick = [x, y];
    },
    onStickReset: () => {
      stick = [0, 0];
    },
  });

  const j = tc.down({
    pointerId: 1,
    source: 'joystick',
    pointerType: 'touch',
    x: 120,
    y: 320,
    width: 932,
    stickCenter: { x: 120, y: 320 },
  });
  assert.equal(j.accepted, true);
  assert.equal(j.role, 'joystick');

  const l = tc.down({
    pointerId: 2,
    source: 'look',
    pointerType: 'touch',
    x: 640,
    y: 210,
    width: 932,
  });
  assert.equal(l.accepted, true);
  assert.equal(l.role, 'look');

  tc.move({ pointerId: 1, x: 120, y: 260, radius: 50 });
  tc.move({ pointerId: 2, x: 675, y: 195, radius: 50 });
  assert.equal(drags.length, 1);
  assert.deepEqual(drags[0], [35, -15]);
  assert.ok(stick[1] > 0.99);
  assert.equal(tc.getState().joyY, 1);

  tc.up(2);
  assert.equal(tc.getState().joyY, 1);
  tc.up(1);
  assert.deepEqual(stick, [0, 0]);
  assert.equal(tc.getState().pointerCount, 0);
});

test('3-finger claw (joystick + look + fire) never doubles camera drag', () => {
  const drags = [];
  let fired = 0;
  let fireHeld = false;
  const tc = createTouchController({
    onDrag: (dx, dy) => drags.push([dx, dy]),
    onFireStart: () => fired++,
    onFireState: (held) => {
      fireHeld = held;
    },
  });

  tc.down({ pointerId: 1, source: 'look', pointerType: 'touch', x: 140, y: 300, width: 932 });
  tc.down({ pointerId: 2, source: 'look', pointerType: 'touch', x: 620, y: 220, width: 932 });
  tc.down({ pointerId: 3, source: 'fire', pointerType: 'touch', x: 820, y: 320, width: 932 });

  assert.equal(fired, 1);
  assert.equal(fireHeld, true);
  assert.equal(tc.getState().lookOwner, 2);

  tc.move({ pointerId: 2, x: 650, y: 210 });
  tc.move({ pointerId: 3, x: 840, y: 315 });
  assert.equal(drags.length, 1);
  assert.deepEqual(drags[0], [30, -10]);
});

test('2-thumb hold-fire drag rotates camera and hands back cleanly without delta jump', () => {
  const drags = [];
  const tc = createTouchController({
    onDrag: (dx, dy) => drags.push([dx, dy]),
  });

  tc.down({ pointerId: 10, source: 'fire', pointerType: 'touch', x: 800, y: 300, width: 932 });
  assert.equal(tc.getState().lookOwner, 10);
  tc.move({ pointerId: 10, x: 820, y: 290 });
  assert.deepEqual(drags[0], [20, -10]);

  tc.down({ pointerId: 11, source: 'look', pointerType: 'touch', x: 600, y: 200, width: 932 });
  assert.equal(tc.getState().lookOwner, 11);

  tc.move({ pointerId: 10, x: 850, y: 290 });
  tc.move({ pointerId: 11, x: 615, y: 205 });
  assert.equal(drags.length, 2);
  assert.deepEqual(drags[1], [15, 5]);

  tc.up(11);
  assert.equal(tc.getState().lookOwner, 10);
  tc.move({ pointerId: 10, x: 855, y: 288 });
  assert.equal(drags.length, 3);
  assert.deepEqual(drags[2], [5, -2]);
});

test('clear() resets joystick, firing, lookOwner, and aiming state', () => {
  const aimEvents = [];
  let stickReset = 0;
  let fireHeld = true;
  const tc = createTouchController({
    onStickReset: () => stickReset++,
    onFireState: (held) => {
      fireHeld = held;
    },
    onAimChange: (on) => aimEvents.push(on),
  });

  tc.down({ pointerId: 1, source: 'joystick', x: 100, y: 300, stickCenter: { x: 100, y: 300 } });
  tc.move({ pointerId: 1, x: 140, y: 270, radius: 50 });
  tc.down({ pointerId: 2, source: 'fire', x: 820, y: 320 });
  assert.equal(tc.toggleAim(), true);
  assert.equal(tc.getState().aiming, true);

  tc.clear();
  const st = tc.getState();
  assert.equal(st.joyX, 0);
  assert.equal(st.joyY, 0);
  assert.equal(st.firing, false);
  assert.equal(st.lookOwner, null);
  assert.equal(st.aiming, false);
  assert.equal(st.pointerCount, 0);
  assert.equal(fireHeld, false);
  assert.ok(stickReset >= 1);
  assert.deepEqual(aimEvents, [true, false]);
});

test('createFramePacer skips 120Hz half-frames and renders 60Hz frames', () => {
  const pacer = createFramePacer(13.5);
  assert.equal(pacer.shouldRender(1000).render, true);
  assert.equal(pacer.shouldRender(1008.33).render, false);
  assert.equal(pacer.shouldRender(1012.0).render, false);
  const next = pacer.shouldRender(1016.67);
  assert.equal(next.render, true);
  assert.ok(Math.abs(next.delta - 16.67) < 0.01);

  pacer.reset(2000);
  assert.equal(pacer.shouldRender(2014.5).render, true);
});

test('district.lighting updates Morin blackout and flash uniforms across room/vehicles/props', () => {
  const art = district({
    districtAtlas: new T.Texture(),
    traffic18: pack('traffic18'),
    objects18: pack('objects18'),
    salon18: pack('salon18'),
  });
  const door = art.item(23, true);
  const car = art.item(8, false);
  const bike = art.item(5, false);
  const barrier = art.item(29, false);
  const med = art.item(24, false);

  art.lighting(1, 4.5);
  assert.equal(door.material.uniforms.indoor.value, 1);
  assert.equal(door.material.uniforms.dark.value, 1);
  assert.equal(door.material.uniforms.flash.value, 4.5);
  assert.equal(car.material.uniforms.flash.value, 4.5);
  assert.equal(bike.material.uniforms.flash.value, 4.5);
  assert.equal(barrier.material.uniforms.flash.value, 4.5);
  assert.equal(door.material.uniforms.patina.value, patinaMap());
  assert.ok(!med.material.uniforms.patina);
});

test('fpsArms updates dark and lightning uniforms while remaining 3-arg compatible', () => {
  const bytes = readFileSync(new URL('./arms17.bin', import.meta.url));
  const copy = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  const parent = new T.Group();
  const advance = fpsArms(copy, new T.Texture(), new T.Texture(), parent);
  const old = new T.Group();

  advance(old, true, 0.5, 1, 0.4);
  const uniforms = parent.children[0].material.uniforms;
  assert.equal(uniforms.room.value, 1);
  assert.equal(uniforms.flash.value, 0.5);
  assert.equal(uniforms.dark.value, 1);
  assert.equal(uniforms.lightning.value, 0.4);

  advance(old, false, 0.1);
  assert.equal(uniforms.dark.value, 0);
  assert.equal(uniforms.lightning.value, 0);
});

test('Cache-bust query tags stay aligned across Phase 1 & Phase 2 entrypoints', () => {
  const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
  const mainSrc = readFileSync(new URL('./main.js', import.meta.url), 'utf8');
  const viewSrc = readFileSync(new URL('./view.js', import.meta.url), 'utf8');
  const castSrc = readFileSync(new URL('../1997/cast.js', import.meta.url), 'utf8');

  assert.match(html, /src="main\.js\?day=28"/);
  assert.match(mainSrc, /from '\.\/view\.js\?day=28'/);
  assert.match(mainSrc, /from '\.\/touch-control\.js\?day=27'/);
  assert.match(viewSrc, /from '\.\/district\.js\?day=28'/);
  assert.match(viewSrc, /from '\.\.\/1997\/cast\.js\?day=28'/);
  assert.match(castSrc, /from '\.\.\/hue\/fps-arms\.js\?day=28'/);
});
