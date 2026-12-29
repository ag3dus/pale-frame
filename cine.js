// ===== CINEMA: the giant fights framed like a film. Black bars close in while a giant comes down, when it changes phase and when it dies; each of those
// beats holds on the inked impact frame (clash.js) longer than a hit does, with a beat of slow time after it. Loaded last =====
const CINE={bar:.11,ease:4.2,holdK:.34,intro:{slow:.45},phase:{bars:1.7,slow:.6,shake:9},die:{bars:3.2,slow:1.1,shake:12}};
let cineBar=0,cineT=0,cineDying=null; // cineDying: the giant whose death is on screen, so the camera stays on it while it falls
const cineIm=new WeakMap; // the last inked frame of each giant, kept off the save
// the bars stay while a giant is coming down, and for a set time after a beat
const cineWant=()=>{const G=typeof giantNow==='function'?giantNow():null;return cineT>0||G&&G.st==='enter'?1:0};
// (the death frame reuses the last inked frame of it, from its reveal or its last phase, when there is one)
// a beat: the impact frame on the giant's lamp, held, then slow time and a shake. dying keeps it inked although it is already scrap
function cineBeat(G,kind){const C=CINE[kind];if(!G||still)return;if(kind==='die')cineDying=G;cineT=max(cineT,C.bars||0);const D=GIANTS[G.k];let x=G.x,y=G.y-60;try{[x,y]=D.lamp(G)}catch(e){}
 const snap=null;
 impact={x,y,a:kind==='die'?-.5:.6,e:G,t:0,im:null,cine:1,dying:kind==='die',snap};fx.stop(.12);fx.punch(.09);setTimeout(()=>{fx.slow(C.slow)},160);if(C.shake)fx.shake(C.shake)}
// the impact frame of a beat runs slower, and a giant that just died is inked as it stood
{const ip=impPic;impPic=function(ox,oy,dt){const q=impact;if(!q?.cine)return ip.call(this,ox,oy,dt);if(!q.im){ox=round(q.x-VW/2);oy=round(q.y-VH*.45)} // a cinema frame is framed on the giant, even when the camera is down by the player
let back=[],D=null,L0,D0;if(!q.im&&q.dying&&q.e){back=[q.e,...S.E.filter(o=>o.own===q.e.id)].map(o=>[o,o.dead]);for(const[o]of back)o.dead=0;
  // a giant already falling apart is inked from the picture taken of it the moment before it died
  if(q.snap){D=GIANTS[q.e.k];L0=D.layers;D0=D.draw;const s=q.snap,f=()=>g.drawImage(s.c,0,0,s.c.w,s.c.h,s.ox,s.oy,s.c.w,s.c.h);D.layers=()=>[[0,f]];D.draw=f}}
 // the giant is framed between the film bars: centred when it fits, its head just under the top bar when it does not. The sheets close in on the core by about this much
 if(!q.im&&q.e&&FOES[q.e.k]?.giant)try{const m=impMap(()=>inkGiant(q.e),ox,oy);let t=-1,b=-1;for(let j=0;j<VH;j++)for(let i=0;i<VW;i+=2)if(m[j*VW+i]){if(t<0)t=j;b=j;break}
  if(t>=0){const sc=1.37,bh=ceil(VH*CINE.bar)+5,cy=q.y-oy,mid=(t+b)/2,dy=(b-t)*sc<VH-2*bh?cy+(mid-cy)*sc-VH/2:cy+(t-cy)*sc-bh;oy+=round(dy)}}catch(e){}
 try{const r=ip.call(this,ox,oy,dt*CINE.holdK);if(q.e&&q.im&&!q.dying)cineIm.set(q.e,q.im);return r}finally{for(const[o,d]of back)o.dead=d;if(D){D.layers=L0;D.draw=D0}}}}
// phases: when a giant's phase goes up, the beat plays
{const st=step;step=function(dt,w){const r=st.apply(this,arguments);if(!paused&&S?.E){cineT=max(0,cineT-dt);for(const G of S.E)if(FOES[G.k]?.giant&&!G.dead){const ph=G.ph||0;if(G._ph===undefined)G._ph=ph;else if(ph>G._ph){G._ph=ph;cineBeat(G,'phase')}}}return r}}
// the intro: the reveal is already an impact frame; it is held longer and slow time follows
{const rv=reveal;reveal=function(G){rv.apply(this,arguments);if(impact&&impact.e===G){impact.cine=1;setTimeout(()=>fx.slow(CINE.intro.slow),180)}}}
// the death: the last frame of it inked, then the fall plays out between the bars
// the death frame is inked right away, from the giant as it stands the instant before it comes apart
{const gd=giantDies;giantDies=function(G){cineBeat(G,'die');if(impact?.dying&&impact.e===G&&!impact.im)try{const p=S.p;impPic(p.x-round(eye.x-cam.x-kx),p.y-round(eye.y-cam.y-ky),0)}catch(e){}return gd.apply(this,arguments)}}
// the bars themselves, drawn over everything
{const dr=draw;draw=function(dt){const r=dr.apply(this,arguments);const w=cineWant();cineBar+=(w-cineBar)*min(1,(dt||0)*CINE.ease);if(cineBar<.003){cineBar=0;return r}
 const H_=out.canvas.height,W_=out.canvas.width,h=round(H_*CINE.bar*ease(cineBar,0,1));out.save();out.setTransform(1,0,0,1,0,0);out.fillStyle='#050605';out.fillRect(0,0,W_,h);out.fillRect(0,H_-h,W_,h);out.restore();return r}}
// a giant's picture for the fall and the death frame is taken bare, so pieces that are normally lit from a cache or clipped to the floor are drawn whole
if(typeof snapGiant==='function'){const sg=snapGiant;snapGiant=function(G){const b0=bare;bare=1;try{return sg.apply(this,arguments)}finally{bare=b0}}}
// a whole picture of the giant the moment before it dies, big enough for the tallest of them, for its death frame
function cineSnap(G){const W_=720,H_=820,c=desk(W_,H_),x=c.getContext(),G0=g,b0=bare,ox=round(G.x-W_/2),oy=round(G.y+120-H_);g=x;bare=1;g.setTransform(1,0,0,1,-ox,-oy);try{inkGiant(G)}catch(e){}finally{g=G0;bare=b0}return{c,ox,oy}}
{const bz=buildZone;buildZone=function(){cineT=0;cineBar=0;cineDying=null;return bz.apply(this,arguments)}}
