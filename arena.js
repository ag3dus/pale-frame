// ===== THE HALL OPENS UP: when a giant comes down, the walls of the arena are thrown back and the floor grows round it, so there is room to fight something that size. Loaded after conductor.js =====
// grow = tiles the hall opens to the left, up and down (its right side is the edge of the map), t = seconds it takes
const ARENA_GROW={l:6,u:4,d:4,t:1.3},AR0={...AR};
{const bz=buildZone;buildZone=function(){Object.assign(AR,AR0);S.arBig=0;S.arG=null;return bz.apply(this,arguments)}}
{const gc=giantComes;giantComes=function(k){const G=gc.apply(this,arguments);if(!S.arBig&&S.zone!==TOWN)arenaGrow();return G}}
function arenaGrow(){const g_=ARENA_GROW,N={x:max(3,AR.x-g_.l),y:max(3,AR.y-g_.u),w:0,h:0};N.w=AR.x+AR.w-N.x;N.h=min(H-3,AR.y+AR.h+g_.d)-N.y;
 const cx=AR.x+AR.w/2,cy=AR.y+AR.h/2,L=[];
 for(let y=N.y;y<N.y+N.h;y++)for(let x=N.x;x<N.x+N.w;x++){const edge=x===N.x||y===N.y||y===N.y+N.h-1||x===N.x+N.w-1,inOld=x>AR.x&&x<AR.x+AR.w-1&&y>AR.y&&y<AR.y+AR.h-1;if(inOld)continue;
  const want=edge?HULL:0;if(at(x,y)===want)continue;L.push({x,y,want,t:hypot((x-cx)/(AR.w/2),(y-cy)/(AR.h/2))})}
 const lo=min(...L.map(q=>q.t),1),hi=max(...L.map(q=>q.t),lo+.01);for(const q of L)q.t=(q.t-lo)/(hi-lo)*g_.t;L.sort((a,b)=>a.t-b.t);
 Object.assign(AR,N);S.arBig=1;S.arG={t:0,L,i:0};fx.shake(8);snd('boom');snd('crash');toast('The hall opens round it','boss')}
{const st=step;step=function(dt,w){const r=st.apply(this,arguments),A=S.arG;if(!A||paused)return r;A.t+=dt;
 while(A.i<A.L.length&&A.L[A.i].t<=A.t){const q=A.L[A.i++],i=q.y*W+q.x,m=at(q.x,q.y);if(q.want===0){if(m>0)fx.tile(q.x,q.y,m,true);if(random()<.25)fx.dust(q.x*T+8,q.y*T+8,4);S.t[i]=0;S.hp[i]=0}else{S.t[i]=HULL;S.hp[i]=Infinity}lightMoved(q.x,q.y);redraw(q.x,q.y)}
 pathOld=mapOld=true;if(random()<dt*20)fx.shake(2.4);if(A.i>=A.L.length){S.arG=null;if(S.boss)doorTiles(1);fx.shake(5);snd('slam')}return r}}
