// ===== GUNS: what every gun looks like. All of them are cut from the same stock: a slate slab with a lit top edge, a bone side plate with a slit in it, a black ribbed barrel, one hazard mark =====
// Drawn pointing right, seen from the side and from above. One letter is one pixel, the dark edge round it is added for you.
// 1-4 slate, 5-8 black, a-d bone, s-v bright steel, h i hazard, r rust, x a hole, g the gap between a railgun's rails, m barrels that turn
const GUNINK={1:'slate0',2:'slate1',3:'slate2',4:'slate3',5:'steel1',6:'dark1',7:'dark2',8:'dark3',a:'pearl0',b:'pearl1',c:'pearl2',d:'pearl3',s:'steel0',t:'steel1',u:'steel2',v:'steel3',h:'haz0',i:'haz1',r:'rust1'};
// at = where the hand is [column, row], mz = the row the barrel is on. top = the same gun from above, on the row the hand is on
const GUNART={
 rivet:{at:[5,5],mz:3,side:`
..1111111111...........
.122222222221..........
.12aaaa222223555555555s
.23bxxb32222266666666 x
.3333333333337.77.77.78
..4478...4hi4..........
...678...3223..........
...67....3233..........
..........33...........`,top:`
..11111111115555.55.55.
.12aaaa222223666666666s
..33333333337777.77.77.`},
 smg:{at:[9,5],mz:3,side:`
....11111111111........
.1112222222222215555...
12aaaaab222222223666555s
23bxxxbb33332222 37777778
23bbbbcc33333333.4.....
.3444444.4478...........
...3223...678...........
...3223...67............
...4hi4.................
....44..................`,top:`
.11111111111111115555.5.
12aaaaab22222222366666665
.33333333333333337777.7.`},
 cannon:{at:[4,5],mz:2,side:`
....1111111111111111.
..112222222222222221s
.122aab2ss2ss2ss2222x
.23bxxbttuttuttu3333x
..3bbcc3uu3uu3uu4444.
..44783.33.33.34.....
..678...777..........
.6678................
.677.................`,top:`
...111111111111111111
.12aabb2s22s22s22222s
...333333333333333333`},
 scatter:{at:[9,5],mz:3,side:`
........11111111............
.11...1122222222155555555555.
12221112aaaab222366666666666x
22332222bxxxb2223777777777777
33..3333bbbcc333466666666666x
4.....4444783444iihhiihh7777.
.........678...33333333......
.........67....44444444......`,top:`
.........1111111555555555555
.1111111122222226666666666666
12222aaaab22222288888888888 8
.333333332222222666666666666
.........3333333777777777777`},
 chain:{at:[7,6],mz:4,side:`
....111111111.................
..11222222222155mmmmmmmmmmm55.
.122aaaab222336 88888888888 7.
.223bxxxb32236 mmmmmmmmmmmm 6x
.333bbbbb32237 88888888888 7..
..44ccccc34447 mmmmmmmmmmm77..
....44784444444...............
......678.4hihi4..............
......67..322223..............
..........322223..............
...........3333...............`,top:`
...11111111115mmmmmmmmmmmm5
..12222222222588888888888886
.12aaaaab22225mmmmmmmmmmmmm5
..23333333333788888888888887
...33333333337mmmmmmmmmmmm7`},
 rifle:{at:[13,6],mz:4,side:`
...........5555555.................
..........6xh66666x................
............77..77.................
1111....111111111111111............5555
2222111122aaaaab22222223ssssssssssst6666x
23333222233bxxxbb3322234ttttttttttuu7777x
33...3333333333333333334..............
44.........4478.4hi4..............
4...........678.3223.............
............67...33..............`,top:`
.111.....11111111111111...........555
122221111222222222222223ssssssssss6666
12aaa2222aaaaaab2222223ttttttttttt7777
.333.....33333333333333...........777`},
 shell:{at:[7,6],mz:3,side:`
.........1111111..........
.11.....1222222215555555555
1222111122aaaab2366666666666
22322222 2bxxxb2377777777777x
33..33332bbbbbb2378888888888x
4.......3cccccc3367777777777x
....44783333333 4hihihihihi.
......678..444...........
......67.................`,top:`
.........1111111.5555555555
.1111111122222215666666666666
122222222aaaaab25777777777777
.3333333322222226666666666666
.........3333333.7777777777`},
 needle:{at:[7,4],mz:2,side:`
.......1111111................
.11..11222222215555555555555..
12221122aaab222266666666666665s
23332222bxxb322377777777777778x
3...333333333334.888888888888.
......4478.4i4................
.......678.323................
.......67...33................`,top:`
.......1111111.5555555555555
.111112aaab2222566666666666665
.......3333333.7777777777777`},
 harpoon:{at:[8,5],mz:3,side:`
.........................a......
.....1111111111...........aa.....
.1111222222222215555.......baa...
12222aaaab222222666666ttttttsaaas
23333bxxxb333333777777uuuuuutbbbb
3..333bbbb33334.8888.......cbb...
.....4478.33333...........cc.....
......678.3hhh3..........c......
......67..3iii3..................
...........333...................`,top:`
.....1111111111.5555......aa
.111122222222222666666ttttsaaaas
12222aaaaab22222666666uuuutbbbbb
.....3333333333.7777......cc`},
 rail:{at:[10,7],mz:3,side:`
.......1111111.....55......55......55......
..1111122222221111111111111111111111111111s
.1222222aaaaa22222222222222222222222222222s
12222aaabbbbb23ggggggggggggggggggggggggggg.
2333bbbxxxxbb34ggggggggggggggggggggggggggg.
2333.bbbbbbcc31111111111111111111111111111s
33...cccccccc32222222222222222222222222222s
4.....444478443333333333333333333333333333.
.........678.4hi4..77......77......77......
.........67...33...........................`,top:`
.......11111111111111111111111111111111111s
.111122222222222222222222222222222222222222
12222aaaaaab223gggggggggggggggggggggggggggg
12333bxxxxbb223gggggggggggggggggggggggggggg
.33333333333331111111111111111111111111111s
.......4444444333333333333333333333333333333`}};
// the White Hare's sidearm: long, thin, one hand
GUNART.pistol={at:[3,4],mz:2,side:`
..11111111........
.1222222225555555.
.2baab22236666666x
.33bb333347777777.
..678.4h..........
..67..............
.677..............`,top:`
.1111111115555555.
.2aab22226666666s
.3333333337777777.`};
// Guns with no grip: this is only what sticks out of the forearm, the rest of the gun is the arm (caseArt in rig.js). Column 0 is the end of the arm
GUNART.armgun={at:[0,2],mz:2,side:`
45555555555.
46666666666s
47878787878x
46868686868s
.7777777777.`,top:`
45555555555.
47878787878s
.7777777777.`};
GUNART.armchain={at:[0,4],mz:4,side:`
44.mmmmmmmmm5.
4536666666666x
443888888888..
44.mmmmmmmmm5.
4536666666666x
443888888888..
44.mmmmmmmmm5.
4537777777777x
.44...........`,top:`
44mmmmmmmmmm5.
4566666666666x
44mmmmmmmmmm5.
4577777777777x
44mmmmmmmmmm5.`};
// the harpoon gun with nothing in it: the same gun without its spike
GUNART.harpoon0={...GUNART.harpoon,side:GUNART.harpoon.side.split('\n').map(r=>r.slice(0,22)).join('\n'),top:GUNART.harpoon.top.split('\n').map(r=>r.slice(0,22)).join('\n')};
// ---- turning the letters into a picture ----
const gunPics=new Map,rowsOf=s=>s.split('\n').slice(1);
function gunGrid(type,top){const G=GUNART[type],R=rowsOf(top?G.top:G.side),h=R.length,w=max(...R.map(r=>r.length));return{R,w,h,ox:G.at[0],oy:top?(h-1)/2:G.at[1],mz:top?0:G.mz-G.at[1]}}
const gunGrids={},gridOf=(type,top)=>gunGrids[type+top]||(gunGrids[type+top]=gunGrid(type,top));
// how far out the muzzle is, and how far above the hand
const muzzleOf=(type,top)=>{const q=gridOf(type,top?1:0);return[q.w-q.ox,q.mz]};
function gunColor(ch,i,j,glow,spin){if(ch==='x')return INK;if(ch==='g')return glow>.02?['#3b5f86','#6fa7dc','#bfe0ff','#ffffff'][min(3,floor(glow*2.6+((i*7+j*3+floor(clock*30))%5)*.28))]:(i+j)%4?'#0f100c':'#1d1f19';if(ch==='m'){const v=(j+floor(spin))%3;return RAMP.steel[v]}const q=GUNINK[ch];return q?RAMP[q.slice(0,-1)][+q.slice(-1)]:null}
// a gun at any angle, as a picture with the hand in the middle. It is read back pixel by pixel, so tilting it leaves no holes and no blur
const GP=110;
function gunPic(type,a,k,glow,spin,dim,flat){const c=cos(a),s=sin(a),top=!flat&&abs(c)<.5?1:0,q=gridOf(type,top),f=top?s>0?-1:1:c<0?-1:1,A=round(a/.0524)*.0524,K=round(k*12)/12,id=[type,top,f,round(A*1000),K,glow>.02?round(glow*6)+'.'+floor(clock*30)%5:0,/m/.test(GUNART[type].side)?floor(spin)%3:0,dim].join();
 let im=gunPics.get(id);if(im)return im;if(gunPics.size>500)gunPics.clear();
 im=mk(GP,GP);const x=im.getContext('2d'),D=x.createImageData(GP,GP),p=new Uint32Array(D.data.buffer),C_=cos(A),S_=sin(A),m=GP/2;
 for(let Y=0;Y<GP;Y++)for(let X=0;X<GP;X++){const u=X+.5-m,v=Y+.5-m,d=(u*C_+v*S_)/K,n=(-u*S_+v*C_)*f,i=floor(d+q.ox+.5),j=floor(n+q.oy+.5),ch=q.R[j]?.[i];if(!ch||ch==='.'||ch===' ')continue;const col=gunColor(ch,i,j,glow,spin);if(col)p[Y*GP+X]=c32(dim?dimmed(col):col)}
 const L=c32(LINE),P=p.slice();for(let Y=1;Y<GP-1;Y++)for(let X=1;X<GP-1;X++){const o=Y*GP+X;if(!P[o]&&(P[o-1]||P[o+1]||P[o-GP]||P[o+GP]||P[o-GP-1]||P[o-GP+1]||P[o+GP-1]||P[o+GP+1]))p[o]=L}
 x.putImageData(D,0,0);gunPics.set(id,im);return im}
// glow = how charged it is, spin = how far the barrels have turned
function drawGun(x,y,type,a,k=1,o={}){const im=gunPic(type,a,k,o.glow||0,o.spin||0,o.dim?1:0,o.flat);if(o.cut){const c=cos(a),s=sin(a);g.save();g.beginPath();const[d0,d1]=o.cut,w=9;g.moveTo(x+c*d0-s*w,y+s*d0+c*w);g.lineTo(x+c*d1-s*w,y+s*d1+c*w);g.lineTo(x+c*d1+s*w,y+s*d1-c*w);g.lineTo(x+c*d0+s*w,y+s*d0-c*w);g.clip();g.drawImage(im,round(x)-GP/2,round(y)-GP/2);g.restore();return}g.drawImage(im,round(x)-GP/2,round(y)-GP/2)}
