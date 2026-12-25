// ===== MECHS: a living body (muscle, bone, blood) strapped into weathered armour plates. Change a spec to change the machine =====
// ramp = [edge light, plate, shade, deep]
const RAMP={steel:['#a3a59b','#7b7e75','#565950','#383b34'],olive:['#8b8c71','#686a52','#484a39','#2f3126'],tan:['#a69a80','#80755e','#5a5140','#3b352a'],dark:['#62655f','#474a46','#313431','#212321'],rust:['#94614a','#714735','#4d3026','#331f19'],slate:['#83898b','#5f6567','#43484b','#2d3133'],bone:['#bab6a4','#969281','#6b685b','#45433a'],flask:['#b3b9b4','#878f8c','#5c6462','#3b4140'],haz:['#b8924a','#8f6d33','#614a24','#3f3018'],pearl:['#cfcdc4','#a9a79f','#777670','#4a4a46'],matte:['#6e716e','#474a48','#2f3231','#1d1f1e'],joint:['#5a5b57','#33342f','#232420','#171815'],pale:['#c4c1b4','#98958a','#6a685f','#434139'],plum:['#8a6c92','#664b70','#48344f','#2d2033'],orange:['#c07f49','#98572c','#6a3a1e','#412312'],red:['#a34a3c','#75302a','#4e201d','#301313'],bBlue:['#7f9de0','#3f5fb8','#2b4286','#1b2a57'],bTeal:['#7fc9c6','#349a99','#24706f','#164746'],bRed:['#e88a72','#c23a2a','#86251c','#521511'],bGreen:['#86c691','#3f8f51','#2b663a','#1a4024'],flesh:['#94513f','#6a332b','#481f1c','#2b1110']};
const BLOOD=['#8f1d1a','#6d1213','#a92a22','#4c0c0e'];
const LINE='#151610',RUST=['#7b452c','#5e3422','#93583a'];
const deep=r=>[r[1],r[2],r[3],r[3]];
const midHex=(a,b)=>'#'+[1,3,5].map(i=>round((parseInt(a.slice(i,i+2),16)+parseInt(b.slice(i,i+2),16))/2).toString(16).padStart(2,'0')).join(''),half=r=>[midHex(r[0],r[1]),midHex(r[1],r[2]),midHex(r[2],r[3]),r[3]],mix_=(a,b,u)=>a+(b-a)*u;
// W shoulder half-width, tw/th torso, ll/lw leg length and width, sh shoulder size, al/aw arm, hw/hh head
// Tall, slim, jointed: a faceted head with one lit slit, wedge shoulders, a cropped chest over a bare waist, long gauntlets, three-toed feet.
// main = plate, jt = joints and hands. fw = gauntlet width, slit = how many slits the face has
const MECH={
 hero:{w:46,h:44,tw:9,th:7,ll:17,lw:3,W:6,sw:5,sh:3,al:13,aw:3,fw:4,hw:5,hh:7,main:'pearl',jt:'joint',eye:'#e04a2c',pack:'plug'},
 welder:{w:42,h:42,tw:8,th:6,ll:16,lw:3,W:5,sw:4,sh:3,al:14,aw:2,fw:3,hw:5,hh:6,main:'matte',jt:'red',eye:'#4fbf6a',lens:'tall',bl:'bGreen',pack:'plug',arm:'blade'},
 riveter:{w:42,h:44,tw:8,th:7,ll:17,lw:2,W:5,sw:5,sh:3,al:12,aw:2,fw:3,hw:4,hh:7,main:'olive',jt:'pale',eye:'#e08a34',pack:'box'},
 breacher:{w:62,h:46,tw:16,th:11,ll:15,lw:5,W:11,sw:9,sh:5,al:16,aw:4,fw:7,hw:6,hh:6,main:'matte',jt:'pale',eye:'#d9502e',low:1,pack:'box',arm:'ram'},
 kettle:{w:38,h:38,tw:7,th:5,ll:15,lw:2,W:4,sw:3,sh:2,al:11,aw:2,fw:2,hw:4,hh:5,main:'matte',jt:'pale',eye:'#f0a24a',pack:'sac',arm:'claw'},
 bulwark:{w:50,h:46,tw:12,th:9,ll:16,lw:4,W:8,sw:7,sh:4,al:13,aw:3,fw:5,hw:5,hh:7,main:'slate',jt:'pale',eye:'#d9502e',pack:'box',arm:'fist'},
 longblade:{w:50,h:46,tw:8,th:7,ll:18,lw:3,W:6,sw:5,sh:4,al:14,aw:3,fw:5,hw:6,hh:7,main:'bone',jt:'joint',eye:'#4a78e0',lens:'round',bl:'bBlue',wp:'blade',pack:'plug'},
 twinblade:{w:46,h:48,tw:8,th:7,ll:19,lw:3,W:5,sw:4,sh:4,al:13,aw:2,fw:3,hw:5,hh:8,main:'plum',jt:'joint',eye:'#3fb5b5',lens:'dot',bl:'bTeal',wp:'blade',wp2:'blade',pack:'plug'},
 hare:{w:48,h:52,tw:8,th:7,ll:18,lw:3,W:6,sw:5,sh:4,al:13,aw:3,fw:6,hw:5,hh:6,main:'matte',jt:'pale',eye:'#e8452e',lens:'hex',ears:1,bl:'bRed',wp:'blade',pack:'plug'},
 whitehare:{w:48,h:52,tw:8,th:7,ll:18,lw:3,W:6,sw:5,sh:4,al:13,aw:3,fw:4,hw:5,hh:6,main:'pearl',jt:'joint',eye:'#e8452e',lens:'hex',ears:1,bl:'bRed',wp:'pistol',pack:'plug'},
 foreman:{w:96,h:78,tw:26,th:17,ll:26,lw:8,W:17,sw:16,sh:8,al:29,aw:6,fw:11,hw:11,hh:12,main:'matte',jt:'haz',eye:'#e0532e',low:1,pack:'box',arm:'ram',slit:1,big:1},
 governor:{w:92,h:84,tw:18,th:15,ll:24,lw:0,W:13,sw:12,sh:6,al:30,aw:4,fw:7,hw:10,hh:15,main:'pearl',jt:'joint',eye:'#e04a2c',pack:'plug',arm:'gun',slit:3,big:1},
 deepwell:{w:106,h:80,tw:30,th:19,ll:24,lw:9,W:20,sw:18,sh:9,al:29,aw:7,fw:11,hw:13,hh:13,main:'rust',jt:'pale',eye:'#e8862e',low:1,pack:'plug',arm:'drill',slit:2,big:1}};
// marked machines wear their own colours, so you can pick them out of a crowd
for(const k of Object.keys(MECH))if(k!=='hero'&&!MECH[k].big){MECH[k+'+fast']={...MECH[k],main:'orange',jt:'joint',eye:'#4fbf6a',bl:'bGreen'};MECH[k+'+volatile']={...MECH[k],main:'plum',jt:'joint',eye:'#3fb5b5',bl:'bTeal'};MECH[k+'+plated']={...MECH[k],main:'pearl',jt:'joint',eye:'#4a78e0',bl:'bBlue'}}
const STAND='s',WALK=12,mechCache={};
// A frame is a short code: w0-11 walk, r0-11 charge, i0-3 idle, a0-3 wind-up, h0-2 strike, p0-2 / q0-1 one-arm wind-up / punch, g0-2 parry, k0-1 parried, x flinch, s stand.
// b = numbers instead of a name (crouch, lean, shoulders, then both feet), for the poses in pose.js.
// "w3/h0" keeps the legs of one and takes the body of the other.
function pose(f){const P={ph:-1,ln:0,cr:0,b:0,L:0,R:0,amp:1};for(const q of f.split('/')){const n=+q.slice(1),c=q[0],t=(n+1)/4;
  if(c==='b'){const v=q.slice(1).split('.').map(Number);P.cr=v[0]/2;P.ln=v[1]/2;P.tw=v[2]/6;if(v.length>3&&P.ph<0)P.ft=v.slice(3);continue}
  if(c==='w'){P.ph=n/WALK;P.b=1-abs(cos(P.ph*PI*2));P.ln=1}
  else if(c==='r'){P.ph=n/WALK;P.b=1.6*(1-abs(cos(P.ph*PI*2)));P.ln=4;P.cr=1;P.amp=1.5;P.L=P.R=.5}
  else if(c==='i')P.b=n>1?.6:0;
  else if(c==='a'){P.cr=2.4*t;P.ln=-2.6*t;P.L=P.R=t}
  else if(c==='h'){P.cr=[3,2.4,1][n];P.ln=[4.5,3.4,1.4][n];P.L=P.R=n<2?-1:0}
  else if(c==='p'){P.cr=1+n*.5;P.ln=-1-n;P.L=(n+1)/3;P.R=.4}
  else if(c==='q'){P.cr=2;P.ln=4-n;P.L=.5;P.R=0;P.reach=1}
  else if(c==='g'){P.cr=[4,3.4,.4][n];P.ln=[-1.6,1.8,-1.8][n]}
  else if(c==='k'){P.cr=[0,1.8][n];P.ln=[-6,-4.4][n];P.L=P.R=[1,.8][n]}
  else if(c==='x'){P.ln=-3.4;P.cr=1.4;P.L=P.R=.4}}return P}
// joint positions shared by the drawn body and by anything the machine holds
function skel(k,dir,f){const o=MECH[k],z=o.big?2:1,P=pose(f),h=o.h+6,by=h-2,cr=round(P.cr*z),ln=P.ln*z*.85,U=dir===2?ln:P.ph>=0?round(-sin(P.ph*PI*2-.25)*1.3*z):0,V=dir===0?max(0,ln)*.8:dir===1?max(0,-ln)*.4-max(0,ln)*.3:abs(ln)*.12,wk=P.ph>=0,hip=by-o.ll+cr-(wk?round(step12(STEP[P.amp>1?'r':'w'].bob,P.ph*WALK)*z):0),top=round(hip-2*z-o.th-(o.big?6:3)-(wk?0:P.b*z)+V);
 return{o,z,P,w:o.w+14,h,by,cr,U,hip,top,cx:o.w/2+7,tx:o.w/2+7+U,dip:dir!==2&&wk?[0,1,1,1,0,0,0,-1,-1,-1,0,0][floor(P.ph*WALK)%WALK]:0}}
// One leg of a real person, heel strike to heel strike in 12 steps. th = thigh from the vertical, kn = knee bend, ft = foot from the floor (toes up is +), h = how high the ankle rides, in leg lengths.
// w = a brisk walk, r = a run. bob = how high the body rides. Every view reads the same table, so they can't drift apart.
const STEP={w:{th:[32,28,17,4,-9,-20,-29,-23,2,21,33,36],kn:[4,14,18,13,7,5,10,33,56,61,43,15],ft:[20,3,0,0,0,-6,-24,-56,-62,-44,-14,12],h:[.02,0,0,0,0,.02,.08,.17,.21,.2,.13,.05],bob:[0,-1,0,1,1,0]},
 r:{th:[34,30,18,4,-12,-26,-24,-6,18,38,48,44],kn:[18,36,42,34,22,20,50,84,100,90,60,30],ft:[8,0,0,0,-14,-50,-78,-84,-70,-46,-18,2],h:[.02,0,0,0,.05,.2,.34,.46,.5,.42,.28,.12],bob:[0,-1,-1,0,2,2]}};
const step12=(L,x)=>{const n=L.length,i=floor(x),u=x-i;return L[i%n]+(L[(i+1)%n]-L[i%n])*u}; // between two steps of the table
const armSwing=(ph,dir,h)=>ph<0?0:cos(ph*PI*2-.3)*(h?1:-1)*(dir===1?-1:1); // +1 = that arm is all the way forward. h: 1 = left hand, 0 = right
const swingY=(k,dir,a=1)=>a*((dir===1?-3.1:3.1)*k-(k>0?2.1:.9)*k*k); // how that looks from the front (0) or behind (1)
const RAD=PI/180,stepOf=(P,q)=>(P.ph*WALK+(q>0?WALK/2:0))%WALK;
const TILT=.55; // the floor is seen from above and the machines from the front: one step towards you is this far down the screen
function gaitOf(o,z,P,dir,q){
 if(P.ft){const i=(dir===1?q>0:q<0)?0:1,f=P.ft[i],h=P.ft[i+2];return{f,h,ft:h>0?f<3?-30:12:0,pit:h>.5?f<3?-1:1:0,out:P.cr*.35}} // weapon side first
 if(P.ph<0){const lead=dir===2?q:(q>0)===(dir===1)?-1:1;return{f:lead*(dir===2?1.5+P.cr*1.25:P.cr*.9)*(P.cr?1:z),h:0,ft:0,pit:0,out:P.cr*.55}}
 const T=STEP[P.amp>1?'r':'w'],i=stepOf(P,q),L=(o.ll-2*z)/2,th=step12(T.th,i),a=th*RAD,b=(th-step12(T.kn,i))*RAD,ft=step12(T.ft,i);
 const rk=P.amp>1&&dir!==2;return{f:L*(sin(a)+sin(b))*(rk?.62:1),h:step12(T.h,i)*o.ll*(rk?.74:1),ft,pit:ft>8?1:ft<-12?-1:0,out:0}}
// where each foot stands: x across, g up the screen from the sole line, h off the floor. mid = the line the body stands over
const feetC={};let feetN=0;
function feetOf(k,dir,f,flip){const id=k+dir+f+(flip?1:0)+MECH[k].ll+'.'+MECH[k].tw;if(feetC[id])return feetC[id];if(++feetN>4000){feetN=0;for(const n in feetC)delete feetC[n]}const{o,z,P,by,cr,U,hip}=skel(k,dir,f),m=flip?-1:1;
 return feetC[id]={mid:0,hip:by-hip,w:o.lw,side:dir===2,legs:o.lw?[-1,1].map(q=>{const G=gaitOf(o,z,P,dir,q);return dir===2?{x:m*(q*o.tw*.1-U*.25+G.f),g:q>0?z:0,h:G.h}:{x:q*(footX(o,z,P)+G.out),g:(dir===1?1:-1)*G.f*TILT,h:G.h}}):[]}}
// from the front: hips this far apart, feet closer to the middle once it walks
const hipX=o=>o.tw*.17+o.lw*.5,footX=(o,z,P)=>P.ph>=0?(o.lw+z)/2+(o.low?.12*o.tw:.4*z)+(P.amp>1?.9*z:0):o.tw*.2+o.lw*.6+.9*z;
// PAD = rows under the sole line, so a foot can step towards you. base = the height to line a sprite up by
const PAD=6,base=im=>im.base||im.height;
const C32=new Map,c32=c=>{let v=C32.get(c);if(v===undefined){const q=mk(1,1).getContext('2d');q.fillStyle=c;q.fillRect(0,0,1,1);C32.set(c,v=new Uint32Array(q.getImageData(0,0,1,1).data.buffer)[0])}return v}; // a color as one number, looked up once
function painter(w,h,bs){const px=Array(w*h).fill(null);let part=0;
 let mir=null;const mirror=v=>mir=v,dot=(x,y,c)=>{x=round(x);y=round(y);if(mir!==null)x=mir-x;if(x>=0&&y>=0&&x<w&&y<h)px[y*w+x]=c};
 // one armour plate. o.c = diagonal cut on [top-left, top-right, bottom-left, bottom-right]; the shade line runs corner to corner
 const R=(x,y,W,H,r,o={})=>{part++;x=round(x);y=round(y);W=round(W);H=round(H);const[a,b,c,d]=(o.c||[0,0,0,0]).map(round),
  L=j=>max(0,a-j,c-(H-1-j)),Q=j=>W-1-max(0,b-j,d-(H-1-j));
  for(let j=0;j<H;j++)for(let i=L(j);i<=Q(j);i++){const l=i===L(j),e=i===Q(j),up=j===0||i<L(j-1)||i>Q(j-1),dn=j===H-1||i<L(j+1)||i>Q(j+1);
   let k=W<4||H<4?(e&&W>1?r[2]:r[1]):i/W*1.15+j/H*.55>.92?r[2]:r[1];if(dn&&H>2)k=r[2];if(up||l&&W>3&&j<H*.7)k=r[0];if(e&&dn&&H>3)k=r[3];
   if(!o.clean&&!up){const n=rnd(i+part*7,j,part);if(n<(r===RAMP.pearl?.012:.035))k=RUST[floor(n*85)%3];else if(n>.98)k=r[0];if(W>4&&H>5&&rnd(i,part,77)<.13&&j>H*.55)k=r[3]}
   dot(x+i,y+j,k)}};
 // a tapered plate between two joints, at any angle
 const S=(x0,y0,x1,y1,w0,w1,r,o={})=>{part++;const dx=x1-x0,dy=y1-y0,V_=abs(dy)>=abs(dx),n=max(1,round(V_?abs(dy):abs(dx)));for(let j=0;j<=n;j++){const t=j/n,wf=w0+(w1-w0)*t,X=x0+dx*t,Y=y0+dy*t,a=round((V_?X:Y)-wf/2),w=max(1,round((V_?X:Y)+wf/2)-a);for(let i=0;i<w;i++){let k=w<2?r[1]:i===0?r[0]:i===w-1?r[2]:r[1];if(!o.clean){if(j===0&&i<w-1)k=r[0];if(j===n)k=i===w-1?r[3]:r[2];if(j&&rnd(i+part*7,j,part)<.03)k=RUST[(i+j)%3]}V_?dot(a+i,Y,k):dot(X,a+i,k)}}};
 const done=(white)=>{const c=mk(w,h),q=c.getContext('2d'),im=q.createImageData(w,h),D_=new Uint32Array(im.data.buffer),wh=c32('#e9e6d8'),ln=white?wh:c32(LINE),on=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&px[j*w+i];for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=px[j*w+i];if(v)D_[j*w+i]=white?wh:c32(v);else if(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)||on(i-1,j-1)||on(i+1,j-1)||on(i-1,j+1)||on(i+1,j+1))D_[j*w+i]=ln}q.putImageData(im,0,0);c.base=bs||h;return c};
 // draw one part on its own, then lay it over the rest with a dark edge, so two limbs that cross stay two limbs
 const over=fn=>{const old=px.slice();px.fill(null);fn();const nu=px.slice(),on=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&nu[j*w+i];for(let j=0;j<h;j++)for(let i=0;i<w;i++){const n=j*w+i;px[n]=nu[n]||(old[n]&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1))?LINE:old[n])}};
 return{dot,R,S,done,over,mirror}}
// dir: 0 front, 1 back, 2 three-quarter (facing right)
// look: the head can turn on its own. f = to the front, b = away, r / l = right / left
function buildMech(k,dir,f,white,off,lost='',look=''){
 const{o,z,P,w:cw_,h:ch_,by,cr,U,hip,top,cx,tx,dip}=skel(k,dir,f),{dot,R,S,done,over,mirror}=painter(cw_,ch_+PAD*z,ch_),A=RAMP[o.main],B=RAMP[o.main],J=RAMP[o.jt],LJ=RAMP[o.lj||o.jt],LA=RAMP[o.lr||o.main],BL=o.bl?RAMP[o.bl]:RAMP.bone,K0=RAMP.joint,TR=o.tr?RAMP[o.tr]:null,F=TR||RAMP.flask,M=RAMP.flesh,wk=P.ph>=0,s=wk?cos(P.ph*PI*2-.3):0,hot=/[aghpq]/.test(f),ab=hip,eye=off?'#26271f':o.eye;
 // f = how far the foot is ahead of the hip, h = height off the floor, pit = toes up (1), flat (0), heel up (-1)
 const run=P.amp>1,gait=q=>gaitOf(o,z,P,dir,q);
 const leg=(q,r1)=>{if(!o.lw)return;const w=o.lw,G=gait(q),gy=by-2*z,tq=dir===2,far=tq&&q>0,s_=dir===1?-1:1,K=tq?0:s_*TILT;
  const U0=o.ll-2*z,Uh=gy-hip,dp=max(3,Uh-G.h),dd=hypot(G.f,dp),L_=U0*.515,bend=sqrt(max(0,L_*L_-dd*dd/4)),kf=G.f/2+dp/dd*bend,ku=G.h+dp/2-G.f/dd*bend; // hip, knee and ankle, solved like a real leg
  if(tq){const A_=far?deep(r1):r1,JJ=far?deep(LJ):LJ,hx=cx+q*o.tw*.1-U*.25,fx_=hx+G.f,ay=gy-G.h-(far?z:0),kx=hx+kf,ky=gy-ku-(far?z*.5:0);
   S(hx,hip-1,hx+(kx-hx)*.3,hip-1+(ky-hip)*.3,w,w,M,{clean:1});S(hx+(kx-hx)*.18,hip+(ky-hip)*.18,kx,ky-z*.5,w+z,w,A_); // thigh
   const sx=fx_-kx,sy=ay-ky;S(kx+sx*.16,ky+sy*.16+z*.5,fx_-sx*.06,ay-z*.5,w+z,max(2,w-(z>1?1:0)),A_);if(w>3)S(kx+sx*.3+w*.25,ky+sy*.3,fx_-sx*.2+w*.25,ay-sy*.25,1,1,deep(A_),{clean:1}); // shin guard
   R(kx-(w-1)/2,ky-z*.5,max(2,w-1),z+(z>1?1:0),JJ,{clean:1});dot(kx+w*.4,ky-z*.5,A_[0]); // knee
   R(fx_-(w-1)/2,ay,max(2,w-1),z,JJ,{clean:1}); // ankle
   const T_=z>1?6:3,h=fx_-w/2,up=G.pit>0?1:0,dn=G.pit<0?1:0;R(h-z,ay+z-(dn?z*.5:0),w+z,z,A_,{clean:1});R(h+w-z,ay+z+(dn?z*.5:0)-up*z*.8,T_+(dn?0:z*.5),z,A_,{clean:1});return}
  // From the front or behind it is the same leg seen from a little above: whatever is nearer to you sits lower on the screen, and the far parts are darker.
  const hp=hip+(q*dip>0?z:0),near=s_*G.f/o.ll,A_=near<-.16?deep(r1):near<.02?half(r1):r1,JJ=near<-.16?deep(LJ):LJ,hx=cx+U+q*(hipX(o)+(run?.5*z:0)),fx_=cx+q*(footX(o,z,P)+G.out),kx=mix_(hx,fx_,.5)+q*(P.cr*.35+(G.h>z?.5:.1))*z,ky=gy-ku+K*kf,ay=gy-G.h+K*G.f,shinNear=s_*(G.f-kf)>0;
  const thigh=()=>{S(hx,hp-1,hx+(kx-hx)*.3,hp-1+(ky-hp)*.3,w,w,M,{clean:1});S(hx+(kx-hx)*.18,hp+(ky-hp)*.2,kx,ky-z*.5,w+z,w,A_)},
   knee=()=>{R(kx-(w-1)/2,ky-z*.5,max(2,w-1),z+(z>1?1:0),JJ,{clean:1});if(dir!==1)dot(kx-.5,ky-z*.5,A_[0])},
   shin=()=>{const sx=fx_-kx,sy=ay-ky,c=!shinNear&&G.h>z?deep(A_):A_;if(sy<1)return;S(kx+sx*.1,ky+sy*.1+z*.5,fx_,ay-z*.5,w+z,max(2,w-(z>1?1:0)),c);if(w>3&&sy>4*z)S(kx+sx*.3+w*.25,ky+sy*.3,fx_-sx*.2+w*.25,ay-sy*.25,1,1,deep(c),{clean:1})},
   foot=()=>{const a=G.ft*RAD,FL=o.ll*.2,y0=ay+z,toe=by-1-max(0,G.h+FL*sin(a))+K*(G.f+FL*cos(a)),W=w+z,c=!shinNear&&G.h>z?deep(A_):A_;R(fx_-(w-1)/2,ay,max(2,w-1),z,JJ,{clean:1});
    if(dir===0){const n=max(z,round(toe-y0)+1);if(G.pit<0){R(fx_-w/2,y0,w,n,c,{clean:1,c:[0,0,z*.6,z*.6]})}else{R(fx_-W/2,y0,W,n,A_,{clean:1});const t=z>1?4:2;for(const i of[-1,1])R(fx_+i*(t/2+.5)-t/2,toe,t,z,G.pit>0?half(A_):A_,{clean:1})}}
    else{const heel=by-1-G.h+FL*.35*sin(a)+K*(G.f-FL*.35);if(G.pit<0)R(fx_-w/2,min(y0,heel),w,max(z,abs(toe-heel)+1),K0,{clean:1,c:[0,0,z*.6,z*.6]});else R(fx_-w/2,y0,w,max(z,heel-y0+1),A_,{clean:1})}};
  if(shinNear){thigh();shin();foot();knee()}else{foot();shin();thigh();knee()}};
 const forearm=(x,y,L,up)=>{const w=o.fw,t=o.arm;x-=(o.fw-o.aw)/2;
  if(t==='drill'){for(let i=0;i<L+4;i++){const q=max(1,round((w+2)*(1-i/(L+5))));R(x+(w-q)/2,up?y+L-i:y+i,q,1,i%3===0?RAMP.bone:i%3===1?RAMP.steel:J,{clean:1})}return}
  R(x,y,w,L,A,{c:up?[0,0,z,z]:[z,z,0,0]});if(w>2)R(x+w-ceil(w*.35)-(w>3?1:0),y+L*.25,1,L*.5,deep(A),{clean:1});if(t==='ram'){R(x-1*z,up?y-3*z:y+L-1,w+2*z,4*z,RAMP.steel,{c:up?[z,z,0,0]:[0,0,z,z]});R(x-1*z,up?y-1:y+L+1,w+2*z,1,RAMP.joint)}
  else if(t==='blade'){R(x+(w>2?1:0),up?y-8:y+L-3,2,10,BL,{clean:1,c:up?[0,2,0,0]:[0,0,0,2]});dot(x+1,up?y+1:y+L-4,M[0]);if(hot)dot(x+1,up?y-6:y+L+4,BLOOD[2])}
  else if(t==='claw'){dot(x-1,up?y-1:y+L,J[0]);dot(x+w,up?y-1:y+L,J[0]);dot(x,up?y-2:y+L+1,J[1])}
  else if(t==='gun'){for(const i of[0,2,4])R(x-1+i,up?y-8:y+L-2,1,9,i===2?RAMP.steel:J,{clean:1});R(x-2,up?y:y+L-4,w+4,5,RAMP.slate)}
  else R(x+(w>3?1:0),up?y-2:y+L,w-(w>3?2:0),3,J)};
 const arm=(x,ph,r,v,q)=>{const y=top+o.sh-1,ul=round(o.al*.42),fl=o.al-ul,uw=o.aw-(o.aw>4?2:0),ux=x+(o.aw>4?1:0);
  if(v>.66){const d=round((1-v)*14*z);R(x,top-fl+3+d,o.aw,max(3,3+fl*.3),J);forearm(x+(dir===2?-2*z:0),top-fl-1+d,fl,1);return} // overhead
  if(v>.24){R(ux,y,uw,ul-1,A);R(ux,y+ul-2,uw,2*z,M,{clean:1});if(dir===2){const L=fl+(P.reach?4*z:0);R(x+1,y+ul-2,L,o.aw,A);R(x+L,y+ul-3,4*z,o.aw+2,o.arm==='blade'?BL:o.arm==='drill'?RAMP.bone:RAMP.steel,{c:o.arm==='drill'?[0,2*z,0,2*z]:o.arm==='blade'?[0,2,0,0]:0})}else{const g=P.reach?2*z:z;R(x-g/2,y+ul-2,o.aw+g,fl*.6+g,A);R(x-g/2-1,y+ul+fl*.5,o.aw+g+2,3*z,o.arm==='blade'?BL:RAMP.steel)}return} // bent forward
  if(v<0){const d=2*z;R(ux+(dir===2?d:0),y,uw,ul,A);R(ux+(dir===2?d:0),y+ul-1,uw,2*z+1,J,{clean:1});dot(ux+(dir===2?d:0),y+ul,M[0]);forearm(x+(dir===2?2*d:0)-(dir===2?0:q*z),y+ul+2*z,fl+z,0);return} // driven into the ground
  const uw_=max(2,uw),run_=run?1.5:1,t1=ph*.42*run_,t2=t1+.22+max(0,ph)*.5*run_,Xc=x+o.aw/2,e=sin(t1)*ul,f2=e+sin(t2)*fl,fw=dir===1?-1:1,tq=dir===2,ex=tq?Xc+e:Xc+q*.6*z,ey=y+cos(t1)*ul+(tq?0:fw*e*.42),wx=tq?Xc+f2:ex-(dir?0:q*max(0,f2)*.16),wy=ey+cos(t2)*fl+(tq?0:fw*(f2-e)*.42);
  S(Xc,y,ex,ey-z,uw_,uw_,A);if(o.big&&(o.arm==='drill'||o.arm==='gun')){R(ex-uw_/2,ey-z,uw_,z+1,J,{clean:1});forearm(ex-o.aw/2,ey+z,fl,0);return}
  const w=o.fw,dx=wx-ex,dy=wy-ey;R(ex-uw_/2+.5,ey-z*.5,max(2,uw_-1),z+1,J,{clean:1});dot(ex,ey,M[0]);S(ex+dx*.14,ey+dy*.14+z*.5,wx,wy,w,max(2,w-z),A);
  const t=o.arm,L=hypot(dx,dy)||1,nx=dx/L*(tq?1:.3),ny=dy/L;
  if(t==='ram'){R(wx-w/2-z,wy-z,w+2*z,4*z,RAMP.steel,{c:[0,0,z,z]});R(wx-w/2-z,wy+z,w+2*z,1,RAMP.joint)}else if(t==='blade'){S(wx,wy,wx+nx*9,wy+ny*9,2,1,BL,{clean:1});dot(wx,wy,M[0])}
  else if(t==='claw'){dot(wx-w/2-.5,wy+1,J[0]);dot(wx+w/2,wy+1,J[0]);dot(wx,wy+2,J[1])}else R(wx-max(2,w-2)/2,wy+1,max(2,w-2),2*z,J)};
 const flask=(x,y,w,h)=>{R(x,y,w,h,F,{c:[0,0,w*.3,w*.3]});R(x,y+round(h*.3),w,1,RAMP.haz,{clean:1});R(x,y+round(h*.7),w,1,J,{clean:1});dot(x+w/2,y-1,J[0])};
 // a faceted shell, widest above the middle, narrowing to the chin, with a tall slit of light
 const head=(x,sd)=>{const w=o.hw,h=o.hh,A=RAMP[o.hr||o.main],e=o.eye,E=off?['#3a322a','#2c2620','#2c2620','#2c2620']:hot?['#ffe2b8',e,e,e]:[e,e,e,e],K=[K0[3],K0[3],K0[3],K0[3]],y=top-h-z+1+(o.low?round(h*.4):0);
  R(x+w/2-z,y+h-1,2*z,2*z+1,M,{clean:1});dot(x+w/2-z,y+h,J[0]);
  if(lost.includes('H')){dot(x+w/2-z,y+h-2,RAMP.bone[0]);dot(x+w/2,y+h-2,BLOOD[2]);dot(x+w/2-1,y+h-1,BLOOD[0]);return}
  if(o.ears)for(const i of[-1,1]){const X=x+w/2+i*(sd?1.6:2)-1+(sd?-.6:0);R(X,y-7,2,9,i>0&&sd?deep(A):A,{clean:1,c:i<0?[1,0,0,0]:[0,1,0,0]})}
  R(x,y,w,h,A,{c:sd?[w*.4,z*.6,w*.45,w*.25]:[w*.3,w*.3,w*.36,w*.36]});
  if((look?look==='b':dir===1)){R(x+w/2-z/2,y+z,z,h-2*z,TR||deep(A),{clean:1});return}
  if(o.lens&&!o.slit){const X=round(sd?x+w*.62-1:x+w/2-1),Y=round(y+h*.32),e0=off?'#3a322a':hot?'#fff':RAMP[o.bl||'bone'][0],P=(i,j,c)=>dot(X+i,Y+j,c),t=o.lens;
   if(t==='tall')for(let j=0;j<3;j++){P(0,j,j?e:e0);P(1,j,e)}else if(t==='dot'){P(0,1,e0);P(1,1,e);P(0,2,e);P(1,2,e)}else{P(0,0,e0);P(1,0,e);P(-1,1,e);P(0,1,e);P(1,1,e);P(0,2,e);if(t==='round'){P(1,2,e);P(2,1,K[0]);P(2,0,K[0])}}if(off)for(let j=0;j<3;j++)for(let i=-1;i<2;i++)if(t!=='tall'||i>=0)P(i,j,'#2c2620');return}
  const n=o.slit||1,sl=z>1?2:1,L=round(h*.58),cx_=sd?x+w*.62:x+w/2;for(let i=0;i<n;i++){const q=n===1?0:(i-(n-1)/2)*(sd?2.6:3.2),l=n===3&&i!==1?round(L*.6):L,X=cx_+q-sl/2,Y=y+max(1,round(h*.18))+(L-l)/2;if(z>1)R(X-1,Y-1,sl+2,l+2,K,{clean:1});R(X,Y,sl,l,E,{clean:1})}};
 const skirt=()=>{if(o.lw)return;for(let i=-3;i<=3;i++){const L=6+round(rnd(i+9,1,5)*11);for(let j=0;j<L;j++)for(let u=0;u<(i&1?2:1);u++)dot(cx+u+i*2.6+sin(j*.5+i+P.ph*12+cr)*1.3,hip+1+j,j%5===4?RAMP.bone[1]:M[(i&1?1:2)-(u?0:1)+(j>L*.7?1:0)])}R(cx-6,hip-1,12,3,M)};
 { // dir 2 is a three-quarter turn: same build, head and hatch swung right, far side foreshortened, legs striding
  const q0=dir===1?-1:1,gone=q=>lost.includes(q*q0<0?'L':'R'),tq=dir===2,TW=P.tw,K=TW===undefined?0:TW+(tq?CHEST:0),SH=TW===undefined?null:shoulders(dir,TW,o.W),shut=!!SH&&tq&&(K<.2||K>2.9),sg=SH?tq?clamp((1.571-K)/.72,-1.6,2.4)*o.tw*.14:-sin(TW)*o.tw*.34:tq?o.tw*.14:-round(s*.8*z)*(dir===1?-1:1),cw=SH?o.tw-round((tq?1-sin(clamp(K,0,PI)):1-cos(TW))*o.tw*.3):o.tw; // SH = shoulders set by a pose, shut = the chest faces away, cw = how wide it looks
  if(tq){if(o.pack==='box')R(tx-o.tw/2-3*z,top+1,4*z,o.th*.8,B);else if(o.pack==='sac')R(tx-o.tw/2-6,top-3,9,11,M,{c:[3,2,3,2]});else for(let i=0;i<6*z;i++)R(tx-o.tw/2-i*.5,top+1-i*.8,2*z,1,i<2*z?J:F,{clean:1})}
  else if(dir===0&&o.pack==='sac')R(cx-6,top-5,12,12,M,{c:[3,3,3,3]});
  for(const q of tq?[1,-1]:[1,-1].sort((a,b)=>(gait(a).f-gait(b).f)*(dir?-1:1))){if(lost.includes(q*q0<0?'l':'r')){const X=cx+q*(o.tw*.25+o.lw*.35)-o.lw/2;R(X,hip-1,o.lw,4*z,M,{clean:1});dot(X+1,hip+4*z-1,RAMP.bone[0]);dot(X,hip+4*z-1,BLOOD[0]);dot(X+1,hip+4*z,BLOOD[2])}else over(()=>leg(q,LA))}skirt();
  {const gap=max(1,ab-top-o.th+1),ww=o.tw*(o.big?.4:.46),X=cx+(tq?U*.5:U)-ww/2,y=top+o.th-1; // bare waist, one small barrel of plate, bare again
   R(X+z*.5,y,ww-z,gap+2,M,{clean:1});for(let j=0;j<gap;j+=2)R(X+z*.5,y+j,ww-z,1,deep(M),{clean:1});if(gap>2)R(X,y+max(1,round(gap*.3)),ww,max(2,round(gap*.45)),A)}
  if(o.lw){const X=cx+(tq?0:U),H=o.tw*.36;if(dip){for(const i of[-1,1])R(i<0?X-H:X,hip-2*z+(i*dip>0?z:0),H+.5,2*z,A,{c:i<0?[0,0,z,0]:[0,0,0,z]})}else R(X-H,hip-2*z,H*2,2*z,A,{c:[0,0,z,z]});R(X-1.5*z,hip-z,3*z,(o.big?4:3)*z,TR||A,{c:[0,0,z,z]})}
  if(lost.includes('A'))for(const q of[1,-1]){const X=tx+q*(o.W+.5)*(tq&&q>0?.8:1)-o.aw/2;if(gone(q)){R(X,top+o.sh-2,o.aw,3*z,M,{clean:1});dot(X+o.aw/2,top+o.sh-2+3*z,RAMP.bone[0]);dot(X+o.aw/2-1,top+o.sh-1+3*z,BLOOD[2]);dot(X,top+o.sh+3*z,BLOOD[0])}else arm(X,q*s,B,q<0?P.L:P.R,q)}
  R(tx-cw/2,top,cw,o.th,A,{c:[0,0,cw*.22,cw*.22]});
  if(shut){R(tx-cw*.3,top+z,cw*.45,o.th*.6,deep(A),{clean:1})}
  else if(dir!==1){const D_=deep(A),q=o.tw*.22;R(tx-o.tw*.28+(SH?clamp(sg,-1.5,1.5):sg),top,o.tw*.56,z,TR||J,{clean:1}); // open collar, then a panel cut into the chest
   for(const i of[-1,1]){for(let j=0;j<o.th*.5;j++)dot(tx-.5+sg+i*(q*(1-j/o.th)),top+z+1+j,D_[1]);if(z>1)for(let j=0;j<o.th*.5;j++)dot(tx-.5+sg+i*(q*(1-j/o.th)+1),top+z+1+j,D_[2])}R(tx-q*.6+sg,top+o.th*.62,q*1.2,z,D_,{clean:1});
   if(z>1)for(const i of[-1,1]){R(tx+i*o.tw*.34-1.5+sg,top+4,3,3,D_,{clean:1});dot(tx+i*o.tw*.34+sg-.5,top+5,K0[3])}}
  else{const bx=SH?cx+sg:cx;if(o.pack==='box')R(cx-o.tw*.36,top,o.tw*.72,o.th*.75,deep(A));else if(o.pack==='sac')R(cx-6,top-4,12,12,M,{c:[3,3,3,3]});else R(bx-1.5*z,top-z,3*z,o.th*.7+z,F,{c:[z,z,0,0]});
   for(let j=top+(o.pack==='sac'?9:o.th*.75);j<hip-z;j+=2*z)R(cx-z,j,2*z,z,RAMP.bone,{clean:1})}
  const pad=q=>{const fs=tq&&q>0,sw=fs?ceil(o.sw*.7):o.sw+(tq?z:0),v=SH&&SH[(dir===1?q>0:q<0)?0:1],sx=v?v[0]*(tq?fs?1.17:1.33:1):q*o.W*(fs?.88:1),x=tx+sx-o.sw/2,ty_=v?round(v[1]):q*round(s*.7*z)*(dir===1?-1:1),k=sw*.68,C=fs||v&&!tq&&v[1]<-2?deep(B):B,H=o.sh+z,yy=top-z+ty_,e=v?clamp(sx/3,-1,1)*z:q<0?-z:z,X=x+e;q=v&&sx?Math.sign(sx):q;R(X,yy,sw,H,C,{c:q<0?[0,z,sw*.5,0]:[z,0,0,sw*.5]});R(q<0?X:X+sw-ceil(sw*.35),yy-z+(z>1?1:0),ceil(sw*.35),z,TR||C,{clean:1});if(TR)R(q<0?X:X+1,yy,sw-1,1,TR,{clean:1});if(sw>3)dot(X+sw/2,yy+H*.45,K0[3])};
  (tq?[1,-1]:SH&&SH[0][1]*(dir===1?-1:1)>0?[1,-1]:[-1,1]).forEach(pad); // the shoulder nearer to you goes on last
  {const hx=round((tq?tx+U*.35:cx+round(U*.6))-o.hw/2+(tq?1.5*z:0));if(look==='l')mirror(2*hx+o.hw-1);head(hx,look?look==='r'||look==='l':tq);mirror(null)}
 }
 return done(white)}
// low four-legged scout
function buildTick(dir,f,white,off){const{dot,R,done}=painter(26,18),A=RAMP.pale,B=RAMP.matte,c0=f[0],n=+f.slice(1),s=c0==='w'||c0==='r'?sin(n/WALK*PI*2):0,y=c0==='a'?6+min(3,n+1):c0==='h'?4:c0==='x'?8:6;
 for(const q of[-1,1])for(const r of[0,1]){const x=13+q*(5+r*2),l=max(0,(r?s:-s)*q)*2;R(x-(q<0?2:0),y+3,3,1,A);R(x+q*(1+r),y+3-l,1,4,RAMP.flesh,{clean:1});R(x+q*(1+r),y+7-l,1,6-(r?0:2),RAMP.bone,{clean:1});dot(x+q*(1+r),y+12-l-(r?0:2),A[0])}
 R(6,y,14,5,B,{c:[2,2,4,4]});R(10,y-1,6,2,B,{c:[1,1,0,0]});R(8,y+4,10,3,RAMP.flesh,{c:[0,0,2,2]});const ex=dir===2?15:11;if(dir!==1)for(let i=0;i<3;i++)dot(ex+1,y+1+i,off?'#3a322a':'#e08a34');dot(9,y-2,A[0]);dot(9,y-3,A[0]);return done(white)}
function buildDrone(dir,f,white,off){const{dot,R,done}=painter(34,18),A=RAMP.matte,J=RAMP.dark;for(const q of[-1,1]){R(17+q*7-(q<0?4:0),7,4,2,J);R(17+q*11-4,3,8,3,A,{c:q<0?[0,2,2,0]:[2,0,0,2]});for(let i=-5;i<=5;i++)if((i+5+(+f.slice(1)||0))%3)dot(17+q*11+i,2,RAMP.bone[1])}
 R(11,4,12,7,A,{c:[0,0,5,5]});R(14,3,6,2,RAMP.pale);R(12,10,10,4,RAMP.flesh,{c:[0,0,3,3]});R(16,13,2,4,J);for(let i=0;i<3;i++)dot(13+i*3,14+i%2,RAMP.flesh[1]);if(dir!==1){const x=dir===2?19:15;for(let i=0;i<4;i++){dot(x+1,5+i,off?'#3a322a':'#e08a34');dot(x+2,5+i,off?'#2c2620':'#a85e22')}}return done(white)}
let poseN=0;
const foePoses=[]; // one-off poses of the machines, oldest first, so they can be thrown away again
function mech(k,dir=0,f=STAND,white=0,off=0,lost='',look=''){if(lost.length>1)lost=[...lost].sort().join('');const id=k+dir+'.'+f+(white?'w':'')+(off?'o':'')+lost+(look&&'^'+look);if(k==='hero'&&!mechCache[id]&&f.includes('b')&&++poseN>900){poseN=0;for(const n in mechCache)if(n.startsWith('hero')&&n.includes('b'))delete mechCache[n]}if(k!=='hero'&&!mechCache[id]&&f.includes('b')&&foePoses.push(id)>1600)for(const n of foePoses.splice(0,800))delete mechCache[n];return mechCache[id]||(mechCache[id]=k==='tick'?buildTick(dir,f,white,off):k==='drone'?buildDrone(dir,f,white,off):buildMech(k,dir,f,white,off,lost,look))}
const facing=a=>abs(cos(a))>.55?2:sin(a)<0?1:0;

// Bodies and weapons only ever point four ways: right, left, up, down. o = the way it points now, so it doesn't flicker on the diagonals.
const quad=(a,o)=>o!=null&&abs(angDiff(a,o))<(abs(cos(o))>.5?.988:.583)+.14?o:[PI/2,-PI/2,cos(a)<0?PI:0][facing(a)];

const faced=e=>e.qa??(e.qa=quad(e.dir)); // the side of a machine you are looking at. settle() in sim.js turns it

// loose limbs: the same parts the bodies are made of, drawn on their own
const picCache={};
function partPic(slot,from){const id=slot+from;if(picCache[id])return picCache[id];const o=MECH[from];
 if(!o){const{R,dot,done}=painter(12,20);R(4,2,3,6,RAMP.flesh);R(4,8,3,9,from==='drone'?RAMP.slate:RAMP.bone,{c:from==='drone'?0:[0,0,1,1]});dot(5,1,RAMP.bone[0]);if(from==='drone')R(3,12,5,3,RAMP.dark);return picCache[id]=done()}
 if(slot==='head'){const q=skel(from,0,STAND),im=mech(from,0),h=o.hh,up=o.ears?7:0,y=q.top-h-q.z+1+(o.low?round(h*.4):0)-up,w=o.hw+2,c=mk(w,h+up+5),x=c.getContext('2d');x.drawImage(im,round(q.cx-w/2),y-1,w,h+up+2,0,0,w,h+up+2);x.fillStyle=RAMP.flesh[1];x.fillRect(w/2-q.z,h+up+1,2*q.z,3);x.fillStyle=BLOOD[2];x.fillRect(w/2-q.z,h+up+3,q.z,2);return picCache[id]=c}
 if(slot==='leg'){const w=o.lw,{R,dot,done}=painter(w+10,o.ll+10),A=RAMP[o.main],J=RAMP[o.jt],u=round(o.ll*.42);R(4,2,w,2,RAMP.flesh);dot(4+w/2,1,RAMP.bone[0]);dot(4,2,BLOOD[2]);R(4,4,w,u-1,A);R(4,3+u,w,2,J);R(3.5,5+u,w+1,o.ll-u-3,A);R(4,o.ll+2,w,1,J);R(3,o.ll+3,w+4,2,A,{clean:1});return picCache[id]=done()}
 // an arm is drawn by the code that draws it on the machine: bent at the elbow, torn off at the shoulder, still holding out whatever it ends in
 const big=o.big,kind=ARMS[baseOf(from)]?.w||'',z=big?2:1,W_=big?52:44,u=max(2,o.aw-(o.aw>4?1:0)),w=big?round(o.fw*.82):o.fw,r=RAMP[o.main],jt=RAMP[o.jt],[S_,E,H]=big?kind?[[8,24],[13,39],[25,29]]:[[10,10],[14,25],[29,34]]:kind?[[5,20],[8,31],[15,24]]:[[9,9],[12,19],[21,26]];
 return picCache[id]=aside(W_,W_,()=>{const dx=S_[0]-E[0],dy=S_[1]-E[1],n=hypot(dx,dy),at_=d=>[S_[0]+dx/n*d,S_[1]+dy/n*d];
  if(kind)weaponArt(...H,atan2(H[1]-E[1],H[0]-E[0]),kind,0,RAMP[o.bl||'bone'],1,[-SQ2,-SQ2]);
  for(const q of[0,1])plate(...at_(-1),...at_(2),u,u,RAMP.flesh,q);for(let d=2;d<4.5;d++){const[a,b]=at_(d);box(LINE,a-1,b-1,3,3)}for(let d=1.5;d<4;d++){const[a,b]=at_(d);box(RAMP.bone[0],a,b,1,1)}
  armArt(S_,E,H,{r,jt,u,w,arm:kind?'':o.arm,bl:o.bl?RAMP[o.bl]:null,z,hand:!kind});if(kind)caseArt(E,H,99,{r,jt,w,kind,z});
  const[a,b]=at_(0);box(BLOOD[2],a-u/2,b,1,3);box(BLOOD[0],a+u/2-1,b+1,1,2)})}
