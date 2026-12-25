// ===== MAPS: how each stage is laid out. Three places, three ways of building them =====
// M is the drawing board: t = blocks, fl = floors, st = built things, lm = lamps, rooms = the areas machines are put in
function mapKit(){const t=Array(W*H).fill(ROCK),fl=Array(W*H).fill(0),held=new Uint8Array(W*H),in_=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
 const M={t,fl,st:[],lm:[],rooms:[],props:[],line:null,
  get:(x,y)=>in_(x,y)?t[y*W+x]:-1,set(x,y,m){if(in_(x,y))t[y*W+x]=m},each(x,y,w,h,f){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(in_(i,j))f(i,j,j*W+i)},
  fill(x,y,w,h,m){M.each(x,y,w,h,(i,j,n)=>t[n]=m)},pave(x,y,w,h,f){M.each(x,y,w,h,(i,j,n)=>{t[n]=0;fl[n]=f})},floor(x,y,w,h,f){M.each(x,y,w,h,(i,j,n)=>{if(!t[n])fl[n]=f})},
  hold(x,y,w,h){M.each(x,y,w,h,(i,j,n)=>held[n]=1)}, // nothing may be built here: a way through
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

// ---- 1. Relay Yards: open ground under a grey sky, freight trains that never left, and one that still runs ----
function layYards(M){const E_=56,edge=(x,y)=>min(x-2,E_-x,y-2,53-y);
 for(let y=2;y<54;y++)for(let x=2;x<=E_;x++)if(edge(x,y)>=rnd(x>>1,y>>1,S.id||7)*2.4)M.pave(x,y,1,1,FL.OPEN);
 M.pave(50,26,8,5,FL.OPEN);
 // two pairs of tracks. One of the four is the main line, right across the map and out at both ends
 const rows=[11,14,40,43],main=pick([1,2]);rows.forEach((y,i)=>{const run=i===main;for(let j=0;j<3;j++)M.each(run?0:4,y+j,run?E_+4:50,1,(a,b,n)=>{M.t[n]=0;M.fl[n]=5+j})});M.line={y:rows[main]+1};M.hold(0,rows[main],E_+4,3);
 const houses=[],house=(x,y,w,h,k,door)=>{const r=M.add(k,x,y,w,h,'house');M.room(r,PANEL,FL.ROOM);for(const[dx,dy,dw,dh]of door)M.pave(x+dx,y+dy,dw,dh,FL.ROOM);houses.push(r);return r};
 // the depot, then three signal houses: north of the tracks, south of them, and one in between
 house(DEP.x,DEP.y,DEP.w,DEP.h,'depot',[[DEP.w-1,3,1,4]]);
 const nx=pick([15,22,34]),sx=pick([14,26,36]),mx=pick([34,38]),my=pick([20,30]);
 house(nx,2,12,9,'valve',[[4,8,3,1]]);house(sx,46,12,8,'valve',[[5,0,3,1]]);house(mx,my,12,9,'valve',[[0,3,1,3],[11,3,1,3]]);
 M.hold(14,25,43,6);M.hold(nx+3,9,5,14);M.hold(sx+4,36,5,12); // ways through
 for(const r of houses.slice(1)){const{x,y,w,h}=r;M.put('cabinet',x+1,y+1);M.put('cabinet',x+w-3,y+1);M.put('desk',x+(random()<.5?1:w-4),y+h-2);if(random()<.6)M.put('locker',x+4,y+1);M.lm.push({k:'wall',x:x+floor(w/2),y})}
 M.lm.push({k:'wall',x:DEP.x+3,y:DEP.y},{k:'wall',x:DEP.x+8,y:DEP.y});
 for(const r of houses)M.shut(r);
 // rolling stock on the sidings
 rows.forEach((y,i)=>{if(i===main)return;M.put('buffer',4,y);M.put('buffer',53,y);let x=6+ri(0,3),n=0;while(x<48){const k=n===0&&random()<.6?'loco':pick(['boxcar','boxcar','tankcar','gondola']),w=BUILT[k].w;if(x+w<53&&M.put(k,x,y))x+=w+(random()<.6?0:ri(2,4));else x+=2;if(random()<.2)x+=ri(3,6);n++}});
 // platforms along the main line, where people waited
 const py=main===1?17:37;for(const[a,b]of[[17,30],[36,50]]){M.floor(a,py,b-a,2,FL.EDGE);for(let k=a+1;k<b-2;k+=ri(3,5))if(random()<.75)M.put(random()<.6?'seats':'cases',k,py+(main===1?1:0));M.mast(a,py);M.mast(b-1,py)}
 M.mat('word',ri(20,26),py,1,'0'+ri(1,4));M.mat('word',ri(38,44),py,1,'0'+ri(5,9));
 // a field of containers, stacked in lanes
 const cx=pick([17,18]),cy=main===1?31:19;for(let j=0;j<3;j++)for(let i=0;i<4;i++){if(random()<.18)continue;M.put(random()<.75?'crateL':'crateS',cx+i*4+(j%2),cy+j*3-(cy>30?0:1))}
 // power for the signals: transformers behind a fence, and pylons walking off east
 const fx_=pick([48,49]),fy=main===1?33:18;if(M.free(fx_,fy,7,6)){for(let i=0;i<7;i++){M.set(fx_+i,fy,FENCE);if(i<2||i>4)M.set(fx_+i,fy+5,FENCE)}for(let j=1;j<5;j++){M.set(fx_,fy+j,FENCE);M.set(fx_+6,fy+j,FENCE)}M.put('trafo',fx_+1,fy+1);M.put('trafo',fx_+4,fy+1)}
 let last=null;for(const x of[8,22,36,50]){const y=main===1?35:21;for(let g=0;g<12;g++){const X=x+ri(-2,2),Y=y+ri(-1,2);if(M.put('pylon',X,Y,1,1)){M.lm.push({k:'pylon',x:X,y:Y});last=1;break}}}
 // the open fields machines wander in
 const F=[[4,3,12,7],[28,3,12,7],[44,3,11,7],[17,17,15,8],[34,17,13,8],[5,34,14,6],[22,31,14,8],[42,33,13,6],[4,47,11,6],[30,47,12,6],[45,47,10,6]].filter(([x,y,w,h])=>!houses.some(q=>x<q.x+q.w&&q.x<x+w&&y<q.y+q.h&&q.y<y+h));
 for(const[x,y,w,h]of F)M.add('room',x,y,w,h,'field');
 for(const r of M.rooms.filter(r=>r.th==='field')){if(random()<.8)M.mast(r.x+ri(2,r.w-3),r.y+ri(1,2));M.some('sleepers',r,ri(0,2));M.some('spool',r,ri(0,1));M.some('lever',r,ri(0,1));if(random()<.5)M.some('crateS',r,1,1);const x=r.x+ri(1,r.w-4),y=r.y+ri(1,r.h-3);if(M.free(x,y,2,2)){for(let k=0;k<ri(2,4);k++)M.set(x+k%2,y+(k>>1),pick([CRATE,CRATE,TANK]))}M.loose(TANK,r,ri(0,2));if(random()<.4&&M.free(r.x+3,r.y+3,2,2))M.mat('oil',r.x+3,r.y+3)}
 for(let k=0;k<9;k++){const x=ri(6,50),y=pick([10,17,39,46]);if(M.free(x,y,1,1))M.put('lever',x,y)}
}
// ---- 2. Generator Halls: a few enormous rooms, side by side, full of machinery ----
function layHalls(M){const wall=2,cells=[],big=random()<.5,big2=random()<.5,cell=(x,y,w,h,k,th)=>{const r=M.add(k,x,y,w,h,th);M.room(r,PANEL,FL.ROOM);cells.push(r);return r};
 const dep=cell(DEP.x,DEP.y,DEP.w,DEP.h,'depot');
 const top=big?[[2,2,34,19],[37,2,19,19]]:[[2,2,19,19],[22,2,34,19]],bot=big2?[[2,35,34,19],[37,35,19,19]]:[[2,35,19,19],[22,35,34,19]],m1=[17,22,19,12],m2=[37,22,19,12];
 const small=['switch','flood','control'].sort(()=>random()-.5),R_=[];for(const[i,[x,y,w,h]]of[...top,...bot].entries())R_.push(cell(x,y,w,h,'room',w>30?'turbine':small[i>1?1:0]));const a=cell(...m1,'room',small[2]),b=cell(...m2,'room','works');
 // doors: every pair of rooms that share a wall
 const door=(x,y,w,h)=>{M.pave(x,y,w,h,FL.HALL);M.hold(x-(w<3?2:0),y-(h<3?2:0),w+(w<3?4:0),h+(h<3?4:0))};
 for(const p of cells)for(const q of cells){if(q.x>p.x&&q.x-(p.x+p.w)<=wall+2&&q.x-(p.x+p.w)>=-1){const y0=max(p.y,q.y)+2,y1=min(p.y+p.h,q.y+q.h)-5;if(y1>=y0)door(p.x+p.w-1,ri(y0,y1),q.x-p.x-p.w+2,3)}if(q.y>p.y&&q.y-(p.y+p.h)<=wall&&q.y-(p.y+p.h)>=-1){const x0=max(p.x,q.x)+2,x1=min(p.x+p.w,q.x+q.w)-6;if(x1>=x0){door(ri(x0,x0+floor((x1-x0)/2)),p.y+p.h-1,4,q.y-p.y-p.h+2);if(x1-x0>14)door(ri(x1-4,x1),p.y+p.h-1,4,q.y-p.y-p.h+2)}}}
 M.pave(55,26,3,5,FL.HALL);M.hold(48,26,10,5);
 for(const r of cells){const{x,y,w,h}=r;for(let k=0;k<(w>30?4:2);k++)M.lm.push({k:'wall',x:x+floor(w*(k+.5)/(w>30?4:2)),y});
  if(r.th==='turbine'){M.floor(x+2,y+2,w-4,2,FL.GRID);M.floor(x+2,y+h-4,w-4,2,FL.GRID);const n=h>16?3:2;for(let j=0;j<n;j++)for(let i=0;i<3;i++){const X=x+3+i*10+(j%2),Y=y+4+j*4;if(random()<.12){M.put('beam',X,Y);M.put('beam',X+3,Y+2);continue}M.put('turbine',X,Y,ri(0,9))}for(let k=0;k<2;k++)M.lm.push({k:'sky',x:x+ri(5,w-6),y:y+ri(4,h-5)});M.some('beam',r,2);M.some('duct',r,2);M.some('desk',{x,y:y+h-5,w,h:5},1)}
  else if(r.th==='switch'){for(let j=0;j<3;j++)for(let i=0;i<3;i++)if(random()<.85)M.put('trafo',x+3+i*5,y+3+j*(h>14?5:3));for(let i=2;i<w-2;i++)if(i%7<5&&M.free(x+i,y+h-6,1,1))M.set(x+i,y+h-6,FENCE);M.some('cabinet',{x,y,w,h:3},3);M.some('spool',r,2);M.some('duct',r,1)}
  else if(r.th==='flood'){M.floor(x+2,y+3,w-4,h-6,FL.WATER);const cy=y+floor(h/2)-1,cx=x+floor(w/2)-1;M.floor(x+1,cy,w-2,3,FL.GRID);M.floor(cx,y+1,3,h-2,FL.GRID);M.hold(x+1,cy,w-2,3);M.hold(cx,y+1,3,h-2);for(const[a,b]of[[x+3,y+4],[x+w-5,y+4],[x+3,y+h-6],[x+w-5,y+h-6]]){M.floor(a,b,2,2,FL.ROOM);M.put('pump',a,b)}M.some('trafo',{x,y,w,h:4},1);M.put('trafo',x+w-4,y+1);M.lm.push({k:'sky',x:cx+1,y:cy+1})}
  else if(r.th==='control'){const gx=x+3,gy=y+3,gw=w-6,gh=max(5,floor(h/2)-1);for(let i=0;i<gw;i++){if(M.free(gx+i,gy+gh,1,1)&&(i<gw/2-2||i>gw/2+1))M.set(gx+i,gy+gh,GLASS)}for(let j=0;j<gh;j++){if(M.free(gx,gy+j,1,1))M.set(gx,gy+j,GLASS);if(M.free(gx+gw-1,gy+j,1,1))M.set(gx+gw-1,gy+j,GLASS)}for(let i=0;i<3;i++)M.put('desk',gx+1+i*4,gy+1);for(let i=0;i<2;i++)M.put('desk',gx+2+i*5,gy+gh-2);M.some('cabinet',{x,y,w,h:3},4);M.some('locker',r,1);M.some('cases',r,2)}
  else if(r.th==='works'){M.some('pump',r,2);M.some('crateS',r,1);M.some('beam',r,1);M.some('duct',r,1);M.some('spool',r,1)}
  if(r.k==='room'){const q={x:x+1,y:y+1,w:w-2,h:h-2};M.loose(TANK,q,ri(1,3));for(let k=0;k<(w>30?3:1);k++){const X=ri(x+1,x+w-4),Y=ri(y+1,y+h-3);if(M.free(X,Y,2,2))for(let e=0;e<ri(2,4);e++)M.set(X+e%2,Y+(e>>1),CRATE)}if(random()<.6)M.mat('word',x+ri(2,w-6),y+h-4,1,'T'+ri(1,8));if(random()<.7)M.mat('drain',x+ri(2,w-3),y+ri(3,h-3))}
  for(let k=0;k<(w>30?3:1);k++){const L=ri(4,7),o=ri(1,max(1,w-L-1));for(let i=0;i<L;i++)if(M.get(x+o+i,y)===PANEL)M.set(x+o+i,y,PIPE)}}
 // breakers go in rooms that are far apart
 return R_}
// ---- 3. The Shaft: caves cut by a machine, split by heat, and something growing in them ----
function layShaft(M){const rooms=[{...DEP,k:'depot'}],cen=r=>midT(r);
 for(let n=0;n<700&&rooms.length<11;n++){const r={w:ri(11,18),h:ri(9,14),k:'room'};r.x=ri(2,56-r.w);r.y=ri(2,H-3-r.h);if(rooms.every(q=>r.x>q.x+q.w+1||q.x>r.x+r.w+1||r.y>q.y+q.h+1||q.y>r.y+r.h+1))rooms.push(r)}
 const open=new Uint8Array(W*H),hole=(x,y,a,b)=>{for(let j=ceil(y-b);j<=y+b;j++)for(let i=ceil(x-a);i<=x+a;i++)if(i>0&&j>0&&i<57&&j<H-1&&((i-x)/a)**2+((j-y)/b)**2<=1)open[j*W+i]=1};
 for(const r of rooms.slice(1)){const[x,y]=cen(r);hole(x,y,r.w/2-.6,r.h/2-.6);for(let k=0;k<4;k++){const a=random()*6.28;hole(x+cos(a)*r.w*.28,y+sin(a)*r.h*.28,rr(2,r.w*.3),rr(2,r.h*.32))}}
 // tunnels that wander on their way
 const link=(p,q,w=1.7)=>{let[x,y]=p;const[X,Y]=q;for(let g=0;g<160&&hypot(X-x,Y-y)>1.5;g++){const a=atan2(Y-y,X-x)+(random()-.5)*1.5;x+=cos(a)*1.2;y+=sin(a)*1.2;hole(x,y,w+random()*.6,w+random()*.5)}};
 const done=[rooms[0]],todo=rooms.slice(1),gd=(a,b)=>hypot(cen(a)[0]-cen(b)[0],cen(a)[1]-cen(b)[1]);while(todo.length){let best=1e9,A,B;for(const a of done)for(const b of todo){const d=gd(a,b);if(d<best){best=d;A=a;B=b}}link(cen(A),cen(B));done.push(B);todo.splice(todo.indexOf(B),1)}
 for(let k=0;k<3;k++){const a=pick(rooms),b=pick(rooms);if(a!==b)link(cen(a),cen(b),1.4)}
 const last=[...rooms].sort((a,b)=>hypot(cen(a)[0]-56,cen(a)[1]-28)-hypot(cen(b)[0]-56,cen(b)[1]-28))[0];link(cen(last),[55,28],2);
 for(let k=0;k<2;k++){const o=open.slice();for(let y=1;y<H-1;y++)for(let x=1;x<57;x++){let n=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)n+=o[(y+j)*W+x+i];open[y*W+x]=n>=5?1:n<=3?0:o[y*W+x]}}
 for(let i=0;i<W*H;i++)if(open[i]){M.t[i]=0;M.fl[i]=FL.CAVE}for(let i=0;i<W*H;i++)if(M.t[i]===ROCK&&random()<.035)M.t[i]=VEIN;
 M.rooms.push(...rooms);const D0=rooms[0];M.room(D0,PANEL,FL.ROOM);link_door(M,D0);M.lm.push({k:'wall',x:D0.x+3,y:D0.y},{k:'wall',x:D0.x+8,y:D0.y});M.pave(53,26,5,5,FL.CAVE);M.hold(50,26,8,5);
 const th=['drill','nest','lava','bunks','sort','nest','lava','ore','sort','ore'].slice(0,rooms.length-1).sort(()=>random()-.5);
 rooms.slice(1).forEach((r,i)=>{r.th=th[i];const{x,y,w,h}=r,[cx,cy]=cen(r);M.hold(cx-1,cy-1,3,3);
  if(r.th==='drill'){for(let g=0;g<30;g++)if(M.put('drill',ri(x+1,x+w-6),ri(y+1,y+h-4)))break;M.some('cart',r,3);M.mast(x+2,cy);M.some('rib_',r,2)}
  else if(r.th==='nest'){for(let g=0;g<3;g++){let X=ri(x+2,x+w-3),Y=ri(y+2,y+h-3);for(let k=0;k<26;k++){if(M.get(X,Y)===0&&M.fl[Y*W+X]===FL.CAVE)M.fl[Y*W+X]=FL.GROW;X=clamp(X+ri(-1,1),x+1,x+w-2);Y=clamp(Y+ri(-1,1),y+1,y+h-2)}}
   for(let k=0;k<2;k++)M.some('pods',r,1);M.some('pod',r,4);for(const s of M.st)if((s.k==='pods'||s.k==='pod')&&s.x>=x&&s.x<x+w&&s.y>=y&&s.y<y+h&&!s.l){s.l=1;M.lm.push({k:'pod',x:s.x+(s.k==='pods'?.5:0),y:s.y+(s.k==='pods'?.6:0),wx:s.x,wy:s.y})}}
  else if(r.th==='lava')crack(M,x+1,ri(y+2,y+h-3),w,random()<.5?.35:-.35);
  else if(r.th==='bunks'){M.each(x+2,y+2,w-4,h-4,(i,j,n)=>{if(!M.t[n])M.fl[n]=FL.ROOM});for(let i=0;i<3;i++)for(let j=0;j<2;j++)M.put('bunk',x+3+i*4,y+3+j*(h-7));M.some('locker',{x,y,w,h:4},2);M.mat('boots',cx-3,cy-1,ri(0,9));M.mat('tally',cx+2,cy-2,ri(0,9));M.lm.push({k:'tube',x:cx,y:cy-2});M.some('cases',r,2)}
  else if(r.th==='sort'){const v=random()<.5,L=w-5,f=13+(random()<.5?0:1);if(M.free(x+3,cy-2,L,2)){M.floor(x+3,cy-2,L,2,f)}if(M.free(x+3,cy+2,L,2))M.floor(x+3,cy+2,L,2,27-f);M.some('crusher',r,1);M.some('cart',r,2);M.mast(x+w-3,cy)}
  else{M.some('cart',r,2);M.some('rib_',r,2);M.mast(cx,y+2);M.each(x,y,w,h,(i,j,n)=>{if(M.t[n]===ROCK&&random()<.22)M.t[n]=VEIN})}
  M.loose(TANK,r,ri(0,2));M.loose(CRATE,r,ri(0,3));if(random()<.4)M.some('rib_',r,1)});
}
// the depot is steel, everything round it is rock: open its wall wherever a tunnel comes in
function link_door(M,r){const[cx,cy]=midT(r),w=r.w,h=r.h,tries=[[r.x+w-1,cy-1,1,3,1,0],[cx-1,r.y,3,1,0,-1],[cx-1,r.y+h-1,3,1,0,1]];let any=0;for(const[x,y,a,b,dx,dy]of tries){let hit=0;for(let k=1;k<9&&!hit;k++)for(let i=0;i<max(a,b);i++)if(M.get(x+(a>1?i:0)+dx*k,y+(b>1?i:0)+dy*k)===0)hit=k;if(hit&&(!any||hit<4)){any=1;M.pave(x,y,a,b,FL.ROOM);for(let k=1;k<=hit;k++)M.pave(x+dx*k,y+dy*k,a,b,FL.CAVE)}}
 if(!any)M.pave(r.x+w-1,cy-1,6,3,FL.CAVE)}
// a split in the floor with fire in it, one or two tiles wide, with steel plates over it where people crossed
function crack(M,x,y,L,s){let Y=y;const P_=[];for(let i=0;i<L;i++){Y+=s*random()+(random()-.5)*.9;const n=1+(random()<.55);for(let j=0;j<n;j++){const a=x+i,b=round(Y)+j;if(M.get(a,b)===0&&M.fl[b*W+a]===FL.CAVE){M.fl[b*W+a]=FL.LAVA;if(!j)P_.push([a,b])}}}
 const c=P_[floor(P_.length*rr(.35,.65))];if(c)for(let i=0;i<2;i++)for(let j=-1;j<2;j++){const n=(c[1]+j)*W+c[0]+i;if(!M.t[n]&&M.fl[n])M.fl[n]=FL.HALL}if(c)M.mat('plates',c[0],c[1]-1,0);
 P_.forEach(([a,b],i)=>{if(i%4===1)M.lm.push({k:'lava',x:a,y:b})})}

const LAYOUTS=[layYards,layHalls,layShaft];
// Can you walk there? Fills outwards from a tile over open floor
function flood(M,x,y){const on=new Uint8Array(W*H),q=[y*W+x];on[q[0]]=1;for(let a=0;a<q.length;a++){const c=q[a],X=c%W,Y=(c-X)/W;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=X+i,v=Y+j,n=v*W+u;if(u<0||v<0||u>=W||v>=H||on[n]||M.t[n]&&M.t[n]!==GATE)continue;on[n]=1;q.push(n)}}return on}
// and if not, a way is cut through whatever is in between
function openWay(M,x,y,sx,sy){const on=flood(M,sx,sy);if(on[y*W+x])return;let best=1e9,A=null;for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++)if(on[j*W+i]){const d=abs(i-x)+abs(j-y);if(d<best){best=d;A=[i,j]}}if(!A)return;let[a,b]=[x,y];const cut_=()=>{for(let j=0;j<2;j++)for(let i=0;i<2;i++){const n=(b+j)*W+a+i;if(M.t[n]&&M.t[n]!==HULL&&M.t[n]!==GATE){M.t[n]=0;if(!M.fl[n])M.fl[n]=S.zone===2?FL.CAVE:FL.HALL}}};while(a!==A[0]){cut_();a+=Math.sign(A[0]-a)}while(b!==A[1]){cut_();b+=Math.sign(A[1]-b)}cut_()}
