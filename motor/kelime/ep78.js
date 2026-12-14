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

// B78 · Avrupa mutfakları ve bitki albümü
const sage='#739148',pine='#244f39',cream='#f9e8ba',wine='#a43420',wood='#894531',sun='#f9bd35',clay='#c7613c';
const pi=Math.PI;
const line=(c,d,col,w)=>art(c,d,col,w);
const disk=(c,x,y,r,col)=>dot(c,x,y,r,r,col);
function shape(c,d,col,w=6,outline=dark){art(c,d,col);if(w)art(c,d,outline,w)}
function box(c,x,y,w,h,b,r=6,v=6){rect(c,x,y,w,h,b,r);ink(c,v)}
function hand(c,x,y,k,T,n,expr='smile',arms='down',look=0){
 const p=[
 {shirt:'#425d49',shirtS:'#273f37',hair:'#77412b',must:1,hat:['flatcap','#7d4928']},
 {shirt:'#963b28',shirtS:'#652e20',hair:'#42291f',style:'bun'},
 {shirt:'#305958',shirtS:'#213c38',hair:'#5f3826',style:'curly'}][n];
 dot(c,x,y+494*k,110*k,21*k,'#29190c44');
 man(c,x,y,k,{style:'slick',pants:'#422b22',...p},{T,seed:1,expr,arms,look:[look,.38],sweat:expr=='shock'});
 place(c,x,y+Math.sin(T*2.2+1)*4*k,k,0,()=>{
   shape(c,'M-56 83 Q0 116 56 83 L30 130 L0 108 L-30 130Z',paper,3);
   if(n===1){shape(c,'M-90 -69Q-21 -161 85 -71Q62 -142 -18 -123Q-94 -130 -90 -69',cream,4);disk(c,78,-59,20,sun)}
 })
}
function leaf(c,x,y,k,a,col=sage){
 place(c,x,y,k,a,()=>{
 shape(c,'M0 0Q-49 -21 -50 -64L-36 -59L-46 -105L-24 -101L0 -153L29 -97L46 -103L36 -56L52 -60Q43 -12 0 0',col,4,'#1a422c');
 line(c,'M0 0V-121M0 -42L-26 -75M0 -72L21 -94','#c5c785',4)
 })
}
function flower(c,x,y,k,col=paper){
 for(let i=0;i<5;i++)place(c,x,y,k,i*1.2566,()=>dot(c,0,-20,13,23,col));
 disk(c,x,y,k*12,sun)
}
function plant(c,x,y,k,T,mode=0){
 place(c,x,y,k,0,()=>{
 let w=7*Math.sin(T*2.8);
 line(c,'M0 0 Q-60 -225 0 -430T0 -615',pine,19);
 for(let i=0;i<5;i++)for(let d of [-1,1]){
 let px= d*(176-17*i)+w,py=-100-i*100+(d*21);
 line(c,'M'+(i>2?16:-23)+' '+(py+41)+' q'+d*107+' 25 '+(px+(i>2?-16:23))+' -41',pine,10);
 leaf(c,px,py,.88-i*.045,d*(1.24+.10*Math.sin(i+T*3)),i%2?sage:'#4b7439');
 leaf(c,px*.71,py,.68,d*.46+.07*Math.sin(i+T),i%2?'#446a32':'#86a345')
 }
 leaf(c,0,-591,.87,.36+w*.016);leaf(c,0,-570,.77,-.65+w*.012,pine);
 if(!mode){for(let [i,j] of [[-92,-333],[87,-498],[120,-224]])flower(c,i+w,j,.77,'#ffcc36')}
 else for(let [i,j] of [[-108,-314],[72,-463],[118,-189]]){disk(c,i+w,j,43,'#211b2e');disk(c,i+w-13,j-15,9,'#816284')}
 dot(c,0,216,208,32,'#27180e44');
 shape(c,'M-172 0H172L124 208Q0 243 -124 208Z',clay,8);
 shape(c,'M62 3H170L123 206L43 218Z','#954129',0);
 box(c,-195,-43,390,79,'#db7952',15,8);rect(c,-155,-26,243,9,'#fda478',4);
 line(c,'M-145 99Q0 126 145 99M-139 132Q0 159 139 132',cream,9)
 })
}
function tomato(c,x,y,k,a,yellow=false){
 place(c,x,y,k,a,()=>{
 let b=yellow?'#da7616':'#ac271b',f=yellow?'#ffc822':'#e84127',l=yellow?'#ffdf52':'#f95936';
 shape(c,'M-7 -105C-216 -170 -216 102 -43 128Q0 145 45 129C214 101 206 -163 -7 -105Z',b,9);
 dot(c,-18,-4,143,116,f);dot(c,-57,-32,91,75,l);
 line(c,'M-14 -96Q-117 -57 -81 71M14 -94Q104 -50 73 80',b+'75',5);
 dot(c,-106,-45,15,22,'#fffaccbb');disk(c,-85,-69,8,'#ffffdd');
 shape(c,'M-8 -98Q-55 -142 -109 -123L-37 -88Q-87 -82 -106 -46L-9 -73L27 -35L20 -81L113 -62Q88 -106 36 -99L79 -129Q30 -133 -8 -98Z','#547a37',5,pine);
 line(c,'M1 -91Q-2 -130 23 -154',pine,16);line(c,'M-1 -93Q-3 -128 23 -154','#739740',7)
 })
}
function shine(c,x,y,k){
 place(c,x,y,k,0,()=>art(c,'M0 -53Q3 -3 38 0Q4 3 0 53Q-4 3 -38 0Q-4 -3 0 -53','#fffbcd'))
}
function garden(c,T,dx=0){
 rect(c,0,0,1080,1920,'#b9d7c8');
 disk(c,760+dx,368,141,'#fff1bc');
 for(let j=0;j<5;j++){let x=j*340-245+T*8%150+dx,y=245+117*Math.sin(j*11);dot(c,x,y,151,28,'#fff5dc');dot(c,x+42,y-20,69,48,'#fff5dc')}
 for(let j=0;j<8;j++)dot(c,j*200-176+dx,845+Math.cos(j*8)*64,321,257,'#829e78');
 place(c,553+dx*1.2,922,1,0,()=>{
 rect(c,-406,-262,820,332,'#f9dfae');rect(c,-312,-507,66,185,wood);
 shape(c,'M-456 -249L-329 -457H295L445 -249Z','#6c4336',9);
 for(let d of [-1,1]){
 place(c,d*282,0,1,0,()=>{
 shape(c,'M-140 55V-286L0 -460L140 -286V55Z','#f3e1ba',16);
 line(c,'M-166 -270L0 -480L166 -270M-131 -244H132M0 -461V-244M-101 -324L0 -260L101 -324',dark,20);
 for(let j=0;j<2;j++){let y=-211+j*130;box(c,-80,y,160,97,'#436463');line(c,'M0 '+y+'v97M-80 '+(y+48)+'h160','#efcd86',9)}
 })}
 box(c,-67,-136,134,202,dark,60);disk(c,30,-23,7,sun)
 });
 for(let j=0;j<12;j++){let x=j*136-205+dx*1.55;dot(c,x,1016,146,164+42*Math.sin(j*31),'#3e6b41');dot(c,x-29,971,99,101,'#557b44')}
 rect(c,0,1080,1080,840,'#a5ac59');
 art(c,'M465 1080H587L1068 1920H-85Z','#e5bf85');
 for(let j=0;j<55;j++){
 let x=(j*293+313)%1080,y=1111+(j*147)%799;
 dot(c,x,y,19,4,'#55452142')
 }
 for(let d of [-1,1])for(let j=0;j<9;j++){
 let x=540+d*(283+j*36)+dx*1.45,y=1154+j*96;
 dot(c,x,y,106+j*12,66+j*10,pine);dot(c,x,y-21,91+j*10,48+j*8,'#598042');
 flower(c,x-14,y-48,.56+j*.04,j%2?'#ed8950':cream);flower(c,x+52,y-26,.41+j*.04,'#f9c451')
 }
}
function table(c,y,cloth=false){
 rect(c,0,y,1080,1940-y,'#643020');
 for(let j=0;j<16;j++){
 let h=y+143*j;
 rect(c,0,h+6,1080,135,j%2?'#9b5839':'#a76240');
 for(let l=0;l<8;l++)rect(c,(j*113+l*277)%1080,h+19+l*14,91+141*Math.abs(Math.sin(j*7+l)),4,'#64341e48',2)
 }
 if(cloth){
 rect(c,145,y,790,1940-y,'#f7e8c9');
 for(let i=0;i<11;i++)rect(c,145+i*78,y,30,1940-y,'#bd423536');
 for(let j=0;j<26;j++)rect(c,145,y+j*78,790,30,'#bd423540');
 for(let x of [151,920])rect(c,x,y,7,1940-y,wine)
 }
}
function kitchen(c,T){
 rect(c,0,0,1080,1920,'#e6ca9e');
 for(let j=0;j<14;j++)for(let i=0;i<8;i++)rect(c,i*168-81*(j%2),j*87,160,80,j%2?'#eacfa6':'#e2c399',9);
 box(c,256,112,568,845,wood,266,10);
 c.save();rr(c,285,143,510,765,247);c.clip();
 rect(c,270,130,550,810,'#b7dacf');disk(c,621,381,122,'#fff4c2');
 for(let i=0;i<5;i++){dot(c,i*147+274,773,211,216+Math.sin(i*7)*72,'#7b9b65');dot(c,i*150+254,850,183,211+37*Math.cos(i*9),'#507348')}
 for(let i=0;i<5;i++)dot(c,405+80*i,741,25,132+53*Math.cos(i*12),'#315a44');
 for(let x of [444,623])rect(c,x,100,15,920,wood);
 for(let y of [426,653])rect(c,246,y,580,15,wood);
 c.restore();
 for(let d of [-1,1])place(c,540+d*413,0,1,0,()=>{
 box(c,-146,148,292,46,dark,5);
 for(let j=0;j<2;j++){
 let x=-73+j*148,y=442+150*((j+(d+1)/2)%2);
 rect(c,x-13,193,26,y-208,dark,10);disk(c,x,y,83,dark);disk(c,x,y,76,clay);disk(c,x,y,58,'#944122');
 line(c,'M'+(x-58)+' '+y+'q0 -47 47 -57','#f0ae6c',10)
 }
 box(c,-145,885,290,48,wood);
 for(let i=0;i<3;i++){box(c,-137+i*93,751-i%2*37,82,131+i%2*37,i===1?'#6c843e':paper,25,4);rect(c,-133+i*93,748-i%2*37,74,24,wood,5);rect(c,-135+i*93,810,78,18,deep)}
 });
 for(let i=0;i<10;i++)for(let j=0;j<6;j++){
 let x=i*112,y=957+112*j;rect(c,x,y,109,109,cream);
 place(c,x+55,y+55,1,pi/4,()=>{rect(c,-34,-34,68,68,'#396d65',6);flower(c,0,0,.69,cream)})
 }
 table(c,1340)
}
function plate(c,x,y,k){
 place(c,x,y,k,0,()=>{
 dot(c,19,29,312,311,'#3617134d');
 for(let [r,b] of [[310,dark],[303,paper],[280,deep],[268,paper],[234,'#d2bd96'],[223,cream]])disk(c,0,0,r,b);
 for(let i=0;i<30;i++)disk(c,252*Math.cos(i*.20944),252*Math.sin(i*.20944),6,'#367869')
 })
}
function dome(c,x,y,k,r=0){
 place(c,x,y,k,r,()=>{
 dot(c,0,19,376,64,'#24190f5c');
 dot(c,0,-331,41,34,gold);ink(c,7);rect(c,-19,-320,38,60,wood);
 shape(c,'M-321 0C-318 -390 314 -390 321 0Q0 52 -321 0Z','#7e9997',10);
 art(c,'M-303 -27Q-288 -254 -53 -281Q147 -249 135 -17Z','#c6d9cb');
 art(c,'M-215 -78Q-191 -201 -73 -226Q-154 -140 -139 -78Z','#fffcea');
 box(c,-375,-28,750,60,'#c2d1c4',29,9);rect(c,-320,-11,533,9,'#fff5cb',5);
 txt(c,'?',0,-133,205,{color:deep,stroke:paper,sw:9})
 })
}
function steam(c,T,x,y,k){
 for(let j=0;j<5;j++){
 let p=(T*.82+j/5)%1;c.save();c.globalAlpha=.55*Math.sin(p*pi);
 place(c,x+(j-2)*56*k+19*Math.sin(T*3+j),y-180*k*p,k,0,()=>line(c,'M0 0C-64 -76 55 -66 0 -143',paper,17));c.restore()
 }}
function breakfast(c,T,show=false){
 table(c,0,true);
 plate(c,104,593,.69);plate(c,940,495,.72);
 for(let i=0;i<8;i++){let x=96+98*Math.sin(i*2.4),y=592+Math.cos(i*2.4)*99;dot(c,x,y,30,35,'#282312');dot(c,x-10,y-11,9,12,'#b5a96b')}
 for(let i=0;i<4;i++)box(c,834+99*(i%2),387+Math.floor(i/2)*102,94,94,'#fffcdb',14,3);
 plate(c,529,951,1.13);
 for(let i=0;i<5;i++){let x=314+46*i,y=1024+28*i;disk(c,x,y,69,pine);disk(c,x,y,57,'#b6ce71');flower(c,x,y,.76,'#ebebac')}
 if(!show){disk(c,583,874,165,deep);txt(c,'?',583,879,264,{color:paper})}
 else for(let i=0;i<3;i++){let x=520+i*95,y=786+54*i;disk(c,x,y,102,wine);disk(c,x,y,94,'#f65836');flower(c,x,y,1.84,'#ad2016');flower(c,x,y,1.12,'#ffbf63')}
 plate(c,868,1373,.54);
 place(c,863,1372,1,0,()=>{disk(c,0,0,118,'#d8c7a9');disk(c,0,0,95,paper);disk(c,0,0,87,'#872a0f');dot(c,-27,-25,46,37,'#b54415');line(c,'M-49 -49Q-16 -70 14 -60',cream,8)});
 for(let j=0;j<3;j++)place(c,147+j*89,1300+j*55,.86,-.36,()=>{box(c,-90,-79,180,217,'#ba702b',59,5);box(c,-74,-65,148,185,'#ffdb8c',40,3);for(let i=0;i<6;i++)disk(c,41*Math.sin(i*17),18+i*11,5,'#cc8b46')});
 steam(c,T,867,1353,.48)
}

function pan(c,x,y,k){
 place(c,x,y,k,0,()=>{
 dot(c,0,99,356,64,'#39171666');
 for(let d of [-1,1])line(c,'M'+(d*282)+' -37q'+(d*181)+' -93 '+(d*124)+' -5l'+(-d*128)+' 81',dark,37);
 shape(c,'M-347 -36Q-325 150 0 115Q325 150 347 -36Z',clay,10);
 line(c,'M-271 31Q-166 81 118 69','#ec8f4d',13);
 dot(c,0,-54,347,74,dark);dot(c,0,-56,319,56,'#484035');
 for(let j=0;j<8;j++)disk(c,-271+j*77,18+24*Math.sin(j*pi/7),8,'#f7c478')
 })
}
function egg(c,x,y,k,a){
 place(c,x,y,k,a,()=>shape(c,'M-74 16C-74 -101 -11 -135 26 -91Q95 -17 68 44C44 118 -77 102 -74 16','#f7dcaa',7))
}
function warning(c,x,y,k){
 place(c,x,y,k,-.12,()=>{
 disk(c,0,0,125,coal);disk(c,0,0,114,wine);disk(c,0,0,101,paper);
 dot(c,0,-16,70,60,coal);rect(c,-43,16,86,49,coal,10);
 for(let d of [-1,1]){disk(c,d*29,-17,19,paper);rect(c,d*14-5,41,10,28,paper)}
 art(c,'M0 5L-10 24H10Z',paper)
 })
}
shot('hook',(c,u,T)=>{
 camera(c,1+.11*easeOut(u),()=>{
 kitchen(c,T);hand(c,540,682-58*easeOut(u),1.98,T,0,'shock','up');
 table(c,1086,true);dome(c,540,1329-33*Math.abs(Math.sin(u*9)),1.1,.045*Math.sin(u*18));
 warning(c,817,1064,.98*pop(u,0,.17))
 });
 big(c,'ZEHİR Mİ?',248,135,amber)
},1618);
shot('breakfast',(c,u,T)=>{
 camera(c,1.17-.15*easeOut(u),()=>breakfast(c,T));
 label(c,'SEN YİYORSUN!',amber)
});
shot('england',(c,u,T)=>{
 camera(c,1.01+.083*u,()=>{garden(c,T,77-118*u);hand(c,706-177*u,1081+11*Math.sin(T*12),.94,T,0,'smile','down',-.7)});
 label(c,'İNGİLTERE');big(c,'400 YIL ÖNCE',433,107,amber,pop(u))
});
shot('garden',(c,u,T)=>{
 garden(c,T,-88+72*u);
 hand(c,259,897,1.33,T,0,'focus',u>.38?'point':'hold',.6);
 plant(c,777,1288,.85+.22*ease(u),T);
 label(c,'AMERİKA’DAN GELDİ');
 if(u>.32)place(c,287,503,pop(u,.32,.16),-.087,()=>{rect(c,-208,-79,416,158,cream,17);ink(c,6);txt(c,'Ne güzel!',0,0,68,{color:dark})})
});
shot('pot',(c,u,T)=>{
 garden(c,T,130);dimOver(c,.21);table(c,1220);let q=easeOut(seg(u,.03,.76));
 plant(c,540,1215,1.18,T);
 for(let j=0;j<4;j++){
 let x=[135,941,107,975][j],y=j<2?1225:1443;
 for(let i=0;i<5;i++)leaf(c,x,y,.75,-1.8+.77*i,pine);
 for(let i=0;i<6;i++)flower(c,x+72*Math.cos(i*1.72),y-124+69*Math.sin(i*1.72),.95*pop(u,.037*i,.18),i%2?'#fdecc2':'#d34830')
 }
 for(let j=0;j<4;j++)shine(c,240+208*j,482+76*Math.sin(4*j),q*(.64+.36*Math.sin(T*6+j)));
 label(c,'SÜS BİTKİSİ',cream)
});
shot('doubt',(c,u,T)=>{
 camera(c,1+.13*u,()=>{garden(c,T);hand(c,537,814,1.98,T,0,'worried','cross',.83);table(c,1270,true);dome(c,540,1456,.95)});
 big(c,'NEDEN YEMİYOR?',291,97,paper)
});
shot('twins',(c,u,T)=>{
 table(c,0);
 place(c,540,923,1+.045*u,-.043,()=>{
 box(c,-491,-587,982,1174,pine,22,12);
 for(let d of [-1,1]){
 for(let j=0;j<4;j++)box(c,d*234-233,-549-j*6,466,1102,cream,16,3);
 place(c,d*234,-27,.62,0,()=>plant(c,0,189,1,T,d===1?1:0));
 line(c,'M'+(d*234-161)+' 307h322',wood,5);
 txt(c,d<0?'BU BİTKİ':'AKRABASI',d*234,387,51,{color:dark});
 if(d===1)warning(c,356,-304,.82*pop(u,.32,.18))
 }
 rect(c,-14,-564,28,1114,'#a5734161')
 });
 label(c,'BİRBİRİNE BENZİYOR',cream);
 big(c,'?',763,181,amber,pop(u,.09,.15))
});
shot('fear',(c,u,T)=>{
 garden(c,T,88);
 let q=easeOut(seg(u,.13,.58));hand(c,425-196*q,950-94*Math.sin(pi*q),1.18,T,0,q<.3?'focus':'shock',q<.4?'point':'up',.91);
 plant(c,781,1265,1.06,T);
 if(q>.2)warning(c,735,629,1.32*pop(q,.21,.46));
 big(c,'YA ZEHİRLİYSE?',331,105,amber)
});
shot('spain',(c,u,T,t,s)=>{
 camera(c,1+.08*u,()=>{
 kitchen(c,T);hand(c,540,812,1.85,T,1,t<s.bt[1]?'smile':'grin',t<s.bt[1]?'hips':'up');
 table(c,1210);pan(c,540,1321,1.02);steam(c,T,540,1206,.76)
 });
 label(c,'İSPANYA',amber);
 if(t>s.bt[1])big(c,'AYNI BİTKİ!',464,102,paper,easeOutBack(seg(t,s.bt[1],s.bt[1]+.25)))
});
shot('oil',(c,u,T)=>{
 kitchen(c,T);dimOver(c,.24);pan(c,540,1335,1.05);
 let q=ease(seg(u,.01,.33))*(1-ease(seg(u,.77,.98)));
 if(q>.87)line(c,'M573 640 Q521 762 554 1272','#ffcb32',17);
 place(c,574,642,1.15,1.12+q*1.02,()=>{
 shape(c,'M-31 0H31V107Q110 131 105 232V382Q103 419 74 419H-74Q-103 419 -105 382V232Q-110 131 -31 107Z','#73834a',8);
 box(c,-45,-14,90,35,'#576e3e');
 rect(c,-93,190,186,169,cream,11);place(c,0,274,.83,pi,()=>txt(c,'YAĞ',0,0,68,{color:pine}));line(c,'M-67 377h94','#d2df7c',12)
 });
 label(c,'BİRAZ YAĞ');steam(c,T,405,1198,.69)
});
shot('salt',(c,u,T)=>{
 kitchen(c,T);dimOver(c,.25);
 for(let d of [-1,1]){
 let q=seg(u,d<0?0:.25,d<0?.56:.85);
 place(c,540+d*252,614+32*Math.cos(q*25),1,d*(2.44+.12*Math.sin(q*24)),()=>{
 box(c,-103,-125,206,284,d<0?paper:'#653d26',60,9);
 box(c,-94,-169,188,91,'#a9b6a9',25,7);for(let j=-2;j<=2;j++)disk(c,30*j,-135,7,coal);
 rect(c,-99,-39,198,84,cream,6);place(c,0,2,1,pi,()=>txt(c,d<0?'TUZ':'BİBER',0,0,58,{color:dark}))
 });
 if(q>0&&q<1)for(let j=0;j<38;j++){let p=(q*3+j*.079)%1;disk(c,540+d*(152-65*p)+56*Math.cos(64*j),763+508*p*p,d<0?6:8,d<0?paper:coal)}
 }
 pan(c,540,1324,1.05);steam(c,T,540,1217,1.21);label(c,'TUZ + KARABİBER',amber)
});
shot('hint',(c,u,T)=>{
 breakfast(c,T);dimOver(c,.55);
 place(c,540,885,pop(u,0,.28),.13-.28*u,()=>{wcard(c,0,0,2.24,'',{back:true})});
 big(c,'İPUCU',350,129,amber)
});
shot('pan',(c,u,T)=>{
 table(c,0,true);label(c,'ONSUZ MENEMEN?');
 place(c,540,953,1+.07*ease(u),-.37+.24*u,()=>{
 box(c,-486,-56,972,112,dark,54,10);
 for(let [r,b] of [[393,dark],[381,clay],[351,coal],[323,'#353936']])disk(c,0,0,r,b);
 egg(c,-137,-92,1.05,-.33);egg(c,-163,94,.93,.49);
 place(c,79,-108,.98,.61,()=>{
 shape(c,'M0 -56Q170 -85 159 40Q155 177 79 194Q143 63 2 52Q-78 47 -72 -18Q-66 -75 0 -56','#73a434',8,pine);
 line(c,'M-57 -19l-58 -16',pine,20);line(c,'M-17 -31q70 -20 101 8','#c0d273',10)});
 txt(c,'+',-12,73,92,{color:paper});txt(c,'?',118,127,186,{color:amber,scale:pop(u,.24,.24)})
 });
 big(c,'YUMURTA + BİBER + ?',1466,82,paper)
});
for(let open of [false,true])shot(open?'reveal':'ask',(c,u,T,t,s)=>{
 kitchen(c,T);dimOver(c,.62);
 crownCard(c,540,462,open?1:pop(u,0,.14),'HANGİ YİYECEK?','7 HARF',{glow:.8});
 for(let j=0;j<7;j++){
 let f=open?seg(u,.054+.079*j,.29+.079*j):0;
 let q=open?1:pop(u,.075+.031*j,.12);
 if(q>0)wcard(c,114+j*142,864-56*Math.sin(f*pi),.54*q,f<.5?'':'DOMATES'[j],{back:f<.5,hl:f>.5,flip:Math.max(.025,Math.abs(Math.cos(pi*f)))})
 }
 if(!open){dome(c,540,1377,.82);if(t>s.bt[1])pillT(c,540,1730,'YORUMLARA YAZ',KC.coral,57,paper)}
 else{
 let q=easeOut(seg(u,.24,.76));
 tomato(c,540,1263,1.22*q,.5-.5*q);
 if(q<1)dome(c,540+999*q,1377-402*Math.sin(q*pi),.82,q*.78)
 }
},1560);
shot('fruit',(c,u,T,t,s)=>{
 kitchen(c,T);dimOver(c,.31);table(c,1265,true);
 label(c,'İTALYA',cream);
 let q=easeOut(seg(t,s.bt[1]-.18,s.bt[1]+.32));
 tomato(c,540-254*q,1011,1.71-.53*q,-.18+u*.3);
 big(c,'POMODORO',484,126,paper,pop(u));
 if(q>0)place(c,804,1005,q,-.12,()=>{
 line(c,'M0 -92Q5 -161 52 -204',dark,22);
 leaf(c,28,-154,.63,1.3,pine);
 shape(c,'M0 -111C-210 -218 -192 180 -40 151L0 140C139 229 255 -211 0 -111Z','#e19a1f',8);
 dot(c,-47,0,103,122,'#ffce32');dot(c,-92,-56,23,32,'#fff7bb');shine(c,116,-116,1.16)
 });
 if(q>.2)big(c,'ALTIN ELMA',1436,106,amber,q)
});
shot('book',(c,u,T)=>{
 table(c,0);place(c,540,892,1+.07*u,-.096+.1*u,()=>{
 box(c,-415,-569,830,1138,cream,10,10);
 rect(c,-364,-506,728,6,wood);rect(c,-364,490,728,6,wood);
 txt(c,'1544',0,-390,135,{color:dark});
 line(c,'M-303 -284h606',dark,6);
 leaf(c,-122,66,1.49,-1.03);leaf(c,122,92,1.44,1.13,pine);leaf(c,-145,182,1.36,-1.69,pine);leaf(c,161,168,1.23,1.79);
 disk(c,0,109,231,deep);txt(c,'?',0,115,313,{color:amber});
 for(let j=0;j<3;j++)rect(c,-284,366+j*32,558-58*j,10,'#896339')
 });label(c,'NEDEN ALTIN?',amber)
});
shot('final',(c,u,T,t,s)=>{
 let q=ease(seg(t,s.bt[2]-.39,s.bt[2]+.24));
 if(t>s.bt[2]+1.65){
 camera(c,1+.08*(1-u),()=>breakfast(c,T,true));label(c,'AFİYET OLSUN!',amber);return
 }
 camera(c,1+.07*u,()=>{
 garden(c,T,52);table(c,1150,true);
 for(let d of [-1,1]){leaf(c,540+235*d,1004,1.61,d*.76,pine);leaf(c,540+224*d,1036,1.56,d*1.5,sage)}
 dot(c,540,1281,353,81,'#37160d4d');
 if(q<1)tomato(c,540-784*q,986-197*Math.sin(pi*q),2,-q*3.55);
 if(q>0)tomato(c,540+784*(1-q),986-70*Math.sin(q*pi),2,3.55*(1-q),true)
 });
 if(q>.64){for(let j=0;j<7;j++)shine(c,540+403*Math.cos(j*1.38),915+448*Math.sin(j*1.38),.94+.34*Math.sin(T*5+j));
 big(c,'SAPSARI!',386,142,amber,pop(q,.65,.34))}
 else label(c,'AVRUPA · 1500’LER',cream)
},1566);
})();

