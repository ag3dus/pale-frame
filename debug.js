// ===== DEBUG: cheats, spawns, hitboxes and an error log. Toggle with ` (the key above Tab) or from the menu =====
const dbg={on:0,god:0,free:0,kill:0,freeze:0,boxes:0,see:0,imp:0,speed:1,ms:0,fps:60,errs:[]};
const DSAVE='drysteam-1-before-debug';     // your save as it was before you turned any of this on
// errors are always collected, so there is something to look at after the fact
function dbgErr(m,st){const l=dbg.errs[dbg.errs.length-1];if(l&&l.m===m)l.n++;else{dbg.errs.push({m,st:String(st||'').split('\n').slice(0,6).join('\n'),n:1,at:S?round(S.time):0});if(dbg.errs.length>12)dbg.errs.shift()}if(dbg.on)dbgList()}
addEventListener('error',e=>e.message&&dbgErr(e.message,e.error?.stack));addEventListener('unhandledrejection',e=>dbgErr(String(e.reason?.message||e.reason),e.reason?.stack));
const DTOG={god:"Can't be hurt",free:'Endless stamina, energy and ammo',kill:'One hit kills',freeze:'Freeze the machines',boxes:'Show hitboxes and states',see:'No darkness or fog',imp:'Impact frames on every parry'};
// The key puts the panel away and brings it back. What you ticked stays ticked, and a small tag says so. Only Off, or putting it away with nothing ticked, ends debug mode
const DTAG={god:"can't be hurt",free:'endless energy and ammo',kill:'one hit kills',freeze:'machines frozen',boxes:'hitboxes',see:'no darkness',imp:'impact frames'};
const dbgKept=()=>[...Object.keys(DTAG).filter(k=>dbg[k]).map(k=>DTAG[k]),...dbg.speed!==1?[dbg.speed+'x speed']:[]];
function dbgAway(v){dbg.away=v?1:0;$('dbg').classList.toggle('away',!!v);document.body.classList.toggle('dbg',!v);if(v){$('dtag').textContent='Debug: '+dbgKept().join(', ');$('dtag').title='Open the debug panel'}}
function dbgKey(){if(!dbg.on)dbgToggle(true);else if(dbg.away)dbgAway(0);else if(dbgKept().length)dbgAway(1);else dbgToggle(false)}
function dbgToggle(on=!dbg.on){if(on&&!S)return;dbg.on=on?1:0;if(on){if(!S.cheat)try{localStorage.setItem(DSAVE,JSON.stringify(S))}catch{}dbgBuild()}else Object.assign(dbg,{god:0,free:0,kill:0,freeze:0,boxes:0,see:0,imp:0,speed:1});dbg.away=0;$('dbg').classList.remove('away');$('dbg').classList.toggle('on',!!on);document.body.classList.toggle('dbg',!!on)}
const dbgOpts=(l,f)=>l.map(k=>`<option value="${k}">${f(k)}</option>`).join('');
function dbgBuild(){const foes=Object.keys(FOES).filter(k=>!FOES[k].post&&!FOES[k].piece),gear=[...Object.keys(WEAPONS).filter(k=>k!=='claw'&&k!=='fist'&&!WEAPONS[k].built).map(k=>'weapon:'+k),'back:outrigger',...['plating','boiler','module','one'].map(k=>'yours:'+k),...Object.keys(PARTS).flatMap(s=>Object.keys(PARTS[s]).map(k=>s+':'+k))];
 $('dbg').innerHTML=`<button id="dtag"></button><header><b>Debug</b><span id="dst"></span><button data-d="fold" aria-label="Fold the debug panel">Fold</button><button data-d="off" aria-label="Turn debug mode off">Off</button></header>
 <pre id="dinf"></pre>
 <div class="dt">${Object.entries(DTOG).map(([k,v])=>`<label><input type="checkbox" data-t="${k}" ${dbg[k]?'checked':''}>${v}</label>`).join('')}</div>
 <label class="dr">Game speed<select id="dspd">${[[.1,'Tenth'],[.25,'Quarter'],[.5,'Half'],[1,'Normal'],[2,'Double']].map(([v,n])=>`<option value="${v}" ${v===dbg.speed?'selected':''}>${n}</option>`).join('')}</select></label>
 <div class="dr"><select id="dfoe" aria-label="Machine to spawn">${dbgOpts(foes,k=>FOES[k].name)}</select><button data-d="spawn">Spawn</button></div>
 <div class="dr"><select id="dgear" aria-label="Gear to add">${dbgOpts(gear,k=>{const[s,q]=k.split(':');return s==='weapon'?WEAPONS[q].name:s==='back'?'Outrigger':s==='yours'?{plating:'Your class: plating',boiler:'Your class: battery',module:'Your class: module',one:'Your class: named weapon'}[q]:PARTS[s][q].name})}</select><button data-d="give">Add</button></div>
 <div class="dr"><select id="dzone" aria-label="Zone to go to">${ZONES.map((z,i)=>z&&z.foes&&(i<=LAST_STAGE||i===TOWN)?`<option value="${i}" ${i===S.zone?'selected':''}>${z.name}</option>`:'').join('')}</select><button data-d="zone">Go</button></div>
 <div class="dg"><button data-d="heal">Heal</button><button data-d="level">Level up</button><button data-d="scrap">+500 scrap</button><button data-d="boss">To the boss</button><button data-d="clear">Clear machines</button><button data-d="map">Show map</button></div>
 <div id="derr"></div>
 <div class="dg"><button data-d="report">Copy a report</button><button data-d="undo">Undo it all</button></div><small id="dmsg">Undo puts your save back to before debug mode.</small>`;
 $('dbg').querySelectorAll('[data-t]').forEach(q=>q.onchange=()=>{dbg[q.dataset.t]=q.checked?1:0;if(q.checked&&!['boxes','see','imp'].includes(q.dataset.t))S.cheat=1;q.blur()});
 $('dtag').onclick=e=>{dbgAway(0);e.currentTarget.blur()};$('dspd').onchange=e=>{dbg.speed=+e.target.value;e.target.blur()};for(const i of['dfoe','dgear','dzone'])$(i).onchange=e=>e.target.blur();
 $('dbg').querySelectorAll('[data-d]').forEach(q=>q.onclick=()=>{dbgDo(q.dataset.d);q.blur()});dbgList()}
function dbgList(){const n=dbg.errs.reduce((a,e)=>a+e.n,0);if($('derr'))$('derr').innerHTML=n?`<b>${n} error${n>1?'s':''}</b>`:'No errors';if(n)for(const e of dbg.errs.slice(-3)){const d=document.createElement('p');d.textContent=`${e.m}${e.n>1?' x'+e.n:''}`;$('derr').append(d)}}
// somewhere clear near the hero to put things
function dbgSpot(R){const p=S.p;for(let k=0;k<40;k++){const a=p.face+(k%2?1:-1)*ceil(k/2)*.35,d=R+k%5*8,x=p.x+cos(a)*d,y=p.y+sin(a)*d;if(!blocked(x,y,7)&&ray(p.x,p.y,a,d)===null)return{x,y}}return{x:p.x+20,y:p.y}}
function dbgDo(k){const p=S.p;if(k==='off')return dbgToggle(false);if(k==='fold'){$('dbg').classList.toggle('fold');return}if(!['report','undo','map'].includes(k)){if(p.over)return;S.cheat=1}
 if(k==='spawn'){const q=$('dfoe').value,m=dbgSpot(FOES[q].boss?80:60);if(FOES[q].boss){if(S.boss===1||S.boss===3||S.cleared)return dbgSay('One boss at a time, and only before the lift is open');return dbgBoss(q)}const e=foe(q,m.x,m.y,p.lvl);e.st='walk';e.wait=1;S.E.push(e);fx.puff(m.x,m.y,5)}
 if(k==='give'){const[s,q]=$('dgear').value.split(':');if(p.inv.length>=INV)return dbgSay('Your pack is full');let it;if(s==='weapon'){it={id:++S.id,slot:'weapon',type:q,rar:2,lvl:p.lvl,name:WEAPONS[q].name,aff:[]};finish(it,2)}else if(s==='back')it=mkYoke(p.lvl,2);else if(s==='yours'){const c=p.cls||'gunner';it=q==='one'?Object.assign(mkIssue(c,p.lvl,'weapon',3),FIT[c].one):mkIssue(c,p.lvl,q,2)}else it=mkPart(s,q,p.lvl,2);p.inv.push(it);dbgSay(it.name+' is in your pack')}
 if(k==='zone'){const z=+$('dzone').value;if(z===TOWN){if(S.zone!==TOWN)toTown(S.boss!==1&&!S.cleared)}else{S.away=S.next=null;S.zone=z;buildZone();stats();enterZone()}save()}
 if(k==='heal'){p.hp=D.hp;p.pr=D.pr;p.sta=D.sta;p.kits=D.kits}
 if(k==='level')gainXp(needXp(p.lvl)-p.xp);if(k==='scrap')p.scrap+=500;
 if(k==='boss')dbgBoss();
 if(k==='clear'){S.E=S.E.filter(e=>FOES[e.k].boss);S.shots=[]}
 if(k==='map'){S.seen.fill(1);mapOld=true;fogPaint()}
 if(k==='report')dbgReport();
 if(k==='undo'){let d=null;try{d=JSON.parse(localStorage.getItem(DSAVE))}catch{}if(!d||!load(d))return dbgSay('There is no earlier save to go back to');save();dbgToggle(false);enterZone();toast('Your save from before debug mode is back','up')}}
function dbgBoss(k){if(S.boss===1||S.cleared)return dbgSay('The boss here is already awake or scrapped');const p=S.p,c=mid(AR);setGate(0);Object.assign(p,{x:(AR.x+4)*T+8,y:c.y,vx:0,vy:0,dash:0,jump:0});circleTiles(p.x,p.y,14,99);if(k)dbg.boss=k;if(k&&FOES[k].giant){S.boss=3;S.gw=2.4;S.trg=0;S.dgo=1}cam={x:p.x-VW/2,y:p.y-VH/2}}
const dbgSay=t=>{$('dmsg').textContent=t};
function dbgReport(){const p=S.p,t=JSON.stringify({zone:S.zone,shift:S.tier,time:round(S.time),level:p.lvl,at:[round(p.x),round(p.y)],hull:[round(p.hp),D.hp],fps:round(dbg.fps),view:[VW,VH,K],gear:Object.fromEntries(Object.entries(p.eq).filter(q=>q[1]).map(([a,b])=>[a,b.type||b.from||b.slot])),machines:S.E.filter(e=>e.st!=='idle').map(e=>e.k+' '+e.st),errors:dbg.errs},null,1);
 const box_=document.createElement('textarea');box_.readOnly=true;box_.value=t;const show=()=>{$('derr').append(box_);box_.focus();box_.select();dbgSay('Copy that text and paste it to Claude')};(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>dbgSay('Copied. Paste it to Claude'),show)}
let dbgT=0;
function dbgTick(dt,ms){if(!dbg.on||!S)return;const p=S.p;dbg.ms+=(ms-dbg.ms)*.05;if(dt)dbg.fps+=(1/dt-dbg.fps)*.05;
 if(dbg.free){p.sta=D.sta;p.pr=D.pr;for(const A of D.arms)if(A.w.mag){const s=armState(A.i);s.am=A.w.mag;s.rl=0}}
 if((dbgT-=dt)>0)return;dbgT=.2;const n=S.E.filter(e=>!e.dead&&e.st!=='idle').length,near_=S.E.filter(e=>e.st!=='idle').sort((a,b)=>hypot(a.x-p.x,a.y-p.y)-hypot(b.x-p.x,b.y-p.y))[0];
 $('dst').textContent=`${round(dbg.fps)} fps, ${dbg.ms.toFixed(1)} ms${thrift?', saving '+thrift:''}`;
 $('dinf').textContent=`You ${floor(p.x/T)},${floor(p.y/T)}  health ${round(p.hp)}  stamina ${round(p.sta??D.sta)}\n${n} awake of ${S.E.length}, ${S.shots.length} rounds, ${parts.length+puffs.length} bits\n`+(near_?`${FOES[near_.k].name}: ${near_.stun>0?'stunned':near_.st}, health ${round(near_.hp)} of ${near_.mx}`:'Nothing awake nearby')+`\nParried ${S.parries||0}`}
// hitboxes, drawn over the finished picture
function drawDebug(ox,oy,zz){if(!dbg.on||!dbg.boxes)return;const p=S.p,X=x=>((x-ox-VW/2)*(1+zz)+VW/2)*K,Y=y=>((y-oy-VH/2)*(1+zz)+VH/2)*K,c=out,ring_=(x,y,r,col)=>{c.strokeStyle=col;c.beginPath();c.arc(X(x),Y(y),r*K*(1+zz),0,7);c.stroke()};c.save();c.lineWidth=max(1,K*.5);c.textAlign='center';c.font=`600 ${7*K}px "Saira Semi Condensed",sans-serif`;
 ring_(p.x,p.y,4.5,'#7dffb0');if(parryOpen()){c.strokeStyle='#fff';c.beginPath();c.moveTo(X(p.x),Y(p.y));c.arc(X(p.x),Y(p.y),22*K,p.face-PARRY.arc,p.face+PARRY.arc);c.closePath();c.stroke()}
 for(const A of D.arms)if(A.w.reach&&!A.i)ring_(p.x,p.y,A.w.reach,'#7dffb055');
 for(const s of S.shots)ring_(s.x,s.y,s.r,s.foe?'#ff6a4a':'#fff');
 for(const e of S.E){if(e.dead||hypot(e.x-p.x,e.y-p.y)>260)continue;const f=FOES[e.k];if(e.box){const[w,a,b]=e.box,q=K*(1+zz);c.strokeStyle=e.hi?'#7ab8ff':'#ffd23a';c.strokeRect(X(e.x-w),Y(e.y+a),w*2*q,(b-a)*q)}else ring_(e.x,e.y,f.r,'#ffd23a');if(e.st==='wind'&&e.wu){const q=pathOf(e),s=2*PATHR*K*(1+zz);c.imageSmoothingEnabled=false;c.drawImage(q.by[0]||(q.by[0]=q.pic(0)),X(e.x-PATHR),Y(e.y-PATHR),s,s)}if(LIMBS(e)&&!lost(e,'H')){const b=headBox(e),w=b.w+5,h=b.h+5;c.strokeStyle='#f0a868';c.strokeRect(X(b.x-w/2),Y(b.y-h/2),w*K*(1+zz),h*K*(1+zz))}
  c.fillStyle='#fff';c.strokeStyle='#000';const t=`${e.stun>0?'stunned '+e.stun.toFixed(1):e.st+(e.tm>0?' '+e.tm.toFixed(1):'')}  ${round(e.hp)}`;c.strokeText(t,X(e.x),Y(e.y+f.r+10));c.fillText(t,X(e.x),Y(e.y+f.r+10))}
 c.restore()}
