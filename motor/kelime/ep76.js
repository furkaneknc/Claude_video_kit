// B76 · Grönland. Mürekkep, mat kâğıt, yün ve buz. Tüm sahneler kendi zamanından çizilir.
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
const wave=(t)=>Math.sin(2.4*t);
const people=[
 {shirt:'#8c3326',shirtS:'#682b26',hair:'#463525',style:'slick',must:1,pants:'#3e342c'},
 {shirt:'#456044',shirtS:'#2d4037',hair:'#8d5b32',style:'long',pants:'#312f28'},
 {shirt:'#98633b',shirtS:'#74472b',hair:'#433b31',style:'curly',pants:'#3c3430'},
 {shirt:'#325158',shirtS:'#273b40',hair:'#aaa18e',style:'bald',must:1,pants:'#443834'}
];
// İzlandalı aileler ve iskeledeki denizciler.
function local(c,x,y,k,i,T,expr,arms,look=0){
  const p=people[i],b=4*Math.sin(T*2.2+i);
  dot(c,x,y+k*497,k*113,k*19,'#13231e44');
  man(c,x,y,k,p,{T,seed:i,expr,arms,look:[look,-.05]});
  place(c,x,y+b*k,k,0,()=>{
    if(i===0||i===3){
      art(c,'M-101 -50 Q-95 -157 15 -152 Q91 -144 104 -52Z',i===0?'#654739':'#2f4c4a');
      rect(c,-110,-76,220,38,'#d3b890',15);ink(c,5);
      for(let j=-90;j<91;j+=15)art(c,'M'+j+' -69 l-5 19','#866344',3)
    }
    if(i===1){art(c,'M-100 -46 Q-96 -138 0 -138 Q101 -129 105 -30 L90 -42 Q18 -126 -100 -46Z','#f5e5c2')}
    if(arms!=='cross'&&arms!=='hold'){
      rect(c,-87,280,174,22,'#453229');rect(c,-17,273,34,33,'#e5b656',4);
      art(c,'M-62 108 L0 154 L62 108','#f5dfad',10);dot(c,0,155,14,14,'#c8913d');
    }
  })
}
// Degrade yerine kesilmiş kâğıt gibi üst üste binen katmanlar.
function sky(c,T,storm=false){
  rect(c,0,0,W,H,storm?'#637b78':'#a7c9bf');
  dot(c,773,479,149,149,storm?'#96a49a':'#fff1be');
  for(let j=0;j<8;j++){
    const x=(hsh(j+5)*1850+T*(storm?68:13)*(1+j%3))%1830-360;
    place(c,x,193+hsh(j*7+1)*524,.42+hsh(j*9+3)*.96,0,()=>{
      art(c,'M-265 0 Q-232 -28 -155 -26 Q-109 -63 -48 -51 Q21 -103 86 -42 Q167 -52 183 -21 Q250 -27 301 0Z',storm?'#435d5b':'#f7f4dd');
      rect(c,-150,11,208,7,storm?'#516664':'#d6e4d9',4);rect(c,99,8,159,3,'#eaf2d8',2)
    })
  }
  if(!storm)birds(c,T,5,357)
}
function peaks(c,dx=0){
  place(c,dx,0,1,0,()=>{
    art(c,'M-180 788 L5 592 60 634 221 463 273 490 341 582 394 571 532 743 604 649 685 583 790 666 920 488 962 526 1096 379 1250 705 V1150 H-180Z','#718e87');
    art(c,'M60 634 L221 463 273 490 341 582 278 545 259 566 224 501 210 557 180 550 124 613 141 579Z M796 664 L920 488 962 526 1096 379 1168 532 1087 455 1055 528 1035 509 960 582 915 533Z','#f7f5df');
    art(c,'M-150 650 L22 584 115 722 213 752 302 826 404 705 551 822 643 786 710 820 931 634 1016 698 1250 648 V1150 H-150Z','#456663');
    art(c,'M-160 728 L149 862 258 825 349 913 497 915 690 957 761 853 912 868 1220 700 V1140 H-160Z','#2c504e');
    for(let i=0;i<22;i++)rect(c,hsh(i)*1160,970+hsh(i*3)*94,14+76*hsh(i*23),5,'#527069')
  })
}
function ocean(c,T,y=1050,storm=false){
  rect(c,0,y,W,H-y,storm?'#2a5154':'#397b77');
  for(let j=0;j<4;j++){
    const yy=y+74+j*165;
    const start=-260+(T*(storm?127:26)*(1+j*.2))%218;
    place(c,start,yy,1,0,()=>{
      let d='M0 8 ';for(let i=0;i<8;i++)d+='q55 '+(-9-j*3)+' 109 0 t109 0 ';
      art(c,d+'v930H0Z',(storm?['#24484d','#203e44','#17353b','#0f2c33']:['#306d6d','#255f61','#205055','#153f45'])[j]);
      art(c,d,'#9bc8af88',3)
    })
  }
  for(let i=0;i<137;i++){
    const x=(hsh(i*31)*1240+(storm?134:20)*T*(1+hsh(i*5)))%1240-110;
    const yy=y+8+hsh(i+16)*(H-y)+5*wave(T+i);
    rect(c,x,yy,16+hsh(i*7)*93,2+hsh(i+41)*5,x>591&&x<903&&!storm?'#edd9a193':'#c3ece27a',3)
  }
}
function iceberg(c,x,y,k,T,mirror=1){
  place(c,x,y+4*wave(T+x),k,.006*wave(T),()=>{
    c.scale(mirror,1);
    art(c,'M-270 0 L-240 -86 -201 -92 -170 -269 -125 -260 -51 -452 19 -487 111 -308 166 -321 212 -128 282 -7Z','#eaf6e9');
    art(c,'M-270 0 L-156 -163 -126 -123 -51 -313 19 -487 111 -308 165 -321 212 -128 282 -7Z','#a5d2c8');
    art(c,'M-121 -13 L-81 -181 -48 -115 19 -487 73 -225 21 -160 8 -37 131 -266 165 -321 139 -93 207 -107 282 -7Z','#71afa9');
    art(c,'M-270 0 L-156 -44 -80 -15 11 -86 77 -28 192 -40 282 -7 172 16 -102 24Z','#d7ece0');
    art(c,'M-226 -74 L-166 -234 -183 -139Z M-100 -217 L-44 -402 -72 -241Z','#fffcef');
    art(c,'M-264 13 L-107 34 42 27 279 6 98 81 -34 52 -87 81Z','#b3ede432');
    rect(c,-293,10,577,6,'#f6f9e8',3);rect(c,-125,43,203,6,'#cfebe0',3)
  })
}
function coast(c,T,u,storm=false){
  sky(c,T,storm);peaks(c,25-60*u);ocean(c,T,1050,storm);
  iceberg(c,147-106*u,1113,1.35,T);iceberg(c,914-64*u,1090,.8,T,-1);
  iceberg(c,573+23*u,1062,.31,T,1);
  for(let i=0;i<7;i++){
    const x=90+138*i+32*wave(T*.2+i);
    dot(c,x,1164+39*(i%3),31+i*3,8,'#b7d9ca')
  }
}
// Yelken, yükler, ahşap borda ve köpükler ayrı hareket eder.
function boat(c,x,y,k,T,rough=false){
  place(c,x,y+(rough?29:9)*wave(T+x*.001),k,(rough?.127:.028)*wave(T+.6),()=>{
    dot(c,0,5,389,31,'#12292c75');
    art(c,'M-322 -85 L-41 -616 345 -114 M-271 -526 H223','#362920',7);
    rect(c,-37,-639,23,568,'#64402b',5);
    art(c,'M-18 -635 q65 '+(-21+15*wave(T))+' 167 6 l-38 27 30 27 q-94 -32 -159 3Z',red);
    for(let j=0;j<8;j++){
      const w=69+19*wave(T),a=-252+j*56;
      const d='M'+a+' -521 h56 q'+w+' 168 0 336 h-56 q'+w+' -168 0 -336Z';
      art(c,d,j%2?'#f4e6bd':'#b64232');art(c,d,'#57372855',2)
    }
    for(let j=0;j<3;j++)rect(c,-256,-514+j*156,466,5,'#61321e55');
    for(let j=0;j<5;j++){rect(c,-195+j*81,-159-8*(j%2),78,72,j%2?'#8e6228':'#8e794a',18);rect(c,-166+j*81,-158-8*(j%2),9,57,'#463530')}
    const hull='M-387 -246 Q-368 -177 -260 -137 Q-24 -83 244 -136 Q352 -170 365 -276 L393 -279 Q374 -22 201 -4 H-214 Q-354 -31 -407 -239Z';
    art(c,hull,'#75462f');art(c,hull,'#302820',6);
    art(c,'M-375 -192 Q-350 -110 -195 -100 Q188 -61 313 -145 Q376 -193 380 -260','#e7b665',9);
    art(c,'M-310 -72 Q-60 -9 310 -72','#492e21',9);
    for(let j=0;j<15;j++)dot(c,-277+j*39,-62-13*Math.cos(j*.44),4,4,'#f2c981');
    for(let j=0;j<18;j++){
      const f=(T*1.33+j*.37)%1;
      dot(c,326-42*j-47*f,-5+f*23+Math.sin(T*6+j)*7,21+19*f,5+f*2,'#d6f6df')
    }
  })
}
function floes(c,T,u){
  for(let i=0;i<4;i++)place(c,-150+i*471-288*u,1540+(i%2)*261+7*wave(T+i),1,0,()=>{
    art(c,'M-150 0 l88 -39 143 12 89 35 -60 42 -168 13Z','#76aea6');
    art(c,'M-150 0 l88 -39 143 12 89 35 -135 24 -129 -10Z','#edf4e6')
  })
}
function voyage(c,u,T){
  coast(c,T,u);boat(c,408+246*u,1360,.92,T);floes(c,T,u)
}

function turf(c,x,y,k,T){
  place(c,x,y,k,0,()=>{
    for(let j=0;j<6;j++){
      const p=(T*.33+j/6)%1;
      dot(c,110-120*p,-254-182*p,15+p*45,18+19*p,'rgba(255,254,233,'+(.42*(1-p))+')')
    }
    rect(c,87,-277,43,105,'#523b30');rect(c,80,-283,57,17,coal);
    art(c,'M-228 0 L-221 -170 -40 -249 175 -152 216 0Z','#674932');
    for(let i=0;i<19;i++)rect(c,-212+20*i,-137,9,137,'#442e20');
    art(c,'M-269 -121 L-85 -285 62 -274 257 -117 67 -140 -81 -233 -206 -105Z','#444329');
    art(c,'M-268 -153 L-90 -303 68 -297 244 -150 66 -155 -89 -258 -206 -140Z','#788440');
    art(c,'M-232 -126 L-81 -258 65 -137 M-212 -127 V-8 H53 V-138','#bd9060',14);
    rect(c,-151,-145,120,145,coal,10);
    for(let i=0;i<6;i++)rect(c,-143+i*17,-130,14,127,'#924434');
    rect(c,-139,-111,97,9,coal);rect(c,-139,-33,97,9,coal);
    rect(c,82,-109,54,58,paper);art(c,'M109 -108 V-47 M79 -80 H140','#513e26',7);
    dot(c,-91,-191,19,19,'#282c25')
  })
}
function grass(c,T,y){
  for(let i=0;i<176;i++){
    const x=hsh(i*21)*1096, yy=y+hsh(i+34)*(H-y),k=5+hsh(i)*13;
    const col=i%3?'#416544':'#b3ba63';
    art(c,'M'+x+' '+yy+' l-9 -12 11 8 4 -'+k+' 3 14 13 -7 -10 12Z',col);
    if(i%10===3)dot(c,x+3,yy-k,5,5,'#ffeab9')
  }
}
function village(c,u,T){
  sky(c,T);peaks(c,17-38*u);ocean(c,T,918);
  boat(c,823-76*u,1044,.34,T);
  art(c,'M0 925 Q323 960 560 1124 L1080 1260 V1920 H0Z','#858743');
  art(c,'M0 1108 Q584 1207 1080 1180 V1920 H0Z','#61703e');
  grass(c,T,1220);turf(c,228,1070,.95,T);turf(c,511,1063,.55,T+3);
  art(c,'M90 1056 Q648 1258 245 1920 H971 Q743 1167 206 1056Z','#a58a59');
  for(let i=0;i<25;i++){
    const x=436+hsh(i)*217,y=1432+hsh(i*92)*471;
    dot(c,x,y,6+12*hsh(i*6),6,'#82683e')
  }
}
function meadow(c,T,u){
  sky(c,T);peaks(c,12-45*u);ocean(c,T,948);iceberg(c,649,1003,.32,T);
  art(c,'M0 771 Q189 974 423 1059 L133 1168 Q716 1245 1064 1053 L1080 1721 H0Z','#6a813c');
  art(c,'M1080 813 Q927 1035 416 1213 L0 1253 V1920 H1080Z','#97a64e');
  art(c,'M0 1139 Q430 1370 1080 1310 V1920 H0Z','#57743e');
  grass(c,T,1326);
  for(let i=0;i<12;i++)dot(c,hsh(i)*1080,1390+520*hsh(i*8),15+hsh(i)*53,13,'#454f37');
  for(let i=0;i<57;i++)dot(c,hsh(i*7)*W,1392+hsh(i+4)*489,4+hsh(i)*7,5,'#f0ce70');
  for(let i=0;i<4;i++)place(c,74+i*321-64*u,1214+Math.cos(i*6)*36,1,0,()=>{
    art(c,'M-56 0 L-26 -44 37 -53 81 -12 52 5Z','#576259');
    art(c,'M-26 -44 L37 -53 51 -28 -16 -24Z','#8c9375')
  })
}
function dock(c,u,T){
  coast(c,T,u);
  boat(c,536-150*u,1173,.62,T);
  rect(c,0,1348,W,572,'#543827');
  for(let i=0;i<10;i++){
    const y=1353+i*60;
    rect(c,0,y,W,55,i%2?'#956241':'#ab754b');
    for(let j=0;j<7;j++)rect(c,hsh(i*17+j)*1110,y+13+hsh(j)*26,32+hsh(j)*130,4,'#704a34',2)
  }
  for(let x of [57,974]){
    rect(c,x-40,1136,80,326,'#654331',7);dot(c,x,1137,40,13,'#d6a169');
    for(let i=0;i<5;i++)rect(c,x-49,1198+i*16,98,12,'#e5bd85',7)
  }
}
function scroll(c,x,y,k,angle,draw){
  place(c,x,y,k,angle,()=>{
    rect(c,-404,-478,808,956,'#eed59c',9);ink(c,7);
    rect(c,-364,-432,728,864,'#f5dfae',7);
    for(let j=0;j<49;j++)rect(c,-370+656*hsh(j),-421+824*hsh(j+80),12+53*hsh(j+54),2,'#c49c632e');
    for(let yy of [-472,471]){
      rect(c,-435,yy-27,870,54,'#c69e5e',26);ink(c,6);
      rect(c,-425,yy-17,850,15,'#ead298',8)
    }
    draw()
  })
}
// Batı rotası, adanın kıyısı ve buz örtüsü için aynı harita.
const island='M-160 -370 L-73 -384 -16 -371 36 -387 142 -372 217 -341 247 -265 193 -237 226 -206 184 -184 204 -142 156 -115 169 -86 128 -62 115 15 73 48 52 99 33 156 8 211 -9 301 -52 363 -99 295 -120 238 -137 170 -122 111 -161 64 -126 22 -160 -42 -137 -99 -185 -148 -178 -207 -222 -240 -201 -277 -264 -314 -230 -362Z';
function map(c,u,reverse,T){
  scroll(c,540,892,.97+.04*ease(u),-.038+.066*u,()=>{
    for(let j=0;j<8;j++){rect(c,-351,-339+j*98,702,2,'#97734740');rect(c,-330+j*95,-413,2,826,'#97734740')}
    place(c,-159,-13,.68,-.13,()=>{art(c,island,'#6f8d77');art(c,island,coal,7)});
    art(c,'M167 85 L149 52 192 65 203 44 227 62 304 45 338 91 291 133 263 131 206 153 163 138 187 115 150 115Z','#577565');
    pillT(c,235,224,'İZLANDA',deep,36,'#fff');wcard(c,-192,-58,.55,'',{back:true});
    for(let j=0;j<25*u;j++){
      const p=reverse?1-j/25:j/25;
      dot(c,225-402*p,102+113*p+64*Math.sin(p*Math.PI),6,6,red)
    }
    const p=reverse?1-u:u;
    boat(c,225-402*p,102+113*p+64*Math.sin(p*Math.PI),.19,T);
    dot(c,219,-230,79,79,'#b89255');dot(c,219,-230,72,72,paper);
    art(c,'M219 -326 L239 -230 219 -140 199 -230Z M122 -230 L219 -248 316 -230 219 -212Z',deep);
    txt(c,'K',219,-370,41,{color:deep})
  })
}
shot('hook',(c,u,T)=>{
  c.save();cam(c,1.13-.115*easeOut(u),-26*(1-u),-37*(1-u));
  voyage(c,u,T);c.restore();
  label(c,'BURAYA TAŞINIR MIYDIN?')
});
shot('word',(c,u,T,t,s)=>{
  c.save();cam(c,1.02+.08*u);dock(c,u,T);
  local(c,277,1015,.88,0,T,'worried','cross',.68);
  local(c,820,1015,.88,1,T,'focus','hips',-.68);
  c.restore();
  const p=pop(u,.05);
  if(p>0)wcard(c,540,622,.95*p,'',{back:true,rot:.06*wave(T)});
  if(t>s.bt[1])atLabel(c,'TEK KELİME',t-s.bt[1])
});
function atLabel(c,text,t){
  place(c,540,269,easeOutBack(seg(t,0,.28)),0,()=>pillT(c,0,0,text,amber,60))
}
shot('date',(c,u,T)=>{
  c.save();cam(c,1.14-.12*u);village(c,u,T);c.restore();
  big(c,'982',508,210,amber,.78+.22*pop(u));pillT(c,540,684,'İZLANDA',deep,62,'#fff')
});
shot('exile',(c,u,T,t,s)=>{
  coast(c,T,u);place(c,W,0,1,0,()=>{c.scale(-1,1);boat(c,461+386*u,1343,.83-.32*u,T)});
  label(c,'KIZIL ERİK');
  if(t>s.bt[1])place(c,540,604,pop(seg(t,s.bt[1],s.d),0,.18),-.05,()=>{
    rect(c,-314,-87,628,174,'#f5e3bc',13);ink(c,7);
    txt(c,'3 YIL SÜRGÜN',0,1,79,{color:red})
  });
  floes(c,T,u)
});
shot('west',(c,u,T)=>{coast(c,T,u);dimOver(c,.33);map(c,u,false,T);label(c,'BATIYA')});
shot('bergs',(c,u,T)=>{
  coast(c,T,u);boat(c,414+390*u,1186,.5,T);
  iceberg(c,412-665*ease(u),1474,2.46,T);iceberg(c,1431-373*u,1530,1.25,T,-1);
  floes(c,T,u);label(c,'BUZ DAĞLARI')
});
shot('valley',(c,u,T)=>{
  c.save();cam(c,1.13-.107*u,29*(1-u),0);meadow(c,T,u);c.restore();
  boat(c,395+104*u,1063,.22,T);
  if(u<.56)iceberg(c,262-938*easeOut(u/.56),1550,2.49,T);
  if(u>.22)atLabel(c,'YEŞİL VADİLER',(u-.22)*1.6)
});
shot('home',(c,u,T)=>{village(c,u,T);dimOver(c,.32);map(c,u,true,T);label(c,'3 YIL SONRA')});
shot('doubt',(c,u,T,t,s)=>{
  c.save();cam(c,1.01+.069*u);village(c,u,T);
  const q=t>s.bt[1];
  local(c,274,968,.94,2,T,q?'worried':'focus','cross',.7);
  local(c,778,990,.94,1,T,q?'shock':'worried',q?'up':'hips',-.7);
  sheep(c,534,1408,1.47,T);c.restore();
  bubble(c,362,488,58,'Evimizi bırakıp...',pop(u,.02,.09));
  if(q)bubble(c,671,701,58,'Buzun içine mi?',easeOutBack(seg(t,s.bt[1],s.bt[1]+.23)),{tail:.23,bg:paper})
});
shot('saga',(c,u,T)=>{
  village(c,u,T);dimOver(c,.54);label(c,'VİKİNG DESTANI');
  scroll(c,540,932,.81+.17*easeOut(u),-.06+.13*u,()=>{
    txt(c,'Eiríks saga rauða',0,-332,70,{color:'#70372a',font:'Georgia, serif'});
    for(let j=0;j<5;j++)rect(c,-289,-215+42*j,(588-j*21)*seg(u,.09*j,.09*j+.26),8,'#845e3b',5);
    boat(c,0,303,.48,T);rect(c,-281,337,551,5,'#846a4b')
  })
});
shot('name',(c,u,T,t,s)=>{
  c.save();cam(c,1.1-.08*u);village(c,u,T);
  local(c,298,998,.95,0,T,'focus','point',.65);
  local(c,808,985,.95,1,T,t>s.bt[1]?'smile':'worried','hold',-.67);c.restore();
  bubble(c,399,443,64,'Adı neymiş?',pop(u,.02,.16));
  wcard(c,586,825,.68*pop(u,.23), '',{back:true,rot:-.04})
});

shot('clue',(c,u,T,t,s)=>{
  meadow(c,T,u);dimOver(c,.5);big(c,'İPUCU',317,97);
  const a=seg(t,s.bt[1]-.24,s.d);
  wcard(c,316,923,.99*pop(a,0,.34),'YEŞİL',{rot:-.064});
  wcard(c,764,923,.99*pop(a,.35,.32),'ÜLKE',{rot:.064});
  txt(c,'+',540,928,117,{color:amber,stroke:INK,sw:13,scale:pop(a,.23,.18)})
});
function puzzle(c,u,T,open){
  coast(c,T,u*.3);dimOver(c,.64);
  crownCard(c,540,418,open?.94:.94*pop(u,0,.1),'ADANIN ADI?','8 HARF',{glow:.6+.2*wave(T)});
  for(let [j,ch] of [...'GRÖNLAND'].entries()){
    const p=open?1:pop(u,.045+j*.022,.097);
    const f=open?seg(u,.03+j*.07,.21+j*.07):0;
    if(p>0)wcard(c,120+j*120,823-Math.sin(f*Math.PI)*31,.411*p,f>.5?ch:'',
      {back:f<=.5,flip:Math.max(.03,Math.abs(Math.cos(f*Math.PI))),hl:f>.5})
  }
  boat(c,491+71*u,1310,.471,T)
}
shot('ask',(c,u,T,t,s)=>{
  puzzle(c,u,T,false);txt(c,'İPUCU: YEŞİL ÜLKE',540,1430,50,{color:paper});
  if(t>s.bt[1])place(c,540,1759,easeOutBack(seg(t,s.bt[1],s.bt[1]+.28)),0,()=>pillT(c,0,0,'YORUMLARA YAZ',KC.coral,64,'#fff'))
},1572);
shot('reveal',(c,u,T)=>puzzle(c,u,T,true),1630);
shot('island',(c,u,T,t,s)=>{
  coast(c,T,u);dimOver(c,.37);label(c,'BUGÜN');
  const p=seg(t,s.bt[1]-.33,s.bt[1]+.51);
  scroll(c,540,931,.98+.03*u,-.04+.06*u,()=>{
    place(c,-76,5,1,0,()=>{
      art(c,island,'#76914e');art(c,island,deep,7);
      c.save();c.clip(new Path2D(island));
      c.beginPath();c.rect(-283,-405,580,805*p);c.clip();
      art(c,'M-160 -329 L-36 -359 95 -353 201 -313 165 -265 166 -190 111 -144 100 -26 47 53 8 184 -51 302 -97 214 -90 97 -125 36 -106 -21 -128 -138 -198 -273Z','#f8ffed');
      c.restore()
    });
    txt(c,'BUZ',184,-148,49,{color:deep});txt(c,'%'+Math.round(80*p),188,-23,116,{color:deep});
    for(let i=0;i<5;i++){rect(c,49+i*56,93,47,66,deep,4);rect(c,52+i*56,96,41,60,i<Math.round(p*4)?'#f7ffec':'#76914e',3)}
  })
});
shot('test',(c,u,T,t,s)=>{
  c.save();cam(c,1.01+.08*u);village(c,u,T);sheep(c,540,1398,1.46,T);
  local(c,255,968,.94,2,T,'determined','hips',.6);local(c,805,965,.94,1,T,'smile','hold',-.5);c.restore();
  bubble(c,423,561,75,'Gidiyor muyuz?',pop(u,0,.16));
  if(t>s.bt[1])bubble(c,781,752,57,'Gidelim!',easeOutBack(seg(t,s.bt[1],s.bt[1]+.25)),{tail:.16,bg:paper})
});
function fleet(c,T,u,count,arrived=false){
  sky(c,T);peaks(c,20-30*u);ocean(c,T,771);
  for(let i=0;i<count;i++){
    const j=Math.floor(i/5),x=(i%5)*190+115+(j%2)*37;
    boat(c,x-32+49*u,(arrived?813+j*115:858+j*176)+10*wave(T+i),.147+j*.019,T+i*.67)
  }
}
shot('fleet',(c,u,T)=>{
  const p=easeOut(seg(u,.01,.63));const n=Math.round(1+24*p);
  fleet(c,T,u,n);label(c,'İZLANDA • 985');big(c,n+' GEMİ',519,160)
});
shot('storm',(c,u,T)=>{
  c.save();cam(c,1.1,8*Math.sin(T*9),12*wave(T),.056*wave(T));
  coast(c,T,u,true);boat(c,452+189*u,1348,1.01,T,true);
  for(let j=0;j<180;j++){
    let y=(hsh(j+42)*2080+T*1250)%2080-80,x=(hsh(j*7)*1320+1500-y*.42)%1320-112;
    art(c,'M'+x+' '+y+' l-19 46','#e4f1e494',3)
  }
  c.restore()
});
shot('final',(c,u,T)=>{
  fleet(c,T,u,14,true);
  label(c,'GRÖNLAND');
  big(c,'14 GEMİ',489,182,amber,.77+.23*pop(u,0,.1));
  if(u>.23)place(c,540,650,pop(u,.23,.09),0,()=>pillT(c,0,0,'KIYIYA ULAŞTI',deep,58,'#fff'));
  art(c,'M0 1293 Q203 1260 404 1483 L685 1523 Q818 1483 1080 1588 V1920 H0Z','#667c44');
  grass(c,T,1570);turf(c,138,1476,.61,T);sheep(c,882,1559,1.15,T,2);
  local(c,417,1196,.76,2,T,'smile','point',.6);local(c,676,1180,.77,1,T,'grin','up',-.4)
},1740);
})();
