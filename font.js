// ===== FONT: the 8-bit letters that pop up in a fight. Every dot is one pixel of the game =====
// One number for each row, top to bottom. The leftmost dot is the highest bit.
// digits are 7 wide with fat uprights, like an old arcade cabinet's. Words use the slim 5 wide set, so they stay short.
const FAT={0:[28,38,99,99,99,50,28],1:[12,28,12,12,12,12,63],2:[62,99,7,30,60,112,127],3:[63,6,12,30,3,99,62],4:[14,30,54,102,127,6,6],5:[126,96,126,3,3,99,62],6:[30,48,96,126,99,99,62],7:[127,99,6,12,24,24,24],8:[62,99,99,62,99,99,62],9:[62,99,99,63,3,6,60],'!':[28,28,28,24,24,0,24]};
const SLIM={A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[14,17,16,16,16,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[14,17,16,23,17,17,15],H:[17,17,17,31,17,17,17],I:[14,4,4,4,4,4,14],J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,25,21,19,17,17,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,21,10],X:[17,17,10,4,10,17,17],Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],
 0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[31,2,4,2,1,17,14],4:[2,6,10,18,31,2,2],5:[31,16,30,1,1,17,14],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],'!':[4,4,4,4,4,0,4],'+':[0,4,4,31,4,4,0],'-':[0,0,0,31,0,0,0],'.':[0,0,0,0,0,12,12],"'":[4,4,8,0,0,0,0],'%':[24,25,2,4,8,19,3]};
const glyphs=new Map,full=c=>c.length===4?'#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:c,litUp=c=>(c=full(c),'#'+[1,3,5].map(i=>round(parseInt(c.slice(i,i+2),16)*.45+255*.55).toString(16).padStart(2,'0')).join(''));
// a word or a number as a small picture: bright on top, its own colour below, black all round
function glyphPic(s,col){const id=s+col;let c=glyphs.get(id);if(c)return c;if(glyphs.size>400)glyphs.clear();const fat=/^([a-z]+ )?[\d!]+$/i.test(s),T_=s.toUpperCase(),dots=[];let x=1;
 for(const ch of T_){const w=fat&&FAT[ch]?7:5,G=w>5?FAT[ch]:SLIM[ch];if(!G){x+=3;continue}G.forEach((r,y)=>{for(let b=0;b<w;b++)if(r>>(w-1-b)&1)dots.push([x+b,y+1])});x+=w+1}
 c=mk(x,9);const q=c.getContext('2d');q.fillStyle='#0b0c08';for(const[a,b]of dots)q.fillRect(a-1,b-1,3,3);const top_=litUp(col);for(const[a,b]of dots){q.fillStyle=b<5?top_:col;q.fillRect(a,b,1,1)}glyphs.set(id,c);return c}
// They jump up in whole pixels, hang there and blink out. A big one lands at double size for a moment.
let nums=[];
// numbers that would land on top of one another stack upward instead: w = how wide it is drawn, so long words like HEAD 2942 clear their neighbours too
const numW=(s,big)=>(s.length*(/^([a-z]+ )?[\d!]+$/i.test(s)?8:6)+2)*(big?2:1);
const numUp=t=>round(17*(1-(1-min(1,t*1.25))**2));
function numSpot(x,y,s,big){const w=numW(s,big),h0=big?15:10,hit=(X,Y)=>nums.some(n=>n.t<.74&&abs(n.x-X)<(w+(n.w||20))/2&&(h=>abs(n.y-numUp(n.t)-Y)<h||abs(n.y-Y)<h)(n.big?15:h0));
 let X=x,Y=y,k=0;for(;k<12&&hit(X,Y);k++)Y-=5;if(!hit(X,Y))return[X,Y,w]; // stack up; a number never lands on one that is still rising
 for(const d of[1,-1])for(let j=0;j<4;j++){X=x+d*(w/2+14);Y=y-j*10;if(!hit(X,Y))return[X,Y,w]} // then beside the stack
 if(!big)return null; // no room: a plain number is left out rather than drawn over another
 const keep=nums.filter(n=>!(n.t<.74&&abs(n.x-x)<(w+(n.w||20))/2&&(abs(n.y-numUp(n.t)-y)<15||abs(n.y-y)<15)));nums.length=0;nums.push(...keep);return[x,y,w]} // a big one clears its spot
function addNum(x,y,s,c,big){if(nums.length>=60)return;s=String(s);const p=numSpot(x,y,s,big);if(p)nums.push({x:p[0],y:p[1],s,c,big,t:0,w:p[2]})}
function drawNums(dt,ox,oy,zz){nums=nums.filter(n=>{n.t+=dt*1.5;if(n.t>=1)return false;if(n.t>.74&&(still||floor(n.t*26)%2))return true;const c=glyphPic(n.s,n.c),k=n.big&&n.t<.13?2:1,up=numUp(n.t),X=round((n.x-ox-VW/2)*(1+zz)+VW/2-c.width*k/2),Y=round((n.y-oy-up-VH/2)*(1+zz)+VH/2-4.5*k);out.drawImage(c,X*K,Y*K,c.width*k*K,c.height*k*K);return true})}
