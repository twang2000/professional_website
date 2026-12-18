// Screen-space play physics, independent of rendering and input.
export function containPlay(play) {
  const b = play.bounds;
  play.x = Math.max(b.left, Math.min(b.right, play.x));
  play.y = Math.max(b.bottom, Math.min(b.top, play.y));
}
export function stepPlay(play, seconds) {
  let impact = 0;
  const count = Math.max(1, Math.ceil(Math.min(seconds, .04) / (1 / 120)));
  const dt = Math.min(seconds, .04) / count;
  const b = play.bounds;
  for (let i = 0; i < count; i++) {
    play.vy -= play.gravity * dt;
    play.x += play.vx * dt;
    play.y += play.vy * dt;
    if (play.x < b.left || play.x > b.right) {
      impact = Math.max(impact, Math.abs(play.vx));
      play.x = Math.max(b.left, Math.min(b.right, play.x));
      play.angularVelocity += play.vy * (play.x === b.left ? .004 : -.004);
      play.yawVelocity += play.vx * .003;
      play.vx *= -.38;
    }
    if (play.y > b.top) {
      impact = Math.max(impact, Math.abs(play.vy));
      play.angularVelocity += play.vx * -.004;
      play.y = b.top; play.vy = -Math.abs(play.vy) * .3;
    }
    if (play.y <= b.bottom) {
      impact = Math.max(impact, Math.abs(play.vy));
      play.y = b.bottom;
      play.vy = Math.abs(play.vy) < play.gravity * .09 ? 0 : Math.abs(play.vy) * .32;
      play.angularVelocity += play.vx * .035 * dt;
      play.angularVelocity += (-24 * play.angle - 8 * play.angularVelocity) * dt;
      play.yawVelocity *= Math.exp(-4 * dt);
      play.vx *= Math.exp(-9 * dt);
    }
    play.angularVelocity = Math.max(-4, Math.min(4, play.angularVelocity));
    play.yawVelocity = Math.max(-4, Math.min(4, play.yawVelocity));
    play.angularVelocity *= Math.exp(-1.4 * dt);
    play.yawVelocity *= Math.exp(-.7 * dt);
    play.angle += play.angularVelocity * dt;
    // A soft restoring torque bounds tumbling without abruptly clamping the pose.
    if (Math.abs(play.angle) > .65) play.angularVelocity -= play.angle * 22 * dt;
    play.angle = Math.max(-.85, Math.min(.85, play.angle));
    play.yaw += play.yawVelocity * dt;
    if(Math.abs(play.angularVelocity)<.002 && Math.abs(play.angle)<.002){play.angularVelocity=0;play.angle=0;}
    if(Math.abs(play.yawVelocity)<.002)play.yawVelocity=0;
    play.vx *= Math.exp(-.8 * dt);
    if (Math.abs(play.vx) < .5) play.vx = 0;
  }
  return impact;
}
