// ===== THE CARS: what drives in the city, how it steers, and how it looks from every side =====
// A car turns the way a car does: the back wheels only ever roll where they point, and the nose swings round in front of them. Nothing slides sideways and nothing turns on the spot.
// x, y = its middle, a = where the nose points, d = the way it wants to go (0 right, 1 down, 2 left, 3 up), st = the street it is on, ln = the middle of its lane, v = how fast, below zero when it backs up
const MOTOR={n:70,v:[34,52],see:78,run:92,curve:[30,60],back:-44}; // how many, how fast, how near you have to be, how fast in fear, through a bend calm and in fear, backing up
// R = the tightest circle it can drive
const CARK=[{k:'car',l:12,w:7,R:13},{k:'car',l:12,w:7,R:13},{k:'car',l:12,w:7,R:13},{k:'van',l:14,w:8,R:14},{k:'bus',l:24,w:9,R:19},{k:'truck',l:20,w:9,R:18}],PAINT_=['#6b7378','#8a8578','#7a3b2e','#3d4a52','#5b5f47','#a39d8e','#8a7038'];
const HEAD_=[[1,0],[0,1],[-1,0],[0,-1]];let carNo=0;
const wideOf=(d,s)=>d%2?LANES:s===AVE.y?AVE.h:LANES,laneAt=(d,s)=>(s+(d===1||d===2?1:d===0&&s===AVE.y?4:3))*T; // everybody keeps to the right
const drivable=(x,y)=>x>30&&y>30&&x<CITYX*T&&y<(H-2)*T&&flAt(floor(x/T),floor(y/T))===FL.ROAD&&!solid(floor(x/T),floor(y/T));
// where something is, seen from the driver's seat: [ahead, to the right]
const seatOf=(c,x,y)=>{const dx=x-c.x,dy=y-c.y,q=cos(c.a),s=sin(c.a);return[dx*q+dy*s,dy*q-dx*s]};
// a car gets a street, a side of it and a color
function carIn(k){const v=random()<.45,K_=pick(CARK),d=v?pick([1,3]):pick([0,2]),st=v?pick(GRIDX):pick([...GRIDY,AVE.y]),ln=laneAt(d,st),u=v?rr(3,H-4)*T:rr(st===AVE.y?17:3,CITYX-1)*T,x=v?ln:u,y=v?u:ln,p=S.p;
 if(hypot(x-p.x,y-p.y)<(k<0?340:60)||cars.some(o=>o.on&&hypot(o.x-x,o.y-y)<30)||!drivable(x,y))return;cars.push({...K_,x,y,d,st,ln,a:d*PI/2,v:0,k_:0,no:++carNo,m:rr(...MOTOR.v),c:pick(PAINT_),on:1})}
// is anybody driving, or left standing, around there
const carNear=(c,x,y,r)=>cars.some(o=>o!==c&&o.on&&abs(o.x-x)<r&&abs(o.y-y)<r);
// a crossing is coming up. Straight on, right or left: whatever leads somewhere, and in fear whatever leads away
function carChoose(c,s){const[hx,hy]=HEAD_[c.d],v=c.d%2,edge=(hx||hy)>0?(s+wideOf(c.d+1,s))*T:s*T,L=[];if(drivable(v?c.ln:edge+hx*20,v?edge+hy*20:c.ln))L.push([c.d,(c.l>16?1.6:1)*(drivable(v?c.ln:edge+hx*150,v?edge+hy*150:c.ln)?1:.2)]);
 for(const[q,w,R]of[[1,.55,16],[3,.4,34]]){const d=(c.d+q)%4,[a,b]=HEAD_[d],ln=laneAt(d,s),e=(a||b)>0?(c.st+wideOf(c.d,c.st))*T:c.st*T,at_=k=>v?[e+a*k,ln]:[ln,e+b*k];if([20,44].every(k=>drivable(...at_(k)))&&!carNear(c,...at_(14),17)&&(q===1||!carNear(c,v?laneAt((c.d+2)%4,c.st):edge,v?edge:laneAt((c.d+2)%4,c.st),26)))L.push([d,w,s,ln,max(R,c.R+(q===1?2:0))])}
 if(c.scared>0&&c.from)for(const o of L){const[a,b]=HEAD_[o[0]];o[1]*=(c.x-c.from[0])*a+(c.y-c.from[1])*b>0?5:.04}
 let r=random()*L.reduce((n,o)=>n+o[1],0);for(const o of L)if((r-=o[1])<=0){if(o.length>2)c.plan={d:o[0],st:o[2],ln:o[3],R:o[4]};return}}
// all the way round into the other lane, if there is room for it
function carRound(c){const d=(c.d+2)%4,ln=laneAt(d,c.st),v=c.d%2,[hx,hy]=HEAD_[c.d];if(!drivable(v?ln:c.x,v?c.y:ln)||carNear(c,v?ln:c.x+hx*8,v?c.y+hy*8:ln,c.scared>0?15:26))return false;
 c.d=d;c.ln=ln;c.bend=2;c.Rb=max(c.R,abs(ln-(v?c.x:c.y))/2);c.plan=c.done=undefined;c.back=0;return true}
// are these two about to be in the same place? Both are followed a second ahead, along the bend they are in. The one that has been out longer goes first
function carMeet(c,o){const da=angDiff(o.a,c.a);if(abs(da)<.35&&!c.bend&&!o.bend)return false;const f=(m,t,v)=>{const a=m.a+m.k_*v*t*.5;return[m.x+cos(a)*v*t,m.y+sin(a)*v*t,m.a+m.k_*v*t]},A=max(16,c.v),B=o.v;
 for(let t=.15;t<1.1;t+=.19){const[x,y,a]=f(c,t,A),[X,Y,b]=f(o,t,B),q=cos(a),s=sin(a),dx=X-x,dy=Y-y,e=abs(cos(b-a)),n=abs(sin(b-a));if(abs(dx*q+dy*s)<(c.l+e*o.l+n*o.w)/2+2&&abs(dy*q-dx*s)<(c.w+n*o.l+e*o.w)/2+1)return(o.x-c.x)*cos(c.a)+(o.y-c.y)*sin(c.a)>-4}return false}
function carStep(dt,F){const p=S.p;if(cars.some(c=>c.off))cars=cars.filter(c=>!c.off);if(cars.length<MOTOR.n)carIn(-1);
 for(const c of cars){if(!c.on)continue;const far=abs(c.x-p.x)>330||abs(c.y-p.y)>230,q=cos(c.a),s=sin(c.a),h=c.l/2;
  if(!far){const ex=(abs(q)*c.l+abs(s)*c.w)*.42,ey=(abs(s)*c.l+abs(q)*c.w)*.42;for(const f of F)if(((c.x-f.x)/(f.rx+ex))**2+((c.y-f.y)/(f.ry+ey))**2<1){flatten(c,f.me);break}if(!c.on)continue}
  if(c.left){c.v=0;continue}
  c.scared=max(0,(c.scared||0)-dt);c.back=max(0,(c.back||0)-dt);c.deaf=max(0,(c.deaf||0)-dt);
  let threat=null;if(!far)for(const f of F){const r=hypot(c.x-f.x,c.y-f.y);if(r<MOTOR.see*(f.me?1:.7)){c.scared=1.6;c.from=[f.x,f.y];const[u,w]=seatOf(c,f.x,f.y);if(u>0&&abs(w)<46&&(!threat||u<threat))threat=u}}
  const[hx,hy]=HEAD_[c.d],v=c.d%2,fear=c.scared>0;let want_=fear?MOTOR.run:c.m,held=0,stop=0;
  // it is in the way: round, and if there is no room for that, backwards until there is
  if(threat!==null&&!c.bend){c.plan=undefined;if(threat-h<(c.l>16?30:22)||!carRound(c))c.back=max(c.back,.3)}
  // the end of the street, or a hole in it
  if(!c.bend&&!c.back){let k=0;for(const n of[7,15,26])if(!drivable(c.x+q*(h+n),c.y+s*(h+n))){k=n;break}if(k===7){want_=0;c.back=.45}else if(k&&!carRound(c)){want_=0;held=1}}
  // crossings
  if(!c.bend&&!c.back&&!c.plan){const u=v?c.y:c.x;for(const g_ of v?[...GRIDY,AVE.y]:GRIDX){if(g_===c.done)continue;const e=((hx||hy)>0?g_*T-u:u-(g_+wideOf(c.d+1,g_))*T);if(e>-4&&e<34){c.done=g_;carChoose(c,g_);break}}}
  const b=c.l*.3;let X=c.x-q*b,Y=c.y-s*b;
  if(c.plan){const P=c.plan,left=v?(P.ln-Y)*hy:(P.ln-X)*hx;if(left<P.R+max(0,c.v)*.05){c.bend=1;c.d=P.d;c.st=P.st;c.ln=P.ln;c.Rb=P.R;c.done=undefined;c.plan=undefined}else if(left<P.R+26)want_=min(want_,MOTOR.curve[fear?1:0]*1.15)}
  if(c.bend){want_=min(want_,MOTOR.curve[fear?1:0]*(c.l>16?.8:1));if(solid(floor((c.x+q*(h+3))/T),floor((c.y+s*(h+3))/T)))c.back=.5}
  // whoever is in front. If two are in front of each other, the one that was here first goes first
  if(!c.back&&!c.deaf)for(const o of cars){if(o===c||!o.on||abs(o.x-c.x)>70||abs(o.y-c.y)>70)continue;if(o.no<c.no&&!o.left&&carMeet(c,o)){want_=0;stop=1;if(o.v<4)held=1}const[u,w]=seatOf(c,o.x,o.y);if(u<=0)continue;const da=o.a-c.a,A=abs(cos(da)),B=abs(sin(da)),gap=u-h-(A*o.l+B*o.w)/2,side=(c.w+B*o.l+A*o.w)/2+1;if(gap>13||abs(w)>side)continue;
   if(!o.left&&A<.8&&o.no>c.no){const[m,n]=seatOf(o,c.x,c.y);if(m>0&&abs(n)<side+3&&gap>4)continue}
   const go=A>.8&&cos(da)>0&&!o.left?max(0,o.v)*(gap>6?1:.7):0;if(go<want_){want_=go;stop=1}if(go<4)held=1;if(o.left&&!c.bend&&gap<9)c.back=.5}
  // people: a calm driver waits for them
  if(!far&&!c.back)for(const o of close_){if(o.st==='gone'||abs(o.x-c.x)>30||abs(o.y-c.y)>30)continue;const[u,w]=seatOf(c,o.x,o.y);if(fear){if(o.st!=='queue'&&abs(u)<h&&abs(w)<c.w/2)squish(o)}else if(u>0&&u<h+13&&abs(w)<c.w/2+3){want_=0;break}}
  if(c.back){want_=MOTOR.back*(fear?1:.5);const n=h+8;if(!drivable(c.x-q*n,c.y-s*n)||carNear(c,c.x-q*(n+3),c.y-s*(n+3),9)){want_=0;held=1}}
  c.stuck=held&&abs(c.v)<4?(c.stuck||0)+dt:max(0,(c.stuck||0)-dt*2);
  // stuck, with that behind you: get out and run
  if(c.stuck>1.1&&fear&&!far){c.on=2;c.stuck=0;c.v=0;for(let k=0;k<(c.k==='bus'?7:c.k==='car'?2:3);k++)crowd.push({...somebody(c.x+rr(-6,6),c.y+rr(4,9),'flee'),calm:3});c.left=1;continue}
  if(c.stuck>2.4&&!fear){if(far&&c.stuck>5){c.on=0;c.off=1;continue}if(!c.back&&!c.tried){c.back=.8;c.tried=1}else if(c.stuck>3.4){c.deaf=1.3;c.stuck=0;c.tried=0}}
  c.brake=want_<c.v-6||c.v<0&&want_>=0;c.v+=clamp(want_-c.v,-(fear?230:120)*dt,(fear?130:60)*dt);
  // the wheel. It looks at a point in its lane a little way ahead, and turns towards it as far as the wheels go
  let k=0;const R=c.bend?c.Rb:c.R*1.5;if(c.v>0){const L=c.bend?R*.8:12+c.v*.22,tx=v?c.ln:X+hx*L,ty=v?Y+hy*L:c.ln,al=angDiff(atan2(ty-Y,tx-X),c.a);k=abs(al)>PI/2?(al<0?-1:1)/R:clamp(2*sin(al)/max(6,hypot(tx-X,ty-Y)),-1/R,1/R)}
  c.k_+=clamp(k-c.k_,-dt*8/R,dt*8/R);c.a+=c.k_*c.v*dt;const A=cos(c.a),B=sin(c.a);X+=A*c.v*dt;Y+=B*c.v*dt;c.x=X+A*b;c.y=Y+B*b;
  if(c.bend){const o=abs(angDiff(c.a,c.d*PI/2));if(o<.12&&abs((v?X:Y)-c.ln)<3)c.bend=0;
   // rubber
   if(fear&&!far&&c.v>26&&o>.3&&(c.sk=(c.sk||0)+c.v*dt)>1.6){c.sk=0;jg.globalAlpha=.34;jg.fillStyle='#0d0e0f';for(const m of[-1,1])jg.fillRect(round(X-B*m*(c.w/2-1)),round(Y+A*m*(c.w/2-1)),1,1);jg.globalAlpha=1}}}}
// ---- how they look: slices laid on top of each other, so that one can be turned to any side. HN = how many sides there are a picture of ----
const HN=32,carC={},toneC={},tones=c=>toneC[c]||(toneC[c]=[0,.32,-.42].map(k=>{const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return'#'+v.map(n=>clamp(round(k<0?n*(1+k):n+(255-n)*k),0,255).toString(16).padStart(2,'0')).join('')}));
const carSide=c=>c.a===undefined?c.d*HN/4:((round(c.a/(PI*2)*HN)%HN)+HN)%HN;
// one slice. u = along it, v = across it, z = how high up. k = paint: itself, lighter, darker
const SLICES={
 car:{h:4,f(z,u,v,l,w,k,G_){if(z<1)return k[2];if(z<2)return k[0];if(u<-l*.68||u>l*.5||v>w-.9)return;if(z<3)return G_;return u>-l*.42&&u<l*.12&&v<w-1.4?k[1]:undefined}},
 van:{h:5,f(z,u,v,l,w,k,G_){if(z<1)return k[2];if(z<2)return k[0];if(u>l*.34)return;if(z<4)return u>l*.14?G_:z<3?k[0]:k[2];return u<l*.2?(v<w-1.4&&u>-l+1.2&&u<l*.1?k[1]:k[0]):undefined}},
 bus:{h:5,f(z,u,v,l,w,k,G_){if(z<1)return k[2];if(z<2)return k[0];if(z<4)return u>l-1.6?G_:z<3?(v>w-1.1?((u+40)%3<1.6?'#e3c98a':G_):k[0]):k[0];return v<w-1.6&&abs(u)<l-2?k[1]:k[0]}},
 truck:{h:5,f(z,u,v,l,w,k,G_){if(z<1)return k[2];const cab=u>l*.42;if(!cab&&u>l*.34)return z<2?INK:undefined;if(cab){if(z<2)return k[0];if(z<3)return u>l-1.7||v>w-1.1?G_:k[0];return z<4&&u<l-1.4?k[1]:undefined}if(z<4)return z===2?k[2]:k[0];return v<w-1.4&&u>-l+1.4&&u<l*.22?k[1]:k[0]}}};
function carPic(c,flat){const n=carSide(c),id=c.k+c.c+n+(flat?'f':'');let m=carC[id];if(m)return m;
 const a=n/HN*PI*2,q=cos(a),s=sin(a),K=SLICES[c.k],l=c.l/2,w=c.w/2,sq=.88,hh=flat?2:K.h,W_=2*ceil(abs(q)*l+abs(s)*w)+4,H_=2*ceil((abs(s)*l+abs(q)*w)*sq+hh/2)+4,k=tones(c.c),G_=flat?'#17191b':'#23303a',P=new Array(W_*H_),y0=H_/2+(hh-1)/2;m=mk(W_,H_);
 for(let z=0;z<hh;z++)for(let j=0;j<H_;j++)for(let i=0;i<W_;i++){const X=i+.5-W_/2,Y=(j+.5-y0+z)/sq,u=X*q+Y*s,v=abs(Y*q-X*s);if(abs(u)>l||v>w||abs(u)>l-.9&&v>w-.9)continue;const o=K.f(z,u,v,l,w,k,G_);if(!o)continue;P[j*W_+i]=o;if(z===1&&v>w-2.2&&v<w-.8){if(u>l-1.3)P[j*W_+i]='#f2e3b0';else if(u<1.3-l)P[j*W_+i]='#a5382a'}}
 const d=m.px;for(let j=0;j<H_;j++)for(let i=0;i<W_;i++){const o=j*W_+i,c_=P[o];if(c_){d[o]=inkNo(c_===k[0]&&!P[o-W_]?k[1]:c_)}else if(i&&P[o-1]||i<W_-1&&P[o+1]||j&&P[o-W_]||j<H_-1&&P[o+W_])d[o]=inkNo(INK)}
 if(flat)for(let i=0;i<c.l*1.6;i++){const o=floor(random()*W_*H_);if(P[o])d[o]=inkNo(i%4?k[2]:i%8?INK:'#a9a89c')}
 return carC[id]=m}
// the light in front of it, on the road
const beamC=[];function beamOf(n){if(beamC[n])return beamC[n];const a=n/HN*PI*2,q=cos(a),s=sin(a),m=mk(56,56),d=m.px,c=inkNo('#f2e3b0');for(let j=0;j<56;j++)for(let i=0;i<56;i++){const X=i-27.5,Y=j-27.5,u=X*q+Y*s,v=abs(Y*q-X*s);if(u>2&&u<16&&v<3+floor(u/4)*1.1)d[j*56+i]=c}return beamC[n]=m}
function drawCar(c){const m=carPic(c),x=round(c.x-m.width/2),y=round(c.y-m.height/2),q=cos(c.a),s=sin(c.a);g.globalAlpha=.38;g.drawImage(m.dim||(m.dim=inkCut(m)),x+1,y+2);g.globalAlpha=1;
 if(!c.left){g.globalAlpha=.15;g.drawImage(beamOf(carSide(c)),round(c.x+q*(c.l/2-1))-28,round(c.y+s*(c.l/2-1))-28);g.globalAlpha=1}
 g.drawImage(m,x,y);if(c.left)return;
 // its brakes, and the white ones for going backwards
 if(c.brake||c.v<-3)for(const t of[-1,1]){const u=c.l/2-.6,w=t*(c.w/2-1.4),X=round(c.x-q*u-s*w-.5),Y=round(c.y+(-s*u+q*w)*.88-.5);box(c.v<-3?'#f4f0e0':'#ff5a40',X,Y,1,1)}}
