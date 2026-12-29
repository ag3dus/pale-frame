// ===== PICTURES: what every piece of gear looks like in the menus. Weapons, arms, heads and legs are drawn by the code that draws them in the game, so a picture can't lie =====
const PW=36;                      // a picture is this many pixels square
// Plates, batteries and modules are never seen in the game itself, so they are drawn here, in the letters of guns.js plus a few: A-D charge, G green, L lamp
const GEARINK={A:'#bfe0ff',B:'#6fa7dc',C:'#3b5f86',D:'#1f3040',G:'#3f8f51',L:'#e08a34',R:'#c23a2a',M:'#a8925c',N:'#7d673c',O:'#554628',P:'#342b19'};
const GEARART={
 'Quorum':`
........................
.........222222.........
........21111112........
........21xxxx12........
........21xLLx12........
........21xLLx12........
........21xxxx12........
........21111112........
.22222..33333333..22222.
.21112............21112.
.21x12..11111111..21x12.
.21x12..1xxxxxx1..21x12.
.21112..1xLxxLx1..21112.
.33333..1xxxxxx1..33333.
........1xLxxLx1........
.22222..1xxxxxx1..22222.
.21112..11111111..21112.
.21x12............21x12.
.21x12..22222222..21x12.
.21112..21xxxx12..21112.
.33333..21xLLx12..33333.
........21111112........
........33333333........
........................`,
 'Running Count':`
........................
..11111111111111111111..
.1222222222222222222223.
.12xxxxxxxxxxxxxxxxxx23.
.12xLLLxxLLLxxxxLLxxx23.
.12xLxLxxLxLxxxxxLxxx23.
.12xLxLxxLxLxxxxxLxxx23.
.12xLxLxxLxLxxxxxLxxx23.
.12xLLLxxLLLxxxxLLLxx23.
.12xxxxxxxxxxxxxxxxxx23.
.1222222222222222222233.
..13333333333333333333..
....12......12......12..
....13......13......13..
...1223....1223....1223.
........................`,
 'Second Voice':`
....121..121..121..121..
....1x1..1x1..1x1..1x1..
....1x1..121..1x1..121..
....121..121..121..121..
....122..122..122..122..
....122..122..122..122..
....122..122..122..122..
..11111111111111111111..
.1222222222222222222223.
.12LL2LL2LL2LL2LL2LL223.
.12LL2LL2LL2LL2LL2LL223.
.1222222222222222222223.
.12LL2LL2LL2LL2LL2LL223.
.12LL2LL2LL2LL2LL2LL223.
.1222222222222222222233.
..13333333333333333333..
....33............33....`,
 'Hull Plate':`
...111111111111111111...
..12222222222222222223..
.1222222222222222222233.
122s222222222222222s2233
122222aaaaaaaaaa22222233
12222abbbbbbbbbbb2222233
12222abbxxxxxxbbc2222233
.1222abbbbbbbbbbc222233.
.1222bbbbbbbbbbcc222233.
..1222cccccccccc222233..
..12222222222222222233..
..1s2222222222222222s3..
...122hihihihihihi2233..
...122222222222222233...
....1222r222222222233...
....12222222222222233...
.....1222222222222233...
......122222222222233...
.......13333333333333...`,
 'Field Shell':`
....1111........1111....
..1122223......12222233.
.122222223....1222222233
122aaaab2233331222bbb233
12abbbbbc22222222bbbcc33
12bbxxbbc22222222bxxcc33
.2bbbbbcc3222222bbbccc3.
.3ccccc33322222333ccc33.
..33333.3222222223.333..
.......122222222223.....
......12s22222222s33....
......122222222222233...
......122ihihihihi233...
......122222222222233...
.......1222r2222222333..
.......122222222222333..
........33333333333.....`,
 'Layered Plate':`
..11111111111111111111..
.1222222222222222222223.
12s22222222222222222s233
122222222222222222222233
.33333333333333333333333
...111111111111111111...
..12aaaaaaaaaaaaaaab23..
..1abbbbbbbbbbbbbbbbc3..
..1abbxxxxxxxxxxxxbbc3..
..1bcccccccccccccccc33..
...333333333333333333...
....1111111111111111....
...122222222222222223...
...1222hihihihihi22233..
...1222222222222222233..
....33333333333333333...
......111111111111......
......1222r2222223......
.......3333333333.......`,
 'Cell Pack':`
......555....555......
......667....667......
...1111111111111111...
..122222222222222223..
..12aaaaaaaaaaaaab23..
..12ab8888888888bc23..
..12a8AABBBBBBBB8c23..
..12a8ABBBBBBBBC8c23..
..12a8BBBBBBBBBC8c23..
..12a8BBBBBBBBCC8c23..
..12a8DDDDDDDDDD8c23..
..12a8BBBBBBBBCC8c23..
..12a8CCCCCCCCCC8c23..
..12ab8888888888cc23..
..12bcccccccccccccc3..
..122hihihihihihi223..
..122222222222222223..
..1333333333333333333.
...444..........444...`,
 'Twin Cell':`
...555......555....
...667......667....
.1111111..1111111..
1222222231222222233
12a888b2312a888b233
12a8AB82312a8AB8c33
12a8BB82312a8BB8c33
12a8BB82312a8BB8c33
12a8DD82312a8DD8c33
12a8BB82312a8BB8c33
12a8BC82312a8BC8c33
12a8DD82312a8DD8c33
12a8BC82312a8BC8c33
12a8CC82312a8CC8c33
12b888c2312b888c233
1222222231222222233
12hihih3312hihih333
1222222231222222233
.3333333..3333333..`,
 'Counterweight':`
.......55555555.......
......5t......t5......
......5t......t5......
......55t....t55......
.....MMMMMMMMMMMM.....
....MNNNNNNNNNNNNO....
...MNNsNNNNNNNNsNNO...
..MNNNNNNNNNNNNNNNOP..
..MNNNNaaaaaabNNNNOP..
.MNNNNabNNNNNaaNNNNOP.
.MNNNNNNNNNNaabNNNNOP.
.MNNNNNNNNaabNNNNNNOP.
MNNNNNNNaabNNNNNNNNNOP
MNNNNNNaabNNNNNNNNNNOP
MNNNNNNaaaaaaaabNNNNOP
MNNNNNNNNNNNNNNNNNNNOP
MhhiihhiihhiihhiihhiOP
MhiihhiihhiihhiihhiiOP
ONNNNNNNNNNNNNNNNNNNOP
.OOOOOOOOOOOOOOOOOOOP.
..PPPPPPPPPPPPPPPPPP..`,
 'Deep Cell':`
.......55555.......
......5666667......
....11111111111....
...1222222222223...
..122aaaaaaaab223..
..12555555555553...
..1266666666667s3..
..12a8888888888c3..
..12a8AABBBBBC8c3..
..12a8DDDDDDDD8c3..
..12a8ABBBBBCC8c3..
..12a8DDDDDDDD8c3..
..12a8BBBBBBCC8c3..
..12a8DDDDDDDD8c3..
..12a8BBBBBCCC8c3..
..12a8888888888c3..
..12555555555553...
..1266666666667s3..
..122hihihihih223..
..12222222222223...
.1333333333333333..
.4444.......4444...`,
 'Servo Bus':`
..55.55..55..55.55..
..67.67..67..67.67..
.111111111111111111.
12222222222222222223
12s2aaaaaaaaaaaa2s23
122ab8888888888bc223
122a8LL8GG8GG888c223
122a8LL8GG8GG888c223
122ab8888888888cc223
12222cccccccccc22233
12s22222222222222s33
.33333333333333333r.
..67.67..67..67.67..
..67.67..67..67.67..
.r8..8..88...8...8r.`,
 'Relay Pack':`
.1111111111111111111..
122222222222222222223.
12aaaab2aaaab2aaaab23.
12a888c2a888c2a888c23.
12a8L8c2a8L8c2a8G8c23.
12a888c2a888c2a888c23.
12bcccc2bcccc2bcccc23.
122222222222222222223.
122hihihihihihihi2223.
122222222222222222223.
.33333333333333333333.
..7.7..7.7..7.7..7.7..
..7.7..7.7..7.7..7.7..
..r.7..7.r..7.7..r.7..`,
 'Survey Lens':`
......11111111......
....112222222233....
...12255555555233...
..1225667777665233..
.122567888888765233.
.12567888DDD888652333
.1256788DCCCD88752333
.1256788CBBCCD8752333
.125678DCABBCD8752333
.1256788CBBCCD8752333
.1256788DCCCD88752333
.12567888DDD888652333
.122567888888765233..
..1225667777665233s..
...12255555555233.67.
....1122222222333.67.
.....1hihihihi33..67.
......33333333...r7..`,
 'Governor Core':`
......5555555......
....55666666655....
...5661111111665...
..56112aaaaab2165..
.561a8888888888b65.
.561a8RR8888RR8c67.
561a88RAARRAARR8c67
561a8888ABBA8888c67
561a888ABBBBA888c67
561a888BBAABB888c67
561a888ABBBBC888c67
561a8888BBCC8888c67
561a88RCCRRCCRR8c67
.561a8RR8888RR8c67.
.561b8888888888c67.
..56112ccccccc167..
...5661111111667...
....66777777777....`,
 'Arc Trail':`
.55..............55.
5667............5667
5667..A......A..5667
.67..AB.A..A.BA..67.
.11111B.BAAB.B11111.
122222CBBCCBBC222223
12aaab8CB88BC8aaab23
12a88c88BCCB88a88c23
12a8Lc888BB888a8Lc23
12a88c88BCCB88a88c23
12bccc8CB88BC8bccc23
122222CBBCCBBC222223
12hihi.B.BB.B.hihi33
.33333..C..C..33333.
.67..............67.
5667............5667
.77..............77.`,
 'Roll Call':`
.....66666666666......
....6...........6.....
...6.............6....
...67............67...
.111111111..111111111.
122aa88aab3122aa88aab3
12a88888ab312a88888ab3
12aaaaaaab312aaaaaaab3
12a8888aab312a888888b3
12aaaaaaab312aaaaaaab3
12a88888ab312a8888aab3
12aaaaaaab312aaaaaaab3
12a888aaab312a88888ab3
122bbbbbb23122bbbbbb23
.333333333..333333333.`,
 'Soft Hands':`
....11...11...11......
...12a3.12a3.12a3.....
...12b3.12b3.12b3.....
...1LL3.1LL3.1LL3.....
...12b3.12b3.12b3.11..
...12b3.12b3.12b312a3.
...1LL3.1LL3.1LL312b3.
...12222222222223LL3..
...12aaaaaaaaaab2b3...
...12aLLLLLLLLab233...
...12bLLLLLLLLbb23....
...122bbbbbbbbb233....
....1hihihihihih3.....
....1ihihihihihi3.....
.....56666666677......
.....56666666677......`,
 "Headsman's Belt":`
.11111.111111111.11111.
12aaab12aaaaaaab12aaab3
12a88b12a555555b12a88b3
12a88b12a5RRRR6b12a88b3
12a88b12a5R..R6b12a88b3
12a88b12a5RRRR6b12a88b3
12a88b12a566666b12a88b3
12bbbb12bbbbbbbb12bbbb3
.33333.333333333.33333.
..67....6677766....67..
..67....67i7i76....67..
........67i7i76........
........67i7i76........
.........77777.........`};
// letters to a picture, with the dark edge round it
function inkPic(s){const R=s.split('\n').slice(1),h=R.length,w=max(...R.map(r=>r.length)),c=mk(w+2,h+2),x=c.getContext('2d'),on=(i,j)=>{const q=R[j]?.[i];return q&&q!=='.'&&q!==' '};
 for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){const col=on(i,j)?GEARINK[R[j][i]]||gunColor(R[j][i],i,j,0,0):[-1,0,1].some(a=>[-1,0,1].some(b=>on(i+a,j+b)))?LINE:0;if(col){x.fillStyle=col;x.fillRect(i+1,j+1,1,1)}}return c}
// the part of a picture that has something in it: [x, y, w, h]
function inkBox(c){const w=c.width,h=c.height,d=pixels(c).data;let a=w,b=h,e=-1,f=-1;for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(d[(j*w+i)*4+3]){a=min(a,i);b=min(b,j);e=max(e,i);f=max(f,j)}return e<0?[0,0,1,1]:[a,b,e-a+1,f-b+1]}
// draw something into a picture of its own instead of onto the screen
function aside(w,h,draw){const c=mk(w,h),x=c.getContext('2d',{willReadFrequently:true}),G=g,cw=castW;g=x;x.imageSmoothingEnabled=false;castW=[];try{draw()}finally{g=G;castW=cw}return c}
// a weapon laid across the corner, grip at the bottom. The long ones are drawn a little shorter so they fit
function weaponPic(type){let c,b,k=1;for(let n=0;n<9;n++,k-=.06){c=aside(130,130,()=>weaponArt(65,65,-PI/4,type,0,0,k,[-SQ2,-SQ2]));b=inkBox(c);if(b[2]<=PW&&b[3]<=PW)break}return[c,b]}
const SQ2=Math.SQRT1_2,itemPics=new Map;
const gearName=it=>it.uniq?it.name:Object.keys(GEARART).find(n=>it.name.includes(n))||{plating:'Hull Plate',boiler:'Cell Pack',module:'Servo Bus',back:'Outrigger'}[it.slot];
function itemPic(it){const id=it.type||(it.from?it.slot+it.from:gearName(it));let p=itemPics.get(id);if(p)return p;
 let c,b;if(it.type)[c,b]=weaponPic(it.type);else{c=it.slot==='back'?yokeItem():it.from?partPic(it.slot==='leg'?'legs':it.slot,it.from):inkPic(GEARART[gearName(it)]||GEARART[{plating:'Hull Plate',boiler:'Cell Pack',module:'Servo Bus'}[it.slot]||'Servo Bus']);b=inkBox(c)}
 p=mk(PW,PW);const x=p.getContext('2d'),m_=max(b[2],it.slot==='head'?b[3]-4:b[3]),f=(it.slot==='head'||it.slot==='body')&&m_*2<=PW&&!(it.slot==='body'&&MECH[it.from]?.big)?2:min(1,PW/m_),w=round(b[2]*f),h=round(b[3]*f);x.imageSmoothingEnabled=false;x.drawImage(c,...b,(PW-w)>>1,max(0,(PW-h)>>1),w,h);itemPics.set(id,p);return p}
