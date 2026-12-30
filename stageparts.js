// ===== STAGE PARTS: every stage is more than one map. The ones before the last are laid out here from the stage's own floors,
// walls and furniture; the last one is the stage as it was, with its boss and its giant. A lift at the end of each part takes you down to the next =====
// S.part = which part you are on (0 first). A save from before parts has none: it is on the last part, the map it already holds.
const SP={n:2,                 // parts in a stage
 names:['The Approach','Further In','The Deep End'],
 // the places of the first part of each stage, in the order of its beats: hall, rooms, open, fight, rooms, hall, open, den
 places:{yards:['The Coal Gate','Lamp Rooms','Scrap Field','The Weighbridge','Crew Huts','The Long Siding','Ash Flats','The Roundhouse'],
  halls:['Intake Duct','Switch Rooms','Cable Floor','The Breaker Pit','Valve Rooms','Service Way','Turbine Floor','The Old Generator'],
  shaft:['The Collar','Lamp Cabins','The Spoil','The Cage Pit','Drill Rooms','The Adit','The Stope','The Sump'],
  dock:['The Slipway','Rope Lofts','Hull Yard','The Dry Pen','Rigging Sheds','The Quay','Keel Floor','The Graving Dock'],
  city:['Ring Road','Row Houses','The Lots','The Pound','Back Streets','The Underpass','The Market Floor','The Old Depot'],
  intake:['Admissions','Exam Rooms','The Ward Floor','Holding','Records Annex','The Corridor','The Day Room','Isolation'],
  garden:['The Gate Path','Potting Sheds','The Beds','The Pruning Ground','Glass Houses','The Long Walk','The Orchard Floor','The Root Cellar'],
  gallery:['The Foyer','Side Galleries','The Sculpture Court','The Viewing Pit','Archive Rooms','The Long Hang','The Rotunda','The Vault'],
  stair:['The Low Landing','Porter Rooms','The Stairwell','The Bend','Linen Rooms','The Long Flight','The Mezzanine','The Ice Store'],
  table:['The Ante Hall','Robing Rooms','The Gallery Floor','The Trial Floor','Clerks Rooms','The Long Hall','The Chamber Floor','The Undercroft']}};
const spCount=z=>z===TOWN||!ZONES[z]?1:ZONES[z].parts||SP.n,spNow=()=>S.part??(spCount(S.zone)-1),spLast=()=>spNow()>=spCount(S.zone)-1;
// what the stage is made of, read off its own map once: the floor of each kind of place, its walls, and what stands about in it
const spKitC={},spOrig={};
function spKit(z){if(spKitC[z])return spKitC[z];const M=mapKit();try{(spOrig[z]||LAYOUTS[z])(M)}catch(e){}const most=a=>{const c={};for(const v of a)c[v]=(c[v]||0)+1;return+Object.entries(c).sort((a,b)=>b[1]-a[1])[0]?.[0]};
 const fl=k=>{const v=[];for(const r of M.rooms.filter(r=>r.k===k))M.each(r.x+1,r.y+1,r.w-2,r.h-2,(i,j,n)=>{if(!M.t[n]&&M.fl[n])v.push(M.fl[n])});return v.length?most(v):null};
 const edge=[];for(const r of M.rooms.filter(r=>r.k==='side'||r.k==='den'))M.each(r.x,r.y,r.w,1,(i,j,n)=>{if(M.t[n])edge.push(M.t[n])});
 const st={};for(const s of M.st){const b=BUILT[s.k];if(b&&b.w<=6&&b.h<=5&&!['loco','tankcar','boxcar','gondola'].includes(s.k))st[s.k]=(st[s.k]||0)+1}
 const props=Object.entries(st).sort((a,b)=>b[1]-a[1]).map(q=>q[0]).slice(0,8);
 return spKitC[z]={room:fl('room')||fl('side')||FL.ROOM,hall:fl('hall')||FL.HALL,open:fl('roam')||fl('room')||FL.OPEN,side:fl('side')||FL.ROOM,wall:most(edge)||PANEL,props,lm:M.lm.find(l=>l.k!=='wall')?.k}}
// a part of its own: three rows of places, wound back and forth across the map. Out of the shelter up to the top row, along it to the right,
// down and back along the middle to the left, down again and along the bottom row to the shelter in front of the lift.
// Each row has rooms, fights, open ground and halls with side rooms off them; the walls between rows can be broken, the long way round is the way
const SPROW={beats:7,x0:21,x1:152,turn:[18,155], // places in a row, where rows start and end, the x of the turns on the left and the right
 bands:[[3,18],[23,18],[44,18]]};               // each row's top and height in tiles
function spLay(M,z,part){levelKit(M);const K=spKit(z),R=(a,b)=>ri(a,b),Pr=K.props.length?K.props:['crateL','crateS'],some=(r,n)=>{for(let i=0;i<n;i++)M.some(pick(Pr),r,1)};
 M.shelter(DEP,[[4,0,4,1]]);
 const N0=SP.places[z]||['The Way In','The Rooms','The Yard','The Pen','The Back Rooms','The Long Way','The Floor','The Nest'],PRE=['Upper ','','Lower '],nameOf={hall:[0,5,2,6,1,4,3,7],rooms:[1,4,7,0,5,2,6,3],open:[2,6,3,0,5,1,4,7],fight:[3,2,6,7,1,4,0,5],den:[7,3,1,4,2,6,0,5]},used=[new Set(),new Set(),new Set([7])];
 // each place in a row takes its own name: the kind's own names first, then another unused one, so no row says the same place twice. The den, last in the bottom row, keeps its name
 // the order of places: a quiet hall first and the den last, the rest mixed, never two fights in a row
 const n=SPROW.beats*3,pool=[];for(let i=0;i<n-2;i++)pool.push(['rooms','open','fight','hall','rooms','open'][i%6]);pool.sort(()=>random()-.5);
 for(let i=1;i<pool.length;i++)if(pool[i]==='fight'&&pool[i-1]==='fight'){const j=pool.findIndex((q,k)=>q!=='fight'&&k>i+1);if(j>0)[pool[i],pool[j]]=[pool[j],pool[i]]}
 const beats=['hall',...pool,'den'];
 const way=[[DEP.x+5,DEP.y],[DEP.x+5,DEP.y-3]],span=(SPROW.x1-SPROW.x0)/SPROW.beats,w=round(span)-3;
 const place=(b,i,row,x)=>{const[by,bh]=SPROW.bands[row],mid=by+(bh>>1),cy=clamp(mid+R(-2,2),by+3,by+bh-4),k=nameOf[b],ki=b==='den'?7:(k.find(q=>!used[row].has(q))??k[0]),base=(used[row].add(ki),N0[ki]),name=PRE[row]?PRE[row]+base.replace(/^The /,''):base;let r;
  const fit=(lo,hi)=>{const h=min(bh,R(lo,hi));return[h,clamp(cy-(h>>1),by,by+bh-h)]};
  if(b==='hall'){const h=R(5,6);r=M.beat('hall',name,x,cy-(h>>1),w,h);M.lane([[x,cy],[x+w,cy]],h,K.hall);M.add('hall',x,cy-(h>>1),w,h,'lane');
   // a side room above or below, with something in it
   const up=random()<.5,sh=up?cy-(h>>1)-by-1:by+bh-(cy+(h>>1)+1)-1;if(i>0&&sh>=6){const sw=R(7,min(10,w-2)),sx=x+R(1,max(1,w-sw-1)),sy=up?by:cy+(h>>1)+2,q=M.box('side',sx,sy,sw,min(sh,8),'house',K.side,K.wall),dx=sx+(sw>>1)-1;M.pave(dx,up?sy+min(sh,8)-1:sy,3,1,K.side);M.lane([[dx+1,up?sy+min(sh,8):sy-1],[dx+1,cy]],3,K.hall);M.wallLamps(q,1);M.shut(q);some(q,1);M.find(pick(['chest','keep','plate']),sx+2,sy+(min(sh,8)>>1))}}
  else if(b==='open'){const[h,y0]=fit(14,18);r=M.beat('roam',name,x,y0,w,h);M.rough(x,y0,w,h,K.open,2);M.add('room',x+1,y0+1,w-2,h-2,'field');some({x,y:y0,w,h},R(3,6));if(random()<.4)M.find(pick(['chest','plate']),x+(w>>1),y0+(h>>1))}
  else if(b==='fight'){const[h,y0]=fit(15,18);r=M.beat('set',name,x,y0,w,h);M.rough(x,y0,w,h,K.open,1.4);M.add('arena',x+2,y0+2,w-4,h-4,'yard');for(let k=0;k<3;k++)M.loose(TANK,{x:x+2,y:y0+2,w:w-4,h:h-4},1);some({x:x+1,y:y0+1,w:w-2,h:h-2},R(2,4));M.find('cache',x+(w>>1),y0+(h>>1))}
  else if(b==='rooms'){const[h,y0]=fit(17,18);r=M.beat('roam',name,x,y0,w,h);M.pave(x,cy-2,w,5,K.hall);M.hold(x,cy-2,w,5);
   for(const up of[1,0]){const rh=up?cy-3-y0:y0+h-cy-3;if(rh<5)continue;let rx=x;while(rx<x+w-5){const rw=min(R(6,9),x+w-rx);if(rw<5)break;const ry=up?y0:cy+3,q=M.box('room',rx,ry,rw,rh,'house',K.room,K.wall);const dx=rx+(rw>>1)-1;M.pave(dx,up?ry+rh-1:ry,3,1,K.room);M.wallLamps(q,1);some(q,R(1,2));M.shut(q);if(random()<.3)M.find(pick(['chest','keep']),rx+2,ry+(rh>>1));rx+=rw}}}
  else if(b==='den'){const[h,y0]=fit(14,16);r=M.box('den',x,y0,w,h,'shed',K.room,K.wall);M.pave(x,cy-2,1,5,K.room);M.pave(x+w-1,cy-2,1,5,K.room);M.beat('set',name,x,y0,w,h);M.wallLamps(r,2);some(r,R(2,4));M.find('cache',x+(w>>1),y0+h-3);M.find('keep',x+3,y0+2)}
  return cy};
 for(let row=0;row<3;row++){const right=row!==1;
  for(let k=0;k<SPROW.beats;k++){const i=row*SPROW.beats+k,x=round(right?SPROW.x0+k*span:SPROW.x1-(k+1)*span+3),cy=place(beats[i],i,row,x);
   if(right){way.push([x+1,cy]);way.push([x+w-1,cy])}else{way.push([x+w-1,cy]);way.push([x+1,cy])}}
  // the turn down to the next row
  const[a,b]=way[way.length-1],tx=right?SPROW.turn[1]:SPROW.turn[0];
  if(row<2){const nb=SPROW.bands[row+1],ny=nb[0]+(nb[1]>>1);way.push([tx,b]);way.push([tx,ny])}}
 // the last row ends at the bottom door of the shelter in front of the lift
 const[ex]=way[way.length-1];way.push([END.x+4,way[way.length-1][1]]);way.push([END.x+4,END.y+END.h+1]);
 for(let i=1;i<way.length;i++){const[a,b]=way[i-1],[c,d]=way[i];M.lane(a===c||b===d?[[a,b],[c,d]]:[[a,b],[a+((c-a)>>1),b],[a+((c-a)>>1),d],[c,d]],4,K.hall)}
 const HF=H>>1;M.beat('hall',part+1<spCount(z)-1?'The Landing':'The Lift',END.x-2,END.y+END.h,12,8);M.shelter(END,[[3,END.h-1,4,1],[END.w-1,3,1,4]]);M.lane([[END.x+END.w-1,HF],[AR.x-1,HF]],4,K.hall);
 M.each(1,1,W-2,H-2,(i,j,n)=>{if(M.t[n]===ROCK&&random()<.012)M.t[n]=VEIN})}
// building the map of the part you are on
{const bz=buildZone;buildZone=function(){const z=S.zone;if(z===TOWN||!ZONES[z]||!LAYOUTS[z])return bz.apply(this,arguments);
 if(S.partZone!==z){S.partZone=z;S.part=0}const part=spNow(),last=spLast(),L0=LAYOUTS[z];spOrig[z]=L0;
 if(!last)LAYOUTS[z]=M=>spLay(M,z,part);try{bz.apply(this,arguments)}finally{LAYOUTS[z]=L0}
 if(!last){S.boss=2;setGate(0);const c=mid(AR);S.props.push({k:'lift',x:c.x,y:c.y,part:1})}}}
// the lift at the end of a part goes on down to the next one
function spNext(){S.part=spNow()+1;const q=S.said;stats();buildZone();S.said=q||{};enterZone();card(ZONES[S.zone].name,(SP.names[S.part]||'Further in')+'.');save()}
{const us=use;use=function(){const o=near();if(o?.k==='lift'&&o.part&&!S.p.over&&!rip){snd('valve');spNext();return}return us.apply(this,arguments)}}
