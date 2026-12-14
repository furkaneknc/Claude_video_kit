(() => {
const paper='#fff2d3', coal='#202d2b', red='#a7352b', amber='#ffc650', deep='#153f43';
const place=(c,x,y,k,r,f)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);f();c.restore()};
const dot=(c,x,y,w,h,color)=>{ell(c,x,y,w,h);c.fillStyle=color;c.fill()};
const rect=(c,x,y,w,h,col,r=0)=>{rr(c,x,y,w,h,r);c.fillStyle=col;c.fill()};
function art(c,d,col,width=0){
  const p=new Path2D(d);
  if(width){c.strokeStyle=col;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.stroke(p)}
  else{c.fillStyle=col;c.fill(p)}
}
function shot(id,draw,y=1700){
  SC[id]=(c,t,s,T)=>draw(c,U(t,s),T,t,s);
  SC_CAPY[id]=y
}
const label=(c,s,col=paper,fg=coal)=>pillT(c,540,240,s,col,57,fg);
const big=(c,s,y,size,color=amber,p=1)=>txt(c,s,540,y,size,{color,scale:p,stroke:INK,sw:Math.max(10,size*.092)});
const pop=(u,start=0,d=.2)=>easeOutBack(seg(u,start,start+d));
const gold='#dda346', dark='#39211b', ruby='#802932';
function camera(c,k,f){place(c,540,960,k,0,()=>{c.translate(-540,-960);f()})}

const sage='#739148',pine='#244f39',cream='#f9e8ba',wine='#a43420',wood='#894531',sun='#f9bd35',clay='#c7613c';
const pi=Math.PI;
const line=(c,d,col,w)=>art(c,d,col,w);
const disk=(c,x,y,r,col)=>dot(c,x,y,r,r,col);
function shape(c,d,col,w=6,outline=dark){art(c,d,col);if(w)art(c,d,outline,w)}
function box(c,x,y,w,h,b,r=6,v=6){rect(c,x,y,w,h,b,r);ink(c,v)}
function actor(c,x,y,k,T,n,expr='smile',arms='down',look=0){
 let p=[{shirt:'#264954',shirtS:'#1a3339',hat:['flatcap','#563b34'],must:1},{shirt:'#ae3128',shirtS:'#81261c',hair:'#523522'},{shirt:'#765035',shirtS:'#543020',glasses:1,hat:['fedora','#644526']},{shirt:'#963b28',shirtS:'#652e20',style:'curly',hair:'#976240'}][n];
 dot(c,x,y+490*k,114*k,21*k,'#22141c44');
 man(c,x,y,k,{hair:'#412a1c',pants:'#242d32',style:'slick',...p},{T,expr,arms,seed:1,look:[look,.13]});
 place(c,x,y+4*k*Math.sin(2.2*T+1),k,0,()=>shape(c,'M-55 84Q0 120 55 84L26 134L0 109L-26 134Z',paper,3))
}
function burst(c,x,y,k,T){
 for(let i=0;i<10;i++)place(c,x,y,1,pi*i/5+.06*Math.sin(T*4),()=>line(c,'M0 '+(k*1.05)+'v'+(k*.13*(1.2+.6*Math.sin(i+T*9))),amber,10))
}
function cards(c,u,t,s,open,text,title,y=870){
 let N=text.length;
 crownCard(c,540,440,open?1:pop(u,0,.12),title,N+' HARF',{glow:.76});
 for(let j=0;j<N;j++){
 let r=open?seg(u,.06+.46*j/(N-1),.34+.46*j/(N-1)):0;
 let q=open?1:pop(u,.055+.165*j/(N-1),.12);
 if(q>0)wcard(c,540+(j-(N-1)/2)*951/N,y-52*Math.sin(pi*r),3.55/N*q,r<.5?'':text[j],{back:r<.5,flip:Math.max(.026,Math.abs(Math.cos(pi*r))),hl:r>=.5})
 }
 if(!open&&t>s.bt.at(-1))pillT(c,540,1739,'YORUMLARA YAZ',KC.coral,59,paper)
}
function spark(c,x,y,k){place(c,x,y,k,0,()=>art(c,'M0 -60Q3 -4 39 0Q3 4 0 60Q-3 4 -39 0Q-3 -4 0 -60',paper))}
function woodtop(c,y=0){
 rect(c,0,y,1080,1940-y,'#532e22');
 for(let j=0;j<16;j++){
 let h=y+142*j;rect(c,0,h+5,1080,135,j%2?'#995735':'#a76341');
 for(let i=0;i<9;i++)rect(c,(i*188+j*217)%1080,h+13+i*14,87+83*Math.sin(i*7+j),4,'#79331d66',2)
 }}
const white='#fff9e5', fur='#21282e', shadow='#131921',brick='#b8513b',jade='#215956';
function pup(c,x,y,k,T,walk=0,sniff=0,medal=false){
 let b=Math.sin(T*15),a=Math.sin(T*5);
 place(c,x,y,k,0,()=>{
 dot(c,0,207,158,25,'#180e154d');
 place(c,-67,136,1,-.45+.49*Math.sin(T*9),()=>{
 shape(c,'M0 18Q-148 3 -138 -116Q-89 -161 -74 -61Q-60 -28 0 -35Z',fur,6,shadow);
 art(c,'M-137 -91Q-140 -158 -99 -130Q-81 -120 -78 -86L-101 -79L-94 -96Z',white)
 });
 dot(c,0,104,117,104,fur);ink(c,7);
 for(let d of [-1,1]){
 let yy=187-Math.max(0,b*d)*38*walk;
 box(c,48*d-20,82,45,yy-64,white,19);dot(c,52*d+walk*b*18*d,yy,35,22,white);ink(c,5);
 for(let n of [-7,7])line(c,'M'+(52*d+n+walk*b*18*d)+' '+(yy+10)+'v9',fur,3)
 }
 art(c,'M-74 39Q0 91 75 41L34 112L26 93L-4 141L-39 91L-44 104Z',white);
 box(c,-89,54,178,35,'#ca3026',12,5);
 if(medal){line(c,'M-67 82L0 135L64 82',jade,18);disk(c,0,139,41,gold);ink(c,6);disk(c,0,139,32,amber);paw(c,0,139,.4,dark)}
 place(c,27*sniff,-33+sniff*86+5*a-walk*8*Math.abs(b),1,.095*a+.24*sniff,()=>{
 for(let d of [-1,1])place(c,d*87,-81,1,d*(.18+.07*b),()=>{
 shape(c,'M-45 31Q-30 -65 17 -67Q59 -55 75 52Q72 117 18 80L-10 31Z',fur,7,shadow);
 art(c,'M-9 -12Q29 -82 48 37L21 51Z','#64473c')});
 dot(c,0,-7,140,122,fur);ink(c,8);
 art(c,'M-4 -126Q15 -129 25 -109L21 -68L52 -7Q170 24 96 85Q0 153 -96 85Q-167 22 -48 -6L-20 -73L-27 -109Z',white);
 for(let d of [-1,1]){
 dot(c,d*68,-58,24,6,'#a99e84');
 if((T%3.28)>.12){disk(c,d*64,-22,26,white);disk(c,d*62+6*sniff,-19,19,shadow);disk(c,d*62-5,-26,6,'#fff')}
 else line(c,'M'+(d*64-22)+' -18q22 10 44 0',white,6)
 }
 if(sniff<.65){shape(c,'M-31 66Q-27 136 0 134Q35 131 32 67Z','#e77773',5);line(c,'M0 77v31','#ae4041',4)}
 line(c,'M-64 54Q-27 85 0 50Q30 84 64 54M0 50V29',shadow,6);
 place(c,0,18,1+.13*sniff*b,0,()=>{art(c,'M-40 -3C-44 -39 46 -38 41 -3Q38 14 0 28Q-34 20 -40 -3Z',shadow);dot(c,-11,-14,13,5,'#7b8581')});
 for(let d of [-1,1])for(let j=0;j<3;j++)disk(c,d*(55+11*j),26+j%2*10,3,'#64564e')
 })
 })
}
function paw(c,x,y,k,col){
 place(c,x,y,k,0,()=>{dot(c,0,19,42,28,col);for(let j of [-1.5,-.5,.5,1.5])dot(c,j*29,-41+Math.abs(j)*14,12,17,col)})
}
function hall(c,T){
 rect(c,0,0,1080,1920,jade);
 for(let i=0;i<13;i++)rect(c,86*i,0,26,1112,'#2c625a');
 for(let j=0;j<4;j++){
 let x=141+j*266;
 box(c,x-118,356,236,655,gold,111,8);rect(c,x-101,374,202,611,'#15373b',100);
 for(let i=0;i<7;i++)rect(c,x-91+i*26,716+56*Math.cos(i*8+j),24,200,'#47685b');
 rect(c,x-5,375,11,600,gold);rect(c,x-102,639,204,10,gold)
 }
 rect(c,0,994,1080,926,dark);
 for(let j=0;j<9;j++)rect(c,130*j,1010,121,324,'#834634');
 woodtop(c,1365);
 for(let d of [-1,1])place(c,540+d*455,0,1,0,()=>{
 for(let i=0;i<5;i++)rect(c,i*40-100,0,55,1140,i%2?wine:'#b23c31',25);
 rect(c,-112,733,235,45,gold,13)
 });
 line(c,'M-20 5Q540 399 1100 5',cream,6);
 for(let i=0;i<=16;i++){let x=i*67.5,y=21+176*(1-((x-540)/540)**2);
 disk(c,x,y,18+2*Math.sin(T*4+i),'#fff5ad');disk(c,x,y,34,'#ffed8620')}
}
function flakes(c,T){for(let i=0;i<46;i++){
 let x=21+(i*321)%1040+27*Math.sin(T*4+i),y=(i*139+T*231)%1538;
 place(c,x,y,1,T*5+i,()=>rect(c,-6,-15,13,30,[amber,white,'#da4c35'][i%3],3))
}}
function feast(c,u,T){
 hall(c,T);
 for(let d of [-1,1]){
 actor(c,540+372*d,795,1.33,T,d===1?1:3,'grin','up',-d);
 place(c,540+d*372,1044,1,0,()=>{line(c,'M-59 -110L0 0L59 -110',white,14);disk(c,0,0,38,gold);disk(c,0,0,27,amber)})
 }
 box(c,369,550,342,781,wood,87);rect(c,392,576,296,682,wine,72);
 pup(c,540,861-118*easeOut(seg(u,0,.38)),1.59,T);
 woodtop(c,1153);rect(c,0,1154,1080,788,cream);for(let i=0;i<9;i++)rect(c,i*139,1154,44,800,'#eece94');
 for(let j=0;j<3;j++){
 let x=93+447*j;dot(c,x,1324,182,79,dark);dot(c,x,1317,182,79,white);dot(c,x,1317,138,50,'#d9ccb5');
 if(j===1){box(c,x-165,1263,330,97,red,28);dot(c,x,1262,162,40,shadow);paw(c,x,1314,.56,white)}
 else{dot(c,x,1280,109,48,'#9d4a28');dot(c,x-22,1257,64,34,'#c67439')}
 }
 flakes(c,T)
}
function town(c,T,q=0,clock=false){
 rect(c,0,0,1080,1920,'#a6c5bb');
 disk(c,833-q*52,344,144,'#ffedbc');
 for(let j=0;j<6;j++){let x=234*j-100-64*q+T*3%68,y=208+j%3*123;dot(c,x,y,149,25,'#e4e4cd');dot(c,x+18,y-22,71,39,'#e4e4cd')}
 for(let j=0;j<10;j++)rect(c,j*151-162*q,729+Math.sin(j*22)*91,166,485,'#62827d');
 if(clock)place(c,630-71*q,795,1,0,()=>{
 box(c,-122,-259,244,692,'#b7844d');
 for(let j=-3;j<=3;j++)rect(c,j*31-8,14,16,376,'#66422b');
 shape(c,'M-154 -250L-86 -354L-56 -365L0 -621L56 -365L86 -354L154 -250Z',deep);
 for(let y of [-360,-265,-12])box(c,-147,y,294,24,cream,3);
 disk(c,0,-128,102,dark);disk(c,0,-128,90,paper);
 for(let i=0;i<12;i++)disk(c,75*Math.sin(i*pi/6),-128+75*Math.cos(i*pi/6),6,coal);
 line(c,'M-43 -168L0 -128L48 -99',dark,10)
 });
 for(let j=0;j<7;j++){
 let x=j*337-108-q*426;let y=clock?986:612+(j%3)*61;
 box(c,x+26,y-106,63,145,brick,0);box(c,x,y,334,1190-y,j%2?'#b3644b':'#ca8963',1);
 shape(c,'M'+(x-16)+' '+y+'l48 -116h268l48 116Z','#3c4847');
 for(let l=0;l<(clock?1:2);l++)for(let i=0;i<3;i++){
 let xx=x+25+i*105,yy=y+44+l*183;
 box(c,xx,yy,74,114,deep,2,4);rect(c,xx+31,yy,10,114,cream);rect(c,xx,yy+48,74,8,cream);rect(c,xx-7,yy+111,89,13,paper)
 }
 if(!clock)box(c,x+121,1020,92,171,j%2?pine:wine,6);
 }
 rect(c,0,1192,1080,730,'#a7a395');rect(c,0,1432,1080,506,'#525f60');
 for(let j=0;j<9;j++){let x=j*232-625*q;line(c,'M'+x+' 1195l-79 233','#6a6b60',5);rect(c,x,1614,131,16,cream)}
 for(let j=0;j<3;j++){let x=192+j*876-q*537;rect(c,x,627,19,575,coal);box(c,x-15,1065,50,148,deep);shape(c,'M'+(x-26)+' 691l-13 -124h97l-13 124Z',paper);shape(c,'M'+(x-52)+' 567l61 -59l61 59Z',deep)}
}
function auto(c,x,y,k){
 place(c,x,y,k,0,()=>{
 dot(c,-16,0,513,43,'#10151062');
 shape(c,'M-473 -80L-465 -244Q-455 -288 -265 -306L-127 -473Q-102 -501 172 -491L327 -312L473 -258L497 -95Z','#34786d',11);
 shape(c,'M-218 -317L-99 -451H-7V-317Z','#bfdbce');
 shape(c,'M24 -317V-451H154L269 -317Z','#bfdbce');
 rect(c,-466,-238,940,14,'#efe4bc');box(c,-479,-201,84,55,white,26);
 for(let d of [-1,1]){let x=d*288;disk(c,x,-103,130,coal);disk(c,x,-103,99,white);disk(c,x,-103,82,shadow);disk(c,x,-103,59,'#789493');disk(c,x-9,-113,41,'#d3ddd0')}
 })
}
function pack(c,x,y,k,r,open=0){
 place(c,x,y,k,r,()=>{
 dot(c,7,112,254,27,'#281f1977');
 box(c,-238,-151,476,296,'#ead8af',13);
 for(let j=0;j<3;j++)for(let i=0;i<13;i++)rect(c,-219+j*152,-133+i*20,121+11*Math.sin(i+j),8,'#756857');
 box(c,-128,-111,255,79,cream,2);txt(c,'DAILY',0,-71,62,{color:coal});
 line(c,'M-81 -150V144M-239 25H239M102 -150V144',wood,12);
 if(open>0)place(c,0,26,open,0,()=>{shape(c,'M-200 -82L-137 -59L-75 -109L12 -82L108 -108L193 -84L214 86L55 70L0 88L-182 75Z',deep);rect(c,-161,-47,322,94,gold,6);txt(c,'?',0,3,85,{color:dark})})
 })
}
function cup(c,x,y,k,T){
 place(c,x,y,k,0,()=>{
 box(c,-108,94,216,126,deep,8);box(c,-126,183,252,55,coal,3);
 for(let j=0;j<3;j++)rect(c,-74,107+28*j,148,19,gold,2);
 shape(c,'M-76 92L-28 -52L-115 -125L-126 -192L-16 -102H16L126 -192L115 -125L28 -52L76 92Z','#dc9832');
 shape(c,'M-26 83L-5 -51L21 83Z','#ffe181');
 disk(c,0,-127,32,gold);ink(c,5);
 shape(c,'M-137 -250H137L91 -170H-91Z',amber);line(c,'M-94 -224H90',paper,8);
 spark(c,103,-246,.75+.25*Math.sin(T*8))
 })
}
shot('hook',(c,u,T)=>{
 camera(c,1.12-.1*easeOut(u),()=>feast(c,u,T));
 big(c,'DAVETLİ Mİ?',279,122,amber);labelSmall(c,'ŞAMPİYONLUK YEMEĞİ',434)
},1579);
function labelSmall(c,m,y){pillT(c,540,y,m,paper,48,coal)}
shot('prize',(c,u,T)=>{
 hall(c,T);dimOver(c,.53);woodtop(c,1286);
 pup(c,540,818,1.52,T);box(c,239,1022,602,406,wine,18);rect(c,482,1024,124,400,gold);box(c,204,974,672,112,red);rect(c,482,980,124,104,amber);
 big(c,'?',1227,196,paper,pop(u,.07));big(c,'ÖDÜLÜ NE?',364,121,amber)
});
shot('city',(c,u,T)=>{
 camera(c,1+.066*u,()=>town(c,T,u,true));
 place(c,1665-2471*u,1324,.91,0,()=>{
 box(c,-457,-558,914,511,'#c63423',59,10);
 for(let i=0;i<7;i++)for(let j=0;j<2;j++)box(c,-429+i*126,-519+j*175,102,126,'#25545c',16);
 for(let d of [-1,1]){disk(c,263*d,-64,82,coal);disk(c,263*d,-64,42,'#b5bbb1')}
 box(c,-352,-197,704,88,paper);txt(c,'LONDON',0,-151,68,{color:wine})
 });
 big(c,'LONDRA',381,123,paper);big(c,'1966',539,151,amber,pop(u,.2))
});
shot('theft',(c,u,T,t,s)=>{
 hall(c,T);dimOver(c,.34);
 for(let d of [-1,1])for(let i=0;i<3;i++){
 let x=540+d*433,y=570+i*267;
 box(c,x-96,y-114,193,227,paper);rect(c,x-76,y-92,151,183,[wine,jade,wood][i]);dot(c,x,y-17,44,53,cream);txt(c,'2d',x,y+63,43,{color:paper})
 }
 box(c,241,521,598,659,'#719694',10);rect(c,266,546,548,609,'#325352');art(c,'M266 760L463 550H553L266 865ZM814 730L560 1155H617L814 824Z','#ffffff21');
 box(c,211,1135,658,366,wood);box(c,190,1112,700,72,gold);
 let q=ease(seg(t,s.bt[1]-.15,s.bt[1]+.34));if(q<1)wcard(c,540,846-1148*q,1.25,'',{back:true,rot:.18*q});
 if(q>.35)big(c,'ÇALINDI!',854,111,amber,pop(q,.4,.47));
 label(c,'PUL SERGİSİ')
});
shot('note',(c,u,T)=>{
 woodtop(c,0);place(c,540,898,pop(u,0,.18),-.095+.14*u,()=>{
 box(c,-426,-471,852,941,cream);
 for(let j=0;j<12;j++)rect(c,-368,-391+j*65,728,3,'#a88959');
 txt(c,'FİDYE',0,-218,103,{color:wine});txt(c,'£15.000',0,-29,173,{color:coal});
 for(let i=0;i<3;i++)rect(c,-337,157+i*61,600-93*i,14,'#60493a');
 disk(c,274,299,104,wine);disk(c,274,299,81,brick);txt(c,'!',274,301,122,{color:paper})
 });label(c,'BİR MEKTUP GELDİ')
});
shot('week',(c,u,T)=>{
 woodtop(c,0);
 for(let i=0;i<8;i++){let q=seg(u,.105*(7-i),.105*(7-i)+.24);if(i===7)q=0;
 if(q<1)place(c,540-1543*q,901-394*q,1,-.9*q,()=>{box(c,-351,-424,702,848,paper);rect(c,-348,-421,696,173,wine);txt(c,'MART',0,-331,92,{color:white});txt(c,String(20+i),0,75,365,{color:coal})})}
 label(c,'7 GÜN SONRA',amber)
});
shot('walk',(c,u,T)=>{
 town(c,T,u);let x=190+u*198;
 actor(c,x,856+12*Math.sin(T*11),1.05,T,0,'smile','down',.93);
 line(c,'M'+(x+109)+' 1195q116 136 289 12',wine,10);
 pup(c,x+435,1167,1.09,T,1);label(c,'PICKLES')
});
function wheel(c,T,u){
 town(c,T,.83);auto(c,888,1374,1.29);pack(c,551,1453,.54,.04);pup(c,253+42*u,1195,1.12,T,0,easeOut(u))
}
shot('sniff',(c,u,T)=>{
 camera(c,1.02+.09*u,()=>wheel(c,T,u));label(c,'BİR KOKU ALDI');
 for(let j=0;j<3;j++) {let q=(j/3+T*1.5)%1;disk(c,514-138*q,1370-122*q,9*Math.sin(q*pi),amber)}
 if(u>.49)place(c,342,870,pop(u,.5),.11,()=>txt(c,'!',0,0,194,{color:amber,stroke:coal,sw:16}))
});
for(let sid of ['parcel','clue'])shot(sid,(c,u,T)=>{
 let o=sid==='clue';camera(c,1+.05*u,()=>{town(c,T,.93);auto(c,1015,1036,1.64);pack(c,540,1202-86*u,1.7,-.09+.15*u,o?easeOut(u):0)});
 label(c,o?'İÇİNDE NE VAR?':'TEKERLEĞİN DİBİNDE');
 if(o)for(let i=0;i<5;i++)spark(c,202+162*i,816+85*Math.sin(i*8),u*.86)
});
shot('names',(c,u,T,t,s)=>{
 woodtop(c,0);pack(c,540,919,2.46,.19,1);dimOver(c,.52);label(c,'ÜÇ İSİM',amber);
 for(let i=0;i<3;i++){
 let q=pop(seg(t,s.bt[1],s.d),i*.295,.23);
 if(q>0)place(c,540,637+i*294,q,(i-1)*.04,()=>{
 box(c,-404,-103,808,206,gold,28);box(c,-388,-88,776,176,'#f6d276',17,4);
 for(let d of [-1,1])disk(c,d*353,0,9,dark);
 txt(c,['ALMANYA','URUGUAY','BREZİLYA'][i],0,0,102,{color:coal})
 }) }
});
for(let open of [false,true])shot(open?'reveal':'ask',(c,u,T,t,s)=>{
 town(c,T,.9);dimOver(c,.61);cards(c,u,t,s,open,'KUPA','PAKETTEN NE ÇIKTI?');
 pup(c,540,1288,.89,T)
},1549);
shot('win',(c,u,T)=>{
 rect(c,0,0,1080,1920,'#8fbfb9');disk(c,769,378,160,paper);
 for(let d of [-1,1]){rect(c,540+d*407,463,23,617,coal);for(let i=0;i<4;i++)for(let j=0;j<3;j++)disk(c,498+d*407+i*36,470+j*40,16,white)}
 rect(c,0,782,1080,588,deep);
 for(let i=0;i<460;i++)disk(c,23*(i%48),805+33*Math.floor(i/48)+Math.sin(i+T*7)*9,11,[red,white,cream,white,coal][i%5]);
 rect(c,0,1130,1080,791,'#498846');for(let j=0;j<6;j++)rect(c,0,1134+j*143,1080,70,'#569651');
 for(let d of [-1,1])actor(c,540+331*d,964,1.12,T,d===1?1:3,'grin','up',-d);
 cup(c,540,1098-228*easeOut(u),1.24,T);flakes(c,T);big(c,'İNGİLTERE',316,119,paper);labelSmall(c,'DÜNYA ŞAMPİYONU',468)
});
shot('banquet',(c,u,T)=>{feast(c,u,T);big(c,'ONUR KONUĞU',284,98,amber);labelSmall(c,'PICKLES',446)});
shot('final',(c,u,T,t,s)=>{
 hall(c,T);woodtop(c,1333);
 let q=easeOut(seg(t,s.bt[2]-.09,s.bt[2]+.5));
 for(let i=0;i<12;i++){
 let p=pop(q,i*.065,.23);
 if(p>0)place(c,540+(i%2?1:-1)*(342+139*(Math.floor(i/2)%2)),1382-Math.floor(i/4)*215,p,0,()=>{
 box(c,-67,-102,134,204,i%3?red:deep,21);rect(c,-67,-66,134,129,cream);paw(c,0,0,.89,wine);rect(c,-61,-88,122,8,paper)
 }) }
 pup(c,540,1064,1.68,T,0,0,t>s.bt[1]);if(t<s.bt[1]+.31){let r=1-ease(seg(t,s.bt[1]-.12,s.bt[1]+.31));place(c,540,1225,r,0,()=>{box(c,-301,-203,602,406,wine,18);rect(c,-58,-201,124,400,gold);box(c,-336,-251,672,112,red);rect(c,-58,-245,124,104,amber);txt(c,'?',0,0,191,{color:paper})})}if(t>s.bt[1])spark(c,553,1280,.8+.3*Math.sin(T*10));
 if(q>.01){big(c,'1 YILLIK',316,133,amber,pop(q,0,.44));big(c,'MAMA!',487,153,paper,pop(q,.19,.45));flakes(c,T)}
 else big(c,'ÖDÜLÜ NE?',364,121,amber)
});
})();


