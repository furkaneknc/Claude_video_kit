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
function frame(c,x,y,k,type){
place(c,x,y,k,0,()=>{
rect(c,-291,-362,616,760,'#200f1855',8);
for(let [a,b] of [[0,dark],[7,gold],[16,'#ffe291'],[24,'#8f4d23'],[46,gold],[54,'#ffdc83'],[64,dark]])rect(c,-300+a,-375+a,600-2*a,750-2*a,b,5);
for(let i=-4;i<=4;i++)for(let j of [-1,1])dot(c,i*63,j*340,13,8,'#ffca5f');
for(let i=-5;i<=5;i++)for(let j of [-1,1])dot(c,j*265,i*62,9,14,'#ffca5f');
rect(c,-230,-305,460,610,type==='back'?'#885437':'#e3cf92');
if(type==='back'){
for(let i=0;i<8;i++)rect(c,-224+57*i,-300,4,600,'#683b27');
art(c,'M-206 -130 L0 -256 L206 -130',dark,7);rect(c,-84,116,168,90,paper);txt(c,'LOUVRE',0,160,32,{color:dark});return}
dot(c,132,-199,49,49,'#fff2c1');
art(c,'M-230 0V-122L-151 -212L-91 -145L-30 -174L74 -77L156 -150L230 -112V0Z','#82947c');
art(c,'M-230 -97L-124 -58L0 -115L97 -42L230 -104V305H-230Z','#546d58');
art(c,'M-230 63Q-48 -11 230 60V305H-230Z','#374a38');
art(c,'M-230 181Q-80 93 89 95Q222 82 98 9Q255 76 174 101Q-44 167 -27 305H-172Z','#99ad93');
if(type!=='portrait')return;
art(c,'M-176 298Q-181 111 -130 32Q-162 -237 -36 -255Q117 -283 124 -64L141 60L210 305Z','#39281c');
dot(c,-19,-118,87,111,'#edbe8b');
art(c,'M-132 -120Q-99 -316 56 -230L122 -97Q29 -134 -15 -209Q-84 -212 -132 -120','#46311e');
art(c,'M-49 -31L-59 27L-109 48Q-6 139 90 45L37 12L30 -46Z','#deb27a');
for(let i of [-56,14]){dot(c,i,-116,10,13,dark);dot(c,i-3,-120,3,3,paper)}
art(c,'M-53 -72 Q-25 -58 4 -74','#844331',5);
art(c,'M-230 305V159Q-209 57 -109 38Q-9 132 81 37Q224 41 230 242V305Z','#232b24');
art(c,'M-138 56Q-38 146 102 53M-140 72Q-38 162 105 67','#ac8a4e',6);
art(c,'M-187 266Q-87 185 163 258M174 208L27 249','#5c5134',54);
art(c,'M-83 263L41 238M62 230L-66 217','#e6b680',33);
for(let j of [-1,1])art(c,'M'+j*104+' -151 q'+j*24+' 92 0 190','#765434',6);
})
}
function hook(c,x,y,k){
place(c,x,y,k,0,()=>{dot(c,6,12,28,37,'#53202277');rect(c,-14,-29,28,58,coal,7);dot(c,0,-16,5,5,paper);art(c,'M0 0V20Q0 47 26 35L32 11','#221e1b',16);art(c,'M-3 5V22Q-1 39 21 32','#a79878',5)})
}
function room(c,T,filled=false){
rect(c,-30,-30,1150,2020,ruby);
for(let j=0;j<23;j++)rect(c,j*51,0,21,1410,'#8b3139');
for(let j=0;j<11;j++){dot(c,36+j*102,103,9,14,gold);dot(c,36+j*102,125,3,4,paper)}
rect(c,0,1180,1080,760,'#512e27');rect(c,0,1190,1080,16,gold);
for(let j=-1;j<6;j++){rect(c,j*215,1230,190,165,'#835039');rect(c,j*215+9,1239,172,147,'#643529')}
rect(c,0,1440,1080,480,'#b57c4f');
for(let j=-9;j<10;j++)art(c,'M'+(540+j*115)+' 1440l'+(j*96)+' 500','#784831',5);
for(let j=1;j<=6;j++)rect(c,0,1440+11*j*j,1080,4,'#784831');
for(let x of [-107,1187]){frame(c,x,500,.82);frame(c,x,1000,.43)}
rect(c,240,345,600,750,'#b5554d');rect(c,250,355,580,730,'#b05049');
for(let j=0;j<4;j++)hook(c,337+j%2*406,473+Math.floor(j/2)*488,1);
rect(c,450,1114,180,43,gold,4);txt(c,'Nº 779',540,1136,29,{color:dark});
if(filled)frame(c,540,720,1,'portrait');
for(let j=0;j<15;j++)dot(c,30+(j*271+T*15)%1030,162+(j*177+T*19)%998,3,3,'#fff7ce66')
}
function crowd(c,T,q){
for(let j=0;j<3;j++)for(let i=-1;i<7;i++){
let k=i+3*j+2;
place(c,60+i*205+89*(j%2)+(i<2?-1:1)*q*210,1196+j*213+36*Math.sin(k*17)+8*Math.sin(T*4+k)+q*175,1+.16*j,.04*Math.cos(k+T),()=>{
dot(c,0,196,133,155,['#365057','#562e32','#ae6936','#213634'][k%4]);
dot(c,0,0,92,106,['#684032','#382620','#31221d'][k%3]);
let h=['#16272b','#b48b58','#414746'][k%3];rect(c,-82,-164,164,121,h,24);rect(c,-82,-83,164,32,k%2?ruby:dark);dot(c,0,-49,131,21,h);
if(k%2)dot(c,56,-87,20,20,gold)
})}}
function actor(c,x,y,k,T,n,expr='smile',arms='down'){
let p=[{shirt:'#25464e',shirtS:'#1a3339',hat:['officer','#244353'],must:1},{shirt:'#f6eddb',shirtS:'#cbc4af',hat:['flatcap','#554131'],must:1},{shirt:'#7b4434',shirtS:'#542a24',glasses:1,hat:['flatcap','#624437']},{shirt:'#3d6354',shirtS:'#264538',style:'bun'}][n];
dot(c,x,y+490*k,114*k,21*k,'#22141c55');
man(c,x,y,k,{hair:'#4b2b21',style:'slick',pants:'#302b2b',...p},{T,expr,arms,seed:x*.01,look:[Math.sin(T),-.23]})
}
shot('hook',(c,u,T)=>{
let q=ease(seg(u,.08,.65));
camera(c,1+.31*q,()=>{room(c,T);crowd(c,T,q*.26)});
big(c,'BU DUVAR İÇİN Mİ?',248,88,paper);
if(q>.35)big(c,'BİNLERCE KİŞİ',1250,99,amber,pop(q,.35,.48))
},1535);
shot('city',(c,u,T)=>{
camera(c,1+.085*u,()=>{bgParisStreet(c,T);
for(let i=0;i<5;i++)actor(c,100+i*241-151*u,1063+13*Math.sin(T*11+i),.95,T,i%4)});
big(c,'PARİS',392,164,paper);big(c,'1911',578,185,amber,pop(u,.13,.24))
});
shot('museum',(c,u,T)=>{
room(c,T);let q=ease(seg(u,.27,.79));
place(c,540+1100*q,720+259*q,1,-q*.34,()=>frame(c,0,0,1,'back'));
actor(c,446+1100*q,1030,.98,T,1,'focus','hold');label(c,'LOUVRE MÜZESİ');
if(q>.6)big(c,'ÇALINDI!',751,126,amber,pop(q,.61,.36))
});
shot('time',(c,u,T)=>{
room(c,T);dimOver(c,.5);label(c,'KİMSE FARK ETMEDİ');
place(c,540,803,1+.08*u,0,()=>{
for(let [s,col] of [[411,dark],[398,gold],[370,paper]])dot(c,0,0,s,s,col);
for(let i=0;i<60;i++)place(c,0,0,1,i*Math.PI/30,()=>rect(c,-4,-353,8,i%5?14:34,coal));
for(let i=1;i<=12;i++)txt(c,String(i),280*Math.sin(i*Math.PI/6),-280*Math.cos(i*Math.PI/6),62,{color:dark});
for(let [l,n] of [[192,26/12],[274,26]])place(c,0,0,1,Math.PI*2*n*ease(seg(u,0,.81)),()=>rect(c,-10,-l,20,l+21,coal,10));
dot(c,0,0,26,26,red)});
big(c,'26 SAAT',1370,126,amber,pop(u,.42,.19))
});
shot('press',(c,u,T)=>{
bgStudyE(c,T);dimOver(c,.24);
for(let j=0;j<3;j++)if(u>j*.21)place(c,540,892,pop(u,j*.21,.23),[-.31,.22,-.055][j],()=>{
rect(c,-418,-543,836,1086,paper);ink(c,7);txt(c,'LE JOURNAL',0,-430,107,{color:coal});rect(c,-390,-351,780,10,coal);
txt(c,'TABLO KAYIP!',0,-235,103,{color:red});
for(let l=0;l<19;l++)for(let i=0;i<3;i++)rect(c,-379+260*i,-133+l*34,209+28*Math.sin(i+l),15,'#726451');
rect(c,-385,-146,496,482,'#bea981');frame(c,-139,94,.56,'back');txt(c,'?',-139,93,236,{color:paper,stroke:coal,sw:11})
});if(u>.53)big(c,'HANGİ TABLO?',1470,98,amber,pop(u,.53,.19))
});
shot('hooks',(c,u,T)=>{camera(c,1+.19*u,()=>room(c,T));big(c,'?',691,380,amber,pop(u));actor(c,500,1112,.9,T,0,'focus','up')});
shot('queue',(c,u,T)=>{
bgParisStreet(c,T);rect(c,0,513,1080,816,'#d6b985');rect(c,279,731,522,591,dark);dot(c,540,761,261,230,dark);
for(let x of [35,840]){rect(c,x,523,202,821,'#f9dba0');for(let j=0;j<5;j++)rect(c,x+17+j*37,560,15,740,'#cea96e')}
rect(c,0,330,1080,205,'#edcf96');txt(c,'L O U V R E',540,433,107,{color:dark});
let w=259*(1-ease(seg(u,.28,.83)));for(let x of [281,799-w]){rect(c,x,731,w,590,'#795340');if(w>22)rect(c,x+8,742,w-16,553,'#593727')};
crowd(c,T,.4*u);label(c,'1 HAFTA SONRA')
},1540);
shot('crowd',(c,u,T)=>{room(c,T);for(let j=0;j<7;j++)actor(c,j*231-379+379*easeOut(u),1000+j%2*77+12*Math.cos(T*14+j),1,T,j%2+2,'grin');big(c,'NEYE BAKIYORLAR?',729,86,paper)});
shot('iron',(c,u,T)=>{camera(c,1.19+.08*u,()=>{room(c,T);for(let j=0;j<4;j++){let q=pop(u,.23+j*.132,.15);if(q>0){let x=337+j%2*406,y=473+Math.floor(j/2)*488;dot(c,x,y,72*q,72*q,amber);hook(c,x,y,1.32*q)}}});big(c,'4 KANCA',1350,119,amber,pop(u,.61))});
shot('clue',(c,u,T)=>{bgStudyE(c,T);actor(c,540,789,1.52,T,2,'smile','up');big(c,'İPUCU!',380,132,amber,pop(u))});
shot('smile',(c,u,T)=>{
room(c,T);dimOver(c,.53);label(c,'GÜLÜYOR MU?');
place(c,540,861,1+.09*u,-.045,()=>{
rect(c,-439,-347,878,694,gold,22);ink(c,10);rect(c,-402,-310,804,620,'#edbe8b',8);
dot(c,-245,0,105,46,'#d89469');dot(c,245,0,105,46,'#d89469');
art(c,'M-20 -250 Q-93 -98 17 -132','#b77350',12);
art(c,'M-201 33 Q-18 '+(139-144*ease(seg(u,.47,.88)))+' 193 29','#834737',21)
});big(c,'YOKSA…',1390,97,paper,pop(u,.51))});
for(let open of [false,true])shot(open?'reveal':'ask',(c,u,T,t,s)=>{
room(c,T);dimOver(c,.61);
crownCard(c,540,418,.98*(open?1:pop(u,0,.13)),'HANGİ TABLO?','8 HARF',{glow:.73});
for(let j=0;j<8;j++){let f=open?seg(u,.05+.071*j,.27+.071*j):0,q=open?1:pop(u,.09+.031*j,.14);
if(q>0)wcard(c,236+j%4*203,835+Math.floor(j/4)*329-28*Math.sin(f*Math.PI),.75*q,f<.5?'':'MONALİSA'[j],{back:f<.5,hl:f>=.5,flip:Math.max(.027,Math.abs(Math.cos(f*Math.PI)))})}
if(!open&&t>s.bt[1])pillT(c,540,1721,'YORUMLARA YAZ',KC.coral,59,paper)
},1514);
shot('trunk',(c,u,T)=>{
bgStudyE(c,T);label(c,'28 AY SONRA',amber);
let q=easeOut(seg(u,.06,.91));rect(c,87,891,906,472,dark,30);
frame(c,540,1090-457*q,.84,'portrait');
rect(c,82,1062,916,406,'#965130',34);ink(c,11);for(let i=0;i<5;i++)rect(c,97,1111+i*73,883,8,'#71361f');
for(let i of [168,833])rect(c,i,1061,79,407,dark);
rect(c,459,1072,162,124,gold,12);dot(c,540,1128,22,22,dark)
});
shot('florence',(c,u,T)=>{
bgSalon(c,T);label(c,'FLORANSA · 1913');
actor(c,192,904,1.23,T,1,'smile','hold');actor(c,884,903,1.23,T,2,'focus','up');
frame(c,505+52*u,935,.70+.06*u,'portrait')
});
shot('who',(c,u,T)=>{room(c,T,true);dimOver(c,.52);actor(c,540,829,1.46,T,1,'focus');dot(c,540,816,237,237,coal);big(c,'?',815,310,amber,pop(u));label(c,'HIRSIZ KİMDİ?')});
shot('final',(c,u,T,t,s)=>{
camera(c,1+.06*u,()=>{
room(c,T,true);let q=ease(seg(t,s.bt[1]-.44,s.bt[1]+.45));
place(c,540+828*(1-q),720,1,.27*(1-q),()=>{
rect(c,-232,-307,464,614,'#ccffff26');art(c,'M-232 307V-307H232V307Z','#c8f2e4',6);
art(c,'M-231 43L15 -305H127L-231 197ZM-170 304L231 -258V-221L-140 304Z','#ffffff3d')});
actor(c,210+94*q,1130,.94,T,1,'smile',q>.56?'up':'hold');
if(q>.73)place(c,734,1324,pop(q,.73,.25),-.055,()=>pillT(c,0,0,'CAMCI',amber,73))
});label(c,t<s.bt[1]?'MÜZEDE ÇALIŞMIŞTI':'KORUYUCU CAM')
});
})();



