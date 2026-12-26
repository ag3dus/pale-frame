// ===== DOOR: the way into the arena. Two halves on a track =====
// The last breaker unlocks it. It slides open when you walk up to it, and drops shut behind you the moment something in there wakes up.
const DOOR={near:78,open:1.2,shut:.2,thru:.6};
const gateX=()=>AR.x*T,gateY=()=>(AR.y+AR.h/2-1)*T,doorway=(x,y)=>S.zone!==TOWN&&x>=AR.x&&x<AR.x+2&&abs(y-AR.y-AR.h/2)<2;
// S.door: 0 = shut, 1 = open. The tiles say whether you can walk through
function doorTiles(shut){for(let j=-1;j<2;j++)for(let i=0;i<2;i++){const x=AR.x+i,y=AR.y+AR.h/2+j,n=y*W+x;S.t[n]=shut?GATE:0;S.hp[n]=shut?Infinity:0;lightMoved(x,y)}pathOld=mapOld=true}
function setGate(shut){if(shut){doorTiles(1);S.dgo=0}else S.dgo=S.dgo||0}
function doorStep(dt){if(S.zone===TOWN)return;if(S.door===undefined)S.door=at(AR.x,AR.y+AR.h/2)===GATE?0:1;const p=S.p,x=gateX()+16,y=gateY()+24,d=hypot(p.x-x,p.y-y),busy=S.boss===1||S.boss===3&&inHall(p),o=S.door;
 if(!S.gate){if(d<34&&!p.over&&!(S.dsay>S.time)){S.dsay=S.time+3;fx.num(x-14,y-30,`${S.valves}/${VALVES} breakers`,'#e8b45a');snd('clank')}return}
 if(!busy&&!S.dgo&&o<1&&d<DOOR.near&&!p.over){S.dgo=1;snd('unbolt');snd('slide');fx.shake(3);for(const k of[-1,1])fx.sparks(x+k*13,y,k<0?PI:0,5)}
 if(S.dgo&&o<1){S.door=min(1,o+dt/DOOR.open);if(random()<dt*26)fx.dust(x+rr(-15,15),y+(random()<.5?-23:23),1);if(o<DOOR.thru&&S.door>=DOOR.thru)doorTiles(0);if(S.door>=1){snd('slam');fx.shake(4);for(const k of[-1,1])fx.dust(x,y+k*23,5)}}
 else if(!S.dgo&&o>0){S.door=max(0,o-dt/DOOR.shut);if(!S.door){snd('slam');snd('crash');fx.shake(8);fx.dust(x,y,12);fx.sparks(x,y,-PI/2,10)}}}
const doorU=o=>o<=0?0:o<.16?.05:.05+.95*ease(o,.16,1);
let doorPs=null;
function doorPics(){if(doorPs)return doorPs;const k=['#96713a','#b18c52','#4f3a1e','#7d5d2f'],up=bench(32,31),dn=bench(32,24);
 for(const[P,seam]of[[up,1],[dn,0]]){const r=y=>seam?23-y:y; // r counts away from the seam, so both halves mirror each other
  P.q(INK,0,0,32,24);P.q(k[0],1,1,30,22,0,0);P.q(k[1],1,1,1,22,-.6,0);P.q(k[2],30,1,1,22,.6,0);
  for(let j=2;j<9;j++)for(let i=2;i<30;i++)if((i+j+2)%10<5)P.q('#1b1a14',i,r(j),1,1,0,0);
  P.q(seam?k[2]:k[1],1,r(1),30,1,0,seam?.6:-.6);P.q(k[2],2,r(9),28,1,0,.5);P.q(k[1],2,r(10),28,1,0,-.5);
  for(const x of[9,22]){P.q(k[2],x,min(r(11),r(21)),1,11,.5,0);P.q(k[1],x+1,min(r(11),r(21)),1,11,-.5,0)}
  for(const x of[4,14,18,27])P.q(k[2],x,r(12),1,1,0,0);for(const x of[4,27])P.q(k[2],x,r(20),1,1,0,0);
  P.q('#5e3f2b',seam?25:6,min(r(12),r(17)),2,6);P.q('#7a4d30',seam?25:6,min(r(12),r(15)),1,4);P.q(k[3],12,r(15),7,2,0,0);P.q(k[3],24,r(18),4,1,0,0);
  for(let j=0;j<7;j++){const w=round(sqrt(49-j*j));P.q(INK,16-w,r(j),w*2,1);if(w>1&&j<6){const v=round(sqrt(33-min(32,j*j)));P.q('#6d6f68',16-v,r(j),v*2,1,0,0);P.q('#90928a',16-v,r(j),1,1,-.6,0)}}P.q('#363833',15,min(r(0),r(5)),2,6,0,0);if(!seam)P.q('#363833',11,0,10,1)}
 up.q(k[1],0,24,32,1,0,.45);up.q(k[2],0,25,32,5,0,.8);for(let i=0;i<32;i+=8)up.q('#1b1a14',i,25,4,5,0,.8);up.q(INK,0,30,32,1);
 return doorPs=[up,dn].map(({c,n,im,nm,w,h})=>(emboss(c,n,w,h),{im,nm}))}
function drawDoor(G,which,ox=0,oy=0){if(S.zone===TOWN||!S.arena)return;const x=gateX()-ox,y=gateY()-oy,[A,B]=doorPics(),q=which?'nm':'im',o=S.door||0,d=round(doorU(o)*24)+(o>0&&o<.16&&!still?floor(clock*40)%2:0);
 G.save();G.beginPath();G.rect(x,y,32,48);G.clip();if(!which&&d){G.globalAlpha=.42;G.fillStyle=INK;G.fillRect(x,y+31-d,32,5);G.globalAlpha=1}G.drawImage(A[q],x,y-d);G.drawImage(B[q],x,y+24+d);G.restore()}
// the track it runs on, let into the floor
function doorFloor(q,right){q('#2d2f2a',0,0,16,16,0,0);for(let k=3;k<16;k+=6)q('#3b3d38',right?5:3,k,7,2,0,-.3);q('#0d0d0a',right?0:14,0,2,16,0,0);q('#6d6f68',right?2:13,0,1,16,right?-.6:.6,0);q('#8c7a45',right?13:1,0,2,16,0,0)}
// one light over the door for every breaker: red until you throw it. They blink while it moves
function doorLights(){if(S.zone===TOWN||!S.arena)return;const x=gateX(),y=gateY();if(!vt[(AR.y+AR.h/2)*W+AR.x-1]&&!vt[(AR.y+AR.h/2)*W+AR.x+2])return;const busy=S.boss===1||S.boss===3,move_=S.door>0&&S.door<1;
 for(let i=0;i<VALVES;i++){const on=!busy&&(S.gate||i<S.valves),X=x+4+i*9,c=move_?'#ffb35c':on?'#8fe08a':'#e0452f',dim=move_&&!still&&floor(clock*9)%2;box(INK,X-1,y-7,7,5);box(dim?'#4a3a20':c,X,y-6,5,3);if(!dim){box('#fff',X+1,y-6,2,1);g.globalAlpha=.13;disk(X+2,y-5,6,c);g.globalAlpha=1}}}
