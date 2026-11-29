import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const host = document.querySelector('#scene');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x8dc4dc);
scene.fog = new THREE.Fog(0x8dc4dc, 65, 230);
const camera = new THREE.PerspectiveCamera(62, innerWidth/innerHeight, .1, 500);
camera.position.set(0, 5.2, 11);
const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
host.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff,0x567044,2.0));
const sun = new THREE.DirectionalLight(0xffffff,2.1); sun.position.set(-8,18,9); sun.castShadow=true; scene.add(sun);

const mat=(color,roughness=1)=>new THREE.MeshStandardMaterial({color,roughness});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(500,500),mat(0x57944b)); ground.rotation.x=-Math.PI/2; ground.position.y=-.08; ground.receiveShadow=true; scene.add(ground);
const road=new THREE.Mesh(new THREE.PlaneGeometry(11,500),mat(0x34383c)); road.rotation.x=-Math.PI/2; road.position.y=0; road.receiveShadow=true; scene.add(road);
for(const x of [-5.25,5.25]){const line=new THREE.Mesh(new THREE.BoxGeometry(.13,.025,500),mat(0xe8e1c9));line.position.set(x,.025,0);scene.add(line)}
for(let z=-240;z<250;z+=9){const dash=new THREE.Mesh(new THREE.BoxGeometry(.16,.03,4.5),mat(0xf5e8b5));dash.position.set(0,.03,z);dash.userData.moving=true;scene.add(dash)}
// Green paddy fields, roadside trees and simple Bangladesh-style village homes.
for(let i=0;i<90;i++){
  const z=-220+Math.random()*450, side=Math.random()<.5?-1:1, x=side*(9+Math.random()*24);
  if(Math.random()<.68){
    const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.16,.23,2,6),mat(0x725033)); trunk.position.set(x,1,z);trunk.userData.moving=true; trunk.castShadow=true; scene.add(trunk);
    const crown=new THREE.Mesh(new THREE.SphereGeometry(1.25,7,6),mat([0x286b35,0x367c39,0x47883b][i%3])); crown.position.set(x,2.7,z);crown.userData.moving=true; crown.scale.set(1,1.15,1); crown.castShadow=true; scene.add(crown);
  }else{
    const house=new THREE.Group();
    const body=new THREE.Mesh(new THREE.BoxGeometry(3,2.1,3),mat(0xd6c29a));
    body.position.y=1.05; house.add(body);
    const roof=new THREE.Mesh(new THREE.ConeGeometry(2.5,.9,4),mat(0x914c32)); roof.position.y=2.55; roof.rotation.y=Math.PI/4; house.add(roof);
    house.position.set(x,0,z);house.userData.moving=true; scene.add(house);
  }
}
function makeVehicle(type){
  const g=new THREE.Group();
  const isBus=type==='bus', bodyMat=mat(isBus?0xd9a51d:0x1769a8,.55);
  const body=new THREE.Mesh(new THREE.BoxGeometry(isBus?2.25:1.85,isBus?2.5:.95,isBus?6.4:3.8),bodyMat);
  body.position.y=isBus?1.55:.85; body.castShadow=true; g.add(body);
  const glass=new THREE.Mesh(new THREE.BoxGeometry(isBus?2.05:1.65,isBus?1.05:.52,isBus?3.8:1.8),mat(0x183747,.25));
  glass.position.set(0,isBus?2.35:1.25,isBus?-.45:-.25); g.add(glass);
  const bumper=new THREE.Mesh(new THREE.BoxGeometry(isBus?2.3:1.9,.25,.18),mat(0x22272b));
  bumper.position.set(0,isBus?.42:.42,isBus?3.22:1.92);g.add(bumper);
  for(const x of [-.98,.98]) for(const z of (isBus?[-2.1,2.1]:[-1.25,1.25])){
    const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.43,.43,.24,12),mat(0x17191b));
    wheel.rotation.z=Math.PI/2;wheel.position.set(x,.48,z);g.add(wheel);
  }
  g.position.set(0,0,5);g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g;
}
let vehicleType='bus', vehicle=makeVehicle(vehicleType);scene.add(vehicle);
let speed=0, steer=0, accelerating=false, braking=false, left=false, right=false;
const speedEl=document.querySelector('#speed'), nameEl=document.querySelector('#vehicleName'), switchBtn=document.querySelector('#switchVehicle');
switchBtn.addEventListener('click',()=>{scene.remove(vehicle);vehicleType=vehicleType==='bus'?'car':'bus';vehicle=makeVehicle(vehicleType);scene.add(vehicle);nameEl.textContent=vehicleType.toUpperCase();switchBtn.textContent=vehicleType==='bus'?'Switch to Car':'Switch to Bus';});
document.querySelectorAll('[data-control]').forEach(btn=>{
 const key=btn.dataset.control;
 const down=e=>{e.preventDefault();if(key==='left')left=true;if(key==='right')right=true;if(key==='accelerate')accelerating=true;if(key==='brake')braking=true};
 const up=e=>{e.preventDefault();if(key==='left')left=false;if(key==='right')right=false;if(key==='accelerate')accelerating=false;if(key==='brake')braking=false};
 btn.addEventListener('pointerdown',down);btn.addEventListener('pointerup',up);btn.addEventListener('pointerleave',up);btn.addEventListener('pointercancel',up);
});
addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='a')left=true;if(e.key==='ArrowRight'||e.key==='d')right=true;if(e.key==='ArrowUp'||e.key==='w')accelerating=true;if(e.key==='ArrowDown'||e.key==='s')braking=true});
addEventListener('keyup',e=>{if(e.key==='ArrowLeft'||e.key==='a')left=false;if(e.key==='ArrowRight'||e.key==='d')right=false;if(e.key==='ArrowUp'||e.key==='w')accelerating=false;if(e.key==='ArrowDown'||e.key==='s')braking=false});
const clock=new THREE.Clock();
function animate(){
 requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);
 if(accelerating)speed=Math.min(speed+24*dt,vehicleType==='bus'?85:125);else speed=Math.max(0,speed-7*dt);
 if(braking)speed=Math.max(0,speed-48*dt);
 steer+=( (right?1:0)-(left?1:0))*dt*1.8;steer*=Math.pow(.02,dt);
 vehicle.position.x=THREE.MathUtils.clamp(vehicle.position.x+steer*speed*.018*dt,-3.6,3.6);
 vehicle.rotation.y=-steer*.18;
 // Move the road scenery toward the player to create forward motion.
 const travel=speed*dt*.24;const travel=speed*dt*.65;
 for(const obj of scene.children){if(obj.userData.moving){obj.position.z+=travel;if(obj.position.z>16)obj.position.z-=450}}
 // The camera follows smoothly from behind.
 camera.position.x+=(vehicle.position.x*.55-camera.position.x)*Math.min(1,dt*3);
 camera.lookAt(vehicle.position.x*.25,1.1,-8);
 speedEl.textContent=Math.round(speed)+' km/h';
 renderer.render(scene,camera);
}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
