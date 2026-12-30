// 단체사진 캐릭터: 전부 코드로 빚은 창작 캐릭터
import * as T from 'three';
export const SKIN=['#ffe3cf','#ffd2b0','#eeb68c','#c68a5e','#8a5a3c'];
export const HCOL=['#2a2024','#5b3a2a','#a56a3a','#e8c07a','#d9d4d8','#d8637a','#5a6fb8','#3f8f7a'];
export const COL=['#d42f45','#f08a3c','#f3c343','#4e9d62','#3f7fc4','#7a5bb5','#f29ab4','#f6f1e8','#2f3344'];
export const PARTS={skin:['피부',SKIN],hair:['머리',['단발','긴 머리','짧은 머리','양갈래','똥머리','곱슬','포니테일','가르마','민머리']],hc:['머리색',HCOL],face:['표정',['방긋','활짝','윙크','멍','쑥스','히죽','하트 눈','감동']],wear:['옷',['치마 한복','두루마기','후드','패딩','정장','원피스','양 잠옷','곤룡포','체육복']],col:['옷 색',COL],hat:['머리 장식',['없음','양 귀','비니','갓','안경','고깔','왕관','족두리','헤드폰']],pose:['포즈',['가만히','만세','브이','큰 하트','손 흔들기','꽃받침','공손히','세배']],prop:['소품',['없음','떡국','복주머니','폭죽','커피','풍선','세뱃돈','청사초롱']],
// 새 항목은 반드시 맨 끝에. 옛 링크에는 없으므로 0번이 기본값이다
wish:['새해 소원',['없음','건강','로또 1등','칼퇴','취업','합격','연애','내 집','여행','다이어트','돈벼락','숙면','최애 영접','무사히','만수무강','세뱃돈','온 가족 화목']]};
export const KEYS=Object.keys(PARTS),size=k=>PARTS[k][1].length;
export const rnd=()=>Object.fromEntries(KEYS.map(k=>[k,Math.random()*size(k)|0]));
const G=(()=>{const t=new T.DataTexture(new Uint8Array([165,165,165,255,226,226,226,255,255,255,255,255]),3,1);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;return t})();
const mc=new Map,mat=(c,two)=>{const k=c+(two?1:0);if(!mc.has(k))mc.set(k,new T.MeshToonMaterial({color:c,gradientMap:G,side:two?T.DoubleSide:T.FrontSide}));return mc.get(k)};
const gc=new Map,geo=(k,f)=>{if(!gc.has(k))gc.set(k,f());return gc.get(k)};
const mesh=(g,c,p=[0,0,0],s=[1,1,1],two)=>{const m=new T.Mesh(g,typeof c==='string'?mat(c,two):c);m.position.set(...p);m.scale.set(...s);m.castShadow=m.receiveShadow=true;return m};
export const ball=(r,c,p,s)=>mesh(r<.1?geo('bs',()=>new T.SphereGeometry(1,12,8)):r<.22?geo('bm',()=>new T.SphereGeometry(1,16,12)):geo('b',()=>new T.SphereGeometry(1,24,18)),c,p,(s||[1,1,1]).map(x=>x*r));
const cap=(r,l,c,p)=>mesh(geo('c'+r+l,()=>new T.CapsuleGeometry(r,l,6,14)),c,p);
const lathe=(k,P,c,p)=>mesh(geo('l'+k,()=>new T.LatheGeometry((P[0][1]>P.at(-1)[1]?[...P].reverse():P).map(q=>new T.Vector2(...q)),32)),c,p,undefined,true);
export const box=(w,h,d,c,p)=>mesh(geo('x',()=>new T.BoxGeometry(1,1,1)),c,p,[w,h,d]);
const cyl=(a,b,h,c,p)=>mesh(geo('y'+a+b+h,()=>new T.CylinderGeometry(a,b,h,28)),c,p);
const tone=(c,d)=>{const x=new T.Color(c),h={};x.getHSL(h);x.setHSL(h.h,h.s,Math.max(0,Math.min(1,h.l+d)));return'#'+x.getHexString()};

// 머리카락: 정수리에서 머리선까지 늘어뜨린 껍질
const sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
function shell(k,L){return geo('h'+k,()=>{const A=72,B=22,R=.485,P=[],I=[];for(let i=0;i<=A;i++){const a=i/A*Math.PI*2-Math.PI,l=L(a);for(let j=0;j<=B;j++){const s=l*j/B,q=s<Math.PI/2,y=q?Math.cos(s)*R:-(s-Math.PI/2)*R,r=(q?Math.sin(s):1+.05*Math.sin((s-Math.PI/2)*1.6))*R;P.push(Math.sin(a)*r,y,Math.cos(a)*r*(1+.02*j/B))}}
 for(let i=0;i<A;i++)for(let j=0;j<B;j++){const a=i*(B+1)+j,b=a+B+1;I.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g})}
const line=(f,b,e=.78)=>a=>{a=Math.abs(a);return f+(b-f)*sm(e,e+.28,a)};
const HAIR=[
 c=>[['0',a=>line(1.2,2.45)(a)-.07*Math.abs(Math.sin(a*4))]],
 c=>[['1',a=>line(1.18,3.35)(a)-.08*Math.abs(Math.sin(a*5))]],
 c=>[['2',a=>line(1.05,1.95)(a)+.13*Math.abs(((a*4+9)%1)-.5)]],
 c=>[['3',a=>line(1.2,1.85)(a)-.06*Math.abs(Math.sin(a*4))],[.17,.52,-.12,-.04,[.85,1.7,.85]],[.17,-.52,-.12,-.04,[.85,1.7,.85]]],
 c=>[['4',a=>line(1.02,1.8)(a)],[.2,0,.52,-.04]],
 c=>[['5',a=>line(1.02,1.85)(a)],...[...Array(26)].map((_,i)=>{const a=i*2.4,y=1-(i+.5)/26*1.05,r=Math.sqrt(1-Math.min(1,y*y));return Math.cos(a)*r>.45&&y<.45?null:[.15,Math.sin(a)*r*.47,y*.47,Math.cos(a)*r*.47]}).filter(Boolean)],
 c=>[['6',a=>line(1.15,1.8)(a)-.05*Math.abs(Math.sin(a*3))],[.19,0,.1,-.56,[.8,1.7,.8]]],
 c=>[['7',a=>line(1.02,1.9)(a)+(Math.abs(a)<1?.24*Math.sin((a+.35)*1.5)**2:0)]],
 c=>[]];
const fc=new Map;function face(n){if(fc.has(n))return fc.get(n);const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.lineCap='round';q.lineWidth=9;q.strokeStyle=q.fillStyle='#33232a';
 const eye=x=>{q.beginPath();q.ellipse(x,112,13,19,0,0,7);q.fill();q.save();q.fillStyle='#fff';q.beginPath();q.arc(x+4,104,5.5,0,7);q.fill();q.restore()},arc=(x,y,r,up)=>{q.beginPath();up?q.arc(x,y,r,Math.PI*1.12,Math.PI*1.88):q.arc(x,y,r,Math.PI*.12,Math.PI*.88);q.stroke()};
 if(n===6){q.save();q.fillStyle='#e23b52';for(const x of[74,182]){q.beginPath();q.moveTo(x,136);q.bezierCurveTo(x-40,108,x-24,80,x,98);q.bezierCurveTo(x+24,80,x+40,108,x,136);q.fill()}q.restore()}else if(n===7){arc(74,122,20,true);arc(182,122,20,true);q.save();q.fillStyle='#6fc3f2';for(const x of[58,198]){q.beginPath();q.moveTo(x,122);q.quadraticCurveTo(x-15,150,x,156);q.quadraticCurveTo(x+15,150,x,122);q.fill()}q.restore()}else if(n===0||n===3||n===5){eye(74);eye(182)}else if(n===2){eye(74);arc(182,122,20,true)}else{arc(74,122,20,true);arc(182,122,20,true)}
 if(n===0||n===2)arc(128,146,19);else if(n===1||n===6||n===7){q.fillStyle='#a8323f';q.beginPath();q.arc(128,150,25,0,Math.PI);q.closePath();q.fill();q.stroke()}else if(n===3){q.beginPath();q.ellipse(128,166,8,10,0,0,7);q.stroke()}else if(n===4){q.beginPath();q.moveTo(108,164);q.quadraticCurveTo(118,154,128,164);q.quadraticCurveTo(138,174,148,164);q.stroke()}else{q.beginPath();q.moveTo(106,156);q.quadraticCurveTo(136,178,154,150);q.stroke()}
 q.fillStyle=`rgba(255,110,110,${n===4?.6:.34})`;for(const x of[44,212]){q.beginPath();q.ellipse(x,150,21,13,0,0,7);q.fill()}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false});fc.set(n,m);return m}

const POSE=[[[.24,0,0,0],[.24,0,0,0]],[[2.55,0,.2,0],[2.55,0,.2,0]],[[.24,0,0,0],[.75,.25,2.05,0]],[[2.05,0,1.7,0],[2.05,0,1.7,0]],[[.24,0,0,0],[1.5,0,1.15,0]],[[.42,.75,-.55,1.75],[.42,.75,-.55,1.75]],[[.12,.75,-.95,.5],[.12,.75,-.95,.5]],[[.2,1.05,-.72,.1],[.2,1.05,-.72,.1]]];
export function person(t){const g=new T.Group,sk=SKIN[t.skin],c=COL[t.col],dk=tone(c,-.14),lt=tone(c,.2),hc=HCOL[t.hc],w=t.wear,cream='#fbf5ea',navy='#39405a',bow=t.pose===7;
 // 다리와 신발
 const leg=w===0||w===5?(w===5?sk:cream):w===1||w===7?cream:w===4?dk:w===8?c:w===6?cream:navy;if(!bow)for(const s of[-1,1]){g.add(cap(.085,.2,leg,[s*.11,.24,0]));g.add(ball(.1,w===0||w===1||w===8?'#fffaf0':w===7?'#2f2a33':w===6?'#4a3b40':'#3a2f36',[s*.12,.075,.05],[1,.75,1.45]))}
 // 몸
 let sleeve=c,sr=.075;
 if(w===0){sleeve=lt;sr=.1;g.add(lathe('sk',[[.17,.72],[.24,.62],[.36,.38],[.43,.14],[.42,.11]],c),lathe('jg',[[.09,.96],[.17,.9],[.215,.78],[.22,.66]],cream),ball(.045,c,[-.035,.8,.22],[1.2,.6,.5]),ball(.045,c,[.06,.8,.215],[1,.6,.5]),cap(.018,.2,c,[.0,.68,.245]),cap(.018,.13,c,[.05,.71,.24]));sleeve=cream}
 else if(w===1||w===7){sr=.1;g.add(lathe('dr',[[.09,.96],[.18,.9],[.225,.76],[.24,.6],[.33,.24],[.32,.22]],c),lathe('bt',[[.236,.66],[.25,.63],[.25,.6],[.242,.57]],dk),w===7?ball(.085,'#f3c343',[0,.79,.195],[1,1,.35]):box(.045,.22,.02,cream,[.04,.8,.215]));if(w===7)for(const s of[-1,1])g.add(ball(.06,'#f3c343',[s*.2,.87,.06],[.8,.8,.8]))}
 else if(w===8){g.add(lathe('hd',[[.09,.96],[.19,.9],[.235,.76],[.245,.5],[.21,.42],[0,.4]],c),lathe('tr',[[.12,.99],[.13,.93],[.15,.91]],cream),box(.02,.44,.02,cream,[0,.68,.24]));for(const s of[-1,1])g.add(box(.02,.3,.045,cream,[s*.195,.25,0]),box(.09,.035,.02,cream,[s*.12,.79,.222]))}
 else if(w===2){g.add(lathe('hd',[[.09,.96],[.19,.9],[.235,.76],[.245,.5],[.21,.42],[0,.4]],c),mesh(geo('tor',()=>new T.TorusGeometry(.17,.07,12,24)),dk,[0,.93,-.05],[1,1,1]),box(.22,.11,.03,dk,[0,.56,.235]));g.children.at(-2).rotation.x=1.35;for(const s of[-1,1])g.add(cap(.012,.1,cream,[s*.06,.8,.235]))}
 else if(w===3){sr=.105;for(let i=0;i<4;i++)g.add(ball(.27,c,[0,.5+i*.115,0],[1-.04*i,.32,.9-.03*i]));g.add(ball(.2,dk,[0,.94,0],[1,.4,.95]),box(.02,.4,.02,dk,[0,.68,.245]))}
 else if(w===4){g.add(lathe('su',[[.09,.96],[.19,.9],[.22,.76],[.215,.6],[.235,.4],[0,.39]],c),mesh(geo('v',()=>{const s=new T.Shape;s.moveTo(-.085,0);s.lineTo(.085,0);s.lineTo(0,-.27);return new T.ShapeGeometry(s)}),'#fffdf8',[0,.92,.2],undefined,true),box(.035,.17,.015,t.col===0?'#2f3344':'#d42f45',[0,.8,.232]));g.children.at(-2).rotation.x=-.12}
 else if(w===5)g.add(lathe('op',[[.09,.96],[.18,.9],[.205,.76],[.19,.66],[.36,.33],[.35,.31]],c),lathe('cl',[[.09,.97],[.2,.88],[.21,.85]],cream),ball(.035,dk,[0,.85,.2]));
 else{// 양 잠옷: 작은 공을 박으면 징그러워 보인다. 매끈한 몸통에 도톰한 깃과 발목단만 둔다
  const wool='#fffdf8',ring=(r,t,x,y)=>{const m=mesh(geo('wr'+r,()=>new T.TorusGeometry(r,t,10,32)),wool,[x,y,0]);m.rotation.x=Math.PI/2;return m};
  sleeve=cream;sr=.105;g.add(lathe('pj',[[.1,.96],[.17,.92],[.215,.84],[.245,.74],[.262,.62],[.255,.5],[.225,.42],[.15,.37],[0,.36]],cream),ball(.25,wool,[0,.6,.1],[.8,.86,.78]),ring(.15,.055,0,.92),ball(.05,c,[0,.86,.215],[1.6,.8,.7]),ball(.07,wool,[0,.5,-.27]));for(const s of[-1,1])g.add(ring(.082,.032,s*.12,.155))}
 // 팔: 관절 두 개
 let P=POSE[t.pose];const hands=[];if(t.prop&&t.pose===0)P=[P[0],[.15,.5,0,1.0]];
 [-1,1].forEach((s,i)=>{const p=P[i],sh=new T.Group,el=new T.Group;sh.position.set(s*(w===3?.235:.2),.84,0);sh.rotation.set(-p[1],0,s*p[0]);el.position.y=-.2;el.rotation.set(-p[3],0,s*p[2]);sh.add(cap(sr,.14,sleeve,[0,-.09,0]),el);el.add(cap(sr*.94,.12,sleeve,[0,-.08,0]),ball(.07,sk,[0,-.2,0]));if(t.pose===2&&i)for(const k of[-1,1]){const f=cap(.021,.08,sk,[k*.032,-.29,0]);f.rotation.z=k*.3;el.add(f)}g.add(sh);hands.push(el)});
 // 머리
 const h=new T.Group;h.position.y=1.33;h.add(ball(.45,sk,[0,0,0],[1,.95,.97]));for(const s of[-1,1])h.add(ball(.075,sk,[s*.44,-.05,0],[.6,1,.8]));
 const f=new T.Mesh(geo('f',()=>new T.SphereGeometry(.456,28,20,Math.PI/2-.82,1.64,1.02,1.5)),face(t.face));f.scale.set(1,.95,.98);f.renderOrder=2;h.add(f);
 for(const q of HAIR[t.hair]())h.add(typeof q[0]==='string'?mesh(shell(q[0],q[1]),hc,[0,.015,-.015],undefined,true):ball(q[0],hc,q.slice(1,4),q[4]));
 const H=t.hat;if(H===1)for(const s of[-1,1]){const e=ball(.15,cream,[s*.4,.34,0],[1.25,.6,.5]);e.rotation.z=-s*.45;const n=ball(.09,'#f5a6ad',[s*.41,.33,.05],[1.25,.6,.5]);n.rotation.z=-s*.45;h.add(e,n)}
 if(H===2){h.add(mesh(geo('bn',()=>new T.SphereGeometry(.515,32,16,0,7,0,1.2)),lt,[0,.03,-.02],undefined,true),ball(.11,cream,[0,.58,-.02]));const r=mesh(geo('br',()=>new T.TorusGeometry(.485,.055,12,36)),c,[0,.22,-.02]);r.rotation.x=Math.PI/2;h.add(r)}
 if(H===3)h.add(cyl(.74,.74,.025,'#26212b',[0,.36,-.02]),cyl(.27,.33,.36,'#26212b',[0,.54,-.02]),cap(.012,.42,'#c43a4a',[.42,.1,.1]),cap(.012,.42,'#c43a4a',[-.42,.1,.1]));
 if(H===4){for(const s of[-1,1])h.add(mesh(geo('gl',()=>new T.TorusGeometry(.115,.014,10,30)),'#33232a',[s*.17,.025,.45]));h.add(box(.1,.018,.018,'#33232a',[0,.04,.47]))}
 if(H===5){const k=mesh(geo('kn',()=>new T.ConeGeometry(.2,.46,28)),c,[.08,.66,0]);k.rotation.z=-.15;h.add(k,ball(.06,'#f3c343',[.115,.9,0]))}
 if(H===6){g.userData.crown=1;h.add(lathe('cr',[[.27,.36],[.3,.52]],'#f3c343'));for(let i=0;i<7;i++){const a=i/7*Math.PI*2,k=mesh(geo('cs',()=>new T.ConeGeometry(.085,.2,4)),'#f3c343',[Math.sin(a)*.29,.6,Math.cos(a)*.29]);k.scale.z=.5;k.rotation.y=a;h.add(k,ball(.035,i%2?'#d42f45':'#3f7fc4',[Math.sin(a)*.3,.45,Math.cos(a)*.3]))}}
 if(H===7)h.add(cyl(.13,.17,.17,'#26212b',[0,.5,.06]),ball(.045,'#d42f45',[0,.6,.06]),ball(.035,'#f3c343',[0,.5,.225]),ball(.028,'#4e9d62',[-.09,.5,.2]),ball(.028,'#d42f45',[.09,.5,.2]));
 if(H===8){const b=mesh(geo('hb',()=>new T.TorusGeometry(.515,.032,10,40,Math.PI)),'#2f3344',[0,0,0]);h.add(b);for(const s of[-1,1])h.add(ball(.14,c,[s*.5,-.03,0],[.55,1,1]))}
 g.add(h);
 // 소품은 손에 붙이고 똑바로 세운다
 if(t.prop){const p=new T.Group;[()=>{},()=>p.add(lathe('bw',[[.0,-.07],[.07,-.07],[.15,.02],[.16,.05]],'#f7f7f2'),cyl(.145,.145,.01,'#f1e2bd',[0,.035,0]),...[0,1,2,3].map(i=>ball(.045,'#fffef8',[Math.sin(i*1.7)*.07,.045,Math.cos(i*1.7)*.07],[1,.3,.7]))),()=>p.add(ball(.13,'#d42f45',[0,-.13,0],[1,1,.75]),ball(.085,'#e9515f',[0,.0,0],[1.1,.5,.8]),ball(.04,'#f3c343',[0,-.13,.09])),()=>{p.add(cyl(.05,.09,.22,'#f08a3c',[0,.06,0]));['#d42f45','#f3c343','#3f7fc4','#4e9d62','#f29ab4','#fff'].forEach((x,i)=>{const a=i*1.05;p.add(box(.04,.04,.012,x,[Math.sin(a)*.17,.3+(i%3)*.09,Math.cos(a)*.1]));p.children.at(-1).rotation.set(a,a*2,a)})},()=>p.add(cyl(.075,.055,.18,'#fffaf0',[0,.03,0]),cyl(.08,.08,.02,'#6b4a3a',[0,.13,0]),cyl(.071,.063,.07,'#b98a5e',[0,.03,0])),()=>{const s=cap(.006,.72,'#fff7ec',[.09,.34,0]);s.rotation.z=-.26;p.add(ball(.19,'#d42f45',[.2,.86,0],[1,1.15,1]),s)},()=>p.add(box(.2,.3,.02,'#fffaf0',[0,.05,0]),box(.2,.07,.026,'#d42f45',[0,.165,0]),ball(.035,'#d42f45',[0,.03,.012],[1,1,.4])),()=>p.add(cap(.012,.3,'#6b4a3a',[0,.12,0]),cyl(.1,.1,.13,'#d42f45',[0,-.06,0]),cyl(.1,.1,.13,'#3f7fc4',[0,-.19,0]),cyl(.112,.112,.022,'#f3c343',[0,.015,0]),cyl(.112,.112,.022,'#f3c343',[0,-.265,0]))][t.prop]();
  const e=hands[1];e.add(p);p.position.set(0,-.24,.03);g.updateMatrixWorld(true);const q=new T.Quaternion;e.getWorldQuaternion(q);p.quaternion.copy(q.invert())}
 // 세배: 상반신을 숙여 낮추고, 접은 무릎이나 퍼진 치마를 바닥에 깐다
 if(bow){const o=new T.Group,skirt=w===0||w===1||w===5||w===7;g.position.set(0,-.24,-.04);g.rotation.x=.2;o.add(g);if(skirt)o.add(ball(.5,c,[0,.03,.04],[1.02,.26,.92]));else for(const s of[-1,1]){const k=cap(.105,.3,leg,[s*.15,.1,.14]);k.rotation.set(1.45,0,s*.22);o.add(k)}return o}
 return g}
export function sheep(){const g=new T.Group,w='#d23b4b',d='#b52a3c',c='#ffe9d2';for(let i=0;i<30;i++){const a=i*2.4,y=1-(i+.5)/30*2,r=Math.sqrt(1-y*y);g.add(ball(.2,i%2?w:d,[Math.sin(a)*r*.36,.72+y*.3,Math.cos(a)*r*.44]))}for(const[x,z]of[[-.2,.25],[.2,.25],[-.2,-.25],[.2,-.25]])g.add(cap(.07,.2,c,[x,.2,z]));const h=new T.Group;h.position.set(0,1.12,.5);h.add(ball(.27,c,[0,0,0],[1,1.05,.95]));const f=new T.Mesh(new T.SphereGeometry(.275,24,18,Math.PI/2-.85,1.7,1.0,1.5),face(0));f.scale.set(1,1.05,.96);h.add(f);for(let i=0;i<7;i++)h.add(ball(.12,w,[Math.sin(i*.9)*.15,.23+(i%2)*.04,Math.cos(i*.9)*.12-.03]));for(const s of[-1,1]){const t=mesh(geo('hn',()=>new T.TorusGeometry(.13,.05,12,26,4.6)),'#f3c343',[s*.31,.08,-.03]);t.rotation.set(0,s*1.2,s>0?-.6:.6+Math.PI);h.add(t)}g.add(h);return g}
