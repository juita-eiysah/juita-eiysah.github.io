/* Pixel Pinyin: room art + dress-up avatar. Original pixel art. Uses SPRITES.raw/size and extends SPRITES.pal.
   Room grid is 128 x 96. Avatar is 22 x 34 with layers recoloured from placeholders:
   t/T skin, 7/8/9 hair (main/shade/light), 0 iris, 1/2/3 clothes (main/shade/light), 4/5/6 accessory. */
const ROOM=(()=>{
const PAL=SPRITES.pal;
Object.assign(PAL,{a:'#fffaf2',A:'#efe2d6',d:'#d8c4b8',e:'#f7e1bd',E:'#e8c591',f:'#cf9a62',F:'#a06d40',
  h:'#ffeef5',q:'#9ee0c8',Q:'#5cae98',u:'#d4efff',U:'#86c8ec',L:'#4c8f3a',M:'#b23a6e',S:'#f4eef2',W:'#b8a9bd',
  X:'#2a2230',Z:'#fff2b8',D:'#7a5c84',I:'#ffd1a6',j:'#ff9e7a',O:'#e0843a',i:'#ffc4d8'});
let nk=0x100;const KEY={};
const key=hex=>KEY[hex]||(PAL[KEY[hex]=String.fromCharCode(nk++)]=hex,KEY[hex]);
const G=s=>s.trim().split('\n').map(r=>r.trim());
const AW=22,AH=34;
const lay=fn=>Array.from({length:AH},(_,y)=>Array.from({length:AW},(_,x)=>fn(x,y)||'.').join(''));
const over=(a,b)=>a.map((r,y)=>[...r].map((c,x)=>{const d=b[y]&&b[y][x];return d&&d!=='.'?d:c}).join(''));
const recolor=(g,m)=>g.map(r=>[...r].map(c=>m[c]||c).join(''));
/* mirror: each row is the left half (11 chars), the right half is its reflection */
const M=(s,dy=0)=>{const r=G(s).map(h=>h+[...h].reverse().join(''));return lay((x,y)=>{const t=r[y-dy];const c=t&&t[x];return c&&c!=='.'?c:''})};
const F=(s,dy=0)=>{const r=G(s);return lay((x,y)=>{const t=r[y-dy];const c=t&&t[x];return c&&c!=='.'?c:''})};
const patch=(g,list)=>{const b=g.map(r=>[...r]);list.forEach(([x,y,c])=>{if(b[y])b[y][x]=c});return b.map(r=>r.join(''))};

/* ---------- colours ---------- */
const SKINS={s1:['#ffe6d2','#f5c3a3'],s2:['#ffd4b2','#eaa982'],s3:['#e8b088','#c98a62'],s4:['#c68a5e','#9e6640'],s5:['#8d5a3b','#6a3f27']};
const HAIRC={black:['#3b3340','#231c27','#6a5d73'],grey:['#d6d0da','#a79fae','#f4f1f6'],dbrown:['#5e3b2e','#3e251d','#8d5f4d'],brown:['#8a5534','#633a21','#bb8155'],
  caramel:['#cf9a62','#a06d40','#f0c48e'],blonde:['#ffd966','#e2a93a','#fff3b8'],pink:['#f9a8c6','#d9608f','#ffe0ec'],
  lilac:['#cdaef0','#9470cf','#efe3ff'],mint:['#9ee0c8','#53a68f','#dcf7ee'],red:['#d4544f','#9c3434','#f08d84']};
const EYES={brown:'#7a4a2c',black:'#3b3340',blue:'#4f8fd6',green:'#4f9a46',purple:'#8a62c7',pink:'#d9508a'};
const CLR={pink:['#f9a8c6','#e07aa0','#ffd9e7'],red:['#ee5467','#c03553','#ff9eaa'],orange:['#ffa45c','#e07a32','#ffd2a8'],
  yellow:['#ffd966','#e8b23a','#fff3c4'],mint:['#9ee0c8','#5cae98','#d8f6eb'],green:['#8fcf6a','#5a9e45','#d0efb4'],
  sky:['#94d3f5','#5fa9dc','#dcf3ff'],blue:['#5b8fe0','#3d68b0','#a6c6f7'],navy:['#45558f','#2e3a68','#7787c2'],
  lilac:['#cdaef0','#9f80d6','#efe3ff'],white:['#ffffff','#ddd3da','#ffffff'],cream:['#fff1d0','#e8cd98','#fffaf0'],
  grey:['#b8adbd','#8c8092','#ddd6e0'],black:['#4a4150','#2c2431','#6d6375'],brown:['#b07a4c','#83542f','#d9a674']};

/* ---------- avatar base ---------- */
const BASE=M(`
  ...........
  ...........
  .......tttt
  .....tttttt
  ....ttttttt
  ...tttttttt
  ...tttttttt
  ...tttttttt
  ...tttttttt
  ...ttttxxtt
  ..tttttxxtt
  ..tttttxxtt
  ...ttpptttR
  ...tttttttt
  ....ttttttt
  ......ttttt
  .........TT
  ....ttttttt
  ...tt.ttttt
  ...tt.ttttt
  ...tt.ttttt
  ...tt.ttttt
  ...tt.ttttt
  ...tt.ttttt
  ...tt.ttttt
  ...TT.ttttt
  ......ttttt
  ......tttt.
  ......tttt.
  ......tttt.
  ......tttt.
  ......tttt.
  .....ttttt.
  .....ttttt.`);
/* eyes: dark lid, iris below, shine on the same side for both eyes */
const FACE=patch(BASE,[[7,10,'w'],[8,10,'0'],[7,11,'0'],[8,11,'0'],[13,10,'w'],[14,10,'0'],[13,11,'0'],[14,11,'0']]);

/* ---------- regions for clothes ---------- */
const torso=(x,y,y1)=>y>=17&&y<=y1&&x>=6&&x<=15;
const shoulder=(x,y)=>y===17&&x>=4&&x<=17;
const arm=(x,y,y1)=>y>=18&&y<=y1&&(x===3||x===4||x===17||x===18);
const leg=(x,y,y1)=>y>=27&&y<=y1&&((x>=6&&x<=9)||(x>=12&&x<=15));
/* shading: right side darker, a light edge on the left */
const sh=(x,main='1')=>x>=14||x===18?'2':x===6||x===3?'3':main;
const top=(f)=>lay(f);
const TOPS={
  tee:top((x,y)=>torso(x,y,25)||shoulder(x,y)||arm(x,y,19)?(y===17&&x>=9&&x<=12?'T':(y===20&&x>=9&&x<=12)||(y===21&&x>=8&&x<=13&&x!==10&&x!==11)?'w':sh(x)):''),
  stripe:top((x,y)=>torso(x,y,25)||shoulder(x,y)||arm(x,y,19)?(y===17&&x>=9&&x<=12?'T':y%2?'w':sh(x)):''),
  shirt:top((x,y)=>torso(x,y,25)||shoulder(x,y)||arm(x,y,24)?((y===17||y===18)&&(x===8||x===9||x===12||x===13)?'w':(x===10||x===11)&&y>=18?(y%2?'2':'1'):y===24&&arm(x,y,24)?'w':sh(x)):''),
  blouse:top((x,y)=>torso(x,y,25)||shoulder(x,y)||(y>=18&&y<=19&&(x>=2&&x<=4||x>=17&&x<=19))?((y===17||y===18)&&x>=8&&x<=13?'w':y===19&&(x<=4||x>=17)?'3':y===25?(x%2?'3':'1'):sh(x)):''),
  hoodie:top((x,y)=>torso(x,y,26)||shoulder(x,y)||arm(x,y,24)||(y===16&&(x>=6&&x<=8||x>=13&&x<=15))?((x===9||x===12)&&y>=18&&y<=20?'w':y>=22&&y<=24&&x>=8&&x<=13?(y===22?'2':'1'):y===26||(y===24&&arm(x,y,24))?'2':sh(x)):''),
  sweater:top((x,y)=>torso(x,y,26)||shoulder(x,y)||arm(x,y,24)?(y===17&&x>=8&&x<=13?'2':y===26||(y===24&&arm(x,y,24))?'2':(y>=20&&y<=22&&[[9,20],[12,20],[9,21],[10,21],[11,21],[12,21],[10,22],[11,22]].some(([a,b])=>a===x&&b===y))?'w':(x+y)%4===0&&y>17?'3':sh(x)):''),
  cardigan:top((x,y)=>torso(x,y,25)||shoulder(x,y)||arm(x,y,24)?(x>=9&&x<=12?(y===17?'T':'w'):(x===8||x===13)&&y%2&&y>18?'y':y===24&&arm(x,y,24)?'2':sh(x)):''),
  jacket:top((x,y)=>torso(x,y,25)||shoulder(x,y)||arm(x,y,24)?((x===10||x===11)&&y>=17?(y===17?'T':'w'):(x===10||x===11)?'w':(y===17||y===18)&&(x===8||x===9||x===12||x===13)?'2':y===21&&(x===7||x===8||x===13||x===14)?'2':y===24&&arm(x,y,24)?'2':sh(x)):''),
  polo:top((x,y)=>torso(x,y,25)||shoulder(x,y)||arm(x,y,19)?((y===17)&&x>=8&&x<=13?'3':(x===10||x===11)&&y<=20?(y===19?'w':'2'):y===19&&arm(x,y,19)?'3':y===20&&x===8?'w':sh(x)):''),
  blazer:top((x,y)=>torso(x,y,26)||shoulder(x,y)||arm(x,y,24)?((x===10||x===11)&&y<=22?(y===17?'T':y===18?'w':'R'):(x===9||x===12)&&y<=20?'w':(x===8||x===13)&&y>=17&&y<=20?'2':y===23&&(x===9||x===12)?'y':y===24&&arm(x,y,24)?'w':sh(x)):''),
  apron:top((x,y)=>torso(x,y,26)||shoulder(x,y)||arm(x,y,19)?(x>=7&&x<=14&&y>=19?(y===21&&x>=9&&x<=12?'2':y===22&&(x===7||x===14)?'2':'1'):x>=8&&x<=13&&y===18?'1':(y===17&&x>=9&&x<=12)?'T':y===19&&arm(x,y,19)?'w':'w'):''),
  dress:top((x,y)=>torso(x,y,24)||(y===17&&x>=6&&x<=15)||(y>=25&&y<=29&&x>=(y>27?4:5)&&x<=(y>27?17:16))?(y===17&&x>=9&&x<=12?'T':y===24?'w':y===29?'3':y>=25&&x%3===2?'2':sh(x)):''),
  qipao:top((x,y)=>torso(x,y,26)||shoulder(x,y)||arm(x,y,19)||(y>=27&&y<=30&&(x>=6&&x<=9||x>=12&&x<=15))||(y>=27&&y<=28&&x>=10&&x<=11)?((y===17&&x>=9&&x<=12)?'3':y===18&&x>=10&&x<=13?'3':(x===13&&y===19)?'y':(x+y*2)%7===0&&y>18?'y':y===19&&arm(x,y,19)?'y':sh(x)):''),
  kurung:top((x,y)=>torso(x,y,28)||shoulder(x,y)||arm(x,y,25)||(y>=27&&y<=28&&x>=5&&x<=16)?(y===17&&x>=9&&x<=12?'T':(y===25&&arm(x,y,25))?'t':((x*3+y*2)%7===0)?'3':sh(x)):''),
  kebaya:top((x,y)=>torso(x,y,27)||shoulder(x,y)||arm(x,y,24)?((x===10||x===11)&&y<=24?(y===17?'T':'w'):(x===9||x===12)&&(y===19||y===21||y===23)?'y':y===27&&x%2?'3':(y===24&&arm(x,y,24))?'3':sh(x)):''),
  melayu:top((x,y)=>torso(x,y,25)||shoulder(x,y)||arm(x,y,24)||(y===16&&x>=8&&x<=13)?((x===10||x===11)&&y>=16&&y<=19?(y===16?'2':'y'):sh(x)):'')};
/* tops that already cover the legs or come with their own bottom */
const FULL={dress:1,qipao:1,kurung:'kain',melayu:'samping'};
const BOTTOMS={
  jeans:lay((x,y)=>y>=25&&y<=26&&x>=6&&x<=15||leg(x,y,31)?(y===25?'2':(y===26&&(x===7||x===14))?'3':x===9||x===15?'2':'1'):''),
  pants:lay((x,y)=>y>=25&&y<=26&&x>=6&&x<=15||leg(x,y,31)?(y===25?'2':x===8||x===13?'2':'1'):''),
  shorts:lay((x,y)=>y>=25&&y<=26&&x>=6&&x<=15||leg(x,y,28)?(y===25||y===28?'2':'1'):''),
  skirt:lay((x,y)=>(y===25&&x>=6&&x<=15)||(y>=26&&y<=28&&x>=(y===28?4:5)&&x<=(y===28?17:16))?(y===25?'2':x%2?'1':'2'):''),
  long:lay((x,y)=>(y===25&&x>=6&&x<=15)||(y>=26&&y<=31&&x>=5&&x<=16)?(y===25?'2':y===31?'3':x===14||x===15?'2':'1'):''),
  joggers:lay((x,y)=>y>=25&&y<=26&&x>=6&&x<=15||leg(x,y,31)?(y===25?'3':y===31?'2':x===6||x===15?'w':'1'):''),
  overall:lay((x,y)=>y>=25&&y<=26&&x>=6&&x<=15||leg(x,y,31)||(y>=20&&y<=24&&x>=7&&x<=14)||(y>=17&&y<=19&&(x===7||x===14))?((y===21&&(x===8||x===13))?'y':y===23&&x>=9&&x<=12?'2':x===9||x===15?'2':'1'):''),
  sarong:lay((x,y)=>y>=25&&y<=31&&x>=5&&x<=16?(y===25?'2':((x+y)%3===0||(x-y+30)%3===0)?'2':(x+y)%2?'1':'3'):'')};
const SHOES={
  sneaker:lay((x,y)=>y>=31&&y<=33&&(x>=5&&x<=9||x>=12&&x<=16)&&!(y===31&&(x===5||x===16))?(y===33?'w':y===31?'w':'1'):''),
  flats:lay((x,y)=>y>=32&&y<=33&&(x>=5&&x<=9||x>=12&&x<=16)?(y===32&&(x===7||x===14)?'3':'1'):''),
  boots:lay((x,y)=>y>=29&&y<=33&&(x>=5&&x<=9||x>=12&&x<=16)&&!(y<32&&(x===5||x===16))?(y===33?'2':y===29?'3':'1'):''),
  sandal:lay((x,y)=>(y===33&&(x>=5&&x<=9||x>=12&&x<=16))||(y===32&&(x===7||x===14))?'1':''),
  slipper:lay((x,y)=>(y===33&&(x>=5&&x<=9||x>=12&&x<=16))||(y===32&&(x>=6&&x<=8||x>=13&&x<=15))?(y===32?'3':'1'):'')};

/* ---------- hair: front (over face) + back (behind body) ---------- */
const HAIR={
  short:{f:M(`
    .......7777
    .....777777
    ....7779999
    ...77777777
    ..777777777
    ..777777777
    ..778777777
    ..77.7777.7
    ..7..77...7
    ..7........
    ..7........`)},
  bob:{f:M(`
    .......7777
    .....777777
    ....7779999
    ...77777777
    ..777777777
    ..777777777
    ..777777777
    .7777777777
    .777.777..7
    .77........
    .77........
    .77........
    .78........
    .88........`)},
  long:{f:M(`
    .......7777
    .....777777
    ....7779999
    ...77777777
    ..777777777
    ..777777777
    ..777777777
    ..77777.777
    .777.7.....
    .77........
    .77........
    .77........`),b:M(`
    ...........
    ...........
    ...........
    ..777777777
    .7777777777
    .7777777777
    .7777777777
    .7777777777
    .7777777777
    .7777777777
    .7777777777
    .7777777777
    .7777777777
    .7777777777
    .7777777777
    .777777....
    .778777....
    .777777....
    .787777....
    .777777....
    .77877.....
    ..777......
    ..77.......`)},
  pony:{f:M(`
    .......7777
    .....777777
    ....7777999
    ...77779977
    ..777777777
    ..787777787
    ..787778777
    ..78.7787.7
    ..7..7.7..7
    ..7........
    ..8........`),b:F(`
    ..................44..
    .................7777.
    ................777777
    ................777977
    ................777777
    .................77777
    .................77777
    .................77787
    ..................7777
    ..................7777
    ..................7787
    ..................777.
    ...................77.
    ...................7..`,1)},
  twin:{f:M(`
    .......7777
    .....777777
    ....7777999
    ...77779977
    ..777777777
    ..787777787
    ..787778777
    ..78.7787.7
    ..7..7.7..7
    ..7........
    ..8........`),b:M(`
    ...........
    ...........
    ...........
    .44........
    7777.......
    7777.......
    777........
    777........
    777........
    778........
    777........
    777........
    787........
    777........
    .77........
    .78........
    .77........
    ..7........`)},
  buns:{f:M(`
    ..777......
    .77997.7777
    .77777777..
    ..777779999
    ...77777777
    ..777777777
    ..777777777
    ..777777777
    ..7777.7777
    ..7.....7..
    ..7........`,-1)},
  curly:{f:M(`
    ......7.777
    ....7777777
    ...77799779
    ..777777777
    .7777777777
    .7777777777
    .7787777877
    .77.777.777
    .77..7....7
    .777.......
    .787.......
    .777.......
    .787.......
    ..77.......`)},
  spiky:{f:M(`
    ....7..7.7.
    ....77777777
    ...77799997
    ..777777777
    ..777777777
    ..777777777
    ..777777777
    ..77.77.777
    ..7...7..7.
    ..7........`)},
  side:{f:F(`
    .......777777777......
    .....7777777777777....
    ....777999977777777...
    ...77777777777777777..
    ..7777777777777777777.
    ..7777777777777777777.
    ..7777777777777777777.
    ..7777777777777..7777.
    ..7777777777......777.
    ..777.............777.
    ..7................77.
    ...................7..`)},
  braid:{f:M(`
    .......7777
    .....777777
    ....7777999
    ...77779977
    ..777777777
    ..787777787
    ..787778777
    ..78.7787.7
    ..7..7.7..7
    ..7........
    ..8........`),b:F(`
    ......................
    ......................
    ......................
    ...7..................
    ..77..................
    ..77..................
    ..77..................
    ..77..................
    ..77..................
    ..77..................
    ..77..................
    ..77..................
    .777..................
    .787..................
    .777..................
    .878..................
    .777..................
    .787..................
    .777..................
    ..4...................
    .777..................
    ..7...................`)}};
/* head accessories (4/5/6 = accessory colour). Tudung hides hair. */
const HEAD={
  tudung:{hide:1,g:M(`
    .......4444
    .....444444
    ....4446666
    ...44444444
    ..444444444
    ..444444444
    ..444444444
    ..444......
    ..44.......
    ..44.......
    ..44.......
    ..44.......
    ..44.......
    ..444......
    ..4444.....
    ..4444444..
    .4444444444
    .4444444444
    .5444444444
    .5544444444
    ..554444444`)},
  shawl:{hide:1,g:F(`
    .......44444444.......
    .....444444444444.....
    ....4446666444444.....
    ...44444444444444.....
    ..444444444444444.....
    ..444444444444444.....
    ..444444444444444.....
    ..444..........444....
    ..44............44....
    ..44............44....
    ..44............44....
    ..44............44....
    ..44............444...
    ..444..........4444...
    ..4444........44444...
    ..444444....4444444...
    .4444444444444444444..
    .44444444444444444444.
    .44444444444444445444.
    .....44444444.4445544.
    ..................544.
    ..................554.`)},
  songkok:{g:M(`
    ...........
    ....4444444
    ...44444444
    ...44444444
    ...55555555`,-1)},
  cap:{g:F(`
    ......................
    .......44444444.......
    .....444444444444.....
    ....44446644444444....
    ...4444444444444444...
    ...5555555555555555555
    ...................555`)},
  beanie:{g:M(`
    .........66
    .......4444
    .....444444
    ....4444444
    ...44444444
    ..444444444
    ..565656565
    ..565656565`,-1)},
  beret:{g:F(`
    ..........4...........
    .....4444444444.......
    ...444444444444444....
    ..44444466444444444...
    ..5444444444444444455.
    ...55555555555555555..`)},
  bow:{g:F(`
    ......................
    ...............44.44..
    ..............4464644.
    ..............44454...
    ...............4..4...`)},
  clip:{g:F(`
    ......................
    ......................
    ......................
    ......................
    ................4.4...
    ...............44644..
    ................4.4...`)},
  band:{g:F(`
    ......................
    ......................
    .....444444444444.....
    ...4464444444444444...
    ..55..............55..`)},
  ears:{g:F(`
    ...4............4.....
    ..464..........464....
    ..4664........4664....
    ..44444......44444....`,-1)},
  crown:{g:F(`
    ......................
    .......4..44..4.......
    .......4444444466.....
    .......4646464444.....
    .......5555555555.....`,-2)}};
const FACEACC={
  glasses:F(`
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    .....zzzz....zzzz.....
    ..zzzz..zzzzzz..zzzz..
    .....zzzz....zzzz.....`),
  shades:F(`
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ..zzzzzzzzzzzzzzzzzz..
    .....zXXz....zXXz.....
    .....zzzz....zzzz.....`),
  blush:F(`
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ....ppm........mpp....`),
  mask:F(`
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ..k..............k....
    ...wwwwwwwwwwwwwwww...
    ...wwwwkkkwwwwwwwww...
    ....wwwwwwwwwwwwww....`)};

const pick=(o,k,d)=>o[k]?k:d;
const edge=g=>g.map((r,y)=>[...r].map((c,x)=>(c==='7'||c==='9')&&y<16&&x>2&&x<19&&(!g[y+1]||g[y+1][x]==='.')?'8':c).join(''));
function avatar(a,pose){
  a=a||{};
  const sk=SKINS[a.skin]||SKINS.s2,hc=HAIRC[a.hc]||HAIRC.black,cl=k=>CLR[k]||CLR.pink;
  const c3=(g,c)=>recolor(g,{1:key(c[0]),2:key(c[1]),3:key(c[2])});
  const acc=(g,c)=>recolor(g,{4:key(c[0]),5:key(c[1]),6:key(c[2])});
  const hairC=g=>recolor(g,{7:key(hc[0]),8:key(hc[1]),9:key(hc[2]),4:key((CLR[a.hdc]||CLR.red)[0])});
  const hairK=pick(HAIR,a.hair,'short'),headK=HEAD[a.head]?a.head:'',hide=headK&&HEAD[headK].hide;
  let g=lay(()=>'');
  const hb=!hide&&HAIR[hairK].b?hairC(HAIR[hairK].b):null;if(hb)g=over(g,hb);
  g=over(g,FACE);
  const full=FULL[a.top];
  if(!full)g=over(g,c3(BOTTOMS[pick(BOTTOMS,a.bottom,'jeans')],cl(a.bc)));
  if(full==='kain')g=over(g,c3(lay((x,y)=>y>=26&&y<=31&&x>=5&&x<=16?(y===31?'3':x>=14?'2':'1'):''),cl(a.tc)));
  if(full==='samping')g=over(g,c3(BOTTOMS.pants,cl(a.tc)));
  g=over(g,c3(SHOES[pick(SHOES,a.shoes,'sneaker')],cl(a.sc||'white')));
  g=over(g,c3(TOPS[pick(TOPS,a.top,'tee')],cl(a.tc)));
  if(full==='samping')g=over(g,c3(lay((x,y)=>y>=24&&y<=27&&x>=5&&x<=16?((x+y)%2?'2':'3'):''),cl(a.bc||'yellow')));
  /* raised arms: lift them off the body before hair and headwear are drawn, so those stay whole */
  const arms=pose&&pose.arms?takeArms(g,pose,hb):null;if(arms)g=arms.g;
  if(!hide)g=over(g,hairC(edge(HAIR[hairK].f)));
  if(a.face&&FACEACC[a.face])g=over(g,FACEACC[a.face]);
  if(headK)g=over(g,acc(HEAD[headK].g,cl(a.hdc)));
  if(pose)g=posed(g,pose,arms,a.face==='mask');
  return recolor(g,{t:key(sk[0]),T:key(sk[1]),0:key(EYES[a.eye]||EYES.brown)})}
/* poses for actions: arms up or one arm waving, eyes shut or smiling, mouth open, tears */
function takeArms(g,p,hb){const b=g.map(r=>[...r]),strips={};
  (p.arms==='up'?[0,1]:[1]).forEach(s=>{const cols=s?[18,17]:[3,4],st=strips[s]=[];
    for(let y=18;y<=26;y++){st.push(cols.map(x=>g[y][x]));cols.forEach(x=>{b[y][x]=hb&&hb[y][x]!=='.'?hb[y][x]:'.'})}});
  return{g:b.map(r=>r.join('')),strips}}
function posed(g,p,arms,mask){const PD=p.arms?4:0,W2=AW+PD*2,b=g.map(r=>[...('.'.repeat(PD)+r+'.'.repeat(PD))]),put=(x,y,c)=>{x+=PD;if(b[y]&&x>=0&&x<W2)b[y][x]=c};
  /* raised arms go up and out from the shoulder, so the picture gets 4px wider on each side */
  const xs=[3,2,2,1,0,-1,-1,-2,-3];
  if(arms)Object.entries(arms.strips).forEach(([s,st])=>{s=+s;for(let k=0;k<9;k++)st[k].forEach((c,i)=>{if(c!=='.')put(s?21-xs[k]-i:xs[k]+i,17-k,c)})});  if(p.eyes==='shut')[7,8,13,14].forEach(x=>{put(x,10,'t');put(x,11,'x')});
  if(p.eyes==='happy')[7,8,13,14].forEach(x=>{put(x,10,'x');put(x,11,'t')});
  if(p.mouth&&!mask){put(10,12,'R');put(11,12,'R');put(10,13,'r');put(11,13,'r')}
  if(p.tears)[[7,12],[14,12],[7,13],[14,13],[7,14],[14,14]].forEach(([x,y])=>put(x,y,'b'));
  return b.map(r=>r.join(''))}

/* ---------- room furniture: 128 x 96 room, one shared pixel scale ---------- */
function cv(w,h){const g=Array.from({length:h},()=>Array(w).fill('.'));
  const o={r(x,y,a,b,c){for(let j=y;j<y+b;j++)for(let i=x;i<x+a;i++)if(g[j]&&i>=0&&i<w)g[j][i]=c;return o},
    p(...l){for(let k=0;k<l.length;k+=3)if(g[l[k+1]]&&l[k]>=0&&l[k]<w)g[l[k+1]][l[k]]=l[k+2];return o},
    /* shaded box: main fill, light top + left, dark right + bottom */
    box(x,y,a,b,m,lt,dk){o.r(x,y,a,b,m).r(x,y,a,1,lt).r(x,y,1,b,lt).r(x+a-1,y,1,b,dk).r(x,y+b-1,a,1,dk);return o},
    put(x,y,s){G(s).forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')o.p(x+i,y+j,c)}));return o},
    cut(...l){for(let k=0;k<l.length;k+=2)o.p(l[k],l[k+1],'.');return o},
    done:()=>g.map(r=>r.join(''))};return o}
const ART={
rbed:(()=>{const c=cv(34,40);
  c.r(1,0,32,13,'E').r(2,1,30,11,'e').r(3,2,28,1,'a').cut(1,0,32,0).r(2,12,30,1,'f');
  c.r(1,10,32,26,'a').r(1,10,1,26,'w').r(32,10,1,26,'A');
  c.box(4,7,12,7,'w','w','k').cut(4,7,15,7).box(18,7,12,7,'w','w','k').cut(18,7,29,7).r(5,8,3,1,'S').r(19,8,3,1,'S');
  c.r(1,16,32,17,'p').r(1,16,32,3,'h').r(1,19,32,1,'i').r(1,20,1,13,'h').r(32,20,1,13,'m');
  for(let y=22;y<31;y+=4)for(let x=(y%8===2?4:7);x<31;x+=6)c.p(x,y,'h',x+1,y,'h',x,y+1,'i');
  c.r(1,33,32,2,'m').r(1,35,32,1,'M').r(0,35,34,3,'E').r(0,35,34,1,'e').r(0,37,34,1,'f').r(2,38,3,2,'F').r(29,38,3,2,'F');
  return c.done()})(),
sofa:(()=>{const c=cv(40,24);
  c.r(4,0,32,12,'p').r(5,0,30,1,'h').r(4,1,1,11,'h').r(35,1,1,11,'m').r(14,2,1,9,'i').r(25,2,1,9,'i').cut(4,0,35,0);
  c.r(0,7,6,14,'m').r(34,7,6,14,'m').r(0,7,6,2,'p').r(34,7,6,2,'p').r(0,7,1,14,'p').r(39,7,1,14,'M').cut(0,7,39,7);
  c.r(6,12,28,4,'p').r(6,12,28,1,'h').r(15,12,1,4,'i').r(24,12,1,4,'i').r(6,16,28,4,'m').r(6,16,28,1,'i');
  c.r(0,20,40,2,'M').r(2,22,3,2,'F').r(35,22,3,2,'F');
  c.box(7,5,8,7,'y','Z','Y').cut(7,5,14,5).box(26,5,7,7,'q','l','Q').cut(26,5,32,5);
  return c.done()})(),
rchair:(()=>{const c=cv(14,26);
  c.r(1,0,12,3,'E').r(1,0,12,1,'e').cut(1,0,12,0).r(1,3,2,10,'E').r(11,3,2,10,'f').r(5,4,4,8,'e').r(5,4,1,8,'a');
  c.r(0,13,14,2,'p').r(0,13,14,1,'h').r(0,15,14,3,'E').r(0,15,14,1,'e').r(0,17,14,1,'f');
  c.r(1,18,2,8,'f').r(11,18,2,8,'F').r(3,22,8,1,'F');return c.done()})(),
rtable:(()=>{const c=cv(30,24);
  c.put(4,0,`
    .gG.
    gGLg
    .aa.
    .aA.
    .aA.`).put(19,1,`
    ...aa..
    .aaaaaa
    .ahhaaA
    .aaaaA.
    ..AAA..`);
  c.r(0,6,30,3,'e').r(0,6,30,1,'a').r(0,9,30,2,'E').r(0,10,30,1,'f').r(2,11,3,13,'f').r(25,11,3,13,'F').r(2,11,1,13,'E');
  c.r(8,11,14,3,'E').r(14,12,2,1,'y');return c.done()})(),
rlamp:(()=>{const c=cv(14,36);
  c.put(1,0,`
    ...ZZZZZZ...
    ..ZZZZZZZZ..
    ..ZZZZZZZZy.
    .ZZZZZZZZyy.
    .ZZZZZZZZyy.
    ZZZZZZZZZyyY
    yyyyyyyyyyYY`);
  c.r(6,7,2,25,'W').r(6,7,1,25,'S').r(2,32,10,2,'K').r(3,31,8,1,'W').r(2,32,10,1,'S');return c.done()})(),
rplant:G(`
  ......g.........
  ....g.gG..g.....
  ...gGgGG.gGg....
  ..gGGLGg.GGg.g..
  ...gGGLGgGLGgGg.
  .g..gGGLGLGGg...
  gGg..gGLGLGg..g.
  .gGGg.gGLGg..gGg
  ..gGGggLGLggGGg.
  ...gGGGLLLGGGg..
  .....gGLLLGg....
  .......LLL......
  ....ajjjjjjj....
  ....jjjjjjjO....
  ....IjjjjjjO....
  .....jjjjjO.....
  .....IjjjjO.....
  ......OOOO......`),
rbigplant:G(`
  ........gg..........
  ...gg..gGGg...gg....
  ..gGGg.gGLGg.gGGg...
  .gGLGGggGLGggGLGGg..
  .gGGLGGgGLGgGGLGGg..
  ..gGGLGGGLGGGLGGg.g.
  g..gGGLGGLGGLGGg.gGg
  gGg.gGGLGLGLGGg.gGGg
  gGGg.gGGLLLGGg.gGLGg
  .gGGg.gGGLGGg.gGLGg.
  .gGLGg.gGLGg.gGLGg..
  ..gGLGg.gLg.gGLGg...
  ...gGLGg.L.gGLGg....
  ....gGGg.L.gGGg.....
  .....ggg.L.ggg......
  .........L..........
  .........L..........
  ....nnnnnnnnnnnn....
  ....eNeNeNeNeNeN....
  ....NeNeNeNeNeNe....
  ....eNeNeNeNeNeN....
  ....NeNeNeNeNeNe....
  .....eNeNeNeNeN.....
  .....NeNeNeNeNe.....
  ......NNNNNNNN......`),
rcactus:G(`
  ....q.....
  ...qQq....
  .q.qQq....
  qQ.qQq.q..
  qQqqQq.Qq.
  .qQqQqqQ..
  ...qQQQ...
  ...qQq....
  .yaaaaaY..
  ..aaaaaA..
  ..aiiiaA..
  ...aaaA...`),
rteddy:G(`
  .nn......nn.
  nCnn....nnCn
  nnnnnnnnnnnn
  .nnnnnnnnnn.
  .nnxnnnnxnn.
  .nnnnCCnnnN.
  .nnnCxxCnnN.
  ..nnnCCnnN..
  ..rRnnnnRr..
  .nnrrRRrrnn.
  nnnnnnnnnnnN
  nnnnCCCCnnnN
  .nnnCCCCnnN.
  .CCnnnnnnCC.
  .CCN....NCC.`),
rbunny:G(`
  .aa..aa...
  .ai..ia...
  .ai..ia...
  .aa..aa...
  aaaaaaaa..
  axaaaaxaA.
  aapaapaaA.
  .aaaaaaA..
  .aiiiiaA..
  aaaiiaaaA.
  aaaaaaaaA.
  .aaAaaAA..`),
rcat:G(`
  .X.......X......
  .XX.....XX......
  .XzX...XzX......
  .XXXXXXXXX......
  XXyXXXXXyXX.....
  XXyXXXXXyXX.....
  XXXXXiXXXXX...XX
  .XXXXXXXXX....X.
  ..XXXXXXX.....X.
  .XXXXXXXXX...XX.
  XXXXXXXXXXX.XX..
  XXXXXXXXXXXXX...
  .XX.XX.XX.XX....`),
rdog:G(`
  .Fn.......nF....
  .Fnn.....nnF....
  .nnnnnnnnnnn....
  nnnnnnnnnnnnn...
  nnxnnnnnnnxnn...
  naannnnnnnaan...
  .aaaaXaaaaaa....
  .aaaaaaaaaaa..nn
  ..aaaiiaaaa...n.
  ..rrryrrrr...nn.
  .nnnnnnnnnnnnn..
  nnaaaannnnnnnN..
  nnaaaannnnnnnN..
  .nnnnnnnnnnnN...
  .aa.aa...aa.aa..`),
rfan:(()=>{const c=cv(18,34);
  c.put(1,0,`
    ....SSSSSSS.....
    ..SSbSSbSSbSS...
    .SbbSSbSSSbbSS..
    .SSbbSbSSbbSSW..
    SSSSbbbbbbSSSSW.
    SbbbbbKKKbbbbbW.
    SSSbbbKzKbbbSSW.
    SbbbbbKKKbbbbbW.
    SSSSbbbbbbSSSSW.
    .SSbbSbSSbbSSW..
    .SbbSSbSSSbbSW..
    ..SSbSSbSSbWW...
    ....SWWWWWW.....`);
  c.r(7,13,3,3,'W').r(8,16,2,14,'W').r(8,16,1,14,'S').r(3,30,12,2,'W').r(3,30,12,1,'S').r(4,32,10,1,'K').r(11,31,2,1,'r');return c.done()})(),
rshelf:(()=>{const c=cv(26,38);
  c.r(0,4,26,34,'E').r(0,4,26,1,'e').r(0,4,1,34,'e').r(25,4,1,34,'f');
  const books=[['r','R'],['b','B'],['y','Y'],['q','Q'],['v','V'],['p','m'],['g','G'],['w','k'],['j','O']];
  [6,15,24].forEach((y,s)=>{c.r(2,y,22,8,'f');let x=2,k=s*3;while(x<23){const[a,b]=books[k++%books.length],w=2+(k%2),h=5+((k*7)%3);
    if(x+w>24)break;c.r(x,y+8-h,w,h,a).r(x+w-1,y+8-h,1,h,b).r(x,y+9-h,w,1,'y');x+=w+((k%4)?0:2)}c.r(1,y+8,24,1,'e')});
  c.r(14,24,9,8,'f').put(15,26,`
    .aaaaaa
    aaAAaaA
    aaaaaaA
    .AAAAA.`);
  c.r(1,33,24,4,'f').r(2,34,22,2,'E').r(12,35,2,1,'y').r(1,37,3,1,'F').r(22,37,3,1,'F');
  c.put(2,0,`
    ...gG.....
    ..gGLg....
    .gLGgG....
    ..ajjO....`).put(16,1,`
    .rrrrr..
    .bbbbbb.
    yyyyyyy.`);
  return c.done()})(),
rward:(()=>{const c=cv(28,48);
  c.r(0,0,28,3,'a').r(0,0,28,1,'w').r(0,2,28,1,'A');
  c.box(1,3,26,40,'a','w','A').r(13,4,2,38,'A').r(13,4,1,38,'d');
  c.r(3,5,9,36,'a').r(16,5,9,36,'a').r(3,5,9,1,'A').r(16,5,9,1,'A').r(3,5,1,36,'w').r(16,5,1,36,'w');
  c.r(10,20,2,4,'y').r(16,20,2,4,'y').r(10,20,1,4,'Y').r(17,20,1,4,'Y');
  c.r(4,8,7,9,'S').r(17,8,7,9,'S').r(5,9,1,2,'w').r(18,9,1,2,'w');
  c.r(1,43,26,2,'A').r(2,45,3,3,'f').r(23,45,3,3,'f');
  return c.done()})(),
rfridge:(()=>{const c=cv(20,42);
  c.box(0,0,20,40,'a','w','A').r(0,13,20,2,'A').r(0,14,20,1,'d');
  c.r(15,4,2,7,'W').r(15,18,2,14,'W').r(15,4,1,7,'S').r(15,18,1,14,'S');
  c.put(3,3,`
    rr.
    rrr
    .r.`).put(5,20,`
    .yy
    yyy
    .Y.`).put(3,25,`
    bbbb
    bwwb
    bbbb`).put(8,5,`
    qq
    qQ`);
  c.r(1,40,3,2,'K').r(16,40,3,2,'K');return c.done()})(),
laptop:(()=>{const c=cv(34,32);
  c.box(8,0,18,13,'z','K','X').r(10,2,14,9,'U').r(10,2,14,3,'u').put(12,4,`
    ..y.....
    .yyy....
    ..y..gg.
    ....gGGg`).r(15,13,4,3,'K').r(12,15,10,1,'W');
  c.r(9,16,14,2,'S').r(9,16,14,1,'w').r(26,13,4,4,'a').r(26,13,4,1,'w').r(29,14,2,2,'a').r(27,12,2,1,'k');
  c.r(4,9,4,6,'q').r(4,9,4,1,'l').r(5,7,2,2,'g');
  c.r(0,18,34,3,'e').r(0,18,34,1,'a').r(0,21,34,2,'E').r(0,22,34,1,'f');
  c.r(1,23,10,9,'E').r(1,23,1,9,'e').r(2,25,8,1,'f').r(2,28,8,1,'f').r(5,26,2,1,'y').r(5,29,2,1,'y').r(30,23,3,9,'f');
  return c.done()})(),
rtv:(()=>{const c=cv(36,34);
  c.box(2,0,32,20,'z','K','X').r(4,2,28,15,'b').r(4,2,28,5,'s').r(4,12,28,5,'g').r(4,15,28,2,'G')
   .put(20,4,`
    ..yy..
    .yyyy.
    .yyyy.
    ..yy..`).put(7,8,`
    ...ww....
    .wwwwww..
    ...ww...`).r(17,20,2,2,'K');
  c.r(0,22,36,3,'e').r(0,22,36,1,'a').box(0,25,36,7,'E','e','f').r(17,25,1,7,'f').r(7,28,3,1,'y').r(26,28,3,1,'y');
  c.r(1,32,3,2,'F').r(32,32,3,2,'F');return c.done()})(),
rtank:(()=>{const c=cv(28,30);
  c.r(0,0,28,2,'z').box(1,2,26,15,'U','u','U').r(2,3,24,3,'u').r(2,14,24,2,'e').r(2,15,24,1,'E')
   .put(4,8,`
    .G......
    GgG.....
    .Gg.....
    .gG.....`).put(14,6,`
    .YY.Y
    YYYYY
    .YY.Y`).put(8,10,`
    j.jj.
    jjjjj
    j.jj.`).p(23,5,'w',22,7,'w',23,9,'w');
  c.r(0,17,28,2,'z').box(1,19,26,9,'E','e','f').r(13,19,1,9,'f').r(6,22,3,1,'y').r(19,22,3,1,'y').r(2,28,3,2,'F').r(23,28,3,2,'F');
  return c.done()})(),
rrug:(()=>{const c=cv(48,14);
  c.r(3,0,42,14,'P').r(1,2,46,10,'P').r(2,1,44,12,'P');
  for(let y=1;y<13;y+=3)c.r(3,y,42,1,'p');
  c.r(6,3,36,8,'h').r(7,4,34,6,'P').r(9,6,30,2,'i');
  for(let y=1;y<13;y+=2){c.p(0,y,'k',47,y,'k')}
  return c.done()})(),
rnight:(()=>{const c=cv(16,30);
  c.put(2,0,`
    ...ZZZZZ...
    ..ZZZZZZy..
    .ZZZZZZZyy.
    ZZZZZZZZyyY
    ...SSSSS...
    ....aaa....
    ...aaAaa...
    ..aaaaaaa..`);
  c.r(0,8,16,2,'a').r(0,8,16,1,'w').box(1,10,14,17,'a','w','A').r(1,18,14,1,'A').r(6,13,4,1,'y').r(6,22,4,1,'y');
  c.r(2,27,2,3,'f').r(12,27,2,3,'f');return c.done()})(),
rdresser:(()=>{const c=cv(30,38);
  c.put(7,0,`
    ....EEEEEEEE....
    ..EEeeeeeeeeEE..
    .EeSuuuuuuuuSeE.
    .EeuwuuuuuuuueE.
    EeuuwuuuuuuuuueE
    EeuuuuuuuuuuuueE
    EeuuuuuuuuuuuueE
    EeuuuuuuuuuuuueE
    .EeuuuuuuuuuueE.
    .EeSuuuuuuuuSeE.
    ..EEeeeeeeeeEE..
    ....EEffffEE....
    ......EffE......`);
  c.put(2,8,`
    .p.
    ppp
    pmp
    .p.`).put(25,9,`
    .y
    qq
    qQ`);
  c.r(0,13,30,2,'e').r(0,13,30,1,'a').box(0,15,30,20,'e','a','E').r(0,24,30,1,'E').r(14,15,1,20,'E');
  [[5,19],[20,19],[5,28],[20,28]].forEach(([x,y])=>c.r(x,y,5,1,'f').r(x+1,y+1,3,1,'y'));
  c.r(1,35,3,3,'f').r(26,35,3,3,'f');return c.done()})(),
rfmirror:(()=>{const c=cv(16,34);
  c.r(2,0,12,30,'E').r(2,0,12,1,'e').cut(2,0,13,0).r(4,2,8,26,'u').r(4,2,8,26,'u').r(5,4,1,6,'w').r(6,3,1,3,'w').r(9,14,2,8,'U').r(4,26,8,2,'U');
  c.r(0,30,16,2,'E').r(1,32,3,2,'f').r(12,32,3,2,'f');return c.done()})(),
rbean:G(`
  ........qqqqq.........
  .....qqqllqqqqq.......
  ...qqqllllqqqqqqq.....
  ..qqqlllqqqqqqqqqqq...
  .qqqllqqqqqqqqqqqqqq..
  .qqlqqqqqqqqqqqqqqqQ..
  qqqqqqqqqQQQQqqqqqqQQ.
  qqqqqqqQQqqqqQQqqqqqQ.
  qqqqqQQqqqqqqqqQQqqqQQ
  qqqqQqqqqqqqqqqqqQqqQQ
  .qqqqqqqqqqqqqqqqqqQQQ
  .QqqqqqqqqqqqqqqqqQQQ.
  ..QQqqqqqqqqqqqqQQQQ..
  ....QQQQQQQQQQQQQQ....`),
rguitar:G(`
  ...KK...
  ..KzzK..
  ...zz...
  ...nN...
  ...nN...
  ...nN...
  ...nN...
  ...nN...
  ...nN...
  ...nN...
  ..eEEE..
  .eEEEEE.
  .eEEEEEf
  ..eEEEf.
  .eEXXEEf
  eEXXXXEf
  eEEXXEEf
  eEEEEEEf
  eEEFFEEf
  .eEEEEf.
  ..ffff..`),
rcooker:G(`
  ....aaaaa....
  ..aaaaaaaaa..
  .aWWWWWWWWWa.
  .aaaaaaaaaaA.
  aaaaaaaaaaaaA
  aapaaapaaapaA
  apmpapmpapmpA
  aapaaapaaapaA
  aaaaarraaaaaA
  aaaaarraaaaaA
  .aaaaaaaaaaA.
  ..KK.....KK..`),
rcushion:G(`
  ..yyyyyyyyyyyy..
  .yZZZyyyyyyyyyY.
  yZZyyyyyyyyyyyYY
  yyyyyyyyyyyyyyYY
  yyyyyyyyyyyyyYYY
  .yyyyyyyyyyyYYY.
  ..YYYYYYYYYYYY..`),
/* wall decor */
rwindow:(()=>{const c=cv(34,32);
  c.box(0,0,34,29,'a','w','A').r(3,3,13,23,'u').r(18,3,13,23,'u').r(3,3,13,8,'s').r(18,3,13,8,'s');
  c.r(3,20,13,6,'l').r(18,20,13,6,'l').r(3,23,13,3,'g').r(18,23,13,3,'g');
  c.put(5,7,`
    ..ww.....
    .wwwww...`).put(21,11,`
    ...www.
    .wwwwww`);
  c.p(6,4,'w',7,5,'w',21,4,'w',22,5,'w');
  c.r(0,29,34,3,'a').r(0,29,34,1,'w').r(0,31,34,1,'A');return c.done()})(),
rcurtain:(()=>{const c=cv(46,36);
  c.r(0,0,46,3,'E').r(0,0,46,1,'e').box(6,3,34,27,'a','w','A').r(8,5,14,22,'u').r(24,5,14,22,'u').r(8,5,14,7,'s').r(24,5,14,7,'s').r(8,21,14,6,'l').r(24,21,14,6,'l');
  const cur=(x,flip)=>{for(let y=3;y<34;y++){const w=y<22?9-Math.floor(y/9):5+Math.floor((y-22)/3);for(let i=0;i<w;i++){const xx=flip?x-i:x+i;c.p(xx,y,i%3===1?'i':i===w-1?'m':'p')}}};
  cur(0,false);cur(45,true);c.r(2,21,6,2,'y').r(38,21,6,2,'y');
  c.r(4,30,38,2,'a').r(4,30,38,1,'w');return c.done()})(),
rflags:(()=>{const c=cv(52,10);
  c.r(0,0,52,1,'K').p(0,1,'K',51,1,'K');
  ['r','y','q','p','b','v'].forEach((col,i)=>{const x=2+i*8;c.put(x,1,`
    ${col.repeat(6)}
    ${col.repeat(6)}
    .${col.repeat(4)}.
    .${col.repeat(4)}.
    ..${col.repeat(2)}..
    ..${col.repeat(2)}..`)});return c.done()})(),
rclock:G(`
  ....yyyyyy....
  ..yyaaaaaayy..
  .yaaaaxaaaaay.
  .yaxaaxaaaxay.
  yaaaaaxaaaaaaY
  yaaaaaxaaaaaaY
  yaxaaaxxxxaxaY
  yaaaaaaaaaaaaY
  yaaaaaaaaaaaaY
  .yaxaaaaaaxaY.
  .yaaaaxaaaaaY.
  ..YYaaaaaaYY..
  ....YYYYYY....`),
lantern:G(`
  ....yy....
  ....Y.....
  ..YYYYYY..
  .rrrrrrrr.
  rrhrrrrrrR
  rhrryyrrrR
  rhrryyrrrR
  rhrrrrrrrR
  rrhrrrrrRR
  .rrrrrrRR.
  ..YYYYYY..
  ...y.y.y..
  ...y.y.y..
  ...y...y..`),
rpic:(()=>{const c=cv(24,20);
  c.box(0,0,24,20,'E','e','f').r(2,2,20,16,'s').r(2,10,20,8,'l').put(2,4,`
    .........ww.........
    .......wwwwww....yy.
    ...g...........yyyy.
    ..gGg.....g.....yy..
    .gGGGg...gGg........
    gGGGGGg.gGGGg.....g.
    GGGGGGGgGGGGGg...gGg`).r(2,14,20,4,'g').r(5,15,2,1,'p').r(12,16,2,1,'y');
  return c.done()})(),
rwshelf:(()=>{const c=cv(32,16);
  c.put(2,0,`
    ...gg.........................
    ..gGGg..........yy..rr........
    ..gGLg.....bb..yyyy.rrR.....v.
    ..aajjj....bbB.yyyy.rrR....vVv
    ...jjO.....bbB.YYYY.RRR....vvV`).put(9,2,`
    .
    .`);
  c.r(0,9,32,3,'a').r(0,9,32,1,'w').r(0,11,32,1,'A').r(3,12,2,4,'E').r(27,12,2,4,'E').r(4,12,1,4,'f').r(28,12,1,4,'f');return c.done()})(),
rmirror:G(`
  .....pppppp.....
  ...ppiiiiiipp...
  ..piSuuuuuuSip..
  .piuwuuuuuuuuip.
  .piuwuuuuuuuuip.
  piuuuwuuuuuuuuip
  piuuuuuuuuuuuuip
  piuuuuuuuuuUuuip
  piuuuuuuuuUUuuip
  piuuuuuuuuuuuuip
  .piuuuuuuuuuuip.
  .piuuuuuuuuuuip.
  ..piSuuuuuuSip..
  ...ppiiiiiipp...
  .....pppppp.....`),
rcal:G(`
  ...K....K...
  .rrKrrrrKrr.
  .rrrrrrrrrR.
  .rrwwrrwwrR.
  .aaaaaaaaaA.
  .aaaxxaaxaA.
  .aaaaxaxxaA.
  .aaaxaaaxaA.
  .aaaxxaxxaA.
  .aaaaaaaaaA.
  .akakakakaA.
  .aaaaaaaaaA.
  .akakakrkaA.
  .aaaaaaaaaA.
  ..AAAAAAAA..`),
rlights:(()=>{const c=cv(56,8);const cols=['y','p','q','b','v','j'];
  for(let x=0;x<56;x++){const y=Math.round(1+2*Math.sin(x/56*Math.PI*2*2)*.5+Math.abs(Math.sin(x/56*Math.PI*2))*2);c.p(x,y,'G')}
  for(let i=0;i<9;i++){const x=3+i*6,y=Math.round(1+2*Math.sin(x/56*Math.PI*2*2)*.5+Math.abs(Math.sin(x/56*Math.PI*2))*2),col=cols[i%6];c.p(x,y+1,col,x+1,y+1,col,x,y+2,col,x+1,y+2,col,x,y+1,'Z')}
  return c.done()})(),
rhang:G(`
  .......K.......
  ......K.K......
  .....K...K.....
  ....K.....K....
  ...K.......K...
  ..jjjjjjjjjjj..
  ..jjjjjjjjjjO..
  ...jjjjjjjjO...
  .g.gGgGgGgGg.g.
  gGgGGLGLGLGGgGg
  gG.gGg.G.gGg.Gg
  g..gG..g..Gg..g
  g...g..G..g...g
  g...g..g..g...g
  ....G.....G....
  ....g.....g....`),
rposter:(()=>{const c=cv(18,24);
  c.r(0,0,18,24,'a').r(0,0,18,1,'w').r(17,0,1,24,'A').r(0,23,18,1,'A').r(2,2,14,13,'P').put(4,4,`
    .mm..mm...
    mmmmmmmm..
    mhmmmmmm..
    mmmmmmmm..
    .mmmmmm...
    ..mmmm....
    ...mm.....`).r(2,17,14,1,'m').r(2,19,10,1,'k').r(2,21,12,1,'k').p(8,0,'r',9,0,'r');return c.done()})(),
rketupat:G(`
  ....G....
  ....G....
  ...gGg...
  ..glgGg..
  .glglgGg.
  glglglgGg
  .gGlglgG.
  ..gGlgG..
  ...gGG...
  ....G....
  ...y.y...
  ..y...y..`),
rphoto:(()=>{const c=cv(26,18);
  c.r(0,0,26,1,'K');[[1,2,'s','y'],[9,1,'P','m'],[17,2,'l','G']].forEach(([x,y,a,b])=>{c.r(x,y,8,11,'a').r(x+1,y+1,6,6,a).r(x+2,y+3,3,3,b).r(x+8,y,1,11,'A').r(x,y+11,9,1,'A').r(x+3,0,2,y+1,'K').p(x+3,y,'y',x+4,y,'y')});return c.done()})()};
/* house: door, kitchen and bathroom */
Object.assign(ART,{
rdoor:(()=>{const c=cv(22,42);
  c.r(0,0,22,42,'a').r(0,0,22,1,'w').r(21,0,1,42,'A').r(2,2,18,40,'E').r(2,2,18,1,'e').r(2,2,1,40,'e').r(19,2,1,40,'f');
  c.box(5,6,12,13,'e','a','E').box(5,23,12,15,'e','a','E').r(16,22,2,2,'y').p(16,23,'Y',17,23,'Y');return c.done()})(),
rstove:(()=>{const c=cv(28,34);
  c.put(5,0,`
    ...KKKKKK...
    .rrrrrrrrrr.
    KrhrrrrrrrRK
    .rhrrrrrrRR.
    .rrrrrrrRRR.
    ..RRRRRRRR..`);
  c.r(0,6,28,3,'z').r(0,6,28,1,'K').r(3,7,7,1,'X').r(18,7,7,1,'X');
  c.box(0,9,28,22,'a','w','A').r(3,10,22,2,'S');[5,10,15,20].forEach(x=>c.r(x,10,3,2,'z'));
  c.box(3,14,22,14,'S','w','W').r(6,17,16,8,'X').r(7,18,14,6,'O').r(7,18,14,2,'j').r(8,14,12,1,'W');
  c.r(1,31,3,3,'K').r(24,31,3,3,'K');return c.done()})(),
rsink:(()=>{const c=cv(30,32);
  c.put(16,0,`
    .WWWW.
    WS..W.
    W...W.
    W.....
    WW....
    ......`).r(14,4,4,3,'W').r(14,4,4,1,'S');
  c.r(0,7,30,3,'S').r(0,7,30,1,'w').r(6,8,16,2,'U').r(6,8,16,1,'K');
  c.box(0,10,30,19,'a','w','A').r(14,11,2,17,'A').r(11,17,2,4,'y').r(17,17,2,4,'y');
  c.put(2,0,`
    ..qq.
    .qQQq
    ..ww.
    ..ww.
    ..ww.
    .....
    .....`);
  c.r(1,29,3,3,'f').r(26,29,3,3,'f');return c.done()})(),
rdining:(()=>{const c=cv(38,30);
  c.put(4,2,`
    ..wwwwww..
    .wwaaaaww.
    wwnnnnnnww
    .wwwwwwww.
    ..kkkkkk..`).put(16,0,`
    ...www...
    ..wwwww..
    .rrrrrrr.
    wrRrRrRrw
    .wwwwwww.
    ..kkkkk..`).put(28,3,`
    .gG.
    gLGg
    .yy.
    .yY.`);
  c.r(0,7,38,5,'h');for(let x=0;x<38;x+=4)c.r(x,7,2,5,'i');c.r(0,7,38,1,'w');c.r(0,12,38,2,'i').r(0,13,38,1,'m');
  c.r(3,14,3,16,'f').r(32,14,3,16,'F').r(3,14,1,16,'E');return c.done()})(),
rtoilet:(()=>{const c=cv(18,28);
  c.box(2,0,14,10,'a','w','A').r(4,2,4,1,'S').r(12,1,3,1,'W');
  c.r(0,10,18,4,'a').r(0,10,18,1,'w').r(17,10,1,4,'A').r(0,13,18,1,'A');
  c.r(1,14,16,6,'a').r(1,14,1,6,'w').r(16,14,1,6,'A').r(3,20,12,5,'a').r(14,20,1,5,'A').r(2,25,14,3,'a').r(2,27,14,1,'A');return c.done()})(),
rtub:(()=>{const c=cv(44,26);
  c.put(31,0,`
    ...yy..
    ..yyyy.
    .yyxyY.
    YYyyyY.
    ..YYY..`);
  c.r(0,5,44,3,'a').r(0,5,44,1,'w').r(2,6,40,3,'U').r(2,6,40,1,'u');
  [[4,3],[8,2],[13,3],[19,2],[25,3]].forEach(([x,y])=>c.r(x,y,4,3,'w').p(x,y,'.',x+3,y,'.',x+1,y+1,'S'));
  c.box(0,8,44,14,'a','w','A').r(2,10,40,1,'S').r(1,20,42,1,'d');
  c.r(3,22,4,4,'y').r(37,22,4,4,'y').r(3,25,4,1,'Y').r(37,25,4,1,'Y');return c.done()})(),
rbasin:(()=>{const c=cv(18,34);
  c.put(6,0,`
    .WWWW.
    WS..W.
    W.....
    WW....`).r(5,4,3,3,'W');
  c.r(0,7,18,5,'a').r(0,7,18,1,'w').r(3,8,12,2,'U').r(3,8,12,1,'K').r(1,12,16,2,'a').r(2,13,14,1,'A');
  c.r(6,14,6,17,'a').r(6,14,1,17,'w').r(11,14,1,17,'A').r(4,31,10,3,'a').r(4,33,10,1,'A');return c.done()})(),
rtowel:(()=>{const c=cv(16,22);
  c.r(0,0,16,2,'W').r(0,0,16,1,'S').r(0,0,2,4,'W').r(14,0,2,4,'W');
  c.r(2,2,12,18,'q').r(2,2,12,1,'l').r(13,2,1,18,'Q').r(2,14,12,2,'w').r(2,17,12,1,'w');for(let x=2;x<14;x+=2)c.p(x,20,'q');return c.done()})()});
/* bathroom things */
Object.assign(ART,{
rtbcup:G(`
  ..ww..pp..
  ..ww..pp..
  ..ss..PP..
  ...y..m...
  ...y.m....
  ...y.m....
  .qqqqqqqQ.
  .qlqqqqqQ.
  .qlqqqqqQ.
  .qlqqqqqQ.
  .qlqqqqqQ.
  .qqqqqqqQ.
  ..QQQQQQ..`),
rpaste:G(`
  .wwwwwwwwwwwr..
  wwbbbbbwwwwwrrK
  wwbwwwbwwwwwrrK
  wwbbbbbwwwwwrrK
  .kkkkkkkkkkkr..`),
rsoap:G(`
  ............
  ....ss.ss...
  ...ssssbss..
  ..PPPPPPPP..
  ..PpppppmM..
  ..PpppppmM..
  kkkkkkkkkkkk
  .KKKKKKKKKK.`),
rshampoo:G(`
  .kkkk..
  ....k..
  ..kkk..
  ..kk...
  .vvvv..
  vvvvvvV
  vwwwwvV
  vwvvwvV
  vwwwwvV
  vvvvvvV
  vvvvvvV
  .VVVVV.`),
rrduck:G(`
  ......yyy...
  .....yyyyy..
  .....yzyyyOO
  .....yyyyyOO
  y...yyyyy...
  yyyyyyyyyyy.
  yZyyyyyyyyY.
  .yyyyyyyyY..
  ..YYYYYYY...`),
rbucket:(()=>{const c=cv(16,16);
  c.p(3,3,'K',4,2,'K',5,1,'K',6,0,'K',7,0,'K',8,0,'K',9,0,'K',10,1,'K',11,2,'K',12,3,'K');
  c.r(0,4,16,2,'B').r(0,4,16,1,'b').r(2,5,12,1,'U');
  for(let y=6;y<16;y++){const i=Math.floor((y-6)/4);c.r(1+i,y,14-2*i,1,'b').p(1+i,y,'s').p(14-i,y,'B')}
  c.r(3,15,10,1,'B').r(4,9,8,1,'s');return c.done()})(),
rgayung:(()=>{const c=cv(16,10);
  c.box(0,1,9,8,'p','P','m').r(0,1,9,1,'m').r(1,2,7,1,'b').r(1,9,7,1,'m');
  c.r(8,2,8,2,'p').r(8,3,8,1,'m').r(15,2,1,2,'m');return c.done()})(),
rtpaper:(()=>{const c=cv(13,14);
  c.r(0,0,2,9,'W').r(0,0,1,9,'S').r(0,4,3,2,'W');
  c.box(3,1,10,8,'w','w','k').r(3,1,3,8,'S').r(4,4,1,2,'K').r(7,3,1,4,'k');
  c.r(7,9,6,5,'w').r(7,13,6,1,'k').r(12,9,1,5,'k').p(9,11,'S');return c.done()})(),
rbathmat:(()=>{const c=cv(32,7);
  c.r(1,1,30,5,'q').r(1,1,30,1,'l').r(1,5,30,1,'Q');for(let x=4;x<29;x+=6)c.r(x,2,3,3,'l');
  for(let x=1;x<31;x+=2)c.p(x,0,'Q',x,6,'Q');c.p(0,3,'Q',31,3,'Q');return c.done()})(),
rshower:(()=>{const c=cv(18,26);
  c.r(2,0,2,18,'W').r(2,0,1,18,'S');c.r(2,2,11,2,'W').r(2,2,11,1,'S');
  c.r(9,4,8,3,'K').r(10,4,6,1,'W').r(9,6,8,1,'z');
  c.r(10,7,6,13,'s');for(let y=7;y<20;y++)[10,12,14].forEach((x,i)=>{if((y+i*2)%4<2)c.p(x+(y>13?1:0),y,'b')});c.cut(10,19,15,19,10,18,15,18);
  c.box(0,18,6,5,'k','w','K').r(2,19,2,3,'r');return c.done()})(),
rheater:(()=>{const c=cv(18,22);
  c.box(0,0,18,16,'a','w','A').r(2,2,14,5,'u').r(2,2,14,1,'s');
  c.r(4,3,5,3,'X').p(5,4,'g',6,4,'g',7,4,'g');c.r(11,3,3,3,'K').p(12,4,'W');c.p(15,13,'r').r(3,12,8,1,'d');
  c.r(4,16,2,6,'r').r(4,16,1,6,'p').r(12,16,2,6,'B').r(12,16,1,6,'b');return c.done()})(),
rmcab:(()=>{const c=cv(22,22);
  c.box(0,0,22,22,'e','a','f').r(2,2,18,11,'s').r(2,2,18,1,'u').p(4,4,'w',5,4,'w',4,5,'w',15,9,'w',16,8,'w');
  c.r(2,13,18,1,'f').r(2,14,18,5,'A');
  c.r(3,15,2,4,'q').r(3,15,2,1,'Q').r(6,16,2,3,'p').r(9,14,3,5,'v').r(9,14,3,1,'V').r(13,16,2,3,'y').r(16,15,3,4,'b').r(16,15,3,1,'B');
  c.r(1,19,20,2,'E').r(1,20,20,1,'f');return c.done()})(),
rhamper:(()=>{const c=cv(16,21);
  c.r(3,0,4,5,'p').r(3,0,4,1,'P').r(9,1,5,4,'b').r(9,1,5,1,'s').r(6,2,4,3,'y');
  c.r(0,4,16,2,'N').r(0,4,16,1,'n');c.box(1,6,14,15,'C','c','n');
  for(let y=8;y<20;y+=3)for(let x=2;x<14;x+=4)c.r(x+(y%2?2:0),y,2,1,'n');c.r(1,20,14,1,'N');return c.done()})()});
/* study and balcony */
Object.assign(ART,{
rdesk:(()=>{const c=cv(36,30);
  c.put(1,0,`
    ..ZZZZ.........................
    .ZZZZZy........................
    ZZZZZyyY.......................
    ...W...........................
    ...W.......rrrrrr..............
    ...W.......bbbbbbb.....K.K.....
    ..WWW....yyyyyyyy......KyK.....
    .WWWWW...qqqqqqqq......KKK.....`);
  c.r(0,8,36,3,'e').r(0,8,36,1,'a').r(0,11,36,2,'E').r(0,12,36,1,'f');
  c.box(22,13,13,15,'E','e','f').r(22,20,13,1,'f').r(27,16,3,1,'y').r(27,23,3,1,'y');
  c.r(1,13,3,15,'f').r(1,13,1,15,'E').r(22,28,3,2,'F').r(32,28,3,2,'F').r(1,28,3,2,'F');return c.done()})(),
rflowers:G(`
  .p...y....r...v....p.
  pmp.yYy..rRr.vVv..pmp
  .p.g.y.g..r...v.g..p.
  .g.gg.g.g.g.g.v.gg.g.
  ..gGg..gGgGg..gGg.gG.
  jjjjjjjjjjjjjjjjjjjjj
  jIjjjjIjjjjjIjjjjjIjO
  .jjjjjjjjjjjjjjjjjjO.
  .OOOOOOOOOOOOOOOOOO..`),
rrack:(()=>{const c=cv(34,32);
  c.r(1,0,2,30,'W').r(31,0,2,30,'W').r(1,0,1,30,'S').r(0,4,34,1,'W');
  c.put(4,4,`
    ..pp.pp.........qqqq......
    .pppppppp...yy..qqqq......
    .pppppppp..yyyy.qwwq...bb.
    ..pppppp...yyyy.qqqq..bbbb
    ..pphhpp...yyyy.qqqq..bBbb
    ..pppppp...YYYY.qqqq..bbbb
    ..pppppp........QQQQ..bbbb
    ..mmmmmm..............BBBB`);
  c.r(0,30,6,2,'K').r(28,30,6,2,'K');return c.done()})()});
/* garden and play room: the big things are drawn here, small ones reuse their word pictures */
const ell=(c,cx,cy,rx,ry,col)=>{for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1)c.p(x,y,col);return c};
Object.assign(ART,{
rtree:(()=>{const c=cv(36,50);
  c.r(15,26,6,20,'n').r(19,26,2,20,'N').r(16,28,1,6,'C').r(12,45,12,2,'n').r(11,46,3,1,'N').r(22,46,3,1,'N').r(10,24,6,2,'n').r(21,22,5,2,'n');
  ell(c,18,15,17,14,'G');ell(c,17,13,15,12,'g');ell(c,9,18,7,6,'g');ell(c,27,18,7,6,'g');ell(c,12,8,5,4,'l');ell(c,24,9,4,3,'g');
  [[8,13],[26,11],[14,21],[22,19],[30,16],[18,6]].forEach(([x,y])=>c.r(x,y,2,2,'r').p(x,y,'p'));
  c.r(14,24,8,2,'G');return c.done()})(),
rpalm:(()=>{const c=cv(40,58);
  for(let y=14;y<56;y++){const x=19+Math.round(Math.sin((y-14)/14)*2);c.r(x,y,4,1,(y%4)<2?'n':'C').p(x+3,y,'N')}
  c.r(15,55,13,2,'n');
  const fr=(dx,dy,dr,L)=>{for(let t=0;t<=L;t++){const x=Math.round(20+dx*t),y=Math.round(13+dy*t+dr*t*t/L);c.r(x,y,2,2,'g');if(t>3&&t%2)c.p(x,y+2,'G').p(x+1,y-1,'l')}};
  fr(-1,-.4,.9,18);fr(1,-.4,.9,18);fr(-.8,-.9,.5,12);fr(.8,-.9,.5,12);fr(-1,.2,.6,14);fr(1,.2,.6,14);fr(0,-1,0,9);
  [[17,15],[21,16],[24,14]].forEach(([x,y])=>c.r(x,y,3,3,'N').p(x,y,'n'));return c.done()})(),
rswing:(()=>{const c=cv(36,40);
  c.r(0,0,36,3,'N').r(0,0,36,1,'n');c.r(2,3,3,37,'n').r(4,3,1,37,'N').r(31,3,3,37,'n').r(33,3,1,37,'N').r(0,38,7,2,'N').r(29,38,7,2,'N');
  c.r(10,3,1,24,'k').r(25,3,1,24,'k');c.r(8,27,20,3,'r').r(8,27,20,1,'p').r(8,29,20,1,'R');
  c.r(7,1,3,1,'y').r(24,1,3,1,'y');return c.done()})(),
rbench:(()=>{const c=cv(34,20);
  c.r(2,0,30,3,'n').r(2,0,30,1,'C').r(2,4,30,3,'n').r(2,4,30,1,'C');c.r(4,0,2,10,'z').r(28,0,2,10,'z');
  c.r(0,9,34,3,'n').r(0,9,34,1,'C').r(0,11,34,1,'N');c.r(3,12,2,8,'z').r(29,12,2,8,'z').r(1,19,6,1,'z').r(27,19,6,1,'z');return c.done()})(),
rpond:(()=>{const c=cv(46,16);
  ell(c,23,8,22.5,7.5,'k');ell(c,23,8,20.5,6,'b');ell(c,22,7,17,4,'B').r(10,6,5,1,'s').r(30,9,6,1,'s').r(19,4,3,1,'s');
  ell(c,13,10,3,1.6,'g').p(13,10,'G');ell(c,33,5,2.6,1.4,'g');ell(c,28,11,2.5,1.4,'g');c.r(32,3,2,2,'p').p(33,3,'P');
  [[1,6],[44,8],[6,13],[40,13]].forEach(([x,y])=>c.r(x,y,2,2,'K'));return c.done()})(),
rslide:(()=>{const c=cv(40,34);
  c.r(1,0,2,34,'y').r(9,0,2,34,'y').r(1,0,1,34,'Y');for(let y=4;y<32;y+=5)c.r(3,y,6,1,'Y');
  c.r(0,6,14,2,'B').r(0,6,14,1,'b');
  for(let i=0;i<26;i++){const x=12+i,y=7+Math.round(i*.95);c.r(x,y,3,3,'r').p(x,y,'p').p(x+2,y+2,'R')}
  c.r(36,31,4,3,'r').r(36,33,4,1,'R');c.r(1,32,10,2,'Y');return c.done()})(),
rflowerbed:(()=>{const c=cv(44,14);
  c.r(0,8,44,6,'N').r(0,8,44,1,'n').r(1,9,42,4,'n');for(let x=2;x<44;x+=5)c.p(x,10,'N');
  [[2,'r'],[8,'y'],[14,'p'],[20,'v'],[26,'r'],[32,'y'],[38,'p']].forEach(([x,col],i)=>{c.r(x+1,3,1,6,'G').p(x,5,'g').p(x+2,6,'g');
    c.r(x,0,3,3,col).p(x+1,1,'y');if(col==='y')c.p(x+1,1,'N')});return c.done()})(),
rhedge:(()=>{const c=cv(30,18);
  ell(c,8,9,8,8,'G');ell(c,21,9,9,8,'G');ell(c,8,8,7,7,'g');ell(c,21,8,8,7,'g');c.r(2,14,26,4,'G');
  [[5,5],[12,9],[19,4],[24,10],[8,12]].forEach(([x,y])=>c.p(x,y,'l'));[[10,4],[22,7],[16,12]].forEach(([x,y])=>c.p(x,y,'p'));return c.done()})()});
/* small pets and garden friends, flowers and toys use the same pictures as their words */
['hamster','tortoise','duck','parrot','butterfly','bee','bird','frog','snail','ladybug',
 'rose','sunflower','tulip','hibiscus','orchid','lotus','frangipani','jasmine','grass','bamboo','mushroom','rock',
 'ball','blocks','doll','robot','toycar','train','kite','balloon','puzzle','rockhorse','dino','spintop','cube','drum','piano','toybox','rainbow'].forEach(k=>{ART['r'+k]=SPRITES.grid(k)});
/* office */
Object.assign(ART,{
rwhiteboard:(()=>{const c=cv(44,30);
  c.r(0,0,44,26,'K').r(1,1,42,24,'w').r(1,1,42,1,'S');
  c.r(4,4,8,1,'B').r(4,6,12,1,'B').r(4,8,6,1,'B').r(4,12,10,1,'r').r(4,14,7,1,'r');
  c.r(24,4,1,14,'z').r(24,17,16,1,'z');[[26,13,3],[30,10,6],[34,7,9],[38,11,5]].forEach(([x,y,h])=>c.r(x,y,3,h,y%2?'g':'y'));
  c.r(6,19,5,2,'y').r(12,19,5,2,'p').r(18,19,5,2,'b');c.r(2,26,40,2,'k').r(10,25,4,1,'r').r(16,25,4,1,'B').r(4,28,2,2,'K').r(38,28,2,2,'K');return c.done()})(),
rwater:(()=>{const c=cv(16,40);
  ell(c,7.5,6,6,6,'b').r(2,6,12,6,'b').r(4,2,2,6,'s').r(5,12,6,2,'B');
  c.box(1,13,14,25,'w','w','k').r(3,17,10,6,'S').r(4,19,2,2,'r').r(10,19,2,2,'B').r(4,21,1,2,'r').r(11,21,1,2,'B');
  c.r(3,26,10,1,'k').r(3,30,10,1,'k').r(0,38,16,2,'K');return c.done()})(),
rcabinet:(()=>{const c=cv(20,34);
  c.box(0,0,20,34,'k','w','K');[2,13,24].forEach(y=>c.box(2,y,16,9,'k','S','K').r(7,y+3,6,2,'z').r(8,y+3,4,1,'K').r(4,y+1,4,2,'w'));return c.done()})(),
rochair:(()=>{const c=cv(20,28);
  c.r(4,0,12,12,'z').r(5,1,10,10,'X').r(6,2,3,3,'K');c.r(9,12,2,3,'K');c.r(1,14,18,4,'z').r(2,14,16,1,'K');c.r(0,10,2,6,'z').r(18,10,2,6,'z');
  c.r(9,18,2,6,'K').r(2,24,16,2,'K').r(1,26,3,2,'z').r(16,26,3,2,'z').r(8,26,4,2,'z');return c.done()})(),
rcoffee:(()=>{const c=cv(16,20);
  c.box(0,0,16,20,'z','K','X').r(2,2,12,4,'K').r(3,3,3,2,'r').r(8,3,2,2,'g');c.r(5,7,6,2,'K').r(7,9,2,2,'K');
  c.r(4,12,8,6,'w').r(4,12,8,2,'N').r(12,13,2,3,'w');c.r(1,18,14,1,'K');return c.done()})(),
rodesk:(()=>{const c=cv(46,32);
  c.box(16,0,20,14,'z','K','X').r(18,2,16,10,'b').r(19,3,6,1,'s').r(19,5,10,1,'s').r(19,7,8,1,'w');c.r(24,14,4,3,'K').r(21,17,10,1,'K');
  c.r(4,11,8,6,'w').r(4,11,8,1,'S').r(12,12,2,3,'w').r(5,12,6,1,'N');c.r(36,13,8,4,'y').r(36,13,8,1,'Y').r(37,15,6,1,'w');
  c.r(0,18,46,3,'k').r(0,18,46,1,'w').r(0,21,46,1,'K');c.box(30,22,14,10,'k','S','K').r(35,25,4,1,'z');c.r(2,22,3,10,'K').r(2,22,1,10,'k');return c.done()})()});
['printer','phone'].forEach(k=>{ART['r'+k]=SPRITES.grid(k)});
/* people who visit: family, friends and workmates, drawn like your own character */
const PEOPLE={pfriend:{skin:'s3',hair:'short',hc:'black',head:'tudung',hdc:'pink',top:'blouse',tc:'cream',bottom:'long',bc:'pink',shoes:'flats',sc:'pink'},
  pcolleague:{skin:'s2',hair:'pony',hc:'black',top:'shirt',tc:'white',bottom:'skirt',bc:'navy',shoes:'flats',sc:'black',face:'glasses'},
  pboss:{skin:'s2',hair:'side',hc:'black',top:'blazer',tc:'navy',bottom:'pants',bc:'navy',shoes:'boots',sc:'black'},
  pmom:{skin:'s4',hair:'bob',hc:'dbrown',top:'apron',tc:'red',bottom:'long',bc:'brown',shoes:'slipper',sc:'red'},
  pdad:{skin:'s4',hair:'short',hc:'black',head:'songkok',hdc:'black',top:'melayu',tc:'green',bc:'yellow',shoes:'sandal',sc:'brown'},
  pgege:{skin:'s3',hair:'spiky',hc:'dbrown',top:'hoodie',tc:'orange',bottom:'joggers',bc:'grey',shoes:'sneaker',sc:'white'},
  pjiejie:{skin:'s1',hair:'long',hc:'caramel',top:'dress',tc:'lilac',shoes:'flats',sc:'white',head:'bow',hdc:'pink'},
  pdidi:{skin:'s3',hair:'short',hc:'brown',top:'stripe',tc:'blue',bottom:'shorts',bc:'brown',shoes:'sneaker',sc:'red',head:'cap',hdc:'red'},
  pmeimei:{skin:'s2',hair:'twin',hc:'black',top:'tee',tc:'yellow',bottom:'overall',bc:'sky',shoes:'sneaker',sc:'pink',head:'clip',hdc:'red'},
  pyeye:{skin:'s3',hair:'short',hc:'grey',top:'polo',tc:'white',bottom:'sarong',bc:'brown',shoes:'slipper',sc:'brown',face:'glasses'},
  pnainai:{skin:'s2',hair:'buns',hc:'grey',top:'kebaya',tc:'mint',bottom:'long',bc:'green',shoes:'slipper',sc:'green'}};
Object.entries(PEOPLE).forEach(([k,a])=>{a.eye=a.eye||'brown';ART[k]=avatar(a);SPRITES.add(k,ART[k])});
['whiteboard','water','cabinet','coffee','rodesk'].forEach(k=>SPRITES.add('o_'+k,ART[k.startsWith('r')?k:'r'+k]));/* items that hang on the wall; everything else stands on the floor */
const WALLITEMS=new Set(['rdoor','rtowel','rshower','rheater','rmcab','rtpaper','rwindow','rcurtain','rflags','rclock','lantern','rpic','rwshelf','rmirror','rcal','rlights','rhang','rposter','rketupat','rphoto','rkite','rballoon','rrainbow','rwhiteboard']);

/* ---------- walls and floors ---------- */
const WALLP={
  pink:{c:'#ffd9e7',d:'#f9b9d2',low:'#ffeef5',ll:'#f9c3d8',pat:'dots'},
  blue:{c:'#dcf3ff',d:'#c3e7fb',low:'#eef9ff',ll:'#b9def3',pat:'stripes'},
  green:{c:'#eaf6d9',d:'#d4ecb6',low:'#f5fbec',ll:'#c6e3a3',pat:'gingham'},
  yellow:{c:'#fff3d6',d:'#ffd966',low:'#fffaf0',ll:'#f6dfa5',pat:'flowers'},
  purple:{c:'#efe3ff',d:'#d8c4f7',low:'#f7f0ff',ll:'#d3bff0',pat:'stars'},
  cream:{c:'#f6dcc2',d:'#efcdae',low:'#fbeadb',ll:'#e8c7a8',pat:'plain'},
  mint:{c:'#dcf5ec',d:'#bfe9da',low:'#effbf7',ll:'#b4e0d0',pat:'hearts'},
  sky:{c:'#bfe7ff',d:'#ffffff',low:'#d9f1ff',ll:'#ffffff',pat:'sky'},garden:{c:'#bfe7ff',d:'#ffffff',low:'#d9f1ff',ll:'#ffffff',pat:'garden'},
  cloud:{c:'#cfeaff',d:'#ffffff',low:'#eaf6ff',ll:'#b5dcf5',pat:'clouds'},candy:{c:'#fff0f6',d:'#ffd9e7',low:'#fff8e8',ll:'#f9c3d8',pat:'candy'}};
const FLOORP={
  wood:{c:'#f3d6ae',d:'#dcb685',e:'#ecca9b',pat:'plank'},dark:{c:'#b98252',d:'#8a5a33',e:'#a9744a',pat:'plank'},
  white:{c:'#ffffff',d:'#e6dce2',pat:'tile'},grey:{c:'#ddd5e0',d:'#b7abbd',pat:'tile'},
  pink:{c:'#f9bcd2',d:'#f2a3c0',pat:'carpet'},blue:{c:'#b1def7',d:'#93cdee',pat:'carpet'},check:{c:'#ffffff',d:'#ffc4d8',pat:'check'},deck:{c:'#d8b48a',d:'#a87b52',e:'#e6c49c',pat:'deck'},
  grass:{c:'#a6d672',d:'#86c05a',e:'#c4e89a',pat:'grass'},mat:{c:'#ffd966',d:'#94d3f5',e:'#f9a8c6',x:'#a6d672',pat:'mat'}};
const WALLH=56,FLOORY=59;
/* balcony sky for each weather: [sky, top band, cloud, cloud shade, hills, sun?] */
const SKY={sunny:['#bfe7ff','#a9ddff','#ffffff','#eaf7ff','#b6e08a',1],cloudy:['#d3e2ee','#c3d6e6','#ffffff','#dbe5ee','#a8cf86',0],
  rain:['#9fb0c3','#8e9fb4','#c9d2dc','#aeb9c6','#8fb878',0],thunder:['#5f6884','#525a75','#8a92a8','#737b93','#6f9862',0],
  windy:['#c6ebff','#b3e2ff','#ffffff','#eaf7ff','#b6e08a',1],rainbow:['#c4ecff','#b0e3ff','#ffffff','#eaf7ff','#b6e08a',1],
  haze:['#d8cdb2','#cfc2a3','#e6dcc6','#d8cdb2','#b5b98f',2],night:['#2c2f5c','#24264d','#454a7a','#3a3e6b','#355c45',0],snow:['#dfe8f1','#d0dbe6','#ffffff','#eef3f8','#ffffff',0]};
function sky(wx){const k=SKY[wx]||SKY.sunny,R=(x,y,a,b,c,o)=>`<rect x="${x}" y="${y}" width="${a}" height="${b}" fill="${c}"${o?` opacity="${o}"`:''}/>`;
  let s=R(0,0,128,40,k[0])+R(0,0,128,14,k[1]);
  if(wx==='night')[[6,4],[20,12],[33,3],[58,9],[72,2],[88,14],[116,5],[46,20],[100,24]].forEach(([x,y])=>s+=R(x,y,1,1,'#ffffff')+(x%3?'':R(x-1,y,3,1,'#fff7c2',.6)));
  if(wx==='night')s+=R(98,4,8,8,'#fff3b8')+R(101,4,5,6,k[0]);
  if(k[5]===1)s+=R(98,5,10,10,'#ffd966')+R(100,3,6,14,'#ffd966')+R(96,7,14,6,'#ffd966')+R(100,6,3,3,'#fff3b8');
  if(k[5]===2)s+=R(98,6,9,9,'#f2c46b',.7);
  if(wx==='rainbow')['#ee5467','#ffa45c','#ffd966','#8fcf6a','#5b8fe0','#9f80d6'].forEach((c,i)=>s+=`<path d="M${14+i*2} 40 A${36-i*2} ${30-i*2} 0 0 1 ${86-i*2} 40" fill="none" stroke="${c}" stroke-width="2"/>`);
  const clouds=wx==='cloudy'||wx==='rain'||wx==='thunder'?[[2,6],[26,2],[50,8],[74,3],[98,8],[118,2],[14,15],[62,16],[88,18]]:wx==='haze'?[]:[[8,8],[44,18],[70,6],[110,20]];
  clouds.forEach(([x,y])=>s+=R(x+3,y,10,2,k[2])+R(x,y+2,18,3,k[2])+R(x+2,y+5,14,1,k[3]));
  if(wx==='thunder')s+=`<path d="M70 12 h6 l-3 7 h4 l-8 12 l2 -9 h-4z" fill="#ffd966"/>`;
  if(wx==='windy')[[10,24],[40,12],[84,28]].forEach(([x,y])=>s+=R(x,y,14,1,'#ffffff',.9)+R(x+10,y-1,3,1,'#ffffff',.9));
  s+=R(0,34,128,22,k[4])+R(0,34,128,2,wx==='snow'?'#eef3f8':k[4])+R(0,46,128,10,'#000',.06);
  for(let x=6;x<128;x+=26)s+=R(x,28,7,7,wx==='snow'?'#cfe0d6':wx==='night'?'#2c4a37':'#62a84c')+R(x+2,26,3,2,wx==='snow'?'#ffffff':wx==='night'?'#2c4a37':'#62a84c');
  if(wx==='haze')s+=R(0,0,128,46,'#b9a77e',.35);
  return s}
function bg(wall,floor,vb='0 0 128 96',wx){
  const w=WALLP[wall]||WALLP.pink,f=FLOORP[floor]||FLOORP.wood;let s=`<rect width="128" height="${WALLH}" fill="${w.c}"/>`;
  const R=(x,y,a,b,c)=>`<rect x="${x}" y="${y}" width="${a}" height="${b}" fill="${c}"/>`;
  if(w.pat==='dots')for(let y=3;y<40;y+=6)for(let x=(y%12===3?2:5);x<128;x+=6)s+=R(x,y,1,1,w.d);
  if(w.pat==='stripes')for(let x=2;x<128;x+=8)s+=R(x,0,3,40,w.d);
  if(w.pat==='gingham'){for(let x=0;x<128;x+=8)s+=R(x,0,4,40,w.d);for(let y=0;y<40;y+=8)s+=`<rect y="${y}" width="128" height="4" fill="${w.d}" opacity=".7"/>`}
  if(w.pat==='flowers')for(let y=4;y<38;y+=10)for(let x=(y%20===4?3:8);x<128;x+=10)s+=R(x,y-1,1,1,w.d)+R(x-1,y,3,1,w.d)+R(x,y+1,1,1,w.d)+R(x,y,1,1,'#f5aa3c');
  if(w.pat==='stars')for(let y=4;y<38;y+=9)for(let x=(y%18===4?4:9);x<128;x+=10)s+=R(x,y-1,1,3,w.d)+R(x-1,y,3,1,w.d);
  if(w.pat==='hearts')for(let y=4;y<38;y+=9)for(let x=(y%18===4?4:10);x<128;x+=12)s+=R(x-1,y-1,1,1,w.d)+R(x+1,y-1,1,1,w.d)+R(x-1,y,3,1,w.d)+R(x,y+1,1,1,w.d);
  if(w.pat==='clouds')[[6,6],[40,16],[78,5],[104,22],[22,28],[62,30]].forEach(([x,y])=>s+=R(x+3,y,10,2,'#ffffff')+R(x,y+2,18,3,'#ffffff')+R(x+2,y+5,14,1,w.ll));
  if(w.pat==='candy')for(let x=0;x<128;x+=16)s+=R(x,0,4,40,'#ffd9e7')+R(x+4,0,4,40,'#fff3d6')+R(x+8,0,4,40,'#dcf3ff')+R(x+12,0,4,40,'#e2f4c4');
  if(w.pat==='garden'){s+=sky(wx);const hd=wx==='night'?'#2c4a37':wx==='snow'?'#e8f0ea':'#62a84c',hl=wx==='night'?'#355c45':wx==='snow'?'#ffffff':'#8fcf6a';
    for(let x=-4;x<128;x+=14)s+=R(x,36,16,20,hd)+R(x+2,34,12,2,hd)+R(x+3,37,4,2,hl);
    for(let x=1;x<128;x+=7)s+=R(x,42,4,14,'#fffaf2')+R(x+1,41,2,1,'#fffaf2')+R(x+3,42,1,14,'#e8dccf');s+=R(0,45,128,2,'#fffaf2')+R(0,51,128,2,'#fffaf2')+R(0,47,128,1,'#e8dccf')+R(0,53,128,1,'#e8dccf')}
  else if(w.pat==='sky'){s+=sky(wx);
    s+=R(0,38,128,3,'#fffaf2')+R(0,40,128,1,'#d8c4b8');for(let x=2;x<128;x+=6)s+=R(x,41,2,15,'#fffaf2')+R(x+1,41,1,15,'#e8dccf');s+=R(0,53,128,3,'#fffaf2')}
  /* lower panel with a rail */
  if(w.pat!=='sky'&&w.pat!=='garden')s+=R(0,40,128,16,w.low)+R(0,39,128,2,'#fffaf2')+R(0,41,128,1,w.ll);
  if(w.pat!=='sky'&&w.pat!=='garden')for(let x=4;x<128;x+=16)s+=R(x,44,12,10,w.low)+R(x,44,12,1,w.ll)+R(x,44,1,10,w.ll)+R(x+11,44,1,10,'#ffffff')+R(x,53,12,1,'#ffffff');
  s+=w.pat==='garden'?R(0,WALLH,128,3,'#62a84c')+R(0,FLOORY,128,96-FLOORY,f.c):R(0,WALLH,128,3,'#fffaf2')+R(0,WALLH+2,128,1,'#d8c4b8')+R(0,FLOORY,128,96-FLOORY,f.c);
  if(f.pat==='plank')for(let y=FLOORY,k=0;y<96;y+=6,k++){s+=R(0,y+5,128,1,f.d);for(let x=(k%3)*13;x<128;x+=40){s+=R(x,y,1,5,f.d)+R(x+1,y,24,1,f.e)}}
  if(f.pat==='tile'){for(let y=FLOORY+7;y<96;y+=8)s+=R(0,y,128,1,f.d);for(let x=7;x<128;x+=8)s+=R(x,FLOORY,1,37,f.d)}
  if(f.pat==='carpet')for(let y=FLOORY+2;y<96;y+=3)for(let x=(y%2)*2+1;x<128;x+=4)s+=R(x,y,1,1,f.d);
  if(f.pat==='deck')for(let x=0,k=0;x<128;x+=8,k++){s+=R(x,FLOORY,1,37,f.d)+R(x+1,FLOORY,2,37,f.e);for(let y=FLOORY+(k%3)*9;y<96;y+=26)s+=R(x,y,8,1,f.d)}
  if(f.pat==='grass'){for(let y=FLOORY+2;y<96;y+=4)for(let x=((y*7)%9);x<128;x+=9)s+=R(x,y,1,2,f.d)+R(x+1,y+1,1,1,f.d);[[10,70],[40,84],[70,66],[100,80],[118,90],[24,92],[86,92]].forEach(([x,y],i)=>s+=R(x,y,1,1,['#ffffff','#ffd966','#f9a8c6'][i%3])+R(x-1,y+1,3,1,['#ffffff','#ffd966','#f9a8c6'][i%3])+R(x,y+2,1,1,'#62a84c'))}
  if(f.pat==='mat')for(let y=FLOORY,k=0;y<96;y+=10,k++)for(let x=0,j=0;x<128;x+=10,j++){const col=[f.c,f.d,f.e,f.x][(j+k)%4];s+=R(x,y,10,10,col)+R(x+4,y,2,1,'#ffffff')+R(x,y+4,1,2,'#ffffff')}
  if(f.pat==='check')for(let y=FLOORY;y<96;y+=8)for(let x=((y-FLOORY)/8%2)*8;x<128;x+=16)s+=R(x,y,8,8,f.d);
  s+=`<rect y="${FLOORY}" width="128" height="3" fill="#6b2340" opacity=".12"/>`;
  return`<svg class="rbg" viewBox="${vb}" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true">${s}</svg>`}

return{PEOPLE,SKY,avatar,SKINS,HAIRC,EYES,CLR,TOPS,BOTTOMS,SHOES,HAIR,HEAD,FACEACC,FULL,ART,WALLITEMS,WALLH,FLOORY,bg,G,key,lay,over}
})();
