// ===== RIVALS: the five machines that fight the way your own classes do. Their numbers are RIVAL in data.js, their blows are BLOWS in rig.js =====
// Conductor: keeps away from you, calls lightning down on where you stand, and feeds the others. Break its line by hitting it
// Shade: hidden while it walks round behind you, visible from the moment it draws. Bastion: four plates on its back that shut in front of it
// Mower: a scythe that hooks you in, or goes twice round. Headsman: one very slow blow, and a quick one right behind it
let ties=[]; // {a: the one that feeds, b: the one that is fed, t: seconds left}. Never saved
const slabsOf=e=>4-(e.sb||0);                                      // plates a Bastion has left
const mowT=(e,ago=0)=>.42+.58*clamp(1-(e.tm-since()+ago)/(e.tw||1),0,1); // where in the move MOVES.mow it is
const hidden=e=>(e.ck||0)>.7;

// ---- what each of them does while it is on its feet. c = what foeStep already worked out ----
const RIVALS={
 conductor(e,c){const{d,to,los,p,chase,back,lean}=c,K=RIVAL.conductor,hand=!lost(e,'L')||!lost(e,'R');feed(e);
  if(d<25&&e.wait<.7)windUp(e,.52,to);
  else if(hand&&los&&d<195&&d>30&&e.wait<0&&!p.fake){e.n=2+(deepOf()>1||S.tier?1:0);e.nb=0;callDown(e,K.cast,to)}
  else if(!los||d>K.far)chase();else if(lean(K.near,K.near+14))back();else e.dir=to},
 shade(e,c){const{d,to,s,dt,los,p,chase,f}=c,K=RIVAL.shade,rear=p.face+PI,at_=atan2(e.y-p.y,e.x-p.x),off=angDiff(at_,rear);e.pt=(e.pt||0)+dt;
  if(los&&d>20&&d<86&&e.wait<0&&(abs(off)<.8||e.pt>K.patience)&&!S.E.some(o=>o!==e&&!o.dead&&o.k==='shade'&&(o.st==='draw'||o.st==='dash'))){e.pt=0;e.shown=K.shown;windUp(e,K.draw,to,'draw','stab');snd('uncloak');return}
  if(!los||d>118){chase();return}
  // round you the short way, never through you
  const w=abs(off)<.5?0:-Math.sign(off),a=at_+(w?w*PI/2:0),r=d<K.ring-7?1:d>K.ring+9?-1:0,x=e.x,y=e.y,X=(w?cos(a):0)+cos(at_)*r*.8,Y=(w?sin(a):0)+sin(at_)*r*.8,n=hypot(X,Y);e.dir=to;
  if(n>.1){move(e,X/n*s*1.12,Y/n*s*1.12,f.r);if(hypot(e.x-x,e.y-y)<s*.35)e.pt+=dt*3;e.wk+=hypot(e.x-x,e.y-y)*gaitRate(e)}},
 bastion(e,c){const{d,to,chase}=c;if(d<27&&e.wait<0)windUp(e,RIVAL.bastion.wind,turn(e,to));else if(d>18)chase();else e.dir=turn(e,to)},
 mower(e,c){const{d,to,los,nl,chase}=c,K=RIVAL.mower,arm=!lost(e,'R');
  if(!arm){if(d<24&&e.wait<0)windUp(e,.44,to);else if(d>17)chase();else e.dir=to}
  else if(d<32&&e.wait<0)!nl&&(e.bn||0)%3===2?windUp(e,.8,to,'wind','mow'):windUp(e,.56,to);
  else if(los&&d>K.hook[0]&&d<K.hook[1]&&e.wait<0&&(e.hkT||0)<S.time){e.hkT=S.time+K.every;windUp(e,.6,to,'wind','hook')}
  else if(d>25)chase();else e.dir=to},
 headsman(e,c){const{d,to,chase}=c,arm=!lost(e,'R');if(d<30&&e.wait<0){e.n=arm?2:1;windUp(e,arm?RIVAL.headsman.wind:.44,to,'wind',arm?'slam':undefined)}else if(d>23)chase();else e.dir=to}};

// ---- Conductor ----
// one hand up at the sky. The other half of the time it takes is the circle on the floor
function callDown(e,t,to){e.st='cast';e.cq=0;e.tm=e.tw=t;e.dir=to;const L=!lost(e,'L');e.wu={k:'cross',m:L?1:0,n:e.bn=(e.bn||0)+1,b:0};snd('servo')}
function castStep(e,to,pw,p){const K=RIVAL.conductor;e.dir=to;if(e.tm>=0)return;const u=K.lead[(e.nb||0)%3]*K.fuse,x=p.x+(p.ux||0)*u+rr(-4,4),y=p.y+(p.uy||0)*u+rr(-4,4);mark(x,y,K.r,K.fuse,pw*K.hit,{zap:1});e.sc=0;e.sw=null;snd('zap');const m=tipOf.get(e);if(m)for(let k=0;k<3;k++)bolts.push({P:[{x:m[0],y:m[1]+4,g:1},{x:m[0]+rr(-13,13),y:m[1]+rr(-16,6),g:1}],t:rr(.08,.16),c:1});
 e.nb=(e.nb||0)+1;if(--e.n>0)callDown(e,K.again,to);else{e.st='rest';e.tm=.55;e.wait=rr(...K.gap)}}
// it comes straight down. Anything standing in it takes it, and water carries it on
function zapDown(m){const p=S.p,met=hypot(p.x-m.x,p.y-m.y)<m.r+2&&hurtHero(m.d,m.x,m.y,0)==='p';bolts.push({P:[{x:m.x+rr(-16,16),y:m.y-210,g:1},{x:m.x,y:m.y,g:1}],t:.24,c:1},{P:[{x:m.x+rr(-30,30),y:m.y-150,g:1},{x:m.x,y:m.y,g:1}],t:.13,c:1});
 fx.ring(m.x,m.y,m.r,'#ffd9a0');fx.crater(m.x,m.y,m.r*.4);fx.dust(m.x,m.y,m.r*.4);fx.shake(met?1:3);snd('zap');snd('snap');circleTiles(m.x,m.y,m.r*.6,1);electrify(floor(m.x/T),floor(m.y/T));for(const o of lures)if(hypot(o.x-m.x,o.y-m.y)<m.r+5)dent(o,0)}
// every few seconds it finds up to two of the others and keeps them running
function feed(e){const K=RIVAL.conductor.tie;if((e.tie||0)>S.time||e.ht>0)return;const q=S.E.filter(o=>o!==e&&!o.dead&&!(o.ally>0)&&!FOES[o.k].boss&&o.k!=='conductor'&&o.k!=='tick'&&o.st!=='idle'&&o.st!=='under'&&gapTo(o,e)<K.r&&sees(e,o)).sort((a,b)=>gapTo(a,e)-gapTo(b,e)).slice(0,K.n);e.tie=S.time+(q.length?K.every:.6);if(!q.length)return;for(const b of q)ties.push({a:e,b,t:K.t});snd('rewire')}
function tiesStep(dt){const K=RIVAL.conductor.tie;ties=ties.filter(q=>{const{a,b}=q,cut_=a.dead||a.stun>0||a.rk>0||a.ht>0||a.ally>0||S.E.indexOf(a)<0;if(cut_||b.dead||b.ally>0||(q.t-=dt)<=0||gapTo(a,b)>K.r*1.5){if(cut_&&!b.dead){for(let k=0;k<5;k++)fx.arc(b.x+rr(-9,9),b.y-rr(4,30),b.x+rr(-9,9),b.y-rr(4,30));snd('snap')}return false}b.fed=.12;return true})}
// the line between them: a wire of light that sags a little and never sits still
function drawTies(){for(const{a,b,t}of ties){if(!shown(a)&&!shown(b))continue;const m=tipOf.get(a),x0=m?m[0]:a.x,y0=m?m[1]:a.y-24,x1=b.x,y1=b.y-GUNZ-4-(liftOf(b)||0)*.5,n=max(3,ceil(hypot(x1-x0,y1-y0)/7)),P=[];for(let k=0;k<=n;k++){const u=k/n,e=k&&k<n&&!still?2.4:0;P.push([mix(x0,x1,u)+rr(-e,e),mix(y0,y1,u)+sin(u*PI)*7+rr(-e,e)])}
 const q=min(1,t*3);for(const[w,c,al]of[[3,'#a8421f',.4],[1,'#ffc58a',.9]]){g.globalAlpha=al*q;for(let k=1;k<P.length;k++){const[X0,Y0]=P[k-1],[X1,Y1]=P[k],N=max(1,ceil(max(abs(X1-X0),abs(Y1-Y0))));for(let i=0;i<N;i++)box(c,X0+(X1-X0)*i/N-(w-1)/2,Y0+(Y1-Y0)*i/N-(w-1)/2,w,w)}}g.globalAlpha=1}}

// ---- Shade ----
// it fades while it walks, and comes back the moment it draws, is hit, or is thrown open
function fadeStep(e,dt){e.shown=max(0,(e.shown||0)-dt);const hide=e.st==='walk'&&!(e.shown>0)&&!(e.stun>0)&&!(e.rk>0)&&!(e.ally>0),was=e.ck||0;e.ck=clamp(was+(hide?dt/.55:-dt/.16),0,1);if(hide&&!was)snd('cloak')}
function found(e){const was=hidden(e);e.shown=RIVAL.shade.shown;if(was&&!e.dead){e.stun=max(e.stun,.8);e.ck=.7;fx.num(e.x,e.y-42,'Found it','#cfe6e4');snd('uncloak')}}
// how much of it you can make out: next to nothing, unless it walks through your headlamp
function shimmer(e){const p=S.p,[w,r]=RIVAL.shade.lit,d=gapTo(e,p),a=abs(angDiff(atan2(e.y-p.y,e.x-p.x),p.face));return a<w&&d<r?.2:d<34?.12:.05}

// ---- Mower ----
function mowStep(e,dt,d,to,pw,p){const K=RIVAL.mower,q=(e.tm+dt);e.ma=(e.ma??to)+clamp(angDiff(to,e.ma??to),-1.5*dt,1.5*dt);if(d>21)move(e,cos(e.ma)*K.v*dt,sin(e.ma)*K.v*dt,FOES[e.k].r);
 const t0=.42+.58*clamp(1-q/e.tw,0,1),t1=.42+.58*clamp(1-e.tm/e.tw,0,1);if((e.wh=(e.wh||0)-dt)<=0){e.wh=.23;snd('swing');fx.dust(e.x+rr(-6,6),e.y+4,2);circleTiles(e.x,e.y,24,1)}
 if(!(e.ally>0)&&!p.fake)for(let t=t0;t<=t1+.0001;t+=.006)if(touches(e,e.wu,t,parryOpen()?4:0,0)){if(hurtHero(pw,e.x,e.y,0,e)==='p')return;break}
 if(e.ally>0||lures.length){e.lp=pw;e.sc0=(e.sc0||0)+((e.wh>.22)?1:0);const w=e.sw;e.sw=null;sideBlow(e);e.sw=w}
 if(e.tm<=0){letFly(e,0);e.lv=0;e.sc=STROKE;e.fell=1;e.ma=null;e.st='rest';e.tm=K.dizzy;e.wait=rr(1.5,2.3)}}

// ---- Bastion ----
// one of its plates comes off for good
function slabOff(e){const n=slabsOf(e);if(n<1)return;const i=n-1,a=e.dir+(i&1?-1:1)*rr(.5,1.1);e.sb=(e.sb||0)+1;const im=binderPic(7,0,RAMP.dark,slabTall(mechOf(e)));if(gibs.length<260)gibs.push({x:e.x+cos(a)*9,y:e.y+sin(a)*9,z:22,im,vx:cos(a)*rr(60,95),vy:sin(a)*rr(35,60),vz:rr(90,130),r:0,vr:(cos(a)<0?-1:1)*rr(4,9),big:1});fx.bits(e.x,e.y-16,['#a3a59b','#fff','#6d7069'],10)}
const slabTall=o=>round(o.th+o.ll*.9+9);
// shut they are a wall in front of it, open they stand off its shoulders like doors. [where it hangs, which way it faces]
const SHUT=[[[10.5,3.9,1],[1,.1]],[[10.5,-3.9,1],[1,-.1]],[[4,10.6,1],[.4,.92]],[[4,-10.6,1],[.4,-.92]]],AJAR=[[[-9.5,12.5,4],[-.22,.97]],[[-9.5,-12.5,4],[-.22,-.97]],[[-14.5,7.5,6],[-.92,.4]],[[-14.5,-7.5,6],[-.92,-.4]]];
function slabArt(e,R,V,o,put,X,sy,white){const open=R.op=(R.op||0)+((shieldUp(e)?0:1)-(R.op||0))*(1-Math.exp(-(cutDt||.016)*13)),H_=slabTall(o),w0=o.W/7,r=white?WHITE:e.stun>0?RAMP.soot:RAMP.matte;
 for(let i=0;i<slabsOf(e);i++){const A=SHUT[i],B=AJAR[i],q=mixV(A[0],B[0],open).map((c,j)=>j===1?c*w0:c),n=unit([...mixV(A[1],B[1],open),0]),p=see3(V,q),m=see3(V,[-3.4,Math.sign(q[1])*4.6*w0,5]),z=p[2]>0?4.72+p[2]*.01:-4.72+p[2]*.01;
  put(z,()=>{const x=X+p[0],y=sy+p[1]-H_*.36,L=(col,w)=>{const N=max(1,ceil(hypot(x-X-m[0],y-3-sy-m[1])));for(let k=0;k<=N;k++)box(col,mix(X+m[0],x,k/N)-w/2,mix(sy+m[1],y-3,k/N)-w/2,w,w)};if(open>.25){L(LINE,4);L(white?WHITE[0]:RAMP.steel[1],2)}
   box(LINE,x-2,y-7,4,8);box(white?WHITE[0]:RAMP.steel[1],x-1,y-6,2,7);box(white?WHITE[0]:RAMP.steel[0],x-1,y-6,1,7);plateArt(x,y,n,V,r,H_)})}}
// a plate as tall as a door: corners cut, one long groove, a joint across it. It narrows as it turns
const BINDER=j=>min(1,.5+j*.12),binders={};
function binderPic(W_,k,r,H_){const id=W_+'|'+k+'|'+r[1]+'|'+H_;if(binders[id])return binders[id];const lean=ceil(abs(k)*W_),w=W_*2+5,h=H_+lean*2+4,P=painter(w,h),c=W_+2,TW=j=>min(BINDER(j),BINDER((H_-1-j)*.8)),seam=round(H_*.3);
 for(let j=0;j<H_;j++){const m=round(W_*TW(j));for(let i=-m;i<=m;i++){const a=abs(i);let v=i===-m||!j?0:i===m||j===H_-1?3:i>m*.4?2:1;if(W_>3&&j>4&&j<H_-5){if(i===round(W_*.12))v=3;if(i===1+round(W_*.12))v=0}if(W_>3&&j===seam&&a<m)v=3;if(W_>3&&j===seam+1&&a<m)v=0;P.dot(c+i,2+lean+j+round(i*k),r[v])}}
 if(W_>4&&r!==WHITE)for(let q=0;q<3;q++)P.dot(c-round(W_*.5)+q,2+lean+H_-9-q,RAMP.haz[1]);return binders[id]=Object.assign(P.done(),{ox:c,oy:2+lean})}
function plateArt(X,Y,n,V,r,H_){const w=5.4,a=see3(V,[-n[1]*w,n[0]*w,0]),W_=max(1,round(abs(a[0]))),k=clamp(round(a[1]/max(1,abs(a[0]))*Math.sign(a[0]||1)*8)/8,-1,1),im=binderPic(W_,W_>2?k:0,r,H_);g.drawImage(im,round(X)-im.ox,round(Y)-im.oy)}

// ---- how they stand and carry what they fight with. [front, back, side], then squared up to you ----
const UPRIGHT={g:[4,8.6,-6],d:unit([.05,.03,1]),e:unit([.62,-.76,.1])};
const HEFT={
 reaper:{low:[{...UPRIGHT,e:unit([.16,-.98,.08])},{...UPRIGHT,e:unit([.16,-.98,.08])},{...UPRIGHT,g:[5,7.6,-6],e:unit([.96,-.2,.1])}],near:{g:[6,5.4,-4],d:unit([-.4,.4,.82]),e:unit([-.72,-.1,-.6]),hold:-9,tw:.6,ln:1.4,cr:2.6,ft:[-5,5,0,0]}},
 cleaver:{low:[{g:[1,8,-11],d:unit([-.8,.42,-.42])},{g:[1,8,-11],d:unit([-.8,.42,-.42])},{g:[-3,8,-10],d:unit([-.86,.12,-.44])}],near:{g:[1.6,7,-1.4],d:unit([-.62,.16,.77]),e:unit([-.76,-.1,-.62]),hold:-5,tw:.5,ln:.6,cr:1.8,ft:[-4.5,4.5,0,0]}},
 knife:{low:[{g:[-3,7.6,-10],d:unit([-.35,.4,-.84])},{g:[-3,7.6,-10],d:unit([-.35,.4,-.84])},{g:[-5,7.4,-9],d:unit([-.8,.1,-.58])}],near:{g:[4,7,-7],d:unit([.88,-.2,.2]),l:[10,-5,-1],tw:.35,ln:3.6,cr:4.2,ft:[-5,5,0,0]}}};
// [name, pose, seconds to get there], or nothing when the usual poses will do
function rivalWants(e,R,dir,fwd,runs,left){const o=mechOf(e),st=e.st,k=e.k,b=sin(clock*2.4+(e.br??(e.br=random()*4)))*.5;
 if(st==='mow')return['mow',blowPose(e,e.wu,mowT(e)),.05];
 if(st==='cast'){const up=left>.12,s=e.wu.m?-1:1,P={g:[4,9.4,-9],l:up?[5,-7.4,17+b*.4]:[13,-5,3],tw:up?-.3:-.7,ln:up?-2.2:3,cr:up?.4:2.4,ft:[-5,5,0,0]};return['cast'+(up?1:0),s<0?P:swapped({...P,d:[1,0,0]}),up?.16:.07]}
 if(k==='conductor'){const tie=ties.some(q=>q.a===e);if((R.near||tie)&&!runs)return['conduct',{g:[-1,o.W+3.6,-11+b],l:lost(e,'L')?[2,-7,-12]:[12,dir===2?-3:-7,8+b*1.3],tw:.5,ln:-1,cr:1.8,ft:[-5,5,0,0]},.3];return null}
 const H=HEFT[o.wp];if(!H||lost(e,'R'))return null;
 if(R.near&&!runs){const N=H.near,q={...N,g:[N.g[0],N.g[1],N.g[2]+b]};if(N.hold&&lost(e,'L'))delete q.hold;if(!q.hold&&!q.l)q.l=[5,-8,-9];return['ready',q,.28]}
 const L=H.low[dir],S_=(sd,u)=>[(dir===2?sd*-4.8:.2)+u*1.7,sd*(dir===2?5.8:7),-14.6];return['low',{...L,g:[L.g[0]-fwd*(o.wp==='reaper'?1.2:1.8),L.g[1],L.g[2]],l:k==='shade'?[7+fwd,-6,-6]:S_(-1,fwd),...(k==='shade'?{ln:3.4,cr:3}:{})},.28]}
// The Headsman's cleaver: a block of a head and a broad blade bent towards its edge. q = how much of its flat side you see, and which way the edge looks
function cleaverArt(px,q,hot,B){const w=min(1,abs(q)*1.15),s=q<0?-1:1,bow=d=>s*w*((d-7)*(d-7)*.013-.8),half=d=>(d<12?2.4+(d-6)*.2:d<23?3.6+(d-12)*.05:max(.5,4.2-(d-23)*.55))*(.42+.58*w),st=RAMP.steel,dk_=RAMP.dark;
 for(let d=-8;d<5;d++)px(LINE,d,0,4);for(let n=-3.4;n<=3.4;n+=.8)for(const d of[3.5,5.5])px(LINE,d,n*(.5+.5*w),4);for(let d=6;d<30;d+=.7){const h=half(d)+1;for(let n=-h;n<=h;n+=.8)px(LINE,d,bow(d)+n,2)}
 for(let d=-7;d<4;d++)px(dk_[d&1],d,0,2);for(let n=-2.6;n<=2.6;n+=.7)for(const d of[3.6,5])px(n*s<0?st[2]:RUST[0],d,n*(.5+.5*w),2);
 for(let d=6.5;d<29.5;d+=.6){const h=half(d);for(let n=-h;n<=h;n+=.7){const u=n*s/h;px(hot?u>.2?'#fff':'#ffe9c4':u>.5?B[0]:u<-.55?B[2]:B[1],d,bow(d)+n,1)}}}
