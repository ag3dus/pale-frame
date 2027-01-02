// ===== THE OUTRIGGER: a plate on your back with a yoke that reaches out past your shoulders. The second pair of arms hangs from its outer blocks and stands out at your sides =====
// 1 to 4 = the paint from light to dark, k = a dark gap, L and l = the light in a slot, j and J = the ball the arm turns on. Seen from the side it faces right
const YOKEART={
 // front, behind, side: the block over each shoulder, with a slot that glows
 inner:[`
.1112.
122223
12kk23
12Lk23
12Lk23
12kk23
.3333.`,`
.1112.
122223
12kk23
12Lk23
12Lk23
12kk33
.3334.`,`
.112.
12223
12223
12233
.333.`],
 // the same block on the other side of your head is the first one seen in a mirror (filled in below), so both sides match
 innerm:[],
 // the block the arm hangs from: a light on top, a ball underneath
 outer:[`
..lLl..
.11112.
1222223
1222233
1222233
.33334.
..jjJ..`,`
..lLl..
.11112.
1222223
12kk233
1222233
.33334.
..jjJ..`,`
..lLl..
.11112.
1222223
1222233
122kk33
.33334.
..jjJ..`],
 // from the shoulder blades down to the waist, open at the neck and pointed at the bottom
 plate:[``,`
11.....22
122...223
1122.2233
.1222223.
.122k223.
.12kLk23.
.12kLk23.
.122k233.
.1222233.
..12223..
..12233..
...133...
....3....`,`
.11.
1122
1223
1223
12k3
12L3
12k3
1223
1223
.123
.123
..13`]};
YOKEART.innerm=YOKEART.inner.map(t=>t.split('\n').map(r=>[...r].reverse().join('')).join('\n')); // light, slot and shading all mirrored
const yokePics=new Map;
// one piece: [picture, its middle from the left, from the top]. wide = how much bigger than the issue rig you are, in pixels
function yokePic(n,dir,r,l,wide){const id=[n,dir,r[1],l[0],wide].join();let q=yokePics.get(id);if(q)return q;if(yokePics.size>90)yokePics.clear();
 let R=YOKEART[n][dir].split('\n').slice(1);const v=R.length>>1;for(let i=0;i<wide;i++){const w=R[0].length;if(n==='plate'&&dir!==2){if(i&1)continue;R=R.map(s=>s.slice(0,2)+s[2]+s.slice(2,w-2)+s[w-3]+s.slice(w-2));R.splice(v,0,R[v]);continue}const m=n==='outer'?w>>1:n==='plate'?i&1?w-3:2:(n==='inner')===(dir===1)?w-2:1;R=R.map(s=>s.slice(0,m)+s[m]+s.slice(m));if(i&1)R.splice(v,0,R[v])} // the shell gets wider, the slot in it does not
 const w=R[0].length,h=R.length,B=painter(w+2,h+2),J=RAMP.joint,C={1:r[0],2:r[1],3:r[2],4:r[3],k:J[3],L:l[0],l:l[1],j:J[0],J:J[2]};R.forEach((s,j)=>[...s].forEach((c,i)=>c!=='.'&&B.dot(i+1,j+1,C[c])));
 q=[B.done(),w/2+1,h/2+1];yokePics.set(id,q);return q}
// where a point of the yoke is on the screen. It turns with your chest, like the shoulders do
function yokeAt(V,tw,f,s,u){const K=tw+(V.dir===2?BACK.turn*V.hs:0),c=cos(K),n=sin(K);return see3(V,[f*c-s*n,f*n+s*c,u])}
function drawYoke(put,V,X,sy,tw,W,r,l){const dir=V.dir,wide=clamp(round((RS-1)*13),0,3),flip=dir===2&&V.m<0,near=V.hs>0?1:-1,[f,s,u]=BACK.at[dir],
  piece=(n,z,F,S,U,c=r,m=0)=>put(z,()=>{const q=yokeAt(V,tw,F,S,U),[im,a,b]=yokePic(n,dir,c,l,wide);blit(im,X+q[0]-(m?im.width-a:a),sy+q[1]-b,flip!==!!m)});
 if(dir===2){piece('plate',-.3,f-1.2,0,-3.4);piece('inner',-.2,f+.6,near*(W+.4),u+1);piece('outer',4.36,f,near*(W+s),u);piece('outer',-4.55,f,-near*(W+s),u,deep(r));return}
 if(dir)piece('plate',7.4,-4,0,-1.6);
 // each pair is laid out as one piece and its mirror image about their own middle, so rounding never puts one side a pixel further out than the other
 const pair=(n,nm,z,S,U,c)=>{const a_=yokeAt(V,tw,f,-S,U),b_=yokeAt(V,tw,f,S,U),mid=round(X+(a_[0]+b_[0])/2),A_=()=>yokePic(n,dir,c,l,wide),x1=P=>round(X+b_[0]-P[1]); // the pictures are fetched while drawing, when the pack's look is known
  put(z,()=>{const P=A_(),M_=yokePic(nm,dir,c,l,wide);blit(M_[0],2*mid-x1(P)-P[0].width+1,sy+a_[1]-M_[2],nm===n)});put(z,()=>{const P=A_();blit(P[0],x1(P),sy+b_[1]-P[2],false)})};
 pair('inner','innerm',dir?7.5:-5.4,W+.6,u+1.1,dir?r:half(r));pair('outer','outer',dir?8.15:-5.5,W+s,u,dir?r:half(r))}
// the whole thing laid flat, for its picture in the pack
const yokeItem=()=>aside(46,34,()=>{const r=RAMP[MECH.hero.main],l=RAMP[MECH.hero.bl||'bone'],P=(n,x,y)=>{const[im,a,b]=yokePic(n,1,r,l,0);blit(im,round(23+x-a),round(14+y-b))};P('plate',0,4);for(const q of[-1,1]){P(q<0?'innerm':'inner',q*6.5,-1);P('outer',q*12.5,0)}});
