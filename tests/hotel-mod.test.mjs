// Run from the repo root with Node 22.18+ using node --test tests/hotel-mod.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {hotels, inspect, update, defaults, snapshot, importSave, sha256} from '../hotel-save.js';
import {gameplay} from '../hotel-runtime.js';

// Synthetic PlayerPrefs only. No real player data belongs in this repository.
const encoder = new TextEncoder();
function fixture() {
  const data = [...encoder.encode('UnityPrf'),0,0,1,0,0,0,16,0];
  const field = (key,v) => {
    data.push(key.length,...encoder.encode(key));
    const view = new DataView(new ArrayBuffer(4));
    if (typeof v==='number') {
      view.setFloat32(0,v,true);
      data.push(253,...new Uint8Array(view.buffer));
    } else {
      const str=encoder.encode(v);
      if (str.length<128) data.push(str.length);
      else {
        view.setUint32(0,str.length,true);
        data.push(128,...new Uint8Array(view.buffer));
      }
      data.push(...str);
    }
  };
  field('currentHotelId','Hotel_2');
  field('Dollar',130);
  field('Dollar2',400);
  field('Gem',42);
  field('savedGame',JSON.stringify({
    unlockedHotels:[1,2],HotelData:hotels.map(Id=>({Id,UpgradeLevel:1,StartsCount:32,
      unlockedRooms:[{roomId:'Zone_1.Room_01',roomLevel:2}]}))
  }));
  field('other','Tiếng Việt');
  return Uint8Array.from(data);
}

test('currency changes target only the current hotel and never modify the input',()=>{
  const src=fixture();
  assert.deepEqual(update(src,{id:2}),src);
  for (const cash of [0,9999999]) {
    const info=inspect(update(src,{id:2,cash}));
    assert.equal(info.cash,cash);
    assert.equal(info.fields.get('Dollar').value,130);
    assert.equal(info.fields.get('Gem').value,42);
    assert.equal(info.fields.get('other').value,'Tiếng Việt');
    assert.deepEqual(info.game,inspect(src).game);
  }
  assert.deepEqual(src,fixture());
});

test('switching maps preserves levels and rooms, and does not open the seasonal scene',()=>{
  const src=fixture();
  const result=inspect(update(src,{id:2,unlock:true,level:5,destination:1}));
  assert.equal(result.id,1);
  assert.equal(result.level,2);
  assert.deepEqual(result.game.unlockedHotels,[1,2,3,4,6,7]);
  assert.deepEqual(result.game.HotelData[1],{...inspect(src).hotel,UpgradeLevel:4,StartsCount:155});
  assert.deepEqual(src,fixture());
});

test('rejects mismatched, truncated, invalid and damaged data',async()=>{
  const bytes=fixture();
  for (const edit of [{id:1},{cash:-1},{cash:1e7},{cash:1.3},{level:0},{level:12},
    {destination:3},{unlock:true,destination:5}]) {
    assert.throws(()=>update(bytes,{id:2,...edit}));
  }
  assert.throws(()=>inspect(bytes.slice(0,-1)));
  assert.throws(()=>snapshot(bytes,{...defaults,staff:10}));
  const payload=JSON.stringify({game:'mph-mod-v1',options:defaults,data:Buffer.from(bytes).toString('base64')});
  const digest=await sha256(encoder.encode(payload));
  const file=hash=>new Blob([JSON.stringify({payload,sha256:hash})]);
  assert.deepEqual((await importSave(file(digest))).bytes,bytes);
  await assert.rejects(importSave(file('wrong')));
});

test('the exact shipped WebAssembly build validates for all 18 combinations',async()=>{
  const source=new Uint8Array(await readFile(new URL('../Build/9d94f3fbc22c5914756c67722e0cdaca.wasm',import.meta.url)));
  await assert.rejects(gameplay(source.subarray(1),defaults));
  for (const infinite of [true,false]) for (const player of [1,2,5]) for (const staff of [1,2,5]) {
    const code=await gameplay(source,{player,staff,infinite});
    assert.ok(WebAssembly.validate(code));
    assert.notEqual(code,source);
  }
});
