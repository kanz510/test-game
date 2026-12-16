import test from 'node:test';
import assert from 'node:assert/strict';
import { Crossing } from './route.js';
import { weather } from './storm.js';
function scene(){
 const events=[];
 const game=new Crossing(false,(type,value)=>{if(type==='sound')events.push(value)},()=>.5,true);
 const at=t=>{game.elapsed=t;weather(game)};
 return {game,events,at};
}
test('lightning precedes thunder, low health adds heartbeat',()=>{
 const {game,events,at}=scene();
 at(0);const drizzle=game.level.rain;
 at(6.5);assert.equal(game.level.lightning,1);assert.ok(game.level.rain>drizzle);
 assert.ok(!events.includes('thunder'));
 game.player.hp=30;at(7.7);at(7.8);
 assert.deepEqual(events.slice(-3),['thunder','pulse','breath']);
});
test('lobby outage only once, rain returns past the covered terrace',()=>{
 const {game,events,at}=scene();game.enterHotel();
 at(1);assert.equal(game.level.dark,0);
 game.step=1;at(3);at(5);
 assert.equal(game.level.dark,1);assert.equal(game.level.rain,0);
 assert.equal(events.filter(x=>x==='cut').length,1);
 game.player.z=-4;at(8);at(9);
 assert.equal(game.level.dark,0);assert.ok(game.level.rain>0);assert.equal(game.level.lightning,1);
});
test('dining ambush waits behind furniture until approached',()=>{
 const {game:g}=scene();g.enterHotel();g.step=2;
 Object.assign(g.player,{x:3.8,z:12});g.direct(.01);
 const e=g.enemies.find(a=>a.lurking);assert.ok(e);
 g.infected(e,.01);assert.ok(!e.awake);
 Object.assign(g.player,{x:9,z:6});g.infected(e,.01);
 assert.ok(e.awake);assert.ok(!e.lurking);
});
