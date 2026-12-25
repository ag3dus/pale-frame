// ===== VIEW: sprites, tiles, effects, lighting. Reads S, never changes the rules =====
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const cv=$('cv'),out=cv.getContext('2d'),scene=mk(10,10),g0=scene.getContext('2d'),dk=mk(10,10),dg=dk.getContext('2d');let g=g0;
let VW=352,VH=208,K=1,cam={x:0,y:0},clock=0;
// chunk = 8x8 tiles, painted only when it changes and is on screen
const C=8,CW=ceil(W/C),CH=ceil(H/C),chunks=Array(CW*CH).fill(null),dirty=new Set,junk=mk(W*T,H*T),jg=junk.getContext('2d'),litter=mk(W*T,H*T),bitG=litter.getContext('2d'); // junk = blood and cracks on the floor, litter = the pieces lying on top of it
const rnd=(x,y,n)=>{let h=(x*374761393+y*668265263+n*982451653)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
function redraw(x,y){for(let j=y-1;j<=y+1;j++)for(let i=x-1;i<=x+1;i++)if(i>=0&&j>=0&&i<W&&j<H)dirty.add(floor(j/C)*CW+floor(i/C));mapOld=true;losOld=true}
function allDirty(){for(const l of lamps)l.path=null;losOld=true;for(let i=0;i<CW*CH;i++)dirty.add(i);mapOld=true}
const INK='#15160f';
const LINE_='#1d1e17';
function drawTile(c,x,y,X,Y){
 const Z=ZONES[S.zone],m=at(x,y),f=S.fl[y*W+x],q=(col,a,b,w,h)=>{c.fillStyle=col;c.fillRect(X+a,Y+b,w,h)},L=solid(x-1,y),U=solid(x,y-1),B=solid(x,y+1),R=solid(x+1,y);
 if(f){const r=rnd(x>>1,y>>1,1);q(Z.floor[r<.5?0:r<.8?1:2],0,0,16,16);
  if(f===2){q(Z.joint,0,15,16,1);q(Z.joint,15,0,1,16);for(let k=0;k<3;k++){q(Z.joint,3+k*4,4,2,1);q(Z.joint,5+k*4,10,2,1);q(Z.hi,3+k*4,5,2,1)}} // grating
  else{if(y%2)q(Z.joint,0,15,16,1);if(x%2)q(Z.joint,15,0,1,16);if(!(y%2))q(Z.hi,0,0,16,1);if(!(y%2)&&!(x%2)){q(Z.joint,2,3,2,2);q(Z.hi,2,3,1,1)}
   if(f===3){const e=min(x-AR.x-2,AR.x+AR.w-3-x,y-AR.y-2,AR.y+AR.h-3-y);if(e===1)for(let k=0;k<16;k+=8){c.globalAlpha=.55;q(Z.accent,k,6,4,3);c.globalAlpha=1}}
   if(rnd(x,y,4)<.1){q(Z.joint,4,7,5,1);q(Z.joint,8,8,3,1)}}}
 else{q(Z.ground[0],0,0,16,16);for(let k=0;k<6;k++)q(Z.ground[1+k%2],floor(rnd(x,y,k)*13),floor(rnd(x,y,k+9)*14),3,2);if(Z.lava&&rnd(x,y,3)<.16){q('#4a241c',3,8,9,2);q('#a34a25',5,8,5,1)}
  if(rnd(x,y,11)<.1){q(Z.rock[2],4,10,5,3);q(Z.rock[1],4,9,4,1);q(Z.rock[0],10,12,3,2)}if(rnd(x,y,12)<.07){for(let k=0;k<4;k++)q('#6d6547',5+k*2,8-(k%2)*3,1,5+(k%2)*3)}}
 if(f&&!m){const s=rnd(x>>1,y>>1,21);c.globalAlpha=.28;if(s<.2)q(LINE_,0,0,16,16);else if(s<.34)q('#5b4630',rnd(x,y,22)*6,2,10,12);c.globalAlpha=1;
  if(rnd(x,y,23)<.13)for(let k=0;k<7;k++){const a=rnd(x,y,k+30)*13,b=rnd(x,y,k+40)*13,w=1+floor(rnd(x,y,k+50)*3);q(LINE_,floor(a),floor(b)+1,w+1,w);q(Z.rock[k%3],floor(a),floor(b),w,w)}
  if(rnd(x,y,24)<.05){c.fillStyle=LINE_;let a=2,b=3;for(let k=0;k<13;k++){c.fillRect(X+a,Y+round(b),1,1);if(k%4===0)c.fillRect(X+a,Y+round(b)+1,1,2);a++;b=clamp(b+rnd(x,k,y)*3-1.2,0,14)}}
  if(rnd(x,y,25)<.025){for(let k=0;k<5;k++)q('#6d6547',4+k*2,9-(k%2)*3,1,4+(k%2)*3)}}
 if(!m){c.globalAlpha=.4;if(U)q(INK,0,0,16,5);if(L)q(INK,0,0,3,16);c.globalAlpha=1;return}
 if(m===ROCK||m===VEIN){const k=Z.rock;q(k[0],0,0,16,16);for(let i=0;i<4;i++){const a=floor(rnd(x,y,i+20)*12),b=floor(rnd(x,y,i+30)*13);q(k[2],a,b+1,4,1);q(k[1],a,b,3,1)}
  if(!U)q(k[1],0,0,16,2);if(!L)q(k[1],0,0,1,16);if(!R)q(k[2],14,0,2,16);if(!B){q(k[2],0,9,16,7);q(k[1],0,8,16,1);q(INK,0,15,16,1);q(k[0],3,11,3,3);q(k[0],10,12,4,2)}
  if(m===VEIN)for(let i=0;i<4;i++){const a=1+floor(rnd(x,y,i+40)*11),b=1+floor(rnd(x,y,i+50)*8);q(INK,a-1,b-1,6,4);q('#a9a898',a,b,4,1);q(Z.accent,a,b+1,3,1);q('#5c5d52',a+3,b+1,1,1)}}
 else if(m===PANEL||m===PIPE||m===CONC||m===HULL||m===GATE){
  const k=m===CONC?['#807f75','#9b998c','#504f47','#6b6a60']:m===HULL?['#3b3d38','#54574f','#23251f','#2d2f2a']:m===GATE?['#96713a','#b18c52','#4f3a1e','#7d5d2f']:Z.panel;
  q(k[0],0,0,16,16);
  if(m===PANEL){if(x%3===0)q(k[3],0,0,1,16);if(y%3===0)q(k[3],0,0,16,1);if(rnd(x,y,7)<.12){q(Z.accent,5,3,6,2)}else if(rnd(x,y,8)<.12){q(k[3],4,3,8,4);q(k[2],5,4,6,2)}}
  if(m===PANEL||m===PIPE||m===HULL||m===GATE){const n=rnd(x,y,60);if(n<.45){const a=2+floor(rnd(x,y,61)*10),L=3+floor(rnd(x,y,62)*9);q('#5e3f2b',a,0,2,L);q('#7a4d30',a,0,1,ceil(L*.6));q('#5e3f2b',a+3,0,1,ceil(L*.5))}if(n>.7){q(k[2],3+n*6,4,4,2);q(k[3],2+n*6,5,2,2)}if(m===PANEL&&n>.93){q(LINE_,4,3,6,4);q('#4c3322',4,3,6,1);q(k[2],6,5,2,1)}}
  if(m===CONC){if(rnd(x,y,63)<.4){q('#5a3a28',2,5,7,1);q('#7a4d30',4,5,3,1)}q(k[3],3,4,2,2);q(k[3],10,9,3,1);q(k[1],7,2,3,1);q(k[3],0,15,16,1)}
  if(m===HULL){q(k[3],0,0,16,1);q(k[3],0,0,1,16);q(k[1],3,3,2,2);q(k[1],11,3,2,2);q(k[1],3,11,2,2);q(k[1],11,11,2,2)}
  if(m===GATE)for(let i=0;i<4;i++){q(INK,i*4,(i%2)*4,3,4);q(INK,(i*4+2)%16,8+(i%2)*4,3,4)}
  if(!U)q(k[1],0,0,16,2);if(!L)q(k[1],0,0,1,16);if(!R)q(k[2],15,0,1,16);
  if(!B&&m!==GATE){q(k[2],0,8,16,8);q(k[1],0,7,16,1);q(m===PANEL||m===PIPE?k[3]:k[0],0,9,16,1);q(INK,0,15,16,1);if(m===PANEL&&x%2){q(INK,7,10,1,4)}}
  if(m===PIPE){q(INK,0,2,16,10);q('#3a3c35',0,3,16,3);q('#62655a',0,3,16,1);q('#7a4a2b',0,7,16,3);q('#a9693d',0,7,16,1);if(x%2){q('#8d8c7e',6,2,4,10);q('#55574d',6,10,4,2);q('#a9d3f5',7,5,2,2)}else if(rnd(x,y,64)<.5){q('#b8924a',4,7,3,3);q(INK,5,7,1,3)}}}
 else if(m===CRATE){q(LINE_,0,1,16,15);q('#5f6148',1,2,14,8);q('#7c7d61',1,2,14,1);q('#3d3f2e',1,10,14,5);q('#7c7d61',1,9,14,1);q('#a29c80',3,4,5,1);q('#a29c80',3,6,3,1);q('#3d3f2e',7,2,2,8);q(LINE_,6,12,4,1);if(rnd(x,y,65)<.6)q('#6e4429',11,3,2,5);q('#565841',2,12,2,2);q('#565841',12,12,2,2)}
 else if(m===TANK){q(LINE_,2,0,12,16);q('#8c3b28',3,1,10,14);q('#a9563c',4,2,2,12);q('#5a2419',11,2,2,13);q('#b3a987',3,6,10,3);q(LINE_,6,7,4,1);q('#bd7a5e',5,1,5,1);q('#4c4d45',6,0,4,1);q('#4b2c1f',8,10,3,4)}
 else if(m===MACH){q(LINE_,0,0,16,16);q('#51544b',1,1,14,9);q('#6f7266',1,1,14,1);q('#2e302a',1,10,14,5);q('#171812',3,3,7,5);const on=rnd(x,y,5);if(on<.35){q(on<.2?'#8fa88a':'#b98a43',4,4,on*12,1);q('#59674f',4,6,2,1)}else{q('#3a3c34',4,4,3,1);q('#6e4429',8,3,2,4)}q('#7d5d2f',12,3,2,2);q('#6f7266',3,12,10,1);q('#6e4429',12,7,2,6)}
 const M=MAT[m].hp,dm=M===Infinity?0:1-S.hp[y*W+x]/M;if(dm>0){c.fillStyle='#16170f';for(let r=0;r<2+dm*4;r++){let a=8,b=7,an=rnd(x,y,r+60)*6.3;for(let k=0;k<4+dm*5;k++){c.fillRect(X+round(a),Y+round(b),1,1);if(r%2)c.fillRect(X+round(a)+1,Y+round(b),1,1);a=clamp(a+cos(an),0,14);b=clamp(b+sin(an),0,14);an+=rnd(k,r,x+y)*1.4-.7}}}
}
function drawChunk(i){const cx=i%CW,cy=floor(i/CW),k=chunks[i]||(chunks[i]=mk(C*T,C*T)),c=k.getContext('2d');c.clearRect(0,0,C*T,C*T);for(let y=0;y<C;y++)for(let x=0;x<C;x++)if(cx*C+x<W&&cy*C+y<H)drawTile(c,cx*C+x,cy*C+y,x*T,y*T)}

function blit(im,x,y,flip){x=round(x);y=round(y);if(flip){g.save();g.translate(x+im.width,y);g.scale(-1,1);g.drawImage(im,0,0);g.restore()}else g.drawImage(im,x,y)}
const box=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(round(x),round(y),w,h)};
function shadow(x,y,w){g.globalAlpha=.38;box(INK,x-w/2,y-1,w,3);box(INK,x-w/2+2,y-2,w-4,5);g.globalAlpha=1}
function circ(x,y,r,col,s=1){g.fillStyle=col;const n=ceil(r*6.5);for(let k=0;k<n;k++){const a=k/n*6.283;g.fillRect(round(x+cos(a)*r),round(y+sin(a)*r),s,s)}}
function disk(x,y,r,col){g.fillStyle=col;for(let j=-floor(r);j<=r;j++){const w=sqrt(max(0,r*r-j*j));g.fillRect(round(x-w),round(y+j),round(w*2),1)}}
const GUNZ=12;                            // shots, beams and swings are drawn this far above the ground
let wdim=0; // weapons behind you are drawn darker, so the ones in front stand out
const DIM={},dimmed=c=>DIM[c]||(DIM[c]=c[0]==='#'&&c.length===7?'#'+[1,3,5].map(i=>round(parseInt(c.slice(i,i+2),16)*.66).toString(16).padStart(2,'0')).join(''):c);
function scytheArt(x,y,a,k,e,hot){const c=cos(a),s=sin(a),P=RAMP.pearl,st=RAMP.steel,dk_=RAMP.dark,dot=(col,X,Y,w)=>box(wdim?dimmed(col):col,X-w/2,Y-w/2,w,w),at_=d=>[x+c*d*k,y+s*d*k],[hx,hy]=at_(27),[ex,ey]=e,el=hypot(ex,ey),
  // the blade: out from the head the way the edge faces, its tip bent back towards you
  bl=u=>[hx+ex*20*u-c*k*7*u*u,hy+ey*20*u-s*k*7*u*u],n=ceil(24*max(.3,el)),f=clamp(.3+el*1.1,.3,1);
 const A_=wcut?max(-15,wcut[0]):-15,B_=wcut?min(24,wcut[1]):28;for(let d=A_;d<B_;d+=.8){const q=at_(d);dot(LINE,...q,4)}if(!wcut){for(let j=-4;j<=n;j++){const u=j/n,q=bl(u*.98);dot(LINE,...q,max(3,((j<0?6:7)-5*max(0,u))*f))}for(let d=22;d<=30;d+=.8){const q=at_(d);dot(LINE,...q,7)}}
 for(let d=A_;d<min(24,B_);d+=.8){const q=at_(d);dot(floor(d)%9===0?RAMP.haz[1]:floor(d)%2?dk_[0]:dk_[1],...q,2)}
 if(wcut)return;for(let d=23;d<=29;d+=.8){const q=at_(d);dot(d<25?st[2]:st[1],...q,d<26?4:5)}for(let j=0;j<=4;j++)dot(st[2],hx-ex*(3+j),hy-ey*(3+j),max(1,4-j)); // the head, and the spur on its back
 for(let j=2;j<=n;j++){const u=j/n,q=bl(u),w=max(1,(4.4-3.6*u)*f);dot(hot?'#ffe9c4':P[2],...q,w)}
 for(let j=2;j<=n;j++){const u=j/n,q=bl(u),w=max(.6,1.7-1.3*u)*f;dot(hot?'#fff':u>.25&&u<.32?RUST[0]:P[0],q[0]+c*k*w,q[1]+s*k*w,1)}}
let wcut=null; // [from, to] = draw only this stretch of a weapon, measured from the hand
// the stretch of a weapon that your hands are on: round the main hand, and up to the other one when it helps
const gripped=(H,i)=>{const h=H[i],o=H[1];let a=-7,b=4.5;if(!i&&o&&!o.type){const X=o.x-h.x,Y=o.y-h.y,c=cos(h.a),s=sin(h.a),d=(X*c+Y*s)/(h.k||1);if(abs(Y*c-X*s)<2.6&&abs(d)<20){a=min(a,d-4);b=max(b,d+4)}}return[a,b]};
const knuckles=(x,y,jt,w)=>{const v=w>4?4:3;box(LINE,x-v/2-1,y-v/2-1,v+2,v+2);box(jt[1],x-v/2,y-v/2,v,v);box(jt[0],x-v/2,y-v/2,1,1);box(jt[2],x+v/2-1,y+v/2-1,1,1)};
function weaponArt(x,y,a,type,hot,bl,k=1,e){if(sin(a)>.6&&castW.length<6&&type!=='dose')castW.push([x,y,a]);const c=cos(a),s=sin(a),px=(col,d,n,w=2)=>{if(wcut&&(d<wcut[0]||d>wcut[1]))return;d*=k;box(wdim?dimmed(col):col,x+c*d-s*n-w/2,y+s*d+c*n-w/2,w,w)},st=RAMP.steel,dk_=RAMP.dark,lit=n=>n*(c>=0?1:-1)<0?0:n===0?1:2;
 if(type==='scythe')scytheArt(x,y,a,k,e||[-s,c],hot);
 else if(type==='hammer'){for(let d=-5;d<17;d++)px(LINE,d,0,4);for(let d=-5;d<17;d++)px(d%6===0?RAMP.haz[1]:dk_[d&1],d,0);for(let n=-7;n<=7;n++)for(const d of[15,18,21])px(LINE,d,n,5);for(let n=-6;n<=6;n++)for(const d of[15,17,19,21])px(hot?'#d6d3c2':abs(n)>4?dk_[1]:n%4===0?RUST[0]:st[lit(d-18)],d,n,2)}
 else if(type==='cutter'){for(let d=-3;d<24;d++)px(LINE,d,0,d<7?6:5);for(let d=-3;d<7;d++)px(dk_[d&1],d,0,4);for(let d=7;d<23;d++){px(st[1],d,-1,2);px((d+floor(clock*30))%6===0?'#f3efd8':hot?'#ece7d2':'#a9c0b8',d,1,2)}}
 else if(type==='spear'){for(let d=-10;d<24;d++)px(LINE,d,0,4);for(let d=-10;d<24;d++)px(d%7===0?RAMP.haz[1]:dk_[d&1],d,0);for(let d=9;d<15;d++)px(RAMP.olive[d&1],d,0,4);for(let d=22;d<33;d++)px(LINE,d,0,max(3,8-(d-22)*.5));for(let d=22;d<32;d++)px(hot?'#d6d3c2':st[d%3?0:1],d,0,max(1,5-(d-22)*.45))}
 else if(type==='blade'&&!bl)swordArt(px,c>=0?-1:1,hot);
 else if(type==='blade'){const B=bl;for(let d=-6;d<31;d++)px(LINE,d,-max(0,d-14)*.03*(c>=0?1:-1),d<4?5:d<27?5:4);for(let d=-6;d<1;d++)px(dk_[d&1],d,0,2);for(let d=1;d<5;d++)px(dk_[d<3?0:1],d,0,5);for(let d=5;d<30;d++){const k=-(d-5)*.03*(c>=0?1:-1);px(hot?'#fff6e6':B[1],d,k,d<27?3:2);px(hot?'#fff':B[0],d,k-(c>=0?1:-1),1)}}
 else if(type!=='rivet')gunArt(px,type,hot);
 else{for(let d=-4;d<19;d++)px(LINE,d,0,d<11?7:4);for(let d=-4;d<10;d++){px(RAMP.olive[1],d,-1,3);px(RAMP.olive[2],d,1,3)}for(let d=10;d<18;d++)px(st[d&1],d,0);px(RAMP.haz[1],3,-2);for(let k=0;k<4;k++)px(dk_[0],2,3+k)}}
// your sword: a plain slab of steel. Dark spine, bright edge, square guard, wire round the grip. e = which side the light is on
function swordArt(px,e,hot){const P=RAMP.pearl,run=(a,b,n,w,col)=>{for(let d=a;d<b;d+=.5)px(typeof col==='function'?col(d):col,d,n,w)};
 run(-8,4,0,4,LINE);run(4,30,0,5,LINE);run(30,33.5,e,3,LINE);for(let n=-4.5;n<=4.5;n+=.5)px(LINE,3,n,4);
 run(-7,-5.5,0,2,P[1]);run(-5,2,0,2,d=>floor(d)&1?RUST[1]:RAMP.dark[0]);
 run(5,28,-e,1,hot?'#ffe9c4':RAMP.steel[2]);run(5,30.5,0,1,hot?'#fff6e6':P[1]);run(5,32.5,e,1,hot?'#fff':'#dcd9ca');
 if(!hot){run(12,14,0,1,RUST[0]);px(RAMP.steel[2],19,e,1);px(RAMP.steel[2],24,e,1)} // it has been used
 for(let n=-3;n<=3;n+=.5)px(n*e>0?P[0]:RAMP.steel[1],3,n,2)}
function gunArt(px,type,hot){const st=RAMP.steel,dk_=RAMP.dark,ol=RAMP.olive,run=(a,b,n,w,col)=>{for(let d=a;d<b;d++)px(col,d,n,w)};
 if(type==='claw'){for(const n of[-3,0,3]){run(3,11,n*.8,3,LINE);run(3,10,n*.8,1,RAMP.bone[n?1:0])}return}
 // a dose: steel ends, a glass full of red, and a needle you could hang a coat on
 if(type==='dose'){run(-6,6,0,7,LINE);run(6,12,0,3,LINE);run(-5,-2,0,5,st[1]);run(-5,-2,-2,1,st[0]);run(-2,3,0,5,hot?'#a3201c':'#30332d');run(-2,3,-1,1,hot?'#f0705a':'#6b6e66');run(3,6,0,5,st[1]);run(3,6,-2,1,st[0]);run(6,11,0,1,RAMP.pearl[0]);return}
 if(type==='pistol'){run(-4,13,0,8,LINE);run(-3,12,0,6,dk_[1]);run(-3,12,-2,2,dk_[0]);run(11,13,0,5,INK);run(-3,1,4,4,LINE);run(-2,1,4,2,RAMP.pearl[1]);return}
 if(type==='chain'){run(-5,8,0,9,LINE);run(8,21,0,7,LINE);run(-4,7,0,7,ol[2]);run(-4,7,-2,3,ol[1]);for(const n of[-2,0,2])run(8,20,n,1,st[(floor(clock*24)+n+2)%3]);run(12,13,0,5,dk_[0]);run(-3,3,5,4,LINE);run(-2,2,5,3,RAMP.haz[1])}
 else if(type==='scatter'){run(-8,18,0,6,LINE);run(-8,-1,1,4,RAMP.rust[1]);run(-1,6,0,4,dk_[1]);run(6,17,-1.5,2,st[0]);run(6,17,1,2,st[2]);run(8,13,2,3,RAMP.rust[2])}
 else if(type==='rifle'){run(-9,31,0,4,LINE);run(-5,6,0,6,LINE);run(-9,-3,1,3,ol[2]);run(-4,6,0,4,ol[1]);run(6,30,0,2,st[1]);run(6,30,-1,1,st[0]);run(27,31,0,4,dk_[1]);run(-1,4,-4,3,LINE);run(0,4,-4,1,RAMP.bone[1])}
 else{run(-6,16,0,10,LINE);run(-5,15,0,8,ol[2]);run(-5,15,-2,4,ol[1]);run(-5,15,-3,1,ol[0]);run(12,16,0,8,dk_[2]);run(15,16,0,5,INK);run(0,3,0,8,RAMP.haz[1]);run(-2,3,6,4,dk_[1])}}
// two-piece arm from a shoulder to the grip: bare muscle, then plate. up = elbow above the shoulder, like a spider's leg
function limb(x0,y0,x1,y1,r,w=3,up,jt=RAMP.joint,band,el=1,E,only=0){const L=hypot(x1-x0,y1-y0),mx=E?E[0]:up?(x0+x1)/2+(x0<x1?-3:3):(x0+x1)/2+(y1-y0)*.22*el,my=E?E[1]:up?min(y0,y1)-max(5,13-L*.25):(y0+y1)/2+3+max(0,8-L*.5),t=max(2,w-1),sg=[[x0,y0,mx,my,t,0],[mx,my,x1,y1,w,1]].filter((_,n)=>!only||only===n+1);
 for(const[a,b,c,d,v]of sg){const n=ceil(hypot(c-a,d-b));for(let i=0;i<=n;i++)box(LINE,a+(c-a)*i/n-v/2-1,b+(d-b)*i/n-v/2-1,v+2,v+2)}
 for(const[a,b,c,d,v,fore]of sg){const n=ceil(hypot(c-a,d-b));for(let i=0;i<=n;i++){const u=i/n,hand=fore&&u>.82,v_=hand?min(v,v>4?4:3):v,X=a+(c-a)*u-v_/2,Y=b+(d-b)*u-v_/2,q=hand?jt:band&&fore&&u>.7?band:fore?r:u<.15||u>.8?RAMP.flesh:r;box(fore&&u>.1&&u<.2?q[2]:q[1],X,Y,v_,v_);box(q[0],X,Y,1,1);if(v_>2)box(q[2],X+v_-1,Y+v_-1,1,1)}}box(jt[1],mx-t/2,my-t/2,t,t);box(jt[0],mx-t/2,my-t/2,1,1)}
function armed(k,x,y,dir,fr,flip,wa,wx,wy,type,white,hot,off,lost=''){ // both hands on one weapon
 const q=skel(k,dir,fr),o=q.o,im=mech(k,dir,fr,white,off,lost),m=flip?-1:1,sy=y+3-q.h+q.top+4,X=x+q.U*m,r=RAMP[o.main],far=dir===2?[X+m*o.W*.75,sy]:[X+(dir?-1:1)*o.W,sy],jt=RAMP[o.jt],nr=dir===2?[X-m*o.W*.75,sy]:[X-(dir?-1:1)*o.W,sy],g1=[wx+cos(wa)*6,wy+sin(wa)*6],g2=[wx-cos(wa),wy-sin(wa)],R=!lost.includes('R'),L=!lost.includes('L'),body=()=>blit(im,x-im.width/2,y-base(im)+3,flip),gun=()=>{if(R)weaponArt(wx,wy,wa,type,hot)},f=c=>L&&R&&limb(...far,...g1,c,o.fw,0,jt),n=()=>R&&limb(...nr,...g2,r,o.fw,0,jt);
 if(dir===1){n();gun();f(r);body()}else if(dir===2){f(deep(r));body();gun();n()}else{body();gun();f(r);n()}}
// the plate over a back shoulder, cut like the front ones: flat on top, the outer corner knocked off
function backPad(x,y,r,e,tr){const o=MECH.hero,w=o.sw+1,h=o.sh+1,X=round(x-w/2),Y=round(y-h/2)-1,c=e>0?w-2:0;box(LINE,X-1,Y,w+2,h+1);box(LINE,X-1+(e>0?0:2),Y-1,w,1);box(r[1],X,Y,w,h);box(LINE,X+c+(e>0?1:0),Y,1,1);box((tr||r)[0],X+(e>0?0:1),Y,w-1,1);box(r[2],X,Y+h-1,w,1);box(r[2],e>0?X:X+w-1,Y+1,1,h-1);box(r[3],X+(w>>1),Y+(h>>1),1,1)}
// the hero's body with every arm it carries, each one in the colours of the machine it came from
function drawRig(x,y,V,fr,H,white){const dir=V.dir,q=skel('hero',dir,fr),o=q.o,look_=V.flip&&heroLook==='r'?'l':V.flip&&heroLook==='l'?'r':heroLook,im=mech('hero',dir,fr,white,0,'',look_),m=dir===2?V.m:1,top=y+3-q.h+q.top,sy=top+4,X=x+q.U*m,sd=(dir===1?-1:1)*V.M,E=S.p.eq,L=[],put=(z,f)=>L.push([z,f]);
 const jn=S.p.jnt?RAMP.jnt:null,tr=S.p.trim?RAMP.trim:null,look=i=>{const f=E['arm'+(i+1)]?.from,M_=MECH[f];if(S.p.paint)return[RAMP.paint,M_?M_.big?5+(M_.fw>8?1:0):min(5,M_.fw):f?3:4,jn||RAMP.joint,tr||(M_?.big?deep(RAMP.joint):null)];return f?[M_?RAMP[M_.main]:f==='drone'?RAMP.slate:RAMP.bone,M_?M_.big?5+(M_.fw>8?1:0):min(5,M_.fw):3,jn||(M_&&!M_.big?RAMP[M_.jt]:RAMP.joint),tr||(M_?.big?deep(RAMP[M_.jt]):null)]:[RAMP[MECH.hero.main],4,jn||RAMP.joint,tr]};
 const sh=anchors(V,q.P.tw||0,o.W),at_=i=>[X+sh[i][0],sy+sh[i][1]];
 put(0,()=>blit(im,x-im.width/2,y-base(im)+3,V.flip));
 H.forEach((h,i)=>{if(!h)return;const[r,w,jt,bd]=look(i),back=i>1,far=dir===2&&i===(V.hs>0?1:0),c=far?deep(r):r,hold=()=>weaponArt(h.x,h.y,h.a,h.type,h.hot,0,h.k,h.e);
  // the back pair is built like the front one and layered like it: shoulder and upper arm behind you, the forearm wherever the hand has gone
  if(back){const off_=dir===2&&i===(V.hs>0?3:2),near=dir===1||dir===2&&!off_,c_=near?r:deep(r),j_=near?jt:deep(jt),b_=bd&&!near?deep(bd):bd,Z=(dir===1?8:dir===2?off_?-4.7:4.3:-6)+(i===2?.1:0),Q=dir===2||(dir?h.z>-3:h.z<=1)?Z+.02:dir?-4.5:3.4,half=n=>limb(...h.S,h.x,h.y,c_,w,0,j_,b_,1,h.E,n);
   put(Z,()=>{half(1);backPad(...h.S,c_,dir===2?-m:Math.sign(h.S[0]-X)||1,tr)});
   put(Q,()=>{half(2);if(!h.type)return;wdim=near?0:1;if(h.type==='claw')weaponArt(h.x+cos(h.a)*2,h.y+sin(h.a)*2,h.a,'claw',0);else{weaponArt(h.x,h.y,h.a,h.type,0,0,h.k,h.e);knuckles(h.x,h.y,j_,w)}wdim=0});return} // only the front pair flashes white when it lands
  // an arm is in front of the body when it is nearer to you than the chest is
  const z=h.z??0;let za=dir===2?far?z>2?3:-4:5:z>(dir===1?-3:-2)?4-i*.1:-4+i*.1;const arm=()=>limb(...at_(i),h.x,h.y,h.dim?deep(c):c,w,0,jt,bd,dir===2?1:(i?1:-1)*sd,h.E);
  if(h.type==='fist')put(za+.05,()=>fistArt(h.x,h.y,h.a,h.dim?deep(c):c,w>4,h.hot,h.calm));else if(h.type){const zw=dir===2?h.zw<-2.5?-5:far?za+.1:4.9:h.zw>(dir===1?-3:-1.5)?dir===1&&h.zw>14?4.3:3.8:-4.2;put(zw,hold);
   if(zw>0&&za<0)za=4-i*.1; // the weapon is in front of you, so the hand on it is too
   if(zw<0&&za>0)put(za-.04,()=>{wcut=gripped(H,i);hold();wcut=null}); // the blade goes behind you, the part in your hand does not
   if(zw>za)put(zw+.02,()=>knuckles(h.x,h.y,jt,w))}put(za,arm)}); // the weapon lies over the arm: the fingers still close round it
 L.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]())}
// a grafted head replaces the rig's own
// and the frame spreads to carry what is bolted to it: wide arms push the shoulders and chest out, heavy legs widen the hips
let headOn=null,HEAD0;
const heft=f=>{const m=MECH[f];return!m?0:m.big?m.fw>8?3:2:m.fw>6?2:m.fw>4?1:0}; // 0 slim to 3 boss-sized
const spread=()=>MECH.hero.W-6;       // how far the frame has grown past the issue rig
// four shades from one colour, spaced like the ones the machines are painted in
const shadesOf=c=>{const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),hex=f=>'#'+v.map(n=>clamp(round(f(n)),0,255).toString(16).padStart(2,'0')).join('');return[hex(n=>n+(255-n)*.16+n*.12),c,hex(n=>n*.69),hex(n=>n*.45)]};
const hue=v=>/^#[0-9a-f]{6}$/i.test(v||'')?v:'';
function rigFit(from,legs,arms=[]){const p_=S.p;for(const k in DYES)p_[k]=hue(p_[k]);const paint=p_.paint,id=[from,legs,...arms,...Object.keys(DYES).map(k=>p_[k])].join('|');if(id===headOn)return;for(const k in DYES)if(p_[k])RAMP[k]=shadesOf(p_[k]);headOn=id;const h=MECH.hero,s=MECH[from],l=MECH[legs];HEAD0=HEAD0||{main:h.main,jt:h.jt,tr:0,eye:h.eye,slit:0,hr:0,hw:h.hw,hh:h.hh,lens:0,ears:0,bl:0,lr:0,lj:0,lw:h.lw,W:h.W,tw:h.tw,th:h.th,sw:h.sw,sh:h.sh,ll:h.ll,h:h.h};Object.assign(h,HEAD0);
 if(s)Object.assign(h,{eye:s.eye,slit:s.big?s.slit:0,lens:s.lens,ears:s.ears,bl:s.bl,hr:s.main,hw:s.big?s.slit>1?9:7:s.hw+(s.low?1:0),hh:s.big?8:s.hh+(s.low?1:0)});if(l)Object.assign(h,{lr:l.main,lj:l.jt,lw:min(5,l.lw)});
 const a=max(heft(arms[0]),heft(arms[1])),b=arms[2]||arms[3]?1+max(heft(arms[2]),heft(arms[3])):0,c=max(0,h.lw-3),n=max(0,h.hw-6);
 const k=min(4,a+b*.45); // 0 = issue rig, 4 = carrying boss parts everywhere
 Object.assign(h,{W:min(12,6+round(k*1.15+n*.3)),tw:min(19,9+2*round((k*2.1+c*.6+n*.4)/2)),th:7+round(k*.7),sw:5+round(k*.8),sh:3+(k>1.5?1:0),lw:max(h.lw,min(5,3+round(k*.6))),ll:HEAD0.ll+(k>2?1:0),h:HEAD0.h+round(k*.7)+(k>2?1:0)+(h.hh-HEAD0.hh)});if(!s&&k>1.5)Object.assign(h,{hw:6,hh:8,h:h.h+1});
 if(paint)Object.assign(h,{main:'paint',hr:0,lr:0,lj:0});if(p_.trim)h.tr='trim';if(p_.jnt)Object.assign(h,{jt:'jnt',lj:0});if(p_.eyec)Object.assign(h,{eye:p_.eyec,bl:'eyec'});ownLight(p_.eyec?RAMP.eyec:0,p_.jnt?RAMP.jnt:0);
 for(const k in mechCache)if(k.startsWith('hero'))delete mechCache[k];for(const k in picCache)if(k.endsWith('hero'))delete picCache[k]}
function husk(k,x,y,seed){const im=mech(k,2,'x',0,1,'A');g.save();g.translate(round(x),round(y));g.rotate(seed<.5?PI/2:-PI/2);g.globalAlpha=k==='hero'&&seed===.2?1:.42;g.drawImage(im,-im.width/2,-base(im)/2);g.restore();g.globalAlpha=1}
const ease=(u,a,b)=>{u=clamp((u-a)/(b-a),0,1);return u*u*(3-2*u)},whip=(u,a,b)=>clamp((u-a)/(b-a),0,1)**2,mix=(a,b,u)=>a+(b-a)*u;
let trail=[],heroStep=-1,cutDt=0;
// How the machines swing their blades (yours is in pose.js). One swing for every view. o is how far round the weapon is as seen from the side: -2.4 behind the back, 0 straight ahead, 1.6 past the target.
// From the front and back the same swing starts behind the machine, comes round on the weapon's own side and cuts right across in front of it.
const TURN=[[[-2.4,3.35],[-1,2.6],[-.1,1.3],[.7,0],[1.5,-1.3],[2.4,-1.4]],[[-2.4,2.35],[-1,1.7],[-.1,.9],[.7,-.1],[1.5,-1.3],[2.4,-1.4]]];
const arcAt=(F,s,o)=>{if(abs(cos(F))>.5)return F+s*o;const L=TURN[sin(F)>0?0:1];let i=1;while(i<L.length-1&&o>L[i][0])i++;const[a,b]=L[i-1],[c,d]=L[i];return F-s*mix(b,d,clamp((o-a)/(c-a),0,1))};
// At rest a heavy weapon hangs low from one hand, its head trailing by the heels. The wind-up heaves it up from there.
const lowAt=(F,s,two)=>F-s*(abs(cos(F))>.5?3.62:sin(F)>0?two?.34:.8:two?2.8:2.34); // two blades hang close to the legs, one may trail wider
// where every hand is right now. Index matches the hand; missing means nothing there
// Only weapons in use are out: the main one always, the left hand and one back arm while they work. They snap to the same four ways as the body; shots still go to the cursor.
let heroQ=null,heroLook='',busyT=-9,lookQ=null;
// The body turns the way it walks, like a person's. It squares up to the cursor to swing, shoot, parry or stand still, and until then only the head watches the cursor.
function bodyFace(p){const b=p.ar?.[1];if(p.sw>=0||p.cbt>0||p.par>0||p.pf>0||p.gd>0||p.ct>0||p.jump>0||p.lnd>0||p.kt>0||rip||cut||held||held2||b&&(b.sw>=0||b.act>0))busyT=mine;return p.dash>0?p.da:p.pf>0&&p.pa!=null?p.pa:p.wk&&p.mA!=null&&mine-busyT>.1?p.mA:p.face}
function headTurn(p,q=heroQ){lookQ=quad(p.face,lookQ);if(cos(lookQ-q)>.5||cos(lookQ-q)<-.5)return'';const d=facing(lookQ);return d===0?'f':d===1?'b':cos(lookQ)<0?'l':'r'}
function handPoses(p,V,P,X,sy,ws,fL){const H=[],dir=V.dir,o=MECH.hero,act=i=>armState(i).act||0,front=act(2)>=act(3)?2:3,tw=P.b[0],
  spot=(v,base=[X,sy])=>{const q=see3(V,v);return[base[0]+q[0],base[1]+q[1],q[2]]},aimOf=(U,v)=>{const q=see3(U,v);return[atan2(q[1],q[0]),clamp(hypot(q[0],q[1]),.22,1),q[2]]},
  arm=(i,v,x)=>{const q=spot(v),e=elbow(V,tw,o.W,v,i,P.tk),E=spot(e);return{x:q[0],y:q[1],z:(q[2]+E[2])/2,E:[E[0],E[1]],...x}};
 const behind=(i,v,x)=>{const[a,b]=backArm(V,tw,o.W,v,i&1?-1:1),q=spot(v),E=spot(b),r=spot(a);return{x:q[0],y:q[1],z:q[2],S:[r[0],r[1]],E:[E[0],E[1]],...x}},
  atEase=(i,A,st)=>{const s=i&1?-1:1,[v,d,e,k]=reach(i,'c',[EASE[0],EASE[1]*s,EASE[2]],[-.5,.1*s,-.86],.24),a=aimOf(V,d),q=see3(V,e);H[i]=behind(i,v,{a:a[0],k:a[1]*k,e:[q[0],q[1]],type:k>.15&&A.type!=='claw'?A.type:'',...(k>.15?{A,st}:{})})};
 const F=handsOnly(),mv=p.sw>=0&&FIST[p.mv],hot_=i=>!!(P.hot&&mv&&(mv.arm===(i?'L':'R')||mv.arm==='both')),fist=(i,v)=>{const h=arm(i,v,{type:cut?'claw':'fist',hot:hot_(i)});h.a=atan2(h.y-h.E[1],h.x-h.E[0]);h.zw=h.z;h.calm=!!P.legs&&!(p.cbt>0)&&!p.mv;h.dim=dir!==2&&P.legs&&fL*(i?1:-1)*V.M*(dir===1?-1:1)<-.3;return h};
 for(const A of D.arms){const i=A.i,st=armState(i),gun=A.w.kind==='gun',out=i<2||st.act>0&&(i===front||!D.arms.some(B=>B.i===front));
  if(!i&&F){H[0]=Object.assign(fist(0,P.g),{A,st});continue}
  if(!i){const a=aimOf(V,P.d),g_=P.g;{const q=see3(V,P.e);var e0=[q[0],q[1]]}H[0]=arm(0,g_,{a:a[0],k:a[1],e:e0,zw:see3(V,[g_[0]+P.d[0]*14,g_[1]+P.d[1]*14,0])[2],type:A.type,hot:P.hot,A,st});continue}
  if(gun&&!out){atEase(i,A,st);continue}
  const s=i&1?-1:1,on=st.sw>=0,flat=v=>{const q=see3(V,v);return[q[0],q[1]]};
  if(gun){const q=gunPose(A.w,st.sw,-1),g_=i&1?q.g:[q.g[0],q.g[1]*s,q.g[2]],d=[q.d[0],q.d[1]*s,q.d[2]];
   if(i===1){const[h_,d_]=on?reach(1,'g',g_,d,.08):reach(1,'c',P.l,P.ld,.14),a=aimOf(V,d_);H[1]=arm(1,h_,{a:a[0],k:a[1],zw:see3(V,[h_[0]+d_[0]*14,h_[1]+d_[1]*14,0])[2],type:A.type,A,st});continue}
   // a gun on a back arm comes up over the shoulder and turns to its own target
   st.q=quad(st.face,st.q);const t=st.q-V.y,c_=cos(t),n_=sin(t)*(V.mu<0?-1:1),f=g_[0]+2.5,[h_,d_,,o_]=reach(i,'g',[BACK[0]+f*c_,s*(o.W+2)+f*n_,2.6-g_[2]*.1],[d[0]*c_,d[0]*n_,d[2]],.12),a=aimOf(V,d_);H[i]=behind(i,h_,{a:a[0],k:a[1]*max(.3,o_),type:A.type,A,st});continue}
  const q=on||i>1&&st.act>0&&st.lm?otherAt(st,i,on?whenOf(st.sw,A.w.hit):2):null,hot=hotAt(st.sw,A.w.hit),key=on?'s'+(st.n||0):'c';
  if(i===1){const[h_,d_,e_]=q?reach(1,key,q.g,q.d,.08,q.e):reach(1,'c',P.l,P.ld,.14),a=aimOf(V,d_);H[1]=arm(1,h_,{a:a[0],k:a[1],e:flat(e_),zw:see3(V,[h_[0]+d_[0]*14,h_[1]+d_[1]*14,0])[2],type:A.type,hot,A,st});continue}
  // the back pair comes out from behind the back to swing, and folds its hands there again when the fight goes quiet
  if(!q){atEase(i,A,st);continue}
  const[h_,d_,e_,o_]=reach(i,key,q.g,q.d,.12,q.e),a=aimOf(V,d_);H[i]=behind(i,h_,{a:a[0],k:a[1]*max(.3,o_),e:flat(e_),type:A.type,hot,A,st})}
 if(p.kt>0&&!rip){const v=P.l,u=doseU(p),d_=unit([.6-v[0],-1-v[1],-1-v[2]]),a=aimOf(V,d_);H[1]=arm(1,v,{a:a[0],k:max(.5,a[1]),type:u>.1&&u<DOSE_OUT?'dose':F?'fist':'',hot:u<DOSE_IN,zw:see3(V,v)[2]+1})}
 if(!H[1])H[1]=F?fist(1,P.l):arm(1,P.l,{a:PI/2,type:'',dim:dir!==2&&P.legs&&fL*V.M*(dir===1?-1:1)<-.3});return H}
const hotAt=(u,h)=>{const t=whenOf(u,h);return u>=0&&t>.84&&t<1.24};
let shV=null,swT=null,chestAt=null,surge=0,doseIm=null; // swT = how far into the swing the last frame was drawn
const dosePic=()=>{if(doseIm)return doseIm;doseIm=mk(22,11);const G=g;g=doseIm.getContext('2d');try{weaponArt(8,5,0,'dose',0)}finally{g=G}return doseIm};
// it goes in: a hard knock, a little of your own blood, and the light runs out through every joint
function doseIn(){const p=S.p,[x,y]=chestAt||[p.x,p.y-22],s=cos(heroQ??p.face)<0?-1:1;surge=.75;fx.stop(.06);fx.shake(3.5);fx.kick(PI/2,3);fx.sparks(x,y,-PI/2,7);fx.blood(x,p.y+1,s>0?0:PI,7,p.y-y);fx.dust(p.x,p.y+4,4);snd('jab')}
function doseOut(){const p=S.p,m=muz1||[0,-20],s=cos(heroQ??p.face)<0?1:-1;gibs.push({x:p.x+m[0],y:p.y+1,z:max(4,-m[1]),im:dosePic(),vx:s*rr(60,95),vy:rr(-25,10),vz:rr(90,130),r:random()*6,vr:s*rr(12,20),bit:1})}
let muz1=null; // where your free hand was last drawn
function drawHero(){const p=S.p;if(p.over){shadow(p.x,p.y+3,22);husk('hero',p.x,p.y-2,.2);return}
 heroQ=quad(bodyFace(p),heroQ);const A=D.arms[0],w=A.w,run=p.dash>0||p.run>0,stride=(p.dash>0&&!p.wk?mine*24:p.wk*2.6)%WALK,walk=floor(stride*2)/2,moving=(p.dash>0||p.wk>0&&!planted(p))&&!rip,air=p.jump>0?sin((1-p.jump/JUMP)*PI)*26:0,d0=facing(heroQ),ph=moving?stride/WALK:-1,ws=ph<0?0:cos(ph*PI*2-.3),fL=d0===2?ws:armSwing(ph,d0,1);
 // where the legs are when no attack is placing them
 const o=MECH.hero,G=pose((moving?run?'r':'w':'i')+(moving?walk:0)),leg=q=>gaitOf(o,1,G,d0,q),b=d0===1?-1:1,wl=leg(-b),ol=leg(b),P=posing(p,d0,fL*(run?1.3:1),moving?[wl.f,ol.f,wl.h,ol.h]:[d0===2?-1.5:0,d0===2?1.5:0,0,0],moving),R_=turning(heroQ,cut?clock:mine+between()),V=viewOf(heroQ,P.spin+mirrored(heroQ)*R_.left,R_.mu),dir=V.dir;heroLook=headTurn(p,V.q);
 P.hot=P.hot||p.sw>=0&&w.kind!=='gun'&&hotAt(p.sw,hitAt(p));
 const legs=moving&&P.legs?(run?'r':'w')+walk:'',calm=P.legs&&abs(P.b[0]-V.r)+abs(P.b[1])+abs(P.b[2])<.2,fr=rip?(rip.done?'h2':'a'+min(3,floor(rip.t*8))):calm?legs||'i'+floor(clock*2.6)%4:(legs?legs+'/':'')+bodyCode(P,V,!!legs),z=skel('hero',dir,fr);
 if(p.wk&&(walk===0||walk===6)&&heroStep!==walk){fx.dust(p.x,p.y+3,run?2:1);snd('step')}heroStep=walk;
 const feet=feetOf('hero',dir,fr,V.flip&&dir===2);underfoot(p.x,p.y+4,feet,air,18+spread());g.globalAlpha=.24;circ(p.x,p.y+2,11+spread()*.7,'#d8d2bb');g.globalAlpha=1;
 {const l=keyLight(p),v=castDir(p.x,p.y,l.x,l.y),o=shV&&hypot(p.x-shV[2],p.y-shV[3])<40?shV:v,u=paused?1:.14;shV=[mix(o[0],v[0],u),mix(o[1],v[1],u),p.x,p.y]} // swings round smoothly from lamp to lamp
 const X=p.x+z.U*(dir===2?V.m:1),sy=p.y+10-air-z.h+z.top,H=handPoses(p,V,P,X,sy,ws,fL);chestAt=[X+(dir===2?5*V.m:0),sy+3];
 if(rip){const[ex,ey]=rip.done?[p.x+cos(p.face)*11,p.y-20]:stump(rip.e,rip.s),j=still?0:rr(-1,1);H[0]={x:ex+j-cos(p.face)*4,y:ey+j,a:atan2(ey-(p.y-22),ex-p.x),type:'claw',z:5,zw:5};H[1]={...H[0],y:H[0].y+4}}
 else smear(p,H,P,V,X,sy);
 drawTrail();lit(p.x,p.y,()=>drawRig(p.x,p.y+3-air,V,fr,H,p.hf>0),1,66,100,{gy:p.y+4,air,feet,v:abs(shV[1])<.28?[shV[0],shV[1]<0?-.28:.28]:shV});
 if(p.pw&&p.sw>=0&&H[0]){const u=whenOf(p.sw,POWER.hit),L=(TIP[H[0].type]||26)*(H[0].k||1);if(u>.68&&u<1&&!paused)glints.push([H[0].x+cos(H[0].a)*L,H[0].y+sin(H[0].a)*L,CUE.lead*(1-(u-.68)/.32),1])} // fully wound: the tip flashes
 for(const h of H)if(h&&h.A)muz[h.A.i]=[h.x-p.x,h.y-p.y,h.a];if(H[1])muz1=[H[1].x-p.x,H[1].y-p.y];
 // a bar under your feet only while a hand is reloading. The count itself is on the dial
 let n=paused?0:beatBar(p);for(const A of D.arms)if(A.w.mag&&A.i<2&&armState(A.i).rl>0){const st=armState(A.i),u=st.rl>0?1-st.rl/A.w.rl:(st.am??A.w.mag)/A.w.mag,Y=p.y+10+n++*3;box(INK,p.x-8,Y,16,3);box(st.rl>0?'#8a8776':u<.25?'#c26a2c':'#d8d2bb',p.x-7,Y+1,round(14*clamp(u,0,1)),1)}
 if(p.hp<D.hp*.35&&!paused&&freeze<=0&&random()<.12)fx.blood(p.x+rr(-4,4),p.y,0,1,12);
}
const muz=[]; // last drawn grip of each hand, so flashes come from the right barrel
// The smear behind a weapon. It is sampled from the swing itself, several times between two frames, so it always follows the arms.
let smearN=0;
const TIP={blade:33,hammer:22,cutter:23,spear:32,claw:12,scythe:29};
function smear(p,H,P,V,X,sy){if(freeze>0||paused)return;const add=(x0,y0,x1,y1,L,b)=>trail.push({x0,y0,x1,y1,t:L,L,b,n:smearN});
 const A=D.arms[0];if(p.sw>=0&&handsOnly()&&FIST[p.mv])fistSmear(p,P,V,X,sy);
 else if(p.sw>=0&&A.w.kind!=='gun'){const h=hitAt(p),t=whenOf(p.sw,h),t0=swT!=null&&t>swT&&t-swT<.4?swT:t;if(t0===t||swT==null)smearN++;swT=t;if(t>.84&&t0<1.3)for(let k=1;k<=6;k++){const u=mix(t0,t,k/6);if(u<.84||u>1.3)continue;const K=keyAt(swingOf(p,A),u),U=viewOf(heroQ,K.spin),a=see3(U,K.g),L=TIP[A.type]||26,b=see3(U,K.g.map((c,i)=>c+K.d[i]*L)),lx=(U.dir===2?U.m*K.ln*.85:0)-(P.b[1]&&V.dir===2?V.m*P.b[1]*.85:0),T_=p.pw?.2:.14,B_=p.pw?2:0;if(A.type==='scythe'){const e=see3(U,K.e),hx=X+lx+b[0],hy=sy+b[1];add(hx,hy,hx+e[0]*20,hy+e[1]*20,T_,B_)}else if(THRUST[swingOf(p,A)]){const n=hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/n,ny=(b[0]-a[0])/n;for(const e of[-1,1]){const x=X+lx+mix(a[0],b[0],.86),y=sy+mix(a[1],b[1],.86);trail.push({x0:x+nx*e*5,y0:y+ny*e*5,x1:x+nx*e*6,y1:y+ny*e*6,t:T_,L:T_,b:B_,n:smearN+e*.25})}}else add(X+lx+mix(a[0],b[0],.5),sy+mix(a[1],b[1],.5),X+lx+b[0],sy+b[1],T_,B_)}}
 else{swT=null;if(p.pf>0&&P.hot&&H[0]&&A.w.kind!=='gun'&&!handsOnly()){const q=H[0],L=(TIP[A.type]||26)*q.k;add(q.x+cos(q.a)*L*.4,q.y+sin(q.a)*L*.4,q.x+cos(q.a)*L,q.y+sin(q.a)*L,.2,1)}else smearN++}
 for(const h of H)if(h&&h.A&&h.A.i&&h.hot&&h.A.w.kind!=='gun'){const L=(TIP[h.type]||26)*h.k;if(h.type==='scythe'&&h.e){const hx=h.x+cos(h.a)*L,hy=h.y+sin(h.a)*L;trail.push({x0:hx,y0:hy,x1:hx+h.e[0]*20,y1:hy+h.e[1]*20,t:.12,L:.12,b:-1,n:-h.A.i})}else trail.push({x0:h.x+cos(h.a)*L*.55,y0:h.y+sin(h.a)*L*.55,x1:h.x+cos(h.a)*L,y1:h.y+sin(h.a)*L,t:.12,L:.12,b:-1,n:-h.A.i})}}
function drawTrail(){const seen=new Set,last={};for(let i=trail.length-1;i>=0;i--){const b=trail[i],a=last[b.n];last[b.n]=b;if(!a||a.b!==b.b)continue;const u=b.t/b.L;if(u<=0)continue;g.globalAlpha=min(1,u*1.5)*(b.b<0?.35:.85);g.fillStyle=b.b?u>.72?'#fff':u>.4?'#f0e2bd':'#c0a26c':u>.66?'#f4efdc':u>.33?'#c9c3a8':'#8d8872';
  const n=min(40,ceil(max(hypot(a.x1-b.x1,a.y1-b.y1),hypot(a.x0-b.x0,a.y0-b.y0),1)*1.3));for(let k=0;k<=n;k++){const v=k/n,x1=mix(b.x1,a.x1,v),y1=mix(b.y1,a.y1,v),q=.25+.75*u,x0=mix(x1,mix(b.x0,a.x0,v),q),y0=mix(y1,mix(b.y0,a.y0,v),q),m=ceil(hypot(x1-x0,y1-y0))||1;for(let r=0;r<=m;r++){const X=round(mix(x0,x1,r/m)),Y=round(mix(y0,y1,r/m)),id=X*8192+Y;if(!seen.has(id)){seen.add(id);g.fillRect(X,Y,1,1)}}}}g.globalAlpha=1}
function foeFrame(e,f,moving){const wk=floor(e.wk*5.2)/2%WALK;
 if(e.k==='drone')return'w'+floor(clock*24)%3;
 if(e.rk>0&&e.st!=='idle')return e.rk>=PARRY.reel?'h0':e.rk>.2?'k0':'k1';
 if(e.st==='idle'||e.stun>0||e.st==='daze')return e.ht>0||e.stun>0||e.st==='daze'?'x':STAND;
 if(e.ht>0&&!f.boss)return(moving?'w'+wk+'/':'')+'x';
 if(e.thr>0)return'q'+(e.thr>.15?0:1);
 if(e.hitT>0)return'h'+(e.hitT>.22?0:e.hitT>.1?1:2);
 if(e.st==='dive')return'a'+clamp(floor((1-e.tm/(e.dt||1))*5),0,3);
 if(e.st==='run')return'r'+floor(e.wk*3.6)/2%WALK;
 if(e.st==='slabs')return'p'+clamp(2-floor(e.tm/.14),0,2);
 if(e.st==='aim'||e.st==='sight')return'a1';if(e.st==='draw'||e.st==='crouch')return'a3';if(e.st==='dash')return'r2';if(e.st==='leap')return'r8';
 if((e.st==='wind'||e.st==='shove')&&e.tw)return(moving?'w'+wk+'/':'')+'a'+clamp(floor((1-e.tm/e.tw)*6),0,3);if(e.st==='slam'&&e.n)return'a'+clamp(floor((1-e.tm/e.tw)*6),0,3);if(e.chg>0)return'a'+clamp(floor((1-e.chg/.75)*6),0,3);
 if(e.st==='slam'&&e.n||e.st==='rain'||e.st==='call'||e.st==='rings'||e.st==='fan')return'a'+clamp(3-floor(e.tm/.12),0,3);
 if(moving)return'w'+wk;return'i'+floor(clock*2.4+(e.br??(e.br=random()*4)))%4}
const sideOn=e=>e.rk>0?e.rs!==false:!FOES[e.k].boss||!FOES[e.k].fly&&['run','aim','rest'].includes(e.st); // bosses square up to you for anything that takes both arms
// how much of it is still under the floor, 1 = all of it
const sunk=e=>e.st==='dive'?ease(1-e.tm/(e.dt||1),.2,1):e.st==='burst'?1-ease(e.dt-e.tm,0,.14):0;
// a machine under the floor: the plates heave up over it and the tip of its drill shows, turning
function drawMound(e){const x=round(e.x)+(e.lock&&!still?floor(clock*40)%2*2-1:0),y=round(e.y)+8,Z=ZONES[S.zone].rock,big=e.lock?1.25:1,plate=i=>{const a=i/11*PI*2+.2,w=4+floor(rnd(i,3,9)*4),h=round((4+rnd(i,7,3)*4)*big+(still?0:abs(sin(clock*12+i*2.1))*3)),X=round(x+cos(a)*14*big),Y=round(y+sin(a)*6*big);box(INK,X-(w>>1)-1,Y-h-1,w+2,h+3);box(Z[i%Z.length],X-(w>>1),Y-h,w,h+1);box(RAMP.bone[2],X-(w>>1),Y-h,w,1)};
 shadow(x,y+5,34);for(let i=0;i<11;i++)if(sin(i/11*PI*2+.2)<0)plate(i);
 const h=e.lock?8:15;for(let r=0;r<h;r++){const w=1+round(r*.55),Y=y-h+r-1;box(INK,x-w-1,Y,w*2+2,1);box((r+floor(still?0:clock*36))%4<2?RAMP.steel[0]:RAMP.steel[2],x-w,Y,w*2,1)}box(INK,x-1,y-h-2,2,1);
 for(let i=0;i<11;i++)if(sin(i/11*PI*2+.2)>=0)plate(i)}
function drawFoe(e){const f=FOES[e.k];if(e.st==='under'){drawMound(e);return}const sk=sunk(e);const sway=e.stun>0?0:swayOf(e);let x=round(e.x+cos(e.dir)*sway);const y=round(e.y+sin(e.dir)*sway*.7);drawZone(e,x,y);
 const qa=faced(e),K_=skin(e),nl=LIMBS(e)&&!f.boss?legsLost(e):0,tell=['wind','aim','draw','crouch','sight'].includes(e.st),lift=f.fly?(f.boss?10:15)+sin(clock*3+e.x)*1.5:e.st==='leap'?sin(clamp(1-e.tm/.42,0,1)*PI)*22:nl===1&&e.mv?abs(sin(e.wk*1.4))*3:hopOf(e)-sinkOf(e)-sk*64+(e.st==='burst'?sin(clamp((e.dt-e.tm)/.44,0,1)*PI)*15:0),off=e.st==='idle'||e.stun>0||e.st==='daze';if(e.thr>0&&!paused)e.thr-=cutDt;if(freeze>0&&!paused)e.fl-=cutDt;
 const moving=!!e.mv;
 const fr=foeFrame(e,f,moving),dir=e.st==='idle'?0:f.boss&&!sideOn(e)?(sin(e.dir)<-.6?1:0):facing(qa),flip=dir===2&&cos(qa)<0,wh=e.fl>0,im=mech(K_,dir,fr,wh,off,MECH[e.k]?e.lost||'':''),ty=y+f.r-base(im)+2-lift;
 if(moving&&(f.boss||e.k==='breacher')&&!f.fly){const n=fr[0]==='w'||fr[0]==='r'?floor(+fr.slice(1).split('/')[0]/6):-1;if(n>=0&&n!==e.fs){e.fs=n;fx.dust(x+(n?6:-6),y+f.r,f.boss?4:2);snd('stomp');if(f.boss)fx.shake(e.st==='run'?3.5:1.8)}}
 const up=max(0,lift),feet=MECH[e.k]&&!nl&&!f.fly&&!(sk>0)?feetOf(K_,dir,fr,flip):null;underfoot(x,y+f.r,feet,up,f.r*2+(f.boss?22:8));
 if(e.st==='sight'){const L=ray(x,y,e.dir,190)?.d??190;g.globalAlpha=e.tm<.2?1:.45;for(let d=16;d<L;d+=e.tm<.2?2:5)box('#e8452e',x+cos(e.dir)*d,y-GUNZ+sin(e.dir)*d,2,1);g.globalAlpha=1}
 if(e.st==='draw'){g.globalAlpha=.75;for(let d=f.r+5;d<88;d+=5)box(RAMP[MECH[K_].bl][0],x+cos(e.dir)*d,y+sin(e.dir)*d,2,2);g.globalAlpha=1}
 if(e.st==='aim'){g.globalAlpha=.8;for(let d=f.r+6;d<(f.boss?230:110);d+=6)box('#d4652c',x+cos(e.dir)*d,y+sin(e.dir)*d,2,2);g.globalAlpha=1}
 if(!still&&e.fl>0)x+=floor(clock*30)&1?1:-1;else if(!still&&tell)x+=round(sin(clock*55)*.8);
 lit(x,y,()=>{if(sk>0){g.beginPath();g.rect(x-90,y-200,180,204+f.r);g.clip()}if(MECH[K_]?.wp)drawBlades(e,K_,x,y+f.r-1-lift,dir,fr,flip,wh,off);
 else if(e.k==='riveter'){const a=e.st==='idle'?PI/2:qa,k=max(0,e.hitT||0)*14;armed(K_,x,y+f.r-1-lift,dir,fr[0]==='a'||fr[0]==='h'?STAND:fr,flip,a-(flip?-1:1)*(k*.04+reelOf(e)*1.3),x+cos(a)*(3-k),y-GUNZ-lift+sin(a)*(1-k),'rivet',wh,0,off,e.lost||'')}
 else blit(im,x-im.width/2,ty,flip)},0,f.boss?90:MECH[e.k]?.wp?49:30,f.boss?150:e.st==='leap'?82:58,{gy:y+f.r,air:up,feet,v:castDir(x,y,S.p.x,S.p.y,f.boss?.55:.8)},f.boss?40:26);
 if(e.hitT>.2&&!f.boss&&e.k!=='tick'&&e.sh<0&&MECH[e.k]){const B=blowOf(e),R=B.r;g.fillStyle=MECH[K_].bl?RAMP[MECH[K_].bl][0]:'#c9c3ad';g.globalAlpha=min(1,(e.hitT-.2)*7);for(let k=-B.arc;k<=B.arc;k+=.6/R)for(let r=R-6*(1-abs(k)/B.arc);r<R+1;r++)g.fillRect(round(e.x+cos(e.dir+k)*r),round(y-GUNZ+2+sin(e.dir+k)*r*.8),1,1);g.globalAlpha=1} // a fist's reach, exactly as far as it counts
 if(e.gl>0&&!(e.stun>0)){const t=MECH[e.k]?.wp&&tipOf.get(e),R=f.boss?18:9;glints.push(t?[t[0],t[1],e.gl,e.gc]:[x+cos(e.dir)*R,y-(f.boss?34:e.k==='tick'?4:GUNZ+7)-lift+sin(e.dir)*R*.6,e.gl,e.gc])}
 if(!paused&&headAimed(e)&&e.st!=='idle'){const b=headBox(e),w=b.w/2+3,h=b.h/2+3;for(const i of[-1,1])for(const j of[-1,1]){box('#f0a868',b.x+i*w-(i>0?2:0),b.y+j*h,3,1);box('#f0a868',b.x+i*w,b.y+j*h-(j>0?2:0),1,3)}} // the cursor is on its head
 if(e.beams)for(const[a,L]of e.beams)drawBearing(e.x,e.y-GUNZ,a,L);
 if(!paused&&!(e.rk>0)&&(rip?rip.e===e:e===markE)){const r=f.r+9+sin(clock*9)*1.5,c='#e8b45a';for(const i of[-1,1])for(const j of[-1,1]){box(c,e.x+i*r-(i>0?4:0),y-14+j*(r+4),5,1);box(c,e.x+i*r,y-14+j*(r+4)-(j>0?4:0),1,5)}}
 if(e.k==='bulwark'&&!lost(e,'L')){const o=e.sa=(e.sa||0)+((shieldUp(e)?0:1)-(e.sa||0))*.2,C=cos(e.dir),side=abs(C)>.7,a=side?e.dir:e.dir-o*1.2*(C<-.3?-1:1),q=e.stun>0?RAMP.dark:RAMP.steel,rl=reelOf(e),push=rl?-9*rl:e.hitT>.1?6:0,cx=x+(side?C*mix(13+push,-9,o):cos(a)*(13+push)),cy=y-10-lift-rl*11+sin(a)*(6+push*.6)+(side?3*o:0)+(e.stun>0&&!rl?3:0),w=side?4:max(4,round(abs(sin(a))*18)+3);box(LINE,cx-w/2-1,cy-10,w+2,22);box(q[1],cx-w/2,cy-9,w,20);box(q[0],cx-w/2,cy-9,w,1);box(q[2],cx+w/2-2,cy-9,2,20);box(LINE,cx-w/2+1,cy-6,w-2,2);box(RAMP.haz[1],cx-w/2,cy+7,w,2);for(let k=0;k<5;k++)box(RUST[k%3],cx-w/2+rnd(k,1,3)*(w-1),cy-5+rnd(k,2,3)*12,1,2)}
 if((e.k==='breacher'||e.k==='foreman')&&freeze<=0&&!bare){const a=e.dir;if(e.st==='run'||e.st==='slam'||e.st==='aim')for(let k=0;k<2;k++)fx.smoke(x-cos(a)*f.r,y-15)}
 if(e.stun>0||e.st==='daze')for(let k=0;k<3;k++)if(random()<.4)box(k?'#d9a24a':'#f1ead0',x+rr(-f.r,f.r),ty+rr(8,22),1,2);
 if(!f.boss&&e.hp<e.mx&&S.time-(e.hc??-9)<2.5){const w=e.el?22:16;box(LINE,e.x-w/2-1,ty+1,w+2,4);box(e.el?ELITE[e.el].col:'#b5432f',e.x-w/2,ty+2,ceil(w*e.hp/e.mx),2)}}
let markE=null; // the one machine close enough to grab or slice
// blades and hand cannons: one weapon to a hand, in the colour of the lens
const tellOf=e=>['wind','aim','draw','crouch','sight','dash','leap'].includes(e.st);
function drawBlades(e,k,x,y,dir,fr,flip,wh,off){const q=skel(k,dir,fr),o=q.o,im=mech(k,dir,fr,wh,off,e.lost||''),m=flip?-1:1,sy=y+3-q.h+q.top+4,X=x+q.U*m,sd=dir===1?-1:1,s=flip?-1:1,F=e.st==='idle'?PI/2:faced(e),jt=RAMP[o.jt],rl=reelOf(e),down=e.stun>0&&!(e.rk>0)||e.st==='idle',hy=y-(o.ll+o.th*.45),restAt=(h,s)=>dir===2&&h?F+s*.75:lowAt(F,s,o.wp2);
 const swing=h=>{const s=dir===2?(flip?-1:1):h?1:-1,sag=PI/2-s*.5;if(down)return sag;if(e.rk>0){const t=reelT(e),up=arcAt(F,s,-2.5);return t<.24?mix(arcAt(F,s,.3),up,outQ(t/.1)):up+angDiff(sag,up)*ease(t,.24,PARRY.reel)}if(e.st==='dash'||e.st==='leap')return arcAt(F,s,-2.3);if(e.st==='draw'||e.st==='crouch')return arcAt(F,s,-(1+1.3*(1-clamp(e.tm/.4,0,1))));if(e.hitT>0&&e.sh===h)return arcAt(F,s,slashAt(e.hitT));if(e.st==='wind'&&handOf(e)===h)return mix(arcAt(F,s,-2.35)-(dir===1?s*.35:0),restAt(h,s),clamp((e.tm/(e.tw||.4)-.35)/.65,0,1));return restAt(h,s)};
 const at_=h=>dir===2?[X+m*o.W*(h?.75:-.75),sy]:[X+(h?1:-1)*sd*o.W,sy];
 const hand=h=>{if(lost(e,h?'L':'R'))return;const wp=h?o.wp2:o.wp,k=e.hitT>0||tellOf(e)?0:armSwing(q.P.ph,dir===2?0:dir,h),far=dir===2&&h===1,r=far||dir===0&&k<-.5?deep(RAMP[o.main]):RAMP[o.main],ox=dir===2?m*((h?6:-1)+k*2.4):(h?1:-1)*sd*((o.wp2==='blade'?o.W+1:8)-max(0,k)*1.5),oy=dir===2?-abs(k)*.8:swingY(k,dir,wp?.7:1),el=dir===2?1:(h?1:-1)*sd;
  if(!wp){const gx=rl?x+ox*1.4-cos(F)*6*rl:down||k?x+ox:x+cos(F)*11+ox*.4,gy=rl?hy+4-15*rl:down||k?hy+8+(down?0:oy):hy+sin(F)*6;limb(...at_(h),gx,gy,r,o.fw,0,jt,null,el);return}
  const gun=wp==='pistol',a=gun?e.st==='sight'||e.hitT>0||e.st==='rest'?F:PI/2-s*.7:swing(h),rk=gun&&e.st==='rest'?max(0,e.tm-.3)*20:0,cut_=!gun&&e.hitT>0&&e.sh===h&&!down&&!(e.rk>0)?edgeOf(e,h,e.hitT):0,gx=cut_?cut_[0]:x+ox-cos(F)*5*rl+cos(a)*(gun?7-rk:4),gy=cut_?cut_[1]:hy+3+oy-9*rl+sin(a)*(gun?5-rk:3);
  if(e.hitT>.13&&e.sh===h&&!gun){const s=dir===2?(flip?-1:1):h?1:-1;for(let k=52;k>=0;k--){const t=e.hitT+k*.0011;if(t>.34)continue;const b=arcAt(F,s,slashAt(t));g.fillStyle=k<18?'#f4efdc':RAMP[o.bl][0];g.globalAlpha=(1-k/53)*min(1,(e.hitT-.13)*14);for(let R=21+k*.15;R<32;R++)g.fillRect(round(gx+cos(b)*R),round(gy+sin(b)*R),1,1)}g.globalAlpha=1} // the edge leaves a streak exactly where it has been
  if(handOf(e)===h||gun)tipOf.set(e,[gx+cos(a)*(gun?17:26),gy+sin(a)*(gun?17:26)]);
  if(far){limb(...at_(h),gx,gy,r,o.fw,0,jt);weaponArt(gx,gy,a,wp,0,RAMP[o.bl])}else{weaponArt(gx,gy,a,wp,0,RAMP[o.bl]);limb(...at_(h),gx-cos(a),gy-sin(a),r,o.fw,0,jt,null,el)}};
 const body=()=>blit(im,x-im.width/2,y-base(im)+3,flip);if(dir===1){const late=[0,1].filter(h=>(h?o.wp2:o.wp)==='blade'&&sin(swing(h))>.35);for(const h of[0,1])if(!late.includes(h))hand(h);body();late.forEach(hand)}else if(dir===2){hand(1);body();hand(0)}else{body();hand(0);hand(1)}}
// a dead machine keeps its feet for a moment, topples, and stays on the floor as wreckage
let wrecks=[];
function drawWreck(w){const f=FOES[w.k],im=mech(w.s_||w.k,w.dir,'x',w.t<-1.44||w.t>=0&&w.t<.05,1,w.lost),u=clamp(w.t/.42,0,1),lift=w.fly*(1-u*u),A=w.t<0?sin(clock*50)*.04:(u*u+(u===1?sin(min(1,(w.t-.42)/.18)*PI)*-.07:0))*PI/2*w.s;
 if(w.t<.5)shadow(w.x,w.y+f.r-1,f.r*2+8);g.save();g.translate(round(w.x),round(w.y+f.r-lift));g.rotate(A);if(w.fl)g.scale(-1,1);g.drawImage(im,-im.width/2,-base(im)+2);g.restore()}
function stepWrecks(dt){wrecks=wrecks.filter(w=>{const f=FOES[w.k],t0=w.t;w.t+=dt;if(w.t<0){if(floor(t0/.17)!==floor(w.t/.17)){fx.blast(w.x+rr(-16,16),w.y-rr(4,38),rr(12,20));snd('boom')}return true}
  w.x+=w.vx*dt;w.y+=w.vy*dt;w.vx*=.9;w.vy*=.9;if(solid(floor(w.x/T),floor(w.y/T))){w.x-=w.vx*dt*1.2;w.y-=w.vy*dt*1.2;w.vx=w.vy=0}
  if(t0<.42&&w.t>=.42){const h=f.boss?26:12;fx.dust(w.x+w.s*h*.6,w.y+4,f.boss?30:6);fx.blood(w.x+w.s*h,w.y,w.s>0?0:PI,f.boss?60:12,3);fx.pool(w.x+w.s*h,w.y+2,f.boss?40:13);snd(f.boss?'boom':'slam');fx.shake(f.boss?11:1.5)}
  if(w.t<.62)return true;
  const im=mech(w.s_||w.k,w.dir,'x',0,1,w.lost);if(!solid(floor(w.x/T),floor(w.y/T))){jg.save();jg.imageSmoothingEnabled=false;jg.globalAlpha=.72;jg.translate(round(w.x),round(w.y+f.r-2));jg.rotate(PI/2*w.s);if(w.fl)jg.scale(-1,1);jg.drawImage(im,-im.width/2,-base(im)+2);jg.restore();scrub(w.x,w.y,f.boss?70:40)}return false})}
// wreckage must not lie on top of walls
function scrub(x,y,R){for(let j=floor((y-R)/T);j<=(y+R)/T;j++)for(let i=floor((x-R)/T);i<=(x+R)/T;i++)if(solid(i,j)){jg.clearRect(i*T,j*T,T,T);bitG.clearRect(i*T,j*T,T,T)}}
// a piece comes to rest: a dark edge under it, then the piece itself, above all the blood, and there it stays
const inkCut=im=>{const c=mk(im.width,im.height),x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=INK;x.fillRect(0,0,c.width,c.height);return c};
function layDown(q){const d=inkCut(q.im);bitG.imageSmoothingEnabled=false;for(const[im,a,b,o]of[[d,-1,0,.8],[d,1,0,.8],[d,0,-1,.8],[d,0,1.4,.9],[q.im,0,0,1]]){bitG.save();bitG.globalAlpha=o;bitG.translate(round(q.x)+a,round(q.y)+b);bitG.rotate(q.r);bitG.drawImage(im,-im.width/2,-im.height/2);bitG.restore()}}
function drawBearing(x,y,a,L){g.globalAlpha=.7;for(let d=16;d<L;d+=9)box('#c9b68a',x+cos(a)*d,y+sin(a)*d,2,1);g.globalAlpha=1} // where the guns are about to sweep
function drawProp(o){const x=o.x,y=o.y,b=sin(clock*3)*1.2;
 if(o.k==='depot'){shadow(x,y+7,34);box(INK,x-17,y-16,34,24);box('#a5a28f',x-16,y-15,32,14);box('#6f7065',x-16,y-1,32,8);box('#b8662f',x-16,y-3,32,2);box(INK,x-12,y-13,14,8);box('#8fb08a',x-11,y-12,floor(4+(clock*3)%8),1);box('#8fb08a',x-11,y-10,8,1);box('#8fb08a',x-11,y-8,5,1);box('#4f6d71',x+6,y-12,6,8);box('#b9cdca',x+7,y-12,2,8);box('#4c4e45',x-10,y+2,20,2)}
 else if(o.k==='chest'){shadow(x,y+5,16);const c=o.vault?'#c9a24a':'#9db5a8';box(INK,x-8,y-7,16,13);box('#8d8c7e',x-7,y-6,14,5);box('#5f6056',x-7,y,14,5);if(o.done){box(INK,x-6,y-5,12,5)}else{box(c,x-2,y-2,4,4);circ(x,y,12+b,c)}}
 else if(o.k==='valve'){ // breaker cabinet: lever up and red while live, down and green once thrown
  const c=o.done?'#8fb08a':'#d0492f',ly=o.done?y-3:y-15;shadow(x,y+8,24);box(INK,x-11,y-20,22,29);box('#8d8c7e',x-10,y-19,20,2);box('#6f7065',x-10,y-17,20,24);box('#4c4e45',x-10,y+3,20,4);box('#b8924a',x-10,y+1,20,2);for(let k=0;k<20;k+=4)box(INK,x-10+k,y+1,2,2);box(INK,x-3,y-15,6,15);box('#2e302a',x-2,y-14,4,13);box(INK,x-6,ly-1,12,5);box(c,x-5,ly,10,3);box(o.done||sin(clock*6)>0?c:'#4a2a20',x+5,y-16,3,3)}
 else if(o.k==='lift'){disk(x,y,20,INK);disk(x,y,18,'#8d8c7e');disk(x,y,14,'#2e302a');circ(x,y,16,'#b8662f',2);for(let k=0;k<3;k++){const q=(clock*.8+k/3)%1;circ(x,y,14*(1-q),'#8fb08a')}}}
// ---- effects ----
let arcs=[],pools=[],gibs=[],flashL=[],parts=[],puffs=[],rings=[],ghosts=[],beams=[],blasts=[],flashT=[],shakeN=0,freeze=0,sparksL=[],flares=[],kx=0,ky=0,zoom=0,slowT=0,hurtT=0,lowT=0;
const numOf=new WeakMap;
const fx={shake(n){if(!still)shakeN=max(shakeN,n)},stop(t){freeze=max(freeze,t)},hurt(){hurtT=.25;S.p.hf=.1},low(){lowT=.4},
 bits(x,y,cols,n){for(let k=0;k<n&&parts.length<800;k++){const a=random()*6.3,v=15+random()*90;parts.push({x,y,z:4+random()*8,vx:cos(a)*v,vy:sin(a)*v*.8,vz:40+random()*110,c:pick(cols),s:random()<.3?3:random()<.6?2:1})}},
 arc(x0,y0,x1,y1){if(arcs.length>=60)return;const n=max(2,ceil(hypot(x1-x0,y1-y0)/6)),P=[];for(let k=0;k<=n;k++){const e=k===0||k===n?0:4;P.push(x0+(x1-x0)*k/n+rr(-e,e),y0+(y1-y0)*k/n+rr(-e,e))}arcs.push({P,t:rr(.05,.12)});if(random()<.3)fx.sparks(x1,y1,random()*6.3,2)},
 smoke(x,y,vx=0,vy=0){if(puffs.length<260)puffs.push({x,y,vx:vx+rr(-8,8),vy:vy-rr(8,24),t:0,l:rr(.5,1.1),r:rr(3,7),c:'#6b6960'})},
 puff(x,y,n){for(let k=0;k<n;k++){const a=random()*6.3,v=rr(10,60);fx.smoke(x,y,cos(a)*v,sin(a)*v)}},
 tile(x,y,m,dead){const Z=ZONES[S.zone],c={[ROCK]:Z.rock,[VEIN]:[...Z.rock,Z.accent],[PANEL]:Z.panel,[PIPE]:['#3a3c35','#9a5f36','#5c5f55'],[CONC]:['#807f75','#9b998c','#504f47'],[CRATE]:['#5f6148','#7c7d61','#3d3f2e'],[TANK]:['#b8502f','#b3a987','#5a2419'],[MACH]:['#51544b','#6f7266','#8fb08a']}[m]||['#fff'];fx.bits(x*T+8,y*T+8,c,dead?13:3);if(!dead&&flashT.length<40)flashT.push({x,y,t:.06});snd(dead?'break':'thud',m)},
 ring(x,y,r,c){rings.push({x,y,r,c,t:0})},ghost(p){ghosts.push({x:p.x,y:p.y,t:.16,f:cos(heroQ??p.face)<0,d:facing(heroQ??p.face),n:floor(mine*24)%WALK})},spike(x,y,a,L){beams.push({x,y,a,L,t:.3})},
 // z = how high it leaves the body. Every drop that lands stays on the floor
 blood(x,y,a,n,z=10){for(let k=0;k<n&&parts.length<900;k++){const b=a+rr(-.55,.55)*(1+random()),v=rr(15,150)*(random()<.3?1.4:.8);parts.push({x:x+rr(-2,2),y:y+rr(-1,1),z:z+rr(-3,3),vx:cos(b)*v,vy:sin(b)*v*.75,vz:rr(-10,95),c:BLOOD[floor(random()*4)],s:random()<.25?3:random()<.6?2:1,wet:1})}},
 pool(x,y,r){if(pools.length<40)pools.push({x,y,r,t:0})},
 gib(x,y,z,slot,from,a){if(gibs.length<260)gibs.push({x,y,z,im:partPic(slot,from),vx:cos(a)*rr(40,90),vy:sin(a)*rr(30,60),vz:rr(70,130),r:random()*6,vr:rr(-14,14)})},
 gunfire(i,a,type){const p=S.p,back=i>1,o=muz[i]||[0,-GUNZ],L={chain:21,scatter:19,rifle:31,shell:17}[type]||19,_=a=o[2]??a,x=p.x+o[0]+cos(a)*L,y=p.y+o[1]+sin(a)*L,big=WEAPONS[type].rec>60;flares.push({x,y,t:back?.05:.08,s:back?4:big?12:6,a});if(!back&&(big||random()<.25))for(let k=0;k<(big?4:1)&&puffs.length<220;k++)puffs.push({x,y,vx:cos(a)*rr(20,90)+rr(-10,10),vy:sin(a)*rr(20,90)-8,t:0,l:rr(.2,.5),r:rr(1.5,3.5),c:'#a9a596'});parts.push({x:p.x+o[0],y:p.y,z:-o[1],vx:-sin(a)*45+rr(-14,14),vy:cos(a)*30+rr(-10,10),vz:rr(60,100),c:'#a9853f',s:big?2:1});if(!still&&flashL.length<8)flashL.push({x,y,t:.05,r:big?70:34})},
 kick(a,n){if(!still){kx+=cos(a)*n;ky+=sin(a)*n}},punch(n){if(!still)zoom=max(zoom,n)},slow(t){slowT=t},
 sparks(x,y,a,n){for(let k=0;k<n&&sparksL.length<160;k++){const b=a+rr(-.75,.75),v=rr(90,280);sparksL.push({x,y,vx:cos(b)*v,vy:sin(b)*v-20,t:rr(.1,.28)})}if(flares.length<20)flares.push({x,y,t:.08,s:n>8?9:5})},
 muzzle(x,y,a,big){flares.push({x,y,t:.07,s:big?11:6,a});for(let k=0;k<(big?6:random()<.4?1:0);k++)puffs.push({x,y,vx:cos(a)*50,vy:sin(a)*50-6,t:0,l:rr(.2,.5),r:rr(1.5,3.5),c:'#a9a596'});if(!big)parts.push({x:x-cos(a)*12,y:y+GUNZ,z:GUNZ,vx:-sin(a)*40+rr(-10,10),vy:cos(a)*40,vz:70,c:'#a9853f',s:1})},
 dust(x,y,n){for(let k=0;k<n&&puffs.length<300;k++){const a=random()*6.3,v=rr(15,30+n*3);puffs.push({x:x+cos(a)*3,y:y+sin(a)*2,vx:cos(a)*v,vy:sin(a)*v*.6-3,t:0,l:rr(.3,.75),r:rr(1.5,3.5+min(3,n*.12)),c:ZONES[S.zone].rock[1]})}},
 crater(x,y,r){jg.fillStyle=INK;for(let k=0;k<9;k++){let a=k/9*6.28+random()*.5,X=x,Y=y;const L=r*rr(.6,1.15);for(let d=0;d<L;d++){X+=cos(a);Y+=sin(a)*.85;a+=rr(-.28,.28);jg.globalAlpha=.75*(1-d/L*.6);jg.fillRect(round(X),round(Y),d<L*.4?2:1,1)}}jg.globalAlpha=.3;for(let j=-r*.5;j<r*.5;j++){const q=sqrt(r*r*.25-j*j);jg.fillRect(round(x-q),round(y+j*.85),round(q*2),1)}jg.globalAlpha=1;scrub(x,y,r*1.3)},
 wreck(e,from){const f=FOES[e.k];if(e.k==='kettle'||e.st==='under')return;const a=from?atan2(e.y-from.y,e.x-from.x):random()*6.3;wrecks.push({k:e.k,s_:skin(e),x:e.x,y:e.y,dir:e.k==='tick'||e.k==='drone'?0:f.boss?0:facing(e.dir),fl:!f.boss&&cos(e.dir)<0&&facing(e.dir)===2,t:f.boss?-1.5:0,s:cos(a)<0?-1:1,vx:f.boss?0:cos(a)*70,vy:f.boss?0:sin(a)*70,fly:f.fly?15:0,lost:MECH[e.k]?'A'+(e.lost||''):''})},
 hit(e,d,c,tag){const o=numOf.get(e),say_=q=>(q.tag?q.tag+' ':'')+round(q.v);if(o&&o.t<.5&&nums.includes(o)){o.v+=d;o.tag=tag||o.tag;if(tag&&!o.big)o.c='#f0a868';o.s=say_(o);o.t=min(o.t,.12);if(c){o.c='#ffd23a';o.big=1}return}const n={x:e.x+rr(-3,3),y:e.y-FOES[e.k].r-14,s:'',v:d,tag,c:c?'#ffd23a':tag?'#f0a868':'#fff',big:c,t:0};n.s=say_(n);if(nums.length<60)nums.push(n);numOf.set(e,n)}, // fast hits add up into one number
 num:addNum,
 blast(x,y,r){fx.shake(7);fx.stop(.04);blasts.push({x,y,r,t:0});fx.bits(x,y,['#fff','#c98f45','#b8502f'],18);fx.puff(x,y,12);jg.fillStyle=INK;jg.globalAlpha=.35;for(let k=0;k<200;k++){const a=random()*6.3,d=random()*r*.8;jg.fillRect(round(x+cos(a)*d),round(y+sin(a)*d),2,2)}jg.globalAlpha=1}};
function wipeFx(){arcs=[];cut=null;hum(0);$('cutui').classList.remove('on');$('hud').classList.remove('cutting');hangLamps();pools=[];gibs=[];flashL=[];rip=null;parts=[];puffs=[];rings=[];ghosts=[];nums=[];beams=[];blasts=[];flashT=[];sparksL=[];flares=[];trail=[];rigNow=swT=null;clashes=[];impact=null;wrecks=[];kx=ky=zoom=slowT=0;inFocus=lag=foc=0;eyes=[];muffle(0);freeze=shakeN=hurtT=0;jg.clearRect(0,0,W*T,H*T);bitG.clearRect(0,0,W*T,H*T);allDirty();cam={x:S.p.x-VW/2,y:S.p.y-VH/2}}
// a pool keeps spreading for a couple of seconds, round the feet of walls
function stepPools(dt){pools=pools.filter(q=>{q.t+=dt/1.8;const n=ceil(dt*q.r*9);for(let k=0;k<n;k++){const a=random()*6.283,u=sqrt(min(1,q.t)),d=q.r*u*sqrt(random())*(.8+.25*sin(a*3+q.x)),X=round(q.x+cos(a)*d),Y=round(q.y+sin(a)*d*.6);if(at(floor(X/T),floor(Y/T))===0){jg.globalAlpha=.85;jg.fillStyle=random()<.08?BLOOD[0]:random()<.5?BLOOD[1]:BLOOD[3];const w=random()<.5?3:2;jg.fillRect(X,Y,w,w-1)}}jg.globalAlpha=1;return q.t<1})}
function stepGibs(dt){gibs=gibs.filter(q=>{q.vz-=420*dt;q.z+=q.vz*dt;const nx=q.x+q.vx*dt,ny=q.y+q.vy*dt;if(!solid(floor(nx/T),floor(ny/T))){q.x=nx;q.y=ny}else q.vx=q.vy=0;q.r+=q.vr*dt;if(random()<dt*40)fx.blood(q.x,q.y,random()*6,1,max(1,q.z));
 if(q.z<=0){if(q.big&&!q.lay){q.lay=1;q.vr*=.3}if(q.vz<-70){q.z=0;q.vz*=-.35;q.vx*=.5;q.vy*=.5;q.vr*=.4;snd(q.bit?'chunk':'flesh');return true}layDown(q);scrub(q.x,q.y,20);if(!q.bit||q.big&&random()<.5)fx.pool(q.x,q.y+1,6);return false}return true})}
const spinPic=(im,x,y,r)=>{g.save();g.translate(round(x),round(y));g.rotate(r);g.drawImage(im,-round(im.width/2),-round(im.height/2));g.restore()};
const glow=(r=>{const c=mk(128,128),x=c.getContext('2d');for(let k=8;k>0;k--){x.fillStyle=`rgba(0,0,0,${.2+(8-k)*.01})`;x.beginPath();x.arc(64,64,k*8,0,7);x.fill()}return c})();
const light=(x,y,r,a=1)=>{x-=cam.x;y-=cam.y;if(x<-r||y<-r||x>VW+r||y>VH+r)return;dg.globalAlpha=a;dg.drawImage(glow,x-r,y-r,r*2,r*2)};
// The rules tick 60 times a second and screens don't, so whatever moves is drawn part of the way between its last two ticks, on whole pixels.
const was=new WeakMap,movers=()=>[S.p,...S.E,...S.shots,...S.items],eye={x:0,y:0};
const worldly=o=>!!(o.mx||o.foe); // machines and their rounds wait for the world, you and yours don't
function note(all=true){for(const o of movers()){if(!all&&worldly(o))continue;const w=was.get(o);if(w){w[0]=o.x;w[1]=o.y}else was.set(o,[o.x,o.y])}}
function draw(dt){const p=S.p,still_=freeze>0||cut,k0=still_?1:clamp(acc*60,0,1),k1=still_?1:clamp(since()*60,0,1),put=[];for(const o of movers()){const k=worldly(o)?k1:k0,w=was.get(o),dx=w?o.x-w[0]:0,dy=w?o.y-w[1]:0,far=dx*dx+dy*dy>500;put.push(o,o.x,o.y);if(!far){o.x-=dx*(1-k);o.y-=dy*(1-k)}if(o===p){eye.x=o.x;eye.y=o.y}if(o.k||o===p){o.x=round(o.x);o.y=round(o.y)}}
 try{drawAll(dt)}finally{for(let i=0;i<put.length;i+=3){put[i].x=put[i+1];put[i].y=put[i+2]}}}
// an arrow on the edge of the screen while the boss is past it
function pointAt(ox,oy){const e=S.E.find(q=>FOES[q.k].boss&&!q.dead);if(!e)return;const X=e.x,Y=e.y-14;if(X>ox-4&&X<ox+VW+4&&Y>oy-12&&Y<oy+VH+14)return;const x=clamp(X,ox+13,ox+VW-13),y=clamp(Y,oy+30,oy+VH-30),a=atan2(Y-y,X-x),c=cos(a),s=sin(a),b=still?0:sin(clock*7)*1.5;for(const[col,w]of[[INK,5],['#e8703a',3]])for(let k=0;k<8;k++)for(const q of[-1,1])box(col,x+c*(b-k)-s*k*q-w/2,y+s*(b-k)+c*k*q-w/2,w,w)}
function drawShots(){for(const s of S.shots){const a=atan2(s.vy-(s.vz||0),s.vx),y=s.y-(s.z??GUNZ),c=cos(a),n=sin(a);box(LINE,s.x-1,s.y,3,1);
  if(s.he){for(let k=-3;k<4;k++)box(LINE,s.x-c*k-3,y-n*k-3,6,6);for(let k=-3;k<4;k++)box(k<-1?RAMP.haz[1]:RAMP.steel[1],s.x-c*k-2,y-n*k-2,4,4);if(!paused&&random()<.6)fx.smoke(s.x-c*5,y-n*5);continue}
  const L=s.foe?6:{rifle:22,chain:8,scatter:5}[s.ty]||8;for(let k=0;k<L;k++){g.globalAlpha=1-k/L*.8;box(k<2?s.foe?'#f0c9a0':'#fff6dc':s.foe?'#c2542a':'#c9a45c',s.x-c*k-1,y-n*k-1,k<2?3:2,k<2?3:2)}g.globalAlpha=1}}
function drawAll(rt){const dt=rt*rateNow(); // rt = your seconds, dt = the world's
 const p=S.p,cl=(v,view,world)=>clamp(v-view/2,-12,max(-12,world+12-view)),k=min(1,rt*8),lead=aim.on&&!TOUCH?.12:0;
 if(cut){const q=min(1,cutDt*9),o=cut.o;cam.x+=((p.x*.25+cut.e.x*.75)-VW/2-cam.x)*q;cam.y+=(o.y+o.core[1]+2-VH/2-cam.y)*q}else{cam.x+=(cl(eye.x+(aim.x-VW/2)*lead,VW,W*T)-cam.x)*k;cam.y+=(cl(eye.y+(aim.y-VH/2)*lead,VH,H*T)-cam.y)*k}markE=paused||cut?null:ripTarget()||cutTarget();
 const f60=dt*60,r60=rt*60,ox=p.x-round(eye.x-cam.x-(random()-.5)*shakeN-kx),oy=p.y-round(eye.y-cam.y-(random()-.5)*shakeN-ky);if(dt){const k=.78**r60;kx*=k;ky*=k;zoom*=.8**r60;if(zoom<.002)zoom=0;stepWrecks(dt);trail=trail.filter(q=>(q.t-=rt)>0);stepPools(dt);stepGibs(dt)}if(dt)shakeN*=.86**r60;if(shakeN<.4)shakeN=0;p.hf=(p.hf||0)-rt;surge=max(0,surge-rt);
 const vis=(x,y,m=40)=>x>ox-m&&y>oy-m&&x<ox+VW+m&&y<oy+VH+m;
 g.setTransform(1,0,0,1,0,0);g.fillStyle=INK;g.fillRect(0,0,VW,VH);g.translate(-ox,-oy);
 for(let j=max(0,floor(oy/T/C));j<=min(CH-1,floor((oy+VH)/T/C));j++)for(let i=max(0,floor(ox/T/C));i<=min(CW-1,floor((ox+VW)/T/C));i++){const n=j*CW+i;if(dirty.has(n)||!chunks[n]){drawChunk(n);dirty.delete(n)}g.drawImage(chunks[n],i*C*T,j*C*T)}
 const sx=clamp(ox,0,W*T-1),sy=clamp(oy,0,H*T-1),sw=min(VW,W*T-sx),sh=min(VH,H*T-sy);g.drawImage(junk,sx,sy,sw,sh,sx,sy,sw,sh);g.drawImage(litter,sx,sy,sw,sh,sx,sy,sw,sh);
 flashT=flashT.filter(f=>{if(solid(f.x,f.y)){g.globalAlpha=.6;box('#fff',f.x*T,f.y*T,16,16);g.globalAlpha=1}return(f.t-=dt)>0});
 for(const m of S.marks){const u=1-m.t/m.t0;g.globalAlpha=.28;disk(m.x,m.y,m.r*u,m.p?'#a08a55':'#a83c25');g.globalAlpha=1;circ(m.x,m.y,m.r,m.p?'#e6cf95':'#e0602f',1);if(m.arc){const x=m.sx+(m.x-m.sx)*u,y=m.sy+(m.y-m.sy)*u-sin(u*PI)*60;box(INK,x-5,y-5,10,10);box('#8b897b',x-4,y-4,8,8);box('#b8662f',x-4,y-1,8,2)}}
 for(const r of S.rooms)if(r.k==='room'||r.k==='valve')for(let n=0;n<2;n++){const a=rnd(r.x,r.y,n),x=(r.x+2+floor(a*(r.w-4)))*T+8,y=(r.y+2+floor(rnd(r.y,r.x,n+4)*(r.h-4)))*T+8;if(vis(x,y,50)&&!solid(floor(x/T),floor(y/T)))husk(['welder','riveter','bulwark'][floor(a*97)%3],x,y,a)}
 for(const l of lamps)if(vis(l.x,l.y))drawLamp(l);
 for(const o of S.props)if(vis(o.x,o.y))drawProp(o);
 for(const i of S.items){if(!vis(i.x,i.y))continue;const b=abs(sin(clock*4+i.x))*2;
  if(i.k==='scrap'){box(INK,i.x-3,i.y-2-b,6,5);box('#b8b5a2',i.x-2,i.y-1-b,3,2);box('#c98f45',i.x+1,i.y-b,1,2);box('#5c5d52',i.x-2,i.y+1-b,3,1)}
  else if(i.k==='heal'){box(INK,i.x-3,i.y-7-b,6,11);box('#7b7e75',i.x-2,i.y-6-b,4,2);box('#a3201c',i.x-2,i.y-4-b,4,4);box('#f0705a',i.x-2,i.y-4-b,1,4);box('#565950',i.x-2,i.y-b,4,1);box('#cfcdc4',i.x-1,i.y+1-b,1,3)}
  else{const c=RAR[i.it.rar].g;g.globalAlpha=.35;box(c,i.x-1,i.y-34,3,34);g.globalAlpha=.18;box(c,i.x-3,i.y-26,7,26);g.globalAlpha=1;if(i.it.from){const u=max(0,i.t||0)/.55;shadow(i.x,i.y+3,10);spinPic(partPic(i.it.slot,i.it.from),i.x,i.y-4-b-sin(u*PI)*26,1.2+u*9);continue}box(INK,i.x-6,i.y-6-b,12,11);box(c,i.x-5,i.y-5-b,10,9);box('#fff',i.x-5,i.y-5-b,10,2);box(INK,i.x-2,i.y-2-b,4,3)}}
 ghosts=ghosts.filter(q=>{g.globalAlpha=max(0,q.t*1.6);{const m=mech('hero',q.d,'r'+q.n,1);blit(m,q.x-m.width/2,q.y+6-base(m),q.f&&q.d===2)};g.globalAlpha=1;return(q.t-=rt)>0});
 const L=S.E.filter(e=>!e.dead&&vis(e.x,e.y,FOES[e.k].boss?90:40)&&shown(e)&&!(cut&&cut.e===e)).map(e=>[e.y+(FOES[e.k].fly?30:0),()=>drawFoe(e)]);if(!cut)L.push([p.y,drawHero]);for(const w of wrecks)if(inView(w.x,w.y))L.push([w.y-1,()=>drawWreck(w)]);L.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());
 if(cut){g.globalAlpha=min(.8,(CUTT-cut.t)*5);g.fillStyle='#0c1419';g.fillRect(ox,oy,VW,VH);g.globalAlpha=1;shadow(cut.e.x,cut.e.y+4,20);(p.y>cut.e.y?[drawCut,drawHero]:[drawHero,drawCut]).forEach(q=>q())}
 for(const b of S.booms)if(b.sx!==undefined){const u=1-b.t/b.t0,x=b.sx+(b.x-b.sx)*u,y=b.sy+(b.y-b.sy)*u-sin(u*PI)*40;circ(b.x,b.y,b.r,'#fff');box(INK,x-4,y-4,8,9);box('#83a3a6',x-3,y-3,6,7);box('#fff',x-2,y-3,2,6)}else if(b.t>0)disk(b.x,b.y,7,'#e8dcc0');
 if(!foc)drawShots();
 for(const q of gibs)spinPic(q.im,q.x,q.y-q.z,q.r);
 parts=parts.filter(q=>{q.vz-=420*dt;q.z+=q.vz*dt;const nx=q.x+q.vx*dt,ny=q.y+q.vy*dt;if(solid(floor(nx/T),floor(ny/T))){q.vx*=-.4;q.vy*=-.4}else{q.x=nx;q.y=ny}
  if(q.z<0){q.z=0;if(q.wet){q.lx=clamp(q.vx*.05,-4,4);q.ly=clamp(q.vy*.05,-3,3);q.vz=0}q.vz*=-.4;q.vx*=.5;q.vy*=.5;if(abs(q.vz)<18){const X=round(q.x),Y=round(q.y);if(at(floor(X/T),floor(Y/T))===0){if(q.wet){jg.globalAlpha=.8;jg.fillStyle=q.c;jg.fillRect(X,Y,q.s+1,q.s>1?2:1);if(q.s>1)jg.fillRect(X+round(q.lx||0),Y+round(q.ly||0),2,1);jg.globalAlpha=1}else{jg.fillStyle=INK;jg.fillRect(X,Y+1,q.s,q.s);jg.fillStyle=q.c;jg.fillRect(X,Y,q.s,q.s)}}return false}}box(q.c,q.x,q.y-q.z,q.s,q.s);return true});
 sparksL=sparksL.filter(q=>{const x=q.x+q.vx*dt,y=q.y+q.vy*dt;g.fillStyle=q.t>.12?'#fff3d0':'#c98f45';const n=ceil(hypot(q.vx,q.vy)*.02);for(let k=0;k<n;k++)g.fillRect(round(x-q.vx*.004*k),round(y-q.vy*.004*k),1,1);q.x=x;q.y=y;const k=.9**f60;q.vx*=k;q.vy=q.vy*k+6*f60;return(q.t-=dt)>0});
 flares=flares.filter(q=>{const s=q.s*(q.t/.08);for(let k=0;k<(q.a===undefined?4:3);k++){const a=q.a===undefined?k*PI/2+.6:q.a+(k-1)*.7,L=s*(k===1&&q.a!==undefined?1.6:1);for(let d=0;d<L;d++)box(d<L*.6?'#fffbe8':'#d9a24a',q.x+cos(a)*d-1,q.y+sin(a)*d-1,d<L*.4?3:2,d<L*.4?3:2)}return(q.t-=rt)>0});
 beams=beams.filter(b=>{const u=1-b.t/.3,y0=b.y-GUNZ,h=min(b.L,b.L*u*4),c=cos(b.a),n=sin(b.a);g.globalAlpha=.5*(1-u);for(let d=12;d<h;d+=2)box('#cfcab8',b.x+c*d-1+sin(d*.4)*u*3,y0+n*d-1+cos(d*.4)*u*3,2,2);g.globalAlpha=1;
  if(u<.5){for(let d=0;d<26;d++)box(LINE,b.x+c*(h-d)-2,y0+n*(h-d)-2,5,5);for(let d=0;d<26;d++){const w=d<6?1+d/3:3;box(d<6?RAMP.bone[0]:RAMP.steel[d%5===0?2:0],b.x+c*(h-d)-w/2,y0+n*(h-d)-w/2,w,w)}}return(b.t-=rt)>0});
 rings=rings.filter(r=>{r.t+=dt*3.6;circ(r.x,r.y,r.r*(1-(1-min(1,r.t))**3),r.c||'#fff',2);return r.t<1});
 blasts=blasts.filter(r=>{r.t+=dt*4;const u=min(1,r.t);g.globalAlpha=1-u;disk(r.x,r.y,r.r*(1-(1-u)**3),u<.3?'#fff':u<.6?'#e3bb78':'#c9632f');g.globalAlpha=1;return r.t<1});
 if(!cut&&!dbg.see)drawLight(ox,oy);if(foc||inFocus){drawFocus(rt,ox,oy);if(foc)drawShots()}drawGlints();if(!cut)drawClashes(cutDt);if(!cut&&!S.p.over)drawGuard(p,p.y-GUNZ+3);flashL=flashL.filter(q=>(q.t-=dt)>0);
 puffs=puffs.filter(q=>{q.t+=dt/q.l;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.96**f60;q.vy*=.97**f60;if(vis(q.x,q.y)){g.globalAlpha=max(0,.5*(1-q.t));disk(q.x,q.y,q.r*(1+q.t*1.4),q.c);g.globalAlpha=1}return q.t<1});
 arcs=arcs.filter(q=>{const P=q.P;for(const[w,col,al]of[[3,'#5f97c4',.45],[1,'#e4f3ff',1]]){g.globalAlpha=al;for(let k=2;k<P.length;k+=2){const dx=P[k]-P[k-2],dy=P[k+1]-P[k-1],n=max(1,ceil(max(abs(dx),abs(dy))));for(let u=0;u<n;u++)box(col,P[k-2]+dx*u/n-(w-1)/2,P[k-1]+dy*u/n-(w-1)/2,w,w)}}g.globalAlpha=1;return(q.t-=dt)>0});
 if(!cut&&!dbg.see)drawFog(ox,oy);if(S.boss===1&&!cut&&!paused)pointAt(ox,oy);
 if(!still){for(let i=0;i<46;i++){const x=((i*97.3+clock*(9+i%7*3)-ox*(.6+i%3*.2))%(VW+20)+VW+20)%(VW+20)-10,y=((i*53.9+clock*(6+i%5*4)-oy*(.6+i%3*.2))%(VH+20)+VH+20)%(VH+20)-10;g.setTransform(1,0,0,1,0,0);g.globalAlpha=.2+i%4*.09;box(i%3?'#b5b09c':'#6f6a5a',x+sin(clock+i)*3,y,1+(i%5===0),1);g.globalAlpha=1}}
 g.setTransform(1,0,0,1,0,0);
 if(hurtT>0){hurtT-=rt;g.globalAlpha=max(0,hurtT*2);g.fillStyle='#ff3a2a';g.fillRect(0,0,VW,4);g.fillRect(0,VH-4,VW,4);g.fillRect(0,0,4,VH);g.fillRect(VW-4,0,4,VH);g.globalAlpha=1}
 out.imageSmoothingEnabled=false;const flat=impact&&!cut?impPic(ox,oy,cutDt):null,zz=flat?0:zoom+(cut?cut.z:0);{const q=zz*VW*K/2,r=zz*VH*K/2;out.drawImage(flat||scene,-q,-r,VW*K+q*2,VH*K+r*2)}
 out.textAlign='center';out.lineJoin='round';if(!flat)drawNums(rt,ox,oy,zz);drawDebug(ox,oy,zz);
}
function size(){const w=innerWidth,h=innerHeight;if(!w||!h)return;const s=max(1,min(w/(w<560?205:340),h/(w<560?300:205))),d=devicePixelRatio||1;VW=ceil(w/s);VH=ceil(h/s);K=max(1,ceil(s*d));for(const c of[scene,dk,fogc]){c.width=VW;c.height=VH}cv.width=VW*K;cv.height=VH*K;if(S)cam={x:S.p.x-VW/2,y:S.p.y-VH/2}}
// ---- map ----
let mapOld=true;
const mapBase=mk(W,H);
function drawMap(c,s,x0,y0,full){const Z=ZONES[S.zone],b=mapBase.getContext('2d');
 if(mapOld){mapOld=false;b.clearRect(0,0,W,H);for(let i=0;i<W*H;i++)if(S.seen[i]){const m=S.t[i];b.fillStyle=!m?'#a8a591':m===HULL?'#22241d':m===GATE?'#b8662f':m===ROCK||m===VEIN?'#3f4038':m===PIPE?'#8fb4cc':'#6b6b5f';b.fillRect(i%W,floor(i/W),1,1)}}
 c.imageSmoothingEnabled=false;c.fillStyle='#1a1b15';c.fillRect(0,0,c.canvas.width,c.canvas.height);c.drawImage(mapBase,x0*s,y0*s,W*s,H*s);
 const dot=(x,y,col,r)=>{c.fillStyle=INK;c.fillRect((x/T+x0)*s-r-1,(y/T+y0)*s-r-1,r*2+2,r*2+2);c.fillStyle=col;c.fillRect((x/T+x0)*s-r,(y/T+y0)*s-r,r*2,r*2)};
 const known=o=>S.seen[floor(o.y/T)*W+floor(o.x/T)],guess=(o,col)=>{const x=(o.x/T+rnd(o.x,o.y,1)*8-4+x0)*s,y=(o.y/T+rnd(o.x,o.y,2)*8-4+y0)*s,n=26;c.fillStyle=col;for(let k=0;k<n;k+=2)for(let u=0;u<1;u+=.25){const a=(k+u)/n*6.283;c.fillRect(x+cos(a)*8*s-1,y+sin(a)*8*s-1,full?3:2,full?3:2)}}; // not found yet: only a rough area
 for(const o of S.props)if(!o.done&&!known(o)&&(o.k==='valve'||o.vault))guess(o,o.vault?'#ffcf33':'#e0654e');
 for(const o of S.props)if(!o.done&&known(o))dot(o.x,o.y,o.k==='valve'?'#b5432f':o.k==='chest'?'#ffcf33':o.k==='depot'?'#5d8a55':'#5d8a55',full?5:3);
 const a=mid(AR);if(S.gate||known(a)||S.seen[floor(a.y/T)*W+AR.x])dot(a.x,a.y,S.cleared?'#6b6b5f':'#b8662f',full?7:4);for(const e of S.E)if(e.st!=='idle'&&shown(e))dot(e.x,e.y,'#ff8a7a',full?2:1);dot(S.p.x,S.p.y,'#fff',full?5:3)}
