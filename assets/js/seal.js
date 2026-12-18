// Original procedural harbor seal study. Three.js is vendored locally (MIT).
const canvas = document.querySelector('#seal-canvas');
const fallback = document.querySelector('#seal-fallback');
const waveButton = document.querySelector('#seal-wave');
const motionButton = document.querySelector('#seal-motion');
const stage = document.querySelector('#seal-stage');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
let paused = preference.matches, visible = true, frame = 0, disposed = false;
function unavailable() {
  canvas.hidden = true;
  fallback.hidden = false;
  fallback.textContent = 'The seal is taking a nap. Your browser could not start 3D.';
  waveButton.disabled = motionButton.disabled = true;
  stage.dataset.status = 'fallback';
}
async function start() {
  const T = await import('../vendor/three.module.min.js');
  const renderer = new T.WebGLRenderer({canvas, alpha:true, antialias:true, powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(34, 1, .1, 30);
  camera.position.set(0,1.35,6.5);
  camera.lookAt(0,0,0);
  scene.add(new T.HemisphereLight(0xf6fbff,0x8299b6,3));
  const key = new T.DirectionalLight(0xfff7eb,4.5);
  key.position.set(-3,5,4); key.castShadow = true;
  key.shadow.mapSize.set(1024,1024);
  key.shadow.camera.left=-3;key.shadow.camera.right=3;key.shadow.camera.top=3;key.shadow.camera.bottom=-3;
  key.shadow.bias=-.0006;scene.add(key);
  const rim = new T.DirectionalLight(0xb7d8ff,2);rim.position.set(3,2,-3);scene.add(rim);
  // Seeded, fine bump texture: the model remains lightweight and fully local.
  let seed = 4711;
  function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
  const textureCanvas=document.createElement('canvas');textureCanvas.width=textureCanvas.height=128;
  const context=textureCanvas.getContext('2d');
  const pixels=context.createImageData(128,128);
  for(let i=0;i<pixels.data.length;i+=4){const c=180+Math.floor(random()*65);pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=c;pixels.data[i+3]=255;}
  context.putImageData(pixels,0,0);
  const bump=new T.CanvasTexture(textureCanvas);bump.wrapS=bump.wrapT=T.RepeatWrapping;bump.repeat.set(5,5);
  const fur = new T.MeshStandardMaterial({color:0xe5e3dc,roughness:.94,bumpMap:bump,bumpScale:.025});
  const muzzleMat = new T.MeshStandardMaterial({color:0xfaf5e9,roughness:.9});
  const eyeMat = new T.MeshPhysicalMaterial({color:0x101922,roughness:.13,clearcoat:1,clearcoatRoughness:.04});
  const noseMat = new T.MeshStandardMaterial({color:0x343b40,roughness:.45});
  const spotMat = new T.MeshStandardMaterial({color:0x8d989c,roughness:1,transparent:true,opacity:.48});
  const whiskerMat = new T.MeshStandardMaterial({color:0x89979e,roughness:.8});
  const sphere = new T.SphereGeometry(1,40,28);
  function ellipsoid(parent,mat,pos,scale){const m=new T.Mesh(sphere,mat);m.position.set(...pos);m.scale.set(...scale);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
  const pup=new T.Group();scene.add(pup);pup.rotation.y=-.18;
  const body=ellipsoid(pup,fur,[.28,-.18,-.15],[1.13,.58,.68]);body.rotation.z=-.11;
  const head=new T.Group();head.position.set(-.63,.21,.4);pup.add(head);
  ellipsoid(head,fur,[0,0,0],[.72,.68,.64]);
  ellipsoid(head,muzzleMat,[-.18,-.19,.56],[.30,.24,.16]);
  ellipsoid(head,muzzleMat,[.18,-.19,.56],[.30,.24,.16]);
  const eyes=[];
  for(const sign of [-1,1]){
    const eye=ellipsoid(head,eyeMat,[sign*.34,.13,.552],[.115,.14,.07]);eyes.push(eye);
    ellipsoid(head,new T.MeshBasicMaterial({color:0xffffff}),[sign*.34-.024,.177,.615],[.027,.03,.013]);
    ellipsoid(head,fur,[sign*.37,.29,.50],[.17,.075,.10]);
    for(let j=0;j<3;j++){
      const curve=new T.QuadraticBezierCurve3(new T.Vector3(sign*.22,-.18-j*.045,.69),new T.Vector3(sign*.54,-.16-j*.07,.75),new T.Vector3(sign*.84,-.09-j*.14,.66));
      head.add(new T.Mesh(new T.TubeGeometry(curve,12,.006,4,false),whiskerMat));
    }
    for(let j=0;j<4;j++)ellipsoid(head,noseMat,[sign*(.15+random()*.13),-.12-random()*.14,.706],[.012,.012,.005]);
  }
  const nose=ellipsoid(head,noseMat,[0,-.075,.72],[.12,.085,.065]);
  const smile=new T.QuadraticBezierCurve3(new T.Vector3(-.12,-.29,.708),new T.Vector3(0,-.37,.74),new T.Vector3(.12,-.29,.708));
  head.add(new T.Mesh(new T.TubeGeometry(smile,16,.009,5,false),noseMat));
  const leftPivot=new T.Group();leftPivot.position.set(-.72,-.48,.26);pup.add(leftPivot);
  const left=ellipsoid(leftPivot,fur,[-.35,-.02,.15],[.56,.13,.26]);left.rotation.z=.12;
  const rightPivot=new T.Group();rightPivot.position.set(.63,-.47,.34);pup.add(rightPivot);
  const right=ellipsoid(rightPivot,fur,[.35,-.01,.17],[.57,.12,.25]);right.rotation.y=-.3;
  for(const sign of [-1,1]){
    const tail=ellipsoid(pup,fur,[1.39,-.34,-.47+sign*.23],[.47,.13,.23]);
    tail.rotation.y=sign*.55;tail.rotation.z=.1;
  }
  // Harbor seal spots conform to the body's surface instead of floating in space.
  for(let i=0;i<37;i++){
    const theta=.32+random()*2.48,phi=.35+random()*2.25;
    const x=.28+Math.cos(theta)*1.115;
    const y=-.18+Math.sin(theta)*Math.cos(phi)*.58;
    const z=-.15+Math.sin(theta)*Math.sin(phi)*.68;
    const normal=new T.Vector3((x-.28)/1.13,(y+.18)/.58,(z+.15)/.68).normalize();
    const spot=ellipsoid(pup,spotMat,[x,y,z],[.025+random()*.025,.04+random()*.04,.006]);
    spot.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),normal);
  }
  const ground = new T.Mesh(new T.CircleGeometry(2.8,64),new T.ShadowMaterial({opacity:.13}));
  ground.rotation.x=-Math.PI/2;ground.position.y=-.77;ground.receiveShadow=true;scene.add(ground);
  let rotation=-.18, gazeX=0,gazeY=0,drag=null,wave=0,time=0,last=0,manualPose=false;
  function draw(now=0){
    frame=0;
    if(disposed)return;
    const dt=last?Math.min((now-last)/1000,.04):0;last=now;
    if(!paused){time+=dt;wave=Math.max(0,wave-dt);}
    pup.rotation.y=paused?rotation:pup.rotation.y+(rotation-pup.rotation.y)*.14;
    body.scale.y=.58*(paused?1:1+Math.sin(time*2.1)*.018);
    head.rotation.y+=(gazeX*.13-head.rotation.y)*.12;
    head.rotation.x+=(-gazeY*.09-head.rotation.x)*.12;
    head.rotation.z=paused?0:Math.sin(time*1.3)*.025;
    const blink=!paused&&time%5.6>5.43?.10:1;
    for(const eye of eyes)eye.scale.y=.14*blink;
    leftPivot.rotation.z=manualPose?-.75:wave>0?-.45-Math.sin(wave*13)*.42:0;
    rightPivot.rotation.z=paused?0:Math.sin(time*1.4)*.025;
    renderer.render(scene,camera);
    if(!paused&&visible&&!document.hidden)frame=requestAnimationFrame(draw);
  }
  function requestDraw(){if(!frame&&!disposed)frame=requestAnimationFrame(draw);}
  function resize(){const {width,height}=stage.getBoundingClientRect();if(width&&height){renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();requestDraw();}}
  const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(stage);
  const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible){last=0;requestDraw();}else{cancelAnimationFrame(frame);frame=0;}});
  intersection.observe(stage);
  function controls(){motionButton.textContent=paused?'Play motion':'Pause motion';motionButton.setAttribute('aria-pressed',String(paused));stage.dataset.motion=paused?'paused':'playing';}
  function sayHello(){if(paused){manualPose=!manualPose;waveButton.textContent=manualPose?'Flipper down':'Say hello';}else{wave=2.2;}stage.dataset.greeting='hello';requestDraw();}
  waveButton.addEventListener('click',sayHello);
  motionButton.addEventListener('click',()=>{paused=!paused;manualPose=false;waveButton.textContent='Say hello';last=0;controls();requestDraw();});
  preference.addEventListener('change',event=>{paused=event.matches;controls();requestDraw();});
  canvas.addEventListener('pointerdown',event=>{drag={x:event.clientX,y:event.clientY,rotation,moved:false};});
  canvas.addEventListener('pointermove',event=>{
    const box=canvas.getBoundingClientRect();gazeX=(event.clientX-box.left)/box.width*2-1;gazeY=(event.clientY-box.top)/box.height*2-1;
    if(drag){const delta=event.clientX-drag.x;if(Math.abs(delta)>5){drag.moved=true;canvas.setPointerCapture(event.pointerId);}rotation=drag.rotation+delta*.012;requestDraw();}
    else if(!paused)requestDraw();
  });
  canvas.addEventListener('pointerup',()=>{if(drag&&!drag.moved)sayHello();drag=null;});
  canvas.addEventListener('pointercancel',()=>{drag=null;});
  canvas.addEventListener('pointerleave',()=>{gazeX=gazeY=0;});
  canvas.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();rotation+=event.key==='ArrowLeft'?-.25:.25;requestDraw();}if(event.key==='Enter'||event.key===' '){event.preventDefault();sayHello();}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else{last=0;requestDraw();}});
  canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();cancelAnimationFrame(frame);frame=0;unavailable();});
  canvas.addEventListener('webglcontextrestored',()=>location.reload(),{once:true});
  window.addEventListener('pagehide',event=>{cancelAnimationFrame(frame);frame=0;if(!event.persisted){disposed=true;resizeObserver.disconnect();intersection.disconnect();scene.traverse(object=>{if(object.isMesh){object.geometry.dispose();if(object.material)object.material.dispose();}});bump.dispose();renderer.dispose();}},{once:true});
  window.addEventListener('pageshow',()=>{if(!disposed){last=0;requestDraw();}});
  fallback.hidden=true;waveButton.disabled=motionButton.disabled=false;stage.dataset.status='ready';controls();resize();requestDraw();
}
if(canvas)start().catch(unavailable);
