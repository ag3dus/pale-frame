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
// a part of its own: from the shelter on the left to the shelter in front of the lift, through rooms, a fight, open ground and side rooms with finds
function spLay(M,z,part){levelKit(M);const K=spKit(z),HF=H>>1,R=(a,b)=>ri(a,b),Pr=K.props.length?K.props:['crateL','crateS'],some=(r,n)=>{for(let i=0;i<n;i++)M.some(pick(Pr),r,1)};
 const shelter=M.shelter(DEP,[[DEP.w-1,3,1,4]]);
 // the main way: a chain of places left to right, each a little up or down from the last
 let x=DEP.x+DEP.w+3,y=HF;const way=[[DEP.x+DEP.w-1,HF]],B0=['hall','rooms','open','fight','rooms','hall','open','den'],N0=SP.places[z]||['The Way In','The Rooms','The Yard','The Pen','The Back Rooms','The Long Way','The Floor','The Nest'];
 // the quiet way in first and the nest last, the rest in an order of its own each time
 const mid_=[1,2,3,4,5,6].sort(()=>random()-.5),order=[0,...mid_,7],beats=order.map(i=>B0[i]),names=order.map(i=>N0[i]);
 const span=(END.x-6-x)/beats.length;
 beats.forEach((b,i)=>{const w=round(span)-3,cy=clamp(y+R(-10,10),12,H-14);let r;
  if(b==='hall'){const h=R(5,7);r=M.beat('hall',names[i],x,cy-(h>>1),w,h);M.lane([[x,cy],[x+w,cy]],h,K.hall);M.add('hall',x,cy-(h>>1),w,h,'lane')}
  else if(b==='open'){const h=R(20,28),y0=clamp(cy-(h>>1),3,H-h-3);r=M.beat('roam',names[i],x,y0,w,h);M.rough(x,y0,w,h,K.open,2);M.add('room',x+1,y0+1,w-2,h-2,'field');some({x,y:y0,w,h},R(5,9))}
  else if(b==='fight'){const h=R(18,22),y0=clamp(cy-(h>>1),3,H-h-3);r=M.beat('set',names[i],x,y0,w,h);M.rough(x,y0,w,h,K.open,1.4);M.add('arena',x+2,y0+2,w-4,h-4,'yard');for(let k=0;k<4;k++)M.loose(TANK,{x:x+2,y:y0+2,w:w-4,h:h-4},1);some({x:x+1,y:y0+1,w:w-2,h:h-2},R(3,5));M.find('cache',x+(w>>1),y0+(h>>1))}
  else if(b==='rooms'){const h=R(18,24),y0=clamp(cy-(h>>1),3,H-h-3);r=M.beat('roam',names[i],x,y0,w,h);M.pave(x,cy-2,w,5,K.hall);M.hold(x,cy-2,w,5);
   for(const up of[1,0]){const rh=up?cy-3-y0:y0+h-cy-3;if(rh<6)continue;let rx=x;while(rx<x+w-6){const rw=min(R(7,11),x+w-rx);if(rw<6)break;const ry=up?y0:cy+3,q=M.box('room',rx,ry,rw,rh,'house',K.room,K.wall);const dx=rx+(rw>>1)-1;M.pave(dx,up?ry+rh-1:ry,3,1,K.room);M.wallLamps(q,1);some(q,R(1,2));M.shut(q);if(random()<.35)M.find(pick(['chest','keep']),rx+2,ry+(rh>>1));rx+=rw}}}
  else if(b==='den'){const h=R(14,17),y0=clamp(cy-(h>>1),3,H-h-3);r=M.box('den',x,y0,w,h,'shed',K.room,K.wall);M.pave(x,cy-2,1,5,K.room);M.pave(x+w-1,cy-2,1,5,K.room);M.beat('set',names[i],x,y0,w,h);M.wallLamps(r,2);some(r,R(2,4));M.find('cache',x+(w>>1),y0+h-3);M.find('keep',x+3,y0+2)}
  way.push([x+1,cy]);way.push([x+w-1,cy]);
  // a side room off the way, with something in it
  if(i%2===1){const up=random()<.5,sw=R(8,11),sh=R(7,9),sx=x+R(2,max(3,w-sw-2)),sy=up?R(2,6):H-sh-R(2,6),q=M.box('side',sx,sy,sw,sh,'house',K.side,K.wall),dx=sx+(sw>>1)-1;M.pave(dx,up?sy+sh-1:sy,3,1,K.side);M.wallLamps(q,1);M.shut(q);some(q,1);M.find(pick(['chest','keep','plate']),sx+2,sy+(sh>>1));M.lane([[dx+1,up?sy+sh:sy-1],[dx+1,cy]],3,K.hall)}
  x+=w+3;y=cy});
 // the shelter in front of the lift, and the way to the gate
 way.push([END.x-2,HF]);for(let i=1;i<way.length;i++){const[a,b]=way[i-1],[c,d]=way[i];M.lane([[a,b],[a+((c-a)>>1),b],[a+((c-a)>>1),d],[c,d]],4,K.hall)}
 M.beat('hall',part+1<spCount(z)-1?'The Landing':'The Lift',END.x-6,END.y,18,10);M.shelter(END,[[0,3,1,4],[END.w-1,3,1,4]]);M.lane([[END.x+END.w-1,HF],[AR.x-1,HF]],4,K.hall);
 M.each(1,1,W-2,H-2,(i,j,n)=>{if(M.t[n]===ROCK&&random()<.012)M.t[n]=VEIN})}
// building the map of the part you are on
{const bz=buildZone;buildZone=function(){const z=S.zone;if(z===TOWN||!ZONES[z]||!LAYOUTS[z])return bz.apply(this,arguments);
 if(S.partZone!==z){S.partZone=z;S.part=0}const part=spNow(),last=spLast(),L0=LAYOUTS[z];spOrig[z]=L0;
 if(!last)LAYOUTS[z]=M=>spLay(M,z,part);try{bz.apply(this,arguments)}finally{LAYOUTS[z]=L0}
 if(!last){S.boss=2;setGate(0);const c=mid(AR);S.props.push({k:'lift',x:c.x,y:c.y,part:1})}}}
// the lift at the end of a part goes on down to the next one
function spNext(){S.part=spNow()+1;const q=S.said;stats();buildZone();S.said=q||{};enterZone();card(ZONES[S.zone].name,(SP.names[S.part]||'Further in')+'.');save()}
{const us=use;use=function(){const o=near();if(o?.k==='lift'&&o.part&&!S.p.over&&!rip){snd('valve');spNext();return}return us.apply(this,arguments)}}
