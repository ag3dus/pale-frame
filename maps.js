// ===== MAPS: the drawing board every stage is built on. The stages themselves are in levels.js =====
// M is the drawing board: t = blocks, fl = floors, st = built things, lm = lamps, rooms = the areas machines are put in
function mapKit(){const t=Array(W*H).fill(ROCK),fl=Array(W*H).fill(0),held=new Uint8Array(W*H),in_=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
 const M={t,fl,st:[],lm:[],rooms:[],props:[],line:null,
  get:(x,y)=>in_(x,y)?t[y*W+x]:-1,set(x,y,m){if(in_(x,y))t[y*W+x]=m},each(x,y,w,h,f){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(in_(i,j))f(i,j,j*W+i)},
  fill(x,y,w,h,m){M.each(x,y,w,h,(i,j,n)=>t[n]=m)},pave(x,y,w,h,f){M.each(x,y,w,h,(i,j,n)=>{t[n]=0;fl[n]=f})},floor(x,y,w,h,f){M.each(x,y,w,h,(i,j,n)=>{if(!t[n])fl[n]=f})},
  hold(x,y,w,h){M.each(x,y,w,h,(i,j,n)=>held[n]=1)}, // nothing may be built here: a way through
  un(n){held[n]=0},
  free(x,y,w,h,pad=0){for(let j=y-pad;j<y+h+pad;j++)for(let i=x-pad;i<x+w+pad;i++){if(!in_(i,j))return false;const n=j*W+i;if(t[n]||held[n]&&i>=x&&j>=y&&i<x+w&&j<y+h||[FL.LAVA,FL.WATER].includes(fl[n])||fl[n]>=13&&fl[n]<=16)return false}return true},
  put(k,x,y,v=ri(0,9),pad=0){const b=BUILT[k];if(!M.free(x,y,b.w,b.h,pad))return false;M.fill(x,y,b.w,b.h,b.m);M.st.push({k,x,y,v});return true},
  mat(k,x,y,v=ri(0,9),s){M.st.push({k,x,y,v,...(s?{t:s}:{})})},
  // try to put n of something inside an area
  some(k,r,n,pad=0,v){let got=0;for(let g=0;g<n*14&&got<n;g++){const b=BUILT[k],x=ri(r.x+1,r.x+r.w-b.w-1),y=ri(r.y+1,r.y+r.h-b.h-1);if(M.put(k,x,y,v??ri(0,9),pad))got++}return got},
  loose(m,r,n){for(let g=0;g<n*8&&n>0;g++){const x=ri(r.x+1,r.x+r.w-2),y=ri(r.y+1,r.y+r.h-2);if(M.free(x,y,1,1)){M.set(x,y,m);n--}}},
  room(r,m,f){M.fill(r.x,r.y,r.w,r.h,m);M.each(r.x,r.y,r.w,r.h,(i,j,n)=>fl[n]=f);M.fill(r.x+1,r.y+1,r.w-2,r.h-2,0);return r},shut(r){M.each(r.x,r.y,r.w,r.h,(i,j,n)=>held[n]=1)},
  mast(x,y){if(M.put('mast',x,y))M.lm.push({k:'mast',x,y})},
  add(k,x,y,w,h,th){const r={x,y,w,h,k,...(th?{th}:{})};M.rooms.push(r);return r}};return M}
const midT=r=>[floor(r.x+r.w/2),floor(r.y+r.h/2)];

// Can you walk there? Fills outwards from a tile over open floor
function flood(M,x,y){const on=new Uint8Array(W*H),q=[y*W+x];on[q[0]]=1;for(let a=0;a<q.length;a++){const c=q[a],X=c%W,Y=(c-X)/W;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=X+i,v=Y+j,n=v*W+u;if(u<0||v<0||u>=W||v>=H||on[n]||M.t[n]&&M.t[n]!==GATE)continue;on[n]=1;q.push(n)}}return on}
// and if not, a way is cut through whatever is in between
function openWay(M,x,y,sx,sy){const on=flood(M,sx,sy);if(on[y*W+x])return;let best=1e9,A=null;for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++)if(on[j*W+i]){const d=abs(i-x)+abs(j-y);if(d<best){best=d;A=[i,j]}}if(!A)return;let[a,b]=[x,y];const cut_=()=>{for(let j=0;j<2;j++)for(let i=0;i<2;i++){const n=(b+j)*W+a+i;if(M.t[n]&&M.t[n]!==HULL&&M.t[n]!==GATE){M.t[n]=0;if(!M.fl[n])M.fl[n]=S.zone===2?FL.CAVE:S.zone===3?FL.LOT:FL.HALL}}};while(a!==A[0]){cut_();a+=Math.sign(A[0]-a)}while(b!==A[1]){cut_();b+=Math.sign(A[1]-b)}cut_()}
