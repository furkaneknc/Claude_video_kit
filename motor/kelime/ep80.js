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
