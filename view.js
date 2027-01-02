// ===== VIEW: sprites, tiles, effects, lighting. Reads S, never changes the rules =====
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---- pictures ----
// Everything the game draws for itself is a leaf (leaf.js): its pixels live in the game's own memory, so nothing ever has to be read back from the browser, which some browsers and add-ons answer with noise.
// Real canvases are only for what goes to the screen. Some add-ons keep those off the graphics chip; the game then paints on sheets they don't touch (meddled).
const SOFT={willReadFrequently:true},meddled=(()=>{try{return document.createElement('canvas').getContext('2d').getContextAttributes().willReadFrequently===true}catch{return false}})();
const sheet=(w,h,apart)=>{if(apart)try{const c=new OffscreenCanvas(w,h);if(c.getContext('2d',apart===2?SOFT:undefined))return c}catch{}const c=document.createElement('canvas');c.width=w;c.height=h;if(apart===2)c.getContext('2d',SOFT);return c};
// onChip = as big as the screen or the stage, on the graphics chip. mk = a leaf. desk = a leaf that changes all the time
const onChip=(w,h)=>sheet(w,h,meddled?1:0),mk=(w,h)=>new Leaf(w,h),desk=(w,h)=>new Leaf(w,h,2),pixels=(im,x=0,y=0,w=im.width,h=im.height)=>im.getContext().getImageData(x,y,w,h);
const cv=$('cv'),out=(meddled&&cv.transferControlToOffscreen?cv.transferControlToOffscreen():cv).getContext('2d'),scene=onChip(10,10),g0=scene.getContext('2d'),dk=onChip(10,10),dg=dk.getContext('2d');let g=g0;
let VW=352,VH=208,K=1,cam={x:0,y:0},clock=0;
// chunk = 8x8 tiles, painted only when it changes and is on screen
const C=8,CW=ceil(W/C),CH=ceil(H/C),chunks=Array(CW*CH).fill(null),bumps=Array(CW*CH).fill(null),dirty=new Set;
// What falls on the floor stays there, all over the stage. It is kept in squares as big as a chunk, and only those exist that have something on them:
// one sheet for a whole stage would be copied in full on the graphics chip for every drop of blood. It takes the few pen strokes the game needs, in world dots
class Floor{
 constructor(){this.t=Array(CW*CH).fill(null);this.globalAlpha=1;this.fillStyle='#000000';this.at=[0,0,0];this.old=[]}
 save(){this.old.push([this.globalAlpha,this.at])}
 restore(){[this.globalAlpha,this.at]=this.old.pop()}
 translate(x,y){this.at=[this.at[0]+x,this.at[1]+y,this.at[2]]}
 rotate(a){this.at=[this.at[0],this.at[1],this.at[2]+a]}
 each(l,t,r,b,f,make=1){const s=C*T;for(let j=max(0,floor(t/s));j<=min(CH-1,floor((b-.01)/s));j++)for(let i=max(0,floor(l/s));i<=min(CW-1,floor((r-.01)/s));i++){const n=j*CW+i,c=this.t[n]||(make?this.t[n]=onChip(s,s).getContext('2d'):null);if(!c)continue;c.setTransform(1,0,0,1,-i*s,-j*s);f(c)}}
 fillRect(x,y,w,h){this.each(x,y,x+w,y+h,c=>{c.globalAlpha=this.globalAlpha;c.fillStyle=this.fillStyle;c.fillRect(x,y,w,h)})}
 clearRect(x,y,w,h){if(w>=W*T&&h>=H*T)this.t.fill(null);else this.each(x,y,x+w,y+h,c=>c.clearRect(x,y,w,h),0)}
 drawImage(im,x,y){const[X,Y,a]=this.at,R=1+max(hypot(x,y),hypot(x+im.width,y),hypot(x,y+im.height),hypot(x+im.width,y+im.height));this.each(X-R,Y-R,X+R,Y+R,c=>{c.globalAlpha=this.globalAlpha;c.imageSmoothingEnabled=false;c.translate(X,Y);c.rotate(a);c.drawImage(im,x,y)})}
 show(g,l,t,w,h){const s=C*T;for(let j=max(0,floor(t/s));j<=min(CH-1,floor((t+h)/s));j++)for(let i=max(0,floor(l/s));i<=min(CW-1,floor((l+w)/s));i++){const c=this.t[j*CW+i];if(c)g.drawImage(c.canvas,i*s,j*s)}}
}
const jg=new Floor,bitG=new Floor; // jg = blood and cracks on the floor, bitG = the pieces lying on top of it
const rnd=(x,y,n)=>{let h=(x*374761393+y*668265263+n*982451653)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const dirtyT=new Set;function redraw(x,y){for(let j=y-1;j<=y+1;j++)for(let i=x-1;i<=x+1;i++)if(i>=0&&j>=0&&i<W&&j<H)dirtyT.add(j*W+i);mapOld=true;losOld=true}
function allDirty(){for(const l of lamps)l.path=null;losOld=true;for(let i=0;i<CW*CH;i++)dirty.add(i);mapOld=true}
const INK='#15160f';
const LINE_='#1d1e17';

function blit(im,x,y,flip){x=round(x);y=round(y);if(flip){g.save();g.translate(x+im.width,y);g.scale(-1,1);g.drawImage(im,0,0);g.restore()}else g.drawImage(im,x,y)}
const box=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(round(x),round(y),w,h)};
function shadow(x,y,w){g.globalAlpha=.38;box(INK,x-w/2,y-1,w,3);box(INK,x-w/2+2,y-2,w-4,5);g.globalAlpha=1}
function circ(x,y,r,col,s=1){g.fillStyle=col;const n=ceil(r*6.5);for(let k=0;k<n;k++){const a=k/n*6.283;g.fillRect(round(x+cos(a)*r),round(y+sin(a)*r),s,s)}}
function disk(x,y,r,col){g.fillStyle=col;for(let j=-floor(r);j<=r;j++){const w=sqrt(max(0,r*r-j*j));g.fillRect(round(x-w),round(y+j),round(w*2),1)}}
const GUNZ=12;                            // shots, beams and swings are drawn this far above the ground
let wdim=0; // weapons behind you are drawn darker, so the ones in front stand out
// a touch darker, not grey: the outline and anything that glows keep their own colour, so the lamps still light what is behind you and its edges still read
const DIM={},DIMK=.86,dimmed=c=>DIM[c]||(DIM[c]=c[0]==='#'&&c.length===7&&c!==INK&&!(typeof GLOWS!=='undefined'&&GLOWS.has(parseInt(c.slice(1),16)))&&!(typeof BEAMC!=='undefined'&&BEAMC.has(parseInt(c.slice(1),16)))?'#'+[1,3,5].map(i=>round(parseInt(c.slice(i,i+2),16)*DIMK).toString(16).padStart(2,'0')).join(''):c),soft=r=>r.map(dimmed);
// How each scythe is built. at = where its blades leave the shaft, L = how long they are, bow = how far the tip bends back, fat = how wide, r = colour, block = a big square head to carry two of them
const SCY={scythe:{at:[27],L:20,bow:7,fat:4.4,r:'pearl',dark:2,pole:'dark',end:24},twinscythe:{at:[28.5,21.5],L:21,bow:8,fat:3.5,r:'bRed',dark:1,pole:'steel',end:18,block:1},longscythe:{at:[31],L:26,bow:12,fat:5.2,r:'matte',dark:1,edge:'pearl',pole:'bone',end:28},reaper:{at:[27],L:21,bow:8,fat:4.6,r:'bRed',dark:1,pole:'steel',end:24}};
function scytheArt(x,y,a,k,e,hot,type='scythe'){const Q=SCY[type],c=cos(a),s=sin(a),P=RAMP[Q.r],G_=RAMP[Q.edge||Q.r],st=RAMP.steel,dk_=RAMP[Q.pole],dot=(col,X,Y,w)=>box(wdim?dimmed(col):col,X-w/2,Y-w/2,w,w),at_=d=>[x+c*d*k,y+s*d*k],[ex,ey]=e,el=hypot(ex,ey),
  // a blade: out from the head the way the edge faces, its tip bent back towards you
  bl=(d,u)=>[x+c*d*k+ex*Q.L*u-c*k*Q.bow*u*u,y+s*d*k+ey*Q.L*u-s*k*Q.bow*u*u],n=ceil(Q.L*1.2*max(.3,el)),f=clamp(.3+el*1.1,.3,1),two=!!Q.block,top=Q.at[0]+3,up=c>=0?-1:1,
  slab=(H_,a,b,col)=>{for(let d=a;d<=b;d+=.6)for(let n=-H_;n<=H_;n+=.6){if(abs(n)>H_-max(0,2.4-min(d-a,b-d)))continue;const q=at_(d);dot(col(d,n),q[0]-s*n*up,q[1]+c*n*up,1)}};
 const A_=wcut?max(-15,wcut[0]):-15,B_=wcut?min(Q.end,wcut[1]):Q.end+4;for(let d=A_;d<B_;d+=.8){const q=at_(d);dot(LINE,...q,4)}
 if(!wcut){for(const b of Q.at)for(let j=-4;j<=n;j++){const u=j/n,q=bl(b,u*.98);dot(LINE,...q,max(3,((j<0?Q.fat+1.6:Q.fat+2.6)-(Q.fat+.6)*max(0,u))*f))}if(two)slab(5.4,Q.end-1.6,top+1,()=>LINE);else for(let d=Q.end-2;d<=top;d+=.8)dot(LINE,...at_(d),7)}
 for(let d=A_;d<min(Q.end,B_);d+=.8){const q=at_(d);dot(floor(d)%9===0?RAMP.haz[1]:floor(d)%2?dk_[0]:dk_[1],...q,2)}
 if(wcut)return;
 if(two)slab(4.2,Q.end-.4,top-.2,(d,n)=>n>2.6?st[0]:n<-2.6?st[3]:d>top-1.8?st[0]:st[1]); // a slab of a head, its corners knocked off
 else{for(let d=Q.end-1;d<=top-1;d+=.8){const q=at_(d);dot(d<Q.end+1?st[2]:st[1],...q,d<Q.end+2?4:5)}const[hx,hy]=at_(Q.at[0]);for(let j=0;j<=4;j++)dot(st[2],hx-ex*(3+j),hy-ey*(3+j),max(1,4-j))} // the head, and the spur on its back
 for(const b of Q.at){for(let j=2;j<=n;j++){const u=j/n,q=bl(b,u),w=max(1,(Q.fat-(Q.fat-.8)*u)*f);dot(hot?'#ffe9c4':P[Q.dark],...q,w)}
  for(let j=2;j<=n;j++){const u=j/n,q=bl(b,u),w=max(.6,1.7-1.3*u)*f;dot(hot?'#fff':u>.25&&u<.32&&!two?RUST[0]:G_[0],q[0]+c*k*w,q[1]+s*k*w,1)}}}
let wcut=null; // [from, to] = draw only this stretch of a weapon, measured from the hand
// the stretch of a weapon that your hands are on: round the main hand, and up to the other one when it helps
const gripped=(H,i)=>{const h=H[i],o=H[1];let a=-7,b=4.5;if(!i&&o&&!o.type){const X=o.x-h.x,Y=o.y-h.y,c=cos(h.a),s=sin(h.a),d=(X*c+Y*s)/(h.k||1);if(abs(Y*c-X*s)<2.6&&abs(d)<20){a=min(a,d-4);b=max(b,d+4)}}return[a,b]};
const knuckles=(x,y,jt,w)=>{const v=w>4?4:3;box(LINE,x-v/2-1,y-v/2-1,v+2,v+2);box(jt[1],x-v/2,y-v/2,v,v);box(jt[0],x-v/2,y-v/2,1,1);box(jt[2],x+v/2-1,y+v/2-1,1,1)};
function weaponArt(x,y,a,type,hot,bl,k=1,e){if(sin(a)>.6&&castW.length<6&&type!=='dose')castW.push([x,y,a]);const c=cos(a),s=sin(a),px=(col,d,n,w=2)=>{if(wcut&&(d<wcut[0]||d>wcut[1]))return;d*=k;box(wdim?dimmed(col):col,x+c*d-s*n-w/2,y+s*d+c*n-w/2,w,w)},st=RAMP.steel,dk_=RAMP.dark,lit=n=>n*(c>=0?1:-1)<0?0:n===0?1:2;
 if(SCY[type])scytheArt(x,y,a,k,e||[-s,c],hot,type);
 else if(type==='hammer'){for(let d=-5;d<17;d++)px(LINE,d,0,4);for(let d=-5;d<17;d++)px(d%6===0?RAMP.haz[1]:dk_[d&1],d,0);for(let n=-7;n<=7;n++)for(const d of[15,18,21])px(LINE,d,n,5);for(let n=-6;n<=6;n++)for(const d of[15,17,19,21])px(hot?'#d6d3c2':abs(n)>4?dk_[1]:n%4===0?RUST[0]:st[lit(d-18)],d,n,2)}
 else if(type==='cutter'){for(let d=-3;d<24;d++)px(LINE,d,0,d<7?6:5);for(let d=-3;d<7;d++)px(dk_[d&1],d,0,4);for(let d=7;d<23;d++){px(st[1],d,-1,2);px((d+floor(clock*30))%6===0?'#f3efd8':hot?'#ece7d2':'#a9c0b8',d,1,2)}}
 else if(type==='spear'){for(let d=-10;d<24;d++)px(LINE,d,0,4);for(let d=-10;d<24;d++)px(d%7===0?RAMP.haz[1]:dk_[d&1],d,0);for(let d=9;d<15;d++)px(RAMP.olive[d&1],d,0,4);for(let d=22;d<33;d++)px(LINE,d,0,max(3,8-(d-22)*.5));for(let d=22;d<32;d++)px(hot?'#d6d3c2':st[d%3?0:1],d,0,max(1,5-(d-22)*.45))}
 else if(type==='knife')knifeArt(px,c>=0?-1:1,hot);
 else if(type==='cleaver')cleaverArt(px,e?clamp(c*e[1]-s*e[0],-1,1):1,hot,bl||RAMP.orange);
 else if(type==='claw')clawArt(x,y,a,RAMP.dark,RAMP.joint,0,hot);
 else if(type==='armblade')armBlade(x,y,a,k,hot,bl||RAMP.bone);
 else if(type==='armdrill'){for(let d=-1;d<18;d++)px(LINE,d,0,max(3,9-d*.42));for(let d=-1;d<17;d++)px((d+floor(clock*(hot?40:7)))%4<2?st[0]:st[2],d,0,max(1,7-d*.4))}
 else if(type==='blade'&&!bl)swordArt(px,c>=0?-1:1,hot);
 else if(type==='blade'){const B=bl;for(let d=-6;d<31;d++)px(LINE,d,-max(0,d-14)*.03*(c>=0?1:-1),d<4?5:d<27?5:4);for(let d=-6;d<1;d++)px(dk_[d&1],d,0,2);for(let d=1;d<5;d++)px(dk_[d<3?0:1],d,0,5);for(let d=5;d<30;d++){const k=-(d-5)*.03*(c>=0?1:-1);px(hot?B[0]:B[1],d,k,d<27?3:2);px(hot?'#fff':B[0],d,k-(c>=0?1:-1),1)}}
 else if(GUNART[type]){const f=abs(c)<.5?s>0?-1:1:c<0?-1:1;drawGun(x,y,gunOut&&type==='harpoon'?'harpoon0':type,a,k,{glow:gunGlow,spin:gunSpin,dim:wdim,cut:wcut})}
 else gunArt(px,type,hot)}
let gunGlow=0,gunSpin=0,gunOut=0; // how charged the gun being drawn is, and how far its barrels have turned
// your sword: a plain slab of steel. Dark spine, bright edge, square guard, wire round the grip. e = which side the light is on
function swordArt(px,e,hot){const P=RAMP.pearl,run=(a,b,n,w,col)=>{for(let d=a;d<b;d+=.5)px(typeof col==='function'?col(d):col,d,n,w)};
 run(-8,4,0,4,LINE);run(4,30,0,5,LINE);run(30,33.5,e,3,LINE);for(let n=-4.5;n<=4.5;n+=.5)px(LINE,3,n,4);
 run(-7,-5.5,0,2,P[1]);run(-5,2,0,2,d=>floor(d)&1?RUST[1]:RAMP.dark[0]);
 run(5,28,-e,1,hot?'#ffe9c4':RAMP.steel[2]);run(5,30.5,0,1,hot?'#fff6e6':P[1]);run(5,32.5,e,1,hot?'#fff':'#dcd9ca');
 if(!hot){run(12,14,0,1,RUST[0]);px(RAMP.steel[2],19,e,1);px(RAMP.steel[2],24,e,1)} // it has been used
 for(let n=-3;n<=3;n+=.5)px(n*e>0?P[0]:RAMP.steel[1],3,n,2)}
// a trench knife: a short dark blade with one bright edge, clipped at the point, and a steel bow over the knuckles
function knifeArt(px,e,hot){const P=RAMP.pearl,D_=RAMP.dark,S_=RAMP.steel,run=(a,b,n,w,col)=>{for(let d=a;d<b;d+=.5)px(col,d,n,w)};
 run(-5,4,0,4,LINE);run(3,15,0,5,LINE);run(15,18,e,3,LINE);run(-4,2,0,2,D_[1]);run(-4,2,-e,1,D_[0]);for(let n=-3;n<=3;n+=.5)px(LINE,2.5,n,3);for(let n=-2;n<=2;n+=.5)px(n*e>0?P[0]:S_[1],2.5,n,1);
 run(4,14,-e,2,hot?'#ffe9c4':D_[0]);run(4,16,0,1,hot?'#fff6e6':S_[1]);run(4,17,e,1,hot?'#fff':P[0]);if(!hot)px(S_[2],9,e,1)}
// An open hand with its talons out: a plated palm and three fingers that taper to a point and curl in at the tips. r = the arm it belongs to, jt = its joints
function clawArt(x,y,a,r,jt,big,hot){const c=cos(a),s=sin(a),z=big?1:0,q=(d,n)=>[x+c*d-s*n,y+s*d+c*n],F=[[-2-z*.5,-.5,6],[0,0,7.4],[2+z*.5,.5,6]],P=2.5+z*.5,
  all=(w,col)=>{for(const[n,k,L]of F)for(let d=1;d<=L+z;d+=.5){const u=d/(L+z),[X,Y]=q(d,n+k*d*(1-u*.85)),v=w+(u<.5?1:0);box(col(u),X-v/2,Y-v/2,v,v)}};
 all(3,()=>LINE);for(let d=-1.5;d<=P-.5;d++)for(let n=-P;n<=P;n++)box(LINE,...q(d,n).map(v=>v-1),3,3);
 all(1,u=>hot?'#fff6e6':u>.5?RAMP.bone[0]:jt[u<.25?1:0]);for(let d=-1;d<=1.5+z*.5;d++)for(let n=-P+.5;n<=P-.5;n++){const[X,Y]=q(d,n);box(n<-1?r[0]:n>1?r[2]:r[1],X-.5,Y-.5,1.5,1.5)}}
// a blade that comes straight out of a forearm: no guard, no grip, a chisel point
// It is laid down row by row, or column by column when it lies flat, so its edges are straight lines at any angle. L = how long
function armBlade(x,y,a,k,hot,B,L=28){const c=cos(a),s=sin(a),V_=abs(s)>=abs(c),m=V_?abs(s):abs(c),n=max(3,round(L*k*m)),q=(V_?c:s)/m,way=Math.sign(V_?s:c)||1,w=max(3,round(3/m)),up=V_?c>=0?1:-1:-1,x0=round(x),y0=round(y),
  row=(col,j,i,l)=>{const o=round((V_?x:y)+q*j-w/2)+(up>0?i:w-i-l);g.fillStyle=wdim?dimmed(col):col;V_?g.fillRect(o,y0+way*j,l,1):g.fillRect(x0+way*j,o,1,l)},cut_=j=>j>n-5?ceil((j-n+5)/5*(w-1)):0;
 for(let j=0;j<=n+1;j++)row(LINE,j,cut_(min(j,n))-1,w-cut_(min(j,n))+2);
 for(let j=0;j<=n;j++){const t=cut_(j);for(let i=t;i<w;i++)row(hot?i===w-1?'#fff':i?'#fff6e6':'#ffe9c4':B[i===w-1?0:i>t||w-t<2?1:2],j,i,1)}}
function gunArt(px,type,hot){const st=RAMP.steel,dk_=RAMP.dark,ol=RAMP.olive,run=(a,b,n,w,col)=>{for(let d=a;d<b;d++)px(col,d,n,w)};
 // a dose: steel ends, a glass full of red, and a needle you could hang a coat on
 if(type==='dose'){run(-6,6,0,7,LINE);run(6,12,0,3,LINE);run(-5,-2,0,5,st[1]);run(-5,-2,-2,1,st[0]);run(-2,3,0,5,hot?'#a3201c':'#30332d');run(-2,3,-1,1,hot?'#f0705a':'#6b6e66');run(3,6,0,5,st[1]);run(3,6,-2,1,st[0]);run(6,11,0,1,RAMP.pearl[0]);return}
}
// two-piece arm from a shoulder to the grip: bare muscle, then plate. up = elbow above the shoulder, like a spider's leg
// An arm of the front pair and what it holds, each at its own depth: 0 is the body, more is nearer to you
function padOver(im,i,x,y,flip){const q=im.pads?.[i];if(q)blit(q.im,x+(flip?im.width-q.x-q.im.width:q.x),y+q.y,flip)}
function frontArm(put,H,i,{dir,far,arm,hold,fist,jt,w,pad}){const h=H[i],z=h.z??0;let za=dir===2?far?z>2?3:-4:5:z>(dir===1?-3:-2)?4-i*.1:-4+i*.1; // it is in front of the body when it is nearer to you than the chest is
 if(fist)put(za+.05,fist);else if(h.type){const zw=dir===2?h.zw<-2.5?-5:far?za+.1:4.9:h.zw>(dir===1?-3:-1.5)?dir===1&&h.zw>14?4.3:3.8:-4.2;put(zw,hold);
  if(zw>0&&za<0)za=4-i*.1; // the weapon is in front of you, so the hand on it is too
  if(zw<0&&za>0&&!h.built)put(za-.04,()=>{wcut=gripped(H,i);hold();wcut=null}); // the blade goes behind you, the part in your hand does not
  if(h.built){if(zw>0)za=max(za,zw)+.02} // the forearm lies over the end of the blade it grew
  else if(zw>za)put(zw+.02,()=>knuckles(h.x,h.y,jt,w))}
 if(za<0||!pad)return put(za,()=>arm(0));const zu=dir===2?za-.2:3.7-i*.02;put(zu,()=>{arm(1);pad()});put(za,()=>{arm(2);if(h.y>=h.E[1])pad()})} // the upper arm hangs under its shoulder plate however far it swings, and so does what sticks up from a forearm that hangs down // the weapon lies over the arm: the fingers still close round it
// a shoulder plate on its own, for the back pair and for loose arms: [picture, how far its middle is from the left and the top]
const padPics=new Map;
function padPic(n,r,w,h,s,tr){const id=[n,r[1],w,h,s,tr?.[1]].join();let q=padPics.get(id);if(q)return q;if(padPics.size>200)padPics.clear();const W_=w+30,H_=h+34,B=shaper(painter(W_,H_));PADS[n](B,{x:15,y:16,w,h,s,C:r,z:1,TR:tr,k3:RAMP.joint[3]});q=[B.done(),15+w/2,16+h/2];padPics.set(id,q);return q}
const backPad=(x,y,r,s,tr,n,w,h)=>{const[im,a,b]=padPic(n,r,w,h,s,tr);g.drawImage(im,round(x-a),round(y-b)-1)};
// what carries the second pair when there is no pack for it: a strut of bone and muscle from your shoulder blade out to the joint, so an arm never starts in mid-air
function strut(a,b,jt){for(const q of[0,1])plate(...a,...b,4,3,q?RAMP.joint:jt,q);plate(a[0]+(b[0]-a[0])*.2,a[1]+(b[1]-a[1])*.2-1,a[0]+(b[0]-a[0])*.95,a[1]+(b[1]-a[1])*.95-1,2,2,jt,1)}
// where the eye is in a picture of you, from its top left corner: the middle of everything in the eye's colour above line t. null when you are seen from behind
const eyeSpots=new WeakMap;
// the gem in a bare chest: where its core colours sit below the head
const gemSpots=new WeakMap;function gemSpot(im,t){if(!RAMP.core)return null;let v=gemSpots.get(im);if(v!==undefined)return v;const C=new Set(RAMP.core.slice(0,3).map(c=>parseInt(c.slice(1),16))),h0=clamp(round(t),0,im.height-1),d=pixels(im,0,h0,im.width,im.height-h0).data;let x=0,y=0,k=0;for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const q=d[i]<<16|d[i+1]<<8|d[i+2];if(C.has(q)){x+=i/4%im.width;y+=h0+floor(i/4/im.width);k++}}v=k?[x/k,y/k]:null;gemSpots.set(im,v);return v}
function eyeSpot(im,t,col){let v=eyeSpots.get(im);if(v!==undefined)return v;const n=parseInt(col.slice(1),16),n2=parseInt(coreOf(col).slice(1),16),h=clamp(round(t),1,im.height),d=pixels(im,0,0,im.width,h).data;let x=0,y=0,k=0;for(let i=0;i<d.length;i+=4){const q=d[i+3]?d[i]<<16|d[i+1]<<8|d[i+2]:-1;if(q===n||q===n2){x+=i/4%im.width;y+=floor(i/4/im.width);k++}}v=k?[x/k,y/k]:null;eyeSpots.set(im,v);return v}
// the hero's body with every arm it carries, each one in the colours of the machine it came from
function drawRig(x,y,V,fr,H,white){const dir=V.dir,q=skel('hero',dir,fr),o=q.o,look_=V.flip&&heroLook==='r'?'l':V.flip&&heroLook==='l'?'r':heroLook,im=mech('hero',dir,fr,white,0,'',look_),m=dir===2?V.m:1,top=y+3-q.h+q.top,sy=top+4,X=x+q.U*m,sd=(dir===1?-1:1)*V.M,E=S.p.eq,L=[],put=(z,f)=>L.push([z,f]);
 const blOf=i=>RAMP[S.p.eyec?'eyec':MECH[E['arm'+(i+1)]?.from]?.bl||'bone'],jn=S.p.jnt?RAMP.jnt:null,tr=S.p.trim?RAMP.trim:null;
 // the paint of an arm, how thick it is, its joints, the band round it, and what shape its forearm has
 const look=i=>{const M_=o.ga[i];return[RAMP[o.ac[i]||o.main],M_?M_.big?5+(M_.fw>8?1:0):clamp(M_.fw,3,5)+(M_.fw<4&&FRAME>1.6?1:0):4,o.turn>4?RAMP.hide:jn||(M_&&!M_.big?RAMP[M_.jt]:RAMP.joint),tr||(M_?.big?deep(RAMP[M_.jt]):null),M_?.fa]};
 const sh=anchorsAt(V,q.P.tw||0,o.W),at_=i=>[X+sh[i][0],sy+sh[i][1]];
 if(E.back&&yokeShows())drawYoke(put,V,X,sy,H.tw||0,o.W/RS,RAMP[o.cr||o.main],RAMP[o.bl||'bone']);
 put(0,()=>blit(im,x-im.width/2,y-base(im)+3,V.flip));if(!white){const e=eyeSpot(im,base(im)-q.h+q.top+2,o.eye);eyeAt=e&&[round(x-im.width/2)+(V.flip?im.width-1-e[0]:e[0]),round(y-base(im)+3)+e[1]];const gm=changeOf()>5&&gemSpot(im,base(im)-q.h+q.top+2);gemAt=gm?[round(x-im.width/2)+(V.flip?im.width-1-gm[0]:gm[0]),round(y-base(im)+3)+gm[1]]:null}
 H.forEach((h,i)=>{if(!h)return;const[r,w,jt,bd,fa]=look(i),back=i>1,far=dir===2&&i===(V.hs>0?1:0),dark=far||dir===1&&!back&&!!H[i+2],c=dark?deep(r):r,hold=()=>{gunGlow=h.glow||0;gunSpin=h.spin||0;gunOut=h.out||0;weaponArt(h.x,h.y,h.a,h.type,h.hot,h.built?blOf(i):0,h.k,h.e);gunGlow=gunSpin=gunOut=0},own=builtIn(i),bone=(a,b,c_,j_,bd_,n)=>{const q={r:c_,jt:j_,u:max(2,w-1),w,fa,X,tr:bd_};if(!own){armArt(a,b,[h.x,h.y],{...q,hand:2,part:n});return}if(n!==2)armArt(a,b,[h.x,h.y],{...q,hand:0,part:1});if(n!==1){caseArt(b,[h.x,h.y],X,{r:c_,jt:j_,w,kind:own});if(!h.built&&h.type!=='fist')knuckles(h.x,h.y,j_,w)}};
  // the back pair is built like the front one and layered like it: shoulder and upper arm behind you, the forearm wherever the hand has gone
  if(back){const off_=dir===2&&i===(V.hs>0?3:2),near=dir===1||dir===2&&!off_,c_=near?r:soft(r),j_=near?jt:deep(jt),b_=bd&&!near?soft(bd):bd,p0=RAMP[o.pr[i]||o.main],Z=(dir===1?8:dir===2?off_?-4.7:4.3:-6)+(i===2?.1:0),Q=dir===2||(dir?h.z>-3:h.z<=1)?Z+.02:dir?-4.5:3.4,half=n=>bone(h.S,h.E,c_,j_,b_,n);
   if(!E.back)put(Z-.03,()=>{const a=at_(i-2),k=dir===2?.1:dir?.02:.24;strut([a[0]+(X-a[0])*k,a[1]+1],h.S,j_)});put(Z,()=>{half(1);if(!E.back)backPad(...h.S,near?p0:soft(p0),dir===2?-m:Math.sign(h.S[0]-X)||1,tr,o.pds[i]||'wedge',o.psw[i]||o.sw,(o.psh[i]||o.sh)+1)});
   put(Q,()=>{half(2);if(!h.type)return;if(h.type==='fist'){fistSide=dir===2?0:Math.sign(h.x-X);try{fistArt(h.x,h.y,h.a,c_,w>4,h.hot,h.calm,fa)}finally{fistSide=0}return}wdim=near?0:1;if(h.type==='claw')clawArt(h.x,h.y,h.a,c_,j_,w>4,0);else{const hot_=h.hot;h.hot=0;hold();h.hot=hot_;if(!h.built)knuckles(h.x,h.y,j_,w)}wdim=0});return} // only the front pair flashes white when it lands
  // seen from behind, the pair on your back is the near one and the front pair lies in its shade
  frontArm(put,H,i,{dir,far,hold,jt,w,pad:()=>padOver(im,i,round(x-im.width/2),round(y-base(im)+3),V.flip),arm:n=>bone(at_(i),h.E,h.dim?deep(c):c,jt,bd,n),fist:h.type==='fist'?()=>{fistSide=dir===2?0:Math.sign(h.x-X);try{fistArt(h.x,h.y,h.a,h.dim?deep(c):c,w>4,h.hot,h.calm,fa)}finally{fistSide=0}}:h.type==='palm'?()=>palmArt(h.x,h.y,h.a,h.dim?deep(c):c,h.up,h.hot):h.type==='claw'?()=>clawArt(h.x,h.y,h.a,h.dim?deep(c):c,jt,w>4,h.hot):null})});
 L.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]())}
// ---- how you are put together. Every piece brings its own shape and its own size ----
// The frame spreads and grows to carry the biggest thing bolted to it, and small parts let it shrink. FRAME = -2 (all small) to 4 (carrying boss parts), 0 = the issue rig
let headOn=null,HEAD0,FRAME=0;
const bulk=f=>MECH[f]?.sz||0;
function frameOf(q){const a=[1,2,3,4].map(i=>q['arm'+i]?.from),t=bulk(q.body?.from),l=bulk(q.legs?.from),n=a.map(bulk),back=a[2]||a[3]?1+max(a[2]?n[2]:0,a[3]?n[3]:0,0):0,h=bulk(q.head?.from);
 return clamp(max(0,n[0]*.75,n[1]*.75,t*.85,l*.5,h*.3)+back*.45+.36*min(0,t)+.3*min(0,l)+.13*(min(0,n[0])+min(0,n[1]))+.08*min(0,h),-2,4)}
const spread=()=>MECH.hero.W-6;       // how far the frame has grown past the issue rig
// four shades from one colour, spaced like the ones the machines are painted in
const shadesOf=c=>{const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),hex=f=>'#'+v.map(n=>clamp(round(f(n)),0,255).toString(16).padStart(2,'0')).join('');return[hex(n=>n+(255-n)*.16+n*.12),c,hex(n=>n*.69),hex(n=>n*.45)]};
const hue=v=>/^#[0-9a-f]{6}$/i.test(v||'')?v:'';
function rigFit(q){const p_=S.p;for(const k in DYES)p_[k]=hue(p_[k]);const paint=p_.paint,arms=[1,2,3,4].map(i=>q['arm'+i]?.from),id=[q.head?.from,q.body?.from,q.legs?.from,!!q.back,...arms,...Object.keys(DYES).map(k=>p_[k]),JSON.stringify(p_.look||0),changeOf()].join('|');if(id===headOn)return;BACK=q.back?MOUNTS.yoke:MOUNTS.bare;for(const k in DYES)if(p_[k])RAMP[k]=shadesOf(p_[k]);headOn=id;
 // L = the shapes you picked, C = the colors. The size always comes from what you wear. dyed(part, else) = the paint of one part
 const L=p_.look||{},C=L.c||{},as=(f,n)=>guise(f,L[n]),dyed=(n,v)=>hue(C[n])?(RAMP['k_'+n]=shadesOf(C[n]),'k_'+n):v;
 const h=MECH.hero,s=as(q.head?.from,'head'),b=as(q.body?.from,'body'),l=as(q.legs?.from,'legs'),k=FRAME=frameOf(q),up=max(0,k);HEAD0=HEAD0||{...h};for(const n in h)delete h[n];Object.assign(h,HEAD0,{hr:0,cr:0,lr:0,lj:0,tr:0});
 if(s)Object.assign(h,{eye:s.eye,hd:s.hs||s.hd,bl:s.bl,hr:s.hr||s.main});if(b)Object.assign(h,{ch:b.ch,wst:b.wst,pack:b.pack,cr:b.main});if(q.back)h.pack='none';if(l)Object.assign(h,{lg:l.lg,hp:l.hp,lr:l.main,lj:l.big?'joint':l.jt});
 const own=(v,n,a,c)=>v?clamp(round(v-n),a,c):0; // a piece keeps some of its own build
 Object.assign(h,{W:6+round(k*1.05)+own(b&&!b.big&&b.W,6+(b?.sz||0),-1,1),tw:9+round(k*(k>0?2.2:1))+own(b&&!b.big&&b.tw,9+(b?.sz||0)*2,-1,1),th:7+round(k*(k>0?.75:.5))+own(b&&!b.big&&b.th,7+max(0,b?.sz||0),0,1),sw:5+round(k*(k>0?.7:.4)),sh:3+(k>1.5?1:0),
  lw:max(l?min(5,l.lw):3,3+(k>1.2?1:0)+(k>3?1:0)),ll:(l&&!l.big?l.ll:HEAD0.ll)+round(k>0?k*.9:k*.6)});RS=1+k*.05;
 const ga=h.ga=arms.map((f,i)=>as(f,'arm'+(i+1))),m=ga.map((a,i)=>L['pad'+(i+1)]?as(arms[i],'pad'+(i+1)):a);h.ac=ga.map((a,i)=>dyed('arm'+(i+1),paint?'paint':a?a.main:0));h.pds=m.map(a=>a?a.pd:0);h.pr=m.map((a,i)=>dyed('pad'+(i+1),h.ac[i].startsWith?.('k_')?h.ac[i]:paint?'paint':a?a.main:0));h.psw=m.map(a=>a?a.big?a.fw>8?8:6:clamp(a.sw,3,7)+round(up*.4):0);h.psh=m.map(a=>a?a.big?4:clamp(a.sh,2,4):0);
 if(paint)Object.assign(h,{main:'paint',hr:0,cr:0,lr:0,lj:0});h.hr=dyed('head',h.hr);h.cr=dyed('body',h.cr);h.lr=dyed('legs',h.lr);if(p_.trim)h.tr='trim';if(p_.jnt)Object.assign(h,{jt:'jnt',lj:0});if(p_.eyec)Object.assign(h,{eye:p_.eyec,bl:'eyec'});overgrow(h);ownLight(p_.eyec?RAMP.eyec:0,p_.jnt?RAMP.jnt:0);roomFor(h);
 for(const k in mechCache)if(k.startsWith('hero'))delete mechCache[k];for(const k in picCache)if(k.endsWith('hero'))delete picCache[k]}
function husk(k,x,y,seed){const im=mech(k,2,'x',0,k==='hero'&&changeOf()?0:1,'A');g.save();g.translate(round(x),round(y));g.rotate(seed<.5?PI/2:-PI/2);g.globalAlpha=k==='hero'&&seed===.2?1:.42;g.drawImage(im,-im.width/2,-base(im)/2);g.restore();g.globalAlpha=1}
const ease=(u,a,b)=>{u=clamp((u-a)/(b-a),0,1);return u*u*(3-2*u)},whip=(u,a,b)=>clamp((u-a)/(b-a),0,1)**2,mix=(a,b,u)=>a+(b-a)*u;
let trail=[],heroStep=-1,cutDt=0;
// where every hand is right now. Index matches the hand; missing means nothing there
// Only weapons in use are out: the main one always, the left hand and one back arm while they work. They snap to the same four ways as the body; shots still go to the cursor.
let heroQ=null,heroLook='',busyT=-9,lookQ=null;
// The body turns the way it walks, like a person's. It squares up to the cursor to swing, shoot, parry or stand still, and until then only the head watches the cursor.
function bodyFace(p){const b=p.ar?.[1];if(p.sw>=0||p.cbt>0||p.par>0||p.pf>0||p.gd>0||p.ct>0||p.jump>0||p.lnd>0||p.kt>0||rip||cut||held||held2||b&&(b.sw>=0||b.act>0))busyT=mine;return p.dash>0?p.da:p.pf>0&&p.pa!=null?p.pa:p.wk&&p.mA!=null&&mine-busyT>.1?p.mA:p.face}
function headTurn(p,q=heroQ){lookQ=quad(p.face,lookQ);if(cos(lookQ-q)>.5||cos(lookQ-q)<-.5)return'';const d=facing(lookQ);return d===0?'f':d===1?'b':cos(lookQ)<0?'l':'r'}
// Resting back arms are dragged by the run: they lag behind and lift a little, lean away from a sidestep, bounce with each stride and swing past the rest pose once before they settle when you stop.
// A loose spring per arm on how far it trails (u) and how far it is pushed to the side (w): cheap, a few multiplications a frame.
const TRAIL_={},TRAILK={k:46,c:5.4,back:4.6,up:1.6,side:2.2,bob:.7,tip:.5};
function trailArm(i,V,h,d){const p=S.p,now=cut?clock:mine+between(),T=TRAIL_[i]||(TRAIL_[i]={u:0,uv:0,w:0,wv:0,now}),c=cos(V.y),n=sin(V.y),ux=(p.ux||0)+(p.vx||0)*.5,uy=(p.uy||0)+(p.vy||0)*.5,ref=max(30,D.spd||60),
  fw=clamp((ux*c+uy*n)/ref,-.5,1.5),sd=clamp((uy*c-ux*n)*V.mu/ref,-1.2,1.2),dt=now-T.now;T.now=now;
 if(dt>0&&dt<.3)for(let t=dt;t>1e-4;t-=1/120){const e=min(t,1/120);T.uv+=((fw-T.u)*TRAILK.k-T.uv*TRAILK.c)*e;T.u+=T.uv*e;T.wv+=((sd-T.w)*TRAILK.k-T.wv*TRAILK.c)*e;T.w+=T.wv*e}else if(dt>=.3){T.u=fw;T.w=sd;T.uv=T.wv=0} // after a pause or a load it starts where it should be
 const u=T.u,w=T.w,a=abs(u)+abs(w)*.5;if(a<.01)return[h,d];const ph=(p.wk||0)/STRIDE*PI*2+(i&1?PI:0),bob=sin(ph)*TRAILK.bob*min(1,a);
 const h2=[h[0]-u*TRAILK.back,h[1]-w*TRAILK.side,h[2]+abs(u)*TRAILK.up+bob],back=unit([-Math.sign(u||1),-w*.6,-.55]);return[h2,turnV(d,back,clamp(a*TRAILK.tip,0,.7))]}
let onShow=0; // the gear page: every arm is out and holds up what it has
function handPoses(p,V,P,X,sy,ws,fL){const H=[],dir=V.dir,W_=MECH.hero.W/RS,act=i=>armState(i).act||0,front=act(2)>=act(3)?2:3,tw=P.b[0],
  spot=(v,base=[X,sy])=>{const q=see3(V,v);return[base[0]+q[0],base[1]+q[1],q[2]]},aimOf=(U,v)=>{const q=see3(U,v,1);return[atan2(q[1],q[0]),clamp(hypot(q[0],q[1]),.22,1),q[2]]},
  arm=(i,v,x,e)=>{const q=spot(v),E=spot(e||elbow(V,tw,W_,v,i,P.tk));return{x:q[0],y:q[1],z:(q[2]+E[2])/2,E:[E[0],E[1]],built:!!e,...x}},grown=(A,g_,d_,tk=0)=>A.w.built?stiffArm(V,tw,W_,A.i,g_,d_,tk):[g_,d_];
 const behind=(i,v,x,e)=>{const[a,b]=backArm(V,tw,W_,v,i&1?-1:1),q=spot(v),E=spot(e||b),r=spot(a);return{x:q[0],y:q[1],z:q[2],S:[r[0],r[1]],E:[E[0],E[1]],built:!!e,...x}},
  resting=(i,A,st)=>{const s=i&1?-1:1,[h0,d0]=trailArm(i,V,...restOf(dir,s,tw,fL,W_,A)),[v0,d1,e]=reach(i,'c',h0,d0,.2),[v,d,e3]=grown(A,v0,d1),a=aimOf(V,d),q=see3(V,e,1);H[i]=behind(i,v,{a:a[0],k:a[1],e:[q[0],q[1]],type:A.type==='claw'?'fist':A.w.built&&F?'':A.type,calm:1,A,st},e3);if(H[i].type==='fist')H[i].a=atan2(H[i].y-H[i].E[1],H[i].x-H[i].E[0])};
 const clubs=doing?.k==='club'&&!!doing.e&&!doing.gone,F=handsOnly(),mv=p.sw>=0&&FIST[p.mv],hot_=i=>!!(P.hot&&mv&&(mv.arm===(i?'L':'R')||mv.arm==='both')),fist=(i,v)=>{const o=openHand(p,i),h=arm(i,v,{type:cut?'claw':o?'palm':'fist',hot:o?p.ct>0||!!doing&&doing.k!=='haul'&&doing.k!=='club':hot_(i),up:o===2});h.a=atan2(h.y-h.E[1],h.x-h.E[0]);h.zw=h.z;h.calm=!!P.legs&&!(p.cbt>0)&&!p.mv;h.dim=dir!==2&&P.legs&&fL*(i?1:-1)*V.M*(dir===1?-1:1)<-.3;return h};
 for(const A of D.arms){const i=A.i,st=armState(i),gun=A.w.kind==='gun',out=i<2||!onShow&&st.act>0&&(i===front||!D.arms.some(B=>B.i===front));
  if(!i&&(F||A.type==='claw'&&isA('mage')&&openHand(p,0)||clubs&&!A.w.built)){H[0]=Object.assign(fist(0,P.g),{A,st});continue}
  // bare hands: the second pair hangs behind the first until a blow calls for it
  if(F&&i>1&&!gun&&!onShow){if(!mv||!joins(mv,i)){resting(i,A,st);continue}const s=i&1?-1:1,K=punchAt(poseOf(p.mv),max(0,whenOf(p.sw,hitAt(p))-.05)),[h1]=reach(i,'b'+p.fn,beside(i&1?K.l:K.g,s),[1,0,0],.11),to=unit([h1[0]+3.4,h1[1]-s*W_,h1[2]-1.6]),[h_,d_,e3]=grown(A,h1,to),a=aimOf(V,d_);
   const h=H[i]=behind(i,h_,{a:a[0],k:a[1],type:A.w.built?A.type:'fist',hot:!!P.hot,...(A.w.built?{A,st}:{})},e3);if(h.type==='fist')h.a=atan2(h.y-h.E[1],h.x-h.E[0]);continue}
  if(!i){const[g_,d_,e3]=grown(A,P.g,P.d,P.tk),a=aimOf(V,d_);{const q=see3(V,P.e,1);var e0=[q[0],q[1]]}H[0]=arm(0,g_,{a:a[0],k:a[1],e:e0,zw:see3(V,[g_[0]+d_[0]*14,g_[1]+d_[1]*14,0])[2],type:A.type,hot:P.hot,A,st},e3);continue}
  if(gun&&!out){resting(i,A,st);continue}
  const s=i&1?-1:1,on=st.sw>=0||gun&&st.act>0,flat=v=>{const q=see3(V,v,1);return[q[0],q[1]]};
  if(gun){const q0=A.w.built?armAim(A.w,st.sw,-1,1):gunPose(A.w,st.sw,-1),q=i===1?levelled(q0,gunUp[1],dir,mirrored(heroQ),A.w.built):q0,g_=i&1?q.g:[q.g[0],q.g[1]*s,q.g[2]],d=[q.d[0],q.d[1]*s,q.d[2]];
   if(i===1){const r_=on?reach(1,'g',g_,d,.08):reach(1,'c',P.l,P.ld,.14),[h_,d_,e3]=grown(A,r_[0],r_[1]),a=aimOf(V,d_);H[1]=arm(1,h_,{a:a[0],k:a[1],zw:see3(V,[h_[0]+d_[0]*14,h_[1]+d_[1]*14,0])[2],type:A.type,A,st},e3);continue}
   // a gun on a back arm comes up over the shoulder and turns to its own target
   st.q=quad(st.face,st.q);const t=st.q-V.y,c_=cos(t),n_=sin(t)*(V.mu<0?-1:1),f=g_[0]+2.5,[h1,d1,,o_]=reach(i,'g',[BACK.at[dir][0]+f*c_,s*(W_+BACK.at[dir][1]+.2)+f*n_,2.6-g_[2]*.1],[d[0]*c_,d[0]*n_,d[2]],.12),[h_,d_,e3]=grown(A,h1,d1),a=aimOf(V,d_);H[i]=behind(i,h_,{a:a[0],k:a[1]*max(onShow||.3,o_),type:A.type,A,st},e3);continue}
  const t_=on?whenOf(st.sw,A.w.hit):9,w_=i>1&&on?ease(t_,.2,.8)*(1-ease(t_,1.34,1.85)):0,q=i<2?on?otherAt(st,i,t_):null:w_>0?over(restOf(dir,s,tw,fL,W_,A),otherAt(st,i,t_),w_):null,hot=hotAt(st.sw,A.w.hit),key=on?'s'+(st.n||0):'c';
  if(i===1){const[h1,d1,e_]=q?reach(1,key,q.g,q.d,.08,q.e):reach(1,'c',P.l,P.ld,.14),[h_,d_,e3]=grown(A,h1,d1),a=aimOf(V,d_);H[1]=arm(1,h_,{a:a[0],k:a[1],e:flat(e_),zw:see3(V,[h_[0]+d_[0]*14,h_[1]+d_[1]*14,0])[2],type:A.type,hot,A,st},e3);continue}
  // the back pair comes over from behind you for the cut itself and swings back out of the way after it
  if(!q){resting(i,A,st);continue}
  const[h1,d1,e_,o_]=reach(i,key,q.g,q.d,.12,q.e),[h_,d_,e3]=grown(A,h1,d1),a=aimOf(V,d_);H[i]=behind(i,h_,{a:a[0],k:a[1]*max(onShow||.3,o_),e:flat(e_),type:A.type,hot,A,st},e3)}
 if(p.kt>0&&!rip){const v=P.l,u=doseU(p),d_=unit([.6-v[0],-1-v[1],-1-v[2]]),a=aimOf(V,d_);H[1]=arm(1,v,{a:a[0],k:max(.5,a[1]),type:u>.1&&u<DOSE_OUT?'dose':F?'fist':'',hot:u<DOSE_IN,zw:see3(V,v)[2]+1})}
 if(!H[1])H[1]=F||openHand(p,1)?fist(1,P.l):arm(1,P.l,{a:PI/2,type:'',dim:dir!==2&&P.legs&&fL*V.M*(dir===1?-1:1)<-.3});
 for(const h of H)if(h?.A&&h.A.w.kind==='gun'){Object.assign(h,gunState(h.A,h.st));const u=gunUp[h.A.i];if(u.on>.02){const q=h.A.i<2?heroQ:h.st.q,b=q+u.a-(abs(cos(q))>.5?u.kick*(cos(q)<0?-1:1):0);h.a+=angDiff(b,h.a)*u.on;if(h.A.i>1)h.k=mix(h.k,max(h.k,hypot(cos(b),.45*sin(b))),u.on)}if(dir!==2&&h.k<.42&&h.A.i<2&&!h.built){h.k=.42;if((sin(h.a)>0)!==(dir===0))h.a=dir?-PI/2:PI/2}} // seen end on, a gun keeps enough length to be seen at all
 if(!rip&&!cut)for(const h of H)if(h?.type==='claw'){h.a=atan2(h.y-h.E[1],h.x-h.E[0]);h.zw=h.z;if(onShow||!(p.sw>=0||p.cbt>0||p.par>0||p.pf>0||p.gd>0))h.type=''} // an empty hand is just a hand until the fight starts
 for(const h of H)if(h?.built&&h.type==='armblade')h.k*=slid(h.A.i,h.st.act>0||p.par>0||p.pf>0||p.gd>0||p.cbt>0&&!h.A.i||!!cut);
 H.tw=tw;return H}
const slides=[];
function slid(i,on){const k=slides[i]??.84;return slides[i]=k+((on?1:.84)-k)*min(1,cutDt*(on?24:7))}
const spins=[];
function gunState(A,st){const w=A.w,o={glow:0,spin:0,out:st.rl>0||st.am<=0?1:0};if(w.charge&&st.sw>=0)o.glow=!st.hit?st.sw/w.hit:max(0,1-(st.sw-w.hit)*7);if(A.type==='chain'){const q=spins[A.i]||(spins[A.i]=[0,0]);q[1]+=((st.sw>=0?26:0)-q[1])*min(1,cutDt*(st.sw>=0?9:2.4));q[0]+=q[1]*cutDt;o.spin=q[0]}return o}
const hotAt=(u,h)=>{const t=whenOf(u,h);return u>=0&&t>.84&&t<1.24};
let shV=null,swT=null,chestAt=null,surge=0,doseIm=null; // swT = how far into the swing the last frame was drawn
const dosePic=()=>{if(doseIm)return doseIm;doseIm=mk(22,11);const G=g;g=doseIm.getContext('2d');try{weaponArt(8,5,0,'dose',0)}finally{g=G}return doseIm};
// it goes in: a hard knock, a little of your own blood, and the light runs out through every joint
function doseIn(){const p=S.p,[x,y]=chestAt||[p.x,p.y-22],s=cos(heroQ??p.face)<0?-1:1;surge=.75;fx.stop(.06);fx.shake(3.5);fx.kick(PI/2,3);fx.sparks(x,y,-PI/2,7);fx.blood(x,p.y+1,s>0?0:PI,7,p.y-y);fx.dust(p.x,p.y+4,4);snd('jab')}
function doseOut(){const p=S.p,m=muz1||[0,-20],s=cos(heroQ??p.face)<0?1:-1;gibs.push({x:p.x+m[0],y:p.y+1,z:max(4,-m[1]),im:dosePic(),vx:s*rr(60,95),vy:rr(-25,10),vz:rr(90,130),r:random()*6,vr:s*rr(12,20),bit:1})}
let muz1=null; // where your free hand was last drawn
const sparkAt=[]; // where lightning leaves each hand: the palm, or the tip of what it holds
const palmAt=[]; // the hands themselves, whatever they hold
const over=([h,d],o,w)=>({g:mixV(h,o.g,w),d:turnV(d,o.d,w),e:turnV(square(d,[-.35,0,-1]),o.e,w)}); // from the resting pose into a swing, w = how far
// Walking while you strike or cast is slow, and a stride that slow used to hang halfway: one foot in the air, and from the front that leg was a stub. So below full pace it goes foot by foot:
// it stands on both, passes quickly, and barely leaves the floor. With your hands up and seen from the front it always walks like that. tread bends the stride that way. k = your pace, 1 is a full walk
let paceK=1;const tread=(x,k)=>{const n=WALK/2,i=floor(x/n),u=x/n-i,e=1+3*(1-k);return(i+(u<.5?.5*(2*u)**e:1-.5*(2-2*u)**e))*n};
function drawHero(){const p=S.p;if(p.over){shadow(p.x,p.y+3,22);husk('hero',p.x,p.y-2,.2);return}
 heroQ=quad(bodyFace(p),heroQ);const A=D.arms[0],w=A.w,rush=doing?.k==='rush'&&doing.t>.14,run=p.dash>0||p.run>0||rush,stride0=(rush||p.dash>0&&!p.wk?mine*(rush?27:24):p.wk*2.6)%WALK,moving=(rush||p.dash>0||p.wk>0&&!planted(p))&&!rip,pace_=paceK=run||!moving?1:mix(paceK,clamp(hypot(p.ux||0,p.uy||0)/max(1,D.spd)*1.1,0,1),min(1,cutDt*12)),shuffle=moving&&!run&&pace_<.9,stride=shuffle?tread(stride0,pace_):stride0,walk=floor(stride*4)/4,air=p.az>0?p.az:p.jump>0?sin((1-p.jump/JUMP)*PI)*26:doing?.k==='held'?doing.z:0,d0=facing(heroQ),ph=moving?stride/WALK:-1,ws=ph<0?0:cos(ph*PI*2-.3),fL=d0===2?ws:armSwing(ph,d0,1);
 // where the legs are when no attack is placing them
 const o=(levelGuns(p,heroQ),MECH.hero),G=pose((moving?run?'r':'w':'i')+(moving?walk:0)),leg=q=>strideOf(o,1,G,d0,q),b=d0===1?-1:1,wl=leg(-b),ol=leg(b),P=posing(p,d0,fL*(run?1.3:1),shuffle?[wl.f*mix(.7,1,pace_),ol.f*mix(.7,1,pace_),wl.h*(d0===2?1:.7),ol.h*(d0===2?1:.7)]:moving?[wl.f,ol.f,wl.h,ol.h]:[d0===2?-1.5:0,d0===2?1.5:0,0,0],moving),R_=turning(heroQ,cut?clock:mine+between()),V=viewMe(heroQ,P.spin+mirrored(heroQ)*R_.left,R_.mu),dir=V.dir;heroLook=headTurn(p,V.q);
 P.hot=P.hot||p.sw>=0&&w.kind!=='gun'&&hotAt(p.sw,hitAt(p));
 const easy=P.legs&&abs(P.b[0]-V.r)+abs(P.b[1])+abs(P.b[2])<.2,ground=shuffle||moving&&!run&&dir!==2&&!easy,legs=moving&&!ground&&P.legs?(run?'r':'w')+walk:'',calm=!ground&&easy,fr=rip?(rip.done?'h2':'a'+min(3,floor(rip.t*8))):calm?legs||'i'+floor(clock*2.6)%4:(legs?legs+'/':'')+bodyCode(P,V,!!legs),z=skel('hero',dir,fr);
 if(p.wk&&!paused&&(walk===0||walk===6)&&heroStep!==walk){fx.dust(p.x,p.y+3,run?2:1);snd('step')}heroStep=walk;
 const feet=feetOf('hero',dir,fr,V.flip&&dir===2);camK=clamp(camK+(p.camo?cutDt/.34:-cutDt/.16),0,1);if(camK<1)underfoot(p.x,p.y+4,feet,air,18+spread());
 {const l=keyLight(p),v=castDir(p.x,p.y,l.x,l.y),o=shV&&hypot(p.x-shV[2],p.y-shV[3])<40?shV:v,u=paused?1:.14;shV=[mix(o[0],v[0],u),mix(o[1],v[1],u),p.x,p.y]} // swings round smoothly from lamp to lamp
 const X=p.x+z.U*(dir===2?V.m:1),sy=p.y+10-air-z.h+z.top,H=handPoses(p,V,P,X,sy,ws,fL);chestAt=[X+(dir===2?5*V.m:0),sy+3];
 if(rip){const[ex,ey]=rip.done?[p.x+cos(p.face)*11,p.y-20]:stump(rip.e,rip.s),j=still?0:rr(-1,1),sh=anchorsAt(V,P.tw||0,z.o.W),pull=(x,y,i)=>{const a=X+sh[i][0],b=sy+sh[i][1],d=hypot(x-a,y-b);return{x,y,a:atan2(y-b,x-a),E:[mix(a,x,.48),mix(b,y,.48)+max(1,7-d*.2)],type:'claw',z:5+i*.1,zw:5}};H[0]=pull(ex+j-cos(p.face)*4,ey+j,0);H[1]=pull(ex+j-cos(p.face)*4,ey+j+4,1)}
 else smear(p,H,P,V,X,sy);
 drawTrail();stood={x:p.x,y:p.y-air,V,fr,H};cloak(p.x,p.y,camK,()=>lit(p.x,p.y,()=>drawRig(p.x,p.y+3-air,V,fr,H,p.hf>0),1,66,100,{gy:p.y+4,air,feet,v:abs(shV[1])<.28?[shV[0],shV[1]<0?-.28:.28]:shV}));
 if(p.pw&&p.sw>=0&&H[0]){const u=whenOf(p.sw,POWER.hit),L=(TIP[H[0].type]||26)*(H[0].k||1);if(u>.68&&u<1&&!paused)glints.push([H[0].x+cos(H[0].a)*L,H[0].y+sin(H[0].a)*L,CUE.lead*(1-(u-.68)/.32),1])} // fully wound: the tip flashes
 for(const h of H)if(h&&h.A)muz[h.A.i]=[h.x-p.x,h.y-p.y,h.a,h.k||1];if(H[1])muz1=[H[1].x-p.x,H[1].y-p.y];
 for(let i=0;i<2;i++){const h=H[i];if(!h)continue;const L=h.A&&h.type!=='claw'&&h.type!=='palm'?(isMelee(h.A)?TIP[h.type]||0:12)*(h.k||1):0;sparkAt[i]=[h.x-p.x+cos(h.a)*L,h.y-p.y+sin(h.a)*L];palmAt[i]=[h.x-p.x,h.y-p.y]}
 // a bar under your feet only while a hand is reloading. The count itself is on the dial
 let n=paused?0:beatBar(p);for(const A of D.arms)if(A.w.mag&&A.i<2&&armState(A.i).rl>0){const st=armState(A.i),u=st.rl>0?1-st.rl/A.w.rl:(st.am??A.w.mag)/A.w.mag,Y=p.y+10+n++*3;if(isA('gunner')){hotBar(p,st,u,Y+n*2-2);n++;continue}box(INK,p.x-8,Y,16,3);box(st.rl>0?'#8a8776':u<.25?'#c26a2c':'#d8d2bb',p.x-7,Y+1,round(14*clamp(u,0,1)),1)}
 if(!paused&&!cut)breathOut();
 if(p.hp<D.hp*.35&&!paused&&freeze<=0&&random()<.12)fx.blood(p.x+rr(-4,4),p.y,0,1,12);
}
const muz=[]; // last drawn grip of each hand, so flashes come from the right barrel
// The smear behind a weapon. It is sampled from the swing itself, several times between two frames, so it always follows the arms.
let smearN=0;
const TIP={knife:17,armblade:28,armdrill:17,blade:33,hammer:22,cutter:23,spear:32,claw:12,scythe:29,twinscythe:28,longscythe:33};
function smear(p,H,P,V,X,sy){if(freeze>0||paused)return;const add=(x0,y0,x1,y1,L,b)=>trail.push({x0,y0,x1,y1,t:L,L,b,n:smearN});
 const A=D.arms[0];if(doing||p.ct>0&&p.ck==='hurl'){swT=null;moveSmear(H);return}
 if(p.sw>=0&&handsOnly()&&FIST[p.mv])fistSmear(p,P,V,X,sy);
 else if(p.sw>=0&&A.w.kind!=='gun'){const h=hitAt(p),t=whenOf(p.sw,h),t0=swT!=null&&t>swT&&t-swT<.4?swT:t;if(t0===t||swT==null)smearN++;swT=t;if(t>.84&&t0<1.3)for(let k=1;k<=6;k++){const u=mix(t0,t,k/6);if(u<.84||u>1.3)continue;const K=keyAt(swingOf(p,A),u),U=viewMe(heroQ,K.spin);if(A.w.built)[K.g,K.d]=stiffArm(U,K.tw,MECH.hero.W/RS,0,K.g,K.d);const a=see3(U,K.g),L=TIP[A.type]||26,b=see3(U,K.d,1).map((c,i)=>a[i]+c*L),lx=(U.dir===2?U.m*K.ln*.85:0)-(P.b[1]&&V.dir===2?V.m*P.b[1]*.85:0),T_=p.pw?.2:.14,B_=p.pw?2:0;if(A.w.scy){const e=see3(U,K.e,1),hx=X+lx+b[0],hy=sy+b[1],l=SCY[A.type].L;add(hx,hy,hx+e[0]*l,hy+e[1]*l,T_,B_)}else if(THRUST[swingOf(p,A)]){const n=hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/n,ny=(b[0]-a[0])/n;for(const e of[-1,1]){const x=X+lx+mix(a[0],b[0],.86),y=sy+mix(a[1],b[1],.86);trail.push({x0:x+nx*e*5,y0:y+ny*e*5,x1:x+nx*e*6,y1:y+ny*e*6,t:T_,L:T_,b:B_,n:smearN+e*.25})}}else add(X+lx+mix(a[0],b[0],.5),sy+mix(a[1],b[1],.5),X+lx+b[0],sy+b[1],T_,B_)}}
 else{swT=null;if(p.pf>0&&P.hot&&H[0]&&A.w.kind!=='gun'&&!handsOnly()){const q=H[0],L=(TIP[A.type]||26)*q.k;add(q.x+cos(q.a)*L*.4,q.y+sin(q.a)*L*.4,q.x+cos(q.a)*L,q.y+sin(q.a)*L,.2,1)}else smearN++}
 for(const h of H)if(h&&h.A&&h.A.i===1&&h.hot&&h.A.w.kind!=='gun'){const L=(TIP[h.type]||26)*h.k;if(SCY[h.type]&&h.e){const hx=h.x+cos(h.a)*L,hy=h.y+sin(h.a)*L,l=SCY[h.type].L;trail.push({x0:hx,y0:hy,x1:hx+h.e[0]*l,y1:hy+h.e[1]*l,t:.12,L:.12,b:-1,n:-h.A.i})}else trail.push({x0:h.x+cos(h.a)*L*.55,y0:h.y+sin(h.a)*L*.55,x1:h.x+cos(h.a)*L,y1:h.y+sin(h.a)*L,t:.12,L:.12,b:-1,n:-h.A.i})}}
// while a class move has you the weapon is dragged through the air by the move itself, so the smear follows its tip: a curve through the last three places it was
let tips=[];
function moveSmear(H){const k=doing?.k;if(k==='rush'||k==='haul'||k==='flash'||k==='club'||k==='spike')return;const t=k==='whirl'?.2:.12,id=(doing?.k||'c')+(doing?.n||S.p.fn||0);H.forEach((h,i)=>{if(!h||!h.type||h.type==='palm'||h.A?.w.kind==='gun')return;const L=h.type==='fist'?5:(TIP[h.type]||26)*(h.k||1),c=cos(h.a),s=sin(h.a),hx=h.x+c*L,hy=h.y+s*L,B=SCY[h.type]&&h.e?SCY[h.type].L:0,P=B?[hx,hy,hx+h.e[0]*B,hy+h.e[1]*B]:[h.x+c*L*.45,h.y+s*L*.45,hx,hy];
  let q=tips[i];if(!q||q.id!==id||mine-q.at>.08)q=tips[i]={id,l:[],n:smearN+=1};q.at=mine;const l=q.l;l.push(P);if(l.length>3)l.shift();const N=l.length;if(N<2)return;const p1=l[N-2],p2=l[N-1],p0=l[N-3]||p1;for(let k=1;k<=5;k++){const u=k/5,u2=u*u,u3=u2*u,v=p1.map((a,j)=>{const m1=N>2?(p2[j]-p0[j])/2:p2[j]-a,m2=1.5*(p2[j]-a)-.5*m1;return(2*u3-3*u2+1)*a+(u3-2*u2+u)*m1+(3*u2-2*u3)*p2[j]+(u3-u2)*m2});trail.push({x0:v[0],y0:v[1],x1:v[2],y1:v[3],t,L:t,b:0,n:q.n+.5+i*.01})}})}
function drawTrail(){const seen=new Set,last={};for(let i=trail.length-1;i>=0;i--){const b=trail[i],a=last[b.n];last[b.n]=b;if(!a||a.b!==b.b)continue;const u=b.t/b.L;if(u<=0)continue;g.globalAlpha=min(1,u*1.5)*(b.b<0?.35:.85);g.fillStyle=b.b?u>.72?'#fff':u>.4?'#f0e2bd':'#c0a26c':u>.66?'#f4efdc':u>.33?'#c9c3a8':'#8d8872';
  const n=min(40,ceil(max(hypot(a.x1-b.x1,a.y1-b.y1),hypot(a.x0-b.x0,a.y0-b.y0),1)*1.3));for(let k=0;k<=n;k++){const v=k/n,x1=mix(b.x1,a.x1,v),y1=mix(b.y1,a.y1,v),q=.25+.75*u,x0=mix(x1,mix(b.x0,a.x0,v),q),y0=mix(y1,mix(b.y0,a.y0,v),q),m=ceil(hypot(x1-x0,y1-y0))||1;for(let r=0;r<=m;r++){const X=round(mix(x0,x1,r/m)),Y=round(mix(y0,y1,r/m)),id=X*8192+Y;if(!seen.has(id)){seen.add(id);g.fillRect(X,Y,1,1)}}}}g.globalAlpha=1}
const sideOn=e=>e.rk>0?e.rs!==false:!FOES[e.k].boss||!FOES[e.k].fly&&['run','aim','rest'].includes(e.st); // bosses square up to you for anything that takes both arms
// how much of it is still under the floor, 1 = all of it
const sunk=e=>e.st==='dive'?ease(1-e.tm/(e.dt||1),.2,1):e.st==='burst'?1-ease(e.dt-e.tm,0,.14):0;
// a machine under the floor: the plates heave up over it and the tip of its drill shows, turning
function drawMound(e){const x=round(e.x)+(e.lock&&!still?floor(clock*40)%2*2-1:0),y=round(e.y)+8,Z=ZONES[S.zone].rock,big=e.lock?1.25:1,plate=i=>{const a=i/11*PI*2+.2,w=4+floor(rnd(i,3,9)*4),h=round((4+rnd(i,7,3)*4)*big+(still?0:abs(sin(clock*12+i*2.1))*3)),X=round(x+cos(a)*14*big),Y=round(y+sin(a)*6*big);box(INK,X-(w>>1)-1,Y-h-1,w+2,h+3);box(Z[i%Z.length],X-(w>>1),Y-h,w,h+1);box(RAMP.bone[2],X-(w>>1),Y-h,w,1)};
 shadow(x,y+5,34);for(let i=0;i<11;i++)if(sin(i/11*PI*2+.2)<0)plate(i);
 const h=e.lock?8:15;for(let r=0;r<h;r++){const w=1+round(r*.55),Y=y-h+r-1;box(INK,x-w-1,Y,w*2+2,1);box((r+floor(still?0:clock*36))%4<2?RAMP.steel[0]:RAMP.steel[2],x-w,Y,w*2,1)}box(INK,x-1,y-h-2,2,1);
 for(let i=0;i<11;i++)if(sin(i/11*PI*2+.2)>=0)plate(i)}
// a machine being used as a club: held by the feet, head out along the swing
function byFeet(e){const o=doing;if(o?.k!=='club'||o.e!==e||o.gone||o.t<.1)return null;return()=>{const p=S.p,a=p.face,u=min(1,(o.t-.1)/.1),hx=p.x+cos(a)*18*u,hy=p.y-15+sin(a)*14*u,q=foePic(e,1,e.fl>0);lit(p.x,p.y+(sin(a)<-.2?-1:1),()=>{g.save();g.translate(round(hx),round(hy));g.rotate(round((a+PI/2)*u*16/PI)*PI/16);g.drawImage(q.im,-q.ax,-q.ay+2);g.restore()},0,78,96,{gy:p.y+FOES[e.k].r,air:12},60)}}
function drawFoe(e){const f=FOES[e.k];if(f.piece)return;if(f.giant){GIANTS[e.k].draw(e);return}if(e.st==='under'){drawMound(e);return}
 const sk=sunk(e),M=man(e),R=M?foeNow(e):beastNow(e),k_=skin(e),off=e.st==='idle'||e.stun>0||e.st==='daze',wh=e.fl>0,lift=liftOf(e)-sinkOf(e)-sk*64+(e.st==='burst'?sin(clamp((e.dt-e.tm)/.44,0,1)*PI)*15:0),up=max(0,lift);let x=round(e.x);const y=round(e.y),Y=y+f.r-1-lift;drawZone(e,x,y);
 if(freeze>0&&!paused)e.fl-=cutDt;if(e.thr>0&&!paused)e.thr-=cutDt;
 if(M&&R.moving&&(f.boss||e.k==='breacher')){const n=floor(R.walk/6);if(n!==e.fs){e.fs=n;fx.dust(x+(n?6:-6),y+f.r,f.boss?4:2);snd('stomp');if(f.boss)fx.shake(R.runs?3.5:1.8)}}
 const feet=M&&!legsLost(e)&&!f.fly&&!(sk>0)?feetOf(k_,R.V.dir,R.fr,R.V.flip):null,bk=M?0:mechOf(e).b;if(!hidden(e))underfoot(x,y+f.r,feet,up,f.r*2+(f.boss?22:8));else if(R.moving){const n=floor(R.walk/6);if(n!==e.fs){e.fs=n;fx.dust(x+(n?3:-3),y+f.r,1)}} // even hidden it kicks up dust
 if(e.st==='sight'){const L=ray(x,y,e.dir,190)?.d??190,m=tipOf.get(e),c=cos(e.dir),s=sin(e.dir),d0=m?max(8,(m[0]-x)*c+(m[1]+GUNZ-y)*s):20,ox=m?m[0]-x-c*d0:0,oy=m?m[1]-y-s*d0+GUNZ:0,hot=e.tm<.2;g.globalAlpha=hot?.95:.5;for(let d=d0+4;d<L;d+=hot?4:7){const k=max(0,1-(d-d0)/38);box(hot?'#fff1cf':'#c9c3ad',x+c*d+ox*k,y-GUNZ+s*d+oy*k,hot?2:1,1)}g.globalAlpha=1}
 if(e.st==='draw'){g.globalAlpha=.75;for(let d=f.r+5;d<88;d+=5)box(RAMP[MECH[k_].bl][0],x+cos(e.dir)*d,y+sin(e.dir)*d,2,2);g.globalAlpha=1}
 if(e.st==='aim'){g.globalAlpha=.8;for(let d=f.r+6;d<(f.boss?230:110);d+=6)box('#d4652c',x+cos(e.dir)*d,y+sin(e.dir)*d,2,2);g.globalAlpha=1}
 if(!still&&e.fl>0&&f.boss)x+=floor(clock*30)&1?1:-1;
 const busy=M&&(e.st!=='walk'||sliceT(e)<.7||e.stun>0||e.rk>0),W_=f.boss&&M?112:!M?ceil(bk.room[0]*(bk.k||1)/2)+2:busy?60:mechOf(e).wp||e.k==='bulwark'||e.k==='bastion'?48:36;
 const meat=!M&&!!mechOf(e).flesh,hi=(f.boss||meat)&&up>30?round(up):0;if((f.boss||meat)&&e.up>0)fallShade(e,x,y+f.r,up);const swung=byFeet(e);const show=()=>{if(swung){swung(x,y);return}if(meat&&bk.room[1]*(bk.k||1)>105&&e.k!=='sac')veil=thinOut(e,R);lit(x,y-hi,()=>{if(sk>0){g.beginPath();g.rect(x-112,y-200,224,204+f.r);g.clip()}const t=M?foeBody(e,x,Y,R,wh,off):beastBody(e,x,Y,R,wh,off);if(t)tipOf.set(e,t)},0,W_,f.boss&&M?150:meat?ceil((bk.room[1]-bk.room[2])*(bk.k||1))+8:!M?60:e.st==='leap'?96:80,hi?null:{gy:y+f.r,air:up,feet,v:castDir(x,y,S.p.x,S.p.y,f.boss?.55:.8),beast:M?0:R},f.boss&&M?40:meat?ceil(bk.room[2]*(bk.k||1))+4:28);veil=1};if(swung||e.ck>0||sk>0||R.im?.out.ends||!thrifty(e,M?busy:e.st!=='walk'&&e.st!=='idle',x,y-hi,show))if(e.ck>0&&!cut)cloak(x,y,e.ck,show,'#b9cbe0',shimmer(e),mechOf(e).h+6);else show();if(R.im?.out.ends&&!swung&&!M)ropesUp(e,R,x,Y);
 if(e.gl>0&&!(e.stun>0)){const L=f.boss?18:9,t=tipOf.get(e);glints.push(t?[t[0],t[1],e.gl,e.gc]:[x+cos(e.dir)*L,y-(f.boss?34:e.k==='tick'?4:GUNZ+7)-lift+sin(e.dir)*L*.6,e.gl,e.gc])}
 if(!paused&&headAimed(e)&&e.st!=='idle'){const b=headBox(e),w=b.w/2+3,h=b.h/2+3;for(const i of[-1,1])for(const j of[-1,1]){box('#f0a868',b.x+i*w-(i>0?2:0),b.y+j*h,3,1);box('#f0a868',b.x+i*w,b.y+j*h-(j>0?2:0),1,3)}} // the cursor is on its head
 if(e.beams)for(const[a,L]of e.beams)drawBearing(e.x,e.y-GUNZ,a,L);
 if((e.k==='breacher'||e.k==='foreman')&&freeze<=0&&!bare&&['run','slam','aim'].includes(e.st)&&R?.sh&&random()<cutDt*30){const[a,b]=R.sh[random()<.5?0:1];puffs.push({x:x+a-cos(e.dir)*f.r*.4,y:Y+b-3,vx:-cos(e.dir)*24+rr(-5,5),vy:-rr(16,34),t:0,l:rr(.35,.7),r:rr(1.2,f.boss?3.4:2.2),c:'#6b6960'})} // hot air off the vents behind its shoulders
 const ty=Y-(M?mechOf(e).h+2:(bk.z+(meat?bk.top:bk.kind==='mule'?20:12))*(bk.k||1));crestOf.set(e,ty);if(e.stun>0||e.st==='daze')for(let k=0;k<3;k++)if(random()<.4)box(k?'#d9a24a':'#f1ead0',x+rr(-f.r,f.r),ty+rr(8,22),1,2);
 if(!f.boss&&e.hp<e.mx&&S.time-(e.hc??-9)<2.5&&!hidden(e)){const w=e.el?22:16;box(LINE,e.x-w/2-1,ty+1,w+2,4);box(e.el?ELITE[e.el].col:'#b5432f',e.x-w/2,ty+2,ceil(w*e.hp/e.mx),2)}
 if(!f.boss&&!hidden(e)&&(sgOpen(e)||sgNow(e)>0)){const w=e.el?22:16,u=sgOpen(e)?1:sgNow(e);box(LINE,e.x-w/2-1,ty+5,w+2,3);box(sgOpen(e)?(floor(S.time*10)%2?'#fff3c4':'#f0d48a'):'#c9a95c',e.x-w/2,ty+6,ceil(w*u),1)}} // the stagger bar: gold, and it flashes while the machine is staggered
// a dead machine keeps its feet for a moment, topples, and stays on the floor as wreckage
let wrecks=[];
// The ones on four legs roll over on their side, a tick on its back: that is worked out in beasts.js, so their picture is not turned
function wreckPic(w){const e=w.e,M=man(e);if(M)foeNow(e);else{const u=clamp(w.t/.42,0,1);beastNow(e).rl=round(u*u*(e.k==='tick'?8:4))*w.s}return w.P=foePic(e,1,w.t<-1.44||w.t>=0&&w.t<.05)}
const topple=(w,u)=>man(w.e)?u:0;
function drawWreck(w){const f=FOES[w.k],{im,ax,ay}=wreckPic(w),u=clamp(w.t/.42,0,1),lift=w.fly*(1-u*u),A=w.t<0?sin(clock*50)*.04:topple(w,(u*u+(u===1?sin(min(1,(w.t-.42)/.18)*PI)*-.07:0))*PI/2*w.s);
 if(w.t<.5)shadow(w.x,w.y+f.r-1,f.r*2+8);g.save();g.translate(round(w.x),round(w.y+f.r-lift));g.rotate(A);g.drawImage(im,-ax,-ay);g.restore()}
function stepWrecks(dt){wrecks=wrecks.filter(w=>{const f=FOES[w.k],t0=w.t;w.t+=dt;if(w.t<0){if(floor(t0/.17)!==floor(w.t/.17)){fx.blast(w.x+rr(-16,16),w.y-rr(4,38),rr(12,20));snd('boom')}return true}
  w.x+=w.vx*dt;w.y+=w.vy*dt;w.vx*=.9;w.vy*=.9;if(solid(floor(w.x/T),floor(w.y/T))){w.x-=w.vx*dt*1.2;w.y-=w.vy*dt*1.2;w.vx=w.vy=0}
  if(t0<.42&&w.t>=.42){const h=f.boss?26:12;fx.dust(w.x+w.s*h*.6,w.y+4,f.boss?30:6);fx.blood(w.x+w.s*h,w.y,w.s>0?0:PI,f.boss?60:12,3);fx.pool(w.x+w.s*h,w.y+2,f.boss?40:13);snd(f.boss?'boom':'slam');fx.shake(f.boss?11:1.5)}
  if(w.t<.62)return true;
  if(w.k==='chair'&&S.zone==='city'&&S.boss===3){S.body={x:w.x,y:w.y+f.r,s:w.s>0?1:-1};return false}
  const{im,ax,ay}=w.P||wreckPic(w);if(!solid(floor(w.x/T),floor(w.y/T))){jg.save();jg.imageSmoothingEnabled=false;jg.globalAlpha=.72;jg.translate(round(w.x),round(w.y+f.r-2));jg.rotate(topple(w,PI/2*w.s));jg.drawImage(im,-ax,-ay);jg.restore();scrub(w.x,w.y,f.boss?70:40)}return false})}
// wreckage must not lie on top of walls
function scrub(x,y,R){for(let j=floor((y-R)/T);j<=(y+R)/T;j++)for(let i=floor((x-R)/T);i<=(x+R)/T;i++)if(solid(i,j)){jg.clearRect(i*T,j*T,T,T);bitG.clearRect(i*T,j*T,T,T)}}
// a piece comes to rest: a dark edge under it, then the piece itself, above all the blood, and there it stays
const inkCut=im=>{const c=mk(im.width,im.height),x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=INK;x.fillRect(0,0,c.width,c.height);return c};
function layDown(q){const d=inkCut(q.im);bitG.imageSmoothingEnabled=false;for(const[im,a,b,o]of[[d,-1,0,.8],[d,1,0,.8],[d,0,-1,.8],[d,0,1.4,.9],[q.im,0,0,1]]){bitG.save();bitG.globalAlpha=o;bitG.translate(round(q.x)+a,round(q.y)+b);bitG.rotate(q.r);bitG.drawImage(im,-im.width/2,-im.height/2);bitG.restore()}}
function drawBearing(x,y,a,L){g.globalAlpha=.7;for(let d=16;d<L;d+=9)box('#c9b68a',x+cos(a)*d,y+sin(a)*d,2,1);g.globalAlpha=1} // where the guns are about to sweep
// the key to press, over the heart of a giant that lies open
function heartSign(){const o=heartOf();if(!o||doing)return;const x=round(o.x),y=round(o.y-SIGN.up+(still?0:sin(clock*5)*1.6));if(!eyesOnly())tagAt('heart',tiny('use'),labelOf(o),round(x-tagW(tiny('use'),labelOf(o))/2),y-11);
 for(let k=0;k<5;k++){box(INK,x-6+k,y+2+k,13-k*2,2)}for(let k=0;k<4;k++)box('#e8b45a',x-4+k,y+2+k,9-k*2,1)}
const SIGN={up:60};
function drawProp(o){const x=o.x,y=o.y,b=sin(clock*3)*1.2;
 if(o.quiet)return;
  if(o.k==='depot'){shadow(x,y+7,34);box(INK,x-17,y-16,34,24);box('#a5a28f',x-16,y-15,32,14);box('#6f7065',x-16,y-1,32,8);box('#b8662f',x-16,y-3,32,2);box(INK,x-12,y-13,14,8);box('#8fb08a',x-11,y-12,floor(4+(clock*3)%8),1);box('#8fb08a',x-11,y-10,8,1);box('#8fb08a',x-11,y-8,5,1);box('#4f6d71',x+6,y-12,6,8);box('#b9cdca',x+7,y-12,2,8);box('#4c4e45',x-10,y+2,20,2)}
 else if(o.k==='find')drawFind(o,x,y);else if(o.k==='ride')drawRide(x,y);
 else if(o.k==='chest'){shadow(x,y+5,16);const c=o.vault?'#c9a24a':'#9db5a8';box(INK,x-8,y-7,16,13);box('#8d8c7e',x-7,y-6,14,5);box('#5f6056',x-7,y,14,5);if(o.done){box(INK,x-6,y-5,12,5)}else{box(c,x-2,y-2,4,4);circ(x,y,12+b,c)}}
 else if(o.k==='cache'){shadow(x,y+6,24);const l=!o.done&&guarded(o),c=l?'#d0492f':'#8fe08a';box(INK,x-12,y-10,24,18);box('#a5a28f',x-11,y-9,22,3);box('#7b7e75',x-11,y-6,22,7);box('#4c4e45',x-11,y+1,22,6);for(const i of[-9,7])box('#8c7a45',x+i,y-9,2,16);if(o.done)box(INK,x-9,y-7,18,6);else{box(INK,x-4,y-4,8,7);box(c,x-3,y-3,6,5);box('#fff',x-2,y-2,1,1);g.globalAlpha=.14;disk(x,y-1,11,c);g.globalAlpha=1}}
 else if(o.k==='keep'||o.k==='plate'){if(!o.done)drawKeep(o,x,y)}
 else if(o.k==='lift'){disk(x,y,20,INK);disk(x,y,18,'#8d8c7e');disk(x,y,14,'#2e302a');circ(x,y,16,'#b8662f',2);for(let k=0;k<3;k++){const q=(clock*.8+k/3)%1;if(q<.8)circ(x,y,14*(1-q),'#8fb08a')}}}
// ---- effects ----
// Your lightning takes the color of your eye, whichever head you wear and whatever color you gave it: from the dark edge to the white-hot middle, and the light it throws.
// What the others cast, and what comes out of the walls, keeps its own
const volt=(()=>{let c='',V;return()=>{const e=MECH.hero.eye;if(e!==c){c=e;const v=[1,3,5].map(i=>parseInt(e.slice(i,i+2),16)),m=max(70,...v),hex=f=>'#'+v.map(n=>clamp(round(f(n*255/m)),0,255).toString(16).padStart(2,'0')).join(''),white=k=>hex(n=>n+(255-n)*k);V={deep:hex(n=>n*.5),edge:hex(n=>n*.78),mid:white(.3),pale:white(.55),core:white(.88),light:v.map(n=>.5+n/m)}}return V}})();
// the introduction leans in once the light comes on: the camera goes to between the chest and the face, and the picture closes in on them, as far as keeps the face on screen
let introZ=0,introA=[.5,.5];
// where its face is: the top of its drawing, found once from the same ink map the flash uses, a little way down
const inkTop=G=>{if(G.inkTop===undefined){G.inkTop=null;try{const ox=round(G.x-VW/2),oy=round(G.y-VH+40),m=impMap(()=>inkGiant(G),ox,oy);for(let j=0;j<VH&&G.inkTop===null;j++)for(let i=VW/2-70;i<VW/2+70;i++)if(m[j*VW+i]){G.inkTop=oy+j;break}}catch(e){}}return G.inkTop};
const introFace=G=>{const t=G.met?inkTop(G):null,[lx,ly]=GIANTS[G.k].lamp(G);return t===null?[lx,ly]:[lx,min(ly,t+30)]};
const introAt=G=>{const[x,y]=GIANTS[G.k].gaze(G);if(!G.met)return[x,y];const[fx,fy]=introFace(G);return[mix(x,fx,.6),mix(y,fy,.7)]},introZoom=G=>{const[,fy]=introAt(G),t=G.met?inkTop(G):null,[,ly]=GIANTS[G.k].lamp(G),top=t===null?ly-48:t-10,up=introA[1]*VH-16-(typeof cineBar!=='undefined'?VH*CINE.bar*cineBar:0);return clamp(up/max(30,fy-top)-1,.2,.9)}; // the picture closes in round the point between chest and face, as far as keeps the top of the head on screen
let arcs=[],pools=[],gibs=[],flashL=[],parts=[],puffs=[],rings=[],ghosts=[],beams=[],blasts=[],flashT=[],shakeN=0,freeze=0,sparksL=[],flares=[],kx=0,ky=0,zoom=0,slowT=0,hurtT=0,lowT=0;
const numOf=new WeakMap;
const fx={shake(n){buzz(n);if(!still)shakeN=max(shakeN,n)},stop(t){freeze=max(freeze,t)},hurt(){hurtT=.25;S.p.hf=.1},low(){lowT=.4},
 bits(x,y,cols,n){for(let k=0;k<n&&parts.length<800;k++){const a=random()*6.3,v=15+random()*90;parts.push({x,y,z:4+random()*8,vx:cos(a)*v,vy:sin(a)*v*.8,vz:40+random()*110,c:pick(cols),s:random()<.3?3:random()<.6?2:1})}},
 arc(x0,y0,x1,y1,own){if(arcs.length>=90)return;const n=max(2,ceil(hypot(x1-x0,y1-y0)/6)),P=[];for(let k=0;k<=n;k++){const e=k===0||k===n?0:4;P.push(x0+(x1-x0)*k/n+rr(-e,e),y0+(y1-y0)*k/n+rr(-e,e))}arcs.push({P,t:rr(.05,.12),own});if(random()<.3)fx.sparks(x1,y1,random()*6.3,2)},
 smoke(x,y,vx=0,vy=0){if(puffs.length<260)puffs.push({x,y,vx:vx+rr(-8,8),vy:vy-rr(8,24),t:0,l:rr(.5,1.1),r:rr(3,7),c:'#6b6960'})},
 puff(x,y,n){for(let k=0;k<n;k++){const a=random()*6.3,v=rr(10,60);fx.smoke(x,y,cos(a)*v,sin(a)*v)}},
 tile(x,y,m,dead){if(dead)breaks(x,y);else chips(x,y,6);if(!dead&&flashT.length<40)flashT.push({x,y,t:.06});snd(dead?'break':'thud',m)},
 ring(x,y,r,c){rings.push({x,y,r,c,t:0})},ghost(p){if(inFocus)return;ghosts.push({x:p.x,y:p.y,t:.16,f:cos(heroQ??p.face)<0,d:facing(heroQ??p.face),n:floor(mine*24)%WALK})},spike(x,y,a,L){beams.push({x,y,a,L,t:.3})},
 // z = how high it leaves the body. Every drop that lands stays on the floor
 blood(x,y,a,n,z=10){for(let k=0;k<n&&parts.length<900;k++){const b=a+rr(-.55,.55)*(1+random()),v=rr(15,150)*(random()<.3?1.4:.8);parts.push({x:x+rr(-2,2),y:y+rr(-1,1),z:z+rr(-3,3),vx:cos(b)*v,vy:sin(b)*v*.75,vz:rr(-10,95),c:BLOOD[floor(random()*4)],s:random()<.25?3:random()<.6?2:1,wet:1})}},
 pool(x,y,r){if(pools.length<40)pools.push({x,y,r,t:0})},
 gib(x,y,z,slot,from,a){if(gibs.length<260)gibs.push({x,y,z,im:partPic(slot,from),vx:cos(a)*rr(40,90),vy:sin(a)*rr(30,60),vz:rr(70,130),r:random()*6,vr:rr(-14,14)})},
 gunfire(i,a,type,m=1){const p=S.p,back=i>1,o=muz[i]||[0,-GUNZ],w=WEAPONS[type],b=!back&&gunUp[i].on<.95?towards(p,o):o[2]??a,up=abs(cos(b))<.5,[L_,n]=GUNART[type]?muzzleOf(type,up):[19,0],f=up?0:cos(b)<0?-1:1,L=L_*(o[3]||1),x=p.x+o[0]+cos(b)*L-sin(b)*n*f,y=p.y+o[1]+sin(b)*L+cos(b)*n*f,big=w.rec>60,hush=w.quiet;
  for(const s of S.shots.slice(-m))fromTip(s,x,y,back?110:gunUp[i].far-L);
  flares.push({x,y,t:back||hush?.05:.08,s:hush?2:back?4:type==='rail'?17:big?12:6,a:b});if(!back&&!hush&&(big||random()<.25))for(let k=0;k<(type==='rail'?9:big?4:1)&&puffs.length<220;k++)puffs.push({x,y,vx:cos(b)*rr(20,90)+rr(-10,10),vy:sin(b)*rr(20,90)-8,t:0,l:rr(.2,.5),r:rr(1.5,3.5),c:'#a9a596'});
  if(type==='rail'){for(let k=0;k<4;k++)fx.arc(x-cos(b)*rr(4,26),y-sin(b)*rr(4,26)-3,x+rr(-9,9),y+rr(-9,9),1);fx.ring(x,y,15,volt().core)}
  if(!['harpoon','rail'].includes(type))parts.push({x:p.x+o[0],y:p.y,z:-o[1],vx:-sin(b)*45+rr(-14,14),vy:cos(b)*30+rr(-10,10),vz:rr(60,100),c:hush?'#8b8d84':'#a9853f',s:big?2:1});if(!still&&!hush&&flashL.length<8)flashL.push({x,y,t:type==='rail'?.09:.05,r:type==='rail'?120:big?70:34})},
 kick(a,n){if(!still){kx+=cos(a)*n;ky+=sin(a)*n}},punch(n){if(!still)zoom=max(zoom,n)},slow(t){slowT=t},
 sparks(x,y,a,n){for(let k=0;k<n&&sparksL.length<160;k++){const b=a+rr(-.75,.75),v=rr(90,280);sparksL.push({x,y,vx:cos(b)*v,vy:sin(b)*v-20,t:rr(.1,.28)})}if(flares.length<20)flares.push({x,y,t:.08,s:n>8?9:5})},
 muzzle(x,y,a,big){flares.push({x,y,t:.07,s:big?11:6,a});for(let k=0;k<(big?6:random()<.4?1:0);k++)puffs.push({x,y,vx:cos(a)*50,vy:sin(a)*50-6,t:0,l:rr(.2,.5),r:rr(1.5,3.5),c:'#a9a596'});if(!big)parts.push({x:x-cos(a)*12,y:y+GUNZ,z:GUNZ,vx:-sin(a)*40+rr(-10,10),vy:cos(a)*40,vz:70,c:'#a9853f',s:1})},
 dust(x,y,n){for(let k=0;k<n&&puffs.length<300;k++){const a=random()*6.3,v=rr(15,30+n*3);puffs.push({x:x+cos(a)*3,y:y+sin(a)*2,vx:cos(a)*v,vy:sin(a)*v*.6-3,t:0,l:rr(.3,.75),r:rr(1.5,3.5+min(3,n*.12)),c:ZONES[S.zone].rock[1],lo:true})}},
 crater(x,y,r){jg.fillStyle=INK;for(let k=0;k<9;k++){let a=k/9*6.28+random()*.5,X=x,Y=y;const L=r*rr(.6,1.15);for(let d=0;d<L;d++){X+=cos(a);Y+=sin(a)*.85;a+=rr(-.28,.28);jg.globalAlpha=.75*(1-d/L*.6);jg.fillRect(round(X),round(Y),d<L*.4?2:1,1)}}jg.globalAlpha=.3;for(let j=-r*.5;j<r*.5;j++){const q=sqrt(r*r*.25-j*j);jg.fillRect(round(x-q),round(y+j*.85),round(q*2),1)}jg.globalAlpha=1;scrub(x,y,r*1.3)},
 wreck(e,from){const f=FOES[e.k];if(e.k==='kettle'||e.st==='under')return;const a=from?atan2(e.y-from.y,e.x-from.x):random()*6.3;e.st='dead';e.stun=0;e.rk=0;wrecks.push({k:e.k,e,x:e.x,y:e.y,t:f.boss?-1.5:0,s:cos(a)<0?-1:1,vx:f.boss?0:cos(a)*70,vy:f.boss?0:sin(a)*70,fly:f.fly?15:0})},
 hit(e,d,c,tag){const o=numOf.get(e),say_=q=>(q.tag?q.tag+' ':'')+round(q.v);if(o&&o.t<.5&&nums.includes(o)){o.v+=d;o.tag=tag||o.tag;if(tag&&!o.big)o.c='#f0a868';o.s=say_(o);o.t=min(o.t,.12);if(c){o.c='#ffd23a';o.big=1}o.w=numW(o.s,o.big);return}const n={x:e.x+rr(-3,3),y:e.box?e.y+mix(e.box[1],e.box[2],.4)-6:e.y-FOES[e.k].r-14,s:'',v:d,tag,c:c?'#ffd23a':tag?'#f0a868':'#fff',big:c,t:0};n.s=say_(n);const sp=nums.length<60&&numSpot(n.x,n.y,n.s,c);if(!sp)return;n.x=sp[0];n.y=sp[1];n.w=sp[2];nums.push(n);numOf.set(e,n)}, // fast hits add up into one number
 num:addNum,
 blast(x,y,r){fx.shake(7);fx.stop(.04);blasts.push({x,y,r,t:0});fx.bits(x,y,['#fff','#c98f45','#b8502f'],18);for(let k=0;k<14;k++){const a=random()*6.3,d=r*sqrt(random())*.75;puffs.push({x:x+cos(a)*d,y:y+sin(a)*d*.8,vx:cos(a)*14,vy:sin(a)*8-rr(6,20),t:-rr(.1,.5),l:rr(.5,1.1),r:rr(2.5,6),c:k%3?'#6b6960':'#4d4b44'})}jg.fillStyle=INK;jg.globalAlpha=.35;for(let k=0;k<200;k++){const a=random()*6.3,d=random()*r*.8;jg.fillRect(round(x+cos(a)*d),round(y+sin(a)*d),2,2)}jg.globalAlpha=1}};
function wipeFx(){echoes=[];arcs=[];bolts=[];slits=[];ties=[];cut=null;hum(0);$('cutui').classList.remove('on');$('hud').classList.remove('cutting');hangLamps();pools=[];gibs=[];crumbs=[];broken=[];flashL=[];rip=null;parts=[];puffs=[];wakes=[];line=null;rings=[];ghosts=[];nums=[];beams=[];blasts=[];flashT=[];sparksL=[];flares=[];trail=[];rigNow=swT=null;clashes=[];impact=null;wrecks=[];kx=ky=zoom=slowT=0;inFocus=lag=foc=0;eyes=[];muffle(0);freeze=shakeN=hurtT=0;jg.clearRect(0,0,W*T,H*T);bitG.clearRect(0,0,W*T,H*T);allDirty();cam={x:S.p.x-VW/2,y:S.p.y-VH/2}}
// a pool keeps spreading for a couple of seconds, round the feet of walls
function stepPools(dt){pools=pools.filter(q=>{q.t+=dt/1.8;const n=ceil(dt*q.r*9);for(let k=0;k<n;k++){const a=random()*6.283,u=sqrt(min(1,q.t)),d=q.r*u*sqrt(random())*(.8+.25*sin(a*3+q.x)),X=round(q.x+cos(a)*d),Y=round(q.y+sin(a)*d*.6);if(at(floor(X/T),floor(Y/T))===0){jg.globalAlpha=.85;jg.fillStyle=random()<.08?BLOOD[0]:random()<.5?BLOOD[1]:BLOOD[3];const w=random()<.5?3:2;jg.fillRect(X,Y,w,w-1)}}jg.globalAlpha=1;return q.t<1})}
function stepGibs(dt){gibs=gibs.filter(q=>{q.vz-=420*dt;q.z+=q.vz*dt;const nx=q.x+q.vx*dt,ny=q.y+q.vy*dt;if(!solid(floor(nx/T),floor(ny/T))){q.x=nx;q.y=ny}else q.vx=q.vy=0;q.r+=q.vr*dt;if(!q.dry&&random()<dt*40)fx.blood(q.x,q.y,random()*6,1,max(1,q.z));
 if(q.z<=0){if(q.big&&!q.lay){q.lay=1;q.vr*=.3}if(q.vz<-70){q.z=0;q.vz*=-.35;q.vx*=.5;q.vy*=.5;q.vr*=.4;snd(q.bit?'chunk':'flesh');return true}layDown(q);scrub(q.x,q.y,20);if(!q.dry&&(!q.bit||q.big&&random()<.5))fx.pool(q.x,q.y+1,6);return false}return true})}
const spinPic=(im,x,y,r)=>{g.save();g.translate(round(x),round(y));g.rotate(r);g.drawImage(im,-round(im.width/2),-round(im.height/2));g.restore()};
const glow=(r=>{const c=sheet(128,128),x=c.getContext('2d');for(let k=8;k>0;k--){x.fillStyle=`rgba(0,0,0,${.2+(8-k)*.01})`;x.beginPath();x.arc(64,64,k*8,0,7);x.fill()}return c})();
const light=(x,y,r,a=1)=>{x-=cam.x;y-=cam.y;if(x<-r||y<-r||x>VW+r||y>VH+r)return;dg.globalAlpha=a;dg.drawImage(glow,x-r,y-r,r*2,r*2)};
// The rules tick 60 times a second and screens don't, so whatever moves is drawn part of the way between its last two ticks, on whole pixels.
const was=new WeakMap,movers=()=>[S.p,...S.E,...folk,...S.shots,...S.items,...(S.dev||[]),...(S.train?.on?[S.train]:[]),...(S.crane?[S.crane]:[])],eye={x:0,y:0};
const worldly=o=>!!(o.mx||o.folk||o.foe||o===S.train||o===S.crane||!o.own&&S.dev?.includes(o)); // machines and their rounds wait for the world, you and yours don't
function note(all=true){for(const o of movers()){if(!all&&worldly(o))continue;const w=was.get(o);if(w){w[0]=o.x;w[1]=o.y}else was.set(o,[o.x,o.y])}}
function draw(dt){const p=S.p,still_=freeze>0||cut,k0=still_?1:clamp(acc*60,0,1),k1=still_?1:clamp(since()*60,0,1),put=[];for(const o of movers()){const k=worldly(o)?k1:k0,w=was.get(o),dx=w?o.x-w[0]:0,dy=w?o.y-w[1]:0,far=dx*dx+dy*dy>500;put.push(o,o.x,o.y);if(!far){o.x-=dx*(1-k);o.y-=dy*(1-k)}if(o===p){eye.x=o.x;eye.y=o.y}if(o.k||o===p){o.x=round(o.x);o.y=round(o.y)}}
 try{drawAll(dt)}finally{for(let i=0;i<put.length;i+=3){put[i].x=put[i+1];put[i].y=put[i+2]}}}
// an arrow on the edge of the screen while the boss is past it
function pointAt(ox,oy){const e=S.E.find(q=>FOES[q.k].boss&&!q.dead);if(!e)return;const X=e.x,Y=e.y-14;if(X>ox-4&&X<ox+VW+4&&Y>oy-12&&Y<oy+VH+14)return;const x=clamp(X,ox+13,ox+VW-13),y=clamp(Y,oy+30,oy+VH-30),a=atan2(Y-y,X-x),c=cos(a),s=sin(a),b=still?0:sin(clock*7)*1.5;for(const[col,w]of[[INK,5],['#e8703a',3]])for(let k=0;k<8;k++)for(const q of[-1,1])box(col,x+c*(b-k)-s*k*q-w/2,y+s*(b-k)+c*k*q-w/2,w,w)}
// a round is seen from the muzzle on, and slides over to where it really flies
// A round starts at the middle of the machine, but it is seen from the muzzle on, and from there it flies straight to where the gun is pointed: far = how many pixels away that is
function fromTip(s,x,y,far=110){const v=hypot(s.vx,s.vy)||1;s.l0=s.life;s.hid=max(0,((x-s.x)*s.vx+(y+GUNZ-s.y)*s.vy)/v/v);const z=s.D?mix(GUNZ,s.z1,min(1,s.hid*v/s.D)):GUNZ;s.far=max(50,s.D?s.D-s.hid*v:far);s.mx=x-(s.x+s.vx*s.hid);s.my=y-(s.y+s.vy*s.hid-z)}
// where it is on the screen, and which way it points: [x, y, angle], or nothing while it is still in the barrel
function seenAt(s){const y=s.y-(s.z??GUNZ),up=s.vz||0;if(!s.l0)return[s.x,y,atan2(s.vy-up,s.vx)];const t=s.l0-s.life-s.hid;if(t<0)return null;const v=hypot(s.vx,s.vy)||1,k=1-t*v/s.far;if(k<=0)return[s.x,y,atan2(s.vy-up,s.vx)];const q=v/s.far;return[s.x+s.mx*k,y+s.my*k,atan2(s.vy-up-s.my*q,s.vx-s.mx*q)]}
// how long a streak each round leaves, and how thick it is
const STREAK={rifle:[22,3],chain:[8,2],scatter:[5,2],smg:[9,2],cannon:[10,4],needle:[7,1],rail:[34,3]};
let wakes=[]; // the air a railgun slug has torn open: it hangs there for a moment and comes apart
function cable(x,y,X,Y,sag){const n=max(2,ceil(hypot(X-x,Y-y)/2));for(let k=0;k<=n;k++){const u=k/n,a=x+(X-x)*u,b=y+(Y-y)*u+sin(u*PI)*sag;box(LINE,a-1,b-1,3,3)}for(let k=0;k<=n;k++){const u=k/n,a=x+(X-x)*u,b=y+(Y-y)*u+sin(u*PI)*sag;box(k%3?RAMP.steel[1]:RAMP.steel[0],a,b,1,1)}}
const gripAt=()=>{const o=muz.find((m,i)=>m&&i<2&&D.arms?.some(A=>A.i===i&&A.w.hook))||[0,-GUNZ,S.p.face,1];return[S.p.x+o[0]+cos(o[2])*13,S.p.y+o[1]+sin(o[2])*13]};
function drawWakes(rt){wakes=wakes.filter(q=>{const n=hypot(q.x1-q.x0,q.y1-q.y0),c=(q.x1-q.x0)/(n||1),s=(q.y1-q.y0)/(n||1),u=1-q.t/.5;for(let d=0;d<n;d+=2){const o=sin(d*.21+q.s)*u*5,z=1-u;if((d*7+q.s*50|0)%11<u*9)continue;g.globalAlpha=.55*z*z;box(d%4?'#9fa5a4':'#d5d9d6',q.x0+c*d-s*o-.5,q.y0+s*d+c*o-u*3-.5,u<.3?2:1,u<.3?2:1)}g.globalAlpha=1;return(q.t-=rt)>0});
 if(line){const[x,y]=gripAt(),e=line.e;if(e.dead||(line.t-=rt)<=0)line=null;else cable(x,y,e.x,e.y-GUNZ,1)}}
function drawShots(){for(const s0 of S.shots){const at_=seenAt(s0);if(!at_)continue;const[x_,y,a]=at_,s={...s0,x:x_},c=cos(a),n=sin(a);box(LINE,s.x-1,s0.y,3,1);
  if(s.he){for(let k=-3;k<4;k++)box(LINE,s.x-c*k-3,y-n*k-3,6,6);for(let k=-3;k<4;k++)box(k<-1?RAMP.haz[1]:RAMP.steel[1],s.x-c*k-2,y-n*k-2,4,4);if(!paused&&random()<.6)fx.smoke(s.x-c*5,y-n*5);continue}
  if(s.hook){const[x0,y0]=gripAt();cable(x0,y0,s.x-c*8,y-n*8,3);for(let k=-10;k<5;k++)box(LINE,s.x+c*k-2,y+n*k-2,k>0?5:4,k>0?5:4);for(let k=-10;k<5;k++)box(k>0?RAMP.pearl[0]:RAMP.steel[1],s.x+c*k-1,y+n*k-1,k>3?1:2,k>3?1:2);for(const f of[-1,1])for(let k=0;k<4;k++)box(RAMP.pearl[1],s.x+c*(1-k)-n*f*(1+k),y+n*(1-k)+c*f*(1+k),1,1);continue}
  if(s.ty==='rail'){let q=wakes.find(q=>q.id===s.id);if(!q)wakes.push(q={id:s.id,x0:s.x-c*18,y0:y-n*18,s:random()*9});q.x1=s.x;q.y1=y;q.t=.5}
  const[L0,w]=s.foe?[6,3]:STREAK[s.ty]||[8,3],L=s.hot?L0*1.5+3:L0;for(let k=0;k<L;k++){g.globalAlpha=1-k/L*.8;const v=k<(w>3?3:2)?w:max(1,w-1);box(k<2?s.foe?'#f0c9a0':'#fff6dc':s.foe?'#c2542a':s.hot?k<L*.4?'#ffd88a':'#ff8a3c':s.quiet?'#8f9691':s.ty==='rail'?'#c8cfd0':'#c9a45c',s.x-c*k-v/2,y-n*k-v/2,v,v)}g.globalAlpha=1}}
function paintAhead(ox,oy){let b=-1,m=1e9;const X=(ox+VW/2)/T/C-.5,Y=(oy+VH/2)/T/C-.5;for(let i=0;i<CW*CH;i++)if(dirty.has(i)||!chunks[i]){const d=hypot(i%CW-X,floor(i/CW)-Y);if(d<m){m=d;b=i}}if(b>=0){drawChunk(b);dirty.delete(b)}}
function drawAll(rt){const dt=rt*rateNow(); // rt = your seconds, dt = the world's
 {const v=giantNow()?.far||1;if(abs(v-farOut)>.004)stepBack(farOut+clamp(v-farOut,-.012,.02))}
 const p=S.p,cl=(v,view,world)=>clamp(v-view/2,-12,max(-12,world+12-view)),k=min(1,rt*8),lead=aim.on&&(!TOUCH||gpOn)?gpOn&&lockE?.2:.12:0;
 // in the introduction the camera may look past the edge of the map, so a head that stands above it is still framed
 const show=cut?null:unveil();bars=clamp(bars+rt*(show?3:-3),0,1);introZ+=((show?introZoom(show)*(show.met?1:.75):0)-introZ)*min(1,rt*(show?3.2:5));if(introZ<.002)introZ=0;if(cut){const q=min(1,cutDt*9),o=cut.o;cam.x+=((p.x*.25+cut.e.x*.75)-VW/2-cam.x)*q;cam.y+=(o.y+o.core[1]+2-VH/2-cam.y)*q}else if(chat){const q=k*.55;cam.x+=((p.x+chat.at[0])/2-VW/2-cam.x)*q;cam.y+=((p.y+chat.at[1])/2+VH*(VH>VW?.1:.17)-VH/2-cam.y)*q}else if(show){const q=min(1,rt*(S.trg?7:4.5)),[x,y]=introAt(show),far=(v,view,world)=>clamp(v-view/2,-240,max(-12,world+240-view));cam.x+=(far(x,VW,W*T)-cam.x)*q;cam.y+=(far(y,VH,H*T)-cam.y)*q}else{const G=giantNow()||seated()||(typeof cineDying!=='undefined'&&cineBar>.05?cineDying:null),[lx0,ly0]=!G?[0,0]:FLESH[G.k]?sitIn(G):GIANTS[G.k].frame(G),gf=G?clamp(1.7-hypot(G.x-p.x,G.y-p.y)/280,0,1):0,cb=G&&!FLESH[G.k]&&typeof cineBar!=='undefined'?cineBar:0,cl0_=G&&cb?GIANTS[G.k].lamp(G):null,cl_=cl0_&&isFinite(cl0_[0])&&isFinite(cl0_[1])?cl0_:G&&cb?[G.x,G.y-60]:null,lx=cb?mix(clamp(lx0*gf,-VW*.26,VW*.26),cl_[0]-eye.x,cb):clamp(lx0*gf,-VW*.26,VW*.26),ly=cb?mix(clamp(ly0*gf,-VH*.25,VH*.25),cl_[1]*.6+(G.y-20)*.4-eye.y,cb):clamp(ly0*gf,-VH*.25,VH*.25),q=G?lead*.5*(1-cb):lead;cam.x+=(cl(eye.x+lx+(aim.x-VW/2)*q,VW,W*T)-cam.x)*k*(G?.7:1);cam.y+=(cl(eye.y+ly+(aim.y-VH/2)*q,VH,H*T)-cam.y)*k*(G?.7:1)}
 const f60=dt*60,r60=rt*60,ox=p.x-round(eye.x-cam.x-(random()-.5)*shakeN-kx),oy=p.y-round(eye.y-cam.y-(random()-.5)*shakeN-ky);if(dt){const k=.78**r60;kx*=k;ky*=k;zoom*=.8**r60;if(zoom<.002)zoom=0;stepWrecks(dt);trail=trail.filter(q=>(q.t-=rt)>0);stepPools(dt);stepGibs(dt);stepCrumbs(dt)}if(dt)shakeN*=.86**r60;if(shakeN<.4)shakeN=0;p.hf=(p.hf||0)-rt;surge=max(0,surge-rt);
 if(show){const[fx,fy]=introAt(show),bb=typeof cineBar!=='undefined'?CINE.bar*cineBar:0;introA=[clamp((fx-ox)/VW,.15,.85),clamp((fy-oy)/VH,.15+bb*1.3,.85-bb*1.3)]} // the film bars cover the top and bottom: the face stays between them
 const vis=(x,y,m=40)=>x>ox-m&&y>oy-m&&x<ox+VW+m&&y<oy+VH+m;
 g.setTransform(1,0,0,1,0,0);g.fillStyle=INK;g.fillRect(0,0,VW,VH);g.translate(-ox,-oy);
 patchTiles();for(let j=max(0,floor(oy/T/C));j<=min(CH-1,floor((oy+VH)/T/C));j++)for(let i=max(0,floor(ox/T/C));i<=min(CW-1,floor((ox+VW)/T/C));i++){const n=j*CW+i;if(dirty.has(n)||!chunks[n]){drawChunk(n);dirty.delete(n)}g.drawImage(chunks[n],i*C*T,j*C*T)}paintAhead(ox,oy);
 jg.show(g,ox,oy,VW,VH);bitG.show(g,ox,oy,VW,VH);
 flashT=flashT.filter(f=>{if(solid(f.x,f.y)){g.globalAlpha=.6;box('#fff',f.x*T,f.y*T,16,16);g.globalAlpha=1}return(f.t-=dt)>0});drawGround(ox,oy);drawTrain(g,0);drawDoor(g,0);if(!cut)relief(ox,oy);const big=cut?null:giantNow();if(S.pit&&!cut)choirPit();if(big){GIANTS[big.k].floor(big);drawQuakes()}drawDevFloor();
 for(const m of S.marks){if(m.toss)continue;const u=1-m.t/m.t0;g.globalAlpha=.28;disk(m.x,m.y,m.r*u,m.p?'#a08a55':'#a83c25');g.globalAlpha=1;circ(m.x,m.y,m.r,m.p?'#e6cf95':'#e0602f',1);if(m.zap&&!still)for(let k=0;k<2+u*7;k++){const a=random()*6.3,r=m.r*(random()<.6?1:random());box(k&1?'#fff1df':'#ffb27a',m.x+cos(a)*r,m.y+sin(a)*r*.96,random()<.3?2:1,1)}if(m.arc){const x=m.sx+(m.x-m.sx)*u,y=m.sy+(m.y-m.sy)*u-sin(u*PI)*60;if(m.meat)lumpPut(x,y,m.t*7);else if(m.car)carPut(m,x,y,u);else{box(INK,x-5,y-5,10,10);box('#8b897b',x-4,y-4,8,8);box('#b8662f',x-4,y-1,8,2)}}}
 for(const r of S.rooms)if(r.k!=='depot'&&r.k!=='vault'&&S.zone!==TOWN)for(let n=0;n<2;n++){const a=rnd(r.x,r.y,n),x=(r.x+2+floor(a*(r.w-4)))*T+8,y=(r.y+2+floor(rnd(r.y,r.x,n+4)*(r.h-4)))*T+8;if(vis(x,y,50)&&!solid(floor(x/T),floor(y/T)))husk(['welder','riveter','bulwark'][floor(a*97)%3],x,y,a)}
 for(const l of lamps)if(vis(l.x,l.y))drawLamp(l);
 for(const o of S.props)if(vis(o.x,o.y))drawProp(o);
 for(const i of S.items){if(!vis(i.x,i.y))continue;const b=abs(sin(clock*4+i.x))*2;
  if(lvItem(i,b)){}
  else{const c=RAR[i.it.rar].g;g.globalAlpha=.35;box(c,i.x-1,i.y-34,3,34);g.globalAlpha=.18;box(c,i.x-3,i.y-26,7,26);g.globalAlpha=1;if(i.it.from){const u=max(0,i.t||0)/.55;shadow(i.x,i.y+3,10);spinPic(partPic(i.it.slot,i.it.from),i.x,i.y-4-b-sin(u*PI)*26,1.2+u*9);continue}lvCase(i.x,i.y-b,c)}}
 ghosts=ghosts.filter(q=>{g.globalAlpha=max(0,q.t*1.6);{const m=mech('hero',q.d,'r'+q.n,1);blit(m,q.x-m.width/2,q.y+6-base(m),q.f&&q.d===2)};g.globalAlpha=1;return(q.t-=rt)>0});
 const haze=low=>q=>{if(!!q.lo!==low)return true;q.t+=dt/q.l;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.96**f60;q.vy*=.97**f60;if(q.t>0&&vis(q.x,q.y)){g.globalAlpha=max(0,.5*(1-q.t));disk(q.x,q.y,q.r*(1+q.t*1.4),q.c);g.globalAlpha=1}return q.t<1};
 puffs=puffs.filter(haze(true)); // dust lies on the ground, behind everybody's legs
 const L=S.E.filter(e=>!e.dead&&!FOES[e.k].giant&&!FOES[e.k].piece&&vis(e.x,e.y,FOES[e.k].boss?90:40)&&shown(e)&&!(cut&&cut.e===e)).map(e=>[e.y+(FOES[e.k].fly?30:0),()=>drawFoe(e)]);towerNew(big||S.hulk&&!cut);standNew();hazeBehind();if(big)L.push(...asOne(GIANTS[big.k].layers(big)));if(!cut){hulkLayer(L);bodyLayer(L)}if(!cut)L.push([p.y,drawHero]);for(const w of wrecks)if(inView(w.x,w.y))L.push([w.y-1,()=>drawWreck(w)]);for(const s of S.st||[])if(TALL[s.k]&&vis((s.x+1)*T,(s.y+1)*T,120)&&standing(s)&&S.seen[s.y*W+s.x])L.push([(s.y+BUILT[s.k].h)*T-5,()=>drawTall(s)]);for(const f of S.falls||[])L.push([f.y+1,()=>drawFall(f)]);if(!cut)devLayer(L,vis);pressLayer(L);craneLayer(L);townLayer(L,vis);for(const q of L.sort((a,b)=>a[0]-b[0]))try{q[1]()}catch(e){g=scene.getContext('2d');g.setTransform(1,0,0,1,-ox,-oy);g.globalAlpha=1;later(e)}drawWires(vis);townSky(vis);
 if(cut){g.globalAlpha=min(.8,(cut.T-cut.t)*5);g.fillStyle='#0c1419';g.fillRect(ox,oy,VW,VH);g.globalAlpha=1;shadow(cut.e.x,cut.e.y+4,20);(p.y>cut.e.y?[drawCut,drawHero]:[drawHero,drawCut]).forEach(q=>q())}
 for(const b of S.booms)if(b.sx!==undefined){const u=1-b.t/b.t0,x=b.sx+(b.x-b.sx)*u,y=b.sy+(b.y-b.sy)*u-sin(u*PI)*40-(b.z||0)*u;if(!b.z)circ(b.x,b.y,b.r,'#fff');box(INK,x-4,y-4,8,9);box('#83a3a6',x-3,y-3,6,7);box('#fff',x-2,y-3,2,6)}else if(b.t>0)disk(b.x,b.y,7,'#e8dcc0');
 if(!foc)drawShots();
 for(const q of gibs)spinPic(q.im,q.x,q.y-q.z,q.r);drawCrumbs();
 parts=parts.filter(q=>{q.vz-=420*dt;q.z+=q.vz*dt;const nx=q.x+q.vx*dt,ny=q.y+q.vy*dt;if(solid(floor(nx/T),floor(ny/T))){q.vx*=-.4;q.vy*=-.4}else{q.x=nx;q.y=ny}
  if(q.z<0){q.z=0;if(q.wet){q.lx=clamp(q.vx*.05,-4,4);q.ly=clamp(q.vy*.05,-3,3);q.vz=0}q.vz*=-.4;q.vx*=.5;q.vy*=.5;if(abs(q.vz)<18){const X=round(q.x),Y=round(q.y);if(at(floor(X/T),floor(Y/T))===0){if(q.wet){jg.globalAlpha=.8;jg.fillStyle=q.c;jg.fillRect(X,Y,q.s+1,q.s>1?2:1);if(q.s>1)jg.fillRect(X+round(q.lx||0),Y+round(q.ly||0),2,1);jg.globalAlpha=1}else{jg.fillStyle=INK;jg.fillRect(X,Y+1,q.s,q.s);jg.fillStyle=q.c;jg.fillRect(X,Y,q.s,q.s)}}return false}}box(q.c,q.x,q.y-q.z,q.s,q.s);return true});
 sparksL=sparksL.filter(q=>{const x=q.x+q.vx*dt,y=q.y+q.vy*dt;g.fillStyle=q.t>.12?'#fff3d0':'#c98f45';const n=ceil(hypot(q.vx,q.vy)*.02);for(let k=0;k<n;k++)g.fillRect(round(x-q.vx*.004*k),round(y-q.vy*.004*k),1,1);q.x=x;q.y=y;const k=.9**f60;q.vx*=k;q.vy=q.vy*k+6*f60;return(q.t-=dt)>0});
 flares=flares.filter(q=>{const s=q.s*(q.t/.08);for(let k=0;k<(q.a===undefined?4:3);k++){const a=q.a===undefined?k*PI/2+.6:q.a+(k-1)*.7,L=s*(k===1&&q.a!==undefined?1.6:1);for(let d=0;d<L;d++)box(d<L*.6?'#fffbe8':'#d9a24a',q.x+cos(a)*d-1,q.y+sin(a)*d-1,d<L*.4?3:2,d<L*.4?3:2)}return(q.t-=rt)>0});
 beams=beams.filter(b=>{const u=1-b.t/.3,y0=b.y-GUNZ,h=min(b.L,b.L*u*4),c=cos(b.a),n=sin(b.a);g.globalAlpha=.5*(1-u);for(let d=12;d<h;d+=2)box('#cfcab8',b.x+c*d-1+sin(d*.4)*u*3,y0+n*d-1+cos(d*.4)*u*3,2,2);g.globalAlpha=1;
  if(u<.5){for(let d=0;d<26;d++)box(LINE,b.x+c*(h-d)-2,y0+n*(h-d)-2,5,5);for(let d=0;d<26;d++){const w=d<6?1+d/3:3;box(d<6?RAMP.bone[0]:RAMP.steel[d%5===0?2:0],b.x+c*(h-d)-w/2,y0+n*(h-d)-w/2,w,w)}}return(b.t-=rt)>0});
 rings=rings.filter(r=>{r.t+=dt*3.6;circ(r.x,r.y,r.r*(1-(1-min(1,r.t))**3),r.c||'#fff',2);return r.t<1});
 blasts=blasts.filter(r=>{r.t+=dt*4;const u=min(1,r.t);g.globalAlpha=1-u;disk(r.x,r.y,r.r*(1-(1-u)**3),u<.3?'#fff':u<.6?'#e3bb78':'#c9632f');g.globalAlpha=1;return r.t<1});
 if(!cut&&!dbg.see){drawLight(ox,oy)}if(!cut)gemHalo(ox,oy);if(foc||inFocus){drawFocus(rt,ox,oy);if(foc)drawShots()}if(!cut){drawFoil(vis);drawTies();drawBolts(rt)}drawWakes(rt);drawGlints();if(!cut&&!chat&&!paused){if(big)pieceMark();drawMark()}doorLights();pressLamps();craneLamps();townTop(vis);if(!cut)drawClashes(cutDt);if(!cut&&!S.p.over)drawGuard(p,p.y-GUNZ+3);flashL=flashL.filter(q=>(q.t-=dt)>0);
 puffs=puffs.filter(haze(false));
 arcs=arcs.filter(q=>{const P=q.P;for(const[w,col,al]of q.own?[[3,volt().edge,.5],[1,volt().core,1]]:[[3,'#5f97c4',.45],[1,'#e4f3ff',1]]){g.globalAlpha=al;for(let k=2;k<P.length;k+=2){const dx=P[k]-P[k-2],dy=P[k+1]-P[k-1],n=max(1,ceil(max(abs(dx),abs(dy))));for(let u=0;u<n;u++)box(col,P[k-2]+dx*u/n-(w-1)/2,P[k-1]+dy*u/n-(w-1)/2,w,w)}}g.globalAlpha=1;return(q.t-=dt)>0});
 if(!cut&&!dbg.see&&S.zone!==TOWN)drawFog(ox,oy);if(S.boss===1&&!cut&&!paused&&!show)pointAt(ox,oy);if(!cut)heartSign();if(!cut&&!chat&&!paused&&!show&&!p.over)offerSign(rt,ox,oy);
 if(!still){for(let i=0;i<46;i++){const x=((i*97.3+clock*(9+i%7*3)-ox*(.6+i%3*.2))%(VW+20)+VW+20)%(VW+20)-10,y=((i*53.9+clock*(6+i%5*4)-oy*(.6+i%3*.2))%(VH+20)+VH+20)%(VH+20)-10;g.setTransform(1,0,0,1,0,0);g.globalAlpha=.2+i%4*.09;box(i%3?'#b5b09c':'#6f6a5a',x+sin(clock+i)*3,y,1+(i%5===0),1);g.globalAlpha=1}}
 g.setTransform(1,0,0,1,0,0);
 if(bars>0){const h=round(VH*.085*outQ(bars));box('#060705',0,0,VW,h);box('#060705',0,VH-h,VW,h)}
 if(hurtT>0){hurtT-=rt;g.globalAlpha=max(0,hurtT*2);g.fillStyle='#ff3a2a';g.fillRect(0,0,VW,4);g.fillRect(0,VH-4,VW,4);g.fillRect(0,0,4,VH);g.fillRect(VW-4,0,4,VH);g.globalAlpha=1}
 out.imageSmoothingEnabled=false;const flat=impact&&!cut?impPic(ox,oy,cutDt):null,zz=flat?0:zoom+introZ+(cut?cut.z:0);{const u=zz?introZ/zz:0,ax=.5+(introA[0]-.5)*u,ay=.5+(introA[1]-.5)*u,q=zz*VW*K,r=zz*VH*K;out.drawImage(flat||scene,-q*ax,-r*ay,VW*K+q,VH*K+r)}
 out.textAlign='center';out.lineJoin='round';if(!flat)drawNums(rt,ox,oy,zz);drawDebug(ox,oy,zz);
}
// something very big is in the room: the camera takes a few steps back
let farOut=1,bars=0; // bars = how far the black ones above and below are in
function stepBack(v){const w=VW,h=VH,x=cam.x+w/2,y=cam.y+h/2;farOut=v;size();cam={x:x-VW/2,y:y-VH/2};aim.x*=VW/w;aim.y*=VH/h}
// the letters are cut from squares: a size where every square covers whole pixels of the screen looks sharp. If one is near, take it
function typeSize(d=devicePixelRatio||1){for(const[k,z,q,lo,hi]of[['--t',15,10,14,17],['--T',20,10,18.5,22],['--P',21,21,19,25]]){const v=max(1,round(z/q*d))*q/d;document.documentElement.style.setProperty(k,(v>=lo&&v<=hi?v:z)+'px')}}
// phones see about a fifth more than they did: 250 across held upright, 250 tall held sideways (it was 205)
function size(){const w=innerWidth,h=innerHeight;if(!w||!h)return;typeSize();const ph=w<560,lt=!ph&&h<560&&typeof TOUCH!=='undefined'&&TOUCH,s=max(1,min(w/(ph?250:340),h/(ph?366:lt?250:205))/farOut),d=devicePixelRatio||1;VW=ceil(w/s);VH=ceil(h/s);K=max(1,ceil(d<1.5?s*d:s));{const v=d<1.5?'':'pixelated';if(cv.style.imageRendering!==v)cv.style.imageRendering=v} // a sharp screen blows the last step up by itself, with hard edges: a quarter of the dots and less to push
 for(const c of[scene,dk,fogc]){c.width=VW;c.height=VH}out.canvas.width=VW*K;out.canvas.height=VH*K;if(S)cam={x:S.p.x-VW/2,y:S.p.y-VH/2}}
// ---- map ----
// the page: only the part you know, as large as it fits, with the names of the places you have been in
function bigMap(cv){let x0=W,x1=0,y0=H,y1=0;for(let i=0;i<W*H;i++)if(S.seen[i]){const x=i%W,y=floor(i/W);x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y)}
 for(const o of S.props)if(o.vault&&!o.done&&o.x/T<x1+14&&o.x/T>x0-14){y0=min(y0,floor(o.y/T)-9);y1=max(y1,floor(o.y/T)+9);x1=max(x1,min(W-1,floor(o.x/T)+9))}
 const small=innerWidth<560,tall=small?1:.5;x0-=2;x1+=3;y0-=2;y1+=3;let w=max(small?44:70,x1-x0),h=max(w*(small?.6:.34),y1-y0);w=max(w,h/tall);x0-=(w-(x1-x0))/2;y0-=(h-(y1-y0))/2;const few=min(innerWidth,innerHeight)<560,dpr=min(4,devicePixelRatio||1),k=few?min(($('pb').clientWidth-28)/w,(innerHeight-(small?215:165))/h):0,s=few?k*dpr:min(26,1960/w);cv.width=round(w*s);cv.height=round(h*s);if(few){cv.style.width=round(w*k)+'px';cv.style.maxHeight='none'} // on a phone: one dot of the picture is one dot of the screen
 const c=cv.getContext('2d');drawMap(c,s,-x0,-y0,1);
 // names never lie on each other: above the place, else under it, else in the middle of it
 const Z=few?max(1,round(1.15*dpr)):3,laid=[];for(const q of S.beats||[])if(q.met){const p=glyphPic(q.n,'#e6e0cc'),X=clamp(round((q.x+q.w/2-x0)*s-p.width*Z/2),4,max(4,cv.width-p.width*Z-4)),hi=p.height*Z,Y=[(q.y-y0)*s-hi-6,(q.y+q.h-y0)*s+6,(q.y+q.h/2-y0)*s-hi/2].map(y=>clamp(round(y),4,cv.height-hi-4)).find(y=>!laid.some(r=>X-8<r[2]&&X+p.width*Z+8>r[0]&&y-6<r[3]&&y+hi+6>r[1]));if(Y===undefined)continue;laid.push([X,Y,X+p.width*Z,Y+hi]);c.fillStyle='rgba(11,12,8,.72)';c.fillRect(X-6,Y-4,p.width*Z+12,p.height*Z+8);c.drawImage(p,X,Y,p.width*Z,p.height*Z)}}
let mapOld=true;
const mapBase=mk(W,H);
function drawMap(c,s,x0,y0,full){const Z=ZONES[S.zone],F=full?max(5,round(s*.42)):3,b=mapBase.getContext('2d');
 if(mapOld){mapOld=false;b.clearRect(0,0,W,H);for(let i=0;i<W*H;i++)if(S.seen[i]){const m=S.t[i];b.fillStyle=!m?({[FL.WATER]:'#6f8d8c',[FL.LAVA]:'#d9742f',[FL.RAIL+1]:S.train&&floor(i/W)===S.train.r?'#8a4a38':'#8f8c7a'})[S.fl[i]]||'#a8a591':m===HULL?'#22241d':m===GATE?'#b8662f':m===ROCK||m===VEIN?'#3f4038':m===PIPE||m===COIL?'#8fb4cc':m===FUEL||m===TANK?'#a9563c':m===GLASS||m===FENCE?'#8b8d84':m===MEAT?'#8c3f38':'#6b6b5f';b.fillRect(i%W,floor(i/W),1,1)}}
 c.imageSmoothingEnabled=false;c.fillStyle='#1a1b15';c.fillRect(0,0,c.canvas.width,c.canvas.height);c.drawImage(mapBase,x0*s,y0*s,W*s,H*s);
 const dot=(x,y,col,r)=>{c.fillStyle=INK;c.fillRect((x/T+x0)*s-r-1,(y/T+y0)*s-r-1,r*2+2,r*2+2);c.fillStyle=col;c.fillRect((x/T+x0)*s-r,(y/T+y0)*s-r,r*2,r*2)};
 const known=o=>S.seen[floor(o.y/T)*W+floor(o.x/T)],guess=(o,col)=>{const x=(o.x/T+rnd(o.x,o.y,1)*8-4+x0)*s,y=(o.y/T+rnd(o.x,o.y,2)*8-4+y0)*s,n=26;c.fillStyle=col;for(let k=0;k<n;k+=2)for(let u=0;u<1;u+=.25){const a=(k+u)/n*6.283;c.fillRect(x+cos(a)*8*s-1,y+sin(a)*8*s-1,full?3:2,full?3:2)}}; // not found yet: only a rough area
 for(const o of S.props)if(!o.done&&!known(o)&&(o.vault||o.k==='find'))guess(o,o.vault?'#ffcf33':o.k==='find'?'#7fc9c6':'#e0654e');
 for(const o of S.props)if(!o.done&&known(o))dot(o.x,o.y,o.k==='chest'||o.k==='cache'?'#ffcf33':o.k==='keep'||o.k==='plate'?'#f1ead0':o.k==='find'?'#7fc9c6':o.k==='depot'?'#5d8a55':'#5d8a55',F);
 if(S.zone===TOWN)for(const[x,y]of folkAt())dot(x,y,'#e8b45a',full?F:2);
 const a=mid(AR);if(S.zone!==TOWN&&(S.gate||known(a)||S.seen[floor(a.y/T)*W+AR.x]))dot(a.x,a.y,S.cleared?'#6b6b5f':'#b8662f',full?F+2:4);const few=S.zone!==TOWN&&arenaNow(),last=few?stillUp(few):[];for(const e of S.E)if((e.st!=='idle'||last.length<7&&last.includes(e))&&!FOES[e.k].piece&&(shown(e)||last.length<7&&last.includes(e)))dot(e.x,e.y,'#ff8a7a',FOES[e.k].giant?F:full?max(2,F-3):1);dot(S.p.x,S.p.y,'#fff',F)}
