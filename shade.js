// ===== SHADING: every machine is drawn on its own small layer, then each pixel is lit from the lamps, blasts and sparks around it =====
// The outline splits a machine into plates. Each plate is treated as a rounded surface, so one side catches the light and the other falls dark.
const LW=230,LH=190,LX=115,LY=150,lay=desk(LW,LH),lg=lay.getContext('2d'),nX=new Float32Array(LW*LH),nY=new Float32Array(LW*LH),mask=new Uint8Array(LW*LH),INKN_=0x101615; // the outline colour, as the canvas stores it
const GLOWS=new Set;for(const k in MECH)for(const c of[MECH[k].eye,coreOf(MECH[k].eye),...(MECH[k].bl?RAMP[MECH[k].bl].slice(0,2):[])])if(c)GLOWS.add(parseInt(c.slice(1),16));
// your eye makes its own light and your joints can glow, whatever colour you gave them
const GLOW0=[...GLOWS];function ownLight(eye,jnt){const n=c=>parseInt(c.slice(1),16);GLOWS.clear();for(const v of GLOW0)GLOWS.add(v);if(eye)for(const c of eye.slice(0,2)){GLOWS.add(n(c));EYEC.add(n(c))}JOINTED.clear();for(const v of JOINT0)JOINTED.add(v);if(jnt)for(const c of jnt.slice(0,3))JOINTED.add(n(c))}
const JOINTED=new Set;for(const r of['joint','flesh',...Object.values(MECH).map(m=>m.jt)])for(const c of(RAMP[r]||[]).slice(0,3))JOINTED.add(parseInt(c.slice(1),16));const JOINT0=[...JOINTED];
let studio=0;                            // a picture for a menu: one lamp in front, up and to the left, wherever you are
let lampsNow=[];                         // lamps burning this frame, with their strength
// trueTone: a machine drawn in its own colours whatever the lamps' tint (the council keeps its white and black under the Table's gold light)
let trueTone=0;
function lightsFor(x,y,self){const L=[],add=(lx,ly,r,I,c,z=.5,a=1)=>{if(trueTone){const m=(c[0]+c[1]+c[2])/3;c=[m*.96,m,m*1.07]}const dx=lx-x,dy=ly-y,d=hypot(dx,dy);if(d>=r)return;const i=I*(1-d/r)**1.2;if(i<.05)return;const n=hypot(dx,dy*1.1,z*40)||1;L.push({x:dx/n,y:dy*1.1/n,z:z*40/n,i:i*a,w:i,c})};if(studio){add(x-30,y-26,400,.98,[1.03,1,.94],1);return L}
  for(const[l,a]of lampsNow)if(hypot(l.x-x,l.y-y)<l.r&&(l.path||lampLight(l))&&l.path&&(tall||lightOn(l.path,x,y)))l.k==='sky'?add(l.x,l.y-8,l.r*1.15,.8,lampC(l).split(',').map(v=>v/200),1.1,a):add(l.x,l.y-14,l.r*1.15,1.5,lampC(l).split(',').map(v=>v/200),.45,a);
 for(const b of blasts)add(b.x,b.y-8,b.r*3.6,2.4,[1.35,.95,.55]);
 for(const c of clashes)add(c.x,c.y,[70,110,170][c.n],2*clashLight(c),[1.3,1.02,.7],.35);
 for(const q of flashL)add(q.x,q.y,q.r*2.2,1.8,[1.3,1,.65]);
 for(const b of bolts)for(const q of b.P){const own=typeof q==='number',o=own?S.p:q;add(o.x+(own?cos(S.p.face)*14:0),o.y+4,84,1.5*min(1,b.t*7),b.c?[1.5,1.05,.65]:volt().light,.3)}
 for(const o of S.dev||[])if(o.k==='well')add(o.x,o.y,110,1.5,volt().light);else if(o.k==='field')add(o.x,o.y,o.R*1.8,.9,volt().light);else if(o.k==='gun'&&o.hot>0)add(o.x,o.y,70,1.4,[1.3,1,.65]);else if(o.k==='burn'&&o.P.length){const q=o.P[o.P.length-1];add(q[0],q[1],50,1,volt().light)}
 for(const j of S.jets)add(j.x,j.y,70,1.5,[.7,1,1.4]);for(const c of S.clouds)add(c.x,c.y,c.r*1.8,.9,c.foe?[.7,1,1.4]:volt().light);
 for(const s of S.shots)add(s.x,s.y-GUNZ,34,.9,[1.3,.85,.5]);
 for(const o of S.props)if(!o.done)add(o.x,o.y-8,o.k==='depot'?80:46,.7,[.8,1.1,.85]);
 if(!self){const p=S.p,a=abs(angDiff(atan2(y-p.y,x-p.x),p.face)),u=clamp((.8-a)/.45,0,1);add(p.x,p.y-12,90+100*u,.55+.7*u,[1.02,1,.94],.4)}
 else add(x,y-10,190,1.25,[1.02,1,.94],.4); // your own headlamp spills back on you from just above and in front, as strongly as it lights a machine right in front of you, so your mech isn't left dim beside them
 return L.sort((a,b)=>b.w-a.w).slice(0,4)}
// The shadow on the floor is the machine's own outline laid down away from the light, so it can't be in a different pose.
// Seen from the front or back, one foot is nearer than the other: each leg's shadow starts at its own foot and joins the body's at the hip.
const fall=mk(LW,LH),cg=fall.getContext('2d');cg.imageSmoothingEnabled=false;
const castDir=(x,y,lx,ly,k=.8)=>{const a=atan2(y-ly,x-lx),s=sin(a)*k*1.08;return[cos(a)*k,abs(s)<.28?(s<0?-.28:.28):s]};
let castW=[];
function throwCast(G,x,y,c,x0,y0,w,h){const[vx,vy]=c.v,B=LY+c.gy-y,F=c.feet,M=B-(F&&!F.side?F.mid:0),x1=x0+w,y1=y0+h,tall=B-y0,hip=F?round(B-(c.air||0)-F.hip):y1;
 const held=F&&!F.side?castW.map(([wx,wy,a])=>{const X=LX+round(wx)-x,Y=LY+round(wy)-y,e=X+cos(a)*30;return{l:floor(min(X,e)-6),r:ceil(max(X,e)+6),t:Y+2,h:M-Y}}).filter(q=>q.h>2):[]; // weapons pointing out at you: they float at hand height
 const bx=max(0,floor(x0+min(0,tall*vx))),bw=min(LW,ceil(x1+max(0,tall*vx)))-bx,by=max(0,floor(min(y0+10,B-8,B+tall*vy-2))),bh=min(LH,ceil(max(B+12,B+tall*vy+4)))-by; // only as much floor as the shadow can reach
 cg.setTransform(1,0,0,1,0,0);cg.globalCompositeOperation='source-over';cg.clearRect(bx,by,bw,bh);
 const put=(a,b,p,q,n=0)=>{const W=held[n];if(W&&W.l<p&&W.r>a&&W.t<q){put(a,b,p,min(q,W.t),n+1);put(a,max(b,W.t),min(p,W.l),q,n+1);put(max(a,W.r),max(b,W.t),p,q,n+1);return}raw(a,b,p,q)},raw=(a,b,p,q)=>{const l=max(a,x0),t=max(b,y0),W=min(p,x1)-l,H_=min(q,y1)-t;if(W>0&&H_>0)cg.drawImage(lay,l,t,W,H_,l,t,W,H_)},flat=()=>cg.setTransform(1,0,-vx,-vy,M*vx,M*(1+vy));
 if(!F||F.side||!F.legs.length){flat();put(0,0,LW,M+2)}
 else{const W_=ceil(max(...F.legs.map(l=>abs(l.x)))+F.w/2+3);flat();put(0,0,LW,hip+1);put(0,hip,LX-W_,M+2);put(LX+W_,hip,LW,M+2);for(const q of held){cg.setTransform(1,0,0,1,q.h*vx,q.h*(1+vy));raw(q.l,q.t,q.r,LH)}
  for(const l of F.legs){const g_=B-l.g,h=l.h+(c.air||0),yf=max(g_-h,hip+3),Yf=g_+h*vy,Yh=M+(M-hip)*vy,d=(Yh-Yf)/(hip-yf),q=((M-hip)*vx-h*vx)/(hip-yf);cg.setTransform(1,0,q,d,(M-hip)*vx-q*hip,Yh-d*hip);l.x<0?put(LX-W_,hip-1,LX,yf+3):put(LX,hip-1,LX+W_,yf+3)}}
 cg.setTransform(1,0,0,1,0,0);cg.globalCompositeOperation='source-atop';cg.fillStyle='#080906';cg.fillRect(bx,by,bw,bh);
 castBox=[bx,by,bw,bh,.46];G.globalAlpha=.46;G.drawImage(fall,bx,by,bw,bh,x-LX+bx,y-LY+by,bw,bh);G.globalAlpha=1}
// a dark patch under each foot. It shrinks as the foot comes up
function underfoot(x,gy,F,air,w){const a=max(0,1-air/40);g.globalAlpha=(F?.12:.34)*a;disk2(x,gy-(F?.mid||0),w/2);if(F)for(const l of F.legs){const u=max(0,1-(l.h+air)/9);if(u<=0)continue;g.globalAlpha=.42*u;disk2(x+l.x,gy-l.g,(F.w/2+3)*(.55+.45*u))}g.globalAlpha=1}
const disk2=(x,y,r)=>{g.fillStyle=INK;const h=max(1,round(r*.36));for(let j=-h;j<=h;j++){const w=r*sqrt(max(0,1-(j/(h+.6))**2));g.fillRect(round(x-w),round(y+j),max(1,round(w*2)),1)}};
// draw = paints the machine at world position. R = how far to the side it can reach. c = where and which way its shadow falls
// bright plate under a strong lamp rolls off towards white and keeps its shape
const TONE=Uint8ClampedArray.from({length:512},(_,v)=>v<168?v:168+76*(1-Math.exp((168-v)/95)));
let veil=1; // how solid the next thing is
// ===== THRIFT: when a frame takes too long, machines that only walk or stand are painted and lit every second frame. In between, the last picture moves along with them, so they still glide =====
// 0 = everything fresh every frame, 1 = every second frame for those that aren't fighting, 2 = for all of them, and every third for the ones far off
let thrift=0,keepFor=null,castBox=null;const shotOf=new WeakMap,pace={n:0,t:0,slow:0,ms:0,good:0};
// It reacts quickly: it looks at the last 0.6 seconds, and a fifth of the frames running late is enough to step up
const THRIFT={win:600,min:12,late:.2,crowd:14}; // crowd = this many awake machines on the screen turns the first step on at once, before frames start to drop
function gaugeFrame(gap,ms){if(gap>250||paused||freeze>0||cut)return;pace.n++;pace.t+=gap;pace.ms+=ms;if(gap>20.5)pace.slow++;if(pace.t<THRIFT.win||pace.n<THRIFT.min)return;const late=pace.slow/pace.n,m=pace.ms/pace.n;pace.n=pace.t=pace.slow=pace.ms=0;
 if(late>THRIFT.late){pace.good=0;if(thrift<2)thrift++}else if(thrift&&late<.03&&m<5.5&&++pace.good>14){pace.good=0;thrift--}}
const roomy=(c,w,h)=>c&&c.width>=w&&c.height>=h?c:sheet(ceil(w/32)*32,ceil(h/32)*32,2),keepIt=(c,im,x,y,w,h)=>{c=roomy(c,w,h);c.getContext('2d',SOFT).putImageData(im.dots(),-x,-y,x,y,w,h);return c};
// true = it is on the screen already. busy = it is in the middle of something you have to read
let crowdAt=-1,crowdT=0;const thriftNow=()=>{if(crowdAt!==tick){crowdAt=tick;let n=0;const x0=cam.x-20,y0=cam.y-20,x1=cam.x+VW+20,y1=cam.y+VH+20;for(const e of S.E)if(!e.dead&&e.st!=='idle'&&e.x>x0&&e.x<x1&&e.y>y0&&e.y<y1)n++;crowdT=n>=THRIFT.crowd?1:0}return max(thrift,crowdT)};
function thrifty(e,busy,x,y,show){const th=thriftNow();if(!th||cut||rip||freeze>0||paused||e.fl>0||busy&&th<2||FOES[e.k].boss&&th<2){shotOf.delete(e);return false}
 let q=shotOf.get(e);if(!q)shotOf.set(e,q={at:tick,ok:0});const far=th>1&&!busy&&hypot(e.x-S.p.x,e.y-S.p.y)>110?3:2;if(q.ok&&tick-q.at<far){laidAgain(q,x,y);return true}
 q.at=tick;q.ok=0;keepFor=q;try{show()}finally{keepFor=null}return true}
function laidAgain(q,x,y){const X=x-LX,Y=y-LY;if(q.c){g.globalAlpha=q.c[4];g.drawImage(q.sh,0,0,q.c[2],q.c[3],X+q.c[0],Y+q.c[1],q.c[2],q.c[3])}g.globalAlpha=q.v;g.drawImage(q.im,0,0,q.w,q.h,X+q.x,Y+q.y,q.w,q.h);g.globalAlpha=1;if(towerOn)towerPut(q.im,0,0,q.w,q.h,X+q.x,Y+q.y);if(!tall)standPut(q.im,0,0,q.w,q.h,X+q.x,Y+q.y,x,y,q.v)}
// A machine is painted, measured and lit right in the layer's own memory. used = the box the last one painted in: only that has to be wiped for the next
const layP=lay.px,LIT=new Float64Array(28);let used=[0,0,0,0];
function lit(x,y,draw,self,R=62,H_=100,c,D_=40){x=round(x);y=round(y);const G=g,[ul,ut,ur,ub]=used;let x0=max(0,LX-R),x1=min(LW,LX+R),y0=max(0,LY-H_),y1=min(LH,LY+D_),w=x1-x0,h=y1-y0;const even=x0+y0;
 for(let j=ut;j<ub;j++)layP.fill(0,j*LW+ul,j*LW+ur);const old=[lay.l,lay.t,lay.r,lay.b];lay.l=LW;lay.t=LH;lay.r=lay.b=0;
 Object.assign(lg,{l:0,t:0,r:LW,bt:LH,hole:null});lg.setTransform(1,0,0,1,0,0);lg.globalAlpha=1;lg.imageSmoothingEnabled=false;lg.translate(LX-x,LY-y);g=lg;castW=[];try{draw()}finally{g=G}
 used=lay.r>lay.l&&lay.b>lay.t?[lay.l,lay.t,lay.r,lay.b]:[0,0,0,0];lay.mark(...old);if(ur>ul)lay.mark(ul,ut,ur,ub);
 if(bare){G.drawImage(lay,x0,y0,w,h,x-LX+x0,y-LY+y0,w,h);if(self)takeEcho(x0,y0,w,h,x,y);return}
 // only the box that has paint in it gets lit and casts a shadow: most of the layer is empty
 const px=layP,N=LW,X0=max(x0,used[0]),X1=min(x1,used[2]),Y0=max(y0,used[1]),Y1=min(y1,used[3]);let l=X1,r=-1,t=-1,b=-1;
 for(let j=Y0;j<Y1;j++){const o=j*N;let i=X0;while(i<X1&&!px[o+i])i++;if(i===X1)continue;if(t<0)t=j;b=j;if(i<l)l=i;let k=X1-1;while(k>r&&!px[o+k])k--;if(k>r)r=k}if(t<0)return;x0=l;y0=t;w=r-l+1;h=b-t+1;x1=x0+w;y1=y0+h;
 castBox=null;G.save();if(c?.beast)beastShadow(x,y,c.beast.im,c.v,c.air||0,c.gy);else if(c?.v)throwCast(G,x,y,c,x0,y0,w,h);const ls=lightsFor(x,(c?.ly??y)-14,self),nl=ls.length;
 // which pixels are plate, and which way each one faces: across its own stretch of plate, side to side and top to bottom
 for(let j=t;j<=b;j++)for(let i=l,s=-1,o=j*N;i<=r+1;i++){const v=i<=r?px[o+i]:0,on=v>>>24>200&&(v&0xffffff)!==INKN_;if(i<=r)mask[o+i]=on?1:0;if(on){if(s<0)s=i}else if(s>=0){const n=i-s,m=min(1,.45+n*.09);if(n<2)nX[o+s]=0;else for(let k=s;k<i;k++)nX[o+k]=((k-s)/(n-1)*2-1)*m;s=-1}}
 for(let i=l;i<=r;i++)for(let j=t,s=-1;j<=b+1;j++){if(j<=b&&mask[j*N+i]){if(s<0)s=j}else if(s>=0){const n=j-s,m=min(.8,.35+n*.05);if(n<2)nY[s*N+i]=0;else for(let k=s;k<j;k++)nY[k*N+i]=((k-s)/(n-1)*2-1)*m;s=-1}}
 for(let u=0;u<nl;u++){const q=ls[u],k=u*7;LIT[k]=q.x;LIT[k+1]=q.y;LIT[k+2]=q.z;LIT[k+3]=q.i*1.15;LIT[k+4]=q.c[0]*.62;LIT[k+5]=q.c[1]*.62;LIT[k+6]=q.c[2]*.62}
 const glow=self&&surge>0,e7=nl*7;for(let j=t;j<=b;j++)for(let i=l,n=j*N+l;i<=r;i++,n++){if(!mask[n])continue;const v=px[n],a=v&255,b=v>>8&255,c=v>>16&255,id=a<<16|b<<8|c;if(GLOWS.has(id)){if(EYEG.on&&!bare&&(EYEC.has(id)||BEAMC.has(id)))eyeQ.push(n,v);continue}if(a>222&&b>220&&c>205)continue; // hit flashes and lenses make their own light
  let A=a,B=b,C_=c;if(glow&&JOINTED.has(id)){const k=min(1,surge*2.2);A=round(mix(a,232,k));B=round(mix(b,56,k));C_=round(mix(c,38,k));if(surge>.12){px[n]=(v&0xff000000|C_<<16|B<<8|A)>>>0;continue}}
  const nx=nX[n],ny=nY[n],nz=sqrt(max(.05,1-nx*nx*.8-ny*ny*.8)),di=(i+j-even)&1?.18:-.18;let R_=trueTone?.74:.56,G_=trueTone?.76:.575,B_=trueTone?.8:.61;for(let q=0;q<e7;q+=7){const k=nx*LIT[q]+ny*LIT[q+1]+nz*LIT[q+2];if(k<=.04)continue;const v=ceil(min(1.7,k*LIT[q+3])*5+di)/5;R_+=v*LIT[q+4];G_+=v*LIT[q+5];B_+=v*LIT[q+6]} // five steps of light, with a dithered edge
  const up=max(0,38-(a*R_*.3+b*G_*.59+c*B_*.11)); // plate never sinks to the black of its own outline, or a dark leg is gone in a dark room
  px[n]=(v&0xff000000|TONE[c*min(1.75,B_)+up|0]<<16|TONE[b*min(1.75,G_)+up|0]<<8|TONE[a*min(1.75,R_)+up|0])>>>0}
 if(eyeQ.length){{const R4=BLADEG.r,X0=max(0,x0-R4),Y0=max(0,y0-R4),X1=min(LW,x0+w+R4),Y1=min(LH,y0+h+R4);for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++)if(x<x0||y<y0||x>=x0+w||y>=y0+h)px[y*N+x]=0} // the border the halo grows into still holds whatever the last sprite left there: clear it first
  eyeHalo(px,N);x0=max(0,x0-BLADEG.r);y0=max(0,y0-BLADEG.r);w=min(LW-x0,w+2*BLADEG.r);h=min(LH-y0,h+2*BLADEG.r);eyeQ.length=0}
 lay.ver++;if(keepFor){const q=keepFor;q.im=keepIt(q.im,lay,x0,y0,w,h);q.x=x0;q.y=y0;q.w=w;q.h=h;q.v=veil;q.c=castBox;if(castBox)q.sh=keepIt(q.sh,fall,castBox[0],castBox[1],castBox[2],castBox[3]);q.ok=1}
 if(veil<1)G.globalAlpha=veil;G.drawImage(lay,x0,y0,w,h,x-LX+x0,y-LY+y0,w,h);G.restore();if(towerOn)towerPut(lay,x0,y0,w,h,x-LX+x0,y-LY+y0);if(!tall)standPut(lay,x0,y0,w,h,x-LX+x0,y-LY+y0,x,y,veil);if(self)takeEcho(x0,y0,w,h,x,y)}

// ---- eyes glow a little: a soft ring of their own colour round every eye pixel, stronger next to it. Drawn into the lit layer, so it moves and fades with the sprite ----
const EYEG={on:1,r:1,near:.25,far:0},BLADEG={r:1,near:.34,far:0,mid:0,edge:0},eyeQ=[];
// the colours of beam blades (bRed, bTeal and the like): these glow the way eyes do, a hot core in the blade and one soft ring round it, so the blade keeps its shape
const EYEC=new Set;for(const k in MECH)for(const c of[MECH[k].eye,coreOf(MECH[k].eye)])if(c)EYEC.add(parseInt(c.slice(1),16));
const BEAMC=new Set; // filled by art.js with the colours that only beam blades are drawn in, so trim of the same colour doesn't glow
function eyeHalo(px,N){const Q=eyeQ,seen=new Set;for(let q=0;q<Q.length;q+=2)seen.add(Q[q]);
 for(let q=0;q<Q.length;q+=2){const n=Q[q],v=Q[q+1],R=v&255,G=v>>8&255,B=v>>16&255,X=n%N,Y=(n-X)/N;
  const id=R<<16|G<<8|B,beam=BEAMC.has(id),Rr=beam?BLADEG.r:EYEG.r;
  for(let j=-Rr;j<=Rr;j++)for(let i=-Rr;i<=Rr;i++){const d=abs(i)+abs(j);if(!d||d>Rr)continue;const x=X+i,y=Y+j;if(x<0||y<0||x>=N||y>=LH)continue;const m=y*N+x;if(seen.has(m))continue;
   const k=beam?(d===1?BLADEG.near:d===2?BLADEG.mid:d===3?BLADEG.far:BLADEG.edge):(d===1?EYEG.near:EYEG.far),u=px[m],A=u>>>24;
   if(A>8){const r=u&255,g_=u>>8&255,b=u>>16&255,q_=k;px[m]=(0xff000000|round(mix(b,B,q_))<<16|round(mix(g_,G,q_))<<8|round(mix(r,R,q_)))>>>0}
   else if(beam||d===1||((x+y)&1)){const o_=round(255*k*.9);if(o_>A)px[m]=(o_<<24|B<<16|G<<8|R)>>>0}}}}
