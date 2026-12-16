import test from 'node:test';
import assert from 'node:assert/strict';
import {Crossing} from './route.js';
const newGame=(r=.45)=>new Crossing(false,()=>{},()=>r,true);
test('random bridge has quiet and concealed approach variants',()=>{
 const a=newGame(.2), b=newGame();
 assert.ok(a.level.silent && !a.enemies.some(e=>e.z>46));
 const e=b.enemies.find(e=>e.ambush);
 assert.ok(e && b.nav.free(e.x,e.z));
 b.infected(e,.01);assert.ok(!e.awake);
 b.alert=1;b.infected(e,.01);assert.ok(e.awake);
});
test('stash reachability, limited inventory and single use',()=>{
 const g=newGame();
 for(let i=0;i<2;i++){
  if(i)g.enterHotel();
  for(const s of g.level.stashes){
   assert.ok(g.nav.free(s.x,s.z));
   Object.assign(g.player,{x:s.x,z:s.z});
   assert.equal(g.action.stash,s);
   g.kits=4;g.reserve=180;g.loadout.slots.m870.reserve=48;g.use();assert.ok(!s.used);
   g.kits=1;g.reserve=100;g.use();assert.ok(s.used);
   const sum=g.kits+g.reserve;
   assert.ok(sum>101);g.use();assert.equal(g.kits+g.reserve,sum);
  }
 }
 assert.equal(g.level.pending.length,1);
 for(let i=0;i<120;i++)g.update(1/60,{forward:0,side:0});
 assert.equal(g.enemies.length,1);
});
test('lateral route returns to chase and fall movement decays',()=>{
 const g=newGame();g.enterHotel();
 Object.assign(g.player,{x:5,z:28});
 const e=g.spawn({x:5,z:21},'runner');
 g.infected(e,.016);assert.ok(e.flank);
 g.elapsed=2;g.infected(e,.016);assert.ok(!e.flank);
 g.damage(e,500);const z=e.z;
 for(let i=0;i<48;i++)g.infected(e,1/60);
 assert.ok(e.z<z && g.nav.free(e.x,e.z));
 const end=e.z;g.infected(e,.016);assert.equal(e.z,end);
});

test('Zombie gait follows actual travel on a blocked or sliding path', () => {
  const g = newGame();
  const e = {x:0, z:0, phase:0};
  const dt = 1/60, speed = 2;
  const full = dt * (4 + 1.68 * speed);
  for (const fraction of [0, .5, 1, 1.5]) {
    const before = e.phase;
    g.nav.walk = (enemy, goal, distance) => { enemy.x += fraction * distance; };
    g.walkEnemy(e, g.player, dt, speed);
    assert.ok(Math.abs(e.phase - before - full * Math.min(1,fraction)) < 1e-8);
  }
});
