// ===== CINEMA: the giant fights framed like a film. Black bars close in while a giant comes down, when it changes phase and when it dies; each of those
// beats holds on the inked impact frame (clash.js) longer than a hit does, with a beat of slow time after it. Loaded last =====
const CINE={bar:.11,ease:4.2,holdK:.34,intro:{slow:.45},phase:{bars:1.7,slow:.6,shake:9},die:{bars:3.2,slow:1.1,shake:12}};
let cineBar=0,cineT=0;
// the bars stay while a giant is coming down, and for a set time after a beat
const cineWant=()=>{const G=typeof giantNow==='function'?giantNow():null;return cineT>0||G&&G.st==='enter'?1:0};
// a beat: the impact frame on the giant's lamp, held, then slow time and a shake. dying keeps it inked although it is already scrap
function cineBeat(G,kind){const C=CINE[kind];if(!G||still)return;cineT=max(cineT,C.bars||0);const D=GIANTS[G.k];let x=G.x,y=G.y-60;try{[x,y]=D.lamp(G)}catch(e){}
 impact={x,y,a:kind==='die'?-.5:.6,e:G,t:0,im:null,cine:1,dying:kind==='die'};fx.stop(.12);fx.punch(.09);setTimeout(()=>{fx.slow(C.slow)},160);if(C.shake)fx.shake(C.shake)}
// the impact frame of a beat runs slower, and a giant that just died is inked as it stood
{const ip=impPic;impPic=function(ox,oy,dt){const q=impact;if(!q?.cine)return ip.call(this,ox,oy,dt);let back=[];if(!q.im&&q.dying&&q.e){back=[q.e,...S.E.filter(o=>o.own===q.e.id)].map(o=>[o,o.dead]);for(const[o]of back)o.dead=0}
 try{return ip.call(this,ox,oy,dt*CINE.holdK)}finally{for(const[o,d]of back)o.dead=d}}}
// phases: when a giant's phase goes up, the beat plays
{const st=step;step=function(dt,w){const r=st.apply(this,arguments);if(!paused&&S?.E){cineT=max(0,cineT-dt);for(const G of S.E)if(FOES[G.k]?.giant&&!G.dead){const ph=G.ph||0;if(G._ph===undefined)G._ph=ph;else if(ph>G._ph){G._ph=ph;cineBeat(G,'phase')}}}return r}}
// the intro: the reveal is already an impact frame; it is held longer and slow time follows
{const rv=reveal;reveal=function(G){rv.apply(this,arguments);if(impact&&impact.e===G){impact.cine=1;setTimeout(()=>fx.slow(CINE.intro.slow),180)}}}
// the death: the last frame of it inked, then the fall plays out between the bars
{const gd=giantDies;giantDies=function(G){cineBeat(G,'die');return gd.apply(this,arguments)}}
// the bars themselves, drawn over everything
{const dr=draw;draw=function(dt){const r=dr.apply(this,arguments);const w=cineWant();cineBar+=(w-cineBar)*min(1,(dt||0)*CINE.ease);if(cineBar<.003){cineBar=0;return r}
 const H_=out.canvas.height,W_=out.canvas.width,h=round(H_*CINE.bar*ease(cineBar,0,1));out.save();out.setTransform(1,0,0,1,0,0);out.fillStyle='#050605';out.fillRect(0,0,W_,h);out.fillRect(0,H_-h,W_,h);out.restore();return r}}
{const bz=buildZone;buildZone=function(){cineT=0;cineBar=0;return bz.apply(this,arguments)}}
