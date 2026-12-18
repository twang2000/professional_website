import assert from 'node:assert/strict';
import {stepPlay, containPlay} from '../assets/js/seal-physics.js';
const create = () => ({x:0,y:50,vx:600,vy:600,angle:.5,angularVelocity:3,yaw:0,yawVelocity:3,gravity:900,bounds:{left:-100,right:100,bottom:-80,top:80}});
for (const seconds of [1/144,1/60,.04,2]) {
  const play=create();
  let collisions=0;
  for(let i=0;i<3000;i++){
    if(stepPlay(play,seconds)>0)collisions++;
    assert.ok([play.x,play.y,play.angle,play.angularVelocity,play.yaw,play.yawVelocity].every(Number.isFinite));
    assert.ok(Math.abs(play.angle)<=.85);
    assert.ok(play.x>=-100&&play.x<=100&&play.y>=-80&&play.y<=80);
  }
  assert.ok(collisions>0,'release should produce bounded soft collisions');
  assert.equal(play.y,-80,'gravity must settle the seal on the floor');
  assert.equal(play.vx,0,'floor friction must stop sliding');
  assert.equal(play.vy,0,'floor bounces must settle');
  assert.equal(play.angle,0,'floor torque must restore a resting angle');
  assert.equal(play.angularVelocity,0,'tumbling must settle');
  assert.equal(play.yawVelocity,0,'spin must settle');
  assert.ok(Math.abs(play.yaw)>.1,'angular momentum must produce visible rotation');
}
const resized=create();resized.x=999;resized.y=-999;containPlay(resized);
assert.equal(resized.x,100);assert.equal(resized.y,-80);
const still=create();still.vx=still.vy=0;const before={...still};stepPlay(still,0);
assert.deepEqual(still,before,'zero delta must preserve state');


const impactSpin=create();impactSpin.x=100;impactSpin.y=0;impactSpin.vx=300;impactSpin.vy=200;impactSpin.angularVelocity=impactSpin.yawVelocity=0;
stepPlay(impactSpin,1/60);
assert.notEqual(impactSpin.angularVelocity,0,'wall contact must transfer torque');
assert.notEqual(impactSpin.yawVelocity,0,'wall contact must transfer spin');

console.log('Physics passed: bounded throws, angular momentum, collision torque, settling, resize clamping, zero delta.');

// Rotation can move a contact plane inward while the seal is already moving away.
const departing=create();departing.x=105;departing.vx=-100;departing.vy=0;
stepPlay(departing,0);
assert.equal(departing.x,100);
assert.equal(departing.vx,-100,'pose correction must preserve velocity away from the wall');
const rising=create();rising.y=-85;rising.vy=100;
stepPlay(rising,0);
assert.equal(rising.y,-80);
assert.equal(rising.vy,100,'pose correction must preserve upward velocity away from the floor');
