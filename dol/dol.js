// 돌잔치 무대. 가운데 아기와 돌상, 둘레에 하객이 선다
import * as T from 'three';import {person,ball,box} from './people.js?v=1';
const lam={},mat=c=>lam[c]??=new T.MeshLambertMaterial({color:c});
const cyl=(a,b,h,c,x,y,z,n=32)=>{const m=new T.Mesh(new T.CylinderGeometry(a,b,h,n),mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m};
const SAEK=['#e2344a','#f3b72e','#2f7d5b','#2b5fb8','#f7f1e6','#ee7fa0'];
// 뒷줄은 앞줄 사람 사이에 세워 얼굴이 가리지 않게 한다
export const SLOTS=[[-1.36,0,.3],[1.36,0,.3],[-2.62,0,.15],[2.62,0,.15],[-.66,.95,-1.3],[.66,.95,-1.3],[-1.98,.95,-1.3],[1.98,.95,-1.3],[-3.24,.95,-1.3],[3.24,.95,-1.3],[0,1.9,-2.25],[-1.32,1.9,-2.25],[1.32,1.9,-2.25],[-2.62,1.9,-2.25],[2.62,1.9,-2.25]];
export function stage(cv,opt){
 const R=new T.WebGLRenderer({canvas:cv,antialias:true}),S=new T.Scene,cam=new T.PerspectiveCamera(24,1,.1,80),crowd=new T.Group;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;S.background=new T.Color('#ffc2c8');S.add(crowd);
 S.add(new T.HemisphereLight('#fff','#ffe9dc',1.8));const sun=new T.DirectionalLight('#fff6e8',1.25);sun.position.set(-4,8,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-7,right:7,top:8,bottom:-5});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun);
 const fl=new T.Mesh(new T.PlaneGeometry(80,40),mat('#ffe3d6'));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
 // 병풍: 여섯 폭, 폭마다 큰 꽃 하나
 for(let i=0;i<8;i++){const x=(i-3.5)*1.16,p=new T.Group;p.add(box(1.14,4.9,.06,'#2b5fb8',[0,2.45,0]),box(.94,4.4,.02,'#fff8ea',[0,2.55,.045]));const f=new T.Group;f.position.set(0,3.5+(i%2)*.6,.07);const c=['#ee7fa0','#e2344a','#f3b72e'][i%3];for(let k=0;k<5;k++){const a=k/5*Math.PI*2;f.add(ball(.17,c,[Math.sin(a)*.16,Math.cos(a)*.16,0],[1,1,.16]))}f.add(ball(.1,'#fff3cf',[0,0,.03],[1,1,.3]),box(.035,1.1,.01,'#2f7d5b',[0,-.75,-.01]));p.add(f);p.position.set(x,0,-3.1-(i%2)*.16);p.rotation.y=(i%2?-1:1)*.12;S.add(p)}
 // 계단
 S.add(box(7.6,.95,1,'#f7a8b2',[0,.475,-1.3]),box(6.6,1.9,.95,'#ef8fa0',[0,.95,-2.25]));
 // 돌상: 상 위에 백설기, 무지개떡, 과일, 실타래와 붓
 S.add(box(2.1,.07,.86,'#b3142f',[0,.5,-.28]),box(2.02,.36,.05,'#8f1027',[0,.3,.1]));for(const s of[-1,1])S.add(box(.08,.48,.7,'#8f1027',[s*.96,.24,-.28]));
 for(let i=0;i<3;i++)S.add(cyl(.2-i*.045,.2-i*.045,.13,'#fffdf6',-.72,.6+i*.13,-.35));S.add(ball(.05,'#e2344a',[-.72,.98,-.35]));
 SAEK.slice(0,5).forEach((c,i)=>S.add(cyl(.17,.17,.075,c,.72,.575+i*.075,-.35)));S.add(ball(.05,'#f3b72e',[.72,.97,-.35]));
 for(const[x,z]of[[-.38,-.45],[-.3,-.3],[-.44,-.3]])S.add(ball(.1,'#f08a3c',[x,.62,z]));S.add(ball(.1,'#f08a3c',[-.37,.77,-.35]));for(const[x,z]of[[.32,-.45],[.42,-.3],[.25,-.3]])S.add(ball(.1,'#d42f45',[x,.62,z]));S.add(ball(.1,'#d42f45',[.33,.77,-.35]));
 // 색동 방석
 SAEK.forEach((c,i)=>S.add(box(.2,.07,.8,c,[(i-2.5)*.2,.035,.85])));
 // 풍선은 크게 몇 개만
 for(const s of[-1,1])[[4.3,3.3,-1.2,.36,'#f3b72e'],[4.45,2.35,-.6,.32,'#fff8ea'],[4.1,4.15,-1.8,.3,'#e2344a']].forEach(([x,y,z,r,c])=>S.add(ball(r,c,[s*x,y,z],[1,1.14,1]),box(.012,y,.012,'#fff',[s*x,y/2-.1,z])));
 const word=(txt,{h=128,c='#fff7ec',bg='#4a1a24',pad=44,r=54}={})=>{const k=document.createElement('canvas'),q=k.getContext('2d'),f=`${h*.62}px Jua, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`;q.font=f;k.width=Math.ceil(q.measureText(txt).width)+pad*2;k.height=h;q.font=f;if(bg){q.fillStyle=bg;q.beginPath();q.roundRect(0,0,k.width,h,r);q.fill()}q.fillStyle=c;q.textBaseline='middle';q.textAlign='center';q.fillText(txt,k.width/2,h*.54);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;return{t,a:k.width/h}};
 let big=1;const spr=(w,h,y)=>{h*=big;const s=new T.Sprite(new T.SpriteMaterial({map:w.t,transparent:true}));s.scale.set(h*w.a,h,1);s.position.y=y;s.renderOrder=5;return s};
 const ban=new T.Group;S.add(ban);const by=5.05,bz=-2.62;S.add(box(4.9,.9,.05,'#e2344a',[0,by,bz]));for(const s of[-1,1])S.add(box(.1,.9,.07,'#f3b72e',[s*2.45,by,bz]));
 const print=()=>{ban.traverse(o=>{if(o.material){o.material.map.dispose();o.material.dispose()}});ban.clear();for(const[t,h,y,c]of[[opt.title,.44,.15,'#fff'],[opt.date,.23,-.25,'#ffe08a']]){const w=word(t,{bg:null,c,pad:8}),k=Math.min(h*w.a*1.3,4.6),m=new T.Mesh(new T.PlaneGeometry(k,k/w.a),new T.MeshBasicMaterial({map:w.t,transparent:true}));m.position.set(0,by+y,bz+.04);ban.add(m)}};
 let anim=null,last=null;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const draw=()=>R.render(S,cam),fit=()=>{const r=cv.parentElement.getBoundingClientRect();if(!r.width||!r.height)return;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(r.width,r.height,false);cam.aspect=r.width/r.height;const t=Math.tan(cam.fov*Math.PI/360),d=Math.max(3.05/t,3.85/t/cam.aspect);cam.position.set(0,3.4,d);cam.lookAt(0,2.6,-.6);cam.updateProjectionMatrix();const n=r.width<600?1.3:1;if(n!==big){big=n;if(last)return set(last)}draw()};
 const set=(G,hop)=>{last=G;crowd.traverse(o=>{if(o.isSprite){o.material.map.dispose();o.material.dispose()}});crowd.clear();
  const b=person(opt.baby);b.scale.setScalar(.66);b.position.set(0,.07,.85);crowd.add(b);const bl=spr(word(opt.name,{bg:'#e2344a'}),.2,1.36);bl.position.z=.85;crowd.add(bl);
  G.slice(0,SLOTS.length).forEach((w,i)=>{const[x,y,z]=SLOTS[i],g=person(w.t);g.position.set(x,y,z);g.rotation.y=-x*.1;const up=[0,.03,.24,.2,0,.42,.16,.08,.02][w.t.hat],hy=2+Math.max(up,[0,0,0,0,.26,.08,0,0,0][w.t.hair])+(w.t.pose===1||w.t.pose===3?.1:0)-(w.t.pose===7?.27:0);g.add(spr(word(w.n),.19,hy));if(w.m)g.add(spr(word(w.m,{bg:'#ffd45c',c:'#5a1320',pad:34}),.165,hy+.175*big));crowd.add(g);if(hop===i&&!calm)anim={g,y,t:performance.now()}});print();draw()};
 (function tick(){requestAnimationFrame(tick);if(!anim)return;const t=(performance.now()-anim.t)/900,k=Math.max(0,1-t);anim.g.position.y=anim.y+(t<1?Math.abs(Math.cos(t*Math.PI*2.5))*k*k*1.3:0);if(t>=1)anim=null;draw()})();
 cv.addEventListener('webglcontextrestored',()=>setTimeout(draw));new ResizeObserver(fit).observe(cv.parentElement);fit();return{set,draw}}
