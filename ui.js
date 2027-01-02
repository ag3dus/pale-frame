// ===== UI: HUD, panels, radio, toasts =====
const ICON={lance:['........##','.......##.','......##..','.....##...','#...##....','##.##.....','.###......','.####.....','##..##....','#.........'],
 drop:['..######..','..######..','..######..','....##....','....##....','#...##...#','.#.####.#.','...####...','.########.','##########'],
 vent:['..#....#..','.#..##..#.','.#.#..#.#.','..#.##.#..','#..####..#','#..####..#','..#.##.#..','.#.#..#.#.','.#..##..#.','..#....#..'],
 mortar:['...####...','....##....','...####...','..######..','..#.####..','..#.####..','..######..','..######..','...####...','#.#.##.#.#'],
 over:['....##....','...####...','..######..','.########.','....##....','...####...','..######..','.########.','....##....','....##....'],
 kit:['...####...','....##....','..######..','..#....#..','..#.##.#..','..#.##.#..','..######..','...####...','....##....','....#.....'],
 arm:['.###......','#####.....','#####.....','.###......','..###.....','...###....','....####..','.....####.','....#.#.#.','....#.#.#.'],
 head:['...####...','..######..','.###..###.','.###..###.','.###..###.','.###..###.','..##..##..','..######..','...####...','....##....'],
 legs:['.###..###.','.##....##.','.##....##.','..#....#..','.##....##.','.##....##.','.##....##.','..#....#..','.##....##.','###....###'],
 plating:['.##....##.','##########','##########','##########','.########.','.########.','.########.','..######..','...####...','....##....'],
 boiler:['....##....','..######..','..#....#..','..#....#..','..######..','..######..','..#....#..','..######..','..######..','..######..'],
 module:['.#..##..#.','##########','.#......#.','##.####.##','.#.####.#.','.#.####.#.','##.####.##','.#......#.','##########','.#..##..#.'],
 demo:['#...##...#','.#..##..#.','..#....#..','...####...','##.####.##','##.####.##','...####...','..#....#..','.#..##..#.','#...##...#'],luck:['..######..','.##....##.','##..##..##','#..#..#..#','#..#.....#','#..#.....#','#..#..#..#','##..##..##','.##....##.','..######..'],
 hp:['...####...','...####...','...####...','##########','##########','##########','##########','...####...','...####...','...####...'], en:['.....###..','....###...','...###....','..#######.','.#######..','....###...','...###....','..###.....','.##.......','.#........'],
 sta:['##......##','###....###','.###..###.','..######..','##..##..##','###....###','.###..###.','..######..','...####...','....##....'], dmg:['.........#','........##','.......##.','......##..','.....##...','....##....','#..##.....','.###......','.##.......','#..#......'],
 spd:['##...##...','.##...##..','..##...##.','...##...##','....##...#','....##...#','...##...##','..##...##.','.##...##..','##...##...'], def:['##########','##########','##......##','##......##','##......##','.##....##.','.##....##.','..##..##..','...####...','....##....'],
 crit:['....##....','....##....','..######..','..#....#..','###.##.###','###.##.###','..#....#..','..######..','....##....','....##....'], roll:['...#####..','..##...##.','.##.....#.','.#........','.#.....#..','.#....###.','.##..#####','..##...#..','...#####..','..........'],
 pump:['....##....','....##....','...####...','..######..','..######..','.########.','.###..###.','.########.','..######..','...####...'], fin:['......####','....####..','...##.....','..##......','.##.....#.','.##....##.','.#....##..','.#...##...','.#..##....','..###.....'],
 mag:['..#######.','..#.....#.','..#.###.#.','..#######.','..#.###.#.','..#######.','..#.###.#.','..#######.','..#######.','..........'], ctr:['##......##','###....###','.###..###.','..##..##..','...####...','...####...','.#..##..#.','..##..##..','.####.###.','#..#..#..#'],
 rip:['.###......','#####.....','#####.....','.###......','..###.....','...###....','....####..','.....####.','....#.#.#.','....#.#.#.'], last:['..######..','.########.','##.####.##','##..##..##','##########','.###..###.','..######..','..#.##.#..','..#.##.#..','..........']};
function icon(k,c='#1a1b15'){const e=mk(10,10),x=e.getContext('2d');x.fillStyle=c;ICON[k].forEach((r,j)=>[...r].forEach((q,i)=>q==='#'&&x.fillRect(i,j,1,1)));return e}
ICON.leg=ICON.legs;ICON.body=['##......##','###.##.###','##########','.########.','.########.','..######..','....##....','..######..','.########.','..##..##..'];ICON.fist=['..........','.##.##.##.','.##.##.##.','.##.##.###','##########','##########','#######.##','.########.','..######..','..######..'];ICON.knuck=['##.##.##..','##.##.##..','##########','#..#..#..#','#..#..#..#','##########','##########','.########.','..######..','..######..'];
// the skills and upgrades that came with the classes
Object.assign(ICON,{back:['##......##','####..####','##.####.##','#..####..#','#..####..#','#..####..#','#...##...#','....##....','....##....','..........'],storm:['...###....','.#######..','##########','##########','.########.','.....##...','....##....','...####...','.....##...','....#.....'],dump:['.##.......','.##.##....','.##.##.##.','.##.##.##.','....##.##.','.##....##.','.##.##....','....##.##.','.......##.','..........'],
 turret:['..........','.#####....','.#########','.#########','.#####....','...##.....','..####....','.##..##...','##....##..','#......#..'],
 dashcut:['.........#','#.......##','......###.','##...###..','....###...','#..###....','..###...#.','.###......','##.....##.','#.........'],
 hurlblade:['..####....','.#....##..','#......##.','#..##...#.','...###....','....###...','.#...##..#','.##......#','..##....#.','....####..'],
 whirl:['...#####..','..#.....#.','.#..###..#','#..#...#.#','#.#..#.#.#','#.#.##.#.#','#.#....#.#','#..####..#','.#......#.','..######..'],
 rush:['........##','..#.....##','..##....##','######..##','#######.##','#######.##','######..##','..##....##','..#.....##','........##'],
 haul:['..######..','..######..','..######..','..######..','..........','.#.####.#.','.########.','..######..','...####...','...####...'],
 digin:['.########.','.########.','.###..###.','.###..###.','.########.','..######..','...####...','....##....','##########','#.#.##.#.#'],
 arc:['#........#','##......##','.##....##.','..##..##..','...####...','....##....','...##.....','....##....','...##.....','....#.....'],
 well:['.########.','##########','###....###','##......##','##......##','##......##','##......##','..........','##......##','##......##'],
 wire:['..######..','.########.','.##.##.##.','.########.','..######..','....##....','.#..##..#.','.#..##..#.','.########.','....##....'],
 camo:['.........#','........#.','..#####...','.##..#.##.','##..#.#.##','##.#.##.##','.##.#..##.','..#####...','.#........','#.........'],
 decoy:['.##.......','.##...#...','####.#.#..','####..#...','####.#.#.#','.##...#.#.','.##..#.#..','.##...#.#.','#..#.#...#','#..#.#...#'],
 behind:['...####...','.##....##.','##......##','#........#','#..##.....','...##..#.#','..####.###','..####..#.','...##.....','..#..#....'],
 chaff:['#..#..#..#','..#..#..#.','#....#....','...#....#.','..........','...####...','...#..#...','...####...','...####...','...####...'],
 skip:['......##..','......##..','#..#####..','......##.#','##.#####..','.....##...','#.#######.','...##...#.','####....##','..........'],
 pinball:['##.......#','##......#.','..#....##.','...#...##.','....##..#.','....##...#','...#....##','..#.....##','##........','##........'],
 trail:['..........','....#.....','.#..##..#.','.##.##.##.','.##.##.##.','####.#####','##########','..........','##.####.##','..........'],
 slip:['..######..','.#......#.','#...#....#','#...#....#','#...#....#','#...####.#','#........#','#........#','.#......#.','..######..'],
 quick:['..........','....##....','....##....','##########','#...##...#','#...##...#','##########','....##....','....##....','..........'],
 steady:['....##....','....##....','..........','##.####.##','##.####.##','..........','....##....','....##....','..........','##########'],
 barrel:['..........','..........','#.........','##########','##########','#.##......','..##......','.##.......','.##.......','..........'],
 ripost:['...#......','..##......','.########.','..##....#.','...#....#.','.#....#...','.#....##..','.########.','......##..','......#...'],
 bleeder:['....#.....','...##.....','...###....','..####..#.','.######.#.','.#.####.##','.#.####.##','.##.###...','..####..#.','........#.'],
 longarm:['........##','.......###','#.....##..','##...##...','###.##....','.####.....','..##......','..........','.#......#.','##########'],
 plate:['########..','########..','..........','.########.','.########.','..........','..########','..########','..........','..........'],
 grudge:['..#####...','.#.....#..','#..##...#.','...##..###','.######.#.','.######...','.######...','..####....','..####....','..........'],
 immov:['...####...','...#..#...','...####...','....##....','..######..','....##....','#...##...#','##..##..##','.########.','...####...'],
 cells:['.##....##.','####..####','#..#..#..#','####..####','####..####','#..#..#..#','####..####','####..####','####..####','..........'],
 longarc:['##......##','##.#..#.##','....##....','...####...','...####...','....##....','..#....#..','.#......#.','##......##','##......##'],
 overload:['#....#...#','.#..##..#.','...##.....','..#####...','#....##..#','#...##...#','...##.....','..#.......','.#..#...#.','#...#....#'],
 soft:['..##......','.####.....','.####.....','.####..##.','..##..####','......####','.##...####','.##....##.','..........','.......##.'],
 cold:['....##....','.#..##..#.','..#.##.#..','...####...','##########','##########','...####...','..#.##.#..','.#..##..#.','....##....'],
 clean:['.........#','........##','#......##.','##....##..','.##..##...','..####....','...##.....','..........','##########','##########'],
 feet:['..##......','..##..##..','..###..##.','..####....','..#####.#.','..######..','.########.','##########','..........','.#.#.#.#..'],
 wind:['.....##...','....#..#..','.......#..','########..','..........','##########','..........','######....','......#...','....##....'],
 driveby:['........##','##.....##.','##....##..','.....##...','####.#..##','####...##.','......##..','.....##...','#.#.##.#.#','..........']});
const putIcons=(el,ink)=>el.querySelectorAll('canvas[data-i]').forEach(c=>{c.width=c.height=10;if(ICON[c.dataset.i])c.getContext('2d').drawImage(icon(c.dataset.i,c.dataset.c||ink),0,0)});
let panel='',sel=null,sock='',radioT=0,cardT=0,paused=true;
function toast(t,c='',ms=c==='boss'?3200:2200){const d=document.createElement('div');d.className=c;d.textContent=t;$('toasts').append(d);while($('toasts').children.length>4)$('toasts').firstChild.remove();setTimeout(()=>d.remove(),ms);return d}
let pullTip=null; // the line that tells you to get in and pull. It goes as soon as something has come off
// a level up: what it gave you, and that there is something to spend
function levelUp(l){const p=S.p,d=document.createElement('div');d.className='lvl';d.innerHTML=`<b>Level ${p.lvl}</b><span>${l.slice(0,3).join(', ')}</span><span>${l.slice(3).join(', ')}</span><span>${owed(p)}${TOUCH&&!gpOn?'':'. Press '+btnOf('pts')}</span>`;d.onclick=()=>openPanel('skills');$('toasts').querySelectorAll('.lvl').forEach(q=>q.remove());$('toasts').append(d);setTimeout(()=>d.remove(),5200)}
const many=(n,w)=>`${n} ${w} point${n===1?'':'s'}`,owed=p=>[p.sp&&many(p.sp,'stat'),p.pts&&many(p.pts,'skill')].filter(Boolean).join(' and ')+' to spend';
let radioQ=[]; // what comes after the line that is on
// then = let the line that is on finish first. On a small screen every line waits until the name of the stage is gone
function hear(t,s=8,then){if(then&&radioT>0||cardT>0&&innerWidth<900){radioQ.push([t,s]);if(radioQ.length>2)radioQ.shift();return}t=padWords(t);$('radio').innerHTML=t;$('radio').style.display='block';radioT=s;onAir_(t)}
function say(k,force){if(!force&&S.said[k])return;S.said[k]=1;hear(RADIO[k])}
function card(h,p,t=3,low){$('card').classList.toggle('low',!!low);$('card').querySelector('h2').textContent=h;$('card').querySelector('p').textContent=p;$('card').classList.add('on');cardT=t}
const bossIntro=(f,again)=>card(f.name,again?'Still carrying the damage from last time.':f.line,f.giant?again?1.3:2.1:2.6,f.giant);
function enterZone(){wipeFx();mapOld=true;see();card(ZONES[S.zone].name,ZONES[S.zone].job+(S.tier?` Shift ${S.tier+1}.`:''));S.said={};radioQ=[];radioT=0;$('radio').style.display='none';placeFinds();folkIn();dogIn();if(S.zone===TOWN)once('home')&&say('home',1);else say(S.zone,1);buildBar()}
// a slot on the bar: use what is in it, or go and put something there
function useSlot(i){const k=barOf()[i];if(!k)openPanel('skills');else S.p.sk[k]?want.cast=k:toast(`${SKILLS[k].name} is not learned yet`)}
// on a controller the skill button stands in front of the bar once, unless you moved a skill to a button of its own
function buildBar(){const p=S.p,all=[1,2,3,4,5].every(i=>padAt['sk'+i][0]==='m'),B_=i=>{const a='sk'+(i+1);return gpOn?all?gpNames()[padAt[a].slice(1)]:padName(padAt[a]).replaceAll(' ',''):keyTiny(bound[a][0])};$('bar').innerHTML=(gpOn&&all?`<span class="ltb">${gpNames()[padAt.mod.slice(1)]}</span>`:'')+barOf(p).map((k,i)=>k&&p.sk[k]?`<button data-s="${k}" class="${p.sk[k]?'':'off'}" aria-label="${SKILLS[k].name}"><canvas data-i="${k}"></canvas><em>${B_(i)}</em><i></i></button>`:'').join('')+`<button data-s="kit" aria-label="Dose"><canvas data-i="kit" data-c="#c2503f"></canvas><u id="kn">x${p.kits}</u><em>${tiny('kit')}</em></button><button data-s="fist" id="fb" aria-label="Put your weapons away, or take them out"><canvas data-i="fist"></canvas><em>${tiny('fist')}</em></button>`;putIcons($('bar'),'#c9c5b3');
 $('bar').querySelectorAll('button').forEach(b=>b.onpointerdown=e=>{if(e.button)return;e.stopPropagation();if(TOUCH)aim.on=0;b.dataset.s==='fist'?drawFists():b.dataset.s==='kit'?want.kit=1:useSlot(barOf().indexOf(b.dataset.s))})}
const memo={};const put=(k,v,f)=>{if(memo[k]!==v){memo[k]=v;f(v)}};
function hud(dt){const p=S.p;put('film',!!unveil(),v=>$('hud').classList.toggle('film',v));put('hot',heatNow()>0||held||held2,v=>$('hud').classList.toggle('hot',!!v));put('grip_',!!(held||held2),v=>$('hud').classList.toggle('grip',v));
 put('hp',round(p.hp)+'/'+D.hp,v=>{$('hull').firstChild.style.width=p.hp/D.hp*100+'%';$('hull').lastChild.textContent=v.replace('/',' / ')});
 put('pr',round(p.pr)+'/'+D.pr,()=>{$('pr').textContent=round(p.pr);$('ndl').style.height=p.pr/D.pr*100+'%'});put('sta',round(max(0,p.sta??D.sta)),v=>{$('sta').firstChild.style.width=min(100,v/D.sta*100)+'%';$('sta').classList.toggle('dry',v<=0)});put('foc',inFocus,v=>{$('sta').classList.toggle('foc',!!v);$('tfoc').classList.toggle('on',!!v)});lowT-=dt;put('low',lowT>0,v=>$('dial').classList.toggle('low',v));
 put('xp',p.lvl+'|'+p.xp,()=>$('xp').firstChild.style.width=p.xp/needXp(p.lvl)*100+'%');put('who',`Level ${p.lvl}`,v=>$('who').textContent=v);
 put('pts',p.pts+(p.sp||0)+openWays(),v=>{const b=$('tabs').children[1];b.textContent=`Level up +${v}`;b.style.display=v>0?'':'none';b.classList.toggle('pts',v>0)});
 put('t2',isA('mage')?'Cast':'Shoot',v=>$('thit2').textContent=v);put('kn',p.kits,v=>{$('kn').textContent='x'+v});
 for(const b of $('bar').children){const k=b.dataset.s;if(k==='kit'){b.classList.toggle('no',!p.kits);continue}if(k==='fist'){b.classList.toggle('up',handsOnly());continue}if(!k)continue;b.classList.toggle('up',k==='camo'&&!!p.camo||k==='digin'&&p.dig>0||k==='slip'&&p.slip>0||k==='dump'&&p.dump>0||k==='trail'&&p.burn>0);const c=max(0,p.cd[k]||0);b.lastChild.style.height=c/cdOf(k)*100+'%';b.classList.toggle('no',!!p.sk[k]&&p.pr<costOf(k))}
 {const M=classMeter();put('cln',M?M[0]:'',v=>{$('cls').style.display=v?'':'none';$('cls').firstChild.textContent=v});if(M){put('clv',round(clamp(M[1],0,1)*100),v=>$('cls').querySelector('b').style.width=v+'%');put('cll',!!M[2],v=>$('cls').classList.toggle('lit',v));put('clg',isA('runner'),v=>$('cls').classList.toggle('gears',v))}}
 if(!S.p.torn&&ripTarget())say('rip');{const t=!cut&&cutTarget();if(t)say('cut');put('cutb',t&&eyesOnly()?SLICE:'',v=>{$('cutb').textContent=v;$('cutb').style.display=v?'block':'none'})}
 put('am',D.arms.filter(A=>A.w.mag&&A.i<2).map(A=>{const st=armState(A.i);return`${A.w.name} ${st.rl>0?'reloading':(st.am??A.w.mag)+' / '+A.w.mag}`}).join(', '),v=>$('ammo').textContent=v);
 const o=chat?null:near(),u=o&&!p.over?({depot:'Open depot',chest:'Open locker',cache:'Open sealed locker',keep:'Pick it up',plate:'Take the plate',lift:'Ride up to the Landing'}[o.k]??labelOf(o))+btnTip('use'):'';const off=ripTarget(),hot_=eyesOnly();put('rip_',!!(off||o?.k==='core'),v=>$('use').classList.toggle('rip',v));put('use',off?hot_?`Rip ${partName(off,ripPart(off))} off`:'':o?.k==='core'&&!hot_?'':u+(u&&o.k==='talk'&&dealOf(o.who)?'\n'+dealOf(o.who):''),v=>{const[a,b]=v.split('\n');$('use').textContent=a;if(b){const s=document.createElement('small');s.textContent=b;$('use').append(s)}$('use').style.display=v?'block':'none'});
 const Q_=questLines(),town=S.zone===TOWN,main=town?S.away?'Ride back when you are ready':'The lift goes on from here':S.cleared?'Take the lift in the arena':S.boss===3&&!S.trg?'Something is coming':S.boss===1||S.boss===3?`Scrap ${FOES[ZONES[S.zone][S.boss===3||giantNow()?'giant':'boss']].name}`:arenaNow()?`${beatAt(S.p)?.n||'Here'}: ${stillUp(arenaNow()).length} still standing`:'Get to the yellow door';
 const asks=Q_.slice(0,town?4:1).map(q=>`<div class="${q[0]===(town?0:2)?'hot':''}">${q[1]}${q[2]?` <b>${q[2]}</b>`:''}</div>`).join('');put('q',main+S.jobs.map(j=>j.n).join()+asks,()=>$('quest').innerHTML=`<div>${main}</div>`+asks+S.jobs.filter(j=>!j.done).slice(0,1).map(j=>`<div>${JOBS.find(q=>q.id===j.id).text} <b>${j.n+'\u00a0/\u00a0'+j.need}</b></div>`).join(''));
 const B=S.E.find(e=>FOES[e.k].boss)||miniNow();put('bn',B?B.mini||B.k:'',v=>{$('boss').style.display=v?'block':'none';if(v)$('boss').firstChild.textContent=MINIS[v]?.n||FOES[v].name});if(B)put('bh',round(B.hp/B.mx*400),v=>$('boss').querySelector('b').style.width=v/4+'%');put('bs',B&&FOES[B.k].giant?GIANTS[B.k].secs(B):'',v=>{const q=$('boss').lastChild;q.style.display=v?'':'none';q.innerHTML=v&&v.split('|').map(t=>{const[a,b]=t.split(' ');return`<span>${a}${[...b].map(c=>`<i class="s${c}"></i>`).join('')}</span>`}).join('')});
 if(radioT>0&&(radioT-=dt)<=0){$('radio').style.display='none';airT=null}if(cardT>0&&(cardT-=dt)<=0)$('card').classList.remove('on');if(radioT<=0&&radioQ.length&&!(cardT>0&&innerWidth<900))hear(...radioQ.shift());talkStep(dt)}
function miniMap(){const c=$('mm').getContext('2d'),s=3,w=168/s,h=112/s;drawMap(c,s,-clamp(S.p.x/T-w/2,-4,W-w+4),-clamp(S.p.y/T-h/2,-4,H-h+4))}

// ---- panels ----
const TABS={gear:'Gear',look:'Look',skills:'Skills',shop:'Depot',map:'Map',menu:'Menu'};
const atDepot=()=>S.props.some(o=>o.k==='depot'&&hypot(o.x-S.p.x,o.y-S.p.y)<90);
function openPanel(k){if(S.p.over||k==='look'&&S.zone!==TOWN)return;panel=k==='skills'&&!picking&&S.p.sp>0&&!(S.p.pts>0)&&!openWays()?'stats':k;if(k==='look')lkWas=[];if(k!=='keys')asking=null;paused=true;letGo();if(cut)endCut();keysNow();sel=null;slotOn='';$('panel').classList.add('on');render();$('pb').scrollTop=0}
function closePanel(){panel='';asking=askSaid=null;picking=false;five='';paused=false;keysNow();$('panel').classList.remove('on');document.activeElement?.blur?.();buildBar();save()}
const builtOf=it=>it.slot==='arm'?ARMS[baseOf(it.from)]?.w||'':'';
const mainStat=it=>it.slot==='weapon'||builtOf(it)?`${builtOf(it)?round(it.val*it.str):it.val} damage`:it.slot==='arm'?`${it.str}x strength`:it.slot==='head'||it.slot==='leg'||it.slot==='body'?(it.aff?.[0]&&AFFIX[it.aff[0][0]]?it.aff[0][1]+'% '+AFFIX[it.aff[0][0]][0]:'no bonus'):it.slot==='plating'?`+${it.val} health`:it.slot==='boiler'?`+${it.val} energy`:it.slot==='back'?`back arms hit ${it.val}% harder`:RAR[it.rar].n+' module';
const told=it=>`${it.name}, ${RAR[it.rar].n.toLowerCase()} ${SLOTS[it.slot].toLowerCase()}, level ${it.lvl}, ${mainStat(it)}`;
// a piece of gear as a picture you can press. The edge under it is how rare it is, the arrow is whether it beats what you wear
const tile=(it,o={})=>`<button class="tile ${sel===it?'sel':''} ${o.c||''} ${it.keep?'kept':''}" data-e="${it.id}" style="--r:${RAR[it.rar].g}" title="${it.name}" aria-label="${o.where?o.where+': ':''}${told(it)}"><canvas data-g="${it.id}"></canvas></button>`;
// the same with words next to it, for the depot
const row_=(it,price)=>`<button class="it ${sel===it?'sel':''}" data-e="${it.id}" style="--r:${RAR[it.rar].g}"><canvas data-g="${it.id}"></canvas><span>${it.name}</span><small>Level ${it.lvl}, ${mainStat(it)}</small><b>${price} scrap</b></button>`;
const findIt=id=>[...S.p.inv,...Object.values(S.p.eq),...(S.shop||[])].find(i=>i&&i.id==id);
const putPics=el=>el.querySelectorAll('canvas[data-g]').forEach(c=>{const it=findIt(c.dataset.g);if(!it)return;c.width=c.height=PW;c.getContext('2d').drawImage(itemPic(it),0,0)});
function compare(it,k){const p=S.p,o=p.eq[k],f=()=>({'Damage a second':dps(),'Health':D.hp,'Energy':D.pr,'Energy a second':D.regen,'Critical %':D.crit*100,'Move speed':D.spd,'Limb damage %':D.tear*100,'Defense %':(1-D.guard)*100,'Skill damage %':D.skill*100}),H=p.hp,Q=p.pr,F=p.fist;p.fist=0;stats();const a=f();p.eq[k]=it;stats();const b=f();p.eq[k]=o;p.fist=F;stats();p.hp=H;p.pr=Q;
 const n_=v=>v.toFixed(v<20&&v%1?1:0),L=Object.keys(a).filter(k=>abs(a[k]-b[k])>.05);
 L.sort((p,q)=>abs(b[q]/(a[q]||1)-1)-abs(b[p]/(a[p]||1)-1));
 const top=L.length?L.map(k=>`<div class="${b[k]>a[k]?'good':'bad'}"><span>${k}</span><s>${n_(a[k])}</s><b>${n_(b[k])}</b></div>`).join(''):'<p>No change to your main numbers.</p>';
 return top+lineDiff(o,it)}
// every line an item carries, by what it is: its extra lines, a rank of a skill, a class trait, a unique's rule. v = how much, t = the words on the card
function linesOf(it){const m=new Map;if(!it)return m;
 for(const[k,v]of it.aff||[])m.set('a:'+k,{v,t:`${v}% ${k==='leech'||k==='guard'?'':'more '}${AFFIX[k][0]}`.replace('more critical','added critical')});
 if(it.plus&&SKILLS[it.plus])m.set('p:'+it.plus,{v:1,t:`+1 rank of ${SKILLS[it.plus].name}`});
 const F=typeof traitOf==='function'&&traitOf(it);if(F)m.set('f:'+it.cls+it.slot,{v:F[2][it.rar],t:F[3](F[2][it.rar])});
 if(it.text)m.set('u:'+(it.uniq||it.name),{v:null,t:it.text});return m}
// what fitting it adds, loses and changes among those lines, so nothing you give up goes unseen
function lineDiff(o,it){const A=linesOf(o),B=linesOf(it),out=[];
 for(const[k,x]of B){const y=A.get(k);if(!y)out.push(`<div class="good ln"><span>${x.t}</span><s></s><b>Gained</b></div>`);else if(x.v!==y.v&&x.v!=null)out.push(`<div class="${x.v>y.v?'good':'bad'} ln"><span>${x.t}</span><s>${y.v}</s><b>${x.v}</b></div>`)}
 for(const[k,y]of A)if(!B.has(k))out.push(`<div class="bad ln"><span>${y.t}</span><s></s><b>Lost</b></div>`);
 return out.length?`<h4 class="lnh">Lines${o?'':' (the place is empty)'}</h4>${out.join('')}`:''}
// What fitting something would do to the whole rig: every main number as a share of what it is now, added up. Under 0 = weaker than what is in that place
function tally(it,k){const p=S.p,o=p.eq[k],H=p.hp,Q=p.pr,F=p.fist,f=()=>[[dps(),1],[D.hp/D.guard,1],[D.spd,1],[D.pr,.3],[D.regen,.3],[D.tear+1,.3],[D.skill,.4],[D.scrap,.2]];p.fist=0;stats();const a=f();p.eq[k]=it;stats();const b=f();p.eq[k]=o;p.fist=F;stats();p.hp=H;p.pr=Q;return a.reduce((n,[v,w],i)=>n+w*(b[i][0]-v)/(v||1),0)+fitWorth(it)-fitWorth(o||{})}
// only against what is fitted: an empty place is no reason to throw something out. Uniques and anything you keep stay
const weaker=it=>{if(it.uniq||it.keep)return false;const l=sockets(it).filter(k=>S.p.eq[k]);return l.length>0&&l.every(k=>tally(it,k)<-.001)},forScrap=it=>ceil(worth(it)*.35);
// everything in the pack goes, apart from what you marked to keep and what there is only one of. It asks once: allAsk = until when a second press counts as yes
const spare=it=>!!(it.uniq||it.keep);let allAsk=0;
const scrapWeak=()=>scrapThese(S.p.inv.filter(weaker)),scrapAll=()=>scrapThese(S.p.inv.filter(i=>!spare(i)));
// ---- pack settings, kept on this device: cap = the pack holds 100 (0 = no limit), auto = anything weaker than what you wear turns to scrap as you pick it up ----
const PSET='drysteam-1-pack';let packCfg={cap:1,auto:0};try{Object.assign(packCfg,JSON.parse(localStorage.getItem(PSET))||{})}catch{}
const packApply=()=>{INV=packCfg.cap?100:Infinity};packApply();
function setPack(k,v){packCfg[k]=v;try{localStorage.setItem(PSET,JSON.stringify(packCfg))}catch{}packApply()}
const scrapOne=(it,why)=>{const n=forScrap(it);S.p.scrap+=n;snd('coin');toast(`${why}${it.name} scrapped for ${n}`);return n};
// picking something up. True = it stays on the floor
function takeItem(i){const p=S.p,it=i.it;
 if(packCfg.auto&&weaker(it)){scrapOne(it,'');return false}
 if(p.inv.length>=INV){const l=p.inv.filter(x=>!x.keep&&!x.uniq);if(!l.length){if(!i.full){i.full=1;toast('Pack is full')}return true}
  let w=l[0];for(const x of l)if(worth(x)<worth(w))w=x; // the weakest: lowest level and grade, never a kept one or a unique
  if(!it.uniq&&worth(it)<=worth(w)){scrapOne(it,'Pack full: ');return false}
  p.inv=p.inv.filter(x=>x!==w);if(sel===w)sel=null;scrapOne(w,'Pack full: ')}
 p.inv.push(it);toast(it.name,'r'+it.rar);snd('gear');return false}
function scrapThese(l){const p=S.p;if(!l.length)return 0;const n=l.reduce((n,i)=>n+forScrap(i),0);p.inv=p.inv.filter(i=>!l.includes(i));p.scrap+=n;snd('coin');toast(`${l.length} scrapped for ${n}`);return l.length}
const gunLine=w=>w.mag?`<li>${w.mag} round${w.mag>1?'s':''}, ${w.rl}s to reload${w.n?`, ${w.n} pellets a shot`:''}</li>`:'';
// what an empty place is for
const BLANK={back:()=>D.arms.some(A=>A.i>1)?'Your back arms are bolted straight to your shoulder blades. An outrigger carries them out at your sides.':'An outrigger goes here. It carries a second pair of arms out at your sides.',weapon:()=>'Bare fist. It hits as hard as the arm it is on.',weapon2:()=>S.p.eq.weapon?'Steadying the main weapon, which is worth 20% more damage.':'Bare fist. It hits as hard as the arm it is on.',weapon3:()=>hasArm('weapon3')?'Claws, until you put something in it.':'It needs a back arm first.',weapon4:()=>hasArm('weapon4')?'Claws, until you put something in it.':'It needs a back arm first.',
 arm1:()=>'Standard issue. Rip a better one off something.',arm2:()=>'Standard issue. Rip a better one off something.',arm3:()=>'Room for one more arm. Rip one off a hurt machine and graft it here.',arm4:()=>'Room for one more arm. Rip one off a hurt machine and graft it here.',head:()=>'Standard issue. Rip a better one off something.',body:()=>'Standard issue. Kill enough machines and one of them leaves a body worth taking.',legs:()=>'Standard issue. Rip a better pair off something.',plating:()=>'Nothing between you and the next hit.',boiler:()=>'Running on the reserve cell.',module:()=>'A free socket.'};
let slotOn=''; // the place on the rig you pressed. The pack shows what goes there
const whereIs=it=>Object.keys(SOCK).find(k=>S.p.eq[k]===it);
function detail(it,where){const p=S.p;if(!it)return slotOn?`<div class="det"><button class="x" id="dx" aria-label="Close">Close</button><h2>${SOCK[slotOn]}</h2><p>${BLANK[slotOn]()}</p>${p.inv.some(i=>sockets(i).includes(slotOn))?'<p>What fits it is lit up in your pack.</p>':'<p>Nothing in your pack fits it.</p>'}</div>`:'';
 const bw=builtOf(it),wt=it.type||bw,w=wt&&WEAPONS[wt],l=sockets(it),at_=whereIs(it);if(where!=='eq'&&!l.includes(sock))sock=l.includes(slotOn)?slotOn:bestSock(it)||'';
 const f_=it.aff.map(([k,v])=>`<li>${v}% ${k==='leech'||k==='guard'?'':'more '}${AFFIX[k][0]}</li>`).join('').replaceAll('more critical','added critical')+(typeof trigLi==='function'?trigLi(it):''),i_=HANDS[['arm1','arm2','arm3','arm4'].indexOf(sock)];
 return`<div class="det item"><button class="x" id="dx" aria-label="Close">Close</button><div class="top" style="--r:${RAR[it.rar].g}"><canvas data-g="${it.id}"></canvas><div><h2>${it.name}</h2><small>${RAR[it.rar].n} ${SLOTS[it.slot].toLowerCase()}, level ${it.lvl}</small>${it.slot==='module'?'':`<strong>${mainStat(it).replace(/^./,c=>c.toUpperCase())}</strong>`}</div></div>
 ${GUNSAY[wt]?`<p>${GUNSAY[wt]}</p>`:''}${bw?`<p>The forearm is ${/^[AEIOU]/.test(w.name)?'an':'a'} ${w.name.toLowerCase()}. No hand on it, so it can't hold anything else.</p>`:''}<ul>${w?`<li>${(1/w.swing*(it.rt||1)).toFixed(1)} ${w.mag?'shots':'hits'} a second, ${round(it.val*(it.str||1)*w.dmg*(w.n||1))} ${w.mag?'a shot':'a hit'}</li>${gunLine(w)}${w.tear>1.2?'<li>Takes limbs off clean</li>':''}`:it.slot==='arm'?`<li>Works at ${round(it.rt*100)}% speed</li><li>${round(it.val*.8*it.str*WEAPONS.fist.dmg*FIST.cross.dmg)} a punch, bare-handed</li>`:it.slot==='back'?`<li>Carries your back arms out at your sides, clear of the first pair${D.arms.some(A=>A.i>1)?'':'. You have none yet: rip one off a hurt machine'}</li>`:''}${f_}${fitLines(it)}${it.text?`<li><b>${it.text}</b></li>`:''}</ul>${fitFor(it)}
 ${where==='eq'?`<p>Fitted: ${SOCK[at_].toLowerCase()}. ${p.inv.length>=INV-(at_==='arm3'||at_==='arm4'?1:0)?'Your pack is full, so it has to stay on. Scrap something first.':offTip()}</p>`:!l.length?'<p><b>Both your hands are weapons.</b> Take one of those arms off to hold this.</p>':`${l.length>1?`<div class="row soc">${l.map(k=>`<button data-k2="${k}" class="${k===sock?'on':''}" aria-pressed="${k===sock}">${SOCK[k]}${p.eq[k]?'':' <small>empty</small>'}</button>`).join('')}</div>`:''}${bw&&p.eq[i_]?`<p>Your ${p.eq[i_].name} goes back in the pack.</p>`:''}<div class="cmp">${compare(it,sock)}</div>`}
 <div class="row act">${where==='inv'?`${l.length?'<button class="go" id="deq">Fit it</button>':''}<button id="dsc">Scrap for ${forScrap(it)}</button>${upBtn(it)}<button id="keep" class="${it.keep?'on':''}" aria-pressed="${!!it.keep}">${it.keep?'Kept':'Keep'}</button>`:where==='shop'?`<button class="go" id="dby" ${p.scrap<worth(it)*2||p.inv.length>=INV?'disabled':''}>Buy for ${worth(it)*2}</button>`:where==='eq'?`<button id="duf" ${p.inv.length>=INV-(at_==='arm3'||at_==='arm4'?1:0)?'disabled':''}>Take it off</button>${upBtn(it)}`:''}</div></div>`}
// one press takes off what you wear: a right click, or the button for it on a controller (OFFBTN in pad.js). No room for it: it stays on, and its card says why
function quickOff(it){const k=it&&whereIs(it);if(!k)return'';const ok=unfit(k);sel=ok?null:it;slotOn=ok?'':k;sock='';document.activeElement?.blur?.();render();if(!ok)snd('blip',140);return ok?k:''}
const offTip=()=>gpOn?`${gpNames()[OFFBTN]} takes it straight off.`:TOUCH?'':'A right click takes it straight off.';
addEventListener('contextmenu',e=>{if(panel!=='gear'||gpOn||e.pointerType==='touch'||e.pointerType==='pen')return;const q=e.target.closest?.('.place [data-e]');if(q)quickOff(findIt(q.dataset.e))});
// take everything off, or put it away for now
// a pack this big has to be in some order: weapons, then arms, heads, bodies, legs and the rest, the best of each first
const PACKED=['weapon','arm','head','body','leg','back','plating','boiler','module'],sorted_=l=>{const n=i=>(PACKED.indexOf(i.slot)+1||9)*10+(i.type&&GUNS.includes(i.type)?1:0);return[...l].sort((a,b)=>n(a)-n(b)||(a.type&&b.type&&a.type!==b.type?a.type<b.type?-1:1:0)||worth(b)-worth(a)||b.id-a.id)};
// ---- the gear page: the rig in the middle, every place on it around it, the pack underneath ----
const PLACES=()=>{const p=S.p,arms=p.eq.arm3||p.eq.arm4||!backOff()&&p.inv.some(i=>i.slot==='arm'),b3=k=>hasArm(k);return{l:[arms&&'arm3','arm1',b3('weapon3')&&'weapon3','weapon'],r:['arm2',arms&&'arm4','weapon2',b3('weapon4')&&'weapon4']}};let allNums=false;
const NEAR={weapon:'Right hand',weapon2:'Left hand',weapon3:'Back hand',weapon4:'Back hand',arm1:'Right arm',arm2:'Left arm',arm3:'Back arm',arm4:'Back arm',head:'Head',body:'Body',legs:'Legs',back:'Backpack',plating:'Plating',boiler:'Battery',module:'Module'};
function place(k){if(!k)return'<div class="place"></div>';const p=S.p,it=p.eq[k],i=HANDS.indexOf(k),own=i>=0&&builtIn(i),on=slotOn===k||sel&&!whereIs(sel)&&sock===k&&panel==='gear',c=`${on?'aim':''} ${p.fist&&i>=0?'off':''}`;
 return`<div class="place">${own?`<button class="tile own ${c}" data-e="${p.eq['arm'+(i+1)].id}" style="--r:${RAR[p.eq['arm'+(i+1)].rar].g}" aria-label="${SOCK[k]}: part of the arm"><canvas data-g="${p.eq['arm'+(i+1)].id}"></canvas></button>`:it?tile(it,{where:SOCK[k],c}):`<button class="tile none ${c}" data-s="${k}" aria-label="${SOCK[k]}: empty"><canvas data-i="${i>=0?hasArm(k)?i>1?'arm':'fist':'':k.replace(/\d/,'')}" data-c="#6f6e5f"></canvas></button>`}${it||own?'':`<span>${NEAR[k]}</span>`}</div>`}
function rigStats(){const L=[['Damage a second',round(dps())],['Health',D.hp],['Defense',round((1-D.guard)*100)+'%'],...allNums?[['Energy',D.pr],['Stamina',D.sta],['Critical',round(D.crit*100)+'%'],['Size',FRAMES.name(D.frame)],['Level',S.p.lvl],['Scrap',S.p.scrap]]:[]];return`<div class="stats">${L.map(([a,v])=>`<div><b>${v}</b>${a}</div>`).join('')}</div>`}
function allBtn(){const l=S.p.inv.filter(i=>!spare(i)),n=S.p.inv.length-l.length,on=performance.now()<allAsk;return`<button id="every" class="${on?'sure':''}" ${l.length?'':'disabled'}>${!l.length?'All of it is kept':on?`Sure? Scrap all ${l.length}`:`Scrap all, +${l.reduce((n,i)=>n+forScrap(i),0)}`}</button>${on&&n?`<small>${n} marked or unique ${n>1?'stay':'stays'}</small>`:''}`}
function gearPage(b){const p=S.p;if(sel&&!whereIs(sel)&&!sockets(sel).includes(sock))sock=sockets(sel).includes(slotOn)?slotOn:bestSock(sel)||'';const G=new Map(p.inv.map(i=>[i,sockets(i).map(k=>tally(i,k))])),weak=new Set(p.inv.filter(weaker)),better=i=>G.get(i).some(v=>v>.001),w=sel&&whereIs(sel)?'eq':'inv',fits=i=>!slotOn||sockets(i).includes(slotOn);
 b.innerHTML=`<div class="gear"><div><div class="doll"><div class="side">${PLACES().l.map(place).join('')}</div><button id="turn" aria-label="Turn the rig"><canvas id="rigc"></canvas></button><div class="side">${PLACES().r.map(place).join('')}</div></div><div class="body">${['head','body','legs','back','plating','boiler','module'].map(place).join('')}</div>
  <div class="hd"><h3>Pack</h3><b>${p.inv.length}${isFinite(INV)?` of ${INV}`:''}</b>${p.inv.length?`<button id="weak" ${weak.size?'':'disabled'}>${weak.size?`Scrap ${weak.size} weaker, +${[...weak].reduce((n,i)=>n+forScrap(i),0)}`:'Nothing weaker in it'}</button>${allBtn()}`:''}</div>
  <div class="pack">${sorted_(p.inv).map(i=>tile(i,{c:`${weak.has(i)?'low':better(i)?'up':''} ${fits(i)?'':'dim'}`})).join('')||'<p>Nothing yet. Pull arms off hurt machines, or open lockers.</p>'}</div></div>
  <div class="info">${detail(sel,w)||`${rigStats()}<div class="row"><button id="nums" class="quiet">${allNums?'Fewer numbers':'All numbers'}</button>${HANDS.some(k=>p.eq[k])?`<button id="strip" class="quiet" ${p.inv.length+HANDS.filter(k=>p.eq[k]).length>INV?'disabled':''}>Take every weapon off</button>`:''}${S.zone===TOWN?'<button id="tolook">Change your look</button>':''}</div>`}</div></div>`;
 const all=q=>b.querySelectorAll(q);
 all('[data-e]').forEach(q=>q.onclick=()=>{const it=findIt(q.dataset.e),at_=whereIs(it);if(sel===it){sel=null;slotOn=''}else{sel=it;if(at_)slotOn=at_}sock='';render()});
 all('[data-s]').forEach(q=>q.onclick=()=>{slotOn=slotOn===q.dataset.s&&!sel?'':q.dataset.s;sel=null;sock='';render()});
 if($('dx'))$('dx').onclick=()=>{sel=null;slotOn='';render()};
 if($('tolook'))$('tolook').onclick=()=>{panel='look';sel=null;slotOn='';$('pb').scrollTop=0;render()};
 if($('strip'))$('strip').onclick=()=>{stripAll();sel=null;render()};if($('nums'))$('nums').onclick=()=>{allNums=!allNums;render()};
 rigPic($('rigc'));$('turn').onclick=()=>{rigDir=(rigDir+1)%4;rigPic($('rigc'))};
 if($('duf'))$('duf').onclick=()=>{unfit(whereIs(sel));render()};
 if($('deq'))$('deq').onclick=()=>{const k=sock;equip(sel,k);slotOn=whereIs(sel)||'';render()};
 if($('dup'))$('dup').onclick=()=>{const c=upCost(sel);if(p.scrap<c||!canUp(sel))return;p.scrap-=c;upgradeItem(sel);stats();snd('coin');render()};
 if($('dsc'))$('dsc').onclick=()=>{p.scrap+=forScrap(sel);p.inv.splice(p.inv.indexOf(sel),1);sel=null;snd('coin');render()};
 if($('weak'))$('weak').onclick=()=>{scrapWeak();sel=null;render()};
 if($('every'))$('every').onclick=()=>{if(performance.now()<allAsk){allAsk=0;scrapAll();sel=null}else{allAsk=performance.now()+4000;snd('gear');setTimeout(()=>{if(panel==='gear'&&allAsk&&performance.now()>=allAsk){allAsk=0;render()}},4050)}render()};if($('keep'))$('keep').onclick=()=>{sel.keep=sel.keep?0:1;snd('gear');render()};}
// the rig as it stands, drawn with the game's own renderer
let rigDir=0;const rigPad=desk(74,80);
// calm = nothing held up, box = the piece of the picture to keep, t = seconds into a walk on the spot
function rigPic(c,calm=0,box=0,t=0){const p=S.p,w=74,h=80,still_={sw:-1,cbt:0,wk:0,ct:0,kt:0,hf:0,jump:0,lnd:0,dash:0,run:0,gd:0,par:0,pf:0,fx:0,over:0,...(t?{wk:t*4.6}:{})},keep={x:p.x,y:p.y,face:p.face,mA:p.mA},R0=[rigNow,swT,heroQ,lookQ,busyT,heroStep,shV,turn_];for(const k in still_)keep[k]=p[k];Object.assign(p,still_,{x:w/2,y:h-21,face:[PI/2,PI-.35,-PI/2,.35][rigDir]});p.mA=p.face;rigNow=heroQ=lookQ=shV=null;turn_={q:null};const A0={},SL=[...slides];for(const k in p.ar){A0[k]={...p.ar[k]};Object.assign(p.ar[k],{face:p.face,t:0,sw:-1,act:calm?0:1})}slides.splice(0,4,1,1,1,1);
 const T0=trail,M0=[...muz],G=g;g=rigPad.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#3b3c33';g.fillRect(0,0,w,h);onShow=calm?0:1;studio=1;try{drawHero()}finally{onShow=studio=0;g=G}{const[x,y,W_,H_]=box?box():[0,0,w,h];c.width=W_;c.height=H_;c.getContext('2d').drawImage(rigPad,x,y,W_,H_,0,0,W_,H_)}trail=T0;M0.forEach((m,i)=>muz[i]=m);Object.assign(p,keep);for(const k in A0)Object.assign(p.ar[k],A0[k]);slides.splice(0,4,...SL);[rigNow,swT,heroQ,lookQ,busyT,heroStep,shV,turn_]=R0}
// ---- the moves page: worked out from the same tables the fight uses, so it can't be wrong ----
// l, r = the button, w = wait, then click, e = either button
const fold=L=>{L=[...new Set(L)];for(let hit=1;hit;){hit=0;for(let i=0;i<L.length&&!hit;i++)for(let j=i+1;j<L.length&&!hit;j++){const a=L[i],b=L[j],d=[...a].flatMap((c,n)=>c===b[n]?[]:[n]);if(d.length===1&&'lr'.includes(a[d[0]])&&'lr'.includes(b[d[0]])){L.splice(j,1);L[i]=a.slice(0,d[0])+'e'+a.slice(d[0]+1);hit=1}}}return L};
// every finisher of a set with the shortest clicks that get you there
function routes(set){const T=SETS[set],o=OPEN[set]||OPEN.any,out={};let l=[['l',o.l],['r',o.r]];for(let n=0;n<6&&l.length;n++){const more=[];for(const[c,k]of l){const m=T[k];if(!m.l){const q=out[k]=out[k]||[];if(!q.length||q[0].length===c.length)q.push(c)}else{more.push([c+'l',m.l],[c+'r',m.r]);if(m.w)more.push([c+'w',m.w])}}l=more}for(const k in out)out[k]=fold(out[k]);return out}
const doesWhat=m=>[m.all||ROUND[m.m]?'hits everything around you':m.slam?'cracks the floor around you':'',m.head?'goes for the head':'',m.ticks?'stays in and keeps biting':'',m.kb<0?'drags them to you':m.kb>=(m.arm?200:1.5)?'throws them back':'',THRUST[m.m]&&!(m.kb<0)?'long reach':'',m.stun>=.5?'stuns':'',(m.dmg||1)>=1.25&&!m.arm&&!m.head?'hits hardest':''].filter(Boolean).slice(0,3).join(', ');
function movesPage(){const set=D.set==='claw'?'blade':D.set,T=SETS[set],mage=isA('mage'),gun=shooter()||mage,R=routes(set),hands=D.arms.filter(A=>isMelee(A)&&A.i<2&&A.type!=='fist').map(A=>WEAPONS[A.type].name),name=set==='fist'?'Bare hands':set==='four'?'Four arms':set==='pair'?hands.join(' and '):hands[0]||WEAPONS[set].name,
  chip=c=>{if(gun)c=c==='r'?'w':c==='e'?'l':c;return`<kbd class="${c}">${{l:chipOf('hit'),r:chipOf('shot'),e:'Either',w:!gpOn&&!TOUCH&&bound.hit[0]?.[0]==='M'?'Wait, click':'Wait, press'}[c]}</kbd>`},row=(n,t,keys)=>`<div class="mv"><div><b>${n}</b>${t?`<p>${t[0].toUpperCase()+t.slice(1)}</p>`:''}</div><div>${keys}</div></div>`;
 return`<h3>${name}</h3><p>The button you press as a blow lands decides where it goes.${gun?` ${mage?capped(btnOf('shot'))+' is your lightning':'You carry a gun, so '+btnOf('shot')+' fires it'}: wait a beat before ${btnOf('hit')} instead.`:''}</p>
 ${Object.keys(R).sort((a,b)=>R[a][0].length-R[b][0].length).map(k=>row(T[k].name,doesWhat(T[k]),R[k][0].split('').map(chip).join(''))).join('')}
 <h3>Any time</h3>${mage?row('Lightning',(freeHand()!==null?'two quick bolts, then a heavy one, all out of your free hand':holding(0)?'two quick bolts, then a heavy one, off the tips of what you hold':'a bolt from each hand, then a heavy one from both')+'. It costs nothing and feeds your battery',`<kbd class="e">Hold ${btnOf('shot')}</kbd>`)+row('Flashover',(freeHand()===null?'both arms':'your free hand goes')+' up, then one strike out of the sky where you point. It breaks walls and sets off every charge it touches','<kbd class="e">Hold both</kbd>'):''}${gun||!D.lead||D.lead.i?'':row('Power attack','slow, and it hits more than three times as hard','<kbd class="e">Hold both</kbd>')}${row('Lunge','out of a dodge or a sprint',chip('e'))}${row('Counter','right after a parry',chip('e'))}
 <h3>The beat</h3><p>The bar under your feet shows it. Press on the bright part, right as a hit lands: the next one comes sooner, costs less and hits ${round(BEAT.bonus*100-100)}% harder, and more with every one in a row.</p>`}
// what has the focus, as something that can be found again after the page is redrawn
const handle=q=>{if(!q||!$('pb').contains(q))return'';if(q.id)return'#'+q.id;for(const k of['e','s','n','pg','k','k2','st','w','dye','p','cls','b5','lk','lp','lg','kb','dv'])if(q.dataset[k]!=null)return`[data-${k}="${q.dataset[k]}"]`;return''};
function render(){const p=S.p,b=$('pb'),keepOn=handle(document.activeElement);if(panel!=='skills'){picking=false;five=''}if(panel!=='keys')asking=askSaid=null,askSure='',bindTab='';$('pt').innerHTML=Object.keys(TABS).filter(k=>(k!=='shop'||atDepot())&&(k!=='look'||S.zone===TOWN)).map(k=>`<button class="${tabOf(panel)===k?'on':''}" data-t="${k}">${TABS[k]}${k==='skills'?nPill(p.pts+(p.sp||0)):''}</button>`).join('')+'<button data-t="">Close</button>';$('pt').querySelectorAll('button').forEach(q=>q.onclick=()=>q.dataset.t?($('pb').scrollTop=0,turnTo(q.dataset.t)):closePanel());
 padxOn();if(panel==='gear')gearPage(b);
 if(panel==='look')lookPage(b);
 if(panel==='keys')keysPage(b);
 if(panel==='moves'){b.innerHTML=whoHead()+movesPage();pageButtons(b)}
 if(panel==='skills')picking?classPage(b):skillsPage(b);
 if(panel==='stats')statsPage(b);
 if(panel==='shop')depotPage(b);
 if(panel==='menu')menuPage(b);
 if(panel==='help')helpPage(b);
 if(panel==='map'&&S.zone===TOWN){b.innerHTML=`<h2>${ZONES[TOWN].name}</h2><div class="twn"><canvas id="big" width="${TMAP.w*TMAP.s}" height="${TMAP.h*TMAP.s}"></canvas><ul class="asks who">${Object.keys(DEALS).map(k=>`<li><b>${k==='brandt'&&tale().open?'The empty frame':FOLK[k].name}</b>${jobOf(k)}</li>`).join('')}</ul></div>`;townMap($('big').getContext('2d'))}
 else if(panel==='map'){b.innerHTML=`<h2>${ZONES[S.zone].name}, ${explored()}% explored</h2><canvas id="big"></canvas><p class="leg">${[['fff','you'],['5d8a55','shelter'],['ffcf33','locker'],['f1ead0','left behind'],['b8662f','the door'],...(S.props.some(o=>o.vault&&!o.done)?[['','dotted ring: a sealed vault is in there somewhere']]:[]),...(S.props.some(o=>o.k==='find'&&!o.done)?[['7fc9c6','asked for']]:[])].map(([c,t])=>`<span>${c?`<i style="background:#${c}"></i>`:''}${t}</span>`).join('')}</p>`;bigMap($('big'));const l=questLines();if(l.length)b.insertAdjacentHTML('beforeend',`<h3>Asked of you</h3><ul class="asks">${l.map(q=>`<li>${q[1]}${q[2]?` <b>${q[2]}</b>`:''}</li>`).join('')}</ul>`)}
 b.querySelectorAll('[data-k2]').forEach(q=>q.onclick=()=>{sock=q.dataset.k2;render()});putIcons(b,'#c9c5b3');putPics(b);if(keepOn)b.querySelector(keepOn)?.focus({preventScroll:true});clearOf(b)}
// on a small screen the words about a thing lie over the page: what you tapped must not end up under them
function clearOf(b){const d=b.querySelector('.det'),t=d&&getComputedStyle(d).position==='fixed'&&b.querySelector('.it.sel,.tile.sel');if(!t)return;const r=t.getBoundingClientRect(),D=d.getBoundingClientRect();if(r.right>D.left&&r.left<D.right&&r.bottom>D.top-10)b.scrollTop+=r.bottom-D.top+12}
