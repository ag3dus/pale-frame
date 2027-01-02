// ===== THE BACKPACK'S SHAPE: the outrigger on your back takes the look of any machine, like the other pieces on Ansel's page (S.p.look.back), and its own color (S.p.look.c.back) =====
// Each machine's shoulders decide which family of pack it gets. Same letters as YOKEART: 1 to 4 the paint light to dark, k a dark gap, L and l the light in a slot, j and J the ball the arm turns on
const YK_FAM={bottles:'tank',reel:'tank',ball:'tank',dome:'tank',cube:'tank',crate:'tank',
 wedge:'fin',dart:'fin',feathers:'fin',quills:'fin',wings:'fin',flare:'fin',horn:'fin',cvane:'fin',csail:'fin',cleaf:'fin',cthorn:'fin',lames:'fin',cbit:'fin',
 mast:'mast',pylon:'mast',tower:'mast',insulator:'mast',stack:'mast',cone:'mast',
 shell:'shell',mantle:'shell',rag:'shell',cap:'shell',cram:'shell',scrap:'shell',cfile:'shell',cdoor:'shell',
 none:'bare',bare:'bare'};
const ykArt=s=>s.split('\n').filter(r=>r.length).join('\n');
// one family: inner block, outer block, and the plate seen from behind and from the side. The other side's inner block swaps its slot light
const YK_SET={
 tank:{inner:`
.1112.
122223
1kkkk3
12LL23
122233
.3333.`,outer:`
..lLl..
.11112.
1222223
1kkkkk3
1222233
1222233
.33334.
..jjJ..`,plate:[`
.12...12.
1222.1223
12L2.1L23
12L2.1L23
1kkk2kkk3
1222.1223
1223.1233
1223.1233
1223.1233
.233.233.`,`
.11.
1122
1223
12L3
12L3
1kk3
1223
1223
1233
.33.`]},
 fin:{inner:`
..12..
.1122.
112223
12kL23
12kL23
.2333.`,outer:`
...12..
..1122.
.112223
1222233
12kL233
.12233.
..jjJ..`,plate:[`
1.......3
12.....23
122...223
.122.223.
..12223..
.112L233.
1122L2233
.12kLk23.
..12223..
..12223..
...123...
...123...
....3....`,`
1...
12..
122.
1222
12k3
12L3
12L3
12k3
1223
.123
..13
...3`]},
 mast:{inner:`
..12..
.1122.
.1kk3.
122223
12kL23
.3333.`,outer:`
..lLl..
..122..
.11223.
.12223.
1122233
1222233
.33334.
..jjJ..`,plate:[`
...121...
...1L2...
...1L2...
..11223..
..1kkk3..
..12223..
.112L233.
.1kkkkk3.
.1222223.
..12223..
..12233..
...133...
....3....`,`
.1..
.L2.
.L2.
1122
1kk3
1223
1L23
1kk3
1223
.123
.123
..13`]},
 shell:{inner:`
.1112.
122223
1kkkk3
122223
12LL33
.3333.`,outer:`
.lLLLl.
1111112
1222223
1kkkkk3
1222233
.33334.
..jjJ..`,plate:[`
.1111122.
112222223
122222223
1kkkkkkk3
122222233
122LLL233
1kkkkkkk3
.1222233.
.1222233.
..12233..
...133...
....3....`,`
.11.
1122
1223
1kk3
1223
1L23
1L23
1kk3
1223
.123
..13`]},
 bare:{inner:`
.12.
1223
1L23
1L23
.33.`,outer:`
..lLl..
..122..
..123..
.11223.
.12233.
..33...
..jjJ..`,plate:[`
1.......2
.1.....2.
..1...2..
...1L2...
...1L2...
...1L2...
...1L2...
...123...
...123...
...123...
....3....`,`
1...
.1..
..12
..L3
..L3
..13
..13
..13
...3`]}};
// in YOKEART's shape: each piece a list of [front, behind, side]
const YK_ART={};for(const[f,q]of Object.entries(YK_SET)){const i=ykArt(q.inner),m=i.split('\n').map(r=>[...r].reverse().join('')).join('\n'),o=ykArt(q.outer);
 YK_ART[f]={inner:[i,i,i],innerm:[m,m,m],outer:[o,o,o],plate:['',ykArt(q.plate[0]),ykArt(q.plate[1])].map(t=>t&&'\n'+t)};for(const n of['inner','innerm','outer'])YK_ART[f][n]=YK_ART[f][n].map(t=>'\n'+t)}
const ykFamily=k=>!k||k==='worn'||k==='own'?'':YK_FAM[MECH[k]?.pd]||'shell';
let ykNow='',ykKey=''; // ykKey: the machine the pack is taken from, for its own shoulder plates and trim
// whose look the pack takes: its own Backpack pick, or else the body's, so a pack never looks like it came off another machine
const ykWhose=L=>{const k=L?.back&&L.back!=='worn'&&L.back!=='own'?L.back:L?.body&&L.body!=='worn'&&L.body!=='own'?L.body:'hero';return MECH[k]?k:'hero'};
// the same drawing as yokePic, from the family's art when there is one
{const yp=yokePic,cache=new Map;yokePic=function(n,dir,r,l,wide){const A=YK_ART[ykNow]?.[n];if(!A)return yp(n,dir,r,l,wide);const id=[ykNow,n,dir,r[1],l[0],wide].join();let q=cache.get(id);if(q)return q;if(cache.size>120)cache.clear();
 let R=A[dir].split('\n').slice(1);if(!R.length)return yp(n,dir,r,l,wide);const v=R.length>>1;
 for(let i=0;i<wide;i++){const w=R[0].length;if(n==='plate'&&dir!==2){if(i&1)continue;const c=w>>1;R=R.map(s=>s.slice(0,c)+s[c]+s.slice(c,c+1)+s[c]+s.slice(c+1));R.splice(v,0,R[v]);continue}const m=n==='outer'?w>>1:n==='plate'?(w>>1):(n==='inner')===(dir===1)?w-2:1;R=R.map(s=>s.slice(0,m)+s[m]+s.slice(m));if(i&1)R.splice(v,0,R[v])}
 const w=R[0].length,h=R.length,B=painter(w+2,h+2),J=RAMP.joint,C={1:r[0],2:r[1],3:r[2],4:r[3],k:J[3],L:l[0],l:l[1],j:J[0],J:J[2]};R.forEach((s,j)=>[...s].forEach((c,i)=>c!=='.'&&C[c]&&B.dot(i+1,j+1,C[c])));
 q=[B.done(),w/2+1,h/2+1];cache.set(id,q);return q}}
// the block at the end of each back arm is that machine's own shoulder plate, in the pack's paint and its trim, on a joint
{const yp=yokePic,cache=new Map;yokePic=function(n,dir,r,l,wide){const o=MECH[ykKey];if(n!=='outer'||!o)return yp.apply(this,arguments);const id=[ykKey,dir,r[1],wide].join();let q=cache.get(id);if(q)return q;if(cache.size>120)cache.clear();
 const w=min(7,(o.sw||5)+1)+wide,h=min(4,(o.sh||3)+1),W_=w+12,H_=h+16,x=6,y=12,B=shaper(painter(W_,H_,H_)),J=RAMP.joint,TR=o.tr?RAMP[o.tr]:null,side=dir===2;
 B.R(x+w/2-2,y+h-1,4,4,J,{clean:1});B.R(x+w/2-1,y+h+2,2,1,J.map(()=>J[3]),{clean:1}); // the joint the arm turns on
 try{PADS[o.pd||'wedge'](B,{x,y,w:side?ceil(w*.8):w,h,s:1,C:r,z:1,TR,k3:J[3]})}catch(e){return yp.apply(this,arguments)}
 q=[B.done(),x+w/2,y+h/2];cache.set(id,q);return q}}
// the hero's pack: its family from the look, its paint from its own color if it has one
{const dy=drawYoke;drawYoke=function(put,V,X,sy,tw,W,r,l){const L=S?.p?.look,c=L?.c?.back,was=ykNow,wk=ykKey,K=ykWhose(L),f=K==='hero'?'':ykFamily(K);
 const R=c?shadesOf(c):r;const o=dy.call(this,(z,fn)=>put(z,()=>{const w=ykNow,v=ykKey;ykNow=f;ykKey=K;try{fn()}finally{ykNow=w;ykKey=v}}),V,X,sy,tw,W,R,l);ykNow=was;ykKey=wk;return o}}
// Ansel's page: a Backpack tab, seen from behind
LKP.back='Backpack';
{const lb=lkBox;lkBox=function(){if(lkAt!=='back')return lb.apply(this,arguments);const y=chestAt[1]-12;return[21,round(y),32,32]}}
{const lt=lkTile;lkTile=function(a){if(lkAt!=='back')return lt.apply(this,arguments);const w=lkArm;lkArm=3;try{return lt.apply(this,arguments)}finally{lkArm=w}}}
{const lp=lookPage;lookPage=function(b){lp(b);if(lkAt==='back'&&!S.p.eq.back){const h=b.querySelector('.lkb>p');if(h){const e=document.createElement('p');e.className='lkn';e.textContent='Put an outrigger on your back to see it here.';h.after(e)}}}}
