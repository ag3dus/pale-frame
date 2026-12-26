// ===== THE LONG ROW: a tunnel borer in fourteen pieces. Every piece has its number painted on it, and it counts itself again when one is missing =====
const ROWP=['#b4bab0','#868e87','#59625d','#333a39'],ROWS=['#868e87','#626a65','#434b48','#262c2b'],BRAWN=['#7a2e26','#561e1a','#3a1412','#220b0a'],PHOS=['#d8ffb0','#8fd45a','#35531f','#10180c'];
const RK=1.36,NUMR=[[7,5,5,5,7],[2,6,2,2,7],[7,1,7,4,7],[7,1,7,1,7],[5,5,7,1,1],[7,4,7,1,7],[7,4,7,5,7],[7,1,1,2,2],[7,5,7,5,7],[7,5,7,1,7]];
// the number: small, painted, and it glows when it is counting. It always reads upright, whichever way the piece lies
function rowNumber(x,y,n,on){if(n<1)return;x=round(x);y=round(y);const c=on>1?PHOS[0]:on>0?PHOS[1]:'#23292a';[n/10|0,n%10].forEach((d,k)=>{for(let r=0;r<5;r++)for(let b=0;b<3;b++)if(NUMR[d][r]>>(2-b)&1){if(on>0)box('#10180c',x-4+k*4+b,y-2+r+1,1,1);box(c,x-4+k*4+b,y-2+r,1,1)}})}
// u pixels along a piece, v to its side, h up, in the size it was drawn at first
const rowAt=(a,h=15)=>({L:28,a,at:(u,v)=>[(cos(a)*u-sin(a)*v)*RK,(sin(a)*u+cos(a)*v-h)*RK]}),rowUp=a=>(u,v,h)=>[(cos(a)*u-sin(a)*v)*RK,(sin(a)*u+cos(a)*v-h)*RK];
// a plate you see edge on is not drawn: it would be a line sticking out
const broad=(P,r,o)=>{let A=0;P.forEach(([x,y],i)=>{const q=P[(i+1)%P.length];A+=x*q[1]-q[0]*y});if(abs(A)>90)slabOf(P,r,o)};
// is the side m of something that lies along a turned to the light, which comes from the upper left?
const rowLit=(a,m)=>sin(a)*m*.6-cos(a)*m*.8>-.35;
// one leg, thin and dark, that pulls it along: out over a high knee, and down into a spike. m = side, sw = -1 to 1 where it is in its stroke, up = how far off the floor
function rowArm(F,m,sw,up,u0){const X=rowUp(F.a),H=X(u0,m*9,9),k=X(u0+sw*3-1,m*(21+up*1.5),17+up*4),p=X(u0+sw*9,m*(25-up*2),up*7),s=p[0]<k[0]?-1:1;
 cord(H[0],H[1]+2,k[0],k[1]+3,4,BRAWN,2);plateOn(alongOf(H,k),1,[[0,-3],[.5,-4],[1.1,-2],[1.1,2],[.5,4],[0,3]],RAMP.soot,{cut:.6,run:.2});
 plateOn(alongOf(k,p),s,[[-.22,-1],[.08,-4],[.4,-3.4],[1,-.8],[1,.8],[.4,2.6],[.08,3.4],[-.22,1]],GUNM,{cut:.6,run:.2});plateOn(alongOf(k,p),s,[[.62,-2.4],[1.06,-.8],[1.06,.8],[.62,2.2]],PALE,{cut:.6,run:.2})}
// one piece of the row, lying along angle a, (0, 0) = the floor under its middle. q = 0 whole, 1 cracked, 2 torn open. front, rear = that end is a broken face
function rowBody(a,q,s=0,front=0,rear=0){const X=rowUp(a),P=(Q,r,o)=>broad(Q.map(p=>X(...p)),r,o),near=cos(a)>=0?1:-1,fl=RAMP.flesh,line=(p,r,c,w)=>strokeOf(...X(...p),...X(...r),c,w);
 // underneath: a dark barrel, and the muscle between it and the next one
 for(const v of[-7,-2,3,8])cord(...X(-15,v,14-abs(v)*.6),...X(15,v,14-abs(v)*.6),0,v===3?RAMP.soot:BRAWN,4);P([[-12,-11,12],[12,-11,12],[13,11*near,5],[-13,11*near,5]],RAMP.soot);
 // two plates that lean on each other along the back and run out behind into a point, the far one first
 for(const m of[-near,near]){const lit=rowLit(a,m),r=lit?ROWP:ROWS,o={s:s+m+1,m:-Math.sign(sin(a)*m)||1,cut:.72,run:.3};
  P([[1,m*11,8],[-8,m*7,14],[-18,m*16,8],[-8,m*14,5]],GUNM,{m:o.m});
  if(q<2||m!==near)P([[13,0,21],[14,m*6,16],[7,m*14,7],[-5,m*13,6],[-11,m*7,14],[-12,0,22]],r,o);else{P([[11,0,20],[12,m*6,15],[6,m*12,7],[-5,m*12,7],[-10,m*6,13],[-11,0,20]],[fl[1],fl[2],fl[3],'#180807']);for(let u=-7;u<11;u+=5)line([u,m*1,20],[u-1,m*12,8],PALE[1],2);P([[13,0,21],[14,m*5,17],[6,m*3,19],[2,0,21]],r,{});P([[-2,m*9,11],[-5,m*13,6],[-11,m*7,14],[-10,m*3,19]],r,{})}
  if(q===1&&m===near){P([[12,m*2,20],[14,m*6,16],[8,m*12,9],[4,m*6,15]],[fl[1],fl[2],fl[3],'#180807']);line([4,m*6,15],[-3,m*4,18],LINE);line([-3,m*4,18],[-8,m*11,10],LINE)}}
 // the lens: one narrow slit in the side that faces you
 line([10,near*7.5,14],[6,near*12.5,9],LINE,4);line([10,near*7.5,14],[6,near*12.5,9],PHOS[2],2);
 // a crest along the back, and one spine that lies down behind
 P([[12,-1.5,22],[14,0,21],[12,1.5,22],[-9,1.5,23],[-9,-1.5,23]],GUNM,{flat:1});P([[9,0,21],[2,-2.6,22],[-6,-2.6,24],[-15,0,29],[-6,2.6,24],[2,2.6,22]],PALE,{s:s+9,cut:.66,run:.3});
 for(const d of[front,-rear])if(d){for(const v of[-8,-3,2,7])cord(...X(13*d,v,14),...X((20+abs(v)%3*2)*d,v*1.3,14),2,v===2?RAMP.soot:fl,3);{const p=X(14*d,0,14);box(fl[0],p[0],p[1],3,3)}}}
// where the number sits on a piece, and its lens lit up (on = 0 dark, 1 counting, 2 just counted)
const rowWin=a=>{const n=cos(a)>=0?1:-1;return rowUp(a)(1,n*5.5,17)};
function rowLens(a,on){if(!(on>0))return;const X=rowUp(a),n=cos(a)>=0?1:-1;strokeOf(...X(10,n*7.5,14),...X(6,n*12.5,9),on>1?PHOS[0]:PHOS[1],2)}
// the head: a borer as wide as the tunnel, seen as a disc when it looks at you and as an edge when it doesn't. spin = turn of the teeth, open 0 to 1 = the four quarters pull apart, eye = how bright, q = damage
function rowHead(a,spin,open,eye,s=0){const X=rowUp(a),at_=rowAt(a,20).at,P=(Q,r,o)=>broad(Q.map(p=>X(...p)),r,o),near=cos(a)>=0?1:-1,far=sin(a)<-.3,line=(p,r,c,w)=>strokeOf(...X(...p),...X(...r),c,w);
 const disc=()=>rowCutter(...at_(19+open*3,0),a,spin,open,eye,s);if(far)disc();
 P([[-26,-9,18],[-20,-14,22],[14,-18,24],[14,18,10],[-20,14,8],[-26,9,8]],RAMP.soot);P([[-29,-7,18],[-24,-8,19],[-24,8,10],[-29,7,10]],SINW,{cut:.6,run:.1});
 for(const m of[-near,near]){const lit=rowLit(a,m),r=lit?ROWP:ROWS,o={m:-Math.sign(sin(a)*m)||1,cut:.7,run:.3};
  // the low cheek, the two long horns that lie back, and the hood over them
  P([[14,m*12,14],[14,m*21,8],[-6,m*20,5],[-20,m*13,8],[-18,m*8,16]],GUNM,{...o,s:s+m+2});cord(...X(-22,m*11,12),...X(10,m*19,13),m*near*3,SINW,3);
  P([[6,m*14,22],[-10,m*12,25],[-32,m*25,26],[-20,m*24,16],[0,m*21,15]],GUNM,{...o,s:s+m+4});
  P([[16,0,35],[17,m*9,31],[15,m*18,20],[-2,m*17,21],[-18,m*8,27],[-22,0,32]],r,{...o,s:s+m+6});line([12,m*6,33],[-12,m*4,31],r[3],2);line([11,m*12,27],[-4,m*11,26],r[3],2);line([12,m*6,34],[-12,m*4,32],r[0])}
 P([[15,-3,36],[17,0,35],[15,3,36],[-14,2.5,34],[-14,-2.5,34]],GUNM,{flat:1});P([[12,0,34],[2,-4,35],[-10,-3.4,37],[-24,0,43],[-10,3.4,37],[2,4,35]],PALE,{s:s+20,cut:.66,run:.3});
 for(const m of[-1,1]){const p=X(12,m*15,24);cube(...p,2)}
 if(!far)disc()}
// the borer itself: four plates with hooked teeth, and a slit in the middle that looks out of it
function rowCutter(x,y,a,spin,open,eye,s){const R=25*RK,n=[cos(a),sin(a)],t=[-sin(a),cos(a)],k=clamp(.34+.5*max(0,sin(a)),.34,.84),pt=(r,th,du=0)=>[x+t[0]*cos(th)*r+n[0]*(sin(th)*r*k+du),y+t[1]*cos(th)*r+n[1]*(sin(th)*r*k+du)],ring=(r,m=20,du=0)=>Array.from({length:m},(_,i)=>pt(r,i/m*PI*2,du));
 slabOf(ring(R+1,22,-7),RAMP.soot);
 const hook=(r0,r1,th,w,dx,dy,r)=>slabOf([pt(r0,th-w,1),pt(r1,th+w*.5,2),pt(r1,th+w*.8,2),pt(r0,th+w,1)].map(([a_,b_])=>[a_+dx,b_+dy]),r,{cut:.6,run:.3});
 const at_=q=>{const m=q*PI/2+PI/4+spin*.35,o=open*13;return[m,t[0]*cos(m)*o+n[0]*sin(m)*o*k,t[1]*cos(m)*o+n[1]*sin(m)*o*k]};
 // the teeth stick out from behind the plates
 for(let q=0;q<4;q++){const[m,dx,dy]=at_(q);for(let i=0;i<3;i++){const th=m-PI/4+((i+.5)/3+spin*.5%1+2)%1*PI/2;hook(R-6,R+8,th,.17,dx,dy,PALE)}}
 if(open>.05){slabOf(ring(R-1),['#4a1713','#2e0f0d','#1e0a09','#140606'],{cut:.5,run:0});slabOf(ring(R-12),['#2a0c0a','#1c0807','#120504','#0c0303']);for(let i=0;i<8;i++){const th=i/8*PI*2+.2;cord(...pt(R-3,th),...pt(11,th+.35),0,SINW,4)}}
 for(let q=0;q<4;q++){const[m,dx,dy]=at_(q),W=[];for(let i=0;i<=6;i++)W.push(pt(R-1,m-PI/4+.05+i/6*(PI/2-.1)));for(let i=6;i>=0;i--)W.push(pt(open>.05?14:9,m-PI/4+.12+i/6*(PI/2-.24)));slabOf(W.map(([a_,b_])=>[a_+dx,b_+dy]),q&1?GUNM:ROWP,{s:s+q,cut:.66,run:.3});
  const g_=r=>[-.52,0,.52].map(u=>{const p=pt(r,m+u);return[p[0]+dx,p[1]+dy]}),L=g_(R-9);strokeOf(...L[0],...L[1],q&1?GUNM[3]:ROWP[3],1);strokeOf(...L[1],...L[2],q&1?GUNM[3]:ROWP[3],1);}
 if(sin(a)<-.3)return;const[ex,ey]=pt(0,0,3),w=max(2,round(6*k+3*abs(sin(a)))),c=eye>1.2?[PHOS[0],'#ffffff']:eye>.15?[PHOS[1],PHOS[0]]:[PHOS[2],PHOS[3]];slabOf([[ex-w-3,ey-6],[ex,ey-14],[ex+w+3,ey-6],[ex+w+3,ey+6],[ex,ey+14],[ex-w-3,ey+6]],RAMP.soot,{cut:.6});slabOf([[ex-w,ey-5],[ex,ey-11],[ex+w,ey-5],[ex+w,ey+5],[ex,ey+11],[ex-w,ey+5]],VOID,{flat:1});box(c[0],ex-1,ey-8,3,16);box(c[1],ex,ey-6,1,12)}
// ===== RULES. It never stands still: the head goes where it wants and everything behind it follows the same line, over the floor, through it and through the air =====
// Break a piece and the row parts there. What was behind it goes on by itself, blind and angry. A piece left alone does not last.
const LR={n:13,D:32,dig:-44,v:96,turn:3.2,orbit:108,g:600,
 charge:{wind:.85,v:380,r:28,rest:2},dive:{v:185,look:1.2,mark:.64,up:372,fwd:150,r:31,rest:1.9},coil:{v:350,R:80,r:43,close:1.45,rest:2.1},volley:{lead:.42,gap:.12,rest:1.3},
 stray:{v:82,wind:.6,go:.38,dash:300,r:20,rest:1,gap:1.6},alone:1.3,down:1.7,hurt:9,fall:3.9};
const HY={x0:HW.x0+26,x1:HW.x1-26,y0:HW.y0+34,y1:HW.y1-18,cy:(HW.y0+HW.y1)/2+6};
GIANTS.row={hand:48,
make(G){G.x=HW.cx-30;G.y=HY.y0+14;const ids=[];for(let i=1;i<=LR.n;i++)ids.push(i);
 Object.assign(G,{ch:[{id:0,lead:1,ids,x:G.x,y:G.y,z:LR.dig,a:0,vz:0,u:0,d:0,p:[],stuck:0}],nc:1,on:Array(LR.n+1).fill(1),nm:Array(LR.n+1).fill(0),lt:Array(LR.n+1).fill(0),jaw:0,spin:0,eye:0,rv:0,at:0,hl:[],q:[],qt:0,tok:3,far:1.18,sd:1,lit_:0,mk:null});
 const c=G.ch[0];for(let k=0;k<150;k++)c.p.push([G.x-k*.1,G.y,LR.dig]);section(G,'rhead',0);for(const i of ids)section(G,'rseg',i);this.place(G)},
// where something d pixels behind the front of a chain is
along(c,d){if(d<=c.u||!c.p.length)return[c.x,c.y,c.z];const q=(d-c.u)/4,j=floor(q),a=c.p[min(j,c.p.length-1)],b=c.p[min(j+1,c.p.length-1)],k=q-j;return[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)]},
off:(c,k)=>(k+(c.lead?1:0))*LR.D+(c.lead?17:0),
vec(G){const v=[G.jaw,G.spin,G.eye];for(let i=0;i<=LR.n;i++){const q=G.P?.[i]||[G.x,G.y,LR.dig];v.push(...q)}return v},
chainOf:(G,i)=>G.ch.find(c=>c.ids.includes(i)),
place(G){const P=G.P||(G.P=[]),m=G.ch[0];P[0]=[m.x,m.y,m.z];for(const c of G.ch)c.ids.forEach((i,k)=>{P[i]=this.along(c,this.off(c,k))});G.x=m.x;G.y=m.y;
 for(const e of partsOf(G)){const i=e.part,[x,y,z]=P[i],c=i?this.chainOf(G,i):m;e.x=x;e.y=y;e.z=max(0,z)+(i?10:14);e.hi=z>34?1:0;e.st=G.st==='enter'||z<-14?'under':'up';e.stuck=i?c?.stuck||0:0;e.box=i?[20,-z-42,-z+9]:[30,-z-64,-z+18]}},
// the front of a chain goes one step on, and leaves a trail for the rest
go(G,c,dt,v,vz=0){const dx=cos(c.a)*v*dt,dy=sin(c.a)*v*dt,z0=c.z;let x=c.x+dx,y=c.y+dy,wall=0;const X=clamp(x,HY.x0,HY.x1),Y=clamp(y,HY.y0,HY.y1);if(X!==x||Y!==y)wall=1;x=X;y=Y;const z=c.z+vz*dt,s=hypot(x-c.x,y-c.y,z-c.z);if(s>.001){if(abs(x-c.x)+abs(y-c.y)>.2)c.mv=atan2(y-c.y,x-c.x);const n=[c.x,c.y,c.z];c.d+=s;c.sp=s/dt;let u=c.u+s;while(u>=4){u-=4;const k=1-u/s;c.p.unshift([mix(n[0],x,k),mix(n[1],y,k),mix(n[2],z,k)])}c.u=u;const L=ceil((this.off(c,c.ids.length)+20)/4);if(c.p.length>L)c.p.length=L}c.x=x;c.y=y;c.z=z;
 if((z0<-8)!==(z<-8))this.hole(G,x,y,z>z0);if(z>-6&&z<20&&v>40)circleTiles(x,y,c.lead?19:13,99);return wall},
// when it has run into a wall it makes for the middle for a moment
away:(G,c,dt,x,y)=>{const X=c.x+cos(c.a)*26,Y=c.y+sin(c.a)*26;c.esc=(c.esc||0)-dt;if(X<HY.x0||X>HY.x1||Y<HY.y0||Y>HY.y1)c.esc=max(c.esc,.12);return c.esc>0?[HW.cx,HY.cy]:[clamp(x,HY.x0+10,HY.x1-10),clamp(y,HY.y0+8,HY.y1-8)]},
turn(c,dt,x,y,k){const q=angDiff(atan2(y-c.y,x-c.x),c.a);c.a+=clamp(q,-k*dt,k*dt);return abs(q)},
lift(c,dt,z,k=9){return(z-c.z)*min(1,k*dt)/dt},
hole(G,x,y,up){if(G.hl.some(h=>hypot(h.x-x,h.y-y)<20&&h.t<.5))return;G.hl.push({x,y,t:0});if(G.hl.length>7)G.hl.shift();fx.crater(x,y,17);fx.dust(x,y+4,up?22:12);fx.bits(x,y,ZONES[S.zone].rock,up?22:10);fx.shake(up?6:3);snd(up?'boom':'slam')},
calm(G,t){G.st='crawl';G.wait=t??rr(.8,1.3);G.n=0;G.tm=0;G.hot=0;G.mk=null;G.ch[0].stuck=0;G.ch[0].vz=0},
goto(G,s,t,o){G.st=s;G.n=0;G.tm=t;G.hot=0;G.mk=null;G.ch[0].stuck=0;Object.assign(G,o)},
warnAt(G,x,y,z,ok){G.gx=[x,y,z];G.g2=null;warn(G,ok)},
nose:c=>[c.x+cos(c.a)*24,c.y+sin(c.a)*24],
face(G,dt,jaw,eye,rev){const q=min(1,dt*9);G.jaw+=(jaw-G.jaw)*q;G.eye+=(eye-G.eye)*q;G.rv+=(rev-G.rv)*min(1,dt*5);G.spin+=G.rv*dt},
hits(c,r){const[x,y]=this.nose(c);return q=>hypot(q.x-x,(q.y-y)*1.12)<r},
fling(x,y,v=240){const p=S.p,a=atan2(p.y-y,p.x-x);p.vx+=cos(a)*v;p.vy+=sin(a)*v},
pound(G,x,y,pw,o={}){const p=S.p;circleTiles(x,y,24,99);fx.crater(x,y,o.r||22);fx.dust(x,y+3,20);fx.bits(x,y,ZONES[S.zone].rock,16);fx.shake(o.s||9);fx.stop(o.f||.05);snd('boom');snd('slam');if(pw&&!p.over&&!(p.jump>0)&&hypot(p.x-x,(p.y-y)*1.15)<(o.hit||30)){this.fling(x,y);hurtHero(pw,x,y,0,null,1)}if(o.R)quake(x,y,150,o.R,o.q||0)},
// it goes through its numbers again, from the head to the end
count(G,fast){G.q=G.on.map((v,i)=>v&&i?i:0).filter(Boolean);G.qn=0;G.qt=0;G.qf=fast?.045:.075},
tally(G,dt){if(G.q.length&&(G.qt-=dt)<=0){G.qt=G.qf;const i=G.q.shift();G.qn++;if(G.on[i]){G.nm[i]=G.qn;G.lt[i]=.3;snd('blip',460+G.qn*46)}}for(let i=1;i<=LR.n;i++)if(G.lt[i]>0)G.lt[i]-=dt;if(G.ph>1&&G.st!=='open'&&!G.q.length&&random()<dt*5){const i=1+floor(random()*LR.n);if(G.on[i]){G.nm[i]=floor(random()*100);G.lt[i]=.12}}},
step(G,dt,pw,p=S.p){const me=S.p,sp=[1,1.12,1.25][G.ph],c=G.ch[0];G.tm-=dt*sp;G.wait-=dt*sp;G.open=max(0,G.open-dt);G.at+=dt*(G.st==='enter'&&S.trg?HURRY:1);for(const h of G.hl)h.t+=dt;G.hl=G.hl.filter(h=>h.t<7);
 this[G.st](G,dt,pw,{p,sp,c,d:hypot(p.x-c.x,p.y-c.y)});if(G.st!=='enter'&&G.st!=='open')this.strays(G,dt,pw,p,sp);this.tally(G,dt);this.place(G);if(G.dead)return;
 // you can't stand inside it. A dash goes over and through
 if(!me.over&&!(me.dash>0)&&!(me.jump>0)&&!(doing?.k==='pull'))for(let i=0;i<=(G.st==='open'?0:LR.n);i++){if(!G.on[i])continue;const[x,y,z]=G.P[i];if(z<-10||z>26)continue;const r=i?21:29,a=(me.x-x)/r,b=(me.y-y)/(r*.86),q=hypot(a,b);if(q<1&&q>.01)move(me,a/q*(1-q)*r*.45,b/q*(1-q)*r*.4,4.5)}
 for(let i=0;i<=LR.n;i++)if(G.on[i]&&G.P[i][2]<-14&&G.st!=='enter'&&random()<dt*5)fx.dust(G.P[i][0]+rr(-9,9),G.P[i][1]+rr(-6,6),1);
 if(G.hp<G.mx*.5&&random()<dt*6){const i=floor(random()*(LR.n+1));if(G.on[i]&&G.P[i][2]>-8)fx.smoke(G.P[i][0],G.P[i][1]-G.P[i][2]-34)}
 for(const q of G.ch){const i=q.lead?q.ids[q.ids.length-1]:q.ids[0];if(i&&(q.lead?q.ids.length<LR.n:1)&&random()<dt*5&&G.P[i][2]>-8)fx.blood(G.P[i][0],G.P[i][1],random()*6.3,1,16)}},
turnUp(G){if(G.ph<2&&G.hp<G.mx*[.66,.33][G.ph]){G.ph++;this.goto(G,'roar',.5);return true}return false},

// out of the floor, once round the hall with you in the middle, and then it looks at you
enter(G,dt,pw,{p,c}){const t=G.at,cx=HW.cx,cy=HY.cy,q=dt*(S.trg?HURRY:1);this.face(G,q,G.met&&t-G.lp<2.1?1:0,G.met?1.5:0,!G.lp?9:G.met?16:2);if(t<1.05){if(random()<dt*34)fx.dust(G.x+rr(-26,26),G.y+rr(-14,14),2);if((t%.3)<dt)fx.shake(2+t*3);return}
 if(!G.up){G.up=1;c.vz=350;this.pound(G,c.x,c.y,0,{r:26,s:10});for(let k=0;k<4;k++)gibs.push({x:c.x+rr(-14,14),y:c.y+rr(-6,8),z:rr(4,20),im:slabBit(k),vx:rr(-90,90),vy:rr(-20,80),vz:rr(110,210),r:random()*6,vr:rr(-10,10),bit:1})}
 c.vz-=LR.g*q;if(c.z<=0&&c.vz<0){if(!G.dn){G.dn=1;fx.dust(c.x,c.y+6,16);fx.shake(7);snd('slam')}c.vz=0;c.z=max(0,c.z)}G.far=min(1.36,G.far+q*.09);
 if(!G.lp){const th=atan2((c.y-cy)/82,(c.x-cx)/118)+.36;this.turn(c,q,cx+cos(th)*118,cy+sin(th)*82,9);this.go(G,c,q,256,c.vz);if(random()<dt*30)fx.dust(c.x,c.y+8,2);if(t>2.4&&c.y<cy-50&&c.x>cx-44&&c.x<cx+20)G.lp=t}
 else{const u=t-G.lp,y=cy-18-c.y;c.a+=clamp(angDiff(PI/2,c.a),-6.4*q,6.4*q);this.go(G,c,q,u<.16?256:clamp(y*5,0,240),this.lift(c,q,u>.9?13:0,7))
  if(u>1.15&&!G.met){reveal(G);G.eye=1.5;this.count(G);snd('growl');scream(.45,1,1.5);fx.shake(8);gust(c.x,c.y+16,60)}if(u>2.7){G.at=0;G.lp=0;this.calm(G,.5)}}},
back(G,p){const x=HW.cx-p.x,y=HY.cy+46-p.y,d=hypot(x,y);return d>8?[x/d,y/d]:[0,0]},

crawl(G,dt,pw,{p,c,sp,d}){this.face(G,dt,.05,1,3);const s=G.sd,a=atan2(c.y-p.y,c.x-p.x)+s*.75,R=LR.orbit+(c.ids.length<6?-20:0);const[tx,ty]=this.away(G,c,dt,p.x+cos(a)*R,p.y+sin(a)*R*.85);this.turn(c,dt,tx,ty,LR.turn);c.a+=sin(G.at*3.1)*dt*1.5;const w=this.go(G,c,dt,LR.v*sp,this.lift(c,dt,0));if(w&&!(c.esc>0)){c.esc=.75;G.sd=-s}
 if(this.turnUp(G)||G.wait>0||p.over)return;const n=c.ids.length,L=['charge','charge','dive'];if(n>6)L.push('coil','coil');if(n>3)L.push('volley');if(G.ph)L.push('dive');this.choose(G,p,L.filter(m=>m!==G.lm))},
choose(G,p,L){const m=pick(L);G.lm=m;if(m==='charge')this.goto(G,m,LR.charge.wind,{left:G.ph,abt:0});else if(m==='dive')this.goto(G,m,1,{left:G.ph,up:0});else if(m==='coil')this.goto(G,m,2.6,{cc:[p.x,p.y],tu:0,sd:angDiff(atan2(p.y-G.y,p.x-G.x),G.ch[0].a)>0?1:-1});else this.goto(G,m,.55,{left:G.ph>1?1:0})},

// it stops, winds up, and goes through whatever is there
charge(G,dt,pw,{p,c,sp}){const K=LR.charge,off_=abs(angDiff(atan2(p.y-c.y,p.x-c.x),c.a));if(G.n===0&&!G.hot&&!G.abt&&(off_>.7||hypot(p.x-c.x,p.y-c.y)<95))this.runUp(G,p,c);
 // it can't turn on the spot: it goes and gets a run-up first
 if(G.n===4){this.face(G,dt,.1,1.3,9);const q=G.ru;if(q&&hypot(q[0]-c.x,q[1]-c.y)<30)G.ru=null;const[x,y]=G.ru||[p.x,p.y];this.turn(c,dt,x,y,G.ru?6:7);const w=this.go(G,c,dt,(G.ru?250:120)*sp,this.lift(c,dt,0));if(w)c.a+=clamp(angDiff(c.mv??c.a,c.a),-2*dt,2*dt);if(random()<dt*24)fx.dust(c.x,c.y+8,1);if(!G.ru&&off_<.5||G.tm<=0){G.n=0;G.tm=G.left<G.ph?K.wind*.85:K.wind;G.hot=0;G.ru=null}}
 else if(G.n===0){this.face(G,dt,.2,1.7,20);this.turn(c,dt,p.x,p.y,G.tm>.2?3.4:1);this.go(G,c,dt,G.tm>.3?16:0,this.lift(c,dt,14));if(random()<dt*30){const[x,y]=this.nose(c);fx.sparks(x,y-24,c.a+rr(-1,1),1)}if(G.tm<CUE.lead&&!G.hot){G.hot=1;const[x,y]=this.nose(c);this.warnAt(G,x,y,36,1)}if(G.tm<=0){G.n=1;G.tm=1.5;G.hot=0;snd('whoosh');snd('growl')}}
 else if(G.n===1){this.face(G,dt,.1,1.7,30);const w=this.go(G,c,dt,K.v*(1+.08*G.ph),this.lift(c,dt,3,14));if(random()<dt*50)fx.dust(c.x,c.y+8,2);if(!G.hot){G.at_=this.nose(c);const r=swat(G,p,pw*1.15,this.hits(c,K.r));if(r){G.hot=1;if(r==='p')return}}
  if(w||G.tm<=0){const[x,y]=this.nose(c);this.pound(G,x,y,0,{r:20,s:11,f:.07});for(let k=0;k<2;k++)gibs.push({x,y:y+4,z:rr(10,30),im:slabBit(k),vx:-cos(c.a)*rr(30,120)+rr(-40,40),vy:-sin(c.a)*rr(30,90)+rr(-20,40),vz:rr(80,160),r:random()*6,vr:rr(-10,10),bit:1});if(G.left-->0){G.hot=0;this.runUp(G,p,c)}else{G.n=2;G.tm=K.rest;G.open=K.rest;c.stuck=1}}}
 else if(G.n===2){G.open=max(G.open,.1);this.lie(G,dt,c);if(G.tm<=0)this.calm(G,.7)}},
runUp(G,p,c){let b=null,m=1e9;for(let i=0;i<10;i++){const a=i/10*6.283,x=HW.cx+cos(a)*(HY.x1-HY.x0-24)/2,y=(HY.y0+HY.y1)/2+sin(a)*(HY.y1-HY.y0-20)/2;if(hypot(x-p.x,y-p.y)<108)continue;const d=hypot(x-c.x,y-c.y),s=abs(angDiff(atan2(y-c.y,x-c.x),c.a))*52+d*.35+(d<34?90:0);if(s<m){m=s;b=[x,y]}}G.ru=b;G.abt=1;G.n=4;G.tm=2.8},
lie(G,dt,c){this.face(G,dt,1,.55+.35*sin(G.at*15),2+sin(G.at*9)*3);this.go(G,c,dt,0,this.lift(c,dt,random()<.04?3:0,12))},

// down through the floor, under you, and up again
dive(G,dt,pw,{p,c,sp}){const K=LR.dive;if(G.n===0){this.face(G,dt,.1,1,24);if(!G.up){G.up=1;c.vz=170;snd('servo')}c.vz-=LR.g*dt;this.go(G,c,dt,130,c.vz);if(c.z<LR.dig){c.z=LR.dig;c.vz=0;G.n=1;G.tm=K.look}}
 else if(G.n===1){this.face(G,dt,0,1,24);this.turn(c,dt,p.x,p.y,7);this.go(G,c,dt,K.v*sp,0);if((G.at%.24)<dt)fx.shake(2.2);if(random()<dt*40)fx.dust(c.x+rr(-9,9),c.y+rr(-5,5),1);if(G.tm<=0&&!p.over){const x=clamp(p.x+(p.vx||0)*.12,HY.x0+6,HY.x1-6),y=clamp(p.y+(p.vy||0)*.12,HY.y0+8,HY.y1-6);G.n=2;G.tm=K.mark;G.mk=[x,y,0];this.warnAt(G,x,y,2,0)}}
 else if(G.n===2){this.face(G,dt,0,1.6,30);const[x,y]=G.mk,D_=hypot(x-c.x,y-c.y);G.mk[2]=clamp(1-G.tm/K.mark,0,1);if(D_>3)c.a=atan2(y-c.y,x-c.x);this.go(G,c,dt,D_/max(dt,G.tm*.5),0);if(random()<dt*46)fx.dust(x+rr(-22,22),y+rr(-14,14),1);if((G.at%.12)<dt)fx.shake(3);
  if(G.tm<=0){c.x=x;c.y=y;c.vz=K.up;c.a=atan2(HY.cy-y+rr(-50,50),HW.cx-x+rr(-60,60));G.mk=null;G.n=3;this.pound(G,x,y,pw*1.2,{r:26,s:11,hit:K.r});gust(x,y,24);snd('growl')}}
 else if(G.n===3){this.face(G,dt,.5,1.6,26);c.vz-=LR.g*dt;this.go(G,c,dt,K.fwd,c.vz);if(c.vz<0&&c.z<=0){if(G.left-->0){G.n=0;G.up=1}else{c.z=0;c.vz=0;const[x,y]=this.nose(c);this.pound(G,x,y,pw*1,{r:24,s:12,R:130,q:pw*.6});G.n=4;G.tm=K.rest;G.open=K.rest;c.stuck=1}}}
 else{G.open=max(G.open,.1);this.lie(G,dt,c);if(G.tm<=0)this.calm(G,.6)}},

// a ring round you that closes. The way out is over the top
coil(G,dt,pw,{p,c,sp}){const K=LR.coil,me=S.p;if(G.n<2){const q=G.cc;if(G.n===0){q[0]+=(p.x-q[0])*min(1,dt*1.4);q[1]+=(p.y-q[1])*min(1,dt*1.4)}q[0]=clamp(q[0],HY.x0+44,HY.x1-44);q[1]=clamp(q[1],HY.y0+44,HY.y1-40);
  const R=G.n?mix(K.r,K.R,clamp(G.tm/K.close,0,1)):K.R,th=atan2((c.y-q[1])/.9,c.x-q[0]),far=hypot(c.x-q[0],(c.y-q[1])/.9)>R+40,t2=th+G.sd*(far?.9:.55);this.face(G,dt,.1,G.n?1.8:1.2,16);this.turn(c,dt,q[0]+cos(t2)*R,q[1]+sin(t2)*R*.9,10);this.go(G,c,dt,K.v*(G.n?.86:1)*(1+.06*G.ph),this.lift(c,dt,0));if(random()<dt*26)fx.dust(c.x,c.y+8,2);
  if(G.n===0){if(!far)G.tu+=K.v*dt/K.R;if(G.tu>5||G.tm<=0){G.n=1;G.tm=K.close;const i=c.ids[floor(c.ids.length/2)]||0;this.warnAt(G,q[0],q[1],40,0);snd('servo')}}
  else if(G.tm<=0){G.n=2;G.tm=K.rest;G.open=K.rest;c.stuck=1;fx.shake(12);fx.stop(.08);snd('smash');snd('clank');for(const i of c.ids)if(G.on[i]&&random()<.7)fx.sparks(G.P[i][0],G.P[i][1]-20,random()*6,3);if(!me.over&&!(me.dash>0)&&!(me.jump>0)&&hypot(me.x-q[0],(me.y-q[1])/.9)<K.r+14)hurtHero(pw*1.3,q[0],q[1],0,null,1)}}
 else{G.open=max(G.open,.1);this.lie(G,dt,c);if(G.tm<=0)this.calm(G,.6)}},

// one after the other, in order. The window goes white, and then that piece fires
volley(G,dt,pw,{p,c}){const K=LR.volley;this.turn(c,dt,p.x,p.y,1);this.face(G,dt,0,1.4,4);if(G.n===0){this.go(G,c,dt,30,this.lift(c,dt,0));if(G.tm<=0){G.n=1;G.vk=0;G.kt=0;G.fq=[]}return}
 if(G.n===1){this.go(G,c,dt,26,this.lift(c,dt,0));G.kt-=dt;if(G.kt<=0&&G.vk<c.ids.length){G.kt=K.gap;const i=c.ids[G.vk++];G.lt[i]=K.lead;G.fq.push([i,K.lead]);snd('blip',900);if(G.vk===1)this.warnAt(G,G.P[i][0],G.P[i][1],30,1)}
  G.fq=G.fq.filter(q=>{if((q[1]-=dt)>0)return true;const i=q[0];if(!G.on[i]||G.P[i][2]<-6)return false;const[x0,y0]=G.P[i],a=atan2(p.y-y0,p.x-x0)+rr(-.04,.04),x=x0+cos(a)*22,y=y0+sin(a)*18;shot(x,y,a,205,pw*.42,1,{life:2,ghost:.12,b:.5,r:3});const s=S.shots[S.shots.length-1];s.D=max(40,hypot(p.x-x,p.y-y)*.8);s.n=0;s.z1=GUNZ;s.zf=s.z=20;fx.muzzle(x+cos(a)*5,y-20+sin(a)*4,a,0);snd('rifle');return false});
  if(G.vk>=c.ids.length&&!G.fq.length){if(G.left-->0){G.vk=0;G.kt=.3}else{G.n=2;G.tm=K.rest;c.stuck=1;G.open=K.rest}}return}
 this.lie(G,dt,c);if(G.tm<=0)this.calm(G,.6)},
roar(G,dt,pw,{p,c}){const me=S.p;if(!G.n){this.face(G,dt,0,.2,0);this.go(G,c,dt,10,this.lift(c,dt,0));if(G.tm<=0){G.n=1;G.tm=1.25;scream(.45,1,2);fx.shake(10);gust(c.x,c.y+10,90);this.fling(c.x,c.y,260);this.count(G,1);toast(G.ph>1?'It has lost count':'It is counting faster','boss')}}
 else{this.face(G,dt,1,1.8,34);this.turn(c,dt,p.x,p.y,4);this.go(G,c,dt,8,this.lift(c,dt,20));if(random()<dt*20)fx.dust(c.x+rr(-30,30),c.y+rr(-10,20),2);if(G.tm<=0){G.lm='';this.calm(G,.25)}}},
daze(G,dt,pw,{c}){this.lie(G,dt,c);c.a+=sin(G.at*9)*dt*1.6;G.open=max(G.open,.1);if(G.tm<=0)this.calm(G,.6)},
uses(G,e){return e.k==='rhead'?G.st!=='volley':G.st==='coil'||G.st==='volley'},
parried(G){fx.sparks(...(G.at_||[G.x,G.y]),random()*6,14);snd('clank');const q=G.ch.find(c=>c.id===G.pc);G.pc=0;if(q&&!q.lead){q.m=3;q.t=2.4;q.stuck=1;fx.shake(5);return}
 G.pos=(G.pos||0)+1;const big=G.pos>=PARRY.boss;if(big)G.pos=0;fx.shake(big?11:7);snd('growl');this.goto(G,'daze',big?LR.fall:1.9);G.open=big?LR.fall:1.9;G.ch[0].stuck=1;if(big)toast('The Long Row is off its line. Go for the head','boss');else fx.num(S.p.x,S.p.y-58,`Parry ${G.pos} of ${PARRY.boss}`,'#e9e6d8')},

// what came loose. It has no eyes, so it goes round you in a circle and throws itself at the noise. One at a time
strays(G,dt,pw,p,sp){const K=LR.stray;G.tok-=dt*sp;for(const c of G.ch.slice(1)){if(!G.ch.includes(c))continue;c.t-=dt;c.w-=dt;
  if(c.ids.length<2){const i=c.ids[0];this.go(G,c,dt,0,this.lift(c,dt,0));if(random()<dt*14)fx.sparks(c.x+rr(-9,9),c.y-20,random()*6,2);G.lt[i]=floor(c.t*9)&1?.1:0;if(c.t<=0){const e=partsOf(G).find(e=>e.part===i);if(e){e.hp=0;e.dead=1;G.hp-=G.mx*.05;this.bust(G,e,{alone:1});if(G.hp<=0){giantOpens(G);return}}}continue}
  if(c.m===1){c.a+=angDiff(atan2(p.y-c.y,p.x-c.x),c.a)*min(1,dt*(c.t>.15?9:1));this.go(G,c,dt,0,this.lift(c,dt,11));if(c.t<=0){c.m=2;c.t=K.go;c.hit=0;snd('whoosh')}}
  else if(c.m===2){const w=this.go(G,c,dt,K.dash,this.lift(c,dt,2,14));if(!c.hit){G.pc=c.id;const[x,y]=G.at_=[c.x+cos(c.a)*12,c.y+sin(c.a)*12],r=swat(G,p,pw*.95,q=>hypot(q.x-x,(q.y-y)*1.12)<K.r);G.pc=0;if(r){c.hit=1;if(r==='p')continue}}if(w||c.t<=0){c.m=3;c.t=K.rest;c.stuck=1;fx.dust(c.x,c.y+6,7);if(w)fx.shake(3)}}
  else if(c.m===3){this.go(G,c,dt,0,this.lift(c,dt,0));if(c.t<=0){c.m=0;c.stuck=0;c.w=rr(1.4,2.4)}}
  else{const a=atan2(c.y-p.y,c.x-p.x)+c.sd*.8,R=92+c.id%3*18;const[tx,ty]=this.away(G,c,dt,p.x+cos(a)*R,p.y+sin(a)*R*.85);this.turn(c,dt,tx,ty,3.6);c.a+=sin(G.at*4+c.id*2)*dt*2.4;if(this.go(G,c,dt,K.v*sp,this.lift(c,dt,0))&&!(c.esc>0)){c.esc=.7;c.sd*=-1}
   if(G.tok<=0&&c.w<=0&&!p.over&&hypot(p.x-c.x,p.y-c.y)<150&&!(G.st==='coil'&&G.n<2)&&!(G.st==='charge'&&G.n<2)){G.tok=K.gap;c.m=1;c.t=K.wind;c.gl=CUE.lead+.1;G.lt[c.ids[0]]=K.wind;snd('cue')}}if(c.gl>0)c.gl-=dt}},

crack(G,e){const[x,y,z]=G.P[e.part];fx.bits(x,y-z-14,[ROWP[0],ROWP[1],ROWP[2],'#fff'],14);fx.blood(x,y,random()*6,16,16);fx.stop(.04);fx.shake(3);snd('smash');for(let k=0;k<3;k++)gibs.push({x:x+rr(-6,6),y:y+2,z:z+rr(14,28),im:rowBit(k),vx:rr(-80,80),vy:rr(0,50),vz:rr(60,130),r:random()*6,vr:rr(-12,12),bit:1})},
bust(G,e,o={}){const i=e.part;if(!i)return;const[x,y,z]=G.P[i],c=this.chainOf(G,i),k=c.ids.indexOf(i),n=c.ids.length;G.on[i]=0;const front=c.ids.slice(0,k),rear=c.ids.slice(k+1);
 for(const m of[0,1])gibs.push({x:x+(m?5:-5),y:y+2,z:max(4,z)+16,im:rowOff(m?1:5,2),vx:rr(20,60)*(m?1:-1),vy:rr(-10,40),vz:rr(110,170),r:0,vr:rr(2,4)*(m?1:-1),big:1});
 fx.blood(x,y,random()*6.3,o.alone?40:80,z+16);fx.pool(x,y+3,16);fx.bits(x,y-z-16,ROWP,18);fx.blast(x,y-z-14,12);snd('boom');snd('snap');fx.shake(o.alone?6:11);
 if(rear.length){const d=this.off(c,k+1),q=this.along(c,d),j=max(0,floor((d-c.u)/4)+1),a=atan2(q[1]-y,q[0]-x)+PI;G.ch.push({id:G.nc++,ids:rear,x:q[0],y:q[1],z:q[2],a,vz:0,u:0,d:0,p:c.p.slice(j).map(v=>[...v]),stuck:rear.length<2?1:0,m:0,t:rear.length<2?LR.alone:0,w:rr(.9,1.6),sd:random()<.5?1:-1})}
 c.ids=front;if(!front.length&&!c.lead)G.ch=G.ch.filter(v=>v!==c);else if(!c.lead&&front.length===1){c.t=LR.alone;c.stuck=1;c.m=0}
 this.count(G);if(!o.alone){fx.slow(.5);fx.stop(.15);fx.punch(.06);scream(.6,1,1);scrap(x,y+6,12+e.lvl);if(random()<.4)S.items.push({k:'heal',x,y:y+12});if(random()<.22)dropItem(mkItem(e.lvl,.2),clamp(x,HY.x0,HY.x1),clamp(y+10,HY.y0,HY.y1));const w=S.time;if(w-(G.tt||-9)>3){G.tt=w;toast(rear.length>1?'It parts. What was behind keeps going':rear.length?'A piece left alone does not last':'One less','boss')}
  if(c.lead&&G.hp>0&&G.st!=='roar'&&!(G.st==='dive'&&G.n)&&S.time-(G.dz??-99)>LR.hurt){G.dz=S.time;this.goto(G,'daze',LR.down);G.open=LR.down;c.stuck=1;if(c.z>0||c.z<0)c.vz=0}}},
opens(G){G.mk=null;G.hot=0;G.dn=0;G.q=[];G.dk=0;G.up=0;for(const c of G.ch){c.stuck=0;c.vz=0}
 // it comes down where none of its own pieces lie in front of the core
 const h=G.ch[0];let m=-1e9;for(let x=HY.x0+22;x<=HY.x1-22;x+=17)for(let y=HY.y0+6;y<=HY.y1-52;y+=17){let d=74;for(let i=1;i<=LR.n;i++)if(G.on[i]&&G.P[i][2]>-14)d=min(d,hypot(G.P[i][0]-x,G.P[i][1]-y-50));const q=d*1.6-hypot(x-h.x,y-h.y)*.55;if(q>m){m=q;G.to=[x,y]}}},
// health is gone. The head comes down and opens, and the numbers go out from the far end, one by one
open(G,dt,pw,{c}){if(!G.dn){G.dn=1;G.from=[c.x,c.y,c.z,c.a];G.uu=0}if(G.uu<1){G.uu=min(1,G.uu+dt/.5);const u=G.uu*G.uu,[x,y,z,a]=G.from,px=c.x,py=c.y;c.a=a+angDiff(PI/2,a)*u;const nx=mix(x,G.to[0],u),ny=mix(y,G.to[1],u),v=hypot(nx-px,ny-py),h=c.a;if(v>.01){c.a=atan2(ny-py,nx-px);this.go(G,c,1,v,0);c.a=h}c.z=mix(z,0,u);if(G.uu>=1){c.a=PI/2;this.pound(G,c.x,c.y+20,0,{r:24,s:12,f:.08});gust(c.x,c.y+20,70)}}
 for(const q of G.ch.slice(1))if(abs(q.z)>.1)this.go(G,q,dt,0,this.lift(q,dt,0));G.open=1;G.jaw+=(1-G.jaw)*min(1,dt*6);G.rv*=1-min(1,dt*1.5);G.spin+=G.rv*dt;G.eye=max(0,.5+.4*sin(G.at*17)-max(0,6-G.tm)*.1);
 if((G.dk+=dt)>.16){G.dk=0;for(let i=LR.n;i>0;i--)if(G.on[i]&&G.nm[i]>=0){G.nm[i]=-1;fx.sparks(G.P[i][0],G.P[i][1]-20,random()*6,3);snd('blip',240+i*34);break}}
 if(G.tm<8&&!G.core){G.core=1;S.props.push({k:'core',x:c.x,y:c.y+48,g:G.id});hear(RADIO.core,6)}if(random()<dt*6){const i=floor(random()*(LR.n+1));if(G.on[i]&&G.P[i][2]>-8){const[x,y]=G.P[i];fx.sparks(x,y-22,-PI/2,5);if(random()<.3){fx.blast(x,y-16,9);snd('crack')}}}if(random()<dt*20)fx.blood(c.x+rr(-18,18),c.y+24,PI/2+rr(-1,1),2,8);
 if(!(doing?.k==='pull')&&G.tm<=0)giantDies(G)}
};
Object.assign(GIANTS.row,{
// every place it is at between two ticks: [x, y, z] for the head and each piece
look(G){const v=gMix(G,this.vec(G)),Q=[];for(let i=0;i<=LR.n;i++)Q.push(v.slice(3+i*3,6+i*3));return{jaw:v[0],spin:v[1],eye:v[2],Q}},
gaze(G){return[HW.cx,HY.cy-14]},lamp(G){const c=G.ch[0];return[c.x+cos(c.a)*25,c.y-c.z-27+sin(c.a)*25]},
// the whole hall fits, so that is what you see
frame(G){return[clamp((HW.cx-eye.x)*.72,70-VW/2,VW/2-70),clamp((HY.cy-4-eye.y)*.72,60-VH/2,VH/2-60)]},
// which way a piece lies on the screen: from the one behind it to the one in front of it
lie_(G,Q,c,k){const F=j=>flat_(Q[c.ids[j]]),n=c.ids.length,a=k>0?F(k-1):c.lead?flat_(Q[0]):null,b=k<n-1?F(k+1):null,m=F(k);if(a&&b)return atan2(a[1]-b[1],a[0]-b[0]);if(a)return atan2(a[1]-m[1],a[0]-m[0]);if(b)return atan2(m[1]-b[1],m[0]-b[0]);return c.a},
floor(G){const{Q}=this.look(G);
 for(const h of G.hl){const u=1-max(0,h.t-4.5)/2.5;g.globalAlpha=.85*u;oval(h.x,h.y+1,21,12,'#0b0a08',1);g.globalAlpha=.7*u;for(let i=0;i<16;i++){const a=i/16*6.283,r=1+rnd(i,h.x|0,3)*.28,X=h.x+cos(a)*21*r,Y=h.y+1+sin(a)*12*r,s=3+floor(rnd(i,h.y|0,4)*4);box(INK,X-s/2-1,Y-s/2-1,s+2,s+1);box(ZONES[S.zone].rock[i%2],X-s/2,Y-s/2-1,s,s-1)}g.globalAlpha=1}
 // where it is about to come up: the floor lifts and splits from the middle
 if(G.mk){const[x,y,u]=G.mk,j=still?0:floor(clock*24)&1;g.globalAlpha=.35+.5*u;oval(x,y,8+22*u,5+12*u,'#0b0a08',1);g.globalAlpha=1;for(let i=0;i<9;i++){const a=i/9*6.283+rnd(i,5,x|0)*.5,L=(10+rnd(i,6,y|0)*22)*(.35+.65*u);let X=x,Y=y;for(let d=0;d<L+8*u;d+=3){X=x+cos(a+sin(d*.4+i)*.25)*(d+6*u);Y=y+sin(a+sin(d*.4+i)*.25)*(d+6*u)*.62;box(INK,X-1,Y-1,d<L*.5?4:3,2)}const q=(8+18*u)*(1+(i%3)*.12),A=x+cos(a+.3)*q,B=y+sin(a+.3)*q*.62-u*5-(i+j&1);box(INK,A-4,B-3,8,7);box(ZONES[S.zone].rock[i%2],A-3,B-3,6,5);box(ZONES[S.zone].rock[1],A-3,B-3,6,1)}}
 for(let i=LR.n;i>=0;i--){if(!G.on[i])continue;const[x,y,z]=Q[i];if(z<-8)continue;const k=clamp(1-z/150,.25,1);g.globalAlpha=.5*k;oval(x,y+4,(i?23:30)*(1.15-.25*k),(i?13:17)*(1.15-.25*k),INK,1);g.globalAlpha=1}},
layers(G){const{jaw,spin,eye:lamp_,Q}=this.look(G),L=[],E={};for(const e of partsOf(G))E[e.part]=e;if(!bare)rowN++;
 // one piece, kept on a shelf: it is lit again when its picture has changed, or now and then for the lamps it passes
 const put=(n,e,q,R,U,D_,k,draw,every_)=>{const[x,y,z]=[round(q[0]),round(q[1]),q[2]],j=!still&&e?.fl>0?floor(clock*40)&1?1:-1:0,Y=round(y-z),cutAt=z<-2?y+7:0;L.push([y+(z>40?8:0),()=>{const me=S.p,a0=g.globalAlpha,f=()=>{if(!me.over&&doing?.k!=='held'&&me.y<y-5&&me.y>Y-(n?42:58)&&abs(me.x-x)<(n?21:30))g.globalAlpha=.5;const K=rowShelf[n]||(rowShelf[n]={c:onChip(R*2,U+D_),k:'',r:R});if(fine&&!k.endsWith('f'))k+='f';
  if(!bare&&!(e?.fl>0)&&K.k===k&&(rowN+n)%every_)g.drawImage(K.c,x-R,Y-U),towerPut(K.c,0,0,R*2,U+D_,x-R,Y-U),plateShow(K,x-R,Y-U);
  else{lit(x+j,Y,()=>{g.translate(x+j,Y);draw()},0,R,U,{ly:y},D_);if(!bare){const v=K.c.getContext('2d');v.clearRect(0,0,R*2,U+D_);v.drawImage(lay,LX-R,LY-U,R*2,U+D_,0,0,R*2,U+D_);plateKeep(K,R,U,R*2,U+D_);K.k=e?.fl>0?'':k}}
  if(e?.fl>0&&!bare){g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=.35;g.drawImage(lay,LX-R,LY-U,R*2,U+D_,x+j-R,Y-U,R*2,U+D_);g.restore()}g.globalAlpha=a0};
  if(cutAt){const w=new Path2D;w.rect(x-R-4,Y-U-60,R*2+8,cutAt-(Y-U-60));w.ellipse(x,cutAt,R+2,6,0,0,7);within(w,f)}else f()}])};
 for(const c of G.ch)c.ids.forEach((i,k)=>{if(Q[i][2]<-40&&c.lead||!G.on[i])return;const A=round(this.lie_(G,Q,c,k)/(PI/16)),a=A*PI/16,e=E[i],q=e?.crk||0,n=c.ids.length,front=!c.lead&&k===0,rear=k===n-1&&(i!==LR.n),wk=Q[i][2]>8?0:c.d/26+k*1.7,st=(c.sp||0)>170?8:20,s=floor(((wk/6.283)%1+1)%1*st),th=s/st*6.283,bob=still||Q[i][2]>8?0:abs(sin(wk))*2.2,on=G.lt[i]>0?2:G.nm[i]>0?1:0,num=max(0,G.nm[i]);
  put(i,e,[Q[i][0],Q[i][1],Q[i][2]+bob],54,72,39,[A,q,th.toFixed(1),on,num,front?1:0,rear?1:0].join(),()=>{const F=rowAt(a),far_=cos(a)>0?-1:1,arm=m=>rowArm(F,m,sin(th+(m>0?PI:0)),max(0,cos(th+(m>0?PI:0))),0);arm(far_);rowBody(a,q,i*3,front?1:0,rear?1:0);rowLens(a,on);if(q<2)rowNumber(...rowWin(a),num,on);arm(-far_)},7)});
 {const c=G.ch[0],z=Q[0][2],va=abs(c.vz)>24?atan2(sin(c.a)*150-c.vz,cos(c.a)*150):c.a,A=round(va/(PI/16)),a=A*PI/16,sp=round(spin*7),j=round(jaw*8);if(z>-44)put(0,E[0],[Q[0][0],Q[0][1]+.5,z],74,92,32,[A,sp,j,round(lamp_*4)].join(),()=>rowHead(a,sp/7,j/8,lamp_,40),5)}
 if(G.gl>0&&!bare)for(const q of[G.gx,G.g2])if(q)glints.push([q[0],q[1]-q[2],G.gl,G.gc]);if(!bare)for(const c of G.ch)if(c.gl>0)glints.push([c.x,c.y-c.z-34,c.gl,G.gc]);return L},
draw(G){for(const q of this.layers(G).sort((a,b)=>a[0]-b[0]))q[1]()},
secs(G){const E={};for(const e of partsOf(G))E[e.part]=e;let s='';for(let i=1;i<=LR.n;i++)s+=!G.on[i]?'x':S.time-(E[i]?.hc??-9)<.16?'h':''+(E[i]?.crk||0);return'Row '+s},
// it all lies where it stopped
burst(G){const{Q}=this.look(G);for(const c of G.ch)c.ids.forEach((i,k)=>{if(Q[i][2]<-14)return;const A=((round(this.lie_(G,Q,c,k)/(PI/8))%16)+16)%16,q=1+(i&1);gibs.push({x:Q[i][0]+rr(-3,3),y:Q[i][1],z:14,im:rowOff(A,q),vx:rr(-26,26),vy:rr(-18,18),vz:rr(50,120),r:0,vr:rr(-.5,.5),big:1});fx.blast(Q[i][0],Q[i][1]-16,rr(12,20));fx.blood(Q[i][0],Q[i][1],random()*6.3,26,12);fx.pool(Q[i][0],Q[i][1]+3,13)});
 gibs.push({x:G.x,y:G.y,z:16,im:giantPic('rowhd',150,130,()=>{g.translate(0,-36);rowHead(PI/2,.4,1,0,40)}),vx:0,vy:6,vz:70,r:0,vr:rr(-.25,.25),big:1});for(let k=0;k<8;k++)gibs.push({x:G.x+rr(-26,26),y:G.y+rr(0,20),z:rr(10,40),im:rowBit(k),vx:rr(-140,140),vy:rr(-20,90),vz:rr(90,190),r:random()*6,vr:rr(-12,12),bit:1});fx.blood(G.x,G.y+24,PI/2,120,30);fx.pool(G.x,G.y+34,34)}});
const rowShelf=[];let rowN=0;
const rowOff=(A,q)=>giantPic('rowoff'+A+'.'+q,72,64,()=>{g.translate(0,-10);rowBody(A*PI/8,q,A)});
const rowBit=k=>giantPic('rbit'+k%4,18,14,()=>slabOf([[[-8,-11],[3,-13],[8,-4],[-3,-1]],[[-7,-8],[6,-12],[7,-3],[-6,-2]],[[-5,-12],[5,-11],[8,-6],[-2,-1],[-8,-5]],[[-8,-6],[0,-12],[7,-8],[2,-2]]][k%4],ROWP,{s:k}));
