import{k as K,T as oe,G,V as y,e as rt,q as at,b as Z,o as xe,d as we,S as ve,r as be,h as Se,W as ae,P as re,i as Me,A as Pe,s as ze,f as ke,j as Ce,E as Ee,a as Lt,t as Ie,n as Rt,u as St,v as N,w as Be,x as Tt,y as le,z as Le,J as it,U as ce,K as Te,L as st,M as Dt,N as lt,O as De,g as _e,C as Ae,B as Ge,X as Oe,p as Vt,Y as We}from"./riveElement-BgxvrcGa.js";const he=new K,Re=new oe,Mt={Orange:12810328,Grey:14539214,"Grey 2":11907753,Mat:16777215},Q={};function Pt(r){return Q[r]||(Q[r]=new Z({color:Mt[r],metalness:.1,roughness:.5,flatShading:!0}),r==="Mat"&&(Q[r]=new Z({color:Mt[r],map:Re.load("assets/images/MiniMapTex.png"),flatShading:!0}))),Q[r]}const Ve=["assets/models/Block_01.glb","assets/models/Block_02.glb","assets/models/Block_03.glb","assets/models/Block_04.glb","assets/models/Block_05.glb","assets/models/Block_06.glb"];async function Ue(r){const t=new G;r.add(t),he.load("assets/models/CityBoarder.glb",f=>{const b=f.scene,k=b.clone(!0),C=b.clone(!0);k.traverse(g=>{g.isMesh&&(g.castShadow=!0,g.receiveShadow=!0,g.material=Pt(g.material.name))}),C.traverse(g=>{g.isMesh&&(g.material=Pt("Mat"),g.layers.set(3))}),C.position.set(450,-10,450),C.scale.set(100,1,100),k.position.set(450,0,450),k.scale.set(19.8,10,19.8),t.add(k),t.add(C)});const e=await dt("assets/models/CityBlock.glb"),i=ut(e),s=await dt("assets/models/minimap.glb"),n=ut(s),o=await Promise.all(Ve.map(async f=>{const b=await dt(f);return ut(b)})),a=$*$,l=new y(10,10,10),c=new at,h=new rt,d=pt(i,a,t),m=pt(n,a,t,!0),x=o.map(f=>pt(f,a,t));let p=0;for(let f=0;f<$;f++)for(let b=0;b<$;b++){const k=new y(f*100,0,b*100);h.compose(k,c,l),d.forEach(g=>{g.setMatrixAt(p,h)}),m.forEach(g=>{g.setMatrixAt(p,h)});const C=Math.floor(Math.random()*x.length);x[C].forEach(g=>{g.setMatrixAt(p,h)}),p++}[...d,...m,...x.flat()].forEach(f=>{f.count=p,f.instanceMatrix.needsUpdate=!0,f.castShadow=!0,f.receiveShadow=!0})}function dt(r){return new Promise((t,e)=>{he.load(r,i=>t(i.scene),void 0,e)})}function ut(r){const t={};return r.updateWorldMatrix(!0,!0),r.traverse(e=>{if(!e.isMesh)return;const i=e.material.name;if(!Mt[i])return;const s=e.geometry.clone();s.applyMatrix4(e.matrixWorld),t[i]??=[],t[i].push(s)}),Object.entries(t).map(([e,i])=>({geometry:xe(i,!1),material:Pt(e)}))}function pt(r,t,e,i){return r.map(s=>{const n=new we(s.geometry,s.material,t);return n.traverse(o=>{o.isMesh&&i&&o.layers.set(3)}),e.add(n),n})}class Fe{constructor(t,e,i=!1,s=!1){this.position=t,this.drivable=e,this.active=i,this.placeable=s}}class Ut{constructor(t,e,i=null,s=null){this.x=t,this.y=e,this.parent=i,this.direction=s,this.g=0,this.h=0,this.f=0}}class je{constructor(t,e,i,s={}){this.grid=t,this.cellSize=e,this.obsSize=i,this.turnPenalty=s.turnPenalty||.5,this.reversePenalty=s.reversePenalty||3,this.forwardBonus=s.forwardBonus||.3}worldToGrid(t){const e=Math.floor((t.x+this.cellSize/2)/this.obsSize),i=Math.floor((t.z+this.cellSize/2)/this.obsSize);return{x:e,y:i}}gridToWorld(t,e){return{x:this.grid[t][e].position.x,y:0,z:this.grid[t][e].position.z}}isValid(t,e){return t>=0&&t<this.cellSize&&e>=0&&e<this.cellSize&&this.grid[t]&&this.grid[t][e]&&this.grid[t][e].placeable}calculateTurnCost(t,e){if(!t)return 0;t=ft(t),e=ft(e);let i=t.dx*e.dx+t.dy*e.dy;i=Math.max(-1,Math.min(1,i));const s=Math.acos(i),n=1,o=2,a=20;return s<Math.PI/6?s*n:s<Math.PI/2?s*o:s<Math.PI*5/6?s*o*1.5:s*a}heuristic(t,e,i,s){return Math.abs(t-i)+Math.abs(e-s)}getNeighbors(t,e){const i=[],s=[{dx:-1,dy:0,cost:1},{dx:1,dy:0,cost:1},{dx:0,dy:-1,cost:1},{dx:0,dy:1,cost:1},{dx:-1,dy:-1,cost:1.414},{dx:1,dy:-1,cost:1.414},{dx:-1,dy:1,cost:1.414},{dx:1,dy:1,cost:1.414}];for(const n of s){const o=t+n.dx,a=e+n.dy;if(this.isValid(o,a)){if(n.cost>1&&!(this.isValid(t+n.dx,e)&&this.isValid(t,e+n.dy)))continue;i.push({x:o,y:a,cost:n.cost})}}return i}findPath(t,e,i){const s=this.findStartPosition(t),n=this.worldToGrid(e);let o=null;if(i&&(i.x!==0||i.z!==0)){const d=Math.sqrt(i.x**2+i.z**2);o={dx:i.x/d,dy:i.z/d}}if(!this.isValid(s.x,s.y))return console.error("Start position is not drivable:",s),null;if(!this.isValid(n.x,n.y))return console.error("Goal position is not drivable:",n),null;const a=[],l=new Set,c=new Ut(s.x,s.y,null,o);c.h=this.heuristic(s.x,s.y,n.x,n.y),c.f=c.h,a.push(c);const h={};for(h[`${s.x},${s.y}`]=0;a.length>0;){a.sort((p,f)=>p.f-f.f);const d=a.shift();if(d.x===n.x&&d.y===n.y)return this.reconstructPath(d);const m=`${d.x},${d.y}`;l.add(m);const x=this.getNeighbors(d.x,d.y);for(const p of x){const f=`${p.x},${p.y}`;if(l.has(f))continue;const b=ft({dx:p.x-d.x,dy:p.y-d.y}),k=this.calculateTurnCost(d.direction,b),C=d.g+p.cost+k;if(h[f]===void 0||C<h[f]){h[f]=C;const g=new Ut(p.x,p.y,d,b);g.g=C,g.h=this.heuristic(p.x,p.y,n.x,n.y),g.f=g.g+g.h;const L=a.findIndex(Wt=>Wt.x===p.x&&Wt.y===p.y);L!==-1&&a.splice(L,1),a.push(g)}}}return console.warn("No path found from",s,"to",n),null}reconstructPath(t){const e=[];let i=t;for(;i!==null;)e.unshift({gridX:i.x,gridZ:i.y,worldPos:this.gridToWorld(i.x,i.y)}),i=i.parent;return e}findStartPosition(t){const e=this.worldToGrid(t);let i=null,s=1/0;const n=this.cellSize;for(let o=0;o<=n;o++){for(let a=-o;a<=o;a++)for(let l=-o;l<=o;l++){if(Math.abs(a)!==o&&Math.abs(l)!==o)continue;const c=e.x+a,h=e.y+l;if(!this.isValid(c,h))continue;const d=this.grid[c][h].position,m=(d.x-t.x)**2+(d.z-t.z)**2;m<s&&(s=m,i={x:c,y:h})}if(i)break}return i}}function Ne(r){return new y(r.x,0,r.z)}function ft(r){const t=Math.sqrt(r.dx*r.dx+r.dy*r.dy);return t===0?{dx:0,dy:0}:{dx:r.dx/t,dy:r.dy/t}}class gt{constructor(t,e){this.sample=t,this.index=e}}class $e{constructor(t=10){this.blockSize=t}gridToBlock(t,e){return{x:Math.floor(t/this.blockSize),z:Math.floor(e/this.blockSize)}}getDirection(t,e,i,s){const n=i-t,o=s-e;return Math.abs(n)>Math.abs(o)?n>0?"east":"west":o>0?"south":"north"}getRelativeTurn(t,e){const i=["north","east","south","west"],s=i.indexOf(t),n=i.indexOf(e);if(s===-1||n===-1)return"straight";const o=(n-s+4)%4;return o===0?"straight":o===1?"right":o===3?"left":"straight"}getVehicleFacingDirection(t){let e=t%(Math.PI*2);e<0&&(e+=Math.PI*2);const i=e*180/Math.PI;return i>=315||i<45?"north":i>=45&&i<135?"east":i>=135&&i<225?"south":i>=225&&i<315?"west":"north"}samplePathAtBlocks(t,e){const i=[];i.push(new gt(t[e],e));let s=Math.ceil((e+1)/this.blockSize)*this.blockSize;for(;s<t.length;)i.push(new gt(t[s],s)),s+=this.blockSize;const n=t[t.length-1];return(i.length===0||i[i.length-1].gridX!==n.gridX||i[i.length-1].gridZ!==n.gridZ)&&i.push(new gt(n,t.length-1)),i}findCurrentWaypointIndex(t,e){let i=0,s=1/0;const n=Math.max(0,0);for(let o=n;o<t.length;o++){const a=t[o],l=a.worldPos.x-e.x,c=a.worldPos.z-e.z,h=Math.sqrt(l*l+c*c);h<s&&(s=h,i=o)}return i}generateDirections(t,e,i){if(!t||t.length<2)return[];const s=this.findCurrentWaypointIndex(t,e),n=this.samplePathAtBlocks(t,s),o=[],a=this.getVehicleFacingDirection(i);for(let l=0;l<n.length-1;l++){const c=n[l],h=n[l+1],d=this.getDirection(c.sample.gridX,c.sample.gridZ,h.sample.gridX,h.sample.gridZ);if(l===0){const m=this.getRelativeTurn(a,d);o.push({action:m,targetDirection:d,blocks:1,fromWaypoint:c,toWaypoint:h})}else{const m=o[o.length-1].targetDirection,x=this.getRelativeTurn(m,d);x==="straight"?(o[o.length-1].blocks++,o[o.length-1].toWaypoint=h):o.push({action:x,targetDirection:d,blocks:1,fromWaypoint:c,toWaypoint:h})}}return o}getBlocksUntil(t,e){const i=this.gridToBlock(Math.floor(t.x),Math.floor(t.z)),s=this.gridToBlock(e.gridX,e.gridZ);return Math.abs(i.x-s.x)+Math.abs(i.z-s.z)}getCurrentInstruction(t,e,i,s){if(!e||e.length===0)return null;let n=0,o=0;const a=this.getVehicleFacingDirection(-s);for(let x=0;x<e.length;x++){const p=e[x],f=this.getBlocksUntil(i,p.toWaypoint.sample);if(f<=p.blocks){o=x,n=p.blocks-f;break}}const l=e[o],c=a===l.targetDirection?l.blocks-n:0,h=e[o+1]||null;let d=a===l.targetDirection&&h?h.action:"",m=l.action;return(o===0||c<=1)&&(m=this.getRelativeTurn(a,l.targetDirection)),{current:{action:m,blocksRemaining:Math.max(1,c)},next:h?{action:d,targetDirection:h.targetDirection}:null,vehicleFacing:a,direction:e.relativeTurn}}formatInstruction(t){if(!t)return"No route";const{current:e,next:i}=t;let s="";e.action==="straight"?s=`Go straight for ${e.blocksRemaining} block${e.blocksRemaining>1?"s":""}`:e.blocksRemaining<=1?s=`Turn ${e.action} now`:s=`Turn ${e.action} in ${e.blocksRemaining} block${e.blocksRemaining>1?"s":""}`;let n="";return i?i.action==="straight"?n="Then continue straight":i.action===""?n="":n=`Then turn ${i.action}`:e.blocksRemaining<1?n="":n="Then you will arrive",{current:s,next:n,full:`${s}
${n}`,direction:e.action}}getNavigationText(t,e,i){const s=this.generateDirections(t,e,i),n=this.getCurrentInstruction(t,s,e,i);return this.formatInstruction(n)}}function qe(r,t){for(let e=0;e<B;e++){r[e]=[];for(let i=0;i<B;i++){const s=e%10,n=i%10,o=s===0||s===1||s===2||s===8||s===9||n===0||n===1||n===2||n===8||n===9,a=s===0||n===0,l={x:e*q-B/2,y:0,z:i*q-B/2};r[e][i]=new Fe(l,o,!1,a)}}for(let e=0;e<r.length;e++)for(let i=0;i<r[e].length;i++)r[e][i].placeable&&t.push(r[e][i])}class He{constructor(t,e,i){this.grid=t,this.cellSize=e,this.obsSize=i,this.blockSize=10,this.obstacleBlocks=this.buildObstacleCache()}worldToGrid(t,e){const i=Math.floor((t+this.cellSize/2)/this.obsSize),s=Math.floor((e+this.cellSize/2)/this.obsSize);return{x:i,z:s}}getBlockCoordinates(t,e){return{x:Math.floor(t/this.blockSize),z:Math.floor(e/this.blockSize)}}buildObstacleCache(){const t=new Map;for(let e=0;e<this.cellSize;e++)for(let i=0;i<this.cellSize;i++){const s=this.grid[e][i];if(s&&!s.drivable){const n=this.getBlockCoordinates(e,i),o=`${n.x},${n.z}`;t.has(o)||t.set(o,[]),t.get(o).push(s)}}return t}checkCollision(t,e){const i=this.worldToGrid(t.x,t.z),s=this.getBlockCoordinates(i.x,i.z),n=this.obsSize/2;for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const l=`${s.x+o},${s.z+a}`,c=this.obstacleBlocks.get(l);if(c)for(const h of c){const d=h.position.x-n,m=h.position.x+n,x=h.position.z-n,p=h.position.z+n,f=Math.max(d,Math.min(t.x,m)),b=Math.max(x,Math.min(t.z,p)),k=t.x-f,C=t.z-b;if(k*k+C*C<e*e)return{collision:!0,block:h}}}return{collision:!1}}}const Ze=1200*2,zt=600*2,Xe=document.getElementById("gameCanvas"),w=new ve,Ke=document.getElementById("miniMapCanvas"),Ft=new be(16770761,1.5),v=new Se(16770761,3),V=new ae({canvas:Xe,antialias:!0});V.setPixelRatio(window.devicePixelRatio);const Ye=new ae({canvas:Ke,antialias:!0}),W=new re(30,Ze/zt,.1,1e3),O=new re(60,zt/zt,.1,1e3),Qe=new oe,mt=Qe.load("assets/images/skybox-2.jpg");function Je(){V.shadowMap.enabled=!nt(),V.shadowMap.type=Me,V.physicallyCorrectLights=!nt(),V.toneMapping=Pe,V.outputEncoding=ze,w.background=new ke(12810328),mt.colorSpace=Ce,mt.mapping=Ee,v.layers.enableAll(),w.background=mt,Ft.layers.enableAll(),w.add(Ft),v.position.set(500,100,500),v.target.position.set(400,0,400),v.castShadow=!nt(),v.shadow.bias=-.001,v.shadow.mapSize.width=2048,v.shadow.mapSize.height=2048;const r=200;v.shadow.camera.left=-r,v.shadow.camera.right=r,v.shadow.camera.top=r,v.shadow.camera.bottom=-r,v.shadow.camera.near=1,v.shadow.camera.far=500,v.shadow.camera.updateProjectionMatrix(),w.add(v),w.add(v.target),W.layers.enable(1),w.add(W),O.position.set(0,50,50),O.lookAt(0,0,0),O.layers.disableAll(),O.layers.enable(1),O.layers.enable(3),w.add(O)}const yt=new K;class ti{constructor(t=null,e={}){this.grid=t,this.params={maxSpeed:e.maxSpeed||1,acceleration:e.acceleration||.005,deceleration:e.deceleration||.01,friction:e.friction||.005,maxSteering:e.maxSteering||.4,steeringSpeed:e.steeringSpeed||1,wheelbase:e.wheelbase||8,maxPowerLevel:e.maxPowerLevel||100},this.paramsInit=this.params,this.speed=0,this.velocity=0,this.steering=0,this.distance=0,this.rateOfChange=1,this.powerLevel=this.params.maxPowerLevel,this.canMove=!0,this.carBuild=!1,this.health=100,this.packageHealth=0,this.systems=[!1,!1,!1,!1],this.triggered=new Set,this.input={forward:!1,backward:!1,left:!1,right:!1},this.colors={White:15263976,Orange:12810328,Red:13902385,Grey2:11907753,Black:2760494,Blue:11976414},this.materialCache={},this.group=new G,this.lookAt=new G,this.group.add(this.lookAt),this.lookAt.position.set(0,0,-2),this._buildCar(),e.position&&this.group.position.copy(e.position),e.rotation!==void 0&&(this.group.rotation.y=e.rotation),t&&(this.collisionChecker=new He(t,B,q))}getMaterial(t){return this.materialCache[t]||(this.materialCache[t]=new Z({color:this.colors[t],metalness:.1,roughness:.5,flatShading:!0})),this.materialCache[t]}_buildCar(){yt.load("assets/models/Body.glb",t=>{const i=t.scene.clone(!0),s=new G;s.add(i),i.rotation.y=Math.PI/-2,this.body=s,i.traverse(n=>{n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0,n.material.name==="Body"?n.material=this.getMaterial("White"):(n.material.name==="Tint"||n.material.name==="Glass")&&(n.material=this.getMaterial("Orange")))}),this.group.add(s)},void 0,t=>{console.error(t)}),yt.load("assets/models/Cab.glb",t=>{const i=t.scene.clone(!0),s=new G;s.add(i),i.rotation.y=Math.PI/-2,this.cabin=s,i.traverse(n=>{n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0,n.material.name==="Body"?n.material=this.getMaterial("Whtie"):(n.material.name==="Tint"||n.material.name==="Glass")&&(n.material=this.getMaterial("Orange")))}),this.group.add(s)},void 0,t=>{console.error(t)}),yt.load("assets/models/Wheel.glb",t=>{const e=t.scene;this.wheels={fl:e.clone(!0),fr:e.clone(!0),rl:e.clone(!0),rr:e.clone(!0)};const i=.15,s=.2,n=.1;this.wheels.fl.position.set(-i,n,-s-.05),this.wheels.fr.position.set(i,n,-s-.05),this.wheels.rl.position.set(-i,n,s),this.wheels.rr.position.set(i,n,s),Object.values(this.wheels).forEach(o=>{o.rotation.y=Math.PI/-2,o.castShadow=!0,o.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.material.name==="Black"?a.material=this.getMaterial("Black"):a.material.name==="Grey"&&(a.material=this.getMaterial("Blue")))}),this.group.add(o)}),this.wheels.rr.rotation.y=Math.PI/2},void 0,t=>{console.error(t)}),this.group.scale.set(20,20,20),this.carBuild=!0}update(t){const e=Math.min(t,.1);if(!(!this.carBuild||!this.body||!this.wheels)){if(this.input.forward&&this.powerLevel>0&&this.canMove?(this.velocity+=this.params.acceleration*e*60,this.velocity>this.params.maxSpeed&&(this.velocity=this.params.maxSpeed)):this.input.backward&&this.powerLevel>0&&this.canMove?(this.velocity-=this.params.deceleration*e*60,this.velocity<-this.params.maxSpeed*.5&&(this.velocity=-this.params.maxSpeed*.5)):this.velocity>0?(this.velocity-=this.params.friction*e*60,this.velocity<0&&(this.velocity=0)):this.velocity<0&&(this.velocity+=this.params.friction*e*60,this.velocity>0&&(this.velocity=0)),this.input.left?(this.steering+=this.params.steeringSpeed*e*this.rateOfChange,this.steering>this.params.maxSteering&&(this.steering=this.params.maxSteering),I.setNumber("turnSignals",1)):this.input.right?(this.steering-=this.params.steeringSpeed*e*this.rateOfChange,this.steering<-this.params.maxSteering&&(this.steering=-this.params.maxSteering),I.setNumber("turnSignals",2)):(Math.abs(this.steering)<.01?this.steering=0:this.steering*=.85,I.setNumber("turnSignals",0)),this.wheels.fl&&this.wheels.fr&&(this.wheels.fl.rotation.y=this.steering+Math.PI/-2,this.wheels.fr.rotation.y=this.steering+Math.PI/2),Math.abs(this.velocity)>.001){const i=this.velocity/this.params.wheelbase*Math.tan(this.steering)*e*60;this.group.rotation.y+=i;const s=new y(-Math.sin(this.group.rotation.y),0,-Math.cos(this.group.rotation.y)),n=this.velocity*e*60,o=this.group.position.clone().addScaledVector(s,n),l=this.collisionChecker.checkCollision(o,1.5);let c=!0;(o.x>960||o.x<-60||o.z>960||o.z<-60)&&(c=!1),(l.collision||c===!1)&&this.handleCollision(),this.group.position.addScaledVector(s,n),this.distance+=this.velocity*this.params.maxSpeed*1*e;const h=this.velocity*e*60*2;this.wheels.rl.rotation.x+=h,this.wheels.rr.rotation.x+=h;const d=-this.steering*this.velocity*.5,m=-this.steering*this.velocity*.5,x=this.velocity*.05,p=.05;this.body.rotation.z+=(d-this.body.rotation.z)*p,this.cabin.rotation.z+=(m-this.cabin.rotation.z)*p,this.cabin.rotation.x+=(x-this.cabin.rotation.x)*p}else this.body.rotation.x*=.1,this.body.rotation.z*=.1,this.cabin.rotation.x*=-.1,this.cabin.rotation.z*=-.1;this.speed=this.velocity,v.position.set(this.group.position.x+200,100,this.group.position.z+200),v.target.position.set(this.group.position.x,0,this.group.position.z),v.target.updateMatrixWorld()}}setInput(t){this.input={...this.input,...t}}getPosition(){return this.group.position.clone()}getLookAt(){const t=new y;return this.lookAt.getWorldPosition(t)}setPosition(t,e,i){this.group.position.set(t,e,i)}getRotation(){return this.group.rotation.y}getFullRotation(){return this.group.rotation}setRotation(t){this.group.rotation.y=t}getVelocity(){return this.velocity}getPowerLevel(){return this.powerLevel}setPowerLevel(t){this.powerLevel+=t,this.powerLevel>this.params.maxPowerLevel&&(this.powerLevel=this.params.maxPowerLevel)}getSteeringAngle(){return this.steering}updateParams(t){this.params={...this.params,...t}}resetVehicle(){this.powerLevel=this.params.maxPowerLevel,this.setRotation(0),this.health=100,this.velocity=0,this.triggered.clear(),this.updateParams({maxSpeed:this.paramsInit.maxSpeed,acceleration:this.paramsInit.acceleration,deceleration:this.paramsInit.deceleration,maxSteering:this.paramsInit.maxSteering});for(let t=0;t<this.systems.length;t++)this.systems[t]=!1,this.setGaugeCluster(t)}getMaxSpeed(){return this.params.maxSpeed}getMesh(){return this.group}handleCollision(t=null){if(!this.canMove)return;this.canMove&&setTimeout(()=>{this.canMove=!0},500),this.canMove=!1;const e=[75,50,25,0],i=Math.floor(Math.random()*25)+1;this.health-=i,this.packageHealth>0&&(this.packageHealth-=i),this.health<0&&(this.health=0),e.forEach((s,n)=>{if(!this.triggered.has(n)&&this.health<=s){this.triggered.add(n);const o=this.pickRandomFalseIndex();if(o!==null){switch(this.systems[o]=!0,o){case 0:const a=this.params.maxSpeed;this.updateParams({maxSpeed:a*.8});break;case 1:const l=this.params.acceleration;this.updateParams({acceleration:l/3});break;case 2:const c=this.params.deceleration;this.updateParams({deceleration:c/3});break;case 3:const h=this.params.maxSteering;this.updateParams({maxSteering:h/3});break}this.setGaugeCluster(o)}}}),this.velocity>0?this.velocity=-.5:this.velocity=.5}pickRandomFalseIndex(){const t=[];if(this.systems.forEach((i,s)=>{i||t.push(s)}),t.length===0)return null;const e=Math.floor(Math.random()*t.length);return t[e]}resetCanMove(){this.canMove=!0}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}setGaugeCluster(t){let e="";switch(t){case 0:e="checkEngine";break;case 1:e="acceleration";break;case 2:e="deceleration";break;case 3:e="steering";break}I.setBoolean(e,this.systems[t])}}const ei=new K;let jt=0,Nt=0;class ii{constructor(t,e,i,s,n){this.pickup=this.spawnItem(t,"PackagePickup.glb"),this.dropOff=this.spawnItem(e,"Dropoff.glb"),w.add(this.pickup),this.status=0,this.timeLimit=120,this.startTime=Date.now(),this.reward=100,this.setPath=i,this.setPath(this.getCurrentTarget().position),this.onPackagePickup=s,this.onComplete=n,this.elapsed=0,this.colors={Blue:33023,Orange:15435783,Red:13902385},this.materialCache={}}getMaterial(t){return this.materialCache[t]||(this.materialCache[t]=new Lt({color:this.colors[t],flatShading:!0})),this.materialCache[t]}spawnItem(t,e){let i=new G;return ei.load("assets/models/"+e,s=>{const n=s.scene,o=n.clone(!0),a=n.clone(!0);i.add(o),i.add(a),o.scale.set(10,10,10),a.scale.set(30,30,30),o.traverse(l=>{l.isMesh&&(l.material=this.getMaterial(l.material.name))}),a.traverse(l=>{l.isMesh&&(l.layers.set(3),l.material=this.getMaterial(l.material.name))})},void 0,s=>{console.error(s)}),i.position.set(t.x,0,t.z),i.layers.set(1),i}cleanUp(){w.remove(this.pickup),w.remove(this.dropOff)}getPickup(){return this.pickup}getDropOff(){return this.dropOff}getCurrentTarget(){return this.status===2?null:this.status===0?this.pickup:this.dropOff}update(t){const e=Date.now(),i=(e-jt)/1e3;jt=e,this.elapsed+=i;const s=this.getCurrentTarget().position;Math.sqrt(Math.pow(t.x-s.x,2)+Math.pow(t.z-s.z,2))<5&&this.setPickup();const o=Math.PI/4;if(Nt+=i*o,this.getCurrentTarget()){this.getCurrentTarget().rotation.set(0,Nt,0);const a=1.5,l=.2;this.getCurrentTarget().position.y=a*Math.sin(2*Math.PI*l*this.elapsed)}}setPickup(){this.status===0?(w.remove(this.pickup),w.add(this.dropOff),this.onPackagePickup()):w.remove(this.dropOff),this.status++,this.status>=2?this.onComplete(this.reward):this.setPath(this.dropOff.position)}}const si=new $e(10),ni=document.getElementById("objectiveText");function oi(r,t,e,i=null){ai(Math.abs(e.getVelocity()*e.getMaxSpeed()*50).toFixed(0)),I.setNumber("batteryPercentage",e.getPowerLevel().toFixed(0)),I.setNumber("odemeter",e.distance.toFixed(0));const s=t?Math.max(0,t.timeLimit-(Date.now()-t.startTime)/1e3):0,n=Math.floor(s/60),o=Math.floor(s%60),a=`${String(n).padStart(2,"0")}:${String(o).padStart(2,"0")}`;I.setString("timeRemaining",a),I.setNumber("vehicleStatus",e.health),I.setNumber("deliveryStatus",e.packageHealth),ni.textContent=r.objective;const l=si.getNavigationText(i,e.getPosition(),e.getRotation());if(l.current!=null){I.setString("directions",l.current);let c=0;switch(l.direction){case"straight":c=1;break;case"left":c=3;break;case"right":c=2;break;default:c=0;break}I.setNumber("directionArrow",c)}}let xt=!1;function ai(r){xt||(I.setNumber("speed",r),xt=!0,setTimeout(()=>{xt=!1},100))}const $t=new Tt,J=new y;class de extends Ie{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Rt(t,3)),this.setAttribute("uv",new Rt(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new St(e,6,1);return this.setAttribute("instanceStart",new N(i,3,0)),this.setAttribute("instanceEnd",new N(i,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new St(e,6,1);return this.setAttribute("instanceColorStart",new N(i,3,0)),this.setAttribute("instanceColorEnd",new N(i,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Be(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tt);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),$t.setFromBufferAttribute(e),this.boundingBox.union($t))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new le),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let n=0,o=t.count;n<o;n++)J.fromBufferAttribute(t,n),s=Math.max(s,i.distanceToSquared(J)),J.fromBufferAttribute(e,n),s=Math.max(s,i.distanceToSquared(J));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}}st.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Te(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};it.line={uniforms:ce.merge([st.common,st.fog,st.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class _t extends Le{constructor(t){super({type:"LineMaterial",uniforms:ce.clone(it.line.uniforms),vertexShader:it.line.vertexShader,fragmentShader:it.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}}const qt=new y,Ht=new y,S=new lt,M=new lt,T=new lt,wt=new y,vt=new rt,P=new De,Zt=new y,tt=new Tt,et=new le,D=new lt;let A,j;function Xt(r,t,e){return D.set(0,0,-t,1).applyMatrix4(r.projectionMatrix),D.multiplyScalar(1/D.w),D.x=j/e.width,D.y=j/e.height,D.applyMatrix4(r.projectionMatrixInverse),D.multiplyScalar(1/D.w),Math.abs(Math.max(D.x,D.y))}function ri(r,t){const e=r.matrixWorld,i=r.geometry,s=i.attributes.instanceStart,n=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){P.start.fromBufferAttribute(s,a),P.end.fromBufferAttribute(n,a),P.applyMatrix4(e);const c=new y,h=new y;A.distanceSqToSegment(P.start,P.end,h,c),h.distanceTo(c)<j*.5&&t.push({point:h,pointOnLine:c,distance:A.origin.distanceTo(h),object:r,face:null,faceIndex:a,uv:null,uv1:null})}}function li(r,t,e){const i=t.projectionMatrix,n=r.material.resolution,o=r.matrixWorld,a=r.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),d=-t.near;A.at(1,T),T.w=1,T.applyMatrix4(t.matrixWorldInverse),T.applyMatrix4(i),T.multiplyScalar(1/T.w),T.x*=n.x/2,T.y*=n.y/2,T.z=0,wt.copy(T),vt.multiplyMatrices(t.matrixWorldInverse,o);for(let m=0,x=h;m<x;m++){if(S.fromBufferAttribute(l,m),M.fromBufferAttribute(c,m),S.w=1,M.w=1,S.applyMatrix4(vt),M.applyMatrix4(vt),S.z>d&&M.z>d)continue;if(S.z>d){const g=S.z-M.z,L=(S.z-d)/g;S.lerp(M,L)}else if(M.z>d){const g=M.z-S.z,L=(M.z-d)/g;M.lerp(S,L)}S.applyMatrix4(i),M.applyMatrix4(i),S.multiplyScalar(1/S.w),M.multiplyScalar(1/M.w),S.x*=n.x/2,S.y*=n.y/2,M.x*=n.x/2,M.y*=n.y/2,P.start.copy(S),P.start.z=0,P.end.copy(M),P.end.z=0;const f=P.closestPointToPointParameter(wt,!0);P.at(f,Zt);const b=_e.lerp(S.z,M.z,f),k=b>=-1&&b<=1,C=wt.distanceTo(Zt)<j*.5;if(k&&C){P.start.fromBufferAttribute(l,m),P.end.fromBufferAttribute(c,m),P.start.applyMatrix4(o),P.end.applyMatrix4(o);const g=new y,L=new y;A.distanceSqToSegment(P.start,P.end,L,g),e.push({point:L,pointOnLine:g,distance:A.origin.distanceTo(L),object:r,face:null,faceIndex:m,uv:null,uv1:null})}}}class ci extends Dt{constructor(t=new de,e=new _t({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)qt.fromBufferAttribute(e,o),Ht.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+qt.distanceTo(Ht);const n=new St(s,2,1);return t.setAttribute("instanceDistanceStart",new N(n,1,0)),t.setAttribute("instanceDistanceEnd",new N(n,1,1)),this}raycast(t,e){const i=this.material.worldUnits,s=t.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const n=t.params.Line2!==void 0&&t.params.Line2.threshold||0;A=t.ray;const o=this.matrixWorld,a=this.geometry,l=this.material;j=l.linewidth+n,a.boundingSphere===null&&a.computeBoundingSphere(),et.copy(a.boundingSphere).applyMatrix4(o);let c;if(i)c=j*.5;else{const d=Math.max(s.near,et.distanceToPoint(A.origin));c=Xt(s,d,l.resolution)}if(et.radius+=c,A.intersectsSphere(et)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),tt.copy(a.boundingBox).applyMatrix4(o);let h;if(i)h=j*.5;else{const d=Math.max(s.near,tt.distanceToPoint(A.origin));h=Xt(s,d,l.resolution)}tt.expandByScalar(h),A.intersectsBox(tt)!==!1&&(i?ri(this,e):li(this,s,e))}}class kt extends de{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const e=t.length-3,i=new Float32Array(2*e);for(let s=0;s<e;s+=3)i[2*s]=t[s],i[2*s+1]=t[s+1],i[2*s+2]=t[s+2],i[2*s+3]=t[s+3],i[2*s+4]=t[s+4],i[2*s+5]=t[s+5];return super.setPositions(i),this}setColors(t){const e=t.length-3,i=new Float32Array(2*e);for(let s=0;s<e;s+=3)i[2*s]=t[s],i[2*s+1]=t[s+1],i[2*s+2]=t[s+2],i[2*s+3]=t[s+3],i[2*s+4]=t[s+4],i[2*s+5]=t[s+5];return super.setColors(i),this}fromLine(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}}class hi extends ci{constructor(t=new kt,e=new _t({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}}class di{constructor(t){this.scene=t,this.line=null,this.fullPath=null,this.lastWaypointIndex=0,this.tracker=this.createTrackedObject(),this.trackerTarget=new y,this.lerpSpeed=.05,this.curve=null}createPathLine(t){this.fullPath=t,this.lastWaypointIndex=0,this.line&&(this.scene.remove(this.line),this.line.geometry.dispose(),this.line.material.dispose());const e=t.map(o=>new y(o.worldPos.x,2,o.worldPos.z));this.curve=new Ae(e),this.curve.closed=!1;const i=[];e.forEach(o=>{i.push(o.x,o.y,o.z)});const s=new kt;s.setPositions(i);const n=new _t({color:16097354,linewidth:30});return n.resolution.set(600,600),this.line=new hi(s,n),this.line.computeLineDistances(),this.line.layers.set(3),this.scene.add(this.line),this.line}createTrackedObject(){const t=new G,e=new Ge(2,2,4),i=new Z({color:14277081}),s=new Dt(e,i);return s.scale.set(3,3,3),s.rotation.set(Math.PI/2,0,0),s.layers.set(1),t.add(s),t}findClosestWaypointIndex(t){if(!this.fullPath||this.fullPath.length===0)return console.log("findClosestWaypointIndex 0"),0;let e=this.lastWaypointIndex,i=1/0;for(let s=this.lastWaypointIndex;s<this.fullPath.length;s++){const n=this.fullPath[s],o=n.worldPos.x-t.x,a=n.worldPos.z-t.z,l=o*o+a*a;l<i&&(i=l,e=s)}return e>this.lastWaypointIndex&&(this.lastWaypointIndex=e),this.lastWaypointIndex}updatePathLine(t){if(!this.fullPath||!this.line)return;const e=this.findClosestWaypointIndex(t),i=this.fullPath.slice(e);if(console.log(i.length),i.length<2){this.line.visible=!1,console.log(i.length);return}const s=i.map(o=>new y(o.worldPos.x,2,o.worldPos.z)),n=[];s.forEach(o=>{n.push(o.x,o.y,o.z)}),this.line.geometry.setPositions(n),this.line.computeLineDistances(),this.line.visible=!0}updatePathLineSmooth(t){if(!this.fullPath||!this.line)return;const e=this.findClosestWaypointIndex(t),i=this.fullPath.slice(e);if(i.length===0){this.line.visible=!1;return}const s=[];this.updateObjectPosition(t),s.push(new y(this.tracker.position.x,2,this.tracker.position.z));for(let a=0;a<i.length;a++){const l=i[a];s.push(new y(l.worldPos.x,2,l.worldPos.z))}if(s.length<2)return;const n=[];for(const a of s)n.push(a.x,a.y,a.z);this.line.geometry.dispose();const o=new kt;o.setPositions(n),this.line.geometry=o,this.line.computeLineDistances(),this.line.visible=!0}updatePathLineDebug(t){if(!this.fullPath||!this.line){console.log("No path or line");return}const e=this.findClosestWaypointIndex(t);console.log(`Vehicle at (${t.x.toFixed(1)}, ${t.z.toFixed(1)}), waypoint index: ${e}/${this.fullPath.length}`);const i=this.fullPath.slice(e);if(console.log(`Remaining waypoints: ${i.length}`),i.length<2){console.log("Path complete - hiding line"),this.line.visible=!1;return}const s=i.map(o=>new y(o.worldPos.x,2,o.worldPos.z)),n=[];s.forEach(o=>{n.push(o.x,o.y,o.z)}),this.line.geometry.setPositions(n),this.line.computeLineDistances(),this.line.visible=!0,console.log("Line updated successfully"),updateObjectPosition(t)}updateObjectPosition(t){if(!this.curve||this.curve.points.length<2)return;const e=this.findClosestWaypointIndex(t),i=this.fullPath.length-1,s=i>0?e/i:0,n=this.curve.getPoint(s);this.trackerTarget.set(n.x,40,n.z),this.tracker.position.lerp(this.trackerTarget,this.lerpSpeed);const o=this.curve.getTangent(s).normalize(),a=n.clone().add(o);this.tracker.quaternion.slerp(new at().setFromRotationMatrix(new rt().lookAt(this.tracker.position,a,new y(0,1,0))),this.lerpSpeed)}dispose(){this.line&&(this.scene.remove(this.line),this.line.geometry.dispose(),this.line.material.dispose(),this.line=null),this.fullPath=null}}const Kt=["assets/models/Pickup.glb","assets/models/PassengerCar.glb"];function ui(){const r=Math.floor(Math.random()*Kt.length);return Kt[r]}const pi=new K,fi={White:15263976,Orange:12810328,Grey:14539214,Black:2760494,"Grey 2":11907753},bt={};function gi(r){return bt[r]||(bt[r]=new Z({color:fi[r],metalness:.1,roughness:.5,flatShading:!0})),bt[r]}class mi{constructor(t,e,i,s,n=2){this.scene=t,this.path=s,this.speed=n,this.currentWaypointIndex=0,this.isReversing=!1,this.position=new y(e.x,e.y,e.z),this.carBuilt=!1,pi.load(ui(),o=>{const l=o.scene.clone(!0);l.traverse(c=>{c.isMesh&&(c.material=gi(c.material.name),c.castShadow=!0,c.receiveShadow=!0)}),this.mesh=l,this.group.add(this.mesh),this.mesh.rotation.y=Math.PI/-2,this.mesh.position.set(-4.7,0,0),this.mesh.scale.set(8,8,8),this.carBuilt=!0}),this.group=new G,s&&s.length>0&&this.group.position.set(s[0].worldPos.x,1,s[0].worldPos.z),this.scene.add(this.group),this.startPos=e,this.targetPos=i}update(t){if(!this.path||this.path.length<2)return;this.path[this.currentWaypointIndex];const e=this.currentWaypointIndex+1;if(e>=this.path.length){this.isReversing=!this.isReversing,this.currentWaypointIndex=this.path.length-2;return}const i=this.path[e],s=i.worldPos.x-this.group.position.x,n=i.worldPos.z-this.group.position.z,o=Math.sqrt(s*s+n*n);if(o<1){this.isReversing?(this.currentWaypointIndex--,this.currentWaypointIndex<0&&(this.isReversing=!1,this.currentWaypointIndex=0)):this.currentWaypointIndex++;return}const a=this.speed*t,l=s/o,c=n/o;this.group.position.x+=l*a,this.group.position.z+=c*a;const h=Math.atan2(s,n);this.group.rotation.y=h,this.position={x:this.group.position.x,y:this.group.position.y,z:this.group.position.z}}getPosition(){const t=new y;return this.mesh&&this.mesh.getWorldPosition(t),{x:t.x,y:t.y,z:t.z}}dispose(){this.scene.remove(this.group),this.scene.remove(this.mesh)}}class yi{constructor(t,e,i,s,n){this.scene=t,this.pathfinder=e,this.grid=i,this.cellSize=s,this.obsSize=n,this.vehicles=[]}getRandomDrivablePosition(t=null,e=5){let s=0;const n=(o,a)=>(o.x-a.x)**2+(o.z-a.z)**2;for(;s<100;){const o=Math.floor(Math.random()*this.grid.length),a=Math.floor(Math.random()*this.grid[0].length),l=this.grid[o]?.[a];if(l&&l.placeable){if(t&&n(l.position,t)<e**2){s++;continue}return{x:l.position.x,y:-.5,z:l.position.z}}s++}return{x:0,y:0,z:0}}spawnVehicle(t=2){const e=this.getRandomDrivablePosition(),i=this.getRandomDrivablePosition(e,25),s=Math.random()*Math.PI*2,n={x:Math.cos(s),y:0,z:Math.sin(s)},o=this.pathfinder.findPath(e,i,n);if(!o||o.length<2)return console.warn("Could not find path for NPC vehicle"),null;const a=new mi(this.scene,e,i,o,t);return this.vehicles.push(a),a}spawnVehicles(t,e=2){for(let i=0;i<t;i++)this.spawnVehicle(e)}update(t){this.vehicles.forEach(e=>{e.update(t)})}clearVehicles(){this.vehicles.forEach(t=>{t.dispose()}),this.vehicles=[]}removeVehicle(t){const e=this.vehicles.indexOf(t);e>-1&&(t.dispose(),this.vehicles.splice(e,1))}}class xi{constructor(t=50){this.gridSize=t,this.spatialGrid=new Map,this.vehicles=new Map,this.playerVehicle=null}setPlayerVehicle(t,e=5){this.playerVehicle={id:"player",position:t.getPosition(),radius:e,object:t}}addVehicle(t,e,i=4){this.vehicles.set(t,{id:t,position:e.getPosition(),radius:i,object:e})}removeVehicle(t){this.vehicles.delete(t)}getGridCell(t,e){return{x:Math.floor(t/this.gridSize),z:Math.floor(e/this.gridSize)}}getGridKey(t,e){return`${t},${e}`}updateSpatialGrid(){this.spatialGrid.clear();for(const[t,e]of this.vehicles){const i=this.getGridCell(e.object.getPosition().x,e.object.getPosition().z),s=this.getGridKey(i.x,i.z);this.spatialGrid.has(s)||this.spatialGrid.set(s,[]),this.spatialGrid.get(s).push(e)}}getNearbyVehicles(t){const e=this.getGridCell(t.x,t.z),i=[];for(let s=-1;s<=1;s++)for(let n=-1;n<=1;n++){const o=this.getGridKey(e.x+s,e.z+n),a=this.spatialGrid.get(o);a&&i.push(...a)}return i}checkCollision(t,e,i,s){const n=i.x-t.x,o=i.z-t.z,a=n*n+o*o,l=e+s,c=l*l;return a<c}checkPlayerCollisions(){if(!this.playerVehicle)return console.log("No Vehicle"),null;this.updateSpatialGrid();const t=this.getNearbyVehicles(this.playerVehicle.object.getPosition());for(const e of t)if(this.checkCollision(this.playerVehicle.object.getPosition(),this.playerVehicle.radius,e.object.getPosition(),e.radius))return{type:"player-npc",player:this.playerVehicle,npc:e};return null}checkAllCollisions(){this.updateSpatialGrid();const t=[],e=this.checkPlayerCollisions();e&&t.push(e);for(const[i,s]of this.vehicles){const n=this.getNearbyVehicles(s.object.getPosition());for(const o of n)s.id!==o.id&&(s.id>o.id||this.checkCollision(s.object.getPosition(),s.radius,o.object.getPosition(),o.radius)&&t.push({type:"npc-npc",vehicle1:s,vehicle2:o}))}return t}isPlayerColliding(){return this.checkPlayerCollisions()!==null}getPlayerCollisionInfo(){const t=this.checkPlayerCollisions();if(!t)return null;const e=t.npc.object.position.x-t.player.object.getPosition().x,i=t.npc.object.position.z-t.player.object.getPosition().z,s=Math.sqrt(e*e+i*i),n=t.player.radius+t.npc.radius-s;return{npcId:t.npc.id,npcVehicle:t.npc.object,distance:s,overlap:n,direction:{x:e/s,z:i/s}}}clear(){this.vehicles.clear()}}class ue{static checkPlayerCollision(t,e,i,s=5){for(const n of i){const o=n.position.x-t.x,a=n.position.z-t.z,l=o*o+a*a,c=e+s;if(l<c*c)return{vehicle:n,distance:Math.sqrt(l)}}return null}}let Yt=0,Qt=0;const wi=new K;class pe{constructor(t,e,i,s){this.car=t,this.item=this.spawnGameStartGoal(),this.scene=e,this.scene.add(this.item),this.targets=[this.item],this.callback=i,this.checkForCollision=!0,this.elapsed=0,s(this.item.position),this.colors={Blue:33023,Orange:15435783,Red:13902385},this.materialCache={}}getMaterial(t){return this.materialCache[t]||(this.materialCache[t]=new Lt({color:this.colors[t],flatShading:!0})),this.materialCache[t]}spawnGameStartGoal(){let t=new G;return wi.load("assets/models/start.glb",e=>{const i=e.scene,s=i.clone(!0),n=i.clone(!0);t.add(s),t.add(n),s.scale.set(10,10,10),n.scale.set(30,30,30),s.traverse(o=>{o.isMesh&&(o.material=this.getMaterial(o.material.name))}),n.traverse(o=>{o.isMesh&&(o.layers.set(3),o.material=this.getMaterial(o.material.name))})},void 0,e=>{console.error(e)}),t.position.set(this.car.getPosition().x,2,this.car.getPosition().z-50),t.layers.set(1),t}update(){const t=Date.now(),e=(t-Qt)/1e3;Qt=t,this.collision=ue.checkPlayerCollision(this.car.getPosition(),1.5,this.targets,5),this.collision&&this.onTrigger();const i=Math.PI/4;if(Yt+=e*i,this.item){this.item.rotation.set(0,Yt,0);const s=1.5,n=.2;this.item.position.y=s*Math.sin(2*Math.PI*n*this.elapsed)}}onTrigger(){this.checkForCollision&&(this.callback(),this.scene.remove(this.item),this.checkForCollision=!1)}clear(){this.item&&this.scene.remove(this.item)}getItem(){return this.item}}const vi=new K;let Jt=0,te=0;class bi{constructor(t,e,i,s,n){this.item=this.spawnPickup(e),this.targets=[this.item],this.scene=t,this.car=i,this.callback=s,this.manager=n,this.checkForCollision=!0,this.elapsed=0,this.colors={Blue:33023,Orange:15435783,Red:13902385},this.materialCache={},setTimeout(this.remove,15e3)}getMaterial(t){return this.materialCache[t]||(this.materialCache[t]=new Lt({color:this.colors[t],flatShading:!0})),this.materialCache[t]}spawnPickup(t){const e=new G;return vi.load("assets/models/BatteryPickup.glb",i=>{const s=i.scene,n=s.clone(!0),o=s.clone(!0);e.add(n),e.add(o),n.scale.set(10,10,10),o.scale.set(30,30,30),n.traverse(a=>{a.isMesh&&(a.material=this.getMaterial(a.material.name))}),o.traverse(a=>{a.isMesh&&(a.material=this.getMaterial(a.material.name),a.layers.set(3))})},void 0,i=>{console.error(i)}),e.position.set(t.x,t.y,t.z),e.layers.set(1),e}update(){const t=Date.now(),e=(t-te)/1e3;te=t,this.collision=ue.checkPlayerCollision(this.car.getPosition(),1.5,this.targets,5),this.collision&&this.onTrigger();const i=Math.PI/4;if(Jt+=e*i,this.item){this.item.rotation.set(0,Jt,0);const s=1.5,n=.2;this.item.position.y=s*Math.sin(2*Math.PI*n*this.elapsed)}}onTrigger(){this.checkForCollision&&(this.callback(),this.scene.remove(this.item),this.checkForCollision=!1,this.manager.remove(this))}clear(){this.item&&this.scene.remove(this.item)}remove=()=>{this.scene.remove(this.item),this.checkForCollision=!1,this.manager.remove(this)}}class Si{constructor(t,e,i,s,n,o){this.car=n,this.scene=t,this.callback=o,this.pickups=[],this.grid=e,this.cellSize=i,this.obsSize=s}loop=()=>{this.pickups.length<3&&this.spawnPickup(),setTimeout(this.loop,5e3)};update(){this.pickups.forEach(t=>{t.update()})}spawnPickup(){const t=this.getRandomDrivablePosition(),e=new bi(this.scene,t,this.car,this.callback,this);this.pickups.push(e),this.scene.add(e.item)}remove(t){const e=this.pickups.findIndex(i=>i===t);e!==-1&&this.pickups.splice(e,1)}getRandomDrivablePosition(){let t=0;const e=100;for(;t<e;){const i=Math.floor(Math.random()*this.cellSize),s=Math.floor(Math.random()*this.cellSize);if(this.grid[i]&&this.grid[i][s]&&this.grid[i][s].placeable)return{x:this.grid[i][s].position.x,y:2,z:this.grid[i][s].position.z};t++}return{x:0,y:0,z:0}}clear(){this.pickups.forEach(t=>{t.clear()})}}const nt=()=>matchMedia("(pointer: coarse)").matches,$=10,B=$*10,q=B/$,Y=[],Ct=[];let Et,H,At,R,u;const E={};let U,F,ct,X,ee=!1;const Mi=document.getElementById("loadingScreen"),Pi=document.getElementById("progressBar");let I,Gt,It=0,zi=1;const ki=2,Ci=2,ot={x:ki*B+B/2,y:-.8,z:Ci*B+B/2};function Ei(){Pi.style.width=`${Math.round(It*70)}%`}function ie(){const r=Math.floor(Math.random()*Ct.length);return Ct[r].position}function Ii(){qe(Y,Ct),Et=new je(Y,B,q),Je(),At=new di(w),Ue(w);const r=new Z({color:8947848}),t=new Dt(new Oe(200,200),r);t.rotation.x=-Math.PI/2,t.position.y=0,t.receiveShadow=!0,u=new ti(Y,{position:ot,maxSpeed:1}),w.add(u.getMesh()),U=new yi(w,Et,Y,B,q),F=new xi(50),F.setPlayerVehicle(u,2),ct=new Si(w,Y,B,q,u,()=>u.setPowerLevel(20)),I=new Vt("assets/rive/grid_runner_gauge.riv","riveCluster"),Gt=new Vt("assets/rive/grid_runner_score.riv","riveScore"),window.addEventListener("keydown",e=>{E[e.key.toLowerCase()]=!0,_()}),window.addEventListener("keyup",e=>{E[e.key.toLowerCase()]=!1,_()}),document.getElementById("btnW").addEventListener("touchstart",e=>{e.preventDefault(),E.w=!0,_()}),document.getElementById("btnA").addEventListener("touchstart",e=>{e.preventDefault(),E.a=!0,_()}),document.getElementById("btnS").addEventListener("touchstart",e=>{e.preventDefault(),E.s=!0,_()}),document.getElementById("btnD").addEventListener("touchstart",e=>{e.preventDefault(),E.d=!0,_()}),document.getElementById("btnW").addEventListener("touchend",e=>{e.preventDefault(),E.w=!1,_()}),document.getElementById("btnA").addEventListener("touchend",e=>{e.preventDefault(),E.a=!1,_()}),document.getElementById("btnS").addEventListener("touchend",e=>{e.preventDefault(),E.s=!1,_()}),document.getElementById("btnD").addEventListener("touchend",e=>{e.preventDefault(),E.d=!1,_()}),document.getElementById("control").style.display=nt()?"grid":"none",X=new pe(u,w,fe,ht)}function _(){u.setInput({forward:E.w||!1,backward:E.s||!1,left:E.a||!1,right:E.d||!1})}function fe(){U.spawnVehicles(20,20),U.vehicles.forEach((r,t)=>{F.addVehicle(`npc_${t}`,r,5)}),ge(),ct.loop()}function ge(){R=new ii(ie(),ie(),ht,Li,Bi),z.objective="Go to package for pickup.",z.score>0&&z.score/100%3===0&&(z.difficulty++,U.clearVehicles(),F.clear(),U.spawnVehicles(20+10*z.difficulty,20+5*z.difficulty),U.vehicles.forEach((r,t)=>{F.addVehicle(`npc_${t}`,r,5)}))}function Bi(r){z.score+=r,Gt.setNumber("points",z.score),R=null,u.packageHealth=0,ge()}function Li(){u.packageHealth=100,z.objective="Deliver package to dropoff."}const se=document.getElementById("gameCanvas");function me(){const r=se.clientWidth,t=se.clientHeight;V.setSize(r,t,!1),W.aspect=r/t,W.updateProjectionMatrix()}const Ti=document.querySelector(".canvas-wrapper");new ResizeObserver(()=>me()).observe(Ti);me();const z={difficulty:0,score:0,objective:"Drive to starting pad to begin",causeOfEnd:"You ran out of battery"};let ne=Date.now(),Ot=!1;function Bt(){const r=Date.now(),t=(r-ne)/1e3;if(ne=r,!ee){It<=zi?(Ei(),It+=t):(ee=!0,setTimeout(Ai,500)),requestAnimationFrame(Bt);return}if(X&&X.update(),u.powerLevel=Math.max(0,u.powerLevel-Math.abs(u.getVelocity())*1*t),!Ot&&(u.powerLevel<=0||u.health<=0)&&(u.powerLevel<=0?z.causeOfEnd="You ran out of battery.":u.health<=0&&(z.causeOfEnd="You car fell apart."),setTimeout(Ri(),2e3)),u.update(t),U.update(t),ct.update(),F.isPlayerColliding()){const k=F.getPlayerCollisionInfo();k&&u.handleCollision(k)}const e=u.getPosition(),i=u.getRotation(),s=new y(-Math.sin(i),0,-Math.cos(i));_i(-40,-40,u.getVelocity());const n=e.clone().addScaledVector(s,-70);n.y=e.y+50;const o=1-Math.exp(-10*t);W.position.lerp(n,o);const a=new at,l=new rt;l.lookAt(W.position,u.getLookAt(),W.up),a.setFromRotationMatrix(l),W.quaternion.slerp(a,o);const c=200,h=0,d=new y(e.x-Math.sin(i)*h,e.y+c,e.z-Math.cos(i)*h),m=.1;O.position.lerp(d,m);const x=Math.PI/2,p=Math.round(i/x)*x,f=new We(-Math.PI/2+.3,p,0,"YXZ"),b=new at().setFromEuler(f);O.quaternion.slerp(b,m),R&&R.update(u.getPosition(),t),At.updatePathLineSmooth(u.getPosition()),V.render(w,W),Ye.render(w,O),oi(z,R,u,H),requestAnimationFrame(Bt)}Ii();Bt();function ht(r){if(r===null)return;let t=-Math.sin(u.getRotation())*u.getVelocity(),e=-Math.cos(u.getRotation())*u.getVelocity();H=Et.findPath(u.getPosition(),r,{x:t,y:0,z:e}),H?At.createPathLine(H):console.log("No path found!")}setInterval(Di,500);function Di(){let r=1/0;const t=u.getPosition();if(H&&H.forEach((e,i)=>{const n=Ne(e.worldPos).distanceToSquared(t);n<r&&(r=n)}),r>500){let e=R?R.getCurrentTarget():X.getItem();ht(e.position)}}function _i(r,t,e){return r+e*(t-r)}function Ai(){Mi.classList.add("hidden")}const ye=document.querySelector("#gameOverScreen"),Gi=document.querySelector("#finalScore"),Oi=document.querySelectorAll(".restartButton"),Wi=document.querySelector("#endGameCause");Oi.forEach(r=>{r.addEventListener("click",()=>{Vi()})});function Ri(){ye.classList.add("visible"),Gi.textContent="Final Score: "+z.score,Wi.textContent=z.causeOfEnd,Ot=!0}function Vi(){ye.classList.remove("visible"),u.setPosition(ot.x,ot.y,ot.z),u.resetVehicle(),U.clearVehicles(),X.clear(),F.clear(),ct.clear(),z.score=0,Gt.setNumber("points",z.score),z.objective="Drive to starting pad to begin",Ot=!1,R&&R.cleanUp(),X=new pe(u,w,fe,ht)}
