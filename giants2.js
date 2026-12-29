// ===== SIGNATURE MOVES: one move per giant that no other giant has, chosen now and then once it is hurt (phase 1 and up). Loaded after cine.js =====
// sig(k, odds, when, start, state): wraps that giant's choose(): with the odds, when when(G,p) holds and it did not just do it, the giant starts its move instead
function sig(k,odds,when,start,name,state){const D=GIANTS[k];if(!D)return;D[name]=state;D[name+"Go"]=start;const ch=D.choose;
 D.choose=function(G,p,l){if(G.last!==name&&(G.ph||0)>0&&random()<odds&&when.call(this,G,p)){G.last=name;start.call(this,G,p);return}return ch.apply(this,arguments)}}
// a small impact frame on a big landing, for the moments that end a signature move
function sigHit(G,x,y,a=.3){if(still)return;impact={x,y,a,e:G,t:0,im:null};fx.stop(.08);setTimeout(()=>fx.slow(.28),90)}

// ---- THE GANTRY: the wrecking ball. It stands tall, lets the hook down on its full chain and swings it round twice, the circle opening out, tearing the floor
// and dragging you in; then it lifts the hook over you and drops it ----
const GW={wind:.9,spin:2.5,w0:1.6,w1:5.4,r0:36,r1:112,hit:19,cool:.5,pull:46,lift:.55,fall:.12,slam:36,rest:1.1};
sig('gantry',.3,function(G,p){return this.legs(G)>2},function(G,p){this.goto(G,'wreck',GW.wind,{wa:atan2(p.y-G.y,p.x-G.x),wr:GW.r0,wc:0});snd('servo');snd('chain');warn(G,0)},'wreck',
function(G,dt,pw,{p,sp}){const K=GW;this.pose(G,dt,GAN.stand+(G.n<2?18:6),this.hang(G,p),G.n===1?.6:0);
 if(G.n===0){const u=1-max(0,G.tm)/K.wind,[x,y]=this.hookAt(G,G.wa,K.r0*u);G.hk=[x-G.x,y-G.y,mix(-6,10-G.h,u)];G.lean+=(sin(G.at*9)*3-G.lean)*dt*6;if(random()<dt*20)fx.sparks(x,y,-PI/2,1);
  if(G.tm<=0){G.n=1;G.tm=K.spin;snd('whoosh')}return}
 if(G.n===1){const u=1-max(0,G.tm)/K.spin,w=mix(K.w0,K.w1,ease(min(1,u*1.6),0,1));G.wa+=w*dt*sp;G.wr=mix(K.r0,K.r1,ease(u,0,1));const[x,y]=this.hookAt(G,G.wa,G.wr);G.hk=[x-G.x,y-G.y,10-G.h];
  G.lean=cos(G.wa)*6;G.roll=(G.roll||0)+(sin(G.wa)*.06-(G.roll||0))*dt*4;if(random()<dt*70)fx.sparks(x,y+4,G.wa+PI/2,1);if(random()<dt*16){circleTiles(x,y,10,60);fx.dust(x,y+4,2)}if(random()<dt*9)fx.shake(1.5);
  // you are dragged towards the middle while it spins, a little more the faster it goes
  if(!p.over&&!(p.jump>0)){const a=atan2(G.y-p.y,G.x-p.x),q=K.pull*w/K.w1*dt;move(p,cos(a)*q,sin(a)*q,4.5)}
  G.wc-=dt;if(G.wc<=0&&!p.over&&!(p.jump>0)&&hypot(p.x-x,(p.y-y)*1.15)<K.hit){G.wc=K.cool;hurtHero(pw*1.05,x,y,0,null,1);const a=atan2(p.y-y,p.x-x);p.vx+=cos(a)*240;p.vy+=sin(a)*240;fx.blast(x,y,12);snd('clank')}
  if(G.tm<=0){G.n=2;G.tm=K.lift;G.tx=p.x+(p.ux||0)*.3;G.ty=p.y+(p.uy||0)*.3;mark(G.tx,G.ty,K.slam,K.lift+K.fall,pw*1.4,{b:4,p:1});snd('chain')}return}
 if(G.n===2){const u=1-max(0,G.tm)/K.lift,hx=mix(G.x+G.hk[0],G.tx,ease(u,0,1)),hy=mix(G.y+G.hk[1],G.ty,ease(u,0,1));G.hk=[hx-G.x,hy-G.y,mix(10-G.h,60,ease(u,0,1))];G.lean+=((G.tx-G.x)*.05-G.lean)*dt*6;
  if(G.tm<=0){G.n=3;G.tm=K.fall}return}
 if(G.n===3){G.hk[2]=mix(10-G.h,G.hk[2],max(0,G.tm)/K.fall);if(G.tm<=0){G.n=4;G.tm=K.rest;circleTiles(G.tx,G.ty,K.slam*.8,99);quake(G.tx,G.ty,170,90+G.ph*16,pw*.7);fx.blast(G.tx,G.ty,26);fx.crater(G.tx,G.ty,12);fx.dust(G.tx,G.ty,24);fx.shake(11);snd('slam');snd('boom');sigHit(G,G.tx,G.ty-10,-.4)}return}
 G.hk=G.hk.map((v,i)=>v+([0,10,0][i]-v)*min(1,dt*3));G.roll*=.9;if(G.tm<=0){G.hk=[0,10,0];this.calm(G)}});
