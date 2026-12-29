// ===== THE HALL OPENS UP: when a giant comes down, the walls of the arena are thrown back and the floor grows round it, so there is room to fight something that size. Loaded after conductor.js =====
// grow = tiles the hall opens to the left, up and down (its right side is the edge of the map), t = seconds it takes
const ARENA_GROW={l:6,u:4,d:4,t:1.3},AR0={...AR};
let HY0=null,HW0=null;
{const bz=buildZone;buildZone=function(){Object.assign(AR,AR0);if(HY0&&typeof HY==='object')Object.assign(HY,HY0);if(HW0&&typeof HW==='object')Object.assign(HW,HW0);S.arBig=0;S.arG=null;return bz.apply(this,arguments)}}
// the camera stands back for a giant (giantNow().far, view.js), at least this far, so the whole of it and the bigger hall are in view
const ARENA_FAR=1.38;
{const gc=giantComes;giantComes=function(k){const G=gc.apply(this,arguments);if(!S.arBig&&S.zone!==TOWN)arenaGrow();if(G)G.far=max(G.far||1,ARENA_FAR);return G}}
// a try at the boss again puts the hall back first: every tile the opening changed gets what it had, then the arena is reset as it always was
{const ar=arenaReset;arenaReset=function(){const L=S.arL;if(L){for(const q of L){const i=q.y*W+q.x;S.t[i]=q.m0;S.hp[i]=q.h0??(q.m0?MAT[q.m0].hp:0);lightMoved(q.x,q.y)}S.arL=null;S.arG=null;Object.assign(AR,AR0);if(HY0&&typeof HY==='object')Object.assign(HY,HY0);if(HW0&&typeof HW==='object')Object.assign(HW,HW0);S.arBig=0;allDirty();pathOld=mapOld=true}return ar.apply(this,arguments)}}
function arenaGrow(){const g_=ARENA_GROW,N={x:max(3,AR.x-g_.l),y:max(3,AR.y-g_.u),w:0,h:0};N.w=AR.x+AR.w-N.x;N.h=min(H-3,AR.y+AR.h+g_.d)-N.y;
 const cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,L=[];
 for(let y=N.y;y<N.y+N.h;y++)for(let x=N.x;x<N.x+N.w;x++){const edge=x===N.x||y===N.y||y===N.y+N.h-1||x===N.x+N.w-1,m=at(x,y),ring=m===HULL||m===GATE,inOld=x>AR.x+1&&x<AR.x+AR.w-2&&y>AR.y+1&&y<AR.y+AR.h-2;
  if(inOld&&!ring)continue; // what stands inside the old hall stays; its walls, wherever they run, come down
  const want=edge?HULL:0;if(m===want)continue;L.push({x,y,want,m0:m,h0:S.hp[y*W+x],t:hypot((x-cx)/(AR.w/2),(y-cy)/(AR.h/2))})}
 const lo=min(...L.map(q=>q.t),1),hi=max(...L.map(q=>q.t),lo+.01);for(const q of L)q.t=(q.t-lo)/(hi-lo)*g_.t;L.sort((a,b)=>a.t-b.t);
 Object.assign(AR,N);S.arBig=1;if(S.zone!=='halls'&&typeof HW==='object'){HW0=HW0||{...HW};Object.assign(HW,{x0:(AR.x+2)*T,x1:(AR.x+AR.w-2)*T,y0:(AR.y+2)*T,y1:(AR.y+AR.h-2)*T})} // the giants' own bounds open with the hall (not the Choir's, which sits in its pit)
 if(S.zone==='shaft'&&typeof HY==='object'){HY0=HY0||{...HY};Object.assign(HY,{x0:(AR.x+2)*T+26,x1:(AR.x+AR.w-2)*T-26,y0:(AR.y+2)*T+34,y1:(AR.y+AR.h-2)*T-18})} // the Row's bounds open with the hall
 S.arG={t:0,L,i:0};S.arL=L;fx.shake(8);snd('boom');snd('crash');toast('The hall opens round it','boss')}
{const st=step;step=function(dt,w){const r=st.apply(this,arguments),A=S.arG;if(!A||paused)return r;A.t+=dt;
 while(A.i<A.L.length&&A.L[A.i].t<=A.t){const q=A.L[A.i++],i=q.y*W+q.x,m=at(q.x,q.y);if(q.want===0){if(m>0)fx.tile(q.x,q.y,m,true);if(random()<.25)fx.dust(q.x*T+8,q.y*T+8,4);S.t[i]=0;S.hp[i]=0}else{S.t[i]=HULL;S.hp[i]=Infinity}lightMoved(q.x,q.y);redraw(q.x,q.y)}
 pathOld=mapOld=true;if(random()<dt*20)fx.shake(2.4);if(A.i>=A.L.length){S.arG=null;if(S.boss)doorTiles(1);fx.shake(5);snd('slam')}return r}}
