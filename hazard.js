// ===== HAZARDS: the place itself can kill. A train that still runs, water that goes live, lava, belts, and tall things that come down =====
const TRAIN={every:[30,44],warn:3.4,v:520,you:.45,foe:.7,half:15},LAVA={you:.22,foe:.32},LIVE={t:6.5,you:.075,foe:.13,every:.45},BELTV=30,
 // h = how tall it stands, t = how long the fall takes, r = how wide the strip it crushes
 TALL={mast:{h:48,w:26,t:.7,r:8,you:.2,foe:.4},pylon:{h:108,w:44,t:1.05,r:13,you:.38,foe:.75}};
const onFloor=e=>!FOES[e.k].fly&&e.st!=='under'&&e.st!=='leap'&&e.st!=='pounce',tileOf=o=>floor(o.y/T)*W+floor(o.x/T);
function hazardStep(dt){const p=S.p;if(S.live&&(S.live.t-=dt)<=0)S.live=null;trainStep(dt);doorStep(dt);if(S.pit)pitEdge(S.p);if(answers.length)answerStep(dt);pressStep(dt);craneStep(dt);
 for(const e of S.E)if(!e.dead&&!FOES[e.k].giant&&!FOES[e.k].piece&&onFloor(e)&&hypot(e.x-p.x,e.y-p.y)<330)groundStep(e,dt,0);if(!p.over&&!(p.jump>0))groundStep(p,dt,1);
 if(S.falls?.length)S.falls=S.falls.filter(f=>fallStep(f,dt))}
// what the thing is standing on, and what that does to it
function groundStep(o,dt,me){const n=tileOf(o),f=S.fl[n],r=me?4.5:FOES[o.k].r;
 if(f>=FL.BELT&&f<FL.BELT+4){const[a,b]=[[1,0],[-1,0],[0,1],[0,-1]][f-FL.BELT];move(o,a*BELTV*dt,b*BELTV*dt,r)}
 else if(f===FL.LAVA){if(me&&o.dash>0)return;if(me){hurtHero(D.hp*LAVA.you*dt,o.x,o.y,1);o.vx-=o.ux*dt*24;o.vy-=o.uy*dt*24;say('lava')}else{hurtFoe(o,o.mx*LAVA.foe*dt,{quiet:1,steam:1,env:1});o.slw=max(o.slw||0,.2)}if(random()<dt*30){fx.smoke(o.x+rr(-7,7),o.y-2,0,-10);if(random()<.4)fx.sparks(o.x+rr(-5,5),o.y,-PI/2,1)}if(!o.over&&(o.sz_||0)<S.time){o.sz_=S.time+.3;snd('sizzle')}}
 else if(f===FL.WATER&&S.live&&(o.zap||0)<S.time&&S.live.n.includes(n)){o.zap=S.time+LIVE.every;for(let k=0;k<3;k++)fx.arc(o.x+rr(-9,9),o.y+rr(-3,4),o.x+rr(-6,6),o.y-rr(10,34),S.live.own);snd('buzz');
  if(me){hurtHero(D.hp*LIVE.you,o.x,o.y,1);if(!dbg.god)o.fx=max(o.fx||0,.16)}else hurtFoe(o,o.mx*LIVE.foe,{env:1,steam:1,quiet:1,stun:.6})}}
// Something live fell in the water: every tile joined to it carries the current
function electrify(x,y,t=LIVE.t,own=0){const on=new Set;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(flAt(x+i,y+j)===FL.WATER&&!solid(x+i,y+j))on.add((y+j)*W+x+i);if(!on.size)return false;const q=[...on];
 for(let a=0;a<q.length&&q.length<460;a++){const X=q[a]%W,Y=(q[a]-X)/W;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(Y+j)*W+X+i;if(!on.has(n)&&flAt(X+i,Y+j)===FL.WATER){on.add(n);q.push(n)}}}
 S.live={t,n:q,own};say('water');snd('buzz');return true}

// ---- the train ----
const CARS=['boxcar','tankcar','gondola','boxcar','boxcar'];
function trainStep(dt){const R=S.train,p=S.p;if(!R)return;const near=clamp(1.15-hypot(max(0,(R.a??0)*T-p.x,p.x-(R.b??60)*T),p.y-R.y)/420,.05,1);
 if(!R.on){if(S.boss===1&&R.t>TRAIN.warn)return;const t0=R.t;R.t-=dt;if(t0>TRAIN.warn&&R.t<=TRAIN.warn){R.d=random()<.5?1:-1;R.v=ri(0,2);snd('horn',near);say('train')}
  if(R.t<=0){R.on=1;R.L=trainPic(R.v).im.width;R.x=R.d>0?(R.a??0)*T:(R.b??60)*T;R.hum=0}return}
 const A0=(R.a??0)*T,B0=(R.b??60)*T,x0=clamp(R.x,A0,B0);R.x+=R.d*TRAIN.v*dt;const a=min(R.x,R.x-R.d*R.L),b=a+R.L,Y=R.y;if((R.hum-=dt)<0){R.hum=.17;snd('rails',near)}if(hypot(clamp(p.x,a,b)-p.x,Y-p.y)<230)fx.shake(1+2.4*near);
 for(let i=floor(min(x0,clamp(R.x,A0,B0))/T);i<=floor(max(x0,clamp(R.x,A0,B0))/T);i++)for(let j=-1;j<2;j++)if(i>=(R.a??0)&&i<(R.b??60)&&at(i,R.r+j)>0)hurtTile(i,R.r+j,99); // nothing on the rails stops it
 S.shots=S.shots.filter(s=>{if(s.x<max(a,A0)||s.x>min(b,B0)||abs(s.y-Y)>13)return true;fx.sparks(s.x,s.y-GUNZ,atan2(-s.vy,-s.vx),3);snd('clank');return false});
 for(const o of[p,...S.E]){const me=o===p;if(me?o.over:o.dead||!onFloor(o)||FOES[o.k].boss)continue;const r=me?4.5:FOES[o.k].r,s=o.y<Y?-1:1,gap=TRAIN.half+r-abs(o.y-Y);if(gap<=0||o.x<max(a,A0)-r||o.x>min(b,B0)+r)continue;
  if((o.tr||0)<S.time){o.tr=S.time+.9;const from={x:o.x-R.d*18,y:Y-s*4};if(me){o.gd=0;o.par=0;hurtHero(D.hp*TRAIN.you,from.x,from.y,0,0,1);o.vx+=R.d*230;o.vy+=s*260;fx.stop(.08);fx.punch(.05);snd('slam')}else{o.vx+=R.d*rr(200,330);o.vy+=s*rr(150,260);hurtFoe(o,o.mx*TRAIN.foe,{from,env:1,blast:1,heavy:1,tear:.9,stun:1.3});if(near>.4)snd('slam')}}
  move(o,R.d*90*dt,s*min(gap,7),r)}
 if(R.d>0?a>B0:b<A0){R.on=0;R.t=rr(...TRAIN.every)}}
// the whole train as one picture, with its bumps, nose to the right
const trains={};
function trainPic(v){if(trains[v])return trains[v];const K=['loco',...Array.from({length:4+v},(_,i)=>CARS[(i+v*2)%5])],w=K.reduce((a,k)=>a+BUILT[k].w*T+3,-3),im=mk(w,34),nm=mk(w,34),c=im.getContext('2d'),n=nm.getContext('2d');let x=w;K.forEach((k,i)=>{const A=artOf({k,v:v*3+i+(k==='tankcar'?1:0)}),W_=BUILT[k].w*T;x-=W_;c.drawImage(A.im,x,0);n.drawImage(A.nm,x,0);if(i<K.length-1){c.fillStyle=INK;c.fillRect(x-3,15,3,8);c.fillStyle='#5a5c54';c.fillRect(x-3,18,3,2);x-=3}});
 c.fillStyle='#fff6da';c.fillRect(w-4,8,3,4);c.fillRect(w-4,22,3,4);emboss(c,n,w,34);
 const m=mk(w,34),mn=mk(w,34),a=m.getContext('2d'),b=mn.getContext('2d');a.translate(w,0);a.scale(-1,1);a.drawImage(im,0,0);b.translate(w,0);b.scale(-1,1);b.drawImage(nm,0,0);b.setTransform(1,0,0,1,0,0);const I=pixels(mn),d=I.data;for(let i=0;i<d.length;i+=4)d[i]=255-d[i];b.putImageData(I,0,0);
 return trains[v]={im,nm,imL:m,nmL:mn}}
const trainAt=()=>{const R=S.train,P=trainPic(R.v||0);return[R.d>0?P.im:P.imL,R.d>0?P.nm:P.nmL,round(min(R.x,R.x-R.d*P.im.width)),R.y-19]};
// it comes out of one hole in the world and goes into another
function drawTrain(G,which,ox=0,oy=0){const R=S.train;if(!R?.on)return;const q=trainAt();G.save();G.beginPath();G.rect((R.a??0)*T-ox,-oy,((R.b??60)-(R.a??0))*T,H*T);G.clip();G.drawImage(q[which],q[2]-ox,q[3]-oy);G.restore()}

// ---- tall things ----
// k = what fell, a = which way. The strip on the floor shows where it will land
function bringDown(s,x,y){const b=BUILT[s.k],cx=(s.x+b.w/2)*T,cy=(s.y+b.h)*T-5;s.gone=1;(S.falls=S.falls||[]).push({k:s.k,x:cx,y:cy,a:atan2(cy-y,cx-x),t:0});snd('creak');for(let j=0;j<b.h;j++)for(let i=0;i<b.w;i++)if(at(s.x+i,s.y+j)>0)hurtTile(s.x+i,s.y+j,99)}
function fallStep(f,dt){const K=TALL[f.k],p=S.p;if((f.t+=dt)<K.t)return true;const c=cos(f.a),s=sin(f.a),hit=(o,r)=>{const u=clamp((o.x-f.x)*c+(o.y-f.y)*s,0,K.h);return hypot(o.x-f.x-c*u,o.y-f.y-s*u)<K.r+r};
 for(const e of S.E)if(!e.dead&&!FOES[e.k].fly&&!FOES[e.k].giant&&!FOES[e.k].piece&&e.st!=='under'&&hit(e,FOES[e.k].r))hurtFoe(e,FOES[e.k].boss?e.mx*.05:e.mx*K.foe,{from:{x:f.x,y:f.y},env:1,heavy:1,stun:1.4,tear:.75});
 if(!p.over&&hit(p,3))hurtHero(D.hp*K.you,f.x,f.y,0,0,1);for(let d=14;d<K.h;d+=10){circleTiles(f.x+c*d,f.y+s*d,K.r-3,2.5,1);fx.dust(f.x+c*d,f.y+s*d,3)}
 fx.shake(f.k==='pylon'?8:4);snd('boom');snd('crash');shatter(f);fx.sparks(f.x+c*K.h,f.y+s*K.h,f.a,12);
 if(f.k==='pylon'){S.jets.push({x:f.x+c*K.h*.85,y:f.y+s*K.h*.85,t:7});electrify(floor((f.x+c*K.h*.85)/T),floor((f.y+s*K.h*.85)/T))}return false}
const tallC={};
function tallPic(k,on){const id=k+(on?1:0);if(tallC[id])return tallC[id];const K=TALL[k],c=K.w/2;
 const im=mk(K.w,K.h),q=im.getContext('2d'),b=(col,x,y,w,h)=>{q.fillStyle=col;q.fillRect(x,y,w,h)};if(K.d){K.d(b);return tallC[id]=im}
 const S_=CK.steel,I_=CK.iron,line=(x0,y0,x1,y1,w,col)=>{const n=ceil(max(abs(x1-x0),abs(y1-y0)));for(let i=0;i<=n;i++)b(col,round(x0+(x1-x0)*i/n),round(y0+(y1-y0)*i/n),w,1)};
 if(k==='mast'){b(INK,c-2,8,5,40);b(S_[0],c-1,8,3,39);b(S_[1],c-1,8,1,39);b(S_[3],c+1,20,1,27);for(let y=14;y<46;y+=6)b(I_[2],c-1,y,3,1);b('#8c4a2b',c,30,1,9);b(INK,1,4,24,6);b(I_[0],2,5,22,3);b(I_[1],2,5,22,1);for(const x of[2,16]){b(INK,x-1,7,10,9);b(I_[2],x,8,8,6);b(I_[1],x,8,8,1);b(on?'#fbf3df':'#5b564a',x+1,11,6,3);b(on?'#fff8e6':'#48453c',x+1,14,6,1)}b(INK,c-3,1,7,4);b(S_[1],c-2,2,5,1);b(S_[2],c-2,3,5,2)}
 else{const y1=K.h-1,leg=(a,w,col)=>{for(const s of[-1,1])line(c+s*4-(w>1),14,c+s*a-(w>1),y1,w,col)};leg(18,4,INK);for(let i=0;i<7;i++){const y=22+i*12,A=4+(y-14)/(y1-14)*14,B=4+(y+12-14)/(y1-14)*14;line(c-A,y,c+B,min(y+12,y1-2),2,INK);line(c+A,y,c-B,min(y+12,y1-2),2,INK);b(INK,c-A,y-1,A*2,3)}
  for(let i=0;i<7;i++){const y=22+i*12,A=4+(y-14)/(y1-14)*14,B=4+(y+12-14)/(y1-14)*14;line(c-A,y,c+B,min(y+12,y1-2),1,I_[1]);line(c+A,y,c-B,min(y+12,y1-2),1,I_[0]);b(S_[0],c-A,y,A*2,1)}
  for(const s of[-1,1]){line(c+s*4,14,c+s*18,y1,2,s<0?S_[1]:S_[2]);line(c+s*4+1,14,c+s*18+1,y1,1,s<0?S_[0]:S_[3])}b(INK,c-5,2,10,14);b(S_[0],c-4,3,8,12);b(S_[1],c-4,3,2,12);b(I_[2],c-1,5,3,8);
  for(const[y,w]of[[12,21],[26,17]]){b(INK,c-w,y-1,w*2,5);b(S_[0],c-w+1,y,w*2-2,2);b(S_[1],c-w+1,y,w*2-2,1);b(S_[3],c-w+1,y+2,w*2-2,1);for(const x of[c-w+1,c+w-5]){b(INK,x-1,y+3,6,8);for(let r=0;r<3;r++)b(r%2?CK.clay[1]:CK.clay[0],x,y+4+r*2,4,1)}}b('#8c4a2b',c-3,40,2,9);b('#8c4a2b',c+9,70,1,12)}
 return tallC[id]=im}
const standing=s=>{if(s.gone||!TALL[s.k])return false;const b=BUILT[s.k];let n=0;for(let j=0;j<b.h;j++)for(let i=0;i<b.w;i++)n+=solid(s.x+i,s.y+j)?1:0;return n>=b.w*b.h*.7};
function drawTall(s){const b=BUILT[s.k],K=TALL[s.k],x=(s.x+b.w/2)*T,y=(s.y+b.h)*T-5,p=S.p,l=s.k==='mast'&&lamps.find(l=>l.k==='mast'&&l.wx===s.x&&l.wy===s.y),on=!!l&&lampLight(l)>.5,im=tallPic(s.k,on),veil=p.y<y+2&&p.y>y-K.h-6&&abs(p.x-x)<K.w/2+9;
 if(veil)g.globalAlpha=.42;lit(x,y,()=>g.drawImage(im,x-K.w/2,y-K.h),0,ceil(K.w/2)+1,K.h+2,null,2);if(s.k==='rack_'&&!veil)reflect(x-K.w/2+10,y);g.globalAlpha=1;
 if(on&&!still){g.globalAlpha=.05;for(let r=0;r<3;r++)disk(x,y-K.h+13,9+r*5,`rgb(${lampC(l)})`);g.globalAlpha=1}}
function drawFall(f){const K=TALL[f.k],u=min(1,f.t/K.t),h=u*u*PI/2,r=K.h*sin(h),z=K.h*cos(h),X=cos(f.a)*r,Y=sin(f.a)*r-z,L=hypot(X,Y);g.save();g.imageSmoothingEnabled=false;g.translate(round(f.x),round(f.y));g.rotate(atan2(Y,X)+PI/2);g.scale(1,max(.12,L/K.h));g.drawImage(tallPic(f.k,0),-K.w/2,-K.h);g.restore()}
// cables slung from tower to tower
function drawWires(vis){const P=(S.st||[]).filter(s=>s.k==='pylon');for(let i=0;i+1<P.length;i++){const a=P[i],b=P[i+1];if(!standing(a)||!standing(b))continue;const x0=(a.x+1)*T,y0=(a.y+2)*T-5-TALL.pylon.h,x1=(b.x+1)*T,y1=(b.y+2)*T-5-TALL.pylon.h;if(max(x0,x1)<S.p.x-VW||min(x0,x1)>S.p.x+VW)continue;g.globalAlpha=.5;g.fillStyle=INK;for(const[o,q]of[[-20,20],[20,20]])for(let k=0,n=ceil(abs(x1-x0));k<=n;k++){const u=k/n,x=x0+(x1-x0)*u+o,y=y0+(y1-y0)*u+q+sin(u*PI)*16;if(vis(x,y,4))g.fillRect(round(x),round(y),1,1)}g.globalAlpha=1}}

// ---- things that move on the floor: glints on water, slats on the belts, the crust of the lava, the warning on the rails ----
function drawGround(ox,oy){const x0=max(0,floor(ox/T)),x1=min(W-1,floor((ox+VW)/T)),y0=max(0,floor(oy/T)),y1=min(H-1,floor((oy+VH)/T)),c=still?0:clock,on=S.live&&new Set(S.live.n);
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const n=y*W+x,f=S.fl[n];if(S.t[n]||f<FL.WATER||f===FL.GRID||f===FL.CAVE)continue;const X=x*T,Y=y*T;
  if(f===FL.WATER){const k=floor(c*1.4+rnd(x,y,3)*9),a=rnd(x,y,k),b=rnd(y,x,k);if(a<.4)box(a<.12?'#7d9696':'#48605f',X+1+b*10,Y+4+a*26,3+b*3,1);if(on?.has(n)){const j=floor(c*22+x*3+y*7);if(rnd(x,y,j)<.3)box(S.live?.own?rnd(y,x,j)<.4?volt().core:volt().mid:rnd(y,x,j)<.4?'#f2fbff':'#8fd0ec',X+rnd(x,j,y)*13,Y+rnd(j,y,x)*14,2+rnd(x,y,j+1)*4,1);if(random()<.012&&!still)fx.arc(X+8,Y+8,X+8+rr(-26,26),Y+8+rr(-20,20),S.live?.own)}}
  else if(f===FL.LAVA){const k=floor(c*.9+rnd(x,y,3)*9),a=rnd(x,y,k),u=sin((c*.9+rnd(x,y,3)*9-k)*PI);if(a<.34){g.globalAlpha=u;box('#ffcf7a',X+3+rnd(y,x,k)*9,Y+4+a*24,2,1);box('#f08a34',X+2+rnd(y,x,k)*9,Y+5+a*24,4,1);g.globalAlpha=1}if(random()<.0025&&!still)fx.sparks(X+8,Y+6,-PI/2,1)}
  else if(f>=FL.BELT&&f<FL.BELT+4){const d=f-FL.BELT,s=d%2?-1:1,o=((c*BELTV*s)%8+8)%8,v=d>1,e=(i,j)=>{const g_=flAt(x+i,y+j);return g_!==f};for(let k=0;k<2;k++){const q=(o+k*8)%16;if(!v){const t=e(0,-1)?4:0,b=e(0,1)?4:0;box('#3b3b35',X+q,Y+t,1,16-t-b);box('#141410',X+(q+1)%16,Y+t,1,16-t-b)}else{const l=e(-1,0)?3:0,r=e(1,0)?3:0;box('#3b3b35',X+l,Y+q,16-l-r,1);box('#141410',X+l,Y+(q+1)%16,16-l-r,1)}}if(!e(v?1:0,v?0:1)){const G=v?Y:X,q=round(((c*BELTV*s-G)%48+48)%48);for(let k=0;k<4;k++){const u=(q+k*s+48)%48;if(u>15)continue;const n_=min(2,16-u);for(const w_ of[12+k,19-k])v?box('#a08a4c',X+w_,Y+u,1,n_):box('#a08a4c',X+u,Y+w_,n_,1)}}}}
 const R=S.train;if(R&&(R.on||R.t<TRAIN.warn)){const u=R.on?1:1-R.t/TRAIN.warn;g.globalAlpha=(.1+.16*u)*(still?1:.62+.38*sin(c*(9+u*9)));g.fillStyle='#d8442a';{const l=max((R.a??0)*T,ox),r=min((R.b??60)*T,ox+VW);if(r>l)g.fillRect(l,R.y-24,r-l,48)}g.globalAlpha=1;if(!R.on)for(let x=ceil(max((R.a??0)*T,ox)/48);x<=(min((R.b??60)*T-60,ox+VW))/48;x++){const q=((x*48+c*170*R.d)%(48)+48)%48;for(let k=0;k<6;k++)for(const s of[-1,1])box('#f0b23c',x*48+q-k*R.d,R.y+s*k,3,1)}}
 drawHammers();drawCraneFloor();for(const f of S.falls||[]){const K=TALL[f.k],u=min(1,f.t/K.t);g.save();g.translate(f.x,f.y);g.rotate(f.a);g.globalAlpha=.2+.2*u;g.fillStyle='#a83c25';g.fillRect(0,-K.r,K.h*(.3+.7*u),K.r*2);g.globalAlpha=.8;g.strokeStyle='#e0602f';g.lineWidth=1;g.strokeRect(0,-K.r,K.h,K.r*2);g.restore()}
 g.globalAlpha=1}
