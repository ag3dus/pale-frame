// ===== CRANE: the loading crane in the Stacks. It runs on two walls, and it hangs whatever it carries over your head =====
// It follows you, stops, its lamps start to blink, and the load comes down. The shadow on the floor is where it lands.
// Two ways to be rid of it: break what it carries while that stands on the floor, or knock the wall out from under one of its legs
// beam = how high the bridge is, up = how high the load hangs, vx and vy = how fast it goes along the bridge and along the walls, you and foe = share of the hull under the load
const CRANE={beam:74,up:36,vx:58,vy:46,pull:150,warn:.85,drop:.2,stay:1.8,lift:1.5,rest:.9,near:26,you:.3,foe:.6,elite:.35,big:.12};
// r = the ground between its walls, in tiles. x, y = the spot on the floor right under the hook
const craneNew=r=>({r:{x:r.x,y:r.y,w:r.w,h:r.h},x:(r.x+r.w/2)*T,y:(r.y+4)*T,vx:0,vy:0,st:'seek',t:1.5,v:ri(0,4),hp:null});
const craneOn=()=>{const C=S.crane;return C&&!C.gone&&S.zone!==TOWN?C:null};
// both walls have to carry it, all along its wheels
const craneFoot=(C,y)=>[y-11,y,y+11].every(v=>{const j=clamp(floor(v/T),C.r.y,C.r.y+C.r.h-1);return solid(C.r.x,j)&&solid(C.r.x+C.r.w-1,j)});
const craneTiles=C=>[0,1,2,3,4,5].map(k=>[C.tx+k%3,C.ty+(k/3|0)]);
// how high the load hangs right now
function craneUp(C){const h=CRANE.up;if(C.st==='down')return 0;if(C.st==='warn')return h+4*min(1,(CRANE.warn-C.t)/.25);if(C.st==='drop'){const u=1-max(0,C.t)/CRANE.drop;return(h+4)*(1-u*u)}if(C.st==='lift'){const u=1-max(0,C.t)/CRANE.lift;return h*u*u*(3-2*u)}return h}
// six free tiles, as close to this spot as there are
function craneSpot(C,x,y){const r=C.r;let best=CRANE.near,A=null;const a=round(x/T-1.5),b=round(y/T-1);for(let j=-2;j<3;j++)for(let i=-2;i<3;i++){const X=a+i,Y=b+j,d=hypot((X+1.5)*T-x,(Y+1)*T-y);if(d>=best||X<=r.x||X+3>=r.x+r.w||Y<r.y||Y+2>r.y+r.h)continue;
  let ok=1;for(let k=0;k<6&&ok;k++)if(at(X+k%3,Y+(k/3|0))!==0)ok=0;if(ok&&S.props.some(o=>!o.done&&abs(o.x-(X+1.5)*T)<34&&abs(o.y-(Y+1)*T)<26))ok=0;if(ok){best=d;A=[X,Y]}}return A}
function craneStep(dt){const C=craneOn(),p=S.p;if(!C)return;const r=C.r;if(!craneFoot(C,C.y)){craneFalls(C);return}if(C.st==='dead')return;
 const here=!p.over&&S.boss!==1&&inRoom(r,p.x/T,p.y/T);C.t-=dt;
 if(C.st==='seek'){
  const X=clamp(p.x+(p.ux||0)*.3,(r.x+1)*T+24,(r.x+r.w-1)*T-24),Y=clamp(p.y+(p.uy||0)*.3,r.y*T+16,(r.y+r.h)*T-16),dx=here?X-C.x:0,dy=here?Y-C.y:0,go=(v,d,top)=>{const w=clamp(d*3,-top,top),q=CRANE.pull*dt;return v+clamp(w-v,-q,q)};
  C.vx=go(C.vx,dx,CRANE.vx);C.vy=go(C.vy,dy,CRANE.vy);C.x+=C.vx*dt;const y=clamp(C.y+C.vy*dt,r.y*T+16,(r.y+r.h)*T-16);if(craneFoot(C,y))C.y=y;else C.vy=0; // a hole in the wall: this far and no further
  if(here&&C.t<=0&&hypot(p.x-C.x,p.y-C.y)<CRANE.near){const A=craneSpot(C,p.x,p.y);if(A&&craneFoot(C,(A[1]+1)*T)){[C.tx,C.ty]=A;C.fx=C.x;C.fy=C.y;C.st='warn';C.t=CRANE.warn;C.vx=C.vy=0;snd('cue');snd('creak');say('crane')}}return}
 if(C.st==='warn'){const u=min(1,(CRANE.warn-C.t)/.32),k=u*u*(3-2*u);C.x=mix(C.fx,(C.tx+1.5)*T,k);C.y=mix(C.fy,(C.ty+1)*T,k);if(C.t<=0){C.st='drop';C.t=CRANE.drop}return}
 if(C.st==='drop'){if(C.t<=0)craneLands(C);return}
 if(C.st==='down'){if(craneTiles(C).some(([x,y])=>!solid(x,y))){loadBursts(C);return}if(C.t<=0){const q=craneTiles(C);C.hp=q.map(([x,y])=>S.hp[y*W+x]);craneBlock(C,0);C.st='lift';C.t=CRANE.lift;snd('unbolt')}return}
 if(C.t<=0){C.st='seek';C.t=CRANE.rest}}
// the load is a real container while it stands: it stops rounds and machines, and it can be broken
function craneBlock(C,on){S.st=S.st.filter(s=>!s.cr);if(on)S.st.push({k:'crateL',x:C.tx,y:C.ty,v:C.v,cr:1});craneTiles(C).forEach(([x,y],k)=>{const n=y*W+x;S.t[n]=on?STEEL:0;S.hp[n]=on?C.hp?.[k]??MAT[STEEL].hp:0;redraw(x,y);lightMoved(x,y)});mapBuilt();pathOld=true}
function craneLands(C){const p=S.p,X=C.x,Y=C.y,hit=[];for(const o of[p,...S.E]){const me=o===p;if(me?p.over:o.dead||!onFloor(o)||FOES[o.k].giant||FOES[o.k].piece)continue;const q=me?4.5:FOES[o.k].r;if(abs(o.x-X)<24+q*.7&&abs(o.y-Y)<16+q*.7)hit.push([o,q,me])}
 if(craneTiles(C).some(([x,y])=>solid(x,y))){C.st='lift';C.t=CRANE.lift;return}
 craneBlock(C,1);C.st='down';C.t=CRANE.stay;fx.shake(hypot(X-p.x,Y-p.y)<110?5:2);snd('slam');for(const[x,y]of[[-24,14],[24,14],[-24,-12],[24,-12],[0,18]])fx.dust(X+x,Y+y,4);fx.sparks(X-22,Y+15,PI,4);fx.sparks(X+22,Y+15,0,4);
 for(const[o,q,me]of hit){if(me){if(!(p.dash>0)){hurtHero(D.hp*CRANE.you,X,Y,0,0,1);fx.kick(PI/2,4)}}else hurtFoe(o,o.mx*(o.mini?CRANE.big:o.el?CRANE.elite:CRANE.foe),{env:1,blast:1,heavy:1,tear:.8,stun:1,from:{x:X,y:Y}});
  // nobody stays inside it: out on the side that is closest
  const W_=24+q+1.5,H_=16+q+1.5,S_=[[X-W_,o.y],[X+W_,o.y],[o.x,Y-H_],[o.x,Y+H_]].filter(([x,y])=>!blocked(x,y,q)).sort((a,b)=>hypot(a[0]-o.x,a[1]-o.y)-hypot(b[0]-o.x,b[1]-o.y))[0]||nearTo(o.x,o.y,q);if(S_){const a=atan2(S_[1]-o.y,S_[0]-o.x);o.x=S_[0];o.y=S_[1];o.vx=(o.vx||0)+cos(a)*70;o.vy=(o.vy||0)+sin(a)*70}}}
// its load is broken: what was in it is yours, and the crane has nothing left to throw
function loadBursts(C){const X=C.x,Y=C.y,l=S.p.lvl;crumble(artOf({k:'crateL',v:C.v}).im,X,Y+16,0);for(const[x,y]of craneTiles(C))if(solid(x,y))hurtTile(x,y,99);S.st=S.st.filter(s=>!s.cr);mapBuilt();C.st='dead';C.hp=null;fx.dust(X,Y,14);fx.shake(5);snd('crash');craneLoot(X,Y,l,.4);toast('The crane has nothing left to drop','boss')}
function craneLoot(x,y,l,luck){dropItem(mkItem(l+1,luck),x,y);scrap(x,y,16+l*4);S.items.push({k:'heal',x:x+7,y:y+4})}
// a leg has lost its wall: all of it comes down
function craneFalls(C){const r=C.r,Y=C.y,held=C.st!=='dead'&&C.st!=='down',a=(r.x+.5)*T,b=(r.x+r.w-.5)*T;C.gone=1;for(const x of[a,b])crumble(cranePic('leg'),x,Y+14,0);crumble(cranePic('bridge'),(a+b)/2,Y+8,CRANE.beam-8);
 if(held)crumble(artOf({k:'crateL',v:C.v}).im,C.x,Y+16,craneUp(C));for(let x=a+8;x<b;x+=22){fx.dust(x,Y+4,4);circleTiles(x,Y,7,1.5,1)}for(const o of S.E)if(!o.dead&&onFloor(o)&&!FOES[o.k].giant&&!FOES[o.k].piece&&o.x>a&&o.x<b&&abs(o.y-Y)<20)hurtFoe(o,o.mx*(o.mini?CRANE.big:o.el?CRANE.elite:CRANE.foe),{env:1,blast:1,heavy:1,tear:.8,stun:1.2,from:{x:o.x,y:Y-10}});
 fx.shake(9);snd('creak');snd('boom');snd('crash');const q=nearTo(clamp(S.p.x,a+20,b-20),Y,6)||[S.p.x,S.p.y];craneLoot(q[0],q[1],S.p.lvl,held?.55:.2);toast('The crane comes down','boss')}
// a picture falls apart into the pixels it was made of. (x, y) = the middle of its bottom edge on the floor, up = how high it was
function crumble(im,x,y,up){const d=pixels(im).data,w=im.width,h=im.height,s=w*h>5000?4:3;for(let j=0;j<h;j+=s)for(let i=0;i<w;i+=s){const o=(j*w+i)*4;if(d[o+3]<200)continue;crumb(x-w/2+i,y-up-h+j,y-rr(0,18),rr(-70,70),rr(-45,45),rr(10,130),pale(d[o],d[o+1],d[o+2]),s)}}

// ---- how it looks. In all of these the middle of the bottom edge is the spot they stand on, or hang over ----
const craneP={};
function cranePic(k){if(craneP[k])return craneP[k];const Q=CK.mustard,Z=CK.steel,I=CK.iron,[w,h]={leg:[18,102],bridge:[312,36],cart:[40,34],hook:[50,9]}[k],im=mk(w,h),q=im.getContext('2d'),b=(c,x,y,w,h)=>{q.fillStyle=c;q.fillRect(x,y,w,h)},haz=(x,y,w,h)=>{for(let i=0;i<w;i++)for(let j=0;j<h;j++)b((i+j)%8<4?'#b08c3c':'#1c1b16',x+i,y+j,1,1)};
 // a leg, seen along the wall: one post right behind the other, rungs up the side, and the two sets of wheels it runs on
 if(k==='leg'){b(INK,2,0,14,96);b(Q[0],3,0,12,95);b(Q[1],3,0,3,95);b(Q[2],12,0,3,95);b(INK,8,0,1,95);for(let y=4;y<78;y+=5){b(Q[2],6,y,5,1);b(Q[1],6,y+1,5,1)}for(const y of[22,50]){b(INK,2,y,14,4);b(Q[1],3,y+1,12,1);b(Q[3],3,y+2,12,1)}haz(3,80,12,7);for(const y of[72,92]){b(INK,0,y,18,10);b(I[1],1,y+1,16,2);b(I[0],1,y+3,16,6);for(const x of[3,11]){b(INK,x-1,y+4,6,5);b(Z[0],x,y+5,4,3);b(Z[1],x,y+5,4,1)}}b('#6e4527',4,30,1,12);b('#6e4527',11,58,1,9)}
 // the bridge: two girders side by side with ties between them. You can see the ground through the middle
 else if(k==='bridge'){const beam=(y,f,K_)=>{b(INK,0,y,w,f+5);b(K_[1],1,y+1,w-2,1);b(K_[0],1,y+2,w-2,2);b(K_[2],1,y+4,w-2,1);b(K_[0],1,y+5,w-2,f-2);b(K_[3],1,y+3+f,w-2,1);for(let x=8;x<w-8;x+=12){b(K_[2],x,y+5,1,f-2);b(K_[1],x+1,y+5,1,f-2)}};beam(0,5,[Q[3],Q[0],Q[2],Q[2]]);for(let x=14;x<w-8;x+=24){b(INK,x,10,5,9);b(I[1],x+1,10,1,9);b(I[0],x+2,10,2,9)}beam(18,12,Q);
  for(const x of[1,w-25])haz(x,24,24,8);for(const x of[60,148,238]){b('#6e4527',x,23,1,9);b('#6e4527',x+1,23,1,4)}[...'02'].forEach((c,i)=>SLIM[c].forEach((r,j)=>{for(let u=0;u<5;u++)if(r>>(4-u)&1)b('#d8cfae',w/2-7+i*7+u,24+j,1,1)}))}
 // the cart on top of it: the drum with the cable, and a small cabin
 else if(k==='cart'){b(INK,0,6,40,28);b(I[1],1,7,38,1);b(I[0],1,8,38,14);b(INK,1,22,38,1);b(I[3],1,23,38,10);b(INK,5,0,22,16);for(let y=1;y<15;y++)b(y<4?Z[1]:y<9?Z[0]:y<12?Z[3]:Z[2],6,y,20,1);for(let x=8;x<25;x+=2)b(Z[2],x,2,1,12);b(INK,28,2,12,22);b(Q[1],29,3,10,1);b(Q[0],29,4,10,19);b(INK,30,8,8,7);b('#cdbb86',31,9,6,5);b('#efe2b4',31,9,6,1);b('#8a7c55',33,9,1,5);b(Q[3],29,19,10,4);for(const x of[2,20])b(INK,x,30,6,4),b(Z[0],x+1,30,4,2)}
 // the frame that holds the load by its corners
 else{b(INK,0,0,50,8);b(Q[1],1,1,48,1);b(Q[0],1,2,48,3);b(Q[2],1,5,48,2);for(const x of[0,44]){b(INK,x,0,6,9);b(Z[1],x+1,1,4,2);b(Z[0],x+1,3,4,5)}for(let x=10;x<40;x+=6)b(INK,x,3,3,2);b(INK,19,0,12,5);b(Z[0],20,0,10,4);b(Z[1],20,0,10,1)}
 return craneP[k]=im}
const craneHang=(k,sx,w,x,y,fx_,fy,R)=>{const im=cranePic(k),h=im.height;lit(fx_,fy,()=>g.drawImage(im,sx,0,w,h,x,y,w,h),0,R,124,null,0)};
// it stands high above the rows: once you have seen any of the yard, you see the whole crane
const craneSeen=C=>{const r=C.r;for(let j=0;j<r.h;j++)for(let i=1;i<r.w-1;i++)if(S.seen[(r.y+j)*W+r.x+i])return true;return false};
// on the floor: the shadow of the bridge, and the one of the load, smaller and darker the lower it hangs. The rails lie on the walls
function drawCraneFloor(){const C=craneOn();if(!C)return;const r=C.r;for(const x of[r.x,r.x+r.w-1])for(let j=0;j<r.h;j++){const X=x*T,Y=(r.y+j)*T;if(!nearView(X,Y)||!solid(x,r.y+j))continue;box(INK,X+5,Y,6,16);box(CK.steel[1],X+6,Y,2,16);box(CK.steel[0],X+8,Y,2,16);if(j%2)box(INK,X+4,Y+6,8,2)}
 if(!nearView(clamp(cam.x+VW/2,r.x*T,(r.x+r.w)*T),C.y))return;g.globalAlpha=.16;for(const y of[-9,5])box('#08080a',(r.x+1)*T,C.y+y,(r.w-2)*T,y<0?5:7);if(C.st==='dead'||C.st==='down'){g.globalAlpha=1;return}
 const u=1-min(1,craneUp(C)/CRANE.up),e=round(4*(1-u)),X=round(C.x),Y=round(C.y);g.globalAlpha=(C.st==='warn'?.5:.3)+.32*u;box('#08080a',X-24-e,Y-16-e*.6,48+e*2,32+e*1.2);g.globalAlpha=.24+.3*u;box('#08080a',X-20,Y-13,40,26);g.globalAlpha=1}
// legs, load and bridge, each in its place among the things that stand there. All of it is see-through where it hangs in front of you
function craneLayer(L){const C=craneOn();if(!C)return;const p=S.p,r=C.r,X=round(C.x),Y=round(C.y),a=(r.x+.5)*T,b=(r.x+r.w-.5)*T;if(Y<cam.y-50||Y>cam.y+VH+130||b<cam.x-20||a>cam.x+VW+20||!craneSeen(C))return;const h=craneUp(C),bar=C.st==='warn'&&!still?round(sin(clock*60)*.6):0,over=(x0,x1,y0,y1)=>p.x+9>x0&&p.x-9<x1&&p.y>y0&&p.y-34<y1;
 for(const x of[a,b])if(nearView(x,Y-40))L.push([Y+13,()=>{g.globalAlpha=1;craneHang('leg',0,18,x-9,Y+14-102,x,Y+13,10)}]);
 const load=C.st!=='dead',low=C.st==='down',top=Y+16-h-32;
 // the cable goes from the drum to the frame, the frame sits on the load
 const y1=load?top+3:Y-CRANE.beam+16,veil=C.st!=='drop'&&over(X-26,X+26,top-4,Y+16-h)?.55:1;
 L.push([low?Y+17:1e5,()=>{g.globalAlpha=veil;lit(X,Y+16,()=>{for(const s of[-1,1]){const n=max(2,y1-(Y-CRANE.beam));for(let k=0;k<n;k++){const x=X+s*(9+(load?11:0)*k/n)+bar;box(INK,x-1,Y-CRANE.beam+k,3,1);box(CK.steel[1],x,Y-CRANE.beam+k,1,1)}}if(load&&!low)g.drawImage(artOf({k:'crateL',v:C.v}).im,X-24+bar,top);g.drawImage(cranePic('hook'),X-25+bar,y1-3)},0,30,130,null,6);g.globalAlpha=1}]);
 L.push([1e5+1,()=>{const x0=(a+b)/2-156,yb=Y+8-CRANE.beam;for(let s=0;s<312;s+=52){const x=round(x0+s+26);if(x<cam.x-30||x>cam.x+VW+30)continue;g.globalAlpha=over(x-30,x+30,yb-36,yb)?.4:1;craneHang('bridge',s,52,x-26,round(yb)-36,x,Y,27)}
  g.globalAlpha=over(X-20,X+20,yb-44,yb)?.4:1;craneHang('cart',0,40,X-20,round(yb)-40,X,Y,22);g.globalAlpha=1}])}
// its lamps shine through the dark: steady while it looks for you, faster and faster once it has you
function craneLamps(){const C=craneOn();if(!C||C.st==='dead'||!nearView(C.x,C.y-40)||!craneSeen(C))return;const w=C.st==='warn',hot=w||C.st==='drop',on=hot?still||C.st==='drop'||sin((CRANE.warn-C.t)**1.6*46)>-.1:1;if(!on)return;const y=round(C.y+16-craneUp(C)-33),c=hot?'#ff5a34':'#e0a24a';for(const s of[-1,1]){const x=round(C.x)+s*22;box(c,x-2,y,4,4);box('#ffe7bd',x-1,y+1,2,2);g.globalAlpha=hot?.14:.07;disk(x,y+2,7,c);if(hot)disk(x,y+2,12,c);g.globalAlpha=1}}
