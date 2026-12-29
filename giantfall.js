// ===== THE FALL: a giant built on kit.js comes apart when it dies, instead of just going. Its body is kept as one picture the moment it dies,
// held where it stood while blasts climb it, then it drops in pieces that tumble outward, land and stay on the floor. Loaded last =====
const FALL={hold:.7,climb:.5,tile:[16,14],fill:.14,max:170};
let fallFx=[];
// the giant as it stands, lit, on a desk the size of the biggest of them. Its feet sit 40 pixels up from the bottom edge
function snapGiant(G){const W_=380,H_=420,c=desk(W_,H_),x=c.getContext(),G0=g,ox=round(G.x-W_/2),oy=round(G.y+40-H_);g=x;g.setTransform(1,0,0,1,-ox,-oy);try{inkGiant(G)}catch(e){}finally{g=G0}return{c,ox,oy}}
function fallApart(G){const{c,ox,oy}=snapGiant(G),[tw,th]=FALL.tile,px=c.px,W_=c.w,H_=c.h,base=round(G.y+4),L=[],J={dx:0};
 for(let j=0;j*th<H_;j++)for(let i=0;i*tw<W_;i++){let n=0;for(let y=j*th;y<min(H_,j*th+th);y++)for(let x=i*tw;x<min(W_,i*tw+tw);x++)if(px[y*W_+x]>>>24>128)n++;if(n<tw*th*FALL.fill)continue;
  const im=mk(tw,th),q=im.px;for(let y=0;y<th;y++)for(let x=0;x<tw;x++){const sy=j*th+y,sx=i*tw+x;if(sy<H_&&sx<W_)q[y*tw+x]=px[sy*W_+sx]}im.mark(0,0,tw,th);L.push({i,j,n,im})}
 L.sort((a,b)=>b.n-a.n);L.length=min(L.length,FALL.max);
 let top=H_;for(const q of L)top=min(top,q.j*th);const tall=max(1,base-(oy+top));
 for(const{i,j,im}of L){const wx=ox+i*tw+tw/2,wy=oy+j*th+th/2,z=base-wy,u=clamp(z/tall,0,1),a=atan2(rr(-.4,.4),wx-G.x||rr(-1,1)),out=rr(30,90)*(.5+u);
  // the lower pieces go first and fall straight; the high ones hang on a little longer, then come down further out
  const q={x:wx,x0:wx,J,y:base,z,im,hold:FALL.hold+u*FALL.climb+rr(0,.18),vx:cos(a)*out,vy:rr(-14,30),vz:rr(10,70)*u,r:0,vr:rr(-5,5)*(.3+u),bit:1,big:1,dry:1};
  const D=DEATHS[G.k];if(D)D.piece(q,{G,wx,wy,u,tall,base});gibs.push(q)}
 if(DEATHS[G.k]){DEATHS[G.k].fx(G,{tall,base});return}
 // blasts walk up the body while it holds, then one last one as it drops
 for(let k=0;k<6;k++){const t=k/5*FALL.hold,y=base-tall*(.15+.8*k/5);fallFx.push({t,f:()=>{fx.blast(G.x+rr(-tall*.18,tall*.18),y,rr(12,22));snd('boom');fx.shake(5)}})}
 fallFx.push({t:FALL.hold,f:()=>{fx.shake(12);snd('smash');snd('slam');fx.dust(G.x,base,30)}},{t:FALL.hold+FALL.climb+.4,f:()=>{fx.dust(G.x,base,40);fx.shake(8);snd('boom')}});
}
// ===== EACH GIANT FALLS ITS OWN WAY: piece(q, o) shapes how each piece of its picture leaves, fx(G, o) what goes with it. o: the piece's place (wx, wy), its height up the body u 0..1, the body's height (tall) and the floor (base) =====
const gfAt=(t,f)=>fallFx.push({t,f});
const DEATHS={
 // the Tern capsizes: it rolls over to the side away from you and slides down that way, the near side last
 tern:{piece(q,{G,wx,u}){const s=G.x<S.p.x?-1:1,k=(s*(wx-G.x)+120)/240;q.hold=.5+clamp(1-k,0,1)*.9+u*.2;q.vx=s*rr(60,140)*(.4+u);q.vy=rr(-10,20);q.vz=rr(0,30);q.vr=s*rr(2,6)},
  fx(G,{tall,base}){const s=G.x<S.p.x?-1:1;for(let k=0;k<5;k++)gfAt(.25+k*.22,()=>{fx.dust(G.x+s*k*18,base,18);fx.shake(6);snd('creak')});gfAt(1.4,()=>{fx.blast(G.x+s*60,base-20,24);fx.shake(13);snd('smash');snd('boom')})}},
 // the Attending is cut in two down its middle: a bright line, then the halves fall away from each other
 attending:{piece(q,{G,wx}){const s=wx<G.x?-1:1;q.hold=.75+rr(0,.08);q.vx=s*rr(50,95);q.vy=rr(-6,10);q.vz=rr(5,25);q.vr=s*rr(1,3)},
  fx(G,{tall,base}){for(let k=0;k<8;k++)gfAt(k*.06,()=>{fx.sparks(G.x,base-tall*(1-k/8),PI/2,6);snd('clank')});gfAt(.7,()=>{fx.shake(12);fx.blood(G.x,base,PI/2,40,tall*.5);snd('smash');snd('slam')});gfAt(1.3,()=>{fx.dust(G.x,base,36);fx.shake(7);snd('boom')})}},
 // the Perennial withers from the top down: what is highest drops first, straight down, into a heap of dust
 perennial:{piece(q,{u}){q.hold=.35+(1-u)*1.3+rr(0,.15);q.vx=rr(-18,18);q.vy=rr(-4,8);q.vz=0;q.vr=rr(-1.5,1.5)},
  fx(G,{tall,base}){for(let k=0;k<9;k++)gfAt(.3+k*.17,()=>{fx.dust(G.x+rr(-30,30),base,10+k*2);if(k%3===0){fx.shake(4);snd('creak')}});gfAt(1.9,()=>{fx.dust(G.x,base,50);fx.shake(9);snd('boom')})}},
 // the Twins go one after the other: the left one first, the right one holds a moment longer, as if it would stay
 twins:{piece(q,{G,wx,u}){const s=wx<G.x?-1:1;q.hold=(s<0?.5:1.6)+u*.35+rr(0,.1);q.vx=s*rr(25,70)*(.5+u);q.vz=rr(10,50)*u},
  fx(G,{tall,base}){gfAt(.4,()=>{fx.blast(G.x-40,base-tall*.5,20);fx.shake(10);snd('smash')});gfAt(1.5,()=>{fx.blast(G.x+40,base-tall*.5,20);fx.shake(12);snd('smash');snd('growl')});gfAt(2.3,()=>{fx.dust(G.x,base,44);fx.shake(7);snd('boom')})}},
 // the Porter's load comes down on you: everything goes forward in one wave, the ice first
 porter:{piece(q,{G,u}){const a=atan2(S.p.y-G.y,S.p.x-G.x)+rr(-.55,.55),v=rr(90,170)*(.6+u*.6);q.hold=.45+(1-u)*.25+rr(0,.1);q.vx=cos(a)*v;q.vy=sin(a)*v*.7;q.vz=rr(20,80)*u;q.vr=rr(-7,7)},
  fx(G,{tall,base}){gfAt(.3,()=>{fx.shake(14);snd('slam');snd('smash');for(let k=0;k<4;k++)fx.bits(G.x+rr(-50,50),base-tall*.7,['#e8f2f6','#b9d3dc','#ffffff'],14)});gfAt(.8,()=>{fx.dust(G.x+(S.p.x-G.x)*.4,base+(S.p.y-G.y)*.4,48);fx.shake(9);snd('boom')})}},
 // the Board flies apart: every seat thrown out from the middle and high, then raining down round the hall
 board:{piece(q,{G,wx,wy,u}){const a=atan2(rr(-.8,.8),wx-G.x||rr(-1,1))+rr(-.3,.3),v=rr(70,150);q.hold=.6+rr(0,.25);q.vx=cos(a)*v;q.vy=rr(-40,40);q.vz=rr(90,170);q.vr=rr(-8,8)},
  fx(G,{tall,base}){gfAt(.55,()=>{fx.blast(G.x,base-tall*.5,34);fx.ring(G.x,base-tall*.4,110,'#e6c27a');fx.shake(16);snd('boom');snd('smash')});gfAt(1.6,()=>{fx.dust(G.x,base,50);fx.shake(8);snd('slam')})}},
 // the First Chair folds in on its seat: a long hold while it draws in, then all of it goes out in a ring at once
 first:{piece(q,{G,wx,u}){const a=atan2(rr(-.6,.6),wx-G.x||rr(-1,1)),v=rr(120,200);q.hold=1.35+rr(0,.06);q.vx=cos(a)*v;q.vy=rr(-50,50);q.vz=rr(30,90);q.vr=rr(-9,9)},
  fx(G,{tall,base}){for(let k=0;k<6;k++)gfAt(k*.2,()=>{fx.ring(G.x,base-tall*.45,120-k*18,'#e6c27a');fx.shake(3+k);snd('servo')});gfAt(1.35,()=>{fx.blast(G.x,base-tall*.45,40);fx.ring(G.x,base-tall*.4,160,'#ffffff');fx.shake(18);fx.stop(.12);snd('boom');snd('smash');snd('growl')});gfAt(2.2,()=>{fx.dust(G.x,base,60);fx.shake(9)})}}};
// pieces that still hang where the body stood shiver in place and keep out of the falling
{const sg=stepGibs;stepGibs=function(dt){fallFx=fallFx.filter(q=>{q.t-=dt;if(q.t>0)return true;q.f();return false});
  const held=gibs.filter(q=>q.hold>0);if(!held.length)return sg(dt);gibs=gibs.filter(q=>!(q.hold>0));const Js=new Set(held.map(q=>q.J));for(const j of Js)if(j)j.dx=round((random()-.5)*(j.t=(j.t||0)+dt,j.t>FALL.hold-.3?3:1.2));for(const q of held){q.hold-=dt;q.x=q.x0+(q.J?.dx||0)}sg(dt);gibs.push(...held)}}
{const wf=wipeFx;wipeFx=function(){fallFx=[];return wf.apply(this,arguments)}}
// every giant that only had kit.js's three blasts gets the fall
for(const k in GIANTS)if(GIANTS[k].burst===GIANT_.burst)GIANTS[k].burst=function(G){fallApart(G)};

// ===== THE PERENNIAL COMES UP: before, it was simply standing there. Now roots break the floor in a ring round the middle of the garden,
// the ground bursts, and it climbs up out of it still kneeling, the floor line cutting it off as it comes; then it stands as it always did =====
const PEI={roots:1.4,rise:1.3};
{const P=GIANTS.perennial,E0=P.enter,L0=P.layers,tall=P.tall||200;
 P.enter=function(G,dt){const t=G.at;
  if(t<PEI.roots){G.under=1;if(!G.ri){G.ri=1;snd('creak');for(let k=0;k<10;k++){const a=k/10*6.283+rr(-.2,.2),r=rr(70,120);this.root(G,G.x+cos(a)*r,G.y+18+sin(a)*r*.55,0,k*.1)}}if(random()<dt*16)fx.dust(G.x+rr(-60,60),G.y+rr(-4,16),2);if(random()<dt*4)fx.shake(3);return}
  if(G.under===1){G.under=2;G.ut=0;fx.shake(13);snd('boom');snd('smash');snd('growl');fx.dust(G.x,G.y+8,44);fx.crater(G.x,G.y+6,46);gust(G.x,G.y+20,90)}
  if(G.under===2){G.ut+=dt;if(random()<dt*34)fx.dust(G.x+rr(-90,90),G.y+rr(0,12),3);if(random()<dt*6)fx.shake(4);if(G.ut>=PEI.rise){G.under=0;G.snap=null}}
  const real=G.at;G.at=max(0,t-PEI.roots-PEI.rise+1);try{E0.call(this,G,dt)}finally{G.at=real}};
 P.layers=function(G){if(!G.under)return L0.call(this,G);const R=G.R.map(r=>[r.y,()=>peRoot(r)]);if(G.under===1)return R;
  const u=clamp(G.ut/PEI.rise,0,1),D=round((1-u*u*(3-2*u))*250);
  R.push([G.y-60,()=>{oval(G.x,G.y+6,96,24,'#1d1813',1);oval(G.x,G.y+4,80,17,'#0f0d0a',1)}],
   [G.y+4,()=>{let s=G.snap;if(!s){G.under=0;try{s=G.snap=snapGiant(G)}finally{G.under=2}}const vis=s.c.h-36-D;if(vis>0)g.drawImage(s.c,0,0,s.c.w,vis,s.ox,s.oy+D,s.c.w,vis);
    box('#332a21',G.x-92,G.y+3,184,2);box('#1d1813',G.x-84,G.y+5,168,2)}]);return R}}
