// ===== LEVELS: each stage is one long way from the depot to the yellow door. Nothing on it has to be switched on: you get there or you don't =====
// It goes: a narrow way in, a place where something happens, ground to roam with rooms off to the side, a wide open floor full of machines, a last narrow way, the door.
// M.beats = those places in order, with their names. M.want = where the things worth finding lie
const HALF=H/2,END={x:AR.x-12,y:HALF-5,w:10,h:10};                       // the last shelter, right in front of the door
function levelKit(M){M.beats=[];M.want=[];
 M.beat=(k,n,x,y,w,h,o)=>{const b={k,n,x,y,w,h,...o};M.beats.push(b);return b};
 M.find=(k,x,y)=>M.want.push({k,x,y});
 // a way through, w wide, from corner to corner. Nothing gets built on it
 M.lane=(P,w,f)=>{for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i],x=min(a,c)-(w>>1),y=min(b,d)-(w>>1),X=abs(a-c)+w,Y=abs(b-d)+w;M.each(x,y,X,Y,(i,j,n)=>{if(M.t[n]!==HULL){M.t[n]=0;if(!M.fl[n]||M.fl[n]===FL.ROOM&&f!==FL.ROOM)M.fl[n]=f}});M.hold(x,y,X,Y)}};
 // open ground with a ragged edge
 M.rough=(x,y,w,h,f,amp=2.4)=>M.each(x,y,w,h,(i,j,n)=>{if(min(i-x,x+w-1-i,j-y,y+h-1-j)>=rnd(i>>1,j>>1,x+y)*amp){M.t[n]=0;M.fl[n]=f}});
 M.box=(k,x,y,w,h,th,f=FL.ROOM,m=PANEL)=>{const r=M.add(k,x,y,w,h,th);M.room(r,m,f);return r};
 M.wallLamps=(r,n)=>{for(let k=0;k<n;k++)M.lm.push({k:'wall',x:r.x+floor(r.w*(k+.5)/n),y:r.y})};
 // a shelter: four walls, light, a depot. doors = [x, y, w, h] in its own tiles
 M.shelter=(r,doors)=>{const q=M.box('depot',r.x,r.y,r.w,r.h,'house');for(const[x,y,w,h]of doors)M.pave(r.x+x,r.y+y,w,h,FL.ROOM);M.shut(q);M.lm.push({k:'wall',x:r.x+2,y:r.y},{k:'wall',x:r.x+r.w-3,y:r.y});return q};
 return M}

// ---- 1. Relay Yards ----
function layYards(M){levelKit(M);const O=FL.OPEN;
 M.shelter(DEP,[[DEP.w-1,3,1,4]]);
 // the sidings: two lines of parked freight with a lane between them
 M.beat('hall','The Sidings',15,26,32,13);M.rough(14,26,36,13,O,1.6);M.lane([[14,HALF],[17,HALF]],4,O);M.add('hall',16,29,28,7,'lane');
 for(const y of[27,35])M.each(16,y,31,3,(i,j,n)=>{M.t[n]=0;M.fl[n]=FL.RAIL+j-y});
 const gapN=pick([24,30]),gapS=pick([22,34]);for(const[y,g]of[[27,gapN],[35,gapS]]){let x=16;while(x<45){if(x>=g&&x<g+3){x=g+3;continue}const k=pick(['boxcar','boxcar','gondola','tankcar','boxcar']),w=BUILT[k].w;if(x<g&&x+w>g||x+w>47){x++;continue}M.put(k,x,y+(y>30?1:0));x+=w}}
 M.hold(15,29,34,6);
 // a pocket behind each line
 M.rough(gapN-4,15,12,13,O,1.6);M.lane([[gapN+1,29],[gapN+1,22]],3,O);const pN=M.add('side',gapN-3,16,10,9,'field');M.put('crateL',gapN+3,17);M.put('crateS',gapN-2,18);M.mast(gapN+4,20);
 M.rough(gapS-5,37,14,13,O,1.6);M.lane([[gapS+1,36],[gapS+1,41]],3,O);const h0=M.box('side',gapS-3,41,10,8,'house');M.pave(gapS,41,3,1,FL.ROOM);M.put('desk',gapS-2,47);M.put('locker',gapS+4,42);M.wallLamps(h0,1);M.shut(h0);M.find('chest',gapN+1,18);M.find('keep',gapS+4,45);
 // ground to roam: the yard itself, and the main line across the top of it
 const X=50,Y=6;M.beat('roam','Marshalling Yard',X,Y,36,52);M.rough(X-2,Y,38,53,O);M.lane([[44,32],[54,32]],5,O);
 M.each(X-6,13,86,3,(i,j,n)=>{M.t[n]=0;M.fl[n]=FL.RAIL+j-13});M.hold(X-6,13,86,3);M.line={y:14,a:X-7,b:X+80};
 const houses=[];const house=(x,y,w,h,doors)=>{const r=M.box('side',x,y,w,h,'house');for(const[a,b,c,d]of doors)M.pave(x+a,y+b,c,d,FL.ROOM);houses.push(r);M.put('cabinet',x+1,y+1);M.put('desk',x+w-4,y+h-2);if(random()<.6)M.put('locker',x+4,y+1);M.wallLamps(r,1);M.shut(r);return r};
 const a=house(X+3,20,11,8,[[4,7,3,1]]),b=house(X+22,pick([26,30]),11,9,[[0,3,1,3],[4,8,3,1]]);M.find('keep',a.x+2,a.y+4);M.find('plate',b.x+7,b.y+4);
 // the engine shed at the bottom of the yard, and what sleeps in it
 const shed=M.box('den',X+12,46,22,12,'shed');M.pave(X+20,46,6,1,FL.ROOM);M.hold(X+18,47,10,3);M.wallLamps(shed,3);for(const x of[X+13,X+28])M.put('loco',x,54);M.put('spool',X+14,48);M.put('pump',X+31,49);M.mat('oil',X+22,52);M.mat('word',X+18,55,1,'09');M.find('cache',X+23,55);M.find('keep',X+31,52);
 for(let j=0;j<3;j++)for(let i=0;i<4;i++)if(random()<.82)M.put(random()<.7?'crateL':'crateS',X+3+i*4+(j%2),33+j*4);
 const F=[[X+1,7,34,5],[X+16,18,12,7],[X+17,33,14,11],[X+1,30,14,14],[X+1,47,10,9]];for(const[x,y,w,h]of F)M.add('room',x,y,w,h,'field');
 M.lane([[54,32],[70,32],[70,17]],4,O);M.lane([[70,32],[70,46]],4,O);
 for(const[x,y]of[[X+30,19],[X+2,44],[X+14,30],[X+30,42]])M.mast(x,y);for(const[x,y]of[[X+6,9],[X+18,8],[X+31,9]])if(M.put('pylon',x,y,1,1))M.lm.push({k:'pylon',x,y});
 for(const r of M.rooms.filter(r=>r.k==='room')){M.some('sleepers',r,2);M.some('spool',r,1);M.some('lever',r,1);M.loose(TANK,r,ri(0,2));const x=r.x+ri(1,r.w-4),y=r.y+ri(1,r.h-3);if(M.free(x,y,2,2))for(let k=0;k<3;k++)M.set(x+k%2,y+(k>>1),CRATE)}
 // SETPIECE. The Cut: walls of slag on both sides, rails in the middle, and the one train that still runs. The niches are the only place it does not reach
 const c0=X+36,c1=X+76;M.beat('set','The Cut',c0,11,c1-c0,7,{ev:'train'});M.pave(c0-2,12,c1-c0+4,1,O);M.pave(c0-2,16,c1-c0+4,1,O);M.hold(c0-2,12,c1-c0+4,5);M.add('hall',c0+4,12,c1-c0-8,5,'cut');
 for(let i=0,x=c0+3;x<c1-3;i++,x+=6){const up=i%2;M.pave(x,up?9:17,4,3,O);M.hold(x,up?9:17,4,3);if(i%2)M.lm.push({k:'mast',x,y:9}),M.put('mast',x,9);if(i===2)M.find('keep',x+3,19);if(i===5)M.find('chest',x+2,9);if(i===4)M.put('cases',x,19)}
 // out of the cut and back along a siding, past the box where somebody used to work the signals
 M.lane([[c1,14],[c1+3,14],[c1+3,23],[c0+17,23]],5,O);M.beat('hall','The Siding',c0+21,20,27,6);M.add('hall',c0+22,21,16,5,'lane');M.rough(c0+23,25,10,4,O,1);M.put('gondola',c0+24,26);M.put('crateS',c0+30,26);for(const[x,y]of[[c0+18,21],[c0+33,25],[c1+1,17]]){M.un(y*W+x);M.mast(x,y)}
 const sig=house(c1+6,16,9,8,[[0,3,1,3]]);M.lane([[c1+3,19],[c1+6,19]],3,O);M.find('keep',sig.x+6,sig.y+4);
 // SETPIECE. The Stacks: rows of freight you have to wind through, and a crane on two rails that is still loading. Below its rails there is a quiet corner
 const kx=88,ky=26,kw=19,kh=22;M.beat('set','The Stacks',kx,ky,kw,kh,{ev:'crane'});M.pave(kx,21,kw,ky-21,O);M.pave(kx,ky,kw,kh,FL.EDGE);M.rough(kx,ky+kh,kw,11,O,1.6);M.pave(kx+1,ky+kh,kw-2,2,O);M.crane={x:kx,y:ky,w:kw,h:kh};
 for(const x of[kx,kx+kw-1])M.fill(x,ky,1,kh,CONC);
 for(const[i,left]of[[0,1],[1,0],[2,1]]){const y=ky+1+i*9;M.hold(kx+(left?1:kw-6),y-1,5,5);for(let j=0;j<5;j++){if(j===(left?0:4))continue;const x=kx+2+j*3;random()<.6?M.put('stackL',x,y):M.put('crateL',x,y+1)}for(const j of left?[kx+kw-2]:[kx+1])M.fill(j,y+1,1,2,CRATE);M.lm.push({k:'wall',x:kx+(left?12:6),y:y+2})}
 for(const y of[ky+4,ky+13]){M.add('room',kx+1,y,kw-2,6,'field');for(let g=0,n=0;g<30&&n<2;g++){const x=kx+ri(3,kw-7);if(M.put('crateL',x,y+ri(1,3),ri(0,9),1))n++}M.loose(TANK,{x:kx,y,w:kw,h:6},1)}
 M.add('side',kx+1,ky+kh,kw-2,9,'field');M.hold(kx+8,ky+kh,11,6);M.mast(kx+3,ky+kh+2);M.mast(kx+15,ky+kh+8);M.some('crateS',{x:kx,y:ky+kh+4,w:kw,h:6},2);M.put('spool',kx+7,ky+kh+7);M.find('chest',kx+3,ky+kh+7);M.find('keep',kx+15,ky+16);
 // plate in the ground between the parts of the way that run past each other, or one swing at a wall skips half of it
 M.fill(kx-1,20,1,H-20,HULL);M.fill(kx,20,c1-kx,1,HULL);M.fill(kx+kw,29,28,1,HULL);
 // a shelter, and the turntable
 M.lane([[kx+kw-3,ky+kh+3],[kx+kw+3,ky+kh+3]],4,O);const s2={x:kx+kw+1,y:ky+kh-1,w:9,h:9};M.shelter(s2,[[0,3,1,4],[8,3,1,4]]);
 const ax=END.x-40,ay=27,aw=38,ah=33;M.beat('arena','The Turntable',ax,ay+3,aw,ah-3);M.rough(ax,ay+3,aw,ah-3,O,2);M.lane([[s2.x+8,ky+kh+3],[ax+5,ky+kh+3]],4,O);
 const mx=ax+floor(aw/2),my=ay+18;M.mat('ring',mx-6,my-6,0);M.each(mx-9,my,19,3,(i,j,n)=>{if(!M.t[n]&&(i<mx-6||i>mx+5))M.fl[n]=FL.RAIL+j-my});M.put('loco',mx-3,my);M.hold(mx-8,my-8,17,17);
 const E1=M.add('arena',ax+2,ay+5,aw-4,ah-7,'yard');for(const[x,y]of[[ax+3,ay+7],[ax+aw-9,ay+6],[ax+4,ay+ah-6],[ax+aw-9,ay+ah-6]])M.put('tankcar',x,y);for(const[x,y]of[[ax+4,my-4],[ax+aw-6,my+5],[mx-1,ay+6],[mx+2,ay+ah-5]])M.put('crateL',x,y);for(const[x,y]of[[mx-10,my-8],[mx+9,my-8],[mx-10,my+8],[mx+9,my+8]])M.mast(x,y);M.find('cache',mx,my+5);M.find('plate',ax+3,ay+ah-9);
 // the last platform, and the door
 M.beat('hall','Platform Nine',END.x-6,END.y,18,10);M.lane([[ax+aw-4,HALF],[END.x+2,HALF]],5,O);M.shelter(END,[[0,3,1,4],[END.w-1,3,1,4]]);M.lane([[END.x+END.w-1,HALF],[AR.x-1,HALF]],4,O);
 M.each(1,1,W-2,H-2,(i,j,n)=>{if(M.t[n]===ROCK&&random()<.012)M.t[n]=VEIN})}

// ---- 2. Generator Halls: everything has walls ----
function layHalls(M){levelKit(M);const R=FL.ROOM,HL=FL.HALL,door=(x,y,w,h)=>{M.pave(x,y,w,h,HL);M.hold(x-(w<3?2:0),y-(h<3?2:0),w+(w<3?4:0),h+(h<3?4:0))};
 M.shelter(DEP,[[DEP.w-1,3,1,4]]);
 // the cable way: a long passage under the gallery. Through the glass you see what is coming
 M.beat('hall','The Cable Way',14,28,34,9);const cw=M.box('hall',14,28,34,9,'cable');door(14,30,1,4);M.floor(15,31,32,3,FL.GRID);M.hold(15,31,32,3);M.wallLamps(cw,4);for(let x=17;x<46;x+=5)M.put(random()<.6?'cabinet':'duct',x,29);for(let x=18;x<46;x+=6)M.put(pick(['spool','crateS','pump']),x,34);
 for(const[o,L]of[[4,6],[14,7],[25,6]])for(let i=0;i<L;i++)M.set(14+o+i,28,PIPE);
 const nook=M.box('side',22,37,12,9,'store');door(26,36,3,2);M.some('locker',nook,2);M.some('crateS',nook,1);M.find('keep',31,43);M.find('chest',24,41);M.wallLamps(nook,1);
 // SETPIECE. The gallery: two rows of turbines as big as houses. Half way along, the lights go out
 M.beat('set','Turbine Gallery',22,4,58,22,{ev:'dark',at:46});const g_=M.box('hall',22,4,58,22,'gallery');door(42,25,5,4);M.floor(24,14,54,3,FL.GRID);M.hold(23,13,56,5);M.hold(41,17,7,8);M.wallLamps(g_,6);
 for(let i=0;i<6;i++){M.put('turbine',25+i*9,6,i);M.put('turbine',25+i*9,10,i+3);if(i!==1&&i!==2)M.put('turbine',25+i*9,20,i+5)}for(const x of[30,48,66])M.lm.push({k:'sky',x,y:15});M.some('beam',{x:23,y:17,w:55,h:7},3);M.find('keep',24,23);
 // ground to roam: three by three rooms, and a big one underneath
 const X=80;M.beat('roam','Switching Floor',X,3,37,58);const cols=[[X,12],[X+12,12],[X+24,13]],rows=[[4,13],[17,13],[30,12]],th=['switch','control','store','flood','works','switch','works','control','store'].sort(()=>random()-.5),C=[];
 rows.forEach(([y,h],j)=>cols.forEach(([x,w],i)=>{const r=M.box(j===1&&i===1?'room':random()<.45?'side':'room',x,y,w,h,th[j*3+i]);C.push(r)}));
 cols.forEach(([x,w],i)=>rows.forEach(([y,h],j)=>{if(i<2&&(j!==1||random()<.8||1))door(x+w-1,y+4+ri(0,2),2,3);if(j<2&&(i===1||random()<.6))door(x+3+ri(0,3),y+h-1,4,2)}));door(X-2,13,3,4);
 const den=M.box('den',X+2,43,28,17,'works');door(X+13,41,5,3);M.wallLamps(den,3);M.floor(X+6,47,20,9,FL.GRID);for(const[x,y]of[[X+4,45],[X+23,45],[X+4,55],[X+23,55]])M.put('pump',x,y);M.put('turbine',X+11,56,3);M.hold(X+9,46,14,9);M.find('cache',X+16,54);M.find('plate',X+27,51);
 for(const r of C){const{x,y,w,h}=r;M.wallLamps(r,1);
  if(r.th==='switch'){for(let i=0;i<2;i++)for(let j=0;j<2;j++)M.put('trafo',x+2+i*5,y+2+j*5);M.some('cabinet',{x,y,w,h:3},1)}
  else if(r.th==='control'){for(let i=0;i<w-4;i++)if(i%5<3&&M.free(x+2+i,y+6,1,1))M.set(x+2+i,y+6,GLASS);M.put('desk',x+2,y+3);M.put('desk',x+6,y+3);M.some('cabinet',{x,y,w,h:3},2);M.some('cases',r,2)}
  else if(r.th==='flood'){M.floor(x+2,y+2,w-4,h-4,FL.WATER);M.floor(x+floor(w/2)-1,y+1,3,h-2,FL.GRID);M.put('pump',x+2,y+2);M.put('trafo',x+w-4,y+1)}
  else if(r.th==='store'){M.some('crateL',r,2);M.some('crateS',r,2);M.some('locker',r,1);M.loose(CRATE,r,3)}
  else{M.some('pump',r,1);M.some('beam',r,2);M.some('spool',r,1)}
  M.loose(TANK,r,ri(0,2));if(random()<.5)M.mat('word',x+ri(2,w-6),y+h-4,1,'T'+ri(1,8))}
 const far=C.filter(r=>r.k==='side').sort(()=>random()-.5);far.slice(0,3).forEach((r,i)=>M.find(i<2?'keep':'chest',...midT(r)));
 // SETPIECE. The spillway: catwalks over standing water, and a cable that keeps falling into it
 const sx=X+37,sy=40;M.beat('set','The Spillway',sx,sy,26,21,{ev:'spill'});const sp=M.box('hall',sx,sy,26,21,'spill');door(X+29,49,9,3);M.floor(sx+2,sy+2,22,17,FL.WATER);
 for(const[a,b,c,d]of[[1,9,8,3],[7,3,3,16],[7,3,12,3],[16,3,3,12],[12,12,7,3],[21,2,4,17],[17,8,6,3]])M.floor(sx+a,sy+b,c,d,FL.GRID);M.hold(sx+1,sy+1,24,19);M.wallLamps(sp,3);M.find('keep',sx+13,sy+13);M.lm.push({k:'sky',x:sx+12,y:sy+9});
 M.put('trafo',sx+3,sy+3);M.put('trafo',sx+12,sy+16);
 // a shelter, and the rotor floor
 const s2={x:sx+14,y:29,w:11,h:9};M.shelter(s2,[[4,8,4,1],[3,0,4,1]]);door(s2.x+4,37,4,5);
 const ax=X+38,aw=END.x-ax-1,ah=24;M.beat('arena','The Rotor Floor',ax,3,aw,ah);const A=M.box('arena',ax,3,aw,ah,'rotor');door(s2.x+3,26,4,4);M.wallLamps(A,5);const mx=ax+floor(aw/2),my=15;M.mat('ring',mx-6,my-6,0);M.floor(ax+2,5,aw-4,2,FL.GRID);M.floor(ax+2,23,aw-4,2,FL.GRID);M.put('pump',mx-1,my-1);M.hold(mx-7,my-7,15,15);
 for(const[x,y]of[[ax+3,8],[ax+aw-11,8],[ax+3,18],[ax+aw-11,18]])M.put('turbine',x,y,ri(0,9));M.some('beam',A,3);M.loose(TANK,A,4);for(const x of[mx-9,mx+9])M.lm.push({k:'sky',x,y:my});M.find('cache',mx,my+3);M.find('plate',ax+2,21);
 // down to the door
 M.beat('hall','Outfall',END.x-10,26,20,12);const o_=M.box('hall',END.x-9,26,10,12,'cable');door(END.x-6,26,4,1);door(END.x-1,30,2,4);M.wallLamps(o_,1);M.put('locker',END.x-8,35);M.put('cases',END.x-8,34);M.shelter(END,[[0,3,1,4],[END.w-1,3,1,4]]);M.lane([[END.x+END.w-1,HALF],[AR.x-1,HALF]],4,HL);
}

// ---- 3. The Shaft: nothing in it is straight ----
function layShaft(M){levelKit(M);const open=new Uint8Array(W*H),CV=FL.CAVE,
 hole=(x,y,a,b)=>{for(let j=ceil(y-b);j<=y+b;j++)for(let i=ceil(x-a);i<=x+a;i++)if(i>1&&j>1&&i<AR.x-2&&j<H-2&&((i-x)/a)**2+((j-y)/b)**2<=1)open[j*W+i]=1},
 cave=(x,y,w,h)=>{hole(x+w/2,y+h/2,w/2-.4,h/2-.4);for(let k=0;k<5;k++){const a=random()*6.28;hole(x+w/2+cos(a)*w*.27,y+h/2+sin(a)*h*.27,rr(2.4,w*.3),rr(2.4,h*.32))}},
 link=(P,w=1.9)=>{for(let k=1;k<P.length;k++){let[x,y]=P[k-1];const[X,Y]=P[k];hole(x,y,w,w);for(let g=0;g<200&&hypot(X-x,Y-y)>1.4;g++){const a=atan2(Y-y,X-x)+(random()-.5)*1.3;x+=cos(a)*1.2;y+=sin(a)*1.2;hole(x,y,w+random()*.6,w+random()*.5)}}};
 // where everything is
 const B1={x:44,y:6,w:34,h:24},roam=[[84,5,17,13],[104,7,16,13],[82,24,16,13],[101,24,17,14],[84,41,16,15],[104,43,17,14]],sort_={x:122,y:44,w:26,h:14},ax=121,aw=END.x-ax-2,Ar={x:ax,y:4,w:aw,h:28},s2={x:130,y:33,w:11,h:9};
 link([[13,HALF],[22,HALF+ri(3,7)],[31,HALF-ri(3,6)],[40,HALF-2],[47,20]],2.1);hole(30,44,5.4,4.4);link([[27,36],[30,43]],1.6);hole(27,17,5,4);link([[31,27],[28,18]],1.5);
 cave(B1.x,B1.y,B1.w,B1.h);link([[75,17],[88,12]]);for(const[x,y,w,h]of roam)cave(x,y,w,h);const c=i=>[roam[i][0]+roam[i][2]/2,roam[i][1]+roam[i][3]/2];
 for(const[a,b]of[[0,1],[0,2],[1,3],[2,3],[2,4],[3,5],[4,5]])link([c(a),c(b)],1.8);link([[60,28],[62,44],[74,50],c(4)],1.7);cave(56,40,17,14);
 link([c(5),[sort_.x+2,sort_.y+7]],1.9);M.beats.length=0;
 hole(Ar.x+aw/2,Ar.y+14,aw/2-.5,13);for(let k=0;k<7;k++){const a=k/7*6.28;hole(Ar.x+aw/2+cos(a)*aw*.33,Ar.y+14+sin(a)*8,5,5)}
 link([[Ar.x+aw-6,24],[END.x-6,HALF-2],[END.x+1,HALF]],2);link([[sort_.x+13,43],[s2.x+5,41]],1.7);link([[s2.x+5,34],[s2.x+4,27]],1.9);
 for(let k=0;k<2;k++){const o=open.slice();for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){let n=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)n+=o[(y+j)*W+x+i];open[y*W+x]=n>=5?1:n<=3?0:o[y*W+x]}}
 for(let i=0;i<W*H;i++)if(open[i]){M.t[i]=0;M.fl[i]=CV}for(let i=0;i<W*H;i++)if(M.t[i]===ROCK&&random()<.03)M.t[i]=VEIN;
 M.shelter(DEP,[[DEP.w-1,3,1,4]]);M.lane([[14,HALF],[17,HALF]],3,CV);
 M.beat('hall','The Way Down',14,20,32,26);M.add('hall',17,24,24,18,'cut');const n1=M.add('side',25,40,10,8,'bunks'),n2=M.add('side',22,13,10,8,'ore');for(const x of[27,30])M.put('bunk',x,42);M.mat('boots',29,45,ri(0,9));M.lm.push({k:'tube',x:30,y:44});M.find('keep',32,45);M.find('chest',27,16);M.mast(24,17);
 for(const[x,y]of[[20,HALF+5],[31,HALF-4],[39,HALF-2]])M.lm.push({k:'tube',x,y});
 // SETPIECE. The Burn: a lake of it, and the plates somebody laid across
 M.beat('set','The Burn',B1.x,B1.y,B1.w,B1.h,{ev:'burn'});M.add('hall',B1.x+2,B1.y+2,B1.w-4,B1.h-4,'lava');
 M.each(B1.x+5,B1.y+3,B1.w-10,B1.h-6,(i,j,n)=>{if(!M.t[n]&&((i-B1.x-B1.w/2)/(B1.w/2-5))**2+((j-B1.y-B1.h/2)/(B1.h/2-3))**2+rnd(i>>1,j>>1,5)*.24<1)M.fl[n]=FL.LAVA});
 const P=[[B1.x+4,20],[B1.x+11,19],[B1.x+12,13],[B1.x+20,12],[B1.x+21,18],[B1.x+30,16]];for(let k=1;k<P.length;k++)M.lane([P[k-1],[P[k][0],P[k-1][1]],P[k]],3,FL.HALL);M.each(B1.x+3,B1.y+3,B1.w-6,B1.h-6,(i,j,n)=>{if(M.fl[n]===FL.LAVA&&P.some((p,k)=>k&&(abs(j-P[k-1][1])<2&&i>=min(p[0],P[k-1][0])-1&&i<=max(p[0],P[k-1][0])+1||abs(i-p[0])<2&&j>=min(p[1],P[k-1][1])-1&&j<=max(p[1],P[k-1][1])+1)))M.fl[n]=FL.HALL});
 hole(0,0,0,0);M.pave(B1.x+15,B1.y+17,4,3,FL.HALL);M.find('keep',B1.x+16,B1.y+18);for(let k=0;k<9;k++){const x=B1.x+ri(6,B1.w-7),y=B1.y+ri(4,B1.h-5);if(M.fl[y*W+x]===FL.LAVA)M.lm.push({k:'lava',x,y})}
 // ground to roam
 M.beat('roam','Old Diggings',56,5,66,54);const th=['drill','ore','bunks','nest','ore','nest'].sort(()=>random()-.5);roam.forEach(([x,y,w,h],i)=>M.add(random()<.35?'side':'room',x,y,w,h,th[i]));const den=M.add('den',56,40,17,14,'ore');M.find('cache',66,50);M.find('plate',59,45);M.mast(60,43);
 for(const r of M.rooms.filter(r=>r.k==='room'||r.k==='side'&&r.x>50)){const{x,y,w,h}=r,[cx,cy]=midT(r);M.hold(cx-1,cy-1,3,3);
  if(r.th==='drill'){for(let g=0;g<30;g++)if(M.put('drill',ri(x+1,x+w-6),ri(y+1,y+h-4)))break;M.some('cart',r,3);M.mast(x+3,cy);M.some('rib_',r,2)}
  else if(r.th==='nest')nestIn(M,r);
  else if(r.th==='bunks'){for(let i=0;i<3;i++)for(let j=0;j<2;j++)M.put('bunk',x+3+i*4,y+3+j*(h-7));M.some('locker',{x,y,w,h:4},2);M.mat('boots',cx-3,cy-1,ri(0,9));M.mat('tally',cx+2,cy-2,ri(0,9));M.lm.push({k:'tube',x:cx,y:cy-2});M.some('cases',r,2)}
  else{M.some('cart',r,2);M.some('rib_',r,2);M.mast(cx,y+3);M.each(x,y,w,h,(i,j,n)=>{if(M.t[n]===ROCK&&random()<.22)M.t[n]=VEIN})}
  M.loose(TANK,r,ri(0,2));M.loose(CRATE,r,ri(0,3))}
 [1,3,4].forEach((i,k)=>M.find(k<2?'keep':'chest',round(c(i)[0])+2,round(c(i)[1])+2));
 // SETPIECE. The sorting line: every belt runs into a crusher
 const S_=M.box('hall',sort_.x,sort_.y,sort_.w,sort_.h,'sort',FL.ROOM,STEEL);M.beat('set','The Sorting Line',sort_.x,sort_.y,sort_.w,sort_.h,{ev:'sort'});M.pave(sort_.x,sort_.y+6,1,3,FL.ROOM);M.pave(sort_.x+12,sort_.y,4,1,FL.ROOM);M.hold(sort_.x,sort_.y+6,3,3);M.hold(sort_.x+11,sort_.y,6,4);M.lane([[sort_.x-3,sort_.y+7],[sort_.x+1,sort_.y+7]],3,CV);
 for(const[y,f]of[[3,0],[6,1],[9,0]]){const l=f?4:2;M.floor(sort_.x+l,sort_.y+y,sort_.w-6,2,FL.BELT+f);M.put('crusher',f?sort_.x+1:sort_.x+sort_.w-4,sort_.y+y)}M.wallLamps(S_,3);M.find('keep',sort_.x+23,sort_.y+12);M.find('chest',sort_.x+2,sort_.y+12);
 M.shelter(s2,[[3,8,4,1],[3,0,4,1]]);
 // the nest
 M.beat('arena','The Nest',Ar.x,Ar.y,aw,28);const A=M.add('arena',Ar.x+1,Ar.y+1,aw-2,26,'nest');nestIn(M,A,6);M.find('cache',Ar.x+floor(aw/2),Ar.y+12);M.find('plate',Ar.x+5,Ar.y+13);for(const[x,y]of[[Ar.x+8,8],[Ar.x+aw-8,9]])M.mast(x,y);
 // SETPIECE. What is left of the way out does not want to stay up
 M.beat('set','Bad Ground',END.x-10,22,11,14,{ev:'fall'});M.shelter(END,[[0,3,1,4],[END.w-1,3,1,4]]);M.lane([[END.x-3,HALF],[END.x,HALF]],4,CV);M.lane([[END.x+END.w-1,HALF],[AR.x-1,HALF]],4,CV)}
// something growing on the floor, and the sacs that stand in it
function nestIn(M,r,big=3){const{x,y,w,h}=r;for(let g=0;g<big;g++){let X=ri(x+2,x+w-3),Y=ri(y+2,y+h-3);for(let k=0;k<26+big*4;k++){if(M.get(X,Y)===0&&M.fl[Y*W+X]===FL.CAVE)M.fl[Y*W+X]=FL.GROW;X=clamp(X+ri(-1,1),x+1,x+w-2);Y=clamp(Y+ri(-1,1),y+1,y+h-2)}}
 M.some('pods',r,big-1);M.some('pod',r,big+1);for(const s of M.st)if((s.k==='pods'||s.k==='pod')&&s.x>=x&&s.x<x+w&&s.y>=y&&s.y<y+h&&!s.l){s.l=1;M.lm.push({k:'pod',x:s.x+(s.k==='pods'?.5:0),y:s.y+(s.k==='pods'?.6:0),wx:s.x,wy:s.y})}}
const LAYOUTS={yards:layYards,halls:layHalls,shaft:layShaft};
