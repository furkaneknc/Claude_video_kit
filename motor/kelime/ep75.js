// B75 · Yürüyen paket · Idaho 1914 · tren istasyonu, posta gişesi, vagon, büyükanne evi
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

const brass='#e6b459', fir='#255448', mahogany='#67372a', wool='#c6382b';
const P={
  post:{shirt:'#304661',shirtS:'#1d3249',hair:'#54362c',style:'slick',must:1,tie:brass,pants:'#2d353e',hat:['officer','#2a455c']},
  mom:{shirt:'#376153',shirtS:'#22483f',hair:'#78412b',style:'bun',pants:'#41332b'},
  dad:{shirt:'#7c5039',shirtS:'#5b3927',hair:'#513326',style:'slick',must:1,pants:'#383129',hat:['flatcap','#4f3f35']},
  gran:{shirt:'#84463f',shirtS:'#652e2a',style:'bun',hair:'#b8b2a3',glasses:1,pants:'#43332f'},
  girl:{hair:'#633725',style:'curly'}
};
function adult(c,x,y,k,p,T,expr='smile',arms='down',look=0){
  dot(c,x,y+495*k,103*k,21*k,'#24170944');
  man(c,x,y,k,p,{T,expr,arms,look:[look,.2],seed:x*.008});
  place(c,x,y,k,0,()=>{
    if(p===P.post){
      art(c,'M-70 114 L85 315','#a56536',16);
      rect(c,31,279,124,92,'#834722',9);ink(c,5);
      rect(c,29,274,128,39,'#b3713a',9);ink(c,4);rect(c,85,300,19,24,brass,4)
    }
    if(p===P.mom||p===P.gran){
      art(c,'M-88 302 H88 L119 424 Q0 449 -119 424Z',p.shirt);
      art(c,'M-89 300 L-119 424 Q0 449 119 424 L88 300',INK,6);
      art(c,'M-93 329 H93',p===P.mom?brass:paper,10)
    }
  })
}
function postage(c,x,y,k){
  place(c,x,y,k,-.055,()=>{
    rect(c,-88,-106,176,212,paper);
    for(let i=-4;i<=4;i++)for(let sign of [-1,1]){
      dot(c,sign*88,i*23,7,7,paper);dot(c,i*20,sign*106,6,6,paper)
    }
    rect(c,-76,-94,152,188,'#a83325',2);
    rect(c,-69,-87,138,174,paper,3);rect(c,-64,-82,128,164,'#a83325',3);
    txt(c,'POSTAGE',0,-63,23,{color:paper});
    dot(c,0,0,51,48,paper);
    art(c,'M-42 27 H42 M-37 17 H37 V-19 H10 V-6 H-28 V-32 H-34Z',red,5);
    dot(c,-21,21,10,10,red);dot(c,24,21,10,10,red);txt(c,'U.S.',0,65,24,{color:paper})
  })
}
// Kırmızı yün palto, örme bere, çift sıra düğme ve adımla birlikte yükselen botlar.
function girl(c,x,y,k,T,walk=0,paid=false,expr='smile',look=0){
  const gait=Math.sin(T*10-1.2),bob=Math.abs(gait)*walk*11+3*Math.sin(T*3);
  place(c,x,y,k,0,()=>{
    dot(c,0,382,127,19,'#2a181748');
    for(let sign of [-1,1]){
      const lift=walk*Math.max(0,gait*sign),xx=sign*(41+walk*11*Math.cos(T*10));
      art(c,'M'+(sign*40)+' 215 L'+xx+' '+(359-39*lift),INK,35);
      art(c,'M'+(sign*40)+' 215 L'+xx+' '+(359-39*lift),'#f2d5a5',24);
      place(c,xx,376-39*lift,1,sign*lift*.13,()=>{
        c.scale(sign,1);
        art(c,'M-21 -62 H18 L21 -31 Q60 -28 54 -1 Q39 8 -20 1Z','#573224');
        art(c,'M-21 -62 H18 L21 -31 Q60 -28 54 -1 Q39 8 -20 1Z',INK,5);
        rect(c,-22,-6,78,10,'#231c1c',4);
        for(let m=0;m<3;m++)dot(c,8,-51+12*m,3,3,brass)
      })
    }
    c.translate(0,-bob);
    for(let sign of [-1,1]){
      const reach=sign*110,yy=212+sign*walk*gait*27;
      const sleeve='M'+sign*58+' 112 Q'+sign*102+' 116 '+reach+' '+yy;
      art(c,sleeve,INK,41);art(c,sleeve,wool,32);
      dot(c,reach,yy,23,23,INK);dot(c,reach,yy,18,18,'#f6d5a5')
    }
    const coat='M-52 78 Q-82 89 -82 137 L-106 257 Q0 287 106 257 L82 137 Q82 89 52 78Z';
    art(c,coat,wool);art(c,coat,INK,6);
    art(c,'M60 112 L96 254 47 263Z','#9e251f');
    for(let i=0;i<3;i++)for(let a of [-1,1]){dot(c,a*17,157+36*i,8,8,mahogany);dot(c,a*17,155+36*i,6,6,brass)}
    rect(c,-72,78,144,47,'#eeb641',19);ink(c,5);
    head(c,0,0,102,P.girl,{T,expr,look:[look,0],blink:blinkAt(T,2)});
    for(let a of [-1,1])dot(c,a*59,41,12,7,'#ecac9f88');
    art(c,'M-106 -60 Q-95 -152 -20 -157 Q87 -161 108 -53Z',wool);
    art(c,'M-106 -60 Q-95 -152 -20 -157 Q87 -161 108 -53',INK,6);
    dot(c,-24,-157,27,27,paper);ink(c,5);
    rect(c,-113,-83,226,41,'#b22920',18);ink(c,5);
    for(let a=-90;a<97;a+=16)rect(c,a,-76,5,26,'#e4674e',3);
    if(paid)postage(c,54,157,.223)
  })
}
function parcel(c,x,y,k,col='#be834a',angle=0){
  place(c,x,y,k,angle,()=>{
    rect(c,-148,-107,296,214,col,6);ink(c,6);
    rect(c,-144,74,288,29,'#64342044');
    art(c,'M-146 -41 H146 M-48 -104 V104','#613927',10);
    art(c,'M-146 -44 H146 M-51 -104 V104','#f3d8a6',6);
    art(c,'M-50 -45 C-146 -123 -120 -7 -50 -45 C44 -125 8 -8 -50 -45 L-78 4','#633a23',6);
    rect(c,-8,-14,122,76,paper,4);
    for(let j=0;j<3;j++)rect(c,6,1+j*16,87-j*10,6,'#996e49',2)
  })
}
function floor(c,top){
  rect(c,0,top,W,H-top,'#643824');
  for(let j=0;j<14;j++){
    const y=top+65*j;
    rect(c,0,y,W,61,j%2?'#b58052':'#c48b59');
    for(let i=0;i<8;i++)rect(c,hsh(i+j*9)*W,y+5+hsh(i*3+j)*46,20+hsh(i+3)*149,3,'#8b553b87',2);
    for(let x of [136,857])dot(c,x+28*(j%3),y+30,4,4,'#6a4836')
  }
}
function land(c,T,dx=0){
  rect(c,0,0,W,H,'#a4c5bf');
  dot(c,791,409,154,154,'#fff0bd');
  for(let i=0;i<10;i++)place(c,(hsh(i*6)*1800+T*18)%1800-361,170+hsh(i+23)*418,.61+.62*hsh(i*7),0,()=>{
    art(c,'M-181 0 Q-149 -20 -77 -23 Q-41 -78 29 -58 Q60 -49 89 -26 Q172 -28 208 0Z','#f2efd8');
    rect(c,-66,10,185,6,'#f4f2dd',3)
  });
  place(c,dx,0,1,0,()=>{
    art(c,'M-130 719 L12 548 102 603 244 386 299 483 363 510 549 722 680 566 777 659 932 470 1080 655 1240 524 V1420 H-130Z','#67857f');
    art(c,'M102 603 L244 386 299 483 363 510 423 581 308 542 288 563 231 477 188 545 192 506Z M777 659 L932 470 1042 608 961 561 954 598 924 537 841 629Z','#f4f1dc');
    art(c,'M-150 530 L212 812 338 722 554 879 815 714 941 794 1250 532 V1350 H-150Z','#425f58')
  });
  for(let i=0;i<32;i++)pine(c,i*47-132+dx*2,1005+77*hsh(i+3),.68+1.54*hsh(i+30),i%2?'#244b43':'#30594a');
  art(c,'M0 994 Q316 1041 553 1004 T1080 950 V1920 H0Z','#eae8d4');
  birds(c,T,5,341)
}
function wheel(c,x,y,r,T){
  place(c,x,y,r/80,-T,()=>{
    dot(c,0,0,80,80,INK);dot(c,0,0,69,69,'#8f3026');dot(c,0,0,58,58,'#342e26');
    for(let j=0;j<6;j++)place(c,0,0,1,j*Math.PI/6,()=>rect(c,-61,-5,122,10,'#aa5840'));
    dot(c,0,0,19,19,brass)
  })
}
function train(c,x,y,k,T,move=1){
  place(c,x,y,k,0,()=>{
    for(let i=0;i<11;i++){
      let p=(i/11+T*.56)%1;
      dot(c,-334+658*p,-418-p*274+Math.sin(i*7)*22,39+p*117,38+p*58,'rgba(255,249,222,'+(.92-p*.89)+')')
    }
    for(let j=0;j<3;j++){
      const o=190+657*j;
      rect(c,o,-334,650,278,j===0?fir:'#913d2c',7);ink(c,7);
      rect(c,o-10,-367,672,49,coal,17);
      rect(c,o,-156,650,8,brass);
      for(let l=0;l<5;l++){rect(c,o+23+l*125,-292,100,113,'#452e29',6);rect(c,o+31+l*125,-283,84,95,'#eed999',4)}
      if(j===0)txt(c,'U.S. MAIL',o+324,-106,54,{font:'Georgia, serif',color:paper});
      for(let n of [78,187,472,574])wheel(c,o+n,-54,54,T*move*5)
    }
    rect(c,-51,-393,226,306,red,10);ink(c,7);rect(c,-48,-365,185,132,'#fdde98',9);ink(c,8);
    rect(c,-77,-425,280,46,coal,15);rect(c,-369,-294,391,181,'#283c38',38);ink(c,7);
    rect(c,-365,-267,372,21,'#465850');
    for(let m=0;m<4;m++)rect(c,-319+m*101,-291,13,172,brass);
    rect(c,-354,-391,57,103,INK);rect(c,-375,-419,100,43,coal,5);rect(c,-370,-406,91,10,brass);
    rect(c,-443,-143,625,53,'#3b322a',8);
    rect(c,-405,-288,42,156,coal,13);
    dot(c,-411,-245,35,35,brass);dot(c,-411,-245,26,26,'#fff5c3');
    for(let xx of [-290,-116,60])wheel(c,xx,-84,84,T*move*4);
    const a=T*4*move;
    rect(c,-306+Math.cos(a)*38,-93-Math.sin(a)*38,387,18,'#ddd6b3',7);ink(c,3)
  })
}
function platform(c,u,T){
  land(c,T,-28*u);train(c,547-100*u,1150,1.09,T,0);floor(c,1161);
  for(let x of [24,1026]){
    rect(c,x-38,0,76,1282,'#583323');rect(c,x-30,0,21,1271,'#926243');
    art(c,'M'+x+' 544 l'+(x<100?316:-316)+' -350','#70402d',43);
    rect(c,x-50,1194,100,110,'#382f2b',5)
  }
  rect(c,0,0,W,130,'#45362c');rect(c,0,117,W,61,'#72412d');
  for(let i=0;i<10;i++)rect(c,i*117,56,71,158,'#462a20',5)
}
function room(c,T,u){
  c.drawImage(cached('pul75room',W,H,g=>{
    rect(g,0,0,W,H,'#838d6a');
    for(let i=0;i<28;i++)rect(g,40*i,0,4,1140,'#56694c');
    for(let i=0;i<4;i++)rect(g,0,986+i*62,W,59,'#653626');
    rect(g,0,45,W,54,mahogany);rect(g,0,951,W,42,'#b68453');
    rect(g,59,273,961,633,'#643824',10);ink(g,8);
    for(let j=0;j<5;j++)for(let i=0;i<7;i++){
      let x=80+132*i,y=299+j*117;
      rect(g,x,y,117,99,'#35291e');
      for(let l=0;l<hsh(i*11+j)*7;l++)rect(g,x+9+hsh(i*l)*9,y+85-l*12,89,10,l%2?'#efe4ba':'#c5a675',2);
      rect(g,x+36,y+97,48,12,'#d59945',3)
    }
    floor(g,1215);rect(g,0,951,W,71,'#9b6944');rect(g,0,1022,W,201,'#4f3023');
    for(let x of [88,403,723]){rect(g,x,1046,279,151,'#825233',4);rect(g,x+16,1062,247,119,'#6d432c')}
    parcel(g,110,870,.76);parcel(g,955,880,.65,'#967446');
  }),0,0);
  motes(c,T,23,'246,223,155',.37)
}

function stamp(c,x,y,k,message,angle=-.09){
  if(k<=.01)return;
  place(c,x,y,k,angle,()=>{
    rect(c,-342,-78,684,156,'#fff0cf',9);ink(c,6);
    rr(c,-329,-65,658,130,7);c.strokeStyle=red;c.lineWidth=8;c.stroke();
    txt(c,message,0,3,69,{color:red,scale:Math.min(1,14/message.length)})
  })
}
function inScene(c,z,x,y,fn){c.save();cam(c,z,x,y);fn();c.restore()}
function packageRow(c,p){
  for(let sign of [-1,1])place(c,540+sign*(231+198*p),1349,1,sign*.04,()=>{
    parcel(c,0,-366,1.24,'#bb823e',sign*.04);
    parcel(c,0,-64,1.59,sign>0?'#c79555':'#c48747')
  })
}
// İlk iki saniye · taban hizası, iki adım, yukarı açılan kadraj ve posta damgası.
shot('hook',(c,u,T,t)=>{
  const p=ease(seg(t,.55,1.47));
  inScene(c,lerp(1.87,1.03,p),0,lerp(234,0,p),()=>{
    platform(c,0,T);
    girl(c,540,838,1.72,T,1-p*.88,false,'smile');
    packageRow(c,1);
    // May kolilerin arkasından çıkar. Gönderi etiketi ilk karede okunur.
    const f=ease(seg(t,.57,1.28));
    place(c,540-1060*f,1125+4*wave(T*3),1,-.09*f,()=>{
      parcel(c,0,0,2.04,'#c39053');
      rect(c,-10,-23,239,142,paper,5);
      txt(c,'LEWISTON',110,25,38,{color:mahogany,font:MONO});
      txt(c,'IDAHO',110,77,28,{color:mahogany,font:MONO});
      parcel(c,-12,-396,1.67,'#b07842',.02)
    })
  });
  if(t<.85)stamp(c,540,287,(1+.03*Math.sin(t*10))*(1-seg(t,.73,.85)),'YÜRÜYEN PAKET?',-.055);
  else if(t>1.03)stamp(c,540,278,pop(t,1.03,.22),'YÜRÜYEREK GELDİ!',-.055);
},1704);
shot('may',(c,u,T)=>{
  inScene(c,1.03+.15*easeOut(u),0,0,()=>{
    platform(c,0,T);girl(c,540,838,1.72,T,0,false,u>.45?'grin':'smile');packageRow(c,1);
  });stamp(c,540,295,1,'POSTAYLA GİTTİ!',-.055);
  if(u>.39)place(c,768,1201,pop(u,.39,.21),-.07,()=>pillT(c,0,0,'MAY',amber,64))
});
shot('year',(c,u,T)=>{
  land(c,T,-52*u);
  rect(c,0,1382,W,538,'#658478');
  for(let i=0;i<9;i++){
    rect(c,161*i-15,1300,42,620,mahogany);
    art(c,'M'+(161*i)+' 1340 l156 333 M'+(161*i)+' 1673 l156 -333','#866046',21)
  }
  rect(c,0,1288,W,75,coal);
  train(c,1122-1192*u,1292,1.03,T);
  big(c,'1914',340,179,amber,.85+.15*pop(u));pillT(c,540,515,'AMERİKA',deep,55,'#fff')
});
function house(c,u,T){
  land(c,T,-32*u);
  rect(c,180,460,866,927,mahogany);
  for(let i=0;i<20;i++)rect(c,189,476+i*45,851,41,i%2?'#ad6144':'#a5573b');
  art(c,'M62 504 L603 213 1178 504Z','#563b2e');
  art(c,'M61 475 L600 186 1178 478','#fbf1d6',48);
  rect(c,497,577,375,761,paper);rect(c,520,602,330,722,'#173b36');rect(c,544,627,282,690,fir);
  rect(c,590,678,193,217,'#f2cb80');art(c,'M686 676 V903 M579 781 H790',mahogany,16);
  dot(c,788,1047,18,18,brass);
  for(let x of [245,895]){rect(c,x,713,143,275,paper);rect(c,x+12,733,119,236,'#d7e5d4');rect(c,x+66,733,11,235,deep)}
  rect(c,375,1311,607,76,'#73472c');rect(c,340,1377,677,71,'#996a42');
  for(let i=0;i<3;i++)pine(c,70+34*i,1390,.9+i*1.16,deep);
  for(let i=0;i<30;i++)dot(c,hsh(i+6)*W,1490+423*hsh(i*13),14+39*hsh(i*4),6,'#b6c9ba')
}
shot('visit',(c,u,T)=>{
  inScene(c,1.01+.063*u,0,0,()=>{
    house(c,u,T);
    adult(c,717,900,.88,P.gran,T,'smile','hold',-.5);
    girl(c,253,1141,.94,T,0,false,'grin',.5)
  });label(c,'BÜYÜKANNESİ')
});
function ticket(c,x,y,k,r){
  place(c,x,y,k,r,()=>{
    rect(c,-260,-136,520,272,'#f3d5a0',13);ink(c,7);
    rr(c,-241,-115,482,230,9);c.strokeStyle=mahogany;c.lineWidth=5;c.stroke();
    txt(c,'TREN BİLETİ',-30,-35,57,{color:mahogany});
    txt(c,'IDAHO   •   1914',-33,48,31,{font:MONO,color:coal});
    for(let j=0;j<10;j++)rect(c,157,-110+j*23,4,13,mahogany);
    for(let i=0;i<5;i++)dot(c,198,-77+i*38,9,9,mahogany)
  })
}
shot('fare',(c,u,T)=>{
  inScene(c,1.06+.06*u,0,0,()=>{
    platform(c,u,T);adult(c,307,999,.95,P.dad,T,'worried','hips',.55);
    adult(c,773,1000,.96,P.mom,T,'sad','cross',-.55);
    ticket(c,540,546,1.13,-.09)
  });stamp(c,591,683,pop(u,.38),'ÇOK PAHALI',.08)
});
shot('idea',(c,u,T)=>{
  room(c,T,u);adult(c,326,999,1.07,P.mom,T,u>.46?'smile':'focus','point',.65);
  parcel(c,767,1079,1.17,'#db9f59',.05);
  bubble(c,438,607,69,'Bir dakika!',pop(u,.12,.24))
});
shot('cheap',(c,u,T,t,s)=>{
  platform(c,u,T);dimOver(c,.43);label(c,'AYNI TREN');
  const p=seg(t,s.bt[1]-.36,s.bt[1]+.24);
  ticket(c,282,763,.83,-.065);parcel(c,798,767,1.06);
  for(let j=0;j<2;j++){
    let x=282+j*516;
    for(let i=0;i<(j?2:6);i++){
      const v=pop(u,.05+.041*i+.1*j,.12);
      if(v>0)place(c,x,1237-i*39-105*(1-clamp(v)),v,0,()=>{
        rect(c,-105,-9,210,37,'#b37025',10);ink(c,6);dot(c,0,-6,105,22,'#ffcf57');ink(c,5)
      })
    }
  }
  if(p>0)big(c,'>',1085,124,amber,p);
  if(p>.5)pillT(c,804,1413,'UCUZ',paper,57)
});
shot('doubt',(c,u,T,t,s)=>{
  inScene(c,1.02+u*.06,0,0,()=>{
    room(c,T,u);adult(c,237,983,.91,P.mom,T,'determined','point',.45);
    girl(c,528,1163,.87,T,0,false,'smile',.53);adult(c,864,954,.98,P.post,T,'shock','hips',-.75)
  });
  bubble(c,391,426,56,'Paket olarak mı?',pop(u,.02,.12));
  if(t>s.bt[1])bubble(c,703,666,64,'Bir çocuk mu?',easeOutBack(seg(t,s.bt[1],s.bt[1]+.25)),{tail:.24,bg:paper})
});
function dial(c,x,y,k,u){
  place(c,x,y,k,0,()=>{
    dot(c,0,0,277,277,INK);dot(c,0,0,269,269,'#385850');dot(c,0,0,241,241,brass);dot(c,0,0,224,224,paper);
    for(let j=0;j<=50;j++){
      place(c,0,0,1,-2.36+j*4.72/50,()=>{
        rect(c,-3,-215,j%5?4:8,j%5?15:32,j>46?red:coal)
      })
    }
    for(let i of [0,10,20,30,40,50]){
      let a=-2.36+i*4.72/50;
      txt(c,''+i,153*Math.sin(a),-153*Math.cos(a),32,{color:i===50?red:coal})
    }
    txt(c,'lb',0,107,36,{color:coal,font:MONO});
    place(c,0,0,1,-2.36+4.72*.97*easeOut(u)+.07*(1-u)*Math.sin(u*26),()=>{
      art(c,'M-13 36 L0 -199 13 36Z',red)
    });
    dot(c,0,0,23,23,coal);dot(c,0,0,14,14,brass)
  })
}
shot('weigh',(c,u,T)=>{
  room(c,T,u);label(c,'POSTA TERAZİSİ');
  const dy=23*easeOut(u);
  rect(c,523,790,34,653,deep);
  dial(c,540,632,.83,u);
  rect(c,298,1483,484,87,deep,15);ink(c,6);
  rect(c,297,1426+dy,486,48,brass,15);ink(c,6);
  girl(c,540,1061+dy,.94,T,0,false,'shock',-.3)
});
shot('limit',(c,u,T,t,s)=>{
  room(c,T,u);dimOver(c,.59);
  label(c,'SINIR  •  50 lb');dial(c,540,770,1.31,1);
  pillT(c,540,1190,'MAY  •  48,5 lb',paper,56);
  if(t>s.bt[1])big(c,'680 GRAM',1430,117,amber,easeOutBack(seg(t,s.bt[1],s.bt[1]+.3)))
});
shot('coat',(c,u,T)=>{
  room(c,T,u);girl(c,540,657,1.88+.22*u,T,0,false,'focus',.4);
  wcard(c,679,983,.43*pop(u,.11,.22),'',{back:true,rot:-.07});label(c,'PALTOSUNA...')
});
shot('letter',(c,u,T,t,s)=>{
  room(c,T,u);dimOver(c,.48);
  const q=seg(t,s.bt[1]-.25,s.bt[1]+.23);
  place(c,540,892,1+.055*u,-.073+.08*u,()=>{
    rect(c,-421,-252,842,504,paper,14);ink(c,8);
    art(c,'M-411 -237 L0 57 411 -237 M-410 239 L-113 -20 M410 239 L113 -20','#b18657',8);
    dot(c,0,58,63,63,'#943321');dot(c,0,58,45,45,'#c14937');
    wcard(c,286,-167-147*(1-easeOut(q)),.66,'',{back:1,rot:.04-.16*q})
  });
  big(c,'İPUCU',310,101);
  if(q>.3)big(c,'ZARFIN KÖŞESİ',1357,78,paper,pop(q,.3,.47))
});

function puzzle(c,u,T,open){
  inScene(c,1.04+.05*u,0,0,()=>room(c,T,u));
  dimOver(c,.64);
  crownCard(c,540,429,.94*(open?1:pop(u,0,.13)),'PALTOSUNDA NE VAR?','3 HARF',{glow:.65+.23*wave(T)});
  for(let j=0;j<3;j++){
    const f=open?seg(u,.04+.18*j,.34+.18*j):0;
    const q=open?1:pop(u,.1+.055*j,.14);
    if(q>0)wcard(c,300+j*240,846-46*Math.sin(f*Math.PI),.79*q,f<.5?'':'PUL'[j],{back:f<.5,hl:f>=.5,flip:Math.max(.035,Math.abs(Math.cos(Math.PI*f)))})
  }
  girl(c,540,1179,.68,T,0,open&&u>.64,open?'grin':'focus')
}
shot('ask',(c,u,T,t,s)=>{
  puzzle(c,u,T,false);
  if(t>s.bt[1])place(c,540,1751,easeOutBack(seg(t,s.bt[1],s.bt[1]+.28)),0,()=>pillT(c,0,0,'YORUMLARA YAZ',KC.coral,62,'#fff'))
},1569);
shot('reveal',(c,u,T)=>puzzle(c,u,T,true),1608);
shot('price',(c,u,T)=>{
  room(c,T,u);dimOver(c,.59);
  girl(c,329,871,1.52,T,0,true,'grin',.7);
  const q=pop(u,.02,.44);
  if(q>0){
    art(c,'M444 1103 Q622 1085 713 903',paper,7);
    postage(c,732,718,q*2.21)
  }
  big(c,'53 SENT',320,142)
});
function wagon(c,u,T){
  land(c,T,-64*u);
  train(c,44-349*u,1447,1.84,T,.2);
  floor(c,1484);
  place(c,44-349*u,1447,1.84,0,()=>{
    rect(c,190,-155,649,79,fir);
    rect(c,320,-324,208,288,'#553d2e');ink(c,5);
    for(let j=0;j<9;j++)rect(c,332,-313+j*32,179,27,'#795138');
    parcel(c,385,-83,.38);parcel(c,472,-68,.28);
    rect(c,312,-51,227,18,deep);
    rect(c,256,-29,345,17,'#453325');
    rect(c,234,-5,386,17,'#554431')
  })
}
shot('rail',(c,u,T)=>{
  const q=ease(seg(u,.03,.81));
  wagon(c,q,T);label(c,'POSTA VAGONU');
  adult(c,200,982,.93,P.post,T,'smile','down',.72);
  girl(c,455+q*67,1136-q*117,.94-.12*q,T,1-q,true,'smile',.5);
  if(u>.8)parcel(c,882,1384,.94*pop(u,.8,.18))
});
shot('door',(c,u,T,t,s)=>{
  inScene(c,1.025+.07*u,0,0,()=>{
    house(c,u,T);
    adult(c,212,992,.95,P.post,T,'smile','down',.65);
    adult(c,760,935,.94,P.gran,T,'grin',t>s.bt[1]?'up':'hold',-.6);
    girl(c,409+158*easeOut(u),1152,.89,T,1-ease(u),true,'grin',.6);
  });
  if(t>s.bt[1])stamp(c,540,412,easeOutBack(seg(t,s.bt[1],s.bt[1]+.24)),'TESLİM EDİLDİ')
});
shot('trust',(c,u,T,t,s)=>{
  inScene(c,1+.1*ease(u),0,0,()=>{
    platform(c,u,T);adult(c,231,995,.96,P.mom,T,'smile','hold',.64);
    girl(c,493,1152,.88,T,0,true,'smile',.65);
    adult(c,803,962,.99,P.post,T,'smile','down',-.6)
  });
  if(t>s.bt[1])bubble(c,653,562,75,'Yabancı mı?',easeOutBack(seg(t,s.bt[1],s.bt[1]+.28)),{tail:.23})
});
shot('final',(c,u,T,t,s)=>{
  const q=easeOut(seg(t,s.bt[1]-.23,s.bt[1]+.38));
  house(c,u,T);dimOver(c,.23);
  place(c,540,879,.94+.044*ease(u),-.07+.096*u,()=>{
    rect(c,-440,-545,880,1120,'#523320',12);ink(c,8);
    rect(c,-422,-527,844,1084,'#daa866',6);rect(c,-402,-506,804,1044,'#fff3d6');
    c.save();c.beginPath();c.rect(-369,-470,738,845);c.clip();
    rect(c,-369,-470,738,845,'#b6b598');
    for(let j=0;j<18;j++)rect(c,-369+j*45,-470,7,845,'#a5a688');
    rect(c,-369,186,740,192,'#72503d');
    adult(c,188,-142,1.17,P.post,T,'smile','down',-.4);
    adult(c,-188,-142,1.17,P.mom,T,'smile','down',.4);
    if(q<1)wcard(c,-179,-121,1.34,'',{back:true,flip:Math.max(.03,1-q)});
    girl(c,0,62,1.03,T,0,true,'grin');
    c.restore();
    if(q>.1)txt(c,'ANNESİ  +  KUZENİ',0,460,64,{color:mahogany,alpha:q});
    else txt(c,'POSTACI KİMDİ?',0,460,64,{color:mahogany})
  });
  if(q>.4)place(c,540,274,pop(q,.4,.42),0,()=>pillT(c,0,0,'AİLE ALBÜMÜ',amber,61))
},1674);
})();
