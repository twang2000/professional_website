import assert from 'node:assert/strict';
import {stepPlay, containPlay} from '../assets/js/seal-physics.js';
const create = () => ({x:0,y:50,vx:600,vy:600,gravity:900,bounds:{left:-100,right:100,bottom:-80,top:80}});
for (const seconds of [1/144,1/60,.04,2]) {
  const play=create();
  let collisions=0;
  for(let i=0;i<3000;i++){
    if(stepPlay(play,seconds)>0)collisions++;
    assert.ok(Number.isFinite(play.x)&&Number.isFinite(play.y));
    assert.ok(play.x>=-100&&play.x<=100&&play.y>=-80&&play.y<=80);
  }
  assert.ok(collisions>0,'release should produce bounded soft collisions');
  assert.equal(play.y,-80,'gravity must settle the seal on the floor');
  assert.equal(play.vx,0,'floor friction must stop sliding');
  assert.equal(play.vy,0,'floor bounces must settle');
}
const resized=create();resized.x=999;resized.y=-999;containPlay(resized);
assert.equal(resized.x,100);assert.equal(resized.y,-80);
const still=create();still.vx=still.vy=0;const before={...still};stepPlay(still,0);
assert.deepEqual(still,before,'zero delta must preserve state');
console.log('Physics passed: bounded throws, collisions, settling, resize clamping, zero delta.');
