import * as T from 'three'
import {RoundedBoxGeometry as Round} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
const s=new T.Scene,room=new T.Group, roof=new T.Group;s.add(room,roof)
const ink=0x282526,iv=0xf6efdf,br=0x987860,light=0xffe2ac, mats={},cube=new T.BoxGeometry, cylinder=new T.CylinderGeometry(1,1,1,48),sphere=new T.SphereGeometry(1,14,10)
let group=room
function mesh(g,c,x,y,z,w=1,h=1,d=1){
let m=new T.Mesh(g,mats[c]??=new T.MeshStandardMaterial({color:c,emissive:c===light?0xffc77a:c===0xbde6fa?0x80aaca:0,roughness:.72}))
m.position.set(x,y,z);m.scale.set(w,h,d);group.add(m);m.castShadow=group===room&&y<1.4;m.receiveShadow=true;return m}
let b=(x,y,z,w,h,d,c)=>mesh(cube,c,x,y,z,w,h,d), cy=(x,y,z,r,h,c)=>mesh(cylinder,c,x,y,z,r,h,r)
b(0,-.09,0,8,.15,6,0x756d68)
for(let i=0;i<10;i++)for(let j=0;j<8;j++)b(i*.8-3.6,-.012,j*.75-2.625,.795,.024,.745,[0xaca6a0,0xb4ada6,0xafa9a3][(i*i+j)%3])
b(0,1.55,-3,8,3.1,.1,iv)
for(let i=0;i<7;i++)b(-3.56+.87*i,1.55,-2.9,.862,3.1,.1,i<3?0x978d80:0x5c5350)
b(-4,1.55,0,.1,3.1,6,0xbcb3a4)
b(1.42,1.55,-.52,1.32,3.1,.55,ink)
b(1.42,2.16,-.22,1.05,.49,.06,0x101013)
b(1.42,2.16,-.18,.99,.43,.03,0xffd498)
for(let i=0;i<14;i++)b(1.03+i*.06,2.15+.06*Math.sin(i),-.16+i*.001,.12,.055,.009,[0xd24c32,0x366579,0x312f32][i%3]).rotation.z=Math.sin(i*2)
b(-.32,1.42,-2.77,2.03,1.31,.12,ink)
b(-.32,1.42,-2.7,1.92,1.19,.03,0xe4edee)
for(let i=0;i<5;i++){b(-.93,1.76-i*.08,-2.67,.47-i*.05,.025,.01,0x475262)
for(let j=0;j<6;j++)cy(-.48+j*.18,1.7-i*.15,-2.67,.046,.01,i===0&&j%2?0xbf4730:0xc0cccc).rotation.x=1.571}
for(let i=0;i<3;i++)for(let j=0;j<6;j++)b(2.58+i*.43+.075*Math.sin(j*3+i),.58+j*.37,-2.83,.42,.36,.05,[0x849d99,0xc7dfe4,0x9cb4ba][(i+j*j)%3])
function seat(x,z,w,d,c){
let g=new Round(w,.33,d,4,.16),p=g.attributes.position
for(let i=0;i<p.count;i++){let u=p.getX(i)/w;p.setZ(i,p.getZ(i)+.16*Math.cos(u*5))}
g.computeVertexNormals();mesh(g,c,x,.355,z)
for(let a of [-1,1])for(let k of [-1,1])cy(x+a*w*.39,.1,z+k*d*.27,.035,.2,ink)}
seat(-.82,.35,2.72,.83,0xc4563d);seat(-.88,-.74,2.3,.68,0xb64933);seat(-2.99,-.25,1.18,.74,0xcd6246);seat(-2.46,-1.52,1.13,.78,0xc55539)
for(let [x,z] of [[-.32,1.36],[.38,1.36],[1,.15],[1.53,.15]]){
cy(x,.307,z,.227,.35,iv);cy(x,.485,z,.215,.013,0xe4d9c7)
for(let a=0;a<6;a+=1.571)cy(x+.228*Math.cos(a),.136,z+.228*Math.sin(a),.011,.27,br)}
for(let [x,z] of [[-.93,-1.65],[.47,-.77],[-3,1.4]]){
cy(x,.35,z,.024,.7,br);cy(x,.02,z,.22,.04,ink);cy(x,.71,z,.39,.04,ink);cy(x,.79,z,.055,.12,iv);cy(x,.851,z,.048,.005,0x503325)}
for(let x of [-3.45,-2.55]){cy(x,.43,1.97,.27,.06,ink);for(let k of [-1,1])for(let l of [-1,1])cy(x+k*.18,l>0?.39:.21,1.97+l*.17,.017,l>0?.78:.42,ink);b(x,.74,2.15,.54,.12,.05,ink)}
mesh(new Round(.42,.72,.32,3,.06),0x22404a,2.01,.416,.32)
for(let i=0;i<7;i++)b(1.86+i*.05,.42,.48,.021,.62,.014,0x41616b)
for(let x of [1.87,2.15]){cy(x,.05,.32,.04,.1,ink);cy(x,.91,.32,.01,.28,br)}b(2.01,1.05,.32,.3,.04,.04,ink)
for(let [x,z] of [[2.56,-.22],[2.64,-2.12],[3.55,-2.2]]){
cy(x,.16,z,.16,.32,0x939897)
for(let i=0;i<34;i++){let a=i*2.4,r=.1+i*.004
mesh(sphere,i<20&&z> -1?0xdc163a:[0x3d652e,0x668744,0x94ad57][i%3],x+r*Math.sin(a),.75-i*.011,z+r*Math.cos(a),.07,.21,.04).rotation.set(.45+i*.03,a,0,'YXZ')}}
b(3.93,.23,0,.14,.46,6,iv)
for(let z of [-2.93,-1.5,0,1.5,2.93])b(3.93,1.73,z,.075,2.6,.07,iv)
let glass=b(3.946,1.74,0,.018,2.6,6,0x99cce4);Object.assign(glass.material,{transparent:true,opacity:.21,depthWrite:false});glass.castShadow=false
for(let x of [1.64,3.36]){
mesh(new Round(.72,.4,.73,3,.14),0x9caabb,x,.27,2.28)
mesh(new Round(.74,.71,.2,3,.1),0xbac6ce,x,.53,2.57)
for(let k of [-1,1])mesh(new Round(.14,.43,.64,3,.07),0xbac6ce,x+k*.32,.44,2.3)}
cy(2.51,.51,2.14,.34,.04,ink);cy(2.51,.25,2.14,.025,.5,ink);cy(2.51,.02,2.14,.21,.04,ink)
cy(3.55,.23,1.27,.22,.46,0x766a61);cy(3.55,1.1,1.27,.034,1.6,0x785135)
for(let i=0;i<56;i++){let a=i*2.4,r=.32*Math.sin(i*.056)
mesh(sphere,[0x56783c,0x779447,0x94ad57][i%3],3.55+r*Math.sin(a),2.32-i*.018,1.27+r*Math.cos(a),.102,.24,.065).rotation.set(1,a,0,'YXZ')}
b(-3.05,.94,1.36,1.72,.05,.62,0x75675d)
for(let x of [-3.81,-2.29])for(let z of [1.11,1.6])b(x,.47,z,.04,.94,.04,ink)
group=roof;b(-.95,3.16,0,6.1,.12,6,ink);b(3.05,3.2,0,1.9,.05,6,0xbde6fa)
for(let x of [2.2,3.1,3.92])b(x,3.1,0,.08,.15,6,iv)
for(let z=-3;z<=3;z++)b(3.05,3.1,z,1.9,.12,.065,iv)
cy(-1.58,3,0,1.71,.14,0x141416);cy(-1.58,2.92,0,1.62,.025,0x948b83)
for(let r of [.95,1.6])mesh(new T.TorusGeometry(r,.014,8,80),ink,-1.58,2.89,0).rotation.x=1.571
for(let z of [-1.86,1.86]){b(-1.32,2.9,z,4.95,.06,.06,ink);for(let x of [-3,-1.3,.4])b(x,2.86,z,.88,.02,.029,light)}
for(let z of [-2,-1,0,1,2])cy(1.23,3.092,z,.056,.025,light)
s.background=new T.Color(0xeae6de);s.add(new T.HemisphereLight(0xfffafa,0xffdfc7,1.65))
let sun=new T.DirectionalLight(0xffefdb,2.05);sun.position.set(5,9,4);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.014;s.add(sun)
let lamp=new T.PointLight(0xffbf7b,3,5);lamp.position.set(-1,2.45,.42);s.add(lamp)
const cam=new T.PerspectiveCamera(58,1,.03,80),renderer=new T.WebGLRenderer({antialias:true});document.body.append(renderer.domElement);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.setPixelRatio(Math.min(devicePixelRatio,2))
let controls=new OrbitControls(cam,renderer.domElement);controls.maxPolarAngle=1.555;controls.minDistance=.7;controls.maxDistance=24
function draw(){roof.visible=cam.position.y<3.1;renderer.render(s,cam)}
controls.addEventListener('change',draw)
function view(i){let k=Math.max(1,.57/cam.aspect);cam.position.set(...[[1.05,1.35,5.35],[4*k,6*k,8*k],[0,9*k,.01],[2.53,1.55,2.84]][i]);controls.target.set(...[[.41,1.42,-.87],[0,.85,0],[0,0,0],[2.91,1.85,-1.46]][i]);controls.update();draw();if(document.querySelector('.pin'))place();document.querySelectorAll('nav button').forEach((e,j)=>e.className=i===j?'on':'')}
onresize=()=>{if(document.body.classList.contains("playing")){sizeGame();return}cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<.7?93:62;cam.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);view(0)};onresize()
document.querySelectorAll('nav button').forEach((e,i)=>e.onclick=()=>view(i))
window.model=room
const spots=[
['畫作牆',3.5,[1.42,2.16,-.15],[1.42,1.85,1.19]],
['天窗走廊',2.5,[2.96,1.62,-2.69],[2.51,1.52,1.65]],
['窗邊座位',9.4,[2.5,.63,2.12],[1.34,1.46,.79]]]
const el=id=>document.getElementById(id),dlg=document.querySelector('dialog'),img=el('photo')
let current=0,startX
function show(n){
 current=(n+spots.length)%spots.length
 const [name,t]=spots[current]
 el('title').textContent='0'+(current+1)+' / 03　'+name
 img.alt=name;img.src='shot'+t+'.jpg'
 if(!dlg.open)dlg.showModal()
}
el('photos').onclick=()=>show(current)
el('exit').onclick=()=>dlg.close()
el('prev').onclick=()=>show(current-1)
el('next').onclick=()=>show(current+1)
img.ontouchstart=e=>startX=e.touches[0].clientX
img.ontouchend=e=>{let dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>36)show(current-Math.sign(dx))}
dlg.onkeydown=e=>{if(e.key==='ArrowRight')show(current+1);if(e.key==='ArrowLeft')show(current-1)}
el('go').onclick=()=>{
 dlg.close();cam.position.set(...spots[current][3]);controls.target.set(...spots[current][2])
 document.querySelectorAll('nav button').forEach(b=>b.className='')
 controls.update();draw();place()
}
const pins=spots.map(([name],i)=>{
 const p=document.createElement('button');p.className='pin';p.textContent='0'+(i+1);p.setAttribute('aria-label',name+'實景');p.onclick=()=>show(i);document.body.append(p);return p})
function place(){
 const used=[]
 pins.forEach((p,i)=>{
 const v=new T.Vector3(...spots[i][2]).project(cam),x=(1+v.x)*innerWidth/2,y=(1-v.y)*innerHeight/2
 p.hidden=v.z>1||v.z< -1||x<23||x>innerWidth-23||y<90||y>innerHeight-108||used.some(([a,b])=>Math.hypot(x-a,y-b)<51)
 if(!p.hidden){used.push([x,y]);p.style.left=x+'px';p.style.top=y+'px'}
 })}
controls.addEventListener('change',place);addEventListener('resize',place);place()

// Arcade layer, separate from the tour and its downloadable models.
const arena=new T.Group,cat=new T.Group,navy=0x20243f,gold=0xffac28
s.add(arena);arena.add(cat);arena.visible=false;group=cat
mesh(sphere,0x12858b,0,.31,0,.17,.21,.14)
mesh(sphere,gold,0,.61,0,.238,.209,.21)
const feet=[]
for(let a of [-1,1]){
 mesh(new T.ConeGeometry(.103,.21,5),gold,a*.15,.797,0).rotation.z=-a*.24
 mesh(sphere,navy,a*.086,.62,-.19,.026,.038,.017)
 mesh(sphere,gold,a*.177,.32,0,.064,.096,.063)
 feet.push(mesh(sphere,navy,a*.086,.089,0,.08,.09,.11))
 b(a*.075,.64,.202,.024,.087,.012,0xad4a21)
}
cy(0,.447,0,.176,.07,0xee3844)
b(-.06,.34,.169,.089,.23,.03,0xef3142).rotation.z=-.35
mesh(sphere,iv,0,.554,-.184,.08,.045,.032)
const pulse=new T.Mesh(new T.RingGeometry(.87,1,56),new T.MeshBasicMaterial({color:0x53ffec,side:T.DoubleSide,transparent:true,depthWrite:false}))
pulse.rotation.x=-Math.PI/2;pulse.position.y=.42;cat.add(pulse)
const swipe=new T.Group;cat.add(swipe);group=swipe;mesh(sphere,0x54ffeb,.23,.42,-.39,.051,.054,.29);mesh(sphere,iv,.23,.42,-.4,.055,.058,.218)
const bugs=[]
for(let n=0;n<5;n++){
 let bug=new T.Group;arena.add(bug);group=bug;bugs.push(bug)
 mesh(sphere,navy,0,0,0,.119,.12,.22)
 mesh(sphere,0xf6bb22,0,0,-.08,.123,.118,.066)
 mesh(sphere,navy,0,.024,.15,.146,.131,.114)
 const wings=bug.userData.wings=[]
 for(let a of [-1,1]){
 mesh(sphere,0xff174e,a*.078,.055,.231,.056,.062,.042)
 wings.push(mesh(sphere,0x92f8ff,a*.18,.127,-.03,.19,.021,.075))
 for(let i=-1;i<=1;i++)b(.116*a,-.105,i*.082,.015,.22,.016,navy).rotation.z=a*.7
 }
 b(0,-.009,.351,.019,.02,.21,navy)
}
group=room
let active=false,score,hp,elapsed,last,cd,immune,pressed=false,keys={},dx=0,dz=0,raf,queued=false
const hud=el('hud'),pad=el('pad'),hit=el('hit'),pos=cat.position,clamp=T.MathUtils.clamp
const gameCam=cam.clone()
function sizeGame(){
 gameCam.aspect=innerWidth/innerHeight;gameCam.fov=gameCam.aspect<.7?78:62;gameCam.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));renderer.setSize(innerWidth,innerHeight)
}
function steer(e){
 let rect=pad.getBoundingClientRect(),x=e.clientX-rect.left-58,z=e.clientY-rect.top-58,f=Math.max(36,Math.hypot(x,z))
 dx=x/f;dz=z/f;el('nub').style.transform='translate('+dx*32+'px,'+dz*32+'px)'
}
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);steer(e)}
pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))steer(e)}
function resetPad(){dx=dz=0;el('nub').style.transform=''}
pad.onlostpointercapture=resetPad
hit.onpointerdown=e=>{hit.setPointerCapture(e.pointerId);pressed=queued=true}
hit.onlostpointercapture=()=>pressed=false
hud.oncontextmenu=e=>e.preventDefault()
onkeydown=e=>{if(active){keys[e.code]=true;if(e.code==='Space')e.preventDefault()}}
onkeyup=e=>delete keys[e.code]
onblur=()=>{keys={};pressed=queued=false;resetPad()}
function spawn(m,i){
 let x,z
 do{x=Math.random()*6.8-3.4;z=Math.random()*4.6-2.3}while(Math.hypot(x-pos.x,z-pos.z)<2.2||(x>.48&&x<2.35&&z<0&&z> -1.1))
 if(i===0){x=-.89;z=.49}
 if(i===1){x=.51;z=.33}
 m.position.set(x,.87,z);m.visible=true;m.userData.delay=0
}
const barriers=[[-.82,.35,1.54,.64],[-.88,-.74,1.32,.51],[-2.99,-.25,.76,.54],[-2.46,-1.52,.75,.53],[1.42,-.52,.84,.46],[1.51,.22,.82,.38],[-3,1.6,1.01,.74],[2.52,2.28,1.41,.55],[3.53,1.26,.37,.38],[2.6,-.2,.34,.34],[-.32,1.36,.37,.37],[.38,1.36,.37,.37],[-.93,-1.65,.45,.45],[.47,-.77,.45,.45]]
function free(x,z){return Math.abs(x)<3.68&&Math.abs(z)<2.61&&!barriers.some(([a,b,w,d])=>Math.abs(x-a)<w&&Math.abs(z-b)<d)}
const ray=new T.Raycaster,covered=[]
function follow(){
 gameCam.position.set(pos.x,2.25,pos.z+2.12);gameCam.lookAt(pos.x,.55,pos.z-.52)
 for(let o of covered)o.visible=true
 covered.length=0
 const target=pos.clone();target.y=.37
 ray.set(gameCam.position,target.clone().sub(gameCam.position).normalize());ray.far=gameCam.position.distanceTo(target)
 for(let {object} of ray.intersectObjects(room.children,false)){covered.push(object);object.visible=false}
 roof.visible=false;renderer.render(s,gameCam)
}
function loop(now){
 if(!active)return
 let dt=Math.min(.1,(now-last)/1000);last=now;elapsed+=dt;cd-=dt;immune-=dt
 let x=dx+Number(!!(keys.KeyD||keys.ArrowRight))-Number(!!(keys.KeyA||keys.ArrowLeft)),z=dz+Number(!!(keys.KeyS||keys.ArrowDown))-Number(!!(keys.KeyW||keys.ArrowUp))
 let step=dt*2.2/Math.max(1,Math.hypot(x,z))
 if(free(pos.x+x*step,pos.z))pos.x+=x*step
 if(free(pos.x,pos.z+z*step))pos.z+=z*step
 if(x||z)cat.rotation.y=Math.atan2(-x,-z)
 feet.forEach((m,i)=>m.position.z=x||z?Math.sin(elapsed*16+i*Math.PI)*.092:0)
 let strike=cd<=0&&(pressed||queued||keys.Space)
 if(strike){cd=.55;queued=false}
 swipe.rotation.y=cd>.24?(.55-cd)*20:0
 pulse.visible=cd>.24;pulse.scale.setScalar(.18+(.55-cd)*3.6);pulse.material.opacity=Math.max(0,(cd-.24)*3.3)
 bugs.forEach((m,i)=>{
 if(!m.visible){if((m.userData.delay-=dt)<=0)spawn(m);return}
 let q=m.position,a=pos.x-q.x,b=pos.z-q.z,d=Math.hypot(a,b)
 m.rotation.y=Math.atan2(a,b)
 q.y=.83+.093*Math.sin(elapsed*5+i)
 m.userData.wings.forEach((w,j)=>w.rotation.z=(j?1:-1)*Math.sin(now*.042)*.8)
 if(strike&&d<1.28){score++;m.visible=false;m.userData.delay=1;return}
 if(d<.36&&immune<=0){hp--;immune=1.35;spawn(m);return}
 if(d>.28){let f=dt*(.36+score*.025+i*.035)/d;q.x+=a*f;q.z+=b*f}
 })
 hud.classList.toggle('ouch',immune>1)
 el('life').textContent='♥'.repeat(hp)+'♡'.repeat(5-hp)
 el('count').textContent=Math.min(12,score)+' / 12';el('time').textContent=Math.max(0,Math.ceil(45-elapsed))+'s'
 el('hint').hidden=elapsed>4
 follow()
 if(score>=12||hp<=0||elapsed>=45){
 active=false;el('result').hidden=false;el('out').textContent=score>=12?'休息區守住了！':hp<=0?'被叮滿頭包！':'時間到！'
 el('record').textContent='擊退 '+Math.min(12,score)+' 隻 ｜ '+elapsed.toFixed(1)+' 秒';return}
 raf=requestAnimationFrame(loop)
}
function start(){
 cancelAnimationFrame(raf);document.body.classList.add('playing');controls.enabled=false
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
 sizeGame();arena.visible=active=true;el('result').hidden=true;onblur()
 score=elapsed=immune=cd=0;hp=5;pos.set(-.65,0,2.14);cat.rotation.y=0;bugs.forEach(spawn);last=performance.now();loop(last)
}
el('play').onclick=el('again').onclick=start
el('quit').onclick=()=>{
 active=arena.visible=false;cancelAnimationFrame(raf);document.body.classList.remove('playing')
 covered.forEach(o=>o.visible=true);covered.length=0;controls.enabled=true;renderer.shadowMap.autoUpdate=true;renderer.setPixelRatio(Math.min(devicePixelRatio,2));cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<.7?93:62;renderer.setSize(innerWidth,innerHeight);cam.updateProjectionMatrix();draw();place()
}
