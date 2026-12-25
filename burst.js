// ===== BURST: whatever breaks flies apart into the very pixels it was drawn with =====
// A piece of the map that has been on the screen is never painted over. It gets a new picture instead, so no browser can go on showing the old one.
const SOFT={willReadFrequently:true},CRUMBS=1300;
let crumbs=[],broken=[]; // crumbs = pixels in the air, broken = tiles that went since the last picture
const inkC=new Map,inkFor=v=>{let c=inkC.get(v);if(!c){if(inkC.size>3000)inkC.clear();inkC.set(v,c='#'+(v+0x1000000).toString(16).slice(1))}return c};
function newPiece(i,keep){const a=chunks[i],b=bumps[i],[c,n]=[0,0].map(()=>{const q=mk(C*T,C*T).getContext('2d',SOFT);q.imageSmoothingEnabled=false;return q});if(keep&&a){c.drawImage(a,0,0);n.drawImage(b,0,0)}chunks[i]=c.canvas;bumps[i]=n.canvas;return[c,n]}
function drawChunk(i){const cx=i%CW,cy=floor(i/CW),[c,n]=newPiece(i);n.fillStyle=FLAT_;n.fillRect(0,0,C*T,C*T);
 for(let y=0;y<C;y++)for(let x=0;x<C;x++)if(cx*C+x<W&&cy*C+y<H)drawTile(c,n,cx*C+x,cy*C+y,x*T,y*T);emboss(c,n,C*T,C*T)}
function patchTiles(){if(!dirtyT.size){broken=[];return}const work=new Map;for(const t of dirtyT){const x=t%W,y=(t-x)/W,i=floor(y/C)*CW+floor(x/C);if(dirty.has(i)||!chunks[i])continue;const l=work.get(i);l?l.push([x,y]):work.set(i,[[x,y]])}dirtyT.clear();const gone=broken;broken=[];
 for(const[i,l]of work){const old=chunks[i],cx=i%CW,cy=floor(i/CW),[c,n]=newPiece(i,1);
  for(const[x,y]of l){const X=(x-cx*C)*T,Y=(y-cy*C)*T;for(const k of[c,n]){k.save();k.beginPath();k.rect(X,Y,T,T);k.clip()}c.clearRect(X,Y,T,T);n.fillStyle=FLAT_;n.fillRect(X,Y,T,T);drawTile(c,n,x,y,X,Y);c.restore();n.restore();emboss(c,n,T,T,X,Y)}
  for(const b of gone)if(floor(b.y/C)*CW+floor(b.x/C)===i)flyApart(b,old.getContext('2d'),c,(b.x-cx*C)*T,(b.y-cy*C)*T)}}
// Every pixel that is not there any more leaves from exactly where it was. The thing comes apart in a handful of lumps, and the lumps fall to bits when they land.
// The first few tiles go in small pixels, a big collapse in chunkier ones
function flyApart(b,A,B,X,Y){const p=A.getImageData(X,Y,T,T).data,q=B.getImageData(X,Y,T,T).data,s=b.n<8?2:b.n<20?4:8,big=s>2?3:2,L=Array.from({length:7},()=>{const x=random()*T,y=random()*T,a=b.a+rr(-1.5,1.5),v=rr(25,150);return{x,y,vx:(cos(a)*v+(x-8)*rr(5,13))*b.f,vy:(sin(a)*v*.8+(y-8)*rr(3,8))*b.f,vz:rr(35,205)*(.65+.35*b.f)}});scar(b.x*T+8,b.y*T+8);
 for(let j=0;j<T;j+=s)for(let i=0;i<T;i+=s){const o=((j+(s>>1))*T+i+(s>>1))*4;if(abs(p[o]-q[o])+abs(p[o+1]-q[o+1])+abs(p[o+2]-q[o+2])<16||p[o]+p[o+1]+p[o+2]<105&&random()<.45)continue;
  let l=L[0],d=1e9;for(const k of L){const e=(k.x-i)**2+(k.y-j)**2;if(e<d){d=e;l=k}}crumb(b.x*T+i,b.y*T+j,b.y*T+j+random()*(T-j),l.vx+rr(-14,14),l.vy+rr(-12,12),l.vz+rr(-18,18),pale(p[o],p[o+1],p[o+2]),big)}}
// in the air the pieces catch the light
const pale=(r,g_,b)=>min(255,r*1.22+14)<<16|min(255,g_*1.22+14)<<8|min(255,b*1.22+12);
// the spot where something stood: scorched, with its own splinters in it
function scar(x,y){jg.fillStyle=INK;for(let k=0;k<5;k++){jg.globalAlpha=rr(.1,.2);const w=rr(4,13)|0,h=rr(2,7)|0;jg.fillRect(round(x+rr(-7,7)-w/2),round(y+rr(-6,7)-h/2),w,h)}jg.globalAlpha=.6;for(let k=0;k<7;k++)jg.fillRect(round(x+rr(-8,7)),round(y+rr(-7,8)),random()<.4?2:1,1);jg.globalAlpha=1}
// x,y = where it is seen, base = the floor under it
function crumb(x,y,base,vx,vy,vz,c,s){if(crumbs.length>=CRUMBS)return;crumbs.push({x,y:base,z:max(0,base-y),vx,vy,vz,c:inkFor(c),s:random()<.2?s-1||1:random()<.12?s+1:s,t:0,n:0})}
// what broke and from where: a blast throws harder than a blade
function breaks(x,y){const X=x*T+8,Y=y*T+8,b=blasts.find(b=>b.t<.05&&hypot(b.x-X,b.y-Y)<b.r+26),s=b||(hypot(S.p.x-X,S.p.y-Y)<120?S.p:null);if(broken.length<60)broken.push({x,y,a:s?atan2(Y-s.y,X-s.x):random()*6.3,f:b?1.75:1,n:broken.length})}
// hit, but still standing: a few flakes of its own paint come off
function chips(x,y,k){const i=floor(y/C)*CW+floor(x/C),c=chunks[i];if(!c||dirty.has(i))return false;const d=c.getContext('2d').getImageData(x%C*T,y%C*T,T,T).data,a=atan2(S.p.y-y*T-8,S.p.x-x*T-8);while(k--){const u=random()*T|0,v=random()*T|0,o=(v*T+u)*4;crumb(x*T+u,y*T+v,y*T+T,cos(a)*rr(-70,20)+rr(-35,35),sin(a)*rr(-50,15)+rr(-25,25),rr(50,140),pale(d[o],d[o+1],d[o+2]),2)}return true}
// a tall thing hits the ground and goes to pieces along its whole length. What stays is a row of bent, dead stumps
const tallD={};
function shatter(f){const K=TALL[f.k],im=tallPic(f.k,0),d=tallD[f.k]||(tallD[f.k]=(()=>{const c=mk(K.w,K.h).getContext('2d',SOFT);c.drawImage(im,0,0);return c.getImageData(0,0,K.w,K.h).data})()),c=cos(f.a),s=sin(f.a),st=K.h>60?3:2;
 for(let j=0;j<K.h;j+=st)for(let i=0;i<K.w;i+=st){const o=(j*K.w+i)*4;if(d[o+3]<200)continue;const l=K.h-j,w=i-K.w/2,x=f.x+c*l-s*w,y=f.y+s*l+c*w;crumb(x,y-rr(0,5),y,cos(f.a)*rr(5,80)+rr(-60,60),sin(f.a)*rr(5,60)+rr(-45,45),rr(45,190),pale(d[o],d[o+1],d[o+2]),st)}
 const n=K.h>60?6:4,h=K.h/n,q=mk(K.w,ceil(h)),z=q.getContext('2d');for(let k=0;k<n;k++){if(k&&random()<.25)continue;z.globalCompositeOperation='source-over';z.clearRect(0,0,q.width,q.height);z.drawImage(im,0,round(K.h-(k+1)*h),K.w,ceil(h),0,0,K.w,ceil(h));z.globalCompositeOperation='source-atop';z.fillStyle='rgba(18,18,12,.5)';z.fillRect(0,0,q.width,q.height);
  const l=(k+.5)*h+rr(-2,2),w=k?rr(-4,4):0;jg.save();jg.imageSmoothingEnabled=false;jg.translate(round(f.x+c*l-s*w),round(f.y+s*l+c*w));jg.rotate(f.a+PI/2+(k?rr(-.5,.5):0));jg.drawImage(q,-round(K.w/2),-round(h/2));jg.restore()}}
function stepCrumbs(dt){if(!crumbs.length)return;crumbs=crumbs.filter(q=>{q.t+=dt;if(q.n){return(q.n-=dt)>0}q.vz-=430*dt;q.z+=q.vz*dt;const x=q.x+q.vx*dt,y=q.y+q.vy*dt;if(solid(floor(x/T),floor(y/T))){q.vx*=-.35;q.vy*=-.35}else{q.x=x;q.y=y}
  if(q.z<=0){q.z=0;if(q.vz<-60){q.vz*=-rr(.25,.5);q.vx=q.vx*.5+rr(-28,28);q.vy=q.vy*.5+rr(-20,20)}else{if(random()<.24&&at(floor(q.x/T),floor(q.y/T))===0){const X=round(q.x),Y=round(q.y);jg.fillStyle=INK;jg.fillRect(X,Y+1,q.s,q.s);jg.globalAlpha=.7;jg.fillStyle=q.c;jg.fillRect(X,Y,q.s,q.s);jg.globalAlpha=1;return false}q.n=rr(.3,1.3);q.vx=q.vy=0}}return true})}
function drawCrumbs(){for(const q of crumbs){if(q.n&&q.n<.3&&floor(q.n*30)%2)continue;g.fillStyle=q.c;g.fillRect(round(q.x),round(q.y-q.z),q.s,q.s)}}
