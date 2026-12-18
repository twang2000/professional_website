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
      play.vx *= -.38;
    }
    if (play.y > b.top) {
      impact = Math.max(impact, Math.abs(play.vy));
      play.y = b.top; play.vy = -Math.abs(play.vy) * .3;
    }
    if (play.y <= b.bottom) {
      impact = Math.max(impact, Math.abs(play.vy));
      play.y = b.bottom;
      play.vy = Math.abs(play.vy) < play.gravity * .09 ? 0 : Math.abs(play.vy) * .32;
      play.vx *= Math.exp(-9 * dt);
    }
    play.vx *= Math.exp(-.8 * dt);
    if (Math.abs(play.vx) < .5) play.vx = 0;
  }
  return impact;
}
