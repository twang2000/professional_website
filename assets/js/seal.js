import {containPlay, stepPlay} from './seal-physics.js?v=seal-room10';
// A procedural plush seal: modeled, lit, and animated locally with Three.js.
const SQUISH = 1.3;
const canvas = document.querySelector('#seal-canvas');
const stage = document.querySelector('#seal-stage');
const fallback = document.querySelector('#seal-fallback');
const waveButton = document.querySelector('#seal-wave');
const hopButton = document.querySelector('#seal-hop');
const motionButton = document.querySelector('#seal-motion');
const resetButton = document.querySelector('#seal-reset');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
let paused = preference.matches, visible = true, frame = 0, disposed = false;
function unavailable() {
  canvas.hidden = true;
  fallback.hidden = false;
  fallback.textContent = 'The seal is taking a nap. Your browser could not start 3D.';
  for (const button of [waveButton, hopButton, motionButton, resetButton]) button.disabled = true;
  stage.dataset.status = 'fallback';
}
async function start() {
  const T = await import('../vendor/three.module.min.js');
  const renderer = new T.WebGLRenderer({canvas, alpha: true, antialias: true, powerPreference: 'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.setClearColor(0, 0);
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(34, 1, .1, 60);
  camera.position.set(5, 2.1, 7.2);
  camera.lookAt(0, .04, 0);
  scene.add(new T.HemisphereLight(0xffffff, 0xb8c9dd, 2.6));
  const key = new T.DirectionalLight(0xfffaf5, 3.4);
  key.position.set(-3, 5, 5); scene.add(key);
  const fill = new T.DirectionalLight(0xdceaff, 1.5);
  fill.position.set(4, 1, 2); scene.add(fill);
  const rim = new T.DirectionalLight(0xffffff, 2);
  rim.position.set(1, 3, -3); scene.add(rim);

  let seed = 7041;
  function random() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }
  const fibers = document.createElement('canvas');
  fibers.width = fibers.height = 256;
  const ctx = fibers.getContext('2d');
  const pixels = ctx.createImageData(256, 256);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const value = 160 + Math.floor(random() * 90);
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = value; pixels.data[i + 3] = 255;
  }
  ctx.putImageData(pixels, 0, 0);
  const bump = new T.CanvasTexture(fibers);
  bump.wrapS = bump.wrapT = T.RepeatWrapping; bump.repeat.set(3, 3);
  const fur = new T.MeshStandardMaterial({color: 0xf4f3f4, roughness: .98, bumpMap: bump, bumpScale: .015});
  const black = new T.MeshStandardMaterial({color: 0x151b22, roughness: .65});
  const glass = new T.MeshPhysicalMaterial({color: 0x050a10, roughness: .12, clearcoat: 1, clearcoatRoughness: .03});
  const blush = new T.MeshStandardMaterial({color: 0xf2acc6, roughness: 1});
  const brow = new T.MeshStandardMaterial({color: 0xa7acae, roughness: 1});
  const white = new T.MeshBasicMaterial({color: 0xffffff});
  const sphere = new T.SphereGeometry(1, 64, 48);
  function oval(parent, material, position, scale) {
    const mesh = new T.Mesh(sphere, material);
    mesh.position.set(...position); mesh.scale.set(...scale); parent.add(mesh); return mesh;
  }
  function thread(parent, points, thickness, material) {
    const curve = new T.CatmullRomCurve3(points.map(point => new T.Vector3(...point)));
    const mesh = new T.Mesh(new T.TubeGeometry(curve, 32, thickness, 8, false), material);
    parent.add(mesh); return mesh;
  }

  const playRoot = new T.Group(); scene.add(playRoot);
  const bounceRoot = new T.Group(); playRoot.add(bounceRoot);
  const pup = new T.Group(); bounceRoot.add(pup);
  // One continuous plush surface: extend the original head backward into a body.
  const anatomy = new T.Group(); anatomy.position.set(0, 0, .55); pup.add(anatomy);
  const headRoot = new T.Group();
  headRoot.position.y = -.08;
  headRoot.scale.setScalar(.9); anatomy.add(headRoot);
  const plushGeometry = new T.SphereGeometry(1, 80, 64);
  const positions = plushGeometry.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    const y = positions.getY(i);
    const fullness = 1 - y * .12;
    const z = positions.getZ(i);
    // Leave the face hemisphere untouched; smoothly lengthen the rear hemisphere.
    // Zero slope at the join avoids a neck, overlap, or separate torso silhouette.
    const bodyZ = z < 0 ? z - 1.4 * z * z : z;
    positions.setXYZ(i, positions.getX(i) * 1.22 * fullness,
      // Compress the lower hemisphere smoothly; retain a shallow curved belly.
      y < 0 ? y * 1.12 + .36 * y * y : y * 1.12,
      bodyZ * .94 * fullness);
  }
  plushGeometry.computeVertexNormals();
  // A damped spring drives a small traveling wobble in the rear of the body.
  // The face and lowest resting point stay stable; this is a soft-body visual effect.
  const jellyUniform = {value: 0};
  const jellyPhase = {value: 0};
  const bodyFur = fur.clone();
  bodyFur.onBeforeCompile = shader => {
    shader.uniforms.jellyAmount = jellyUniform;
    shader.uniforms.jellyPhase = jellyPhase;
    shader.vertexShader = 'uniform float jellyAmount; uniform float jellyPhase;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      float rear = smoothstep(0.0, 2.25, -position.z);
      float contact = smoothstep(-0.76, -0.20, position.y);
      float ripple = sin(jellyPhase - position.z * 2.8);
      transformed.x += jellyAmount * rear * contact * ripple;
      transformed.y += jellyAmount * rear * contact * 0.5 * cos(jellyPhase - position.z * 2.8);
    `);
  };
  bodyFur.customProgramCacheKey = () => 'seal-jelly-v1';
  const body = new T.Mesh(plushGeometry, bodyFur); body.position.y = .03; headRoot.add(body);
  const face = new T.Group(); face.position.y = .03; headRoot.add(face);
  const eyes = [];
  for (const side of [-1, 1]) {
    const eye = new T.Group(); eye.position.set(side * .48, -.12, .875); face.add(eye);
    oval(eye, glass, [0, 0, 0], [.145, .174, .081]); eyes.push(eye);
    oval(eye, white, [-.039, .058, .071], [.032, .039, .014]);
    oval(eye, white, [.037, -.047, .074], [.012, .015, .007]);
    oval(face, brow, [side * .48, .39, .792], [.077, .085, .025]);
    const cheek = oval(face, blush, [side * .79, -.35, .701], [.16, .075, .018]);
    cheek.rotation.z = side * -.14; cheek.rotation.y = side * .45;
    for (let j = 0; j < 3; j++) {
      const x = side * (.76 + (j === 1 ? .045 : 0));
      const y = -.18 - j * .10;
      thread(face, [[x, y, .74], [x + side * .055, y + (1-j)*.022, .70]], .013, black);
    }
  }
  const noseShape = new T.Shape();
  noseShape.moveTo(0, -.11);
  noseShape.bezierCurveTo(-.04, -.075, -.15, -.025, -.135, .045);
  noseShape.bezierCurveTo(-.115, .14, .115, .14, .135, .045);
  noseShape.bezierCurveTo(.15, -.025, .04, -.075, 0, -.11);
  const noseGeometry = new T.ExtrudeGeometry(noseShape, {depth: .035, bevelEnabled: true, bevelSegments: 4, steps: 1, bevelSize: .012, bevelThickness: .012, curveSegments: 24});
  const nose = new T.Mesh(noseGeometry, black); nose.position.set(0, -.32, .965); face.add(nose);
  thread(face, [[0, -.39, .977], [0, -.48, .97]], .021, black);
  thread(face, [[-.29, -.49, .925], [-.23, -.57, .95], [-.10, -.57, .972], [0, -.48, .97], [.10, -.57, .972], [.23, -.57, .95], [.29, -.49, .925]], .023, black);
  // A subtle stitched seam is part of the geometry, not a painted face texture.
  thread(headRoot, [[0, 1.13, 0], [0, 1.03, .39], [0, .86, .61], [0, .64, .77]], .004, new T.MeshStandardMaterial({color: 0xdde0e5, roughness: 1}));

  const flippers = [];
  for (const side of [-1, 1]) {
    const pivot = new T.Group(); pivot.position.set(side * 1.04, -.55, -.10); headRoot.add(pivot);
    const flipper = oval(pivot, fur, [side * .24, -.015, .08], [.43, .16, .28]);
    flipper.rotation.z = side * .18;
    flipper.rotation.y = side * .38;
    flippers.push(pivot);
  }
  for (const side of [-1, 1]) {
    const tail = oval(headRoot, fur, [side * .20, -.30, -2.15], [.30, .13, .50]);
    tail.rotation.y = side * .4;
  }
  // Sample the body and flippers for pose-aware screen-space room contacts.
  const contactMeshes = [];
  pup.traverse(mesh => {if(mesh.isMesh && (mesh.material===fur || mesh===body))contactMeshes.push(mesh);});
  const contactPoint = new T.Vector3();
  let roomWidth=1, roomHeight=1, floorLine=0;
  function updateRoomBounds(hopHeight=0) {
    const savedHeight=bounceRoot.position.y;
    bounceRoot.position.y-=hopHeight;
    playRoot.position.set(0,0,0);playRoot.updateWorldMatrix(true,true);
    let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
    for(const mesh of contactMeshes){
      const vertices=mesh.geometry.attributes.position;
      // About 400 samples total; no per-frame geometry allocations.
      const stride=mesh===body?24:64;
      for(let i=0;i<vertices.count;i+=stride){
        contactPoint.fromBufferAttribute(vertices,i).applyMatrix4(mesh.matrixWorld).project(camera);
        const x=contactPoint.x*roomWidth/2,y=contactPoint.y*roomHeight/2;
        minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);
      }
    }
    bounceRoot.position.y=savedHeight;
    const left=-roomWidth/2+22-minX+3,right=roomWidth/2-22-maxX-3;
    const bottom=floorLine-minY+1;
    const top=roomHeight/2-18-maxY-Math.max(0,hopHeight/worldPerPixel);
    play.bounds={left:Math.min(left,right),right:Math.max(left,right),bottom,top:Math.max(bottom,top)};
  }
  // Soft contact shadow, generated at runtime; never a hard-edged block under the pup.
  const shadowCanvas = document.createElement('canvas'); shadowCanvas.width = shadowCanvas.height = 128;
  const shadowContext = shadowCanvas.getContext('2d');
  const gradient = shadowContext.createRadialGradient(64,64,8,64,64,64);
  gradient.addColorStop(0, 'rgba(59,77,105,.30)'); gradient.addColorStop(.55, 'rgba(59,77,105,.12)'); gradient.addColorStop(1, 'rgba(59,77,105,0)');
  shadowContext.fillStyle = gradient; shadowContext.fillRect(0,0,128,128);
  const shadowTexture = new T.CanvasTexture(shadowCanvas);
  const shadow = new T.Mesh(new T.PlaneGeometry(4.5,5), new T.MeshBasicMaterial({map:shadowTexture,transparent:true,depthWrite:false}));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -.745; scene.add(shadow);
  const play = {x:0, y:0, vx:0, vy:0, angle:0, angularVelocity:0, yaw:0, yawVelocity:0, gravity:900,
    bounds:{left:0,right:0,bottom:0,top:0}};
  let worldPerPixel = 1, initialized = false;
  const screenRight = new T.Vector3(), screenUp = new T.Vector3();
  const raycaster = new T.Raycaster(), pointer = new T.Vector2();
  let jelly = 0, jellyVelocity = 0;
  let rotation = 0, gazeX = 0, gazeY = 0, drag = null, wave = 0, hop = 0, time = 0, last = 0, staticWave = false, staticHop = false;
  function draw(now = 0) {
    frame = 0; if (disposed) return;
    const dt = last ? Math.min((now-last)/1000, .04) : 0; last = now;
    if (!paused) { time += dt; wave = Math.max(0, wave-dt); hop = Math.max(0, hop-dt); }
    if (!paused && !drag) {
      const impact = stepPlay(play, dt);
      if (impact > 25) jellyVelocity = Math.min(3, jellyVelocity + impact / 220);
    }
    if (!paused) {
      // Semi-implicit integration of a damped spring, excited by interaction.
      jellyVelocity += (-38 * jelly - 6.5 * jellyVelocity) * dt;
      jelly += jellyVelocity * dt;
    }
    jellyUniform.value = paused ? 0 : jelly * .3 * SQUISH;
    jellyPhase.value = time * 8;
    const activeWave = paused ? (staticWave ? .9 : 0) : wave > 0 ? Math.sin(Math.min(wave, .3)/.3*Math.PI/2) : 0;
    const hopProgress = hop > 0 ? (2.1-hop)/2.1 : 1;
    const hopArc = hop > 0 ? Math.abs(Math.sin(hopProgress*Math.PI*3))*Math.pow(1-hopProgress,.6) : 0;
    const height = paused ? 0 : hopArc*.42;
    const landing = hop > 0 ? Math.cos(hopProgress*Math.PI*6)*.09*(1-hopProgress) : 0;
    if (!paused && hop > 0) jellyVelocity += landing * dt * 35;
    const stretch = paused ? (staticHop ? 1-.07*SQUISH : 1) : 1 + SQUISH*(Math.sin(time*2)*.012 + height*.15 - landing - Math.min(.09,Math.abs(jelly)*.14));
    pup.scale.set(1/Math.sqrt(stretch), stretch, 1/Math.sqrt(stretch));
    bounceRoot.position.y = height + (stretch-1)*.737;
    pup.rotation.y = paused ? rotation+play.yaw : T.MathUtils.damp(pup.rotation.y, rotation+play.yaw+Math.sin(time*.7)*.055+gazeX*.10, 9, dt);
    pup.rotation.z = play.angle + (paused ? (staticHop ? -.09 : 0) : Math.sin(time*1.6)*.025+Math.sin(time*10)*activeWave*.035);
    face.rotation.y = paused ? 0 : T.MathUtils.damp(face.rotation.y,gazeX*.045,8,dt);
    face.rotation.x = paused ? 0 : T.MathUtils.damp(face.rotation.x,-gazeY*.035,8,dt);
    const blinkPhase = time%5.4;
    const blink = paused&&staticHop ? .15 : !paused&&blinkPhase>5.18 ? Math.max(.07,Math.abs(blinkPhase-5.29)/.11) : 1;
    for (const eye of eyes) eye.scale.y = blink;
    flippers[0].rotation.z = paused ? 0 : Math.sin(time*1.8)*.07;
    flippers[1].rotation.z = -activeWave*(.7+Math.sin(time*12)*.45);
    updateRoomBounds(height);
    if (!initialized) {play.y=play.bounds.bottom;initialized=true;}
    if(play.x<play.bounds.left||play.x>play.bounds.right||play.y<play.bounds.bottom||play.y>play.bounds.top){
      if(!paused&&!drag){
        const impact=stepPlay(play,0);
        if(impact>25)jellyVelocity=Math.min(3,jellyVelocity+impact/220);
      }else containPlay(play);
    }
    playRoot.position.copy(screenRight).multiplyScalar(play.x * worldPerPixel)
      .addScaledVector(screenUp, play.y * worldPerPixel);
    const lift = Math.max(0, play.y - play.bounds.bottom) * worldPerPixel + height;
    shadow.position.copy(screenRight).multiplyScalar(play.x * worldPerPixel)
      .addScaledVector(screenUp, (floorLine-7) * worldPerPixel);
    shadow.scale.setScalar(Math.max(.55, 1-lift*.12));
    shadow.material.opacity = Math.max(.18, 1-lift*.3);
    const playX=play.x.toFixed(1),playY=play.y.toFixed(1);
    if(stage.dataset.playX!==playX)stage.dataset.playX=playX;
    if(stage.dataset.playY!==playY)stage.dataset.playY=playY;
    stage.dataset.yaw=play.yaw.toFixed(2);stage.dataset.tilt=play.angle.toFixed(2);
    stage.dataset.floorGap=Math.max(0,play.y-play.bounds.bottom).toFixed(1);
    renderer.render(scene,camera);
    if (!paused&&visible&&!document.hidden) frame = requestAnimationFrame(draw);
  }
  function requestDraw() { if (!frame&&!disposed&&visible&&!document.hidden) frame=requestAnimationFrame(draw); }
  function resize() {
    const {width,height}=stage.getBoundingClientRect();
    if(width&&height){
      renderer.setSize(width,height,false); camera.aspect=width/height;
      const distance=Math.max(7.5,10.5/camera.aspect);
      camera.position.set(1.1,.38,1).normalize().multiplyScalar(distance);
      camera.lookAt(0,.04,0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
      screenRight.setFromMatrixColumn(camera.matrixWorld,0);
      screenUp.setFromMatrixColumn(camera.matrixWorld,1);
      worldPerPixel=2*distance*Math.tan(T.MathUtils.degToRad(camera.fov/2))/height;
      roomWidth=width;roomHeight=height;floorLine=-height/2+55;
      play.gravity=height*2.4;
      updateRoomBounds();
      if(!initialized){play.y=play.bounds.bottom;initialized=true;}
      containPlay(play); requestDraw();
    }
  }
  const resizeObserver=new ResizeObserver(resize); resizeObserver.observe(stage);
  const intersection=new IntersectionObserver(([entry])=>{ visible=entry.isIntersecting; if(visible){last=0;requestDraw();}else{cancelAnimationFrame(frame);frame=0;} }); intersection.observe(stage);
  function controls() { motionButton.textContent=paused?'Play motion':'Pause motion';hopButton.textContent=paused?'Happy pose':'Happy hop';motionButton.setAttribute('aria-pressed',String(paused));stage.dataset.motion=paused?'paused':'playing'; }
  function sayHello() { if(paused)staticWave=!staticWave;else {wave=2.4;jellyVelocity=1.2;}stage.dataset.greeting='hello';requestDraw(); }
  function happyHop() { if(paused){staticHop=!staticHop;}else{hop=2.1;wave=.8;jellyVelocity=2.1;}stage.dataset.action='hop';requestDraw(); }
  waveButton.addEventListener('click',sayHello); hopButton.addEventListener('click',happyHop);
  motionButton.addEventListener('click',()=>{release(null,true);play.vx=play.vy=play.angularVelocity=play.yawVelocity=0;paused=!paused;staticWave=staticHop=false;last=0;controls();requestDraw();});
  preference.addEventListener('change',event=>{release(null,true);play.vx=play.vy=play.angularVelocity=play.yawVelocity=0;paused=event.matches;wave=hop=0;staticWave=staticHop=false;controls();requestDraw();});
  function point(event) {
    const box=canvas.getBoundingClientRect();
    return {x:event.clientX-box.left-box.width/2,y:box.height/2-(event.clientY-box.top)};
  }
  function release(event, cancelled=false) {
    if (!drag || (event && event.pointerId!==drag.id)) return;
    const held=drag; drag=null; stage.dataset.dragging='false';
    if(canvas.hasPointerCapture(held.id))canvas.releasePointerCapture(held.id);
    if(cancelled || paused || performance.now()-held.time>100)play.vx=play.vy=play.angularVelocity=play.yawVelocity=0;
    if(!cancelled&&!held.moved)sayHello();
    requestDraw();
  }
  function resetPlay() {
    release(null,true);play.x=0;play.y=play.bounds.bottom;play.vx=play.vy=play.angle=play.angularVelocity=play.yaw=play.yawVelocity=0;
    rotation=0;hop=wave=jelly=jellyVelocity=0;staticWave=staticHop=false;
    stage.dataset.action='reset';requestDraw();
  }
  resetButton.addEventListener('click',resetPlay);
  canvas.addEventListener('pointerdown',event=>{
    if(event.button!==0 || drag)return;
    const p=point(event),box=canvas.getBoundingClientRect();
    pointer.set(p.x/box.width*2,p.y/box.height*2);
    scene.updateMatrixWorld();raycaster.setFromCamera(pointer,camera);
    if(!raycaster.intersectObject(pup,true).length)return;
    event.preventDefault();canvas.focus({preventScroll:true});
    play.vx=play.vy=play.angularVelocity=play.yawVelocity=0;hop=0;
    drag={id:event.pointerId,x:p.x,y:p.y,offsetX:play.x-p.x,offsetY:play.y-p.y,grabX:p.x-play.x,grabY:p.y-play.y,startAngle:play.angle,startYaw:play.yaw,
      time:performance.now(),moved:false};
    canvas.setPointerCapture(event.pointerId);stage.dataset.dragging='true';
    if(!paused)jellyVelocity=1.1;requestDraw();
  });
  canvas.addEventListener('pointermove',event=>{
    const p=point(event),box=canvas.getBoundingClientRect();
    gazeX=p.x/box.width*2;gazeY=-p.y/box.height*2;
    if(drag && event.pointerId===drag.id){
      event.preventDefault();
      const now=performance.now(),elapsed=Math.max(.008,(now-drag.time)/1000);
      if(Math.hypot(p.x-drag.x,p.y-drag.y)>4)drag.moved=true;
      const oldX=play.x,oldY=play.y,oldAngle=play.angle,oldYaw=play.yaw;
      play.x=p.x+drag.offsetX;play.y=p.y+drag.offsetY;containPlay(play);
      const dx=p.x-drag.x,dy=p.y-drag.y;
      // The grab point acts as a lever: off-center lifts tilt, sideways sweeps spin.
      const torque=(drag.grabY*dx-drag.grabX*dy)*.00012;
      play.angle=T.MathUtils.clamp(drag.startAngle+torque,-.65,.65);
      play.yaw=drag.startYaw+dx*.013;
      play.angularVelocity=T.MathUtils.clamp((play.angle-oldAngle)/elapsed,-4,4);
      play.yawVelocity=T.MathUtils.clamp((play.yaw-oldYaw)/elapsed,-4,4);
      const speedLimit=box.height*2;
      play.vx=T.MathUtils.clamp((play.x-oldX)/elapsed,-speedLimit,speedLimit);
      play.vy=T.MathUtils.clamp((play.y-oldY)/elapsed,-speedLimit,speedLimit);
      if(!paused)jellyVelocity=T.MathUtils.clamp(jellyVelocity+Math.hypot(play.x-oldX,play.y-oldY)*.015,-3,3);
      drag.time=now;
    }
    requestDraw();
  });
  canvas.addEventListener('pointerup',event=>release(event));
  canvas.addEventListener('pointercancel',event=>release(event,true));
  canvas.addEventListener('lostpointercapture',event=>release(event,true));
  canvas.addEventListener('pointerleave',()=>{gazeX=gazeY=0;requestDraw();});
  canvas.addEventListener('dblclick',happyHop);
  canvas.addEventListener('keydown',event=>{
    if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)){
      event.preventDefault();
      if(event.shiftKey && ['ArrowLeft','ArrowRight'].includes(event.key)){
        rotation+=event.key==='ArrowLeft'?-.25:.25;
      }else{
        const dx=event.key==='ArrowLeft'?-18:event.key==='ArrowRight'?18:0;
        const dy=event.key==='ArrowUp'?18:event.key==='ArrowDown'?-18:0;
        play.x+=dx;play.y+=dy;containPlay(play);
        play.vx=paused?0:dx*7;play.vy=paused?0:Math.max(0,dy*7);
        if(!paused)jellyVelocity=1.2;
      }
      requestDraw();
    }
    if(event.key==='Home'||event.key==='Escape'){event.preventDefault();resetPlay();}
    if(event.key==='Enter'||event.key===' '){event.preventDefault();sayHello();}
    if(event.key.toLowerCase()==='h'){event.preventDefault();happyHop();}
  });
  window.addEventListener('blur',()=>release(null,true));
  document.addEventListener('visibilitychange',()=>{if(document.hidden){release(null,true);cancelAnimationFrame(frame);frame=0;}else{last=0;requestDraw();}});
  canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();cancelAnimationFrame(frame);frame=0;unavailable();});
  canvas.addEventListener('webglcontextrestored',()=>location.reload(),{once:true});
  window.addEventListener('pagehide',event=>{
    cancelAnimationFrame(frame);frame=0;
    if(!event.persisted){disposed=true;resizeObserver.disconnect();intersection.disconnect();const geometries=new Set(),materials=new Set();scene.traverse(object=>{if(object.isMesh){geometries.add(object.geometry);materials.add(object.material);}});for(const geometry of geometries)geometry.dispose();for(const material of materials)material.dispose();bump.dispose();shadowTexture.dispose();renderer.dispose();}
  });
  window.addEventListener('pageshow',()=>{if(!disposed){last=0;requestDraw();}});
  fallback.hidden=true;for(const button of [waveButton,hopButton,motionButton,resetButton])button.disabled=false;
  stage.dataset.status='ready';stage.dataset.bodyShape='continuous';stage.dataset.playMode='soft-box';stage.dataset.dragging='false';controls();resize();requestDraw();
}
if(canvas)start().catch(unavailable);
