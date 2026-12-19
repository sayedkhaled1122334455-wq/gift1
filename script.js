/* ===== إعدادات ===== */
const CAPTION='';        // الجملة اللي فوق
const LINE1='I love you';           // الجملة المكتوبة بخط اليد
const LINE2='بحبك';                    // سطر صغير تحتها (سيبه فاضي لو مش عايزه)

const $=id=>document.getElementById(id),cam=$('cam'),stage=$('stage'),ec=$('ec'),ex=ec.getContext('2d',{willReadFrequently:true}),lighter=$('lighter'),nz=$('nz');
const cv=$('fx'),ctx=cv.getContext('2d'),S=Math.min(devicePixelRatio||1,1.5),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),R=Math.random;
$('cap').textContent=CAPTION;
function fit(){cv.width=innerWidth;cv.height=innerHeight}fit();addEventListener('resize',fit);
function hs(x,y){let h=Math.imul(x,374761393)+Math.imul(y,668265263);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967295}
function vn(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);return hs(xi,yi)*(1-u)*(1-v)+hs(xi+1,yi)*u*(1-v)+hs(xi,yi+1)*(1-u)*v+hs(xi+1,yi+1)*u*v}
const fbm=(x,y)=>vn(x/18,y/18)*.5+vn(x/8,y/8)*.3+vn(x/3.5,y/3.5)*.2;

/* ===== الورقة ===== */
const base=document.createElement('canvas'),bx=base.getContext('2d',{willReadFrequently:true});
let W,H,w,h,pristine;
function drawPaper(){
 W=stage.clientWidth;H=stage.clientHeight;w=ec.width=base.width=Math.round(W*S);h=ec.height=base.height=Math.round(H*S);
 let g=bx.createLinearGradient(0,0,w,h);g.addColorStop(0,'#f5ecd8');g.addColorStop(1,'#e2d3b2');bx.fillStyle=g;bx.fillRect(0,0,w,h);
 bx.strokeStyle='rgba(90,120,170,.16)';bx.lineWidth=S;for(let y=h*.2;y<h;y+=h*.062){bx.beginPath();bx.moveTo(0,y);bx.lineTo(w,y);bx.stroke()}
 bx.strokeStyle='rgba(200,70,70,.22)';bx.beginPath();bx.moveTo(w*.13,0);bx.lineTo(w*.13,h);bx.stroke();
 for(const f of[1/3,2/3]){g=bx.createLinearGradient(0,h*f-4*S,0,h*f+4*S);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(90,60,30,.16)');g.addColorStop(.52,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(0,0,0,0)');bx.fillStyle=g;bx.fillRect(0,h*f-4*S,w,8*S)}
 g=bx.createRadialGradient(w*.74,h*.82,w*.08,w*.74,h*.82,w*.15);g.addColorStop(0,'rgba(120,80,40,0)');g.addColorStop(.8,'rgba(120,80,40,.16)');g.addColorStop(1,'rgba(120,80,40,0)');bx.fillStyle=g;bx.fillRect(0,0,w,h);
 bx.save();bx.translate(w/2,h*.4);bx.rotate(-.05);bx.textAlign='center';bx.textBaseline='middle';
 bx.font=Math.round(w*.15)+"px 'Homemade Apple','Segoe Script',cursive";
 bx.fillStyle='rgba(31,47,92,.9)';bx.fillText(LINE1,0,0);bx.fillStyle='rgba(31,47,92,.55)';bx.fillText(LINE1,.5*S,.4*S);
 if(LINE2){bx.font=Math.round(w*.1)+"px 'Aref Ruqaa','Cairo',serif";bx.fillStyle='rgba(45,61,106,.85)';bx.fillText(LINE2,0,w*.2)}
 bx.restore();
 const id=bx.getImageData(0,0,w,h),d=id.data;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,n=(R()-.5)*10+(fbm(x/S,y/S)-.5)*18;d[i]+=n;d[i+1]+=n;d[i+2]+=n*.85}
 bx.putImageData(id,0,0);pristine=bx.getImageData(0,0,w,h);ex.clearRect(0,0,w,h);ex.drawImage(base,0,0);
}
function restore(){bx.putImageData(pristine,0,0);ex.putImageData(pristine,0,0)}

/* ===== جزيئات ===== */
function sprite(st){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);st.forEach(s=>r.addColorStop(s[0],s[1]));g.fillStyle=r;g.fillRect(0,0,64,64);return c}
const spHot=sprite([[0,'rgba(255,250,210,1)'],[.3,'rgba(255,205,80,.8)'],[1,'rgba(255,140,30,0)']]),spMid=sprite([[0,'rgba(255,170,50,.9)'],[.4,'rgba(230,80,20,.5)'],[1,'rgba(160,30,10,0)']]),spSmoke=sprite([[0,'rgba(70,64,60,.4)'],[1,'rgba(70,64,60,0)']]);
let parts=[];
function add(type,x,y,rev){
 const p={type,x,y,t:0,sd:R()*9,rev};
 if(type==='f'){p.vx=(R()-.5)*30;p.vy=-(60+R()*100);p.m=.4+R()*.5;p.s=16+R()*26}
 else if(type==='e'){p.vx=(R()-.5)*50;p.vy=-(40+R()*120);p.m=1+R()*1.4;p.s=3+R()*3}
 else if(type==='s'){p.vx=(R()-.5)*18;p.vy=-(20+R()*30);p.m=2.4+R()*1.6;p.s=40+R()*40}
 else{p.vx=(R()-.5)*20;p.vy=-(10+R()*40);p.m=3+R()*2;p.s=3+R()*4;p.r=R()*6}
 if(rev){p.vx=-p.vx;p.vy=-p.vy;p.x-=p.vx*p.m;p.y-=p.vy*p.m}
 parts.push(p);
}
function drawParts(dt){
 parts=parts.filter(p=>(p.t+=dt)<p.m);
 for(const p of parts){
  const k=p.t/p.m,a=p.rev?k:1-k;
  p.x+=(p.vx+Math.sin(p.t*10+p.sd)*14)*dt;p.y+=p.vy*dt;
  if(p.type==='f'){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*.85;const s=p.s*(.5+a*.5);ctx.drawImage(a>.65?spHot:spMid,p.x-s/2,p.y-s/2,s,s)}
  else if(p.type==='e'){if(!p.rev)p.vy+=25*dt;ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*(.5+.5*R());ctx.drawImage(spHot,p.x-p.s,p.y-p.s,p.s*2,p.s*2)}
  else if(p.type==='s'){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=Math.sin(k*3.14)*.8;const s=p.s*(1+k*1.6);ctx.drawImage(spSmoke,p.x-s/2,p.y-s/2,s,s)}
  else{if(!p.rev)p.vy=Math.min(p.vy+45*dt,40);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=a*.85;ctx.fillStyle='#1a1512';ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r+p.t*2);ctx.fillRect(-p.s,-p.s*.5,p.s*2,p.s);ctx.restore()}
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}
function lFlame(x,y,ang,a,t){
 if(a<.02)return;
 const hg=(36+Math.sin(t*28)*3+Math.sin(t*13)*2)*a,wd=7*a,sw=Math.sin(t*17)*2.5*a;
 ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.globalCompositeOperation='lighter';
 const g=ctx.createRadialGradient(0,-hg*.4,0,0,-hg*.4,110);g.addColorStop(0,'rgba(255,150,50,'+(.24*a)+')');g.addColorStop(1,'rgba(255,120,30,0)');ctx.fillStyle=g;ctx.fillRect(-110,-hg*.4-110,220,220);
 const L=(sc,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-wd*sc,0);ctx.bezierCurveTo(-wd*1.3*sc,-hg*.35*sc,-wd*.5*sc+sw*.3,-hg*.7*sc,sw*sc,-hg*sc);ctx.bezierCurveTo(wd*.5*sc+sw*.3,-hg*.7*sc,wd*1.3*sc,-hg*.35*sc,wd*sc,0);ctx.quadraticCurveTo(0,wd*.9*sc,-wd*sc,0);ctx.fill()};
 L(1,'rgba(255,140,30,.5)');L(.72,'rgba(255,205,70,.75)');L(.4,'rgba(255,248,215,.95)');
 ctx.fillStyle='rgba(90,140,255,.5)';ctx.beginPath();ctx.ellipse(0,-3*a,wd*.6,5*a,0,0,6.3);ctx.fill();ctx.restore();
}

/* ===== الحرق ===== */
let src,out,T,maxT=1,pEnd=1;
function burnFrame(p){
 const d=out.data,s=src.data;
 for(let i=0,n=T.length;i<n;i++){
  const q=i*4,a=s[q+3];if(!a){d[q+3]=0;continue}
  const dd=p-T[i];
  if(dd<-.07){d[q]=s[q];d[q+1]=s[q+1];d[q+2]=s[q+2];d[q+3]=a}
  else if(dd<0){const k=(dd+.07)/.07,t=k*k*.75;d[q]=s[q]*(1-t)+75*t;d[q+1]=s[q+1]*(1-t)+42*t;d[q+2]=s[q+2]*(1-t)+18*t;d[q+3]=a}
  else if(dd<.016){const k=dd/.016;d[q]=255-k*70;d[q+1]=215-k*175;d[q+2]=90-k*80;d[q+3]=255}
  else if(dd<.055){const al=1-(dd-.016)/.039;d[q]=34;d[q+1]=26;d[q+2]=22;d[q+3]=al*al*255}
  else d[q+3]=0;
 }
 ex.putImageData(out,0,0);
}
function buildBurn(ix,iy){
 src=bx.getImageData(0,0,w,h);out=ex.createImageData(w,h);T=new Float32Array(w*h);maxT=0;const nrm=S*W*.9;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const ddx=x-ix,ddy=y-iy,ay=ddy<0?ddy*.5:ddy*1.3,t=Math.hypot(ddx,ay)/nrm+(fbm(x/S,y/S)-.5)*.16;T[y*w+x]=t;if(t>maxT)maxT=t}
 pEnd=maxT+.12;
}
function emit(p,er,rev){
 const sc=er.width/W;let n=0;
 for(let k=0;k<70;k++){const i=(R()*T.length)|0,dd=p-T[i],x=er.left+(i%w)/S*sc,y=er.top+((i/w)|0)/S*sc;
  if(dd>=0&&dd<.022){add('f',x,y,rev);n++;if(R()<.08)add('e',x,y,rev);if(R()<.1)add('s',x,y-4,rev)}
  else if(dd>.04&&dd<.06&&R()<.04)add('a',x,y,rev)}
 return n;
}

/* ===== المشهد ===== */
const D={intro:1.3,approach:2,heat:1.5,burn:6,ash:1.1,reveal:5.8,rewind:3.6,hold:3.2},ORDER=['intro','approach','heat','burn','ash','reveal','rewind','hold'];
let ph='intro',pt=0,fa=0,glow=0,tt=0,last=performance.now(),off={x:0,y:0},rest={x:0,y:0},contact={x:0,y:0},tipS={x:0,y:0},first=true;
const ease=u=>u*u*(3-2*u);
function tip(){const r=nz.getBoundingClientRect();return{x:r.left,y:r.top}}
function setL(dx,dy,rot){lighter.style.transform='translate('+dx+'px,'+dy+'px) rotate('+rot+'deg)'}
function enter(n){
 ph=n;pt=0;const er=stage.getBoundingClientRect(),sc=er.width/W;
 if(n==='approach'){setL(0,0,-10);rest=tip();const tx=er.left+er.width*.17,ty=er.top+er.height*.9;off={x:(tx-rest.x)/sc,y:(ty-rest.y)/sc};document.documentElement.classList.remove('rw')}
 if(n==='burn'){const t=tip();contact={x:clamp((t.x-er.left)/sc*S,2,w-2),y:clamp((t.y-er.top)/sc*S,2,h-2)};buildBurn(contact.x,contact.y)}
 if(n==='ash'){ex.clearRect(0,0,w,h);$('reveal').classList.remove('show')}
  if(n==='reveal'){$('reveal').classList.add('show');lighter.style.opacity='0';$('signature').classList.remove('on');$('hint').classList.remove('on');$('replay').classList.remove('show')}
 if(n==='rewind'){document.documentElement.classList.add('rw');$('cap').classList.remove('on');$('replay').classList.remove('show');$('reveal').classList.remove('show');lighter.style.opacity='1'}
 if(n==='hold'){document.documentElement.classList.remove('rw');restore();$('cap').classList.add('on');$('signature').classList.add('on');$('hint').classList.add('on');$('replay').classList.add('show')}
}
function frame(now){
 const dt=Math.min((now-last)/1000,.05);last=now;tt+=dt;pt+=dt;
 if(pt>=D[ph]){enter(ORDER[(ORDER.indexOf(ph)+1)%ORDER.length]=== 'intro'?'approach':ORDER[(ORDER.indexOf(ph)+1)%ORDER.length])}
 const er=stage.getBoundingClientRect(),sc=er.width/W,u=pt/D[ph];
 ctx.clearRect(0,0,cv.width,cv.height);
 let faT=0,n=0;
 if(ph==='approach'){const e=ease(clamp(pt/1.7,0,1));setL(off.x*e+Math.sin(tt*9)*.6,off.y*e+Math.cos(tt*7)*.6,-10+24*e);faT=pt>.4?1:0;if(pt<.45&&pt>.4){const t=tip();for(let i=0;i<10;i++)add('e',t.x,t.y+10)}}
 else if(ph==='heat'){setL(off.x+Math.sin(tt*9)*.6,off.y+Math.cos(tt*7)*.6,14);faT=1;const t=tip();
  const cx=clamp((t.x-er.left)/sc*S,2,w-2),cy=clamp((t.y-er.top)/sc*S,2,h-2),g=bx.createRadialGradient(cx,cy,0,cx,cy,(9+u*16)*S);
  g.addColorStop(0,'rgba(55,28,8,'+(dt*.9)+')');g.addColorStop(1,'rgba(55,28,8,0)');bx.save();bx.globalCompositeOperation='source-atop';bx.fillStyle=g;bx.fillRect(0,0,w,h);bx.restore();ex.clearRect(0,0,w,h);ex.drawImage(base,0,0);
  if(R()<.3)add('s',t.x,t.y-6);if(R()<.2)add('e',t.x,t.y)}
 else if(ph==='burn'){const e=1-ease(clamp(pt/1.2,0,1));setL(off.x*e+Math.sin(tt*9)*.6*e,off.y*e,14-24*(1-e));faT=pt<.5?1:0;
  const p=-.04+pEnd*(u*u*(3-2*u)*.35+u*.65);burnFrame(p);n=emit(p,er,false)}
 else if(ph==='rewind'){const p=pEnd+(-.04-pEnd)*(ease(u)*.4+u*.6);burnFrame(p);n=emit(p,er,true);$('rwl').textContent='REWIND ◀️◀️ 00:'+String(Math.max(0,Math.ceil(D.rewind*(1-u)*3))).padStart(2,'0')}
 else if(ph==='reveal'){setL(0,0,-10);faT=0;glow+=(0-glow)*Math.min(1,dt*2)}
  else setL(0,0,-10);
 fa+=(faT-fa)*Math.min(1,dt*10);
 glow+=(Math.min(1,n/10)-glow)*Math.min(1,dt*4);
 /* firelight */
 const li=glow*(.8+.2*R())*.22+fa*.05;
 if(li>.005){const cx=er.left+er.width/2,cy=er.top+er.height/2,g=ctx.createRadialGradient(cx,cy,10,cx,cy,Math.max(innerWidth,innerHeight)*.55);g.addColorStop(0,'rgba(255,120,35,'+li+')');g.addColorStop(1,'rgba(255,90,20,0)');ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(0,0,cv.width,cv.height);ctx.globalCompositeOperation='source-over'}
 drawParts(dt);
 const t=tip();lFlame(t.x,t.y,(parseFloat(lighter.style.transform.split('rotate(')[1])||-10)*Math.PI/180+Math.sin(tt*6)*.04,fa,tt);
 /* camera */
 const z=1.06+.05*Math.sin(tt*.35)+glow*.02,sh=glow*3;
 cam.style.transform='scale('+z+') translate('+((R()-.5)*sh)+'px,'+((R()-.5)*sh)+'px) rotate('+Math.sin(tt*.27)*.6+'deg)';
 requestAnimationFrame(frame);
}
$('replay').addEventListener('click',()=>{
  $('replay').classList.remove('show');$('signature').classList.remove('on');$('hint').classList.remove('on');
  $('cap').classList.remove('on');$('reveal').classList.remove('show');lighter.style.opacity='1';document.documentElement.classList.remove('rw');
  parts=[];fa=0;glow=0;restore();enter('intro');
});
(document.fonts?Promise.all([document.fonts.load("40px 'Homemade Apple'"),document.fonts.load("40px 'Aref Ruqaa'"),document.fonts.ready]):Promise.resolve()).catch(()=>{}).then(()=>{
 drawPaper();cam.classList.add('on');setTimeout(()=>$('cap').classList.add('on'),650);last=performance.now();requestAnimationFrame(frame);
});
