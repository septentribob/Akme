const D={};

const $=q=>document.querySelector(q),R=s=>()=>(s=s*16807%2147483647)/2147483647;
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,G=(p,f,x='')=>`<polygon points="${p}" fill="${f}" ${x}/>`,B=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const grad=(id,...c)=>`<linearGradient id="${id}" x2="0" y2="1">${c.map((k,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
// ligne de crête brisée
const crete=(pts,s,rug,n=5)=>{const r=R(s);let p=pts;for(let k=0;k<n;k++){const q=[];for(let i=0;i<p.length-1;i++){const[a,b]=[p[i],p[i+1]],l=Math.abs(b[0]-a[0]);q.push(a,[(a[0]+b[0])/2+(r()-.5)*l*.25,(a[1]+b[1])/2+(r()-.5)*l*rug])}q.push(p[p.length-1]);p=q}return p};
const sol=p=>'M'+p.map(q=>q.map(v=>v.toFixed(1))).join('L')+'L1600 1000L0 1000Z';
const vague=(f,st=20)=>{let p=[];for(let x=0;x<=1600;x+=st)p.push([x,f(x)]);return p};
D.sommet=E=>{const m=crete([[0,800],[210,690],[400,740],[560,560],[660,470],[800,205],[905,400],[1010,520],[1170,650],[1330,600],[1600,760]],7,.34),r=R(4);
const om=crete([[800,205],[775,330],[840,450],[790,600],[870,760],[820,1000]],9,.6,4);const droite=m.filter(q=>q[0]>=800);
let neige='';const top=m.filter(q=>q[0]>640&&q[0]<935);const bas=[];for(let x=935;x>=640;x-=18)bas.push([x,430+Math.abs(x-800)*.28+(r()*110-40)]);
E.innerHTML=`<defs>${grad('c1','#2b1a5c','#8a2f7d','#f2647a','#ffc27a')}${grad('m1','#5b3f8f','#2a1c57')}<clipPath id="cm"><path d="${sol(m)}"/></clipPath></defs>`+B(0,0,1600,1000,'url(#c1)')+
Array.from({length:70},()=>`<circle cx="${r()*1600}" cy="${r()*330}" r="${.8+r()*1.8}" fill="#fff" opacity="${.3+r()*.6}"/>`).join('')+
`<circle cx="800" cy="520" r="260" fill="#ffe3a0"/><circle cx="800" cy="520" r="330" fill="#ffe3a0" opacity=".22"/>`+
P(sol(crete([[0,640],[260,520],[480,660],[760,600],[1080,640],[1290,480],[1600,620]],3,.3)),'#c65a86')+
`<text x="800" y="400" text-anchor="middle" fill="#fff" class="ak" textLength="0">Akmè</text>`.replace(' textLength="0"','')+
P(sol(m),'url(#m1)')+`<g clip-path="url(#cm)">${P('M'+om.map(q=>q.join()).join('L')+'L1600 1000L1600 0L800 0Z','#1d1244','opacity=".62"')}${G([...top,...bas].map(q=>q.join()).join(' '),'#ffe9e2')}${P('M'+om.map(q=>q.join()).join('L')+'L1600 1000L1600 100L800 100Z','#6a4a9c','opacity=".5"')}</g>`+
P(sol(crete([[0,860],[300,800],[620,880],[900,820],[1240,890],[1600,810]],12,.25)),'#1f1346')+P(sol(crete([[0,930],[400,900],[800,945],[1200,900],[1600,940]],15,.2)),'#140b30')+
`<text x="800" y="905" text-anchor="middle" fill="#ffd34d" style="font-size:150px;letter-spacing:0">2027</text>`};
D.bosses=c=>{const g=c.getContext('2d'),TAU=Math.PI*2,V=84;let W=0,H=0,s=1,ox=0,oy=0,dpr=1,couches=[];
const trace=(x,d,f)=>{x.fillStyle=f;x.fill(new Path2D(d))};
// collines dont la courbe se raccorde sur elle-même
const L1=1500,L2=1800,L3=2300,L5=2600;
const h1=x=>545+30*Math.sin(TAU*4*x/L1)+26*Math.sin(TAU*x/L1),h2=x=>640+36*Math.sin(TAU*4*x/L2+2)+22*Math.sin(TAU*x/L2),h3=x=>748+30*Math.sin(TAU*4*x/L3+4)+16*Math.sin(TAU*x/L3+1);
const pin=(x,r,px,y,h,f,d)=>{trace(x,`M${px-h*.018} ${y}H${px+h*.018}L${px+h*.03} ${y-h*.8}H${px+h*.01}Z`,d);x.fillStyle=f;for(let i=0;i<8;i++){const k=.52+i*.062,w=h*(.2-.018*i)*(.8+r()*.5),dx=(r()-.5)*h*.13;x.beginPath();x.ellipse(px+dx+h*.02,y-h*k,w,h*.045,0,0,TAU);x.fill()}};
const bruyere=(x,r,px,y,k)=>{x.strokeStyle=r()<.5?'#b04c8a':'#7f9a3e';x.lineWidth=4*k;x.lineCap='round';x.stroke(new Path2D(`M${px} ${y}q${-7*k} ${-16*k} ${-13*k} ${-20*k}M${px} ${y}q0 ${-18*k} ${k} ${-26*k}M${px} ${y}q${7*k} ${-15*k} ${13*k} ${-18*k}`))};
const colline=(x,h,L,f)=>{let d='M-200 1010';for(let i=-200;i<=L+200;i+=10)d+=`L${i} ${h(i).toFixed(1)}`;trace(x,d+`L${L+200} 1010Z`,f)};
// une couche est dessinée une seule fois, puis glisse
const couche=(L,y0,y1,v,dess)=>{const k=s*dpr,b=document.createElement('canvas');b.width=Math.round(L*k);b.height=Math.ceil((y1-y0)*k);const x=b.getContext('2d');for(const d of[-L,0,L]){x.setTransform(b.width/L,0,0,k,d*b.width/L,-y0*k);dess(x)}return{b,L,y0,h:y1-y0,v}};
const pins=(L,h,pas,al,mi,va,f,d,gr)=>x=>{const r=R(gr);for(let i=0,n=Math.round(L/pas);i<n;i++){const px=(i+.5+(r()-.5)*al)*L/n;pin(x,r,px,h(px)+8,mi+r()*va,f,d)}colline(x,h,L,gr==3?'#7fbb9c':gr==5?'#4a9074':'#d9a55e');if(gr==7)for(let i=0;i<150;i++){const px=r()*L;bruyere(x,r,px,h(px)+18+r()*150,1)}};
// les vingt-cinq bosses
const rr=R(29),BO=[];let LB=0;for(let i=0;i<25;i++){const w=235+rr()*125;BO.push({x:LB,w,h:46+rr()*46,b:0,t:Math.floor(rr()*3),m:rr(),p:i%3==1});LB+=w}BO.forEach(b=>b.b=836+rr()*22);
const mod=(a,b)=>(a%b+b)%b,num=x=>{x=mod(x,LB);let i=24;while(BO[i].x>x)i--;return i};
const T=x=>{const i=num(x),b=BO[i],n=BO[(i+1)%25],u=(mod(x,LB)-b.x)/b.w;return b.b+(n.b-b.b)*u-b.h*Math.pow(Math.sin(Math.PI*u),.85)};
const TE=[['#d6cfc0','#a39d94','#8fae45'],['#cbc4b6','#9a958e','#7f9a3e'],['#b9b3a8','#8d8a86','#86a441']];
BO.forEach((b,i)=>{const[cl,om,mo]=TE[b.t],q=u=>[b.x+b.w*u,T(b.x+Math.min(.9999,Math.max(0,u))*b.w)];let top='';for(let k=0;k<=24;k++){const[a,y]=q(k/24);top+=`${k?'L':'M'}${a.toFixed(1)} ${y.toFixed(1)}`}
const[x0,y0]=q(0),[x1,y1]=q(1),w=b.w,sm=T(b.x+w*.6);
b.d=[[top+`C${x1+26} ${y1+34} ${x1+22} 960 ${x1+4} 1010H${x0-4}C${x0-22} 960 ${x0-26} ${y0+34} ${x0} ${y0}Z`,cl]];
let om1='';for(let k=14;k<=24;k++){const[a,y]=q(k/24);om1+=`${k>14?'L':'M'}${a.toFixed(1)} ${y.toFixed(1)}`}
b.d.push([om1+`C${x1+26} ${y1+34} ${x1+22} 960 ${x1+4} 1010H${x0+w*.5}C${x0+w*.62} 960 ${x0+w*.44} ${sm+70} ${x0+w*.585} ${sm}Z`,om]);
let mm='';const a0=2+Math.floor(b.m*4),a1=17+Math.floor(b.m*5);for(let k=a0;k<=a1;k++){const[a,y]=q(k/24);mm+=`${k>a0?'L':'M'}${a.toFixed(1)} ${(y-1.5).toFixed(1)}`}for(let k=a1;k>=a0;k--){const[a,y]=q(k/24),e=Math.sin((k-a0)/(a1-a0)*Math.PI);mm+=`L${a.toFixed(1)} ${(y+e*(15+9*Math.sin(k*1.9+i))).toFixed(1)}`}
b.d.push([mm+'Z',mo]);b.f=`M${x0+w*.2} ${T(b.x+w*.2)+44}q${w*.1} 22 ${w*.06} 58M${x0+w*.34} ${sm+92}q${w*.05} 16 ${w*.12} 14`;b.r=[x0+w*.27,T(b.x+w*.3)+44];b.P=b.d.map(([d,f])=>[new Path2D(d),f]);b.F=new Path2D(b.f)});
// randonneurs : chaque pied se pose sur la pierre et y reste jusqu'au pas suivant
const GENS=[[655,'#d8452e','#2f5f8f',1.34,0],[750,'#2f6f8f','#e8a53a',1.28,.37],[858,'#e8b23a','#7a2f5a',1.3,.71],[958,'#7a2f5a','#d8452e',1.22,.18]];
const genou=(ax,ay,bx,by,l)=>{const dx=bx-ax,dy=by-ay,d=Math.min(l*2-.1,Math.hypot(dx,dy)||1),h=Math.sqrt(l*l-d*d/4),n=Math.hypot(dx,dy)||1;return[ax+dx/2+dy/n*h,ay+dy/2-dx/n*h]};
const marche=(X,c1,c2,k,ph,t)=>{const m=t*V+X,PAS=33*k,CY=2*PAS,yb=(T(m-14)+T(m)+T(m+14))/3,pe=Math.max(-.5,Math.min(.5,(T(m+18)-T(m-18))/36));
const p=mod(t*V/CY+ph,1),ba=1.8*k*Math.cos(p*TAU*2),hx=X-pe*2,hy=yb-37*k+ba,l=20*k;
const pied=q=>{q=mod(q,1);if(q<.5){const x=PAS*(.5-q*2);return[X+x,T(m+x)]}const u=(q-.5)*2,x=PAS*(-.5+u*u*(3-2*u));return[X+x,T(m+x)-Math.sin(Math.PI*u)*10*k]};
const jam=(q,co)=>{const[a,b]=pied(q),[kx,ky]=genou(hx,hy,a-1*k,b-4*k,l);g.strokeStyle=co;g.lineWidth=7.6*k;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(hx,hy);g.lineTo(kx,ky);g.lineTo(a-1*k,b-5*k);g.stroke();g.strokeStyle='#5a3421';g.lineWidth=5.6*k;g.beginPath();g.moveTo(a-3*k,b-2.4*k);g.lineTo(a+5*k,b-2.4*k);g.stroke()};
const li=(x1,y1,x2,y2,co,w)=>{g.strokeStyle=co;g.lineWidth=w*k;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
const le=.09+pe*-.22,co=Math.cos(le),si=Math.sin(le),pt=(x,y)=>[hx+(x*co-y*si)*k,hy+(x*si+y*co)*k];
// bras et bâton du fond, puis jambes, sac, buste, tête, bras et bâton de devant
const bras=(q,f)=>{const[ax,ay]=pt(2,-21),sw=Math.sin(q*TAU),[mx,my]=pt(15+7*sw,-9-2*Math.max(0,sw)),qq=mod(q+.25,1);let tx,ty;if(qq<.5){const x=PAS*(.62-qq*2)+7*k;tx=X+x;ty=T(m+x)}else{const u=(qq-.5)*2,x=PAS*(-.38+u)+7*k;tx=X+x;ty=T(m+x)-Math.sin(Math.PI*u)*8*k}const n=Math.hypot(mx-tx,my-ty);li(tx,ty,mx+(mx-tx)/n*6*k,my+(my-ty)/n*6*k,'#4a2f20',2.4);li(ax,ay,mx,my,f,6);g.fillStyle='#e9b48c';g.beginPath();g.arc(mx,my,3.4*k,0,TAU);g.fill()};
g.globalAlpha=1;bras(p+.5,c1);g.fillStyle='rgba(20,30,30,.28)';li(...pt(2,-21),...pt(9,-13),'rgba(20,30,30,.28)',6);jam(p+.5,'#161f27');jam(p,'#22303a');
g.save();g.translate(hx,hy);g.rotate(le);g.scale(k,k);g.fillStyle=c2;g.beginPath();g.roundRect(-21,-27,16,28,6);g.fill();g.fillStyle='#17352b';g.beginPath();g.roundRect(-20,-32,14,6,3);g.fill();g.fillStyle=c1;g.beginPath();g.roundRect(-8,-28,17,33,7);g.fill();g.fillStyle='rgba(20,30,30,.25)';g.fillRect(-7,-24,3.5,22);g.rotate(-le*.6);g.fillStyle='#e9b48c';g.beginPath();g.arc(3,-36,8,0,TAU);g.fill();g.fillStyle=c2;g.fill(new Path2D('M-6 -37a9 9 0 0 1 18 0h6v2.4h-24z'));g.fillStyle='#22303a';g.fillRect(7,-34,1.8,2.6);g.restore();bras(p,c1)};
const prep=()=>{const w=c.clientWidth,h=c.clientHeight;dpr=Math.min(2,devicePixelRatio||1);if(w==W&&h==H)return;W=w;H=h;c.width=w*dpr;c.height=h*dpr;s=Math.max(w/1600,h/1000);ox=(w-1600*s)/2;oy=h-1000*s;
couches=[couche(L1,350,1000,11,pins(L1,h1,40,.8,110,62,'#6fae93','#5a8d7b',3)),couche(L2,330,1000,24,pins(L2,h2,92,.9,185,95,'#3b7f66','#7a4f3a',5)),couche(L3,310,1000,46,pins(L3,h3,190,.7,330,85,'#1f5a47','#b5623a',7)),
couche(L5,880,1000,150,x=>{const r=R(11);for(let i=0;i<9;i++){const px=(i+.5+(r()-.5)*.5)*L5/9,w=70+r()*70,h=45+r()*45;trace(x,`M${px-w} 1010C${px-w} ${1000-h*.8} ${px-w*.5} ${1000-h} ${px} ${1000-h}C${px+w*.6} ${1000-h} ${px+w} ${1000-h*.6} ${px+w} 1010Z`,'#3b4a40');trace(x,`M${px-w*.8} ${1000-h*.62}C${px-w*.5} ${1000-h*1.04} ${px+w*.3} ${1000-h*1.06} ${px+w*.6} ${1000-h*.72}C${px+w*.2} ${1000-h*.62} ${px-w*.3} ${1000-h*.86} ${px-w*.8} ${1000-h*.62}Z`,'#5d7a35')}for(let i=0;i<60;i++)bruyere(x,r,r()*L5,1000+r()*10,1.7)})]};
const pose=t=>{prep();const k=s*dpr;g.setTransform(1,0,0,1,0,0);const ci=g.createLinearGradient(0,oy*dpr,0,(oy+1000*s)*dpr);ci.addColorStop(0,'#ffd98a');ci.addColorStop(.5,'#ffeec2');ci.addColorStop(1,'#cfe8d6');g.fillStyle=ci;g.fillRect(0,0,c.width,c.height);g.setTransform(k,0,0,k,ox*dpr,oy*dpr);
g.fillStyle='#fff7dc';g.beginPath();g.arc(800,440,118,0,TAU);g.fill();g.globalAlpha=.35;g.beginPath();g.arc(800,440,160,0,TAU);g.fill();g.globalAlpha=1;
g.strokeStyle='#17352b';g.lineWidth=4;g.lineCap='round';for(const[a,b,e]of[[0,0,1],[62,-22,.8],[-52,26,.8]]){const x=mod(t*30+a+500,2000)-200,f=9+6*Math.sin(t*7+a);g.stroke(new Path2D(`M${x-22*e} ${400+b}q${11*e} ${-f*e} ${22*e} 0q${11*e} ${-f*e} ${22*e} 0`))}
const glisse=o=>{const d=mod(t*o.v,o.L),x0=-ox/s,x1=x0+W/s;for(let x=-d-o.L;x<x1;x+=o.L)if(x+o.L>x0)g.drawImage(o.b,x,o.y0,o.L+.6,o.h)};
glisse(couches[0]);glisse(couches[1]);glisse(couches[2]);
const deb=mod(t*V,LB),vu=[];const x0=-ox/s-60,x1=x0+W/s+120;for(const e of[-LB,0,LB])BO.forEach((b,i)=>{const x=b.x-deb+e;if(x+b.w>x0&&x<x1)vu.push([b,i,e])});vu.sort((a,b)=>a[1]%2-b[1]%2);
for(const[b,i,e]of vu){g.save();g.translate(e-deb,0);for(const[p,f]of b.P){g.fillStyle=f;g.fill(p)}g.strokeStyle=TE[b.t][1];g.lineWidth=4;g.stroke(b.F);g.restore()}
for(const q of GENS)marche(...q,t);glisse(couches[3])};
c.pose=pose;let on=0,t0=0,dep=2;addEventListener('resize',()=>pose(dep));pose(dep);if(calme)return;
const b=t=>{if(!on)return;requestAnimationFrame(b);const e=t-t0;if(e<15)return;t0=t;if(e<400)dep+=e/1000;pose(dep)};new IntersectionObserver(([x])=>{const w=on;on=x.isIntersecting;if(on&&!w)requestAnimationFrame(b)}).observe(c)};
D.profil=E=>{let q=R(8),d='M0 180',x=0;const som=[];for(let i=0;i<25;i++){const h=60+q()*85;d+=`C${x+14} 180 ${x+12} ${180-h} ${x+22} ${180-h}S${x+30} 180 ${x+44} 180`;som.push([x+22,180-h]);x+=44}
E.innerHTML=P(d+'L1100 200L0 200Z','#3b7f66')+`<path d="${d}" fill="none" stroke="#f7c873" stroke-width="5" stroke-linejoin="round"/>`+som.map(([a,b],i)=>`<circle cx="${a}" cy="${b}" r="${i==24?11:5.5}" fill="${i==24?'#d8302a':'#fff'}"/>`).join('')+`<circle r="10" fill="#d8302a" stroke="#fff" stroke-width="3"><animateMotion dur="26s" repeatCount="indefinite" path="${d}"/></circle>`};
D.apocalypse=E=>{const r=R(33),N='#1a0508';const ville=(y,h,c,s,l)=>{const r=R(s);let o='',x=-20;while(x<1620){const w=46+r()*70,H=h*(.45+r()*.75),t=y-H;let p=`${x},1000 ${x},${t+r()*40}`;for(let k=1;k<6;k++)p+=` ${x+w*k/6},${t+r()*46}`;p+=` ${x+w},${t+r()*60} ${x+w},1000`;o+=G(p,c);if(r()<.45)o+=G(`${x+w*.3},${t+30} ${x+w*.42},${t-H*.35} ${x+w*.54},${t+30}`,c);for(let a=x+9;a<x+w-14;a+=19)for(let b=t+62;b<y+30;b+=46)if(r()<.72)o+=P(`M${a} ${b+24}V${b+9}Q${a} ${b} ${a+5} ${b-7}Q${a+10} ${b} ${a+10} ${b+9}V${b+24}Z`,r()<.2?'#ffd27a':l);x+=w+r()*26}return o};
const fum=(x,y,w,c,s)=>{const r=R(s);let o='';for(let i=0;i<15;i++)o+=`<circle cx="${x+Math.sin(i*.6)*w*.4+i*w*.13}" cy="${y-i*w*.42}" r="${w*(.3+i*.055)*(.8+r()*.4)}" fill="${c}"/>`;return o};
const T='#2a0a10',T2='#4a1218',O='#d98a2b',L='#7d1d1a';
const jambe=(x,m)=>`<g transform="translate(${x} 0) scale(${m} 1)">`+G('-26,590 30,590 44,700 28,770 -30,770 -40,690',T2)+G('4,590 30,590 44,700 28,770 6,770',T)+`<circle cx="0" cy="682" r="25" fill="${O}"/><circle cx="0" cy="682" r="12" fill="${T}"/>`+G('-36,762 34,762 52,890 -48,890',L)+G('6,762 34,762 52,890 8,890','#4f1012')+B(-6,775,12,96,O)+G('-62,890 62,890 82,930 -82,930',T2)+[-60,-18,24].map(k=>G(`${k},904 ${k+34},904 ${k+40},936 ${k-6},936`,O)).join('')+'</g>';
const titan=`<g class="fl">`+[[-74,96],[-38,140],[0,190],[38,140],[74,96]].map(([k,h])=>G(`${800+k-13},440 ${800+k-13},${420-h*.55} ${800+k},${420-h} ${800+k+13},${420-h*.55} ${800+k+13},440`,k?T:T2)+B(797+k,430-h*.5,6,h*.3,'#ffd27a')).join('')+
G('700,600 900,600 880,560 720,560',T2)+G('690,410 910,410 936,470 890,575 710,575 664,470',T2)+G('800,410 910,410 936,470 890,575 800,575',T)+G('728,452 872,452 856,560 744,560',L)+G('800,452 872,452 856,560 800,560','#5a1315')+B(793,460,14,92,O)+B(762,488,76,13,O)+
[[-1],[1]].map(([m])=>`<g transform="translate(800 0) scale(${m} 1)">`+P('M96 500C84 420 120 384 168 388C216 392 236 440 226 500Z',m<0?L:'#5a1315')+`<path d="M96 500C84 420 120 384 168 388C216 392 236 440 226 500" fill="none" stroke="${O}" stroke-width="9"/>`+B(134,496,58,70,T)+'</g>').join('')+
// canon rotatif et lance
G('570,556 680,556 690,640 562,640',T2)+[0,1,2,3].map(i=>B(576+i*27,636,17,92,i%2?T2:T)).join('')+B(566,690,118,14,O)+G('930,552 1024,552 1036,650 920,650',T2)+G('946,650 1010,650 996,742 960,742',T)+B(938,664,82,10,O)+B(944,690,70,10,O)+`<circle class="lu" cx="978" cy="748" r="24" fill="#fff0b0"/><circle class="lu" cx="978" cy="748" r="46" fill="#ff9a3c" opacity=".45"/>`+
G('764,398 836,398 850,440 826,482 774,482 750,440',O)+G('800,398 836,398 850,440 826,482 800,482','#9c5a1c')+G('758,428 794,440 790,452 762,444','#fff3c0','class="lu"')+G('842,428 806,440 810,452 838,444','#fff3c0','class="lu"')+[0,1,2,3].map(i=>B(780+i*11,460,6,20,T)).join('')+
jambe(735,-1)+jambe(865,1)+G('706,596 894,596 868,660 836,640 800,690 764,640 732,660',L)+B(794,606,12,60,O)+'</g>';
const char=(x,y,s,m)=>`<g transform="translate(${x} ${y}) scale(${s*m} ${s})">`+G('-70,0 70,0 84,-22 60,-44 -62,-44 -82,-22',N)+G('-34,-44 -24,-72 26,-72 38,-44',N)+B(24,-64,86,9,N)+[-52,-26,0,26,52].map(k=>`<circle cx="${k}" cy="-14" r="11" fill="#4a1218"/>`).join('')+'</g>';
let ar='';for(let i=0;i<150;i++){const x=r()*1600,y=912+r()*70,s=.7+(y-912)/110,m=x<800?1:-1;ar+=`<g transform="translate(${x.toFixed()} ${y.toFixed()}) scale(${(s*m).toFixed(2)} ${s.toFixed(2)})" fill="${N}"><path d="M-9 0L-6 -20H6L9 0H3L0 -12L-3 0Z"/><path d="M-11 -20L-12 -40Q0 -49 12 -40L10 -20Z"/><circle cy="-49" r="7"/><path d="M0 -35L30 -41V-36L4 -28Z"/></g>`}
let ba='';for(const[x,y]of[[150,950],[390,930],[600,960],[1010,955],[1230,930],[1470,950]])ba+=B(x,y-150,5,150,N)+P(`M${x+5} ${y-148}q26 -10 56 2v58l-14 -10l-14 14l-14 -12l-14 8z`,x<800?'#b3201c':'#e09a2c');
let ti='';for(let i=0;i<16;i++){const g=r()<.5,x=g?200+r()*380:1020+r()*380,y=820+r()*90,k=g?1:-1;ti+=`<path class="tir" style="animation-delay:${(r()*2.6).toFixed(2)}s" d="M${x} ${y}l${k*(120+r()*160)} ${-40-r()*120}" stroke="${g?'#fff0b0':'#ff5a3c'}" stroke-width="4" stroke-linecap="round"/>`}
E.innerHTML=`<defs>${grad('c3','#2a0610','#7c1416','#e2481c','#ffb347')}</defs>`+B(0,0,1600,1000,'url(#c3)')+'<g class="col">'+`<circle cx="800" cy="560" r="330" fill="#ffcf6b" opacity=".28"/><circle cx="800" cy="560" r="255" fill="#ffdf8f"/></g>`+fum(180,760,150,'#5c1014',4)+fum(1330,760,170,'#5c1014',6)+ville(800,330,'#8f1f18',5,'#e2481c')+fum(420,800,90,'#3b0a10',9)+fum(1130,800,95,'#3b0a10',12)+ville(870,270,'#4f0d12',11,'#a32a17')+`<g class="col"><g transform="translate(56 66) scale(.93)">${titan}</g></g>`+P(sol(crete([[0,900],[300,880],[520,925],[800,930],[1080,925],[1300,880],[1600,905]],8,.2)),'#2a080d')+char(330,935,1.15,1)+char(1290,935,1.2,-1)+char(120,965,1.5,1)+char(1500,968,1.5,-1)+ba+ar+ti+P(sol(crete([[0,985],[500,975],[800,990],[1100,975],[1600,985]],19,.3)),N)};
// lance une animation quand le dessin est à l'écran ; image fixe si l'appareil demande moins de mouvement
const joue=(E,pose,fixe)=>{E.pose=pose;if(calme){pose(fixe);return}let on=0,t0=0,dep=0;const b=t=>{if(!on)return;requestAnimationFrame(b);if(t-t0<30)return;if(t-t0<400)dep+=t-t0;t0=t;pose(dep/1000)};pose(0);new IntersectionObserver(([x])=>{const w=on;on=x.isIntersecting;if(on&&!w)requestAnimationFrame(b)}).observe(E)};
// --- estaminet : 230 bouteilles, pas une de moins
D.estaminet=E=>{const r=R(17),V=['#7a3d12','#5a2a10','#8f4a14','#2f5a34','#234a2c','#a35a18','#3b2416'],K=['#f3e3b8','#c8352b','#e6b23a','#2f5f8f','#ffffff','#1e3b2c','#d97a2a'];let b='';
for(let l=0;l<5;l++){const y=478+l*78;for(let i=0;i<46;i++){const x=4+i*34.7+r()*3,h=58+r()*9,c=V[Math.floor(r()*7)],e=K[Math.floor(r()*7)],n=K[Math.floor(r()*7)];b+=`<path d="M${x} ${y}V${y-h*.52}Q${x} ${y-h*.64} ${x+8} ${y-h*.72}V${y-h}H${x+17}V${y-h*.72}Q${x+25} ${y-h*.64} ${x+25} ${y-h*.52}V${y}Z" fill="${c}"/><rect x="${x+7}" y="${y-h-3}" width="11" height="6" rx="2" fill="${n}"/><rect x="${x+1}" y="${y-h*.46}" width="23" height="${h*.3}" fill="${e}"/><circle cx="${x+12.5}" cy="${y-h*.31}" r="${4+r()*2}" fill="${n}"/><rect x="${x+3}" y="${y-h*.55}" width="3" height="${h*.5}" fill="#fff" opacity=".28"/>`}b+=B(0,y,1600,12,'#8a4a1c')+B(0,y+12,1600,7,'#3a1a0a')}
// chaque verre se remplit, trinque, se vide ; v = [x, taille, couleur ou 0 pour une chope, x au moment de trinquer]
const VE=[[70,.95,'#d98a1e',105],[200,1,0,196],[330,1,'#6b2a10',302],[465,.9,'#e8b23a',583],[650,1,'#c8551b',676],[785,1.12,0,785],[925,1.05,'#e6a024',906],[1120,.92,'#4a1a0a',1208],[1250,1,'#d98a1e',1294],[1390,1,0,1391],[1530,1,'#c8551b',1500]];
const tulipe=c=>`<path d="M-30 -140Q-46 -70 -8 -52V-14H-30Q-34 0 -34 0H34Q34 0 30 -14H8V-52Q46 -70 30 -140Z" fill="#ffe9c0" opacity=".45"/><g clip-path="url(#eb)"><rect class="ni" x="-44" y="-58" width="88" height="70" fill="${c}"/><g class="bu"></g></g><path class="mo" d="M-34 -116Q-40 -150 -14 -150Q0 -166 14 -150Q40 -150 34 -116Q0 -108 -34 -116Z" fill="#fff6e0"/><g class="co"></g><path d="M-24 -106Q-28 -80 -14 -70" stroke="#fff" stroke-width="5" opacity=".5" fill="none" stroke-linecap="round"/>`;
const chope=`<path d="M40 -104H66Q78 -104 78 -90V-46Q78 -30 62 -30H42V-44H58Q64 -44 64 -52V-84Q64 -90 58 -90H40Z" fill="#8b98a3"/><path d="M-42 0L-36 -128H36L42 0Z" fill="#b4c0c9"/><path d="M8 0V-128H36L42 0Z" fill="#8b98a3"/><path d="M-41 -18H41M-37 -112H37" stroke="#6d7a85" stroke-width="6"/><path d="M-20 -46L-4 -78L4 -64L10 -74L24 -46Z" fill="#5e6a75"/><ellipse cy="-128" rx="36" ry="6" fill="#4d5862"/><path class="mo" d="M-38 -124Q-46 -152 -20 -152Q-4 -170 12 -154Q42 -156 38 -124Q0 -116 -38 -124Z" fill="#fff6e0"/><g class="co"></g>`;
const lampe=x=>`<g class="la"><path d="M${x-150} 1040L${x-52} 392H${x+52}L${x+150} 1040Z" fill="#ffd98a" opacity=".10"/>`+B(x-2,-20,4,360,'#1c0c06')+P(`M${x-60} 392Q${x-56} 340 ${x-14} 334H${x+14}Q${x+56} 340 ${x+60} 392Z`,'#1f4a3a')+`<ellipse cx="${x}" cy="393" rx="34" ry="11" fill="#fff1c4"/></g>`;
const LA=[130,340,1260,1470,680,920];
E.innerHTML=`<defs>${grad('e1','#5c2410','#8c3d17','#4a1c0c')}<clipPath id="eb"><path d="M-34 -118Q-42 -72 -5 -58H5Q42 -72 34 -118Z"/></clipPath></defs>`+B(0,0,1600,1000,'url(#e1)')+Array.from({length:27},(_,i)=>B(i*62,0,3,420,'#3f170a','opacity=".5"')).join('')+`<g class="ra">${b}</g>`+LA.slice(0,4).map(lampe).join('')+'<g class="etroit">'+LA.slice(4).map(lampe).join('')+'</g>'+B(0,872,1600,24,'#c77a34')+B(0,896,1600,110,'#6b3012')+Array.from({length:14},(_,i)=>B(i*120+16,912,92,80,'#56240c','rx="4"')).join('')+
'<g class="ve">'+VE.map(v=>`<g>${v[2]?tulipe(v[2]):chope}</g>`).join('')+'</g>'+'<g class="bo"></g><g class="go"></g>';
const TAU=Math.PI*2,TOUR=15,q=c=>E.querySelector(c),ad=x=>x<=0?0:x>=1?1:x*x*(3-2*x),ve=[...q('.ve').children].map(g=>({g,ni:g.querySelector('.ni'),bu:g.querySelector('.bu'),mo:g.querySelector('.mo'),co:g.querySelector('.co')})),la=[...E.querySelectorAll('.la')];
const TC=[6.3,7.15,8.05],GR=[[196,3],[785,4],[1391,4]],f1=x=>x.toFixed(1);
const boire=(u,i)=>{let k=0;for(let j=0;j<3;j++)k+=ad((u-10-(i*37%11)*.05-j*.85)/.6);return k/3};
const pose=tt=>{const t=(tt%TOUR+TOUR)%TOUR;let bo='',go='';
const leve=ad((t-5.3)/.8)*(1-ad((t-8.6)/.8));let ch=0,ec=0;TC.forEach((c,j)=>{ch=Math.max(ch,1-Math.min(1,Math.abs(t-c)/.3));if(t>=c)ec=Math.max(ec,Math.exp(-(t-c)*5)*(j==2?1.5:1))});ch=ad(ch);
q('.ra').setAttribute('transform',`translate(0 ${f1(ec*5*Math.sin(t*60))})`);
la.forEach((e,i)=>e.setAttribute('transform',`rotate(${(1.5*Math.sin(TAU*2*t/TOUR*2+i*1.1)+ec*.5*Math.sin(t*30)).toFixed(2)} ${LA[i]} -20)`));
VE.forEach(([X,S,c,XT],i)=>{const o=ve[i],p0=.35+i*.21,pl=ad((t-p0-.55)/1.35),bv=boire(t,i),n=pl*(1-bv*.96),gr=i<3?0:i<7?1:2,cx=GR[gr][0],de=Math.sign(XT-cx),
// au repos, levé pour trinquer, puis à la bouche
ec1=1-ch,x=X+(XT+de*26*ec1-X)*leve,b0=10-.25+(i*37%11)*.05,bois=ad((t-b0)/.35)*(1-ad((t-b0-2.6)/.4)),pose1=t>b0+3&&t<b0+3.4?Math.exp(-(t-b0-3)*9)*Math.sin((t-b0-3)*40):0,y=880-leve*(175+10*Math.sin(t*3+i)+(1-Math.abs(de))*14)-bois*62,ro=-de*leve*(4+9*ch)+bois*(i%2?1:-1)*(15+7*Math.max(0,Math.sin((t-b0)*7.4)))+pose1*5;
o.g.setAttribute('transform',`translate(${f1(x)} ${f1(y)}) rotate(${f1(ro)}) scale(${S})`);
const niv=-58-60*Math.pow(n,.8),gonfle=ad((t-p0-1)/1.1)*(1-.35*bv),dep=ad((t-3.9-i*.08)/.7)*(1-ad((t-9.6)/2)),pal=1+.07*Math.sin(t*4+i)+.22*dep+ec*.3;
if(c){o.ni.setAttribute('y',f1(niv));o.mo.setAttribute('transform',`translate(0 ${f1(niv+2)}) scale(${(.3+.7*Math.sqrt(n)).toFixed(2)} ${(Math.max(.001,gonfle*pal*(.35+.65*n))).toFixed(2)}) translate(0 116)`);let u='';if(n>.1)for(let k=0;k<6;k++){const a=(t*.55+k/6+i*.13)%1,yy=-60-a*(-niv-60);u+=`<circle cx="${f1(-17+k*7+2*Math.sin(t*5+k))}" cy="${f1(yy)}" r="${(1.4+k%3*.8).toFixed(1)}" fill="#fff" opacity=".55"/>`}o.bu.innerHTML=u}
else o.mo.setAttribute('transform',`translate(0 -124) scale(1 ${Math.max(.001,gonfle*pal*(1-bv*.95)).toFixed(2)}) translate(0 124)`);
o.mo.style.display=n>.02?'':'none';
// la mousse déborde
const ch0=c?-120:-126,L=dep*(c?34:58);o.co.innerHTML=L>2?`<path d="M${c?-37:-40} ${ch0}h11v${f1(L)}q-5.5 9 -11 0ZM${c?24:22} ${ch0}h12v${f1(L*.7)}q-6 9 -12 0Z" fill="#fff6e0"/>`:'';
// une bouteille quitte l'étagère et verse
const e=t-p0,en=ad(e/.5)*(1-ad((e-2)/.5));if(en>.01){const col=V[i%7],et=K[(i*3+1)%7],yb=880-(c?205:200)*S,bx=X+4,s=.5+.5*en,a=180-(180-42)*en;
if(e>.5&&e<2){const y1=c?880+(niv)*S:880-128*S,d=Math.min(1,(e-.5)/.16),f=Math.max(0,(e-1.8)/.2);go+=`<rect x="${bx-4}" y="${f1(yb+(y1-yb)*f)}" width="8" height="${f1(Math.max(0,(y1-yb)*(d-f)))}" rx="4" fill="${c||'#e6a024'}"/>`}
bo+=`<g transform="translate(${f1(bx)} ${f1(yb-(1-en)*26)}) rotate(${f1(a)}) scale(${s.toFixed(2)})" opacity="${Math.min(1,en*4).toFixed(2)}"><path d="M-9 0V-38Q-24 -48 -24 -64V-134H24V-64Q24 -48 9 -38V0Z" fill="${col}"/><rect x="-11" y="-8" width="22" height="8" rx="3" fill="${et}"/><rect x="-24" y="-112" width="48" height="40" fill="${et}"/><circle cy="-92" r="11" fill="${K[(i*5+3)%7]}"/><rect x="-19" y="-128" width="5" height="66" fill="#fff" opacity=".28"/></g>`}});
// éclaboussures à chaque choc
TC.forEach((c,j)=>{const u=t-c;if(u<0||u>1.3)return;GR.forEach(([cx,m],g)=>{const r=R(31+j*7+g*3),n=j==2?30:17;for(let k=0;k<n;k++){const vx=(r()-.5)*(j==2?620:430),vy=-(170+r()*(j==2?430:300)),x=cx+(r()-.5)*m*62+vx*u,y=560+vy*u+520*u*u,z=(3+r()*7)*(1-u/1.4),mo=r()<.6;if(y<872)go+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(z)}" fill="${mo?'#fff6e0':'#f0b03a'}"/>`}
if(u<.22)for(let k=0;k<9;k++){const a=Math.PI*(1+k/8),d=50+u*330;go+=`<path d="M${f1(cx+Math.cos(a)*d*1.5)} ${f1(545+Math.sin(a)*d)}L${f1(cx+Math.cos(a)*(d+34)*1.5)} ${f1(545+Math.sin(a)*(d+34))}" stroke="#fff3c4" stroke-width="6" stroke-linecap="round"/>`}})});
q('.bo').innerHTML=bo;q('.go').innerHTML=go};
joue(E,pose,8.06)};
// --- Saumur : la réserve
D.saumur=E=>{const r=R(5),TAU=Math.PI*2,f1=x=>x.toFixed(1);
const char=c=>{const [a,b,d]=c;let g='';for(const m of[-1,1])g+=`<g transform="scale(${m} 1)">`+P('M96 0V-150Q96 -172 118 -172H168Q188 -172 188 -150V0Z','#20201c')+`<g clip-path="url(#sc)"><g class="ch">`+Array.from({length:12},(_,i)=>B(100,-214+i*18,84,11,i%2?'#3d3c34':'#4b4a40','rx="2"')).join('')+'</g></g>'+G('84,-172 204,-172 198,-190 90,-190',b)+'</g>';
return g+'<g class="ca">'+G('-104,-36 104,-36 120,-84 -120,-84',d)+G('-120,-84 120,-84 104,-196 -104,-196',a)+G('0,-84 120,-84 104,-196 0,-196',b)+B(-84,-150,46,22,'#15150f','rx="3"')+`<circle cx="62" cy="-140" r="17" fill="${d}"/><circle cx="62" cy="-140" r="7" fill="#15150f"/>`+Array.from({length:9},(_,i)=>`<circle cx="${-96+i*24}" cy="-94" r="3" fill="${d}"/>`).join('')+'<g class="to">'+G('-86,-196 86,-196 78,-292 -78,-292',a)+'<g clip-path="url(#st)"><g class="om">'+G('0,-196 190,-196 190,-292 0,-292',b)+'</g></g>'+B(-40,-306,46,16,b,'rx="5"')+B(-34,-318,34,13,a,'rx="5"')+'<g class="ma">'+G('-52,-206 52,-206 46,-274 -46,-274',d)+'</g></g>'+`<path class="fu" stroke="${b}" stroke-width="50" stroke-linecap="round"/><path class="fl2" stroke="${a}" stroke-width="16" stroke-linecap="round"/><g class="bc"><circle r="31" fill="${b}"/><circle r="24" fill="${a}"/><circle r="15" fill="#0c0c08"/></g>`+[-150,150].map(x=>`<circle class="ha" cx="${x}" cy="-206" r="52" fill="#fff3c4" opacity="0"/><circle class="ph" cx="${x}" cy="-206" r="11" fill="#77745f"/>`).join('')+'</g>'};
const S=['#b7a673','#94834f','#6b5d38'],V=['#6f7f4b','#536136','#3a4526'],N=['#7c8588','#5d6669','#42494c'],Q=['#a9793f','#86592a','#5e3d1b'];
let po='';for(const x of[60,330,1270,1540])po+=B(x-13,180,26,700,'#141b20')+B(x-13,180,7,700,'#2f3b43');
E.innerHTML=`<defs>${grad('s1','#10171c','#22303a','#3b4a50')}${grad('s2','#fff1bd','#ffd27a')}${grad('s3','#ffe7a8','#6d6a58')}<clipPath id="st"><path d="M-86 -196H86L78 -292H-78Z"/></clipPath><clipPath id="sc"><path d="M96 0V-150Q96 -172 118 -172H168Q188 -172 188 -150V0Z"/></clipPath></defs>`+B(0,0,1600,1000,'url(#s1)')+Array.from({length:9},(_,i)=>`<path d="M${i*200} 0L${i*200+100} 180L${i*200+200} 0" stroke="#33434d" stroke-width="7" fill="none"/>`).join('')+B(0,176,1600,12,'#33434d')+
B(520,480,560,290,'url(#s2)')+B(520,652,560,118,'#e0a55a','opacity=".45"')+G('520,770 1080,770 1600,1000 0,1000','url(#s3)','opacity=".8"')+G('0,770 520,770 0,1000','#1b252b')+G('1600,770 1080,770 1600,1000','#1b252b')+B(430,472,96,302,'#8d2f22')+B(1074,472,96,302,'#8d2f22')+Array.from({length:5},(_,i)=>B(446+i*15,472,4,302,'#6b2017')+B(1090+i*15,472,4,302,'#6b2017')).join('')+B(420,456,760,18,'#0d1317')+
G('520,480 1080,480 1420,1000 180,1000','#fff1bd','opacity=".16"')+po+'<g class="tk"></g><g class="fx"></g>'+
Array.from({length:60},()=>`<circle class="gr" r="${1+r()*2}" fill="#fff6d8" opacity="${.2+r()*.5}"/>`).join('')+B(0,0,1600,1000,'#fff3c4','class="ecl" opacity="0"');
const CO=[[395,770,.62,N],[1205,770,.62,Q],[215,800,.8,Q],[1385,800,.8,N],[40,850,1.02,V],[1560,850,1.02,S],[800,940,1.12,S]];
const q=c=>E.querySelector(c);q('.tk').innerHTML=CO.map(c=>`<g><ellipse cx="0" cy="2" rx="230" ry="24" fill="#12110c" opacity=".75"/>${char(c[3])}</g>`).join('');
const ch=[...q('.tk').children].map(g=>({g,ch:g.querySelectorAll('.ch'),ca:g.querySelector('.ca'),to:g.querySelector('.to'),om:g.querySelector('.om'),ma:g.querySelector('.ma'),fu:g.querySelector('.fu'),fl:g.querySelector('.fl2'),bc:g.querySelector('.bc'),ph:g.querySelectorAll('.ph'),ha:g.querySelectorAll('.ha')}));
const gr=[...E.querySelectorAll('.gr')],PO=gr.map(()=>[430+r()*740,r()*440,8+r()*16,r()*6]);
const TOUR=17,ad=x=>x<=0?0:x>=1?1:x*x*(3-2*x),TI=[[6.5,-.62,1],[7.7,.62,1],[9.6,0,1.7]];
// avancée du char : 0 dehors dans la lumière, 1 à sa place
const av=t=>ad((t-.2)/4.2)*(1-ad((t-11.9)/4.4));
const vise=t=>{const K=[[0,0],[4.7,0],[5.7,-.62],[6.9,-.62],[7.4,.62],[8.1,.62],[8.9,0],[99,0]];let i=0;while(K[i+1][0]<t)i++;const[a,x]=K[i],[b,y]=K[i+1];return x+(y-x)*ad((t-a)/(b-a))};
const regle=(o,x,y,s,a,el,dy,ro,lu,rec,def)=>{o.g.setAttribute('transform',`translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(4)})`);o.ca.setAttribute('transform',`translate(0 ${f1(dy)}) rotate(${ro.toFixed(2)})`);
const sn=Math.sin(a),mx=sn*(128-rec*50),my=-240-el*30;o.to.setAttribute('transform',`translate(${f1(sn*8)} 0)`);o.om.setAttribute('transform',`translate(${f1(-sn*60)} 0) `);o.om.style.opacity=1-Math.min(1,Math.abs(sn)*1.2);o.ma.setAttribute('transform',`translate(${f1(sn*34)} 0) scale(${(1-Math.abs(sn)*.3).toFixed(3)} 1)`);
const d=`M${f1(sn*36)} -240L${f1(mx)} ${f1(my)}`;o.fu.setAttribute('d',d);o.fl.setAttribute('d',`M${f1(sn*36)} -250L${f1(mx)} ${f1(my-10)}`);o.bc.setAttribute('transform',`translate(${f1(mx)} ${f1(my)}) scale(${(1-Math.abs(sn)*.22-rec*.12).toFixed(3)} ${(1-rec*.12).toFixed(3)})`);
o.ch.forEach(e=>e.setAttribute('transform',`translate(0 ${f1(((def%36)+36)%36)})`));o.ph.forEach(e=>{e.setAttribute('fill',lu>.3?'#fff3c4':'#77745f');e.setAttribute('r',f1(11+4*lu))});o.ha.forEach(e=>e.setAttribute('opacity',(.28*lu).toFixed(2)));return[x+s*mx,y+s*(my+dy)]};
const bouffee=(x,y,z,co,o)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(z)}" fill="${co}" opacity="${o.toFixed(2)}"/>`;
const pose=tt=>{const t=(tt%TOUR+TOUR)%TOUR,k=av(t),v=(av(t+.03)-av(t-.03))/.06,s=.3+.82*k,y=661+279*k,roule=Math.min(1,Math.abs(v)*6),a=vise(t);let fx='',rec=0,choc=0;
TI.forEach(([c,,p])=>{const u=t-c;if(u>=0){rec=Math.max(rec,Math.exp(-u*4.5)*Math.min(1,p*.8));choc=Math.max(choc,Math.exp(-u*5)*p)}});
const frein=t>4.1&&t<5.2?Math.exp(-(t-4.1)*4)*Math.sin((t-4.1)*13)*8:0,mot=1.6*Math.sin(t*38)+roule*3.5*Math.sin(t*17);
const bc=regle(ch[6],800,y,s*(1-rec*.035),a,TI.some(q=>Math.abs(t-q[0]-.3)<.7)?.12:0,mot+frein-rec*9,roule*.5*Math.sin(t*9)-Math.sin(a)*rec*3,1,rec,k*820);
// les chars du musée s'éveillent au passage
for(let i=0;i<6;i++){const[x,y0,sc]=CO[i],w=2.7+Math.floor(i/2)*.75,e=ad((t-w)/.5)*(1-ad((t-14.4+Math.floor(i/2)*.7)/.5)),bl=e*(t-w<.7?(Math.sin((t-w)*32)>0?1:.35):1),c=x<800?1:-1,sal=ad((t-10.6)/.5)*(1-ad((t-12.2)/.6));regle(ch[i],x,y0-choc*7*Math.abs(Math.sin(t*26+i)),sc,c*e*(.62-.5*sal),sal,e*1.3*Math.sin(t*36+i),0,bl,0,0)}
// poussière soulevée par les chenilles
if(roule>.05)for(let i=0;i<14;i++){const u=(t*1.3+i/14)%1,m=i%2?1:-1;fx+=bouffee(800+m*s*(150+u*90+i%3*18),y-s*(6+u*46),s*(12+u*34),'#e8d3a0',.42*roule*(1-u))}
// tirs : flamme, éclairs, fumée, anneau
TI.forEach(([c,an,p],j)=>{const u=t-c;if(u<0||u>3)return;const sn=Math.sin(an),X=800+1.12*sn*128,Y=940-1.12*243,rr=R(11+j);
for(let i=0;i<(j==2?26:15);i++){const g=rr()*TAU,h=rr(),d=(40+h*120)*p*(1-Math.exp(-u*2.6)),z=(16+rr()*26)*p*(.35+.9*(1-Math.exp(-u*3)));fx+=bouffee(X+Math.cos(g)*d+sn*150*p*(1-Math.exp(-u*2)),Y+Math.sin(g)*d*.7-u*46,z,['#fff6e0','#d9cdb0','#a89c84'][i%3],Math.max(0,.8*(1-u/(1.5+h))))}
if(j==2&&u<1.5){const z=30+u*330;fx+=`<circle cx="${X}" cy="${f1(Y-u*30)}" r="${f1(z)}" fill="none" stroke="#fff6e0" stroke-width="${f1(34*(1-u/1.5))}" opacity="${(.75*(1-u/1.5)).toFixed(2)}"/>`}
if(u<.24){const z=(1-Math.pow(u/.24,2))*150*p;for(const[co,q0]of[['#ff8a2a',1],['#ffd34d',.72],['#fffbe0',.42]]){let d='';for(let i=0;i<22;i++){const g=i/22*TAU+j,l=z*q0*(i%2?.42:.8+.35*((i*7)%5)/5);d+=(i?'L':'M')+f1(X+sn*60*p*q0+Math.cos(g)*l*(1+Math.abs(sn)*.5))+' '+f1(Y+Math.sin(g)*l)}fx+=`<path d="${d}Z" fill="${co}"/>`}}
// la poussière tombe de la charpente
if(j==2)for(let i=0;i<34;i++){const x=80+rr()*1440,w=rr()*.5,e=u-w;if(e>0&&e<1.9)fx+=bouffee(x+6*Math.sin(e*4+i),190+90*e+190*e*e,2+rr()*4,'#cfc3a0',.75*(1-e/1.9))}});
q('.fx').innerHTML=fx;const l=t-9.6;q('.ecl').setAttribute('opacity',l>=0&&l<.4?(.38*(1-l/.4)).toFixed(2):0);
q('.tk').setAttribute('transform',`translate(${f1(choc*5*Math.sin(t*70))} ${f1(choc*4*Math.sin(t*57))})`);
gr.forEach((e,i)=>{const[x,h,vi,p]=PO[i];e.setAttribute('cx',f1(x+14*Math.sin(tt*.5+p)));e.setAttribute('cy',f1(500+((h-tt*vi)%440+440)%440))})};
joue(E,pose,5.2)};
// --- modélisme : quatre mains peignent la même figurine
D.modelisme=E=>{const r=R(23);
// trois recettes de peinture : tissu, armure, métal, lame, socle (clair, moyen, sombre)
const PAL=[[['#e8503a','#c8352b','#8c1f1f'],['#4f8fd0','#2f6fb5','#1d4a82'],['#ffe08a','#e6b23a','#a8741c'],['#ffffff','#cfe8ff','#8fb8dc'],['#8fbf5a','#6ea04a','#46702f']],
[['#f7ecd0','#e6d3a3','#b0966a'],['#4fae72','#2f8a55','#1c5c3a'],['#f0a05a','#d9742e','#93451a'],['#ffffff','#d8ffe6','#8fd0a8'],['#d9b27a','#b98a4e','#7f5a2e']],
[['#ffb03a','#f08a1c','#a8540f'],['#9a6fd6','#7446b5','#4a2a7f'],['#f4f4f8','#c9ced6','#838b98'],['#ffffff','#ffe2f2','#e59ac4'],['#8fa3b8','#64798f','#3f5063']]];
const GR=['#dfe3e8','#bcc3cc','#8b95a2'];
// figurine : [groupe, ton, tracé]
const F=[
[4,2,'M640 868Q640 826 800 826Q960 826 960 868Z'],[4,1,'M668 852Q690 812 742 822Q800 804 860 820Q912 814 932 852Z'],[4,0,'M690 842Q716 816 752 828L742 846ZM862 828Q900 820 914 842L872 846Z'],
[0,2,'M716 560Q640 690 622 838Q668 822 700 842Q748 822 800 842Q852 822 900 842Q934 822 978 838Q960 690 884 560Z'],[0,1,'M716 560Q640 690 622 838Q668 822 690 838Q704 700 744 570ZM884 560Q960 690 978 838Q934 822 910 838Q896 700 856 570Z'],
[1,1,'M738 690H796L790 760L796 836H722L730 762Z'],[1,2,'M804 690H862L870 762L878 836H804L810 760Z'],[1,0,'M730 744Q758 726 788 744L784 778Q758 790 734 778Z'],[1,1,'M812 744Q842 726 870 744L866 778Q842 790 816 778Z'],[2,1,'M718 822H798V838H718ZM802 822H882V838H802Z'],
[0,0,'M770 688H830L842 800L800 826L758 800Z'],[0,1,'M800 688H830L842 800L800 826Z'],[2,1,'M800 716L818 742L800 768L782 742Z'],
[1,0,'M724 556H876L864 650L838 696H762L736 650Z'],[1,2,'M800 556H876L864 650L838 696H800Z'],[1,1,'M744 660H856L838 696H762Z'],[2,1,'M738 676H862V696H738Z'],[2,0,'M788 672H812V700H788Z'],[2,1,'M800 582L812 610L842 612L818 630L828 658L800 640L772 658L782 630L758 612L788 610Z'],
[1,1,'M866 604L916 640L900 672L852 640Z'],[3,1,'M914 640L978 452L990 428L994 456L934 648Z'],[3,2,'M934 648L994 456L990 428L926 644Z'],[2,1,'M888 628L950 650L946 664L884 642Z'],[2,2,'M910 654L924 659L908 706L894 701Z'],[1,0,'M898 652Q912 640 932 654Q934 676 914 682Q894 676 898 652Z'],
[1,1,'M656 604Q650 548 706 540Q748 538 752 584L742 620Q690 604 656 604Z'],[1,0,'M664 592Q664 556 704 552Q736 550 742 580Q700 576 664 592Z'],[1,2,'M944 604Q950 548 894 540Q852 538 848 584L858 620Q910 604 944 604Z'],[2,1,'M656 604Q700 602 742 620L744 610Q704 590 657 592ZM944 604Q900 602 858 620L856 610Q896 590 943 592Z'],
[2,1,'M602 622Q650 606 698 622V700Q696 752 650 780Q604 752 602 700Z'],[1,1,'M612 632Q650 618 688 632V700Q686 744 650 768Q614 744 612 700Z'],[1,2,'M650 623Q670 624 688 632V700Q686 744 650 768Z'],[3,0,'M618 722L644 668L656 690L666 676L684 722Q672 744 650 760Q628 744 618 722Z'],[3,2,'M644 668L656 690L666 676L684 722Q672 744 650 760L656 716Z'],
[0,1,'M792 472Q770 418 826 424Q880 428 888 500Q866 462 830 466Z'],[0,2,'M826 424Q880 428 888 500Q874 460 826 440Z'],
[1,0,'M760 556Q746 470 800 464Q854 470 840 556L800 574Z'],[1,2,'M800 464Q854 470 840 556L800 574Z'],[2,1,'M794 462H806V520H794Z'],[2,1,'M758 508H842V518H758Z']];
const yeux='<path d="M768 522L796 528V540L770 534ZM832 522L804 528V540L830 534Z" fill="#15131f"/>';
const etat=(k,pal)=>F.map(([g,t,d])=>P(d,g<k||k==4?pal[g][t]:GR[t])).join('')+yeux;
// parcours des pinceaux
const TR=['M806 452L880 478M806 452L880 478L700 560L940 580L660 660L950 690L640 760L960 780L640 830L960 836L800 700L800 820','M770 490L835 490L760 545L850 560L670 575L930 575L740 610L880 620L630 650L910 665L620 720L690 720L740 700L860 740L740 790L860 800L740 835L870 835','M800 465V515L760 512H845L660 600L745 610L860 612L940 600L800 610L770 640L835 650L740 686H865L930 655L905 700L800 740L604 630H696L696 720L650 775L604 710L720 830H880','M990 430L925 650L985 450L620 730L685 715L650 760L650 690L660 850L760 820L800 850L940 850'];
TR[0]=TR[0].replace('M806 452L880 478M','M');
const main=(peau,ombre,manche,manche2,c)=>`<g><path d="M236 60L620 250" stroke="${manche2}" stroke-width="124" stroke-linecap="butt"/><path d="M246 44L620 228" stroke="${manche}" stroke-width="92"/><path d="M226 26L268 104" stroke="${manche2}" stroke-width="22" stroke-linecap="round"/><path d="M150 40Q160 4 200 6Q244 14 252 50Q250 92 214 96Q164 92 150 40Z" fill="${ombre}"/><g stroke-linecap="round" fill="none"><path d="M196 74L140 46" stroke="${ombre}" stroke-width="30"/><path d="M200 54L128 26" stroke="${peau}" stroke-width="28"/></g><path d="M0 0Q16 -11 44 -9L46 9Q18 9 0 0Z" fill="${c}"/><path d="M34 -10L50 -9V9L36 9Z" fill="#3a2318"/><rect x="48" y="-10" width="54" height="20" fill="#cfd6dd"/><rect x="48" y="2" width="54" height="8" fill="#98a3ae"/><path d="M100 -11Q180 -17 380 -5V5Q180 15 100 11Z" fill="#22303a"/><path d="M104 -7Q180 -12 376 -3" stroke="#fff" opacity=".25" stroke-width="4" fill="none"/><path d="M222 36Q190 -20 122 -12" stroke="${peau}" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M226 60Q176 36 138 14" stroke="${peau}" stroke-width="27" stroke-linecap="round" fill="none"/><path d="M112 -18Q122 -24 132 -20" stroke="#fff" opacity=".55" stroke-width="7" stroke-linecap="round" fill="none"/></g>`;
const MA=[['#f0bd95','#d1936a','#e8503a','#a82a20'],['#8a5636','#663b23','#f2c14a','#c48a1e'],['#f6cfae','#d9a27c','#3f7fc0','#285788'],['#d99f6c','#b0764a','#8a5bc4','#5f3a94']];
const pot=(x,y,i)=>`<g transform="translate(${x} ${y})"><ellipse cx="6" cy="4" rx="48" ry="11" fill="#07241f" opacity=".55"/><g class="po po${i}"><path d="M-40 -62H40V-6Q40 6 0 6Q-40 6 -40 -6Z" fill="#eef1f0"/><path d="M10 -62H40V-6Q40 4 10 6Z" fill="#c3cccb"/><path class="ec${i}" d="M-40 -46H40V-18H-40Z"/><ellipse cy="-62" rx="40" ry="11" fill="#fff"/><ellipse class="ec${i}" cy="-62" rx="32" ry="8"/></g></g>`;
// étagère : figurines déjà finies
const mini=(x,y,s,c,d,a)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="34" ry="8" fill="#0a2c27"/>`+G('-20,-2 -14,-44 14,-44 20,-2',d)+G('-24,-40 -30,-86 30,-86 24,-40',c)+`<circle cx="-30" cy="-80" r="16" fill="${c}"/><circle cx="30" cy="-80" r="16" fill="${d}"/><path d="M-13 -88Q-14 -118 0 -118Q14 -118 13 -88Z" fill="${c}"/>`+B(-9,-106,18,6,'#ffe08a')+(a==0?G('36,-60 42,-150 48,-60','#dfe8f0'):a==1?B(38,-150,5,150,'#caa56a')+G('43,-148 92,-140 43,-112',d):`<path d="M-50 -76H-14V-34Q-32 -18 -50 -34Z" fill="${d}"/>`)+'</g>';
const et=(x,w,y,n,s)=>{let o='';for(let i=0;i<n;i++){const c=[['#c8352b','#8c1f1f'],['#2f6fb5','#1d4a82'],['#e6b23a','#a8741c'],['#7446b5','#4a2a7f'],['#6ea04a','#46702f'],['#e6d3a3','#b0966a']][Math.floor(r()*6)];o+=mini(x+w*(i+.5)/n,y-5,s,c[0],c[1],Math.floor(r()*3))}return o+B(x-14,y,w+28,16,'#a8652f')+B(x-14,y+16,w+28,9,'#5f3313')};
const O='<g opacity=".0"></g>';
E.innerHTML=`<defs>${grad('mo1','#0c3a35','#14584d','#0f463d')}<radialGradient id="mo2"><stop offset="0" stop-color="#fff3c4"/><stop offset=".55" stop-color="#ffd98a"/><stop offset="1" stop-color="#f0b65a"/></radialGradient>${grad('mo3','#2a8a74','#1a6656')}${TR.map((d,i)=>`<mask id="mk${i}" maskUnits="userSpaceOnUse" x="540" y="380" width="520" height="520"><path class="tr" d="${d}" pathLength="100" fill="none" stroke="#fff" stroke-width="${[104,92,64,84][i]}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="100 200" stroke-dashoffset="100"/></mask>`).join('')}</defs>`
+B(0,0,1600,1000,'url(#mo1)')+Array.from({length:20},(_,i)=>B(i*82,0,3,900,'#0a312c','opacity=".5"')).join('')
+et(60,360,560,5,.86)+et(60,360,760,4,1.02)+et(1180,360,560,5,.86)+et(1180,360,760,4,1.02)
+`<circle cx="800" cy="660" r="286" fill="#ffd98a" opacity=".13" class="ha"/><circle cx="800" cy="660" r="232" fill="url(#mo2)"/>`
+B(0,872,1600,140,'url(#mo3)')+B(0,872,1600,7,'#49b397')+Array.from({length:33},(_,i)=>`<path d="M${800+(i-16)*62} 879L${800+(i-16)*120} 1000" stroke="#5fc4a8" stroke-width="2" opacity=".4"/>`).join('')+[902,934,974].map(y=>B(0,y,1600,2,'#5fc4a8','opacity=".4"')).join('')
+`<ellipse cx="806" cy="968" rx="150" ry="18" fill="#07241f" opacity=".5"/>`+P('M726 866H874L858 906Q848 926 866 962Q800 980 734 962Q752 926 742 906Z','#c98a4e')+P('M806 866H874L858 906Q848 926 866 962Q836 972 806 972Z','#96602f')+`<ellipse cx="800" cy="868" rx="160" ry="17" fill="#22262e"/><ellipse cx="800" cy="862" rx="160" ry="15" fill="#3a404b"/>`
+`<g class="fi"><g class="e0"></g>${[0,1,2,3].map(i=>`<g class="s${i}" mask="url(#mk${i})"></g>`).join('')}<g class="fin"></g><g class="re"><path d="M768 522L796 528V540L770 534ZM832 522L804 528V540L830 534Z" fill="#fff6b0"/><path d="M762 517L798 525V543L764 537ZM838 517L802 525V543L836 537Z" fill="#fff6b0" opacity=".35"/></g></g>`
+pot(612,962,0)+pot(1000,962,1)+pot(470,948,2)+pot(1130,948,3)+pot(330,966,1)+pot(1270,966,0)+pot(196,944,3)+pot(1410,946,2)
+`<g class="ma">${MA.map((m,i)=>`<g class="m${i}">${main(...m,'var(--c)')}</g>`).join('')}</g><g class="et"></g>`;
const q=s=>E.querySelector(s),tr=[...E.querySelectorAll('.tr')],lon=tr.map(p=>p.getTotalLength()),ma=[0,1,2,3].map(i=>q('.m'+i)),ec=[0,1,2,3].map(i=>[...E.querySelectorAll('.ec'+i)]),po=[0,1,2,3].map(i=>[...E.querySelectorAll('.po'+i)]);
const DU=[2.9,3.1,3.1,2.4],DE=[.5,3.1,5.9,8.7],FINI=11.4,TOUR=17;const ad=x=>x<=0?0:x>=1?1:x*x*(3-2*x);let cy=-1;
const ecl=Array.from({length:14},()=>[560+r()*480,440+r()*380,r()*6,.6+r()*.9]);
const pose=t=>{const c=Math.floor(t/TOUR),u=t-c*TOUR;if(c!=cy){cy=c;const p=PAL[c%3];q('.e0').innerHTML=etat(0,p);for(let i=0;i<4;i++){q('.s'+i).innerHTML=etat(i+1,p);ec[i].forEach(e=>e.setAttribute('fill',p[i][1]));ma[i].style.setProperty('--c',p[i][1])}q('.fin').innerHTML=etat(4,p)}
for(let i=0;i<4;i++){const a=(u-DE[i])/DU[i],k=ad(Math.min(1,Math.max(0,a))*.5+0)*0+Math.min(1,Math.max(0,a));tr[i].setAttribute('stroke-dashoffset',100-100*k);q('.s'+i).style.display=a>0?'':'none';
const pt=tr[i].getPointAtLength(lon[i]*k),en=ad((u-DE[i]+.55)/.55),so=ad((u-DE[i]-DU[i])/.6),h=1-en+so,g=i%2?1:-1;ma[i].style.display=h>=1?'none':'';ma[i].setAttribute('transform',`translate(${(pt.x+g*h*620).toFixed(1)} ${(pt.y+h*330).toFixed(1)}) scale(${g} 1) rotate(${(20+6*Math.sin(u*5+i)).toFixed(1)})`);
const act=a>-.2&&a<1;po[i].forEach(e=>e.setAttribute('transform',`translate(0 ${act?(-7*Math.abs(Math.sin(u*5))).toFixed(1):0})`))}
const f=u-FINI,fin=f>0;q('.fin').style.display=fin?'':'none';q('.re').style.opacity=fin?Math.min(1,f*2.5)*(.75+.25*Math.sin(u*7)):0;
// la figurine prend vie, puis laisse sa place à la suivante
let y=0,ro=0,sx=1;if(fin&&f<.9){y=-46*Math.sin(Math.PI*f/.9)}else if(f>=.9&&f<4.6){ro=1.6*Math.sin((f-.9)*2.6)}const sort=ad((u-TOUR+.75)/.75),ent=1-ad(u/.45);if(sort)y=-0,sx=1-sort;if(ent&&c>0)sx=1-ent;
q('.fi').setAttribute('transform',`translate(800 ${862+y}) rotate(${ro.toFixed(2)}) scale(${Math.max(.001,sx).toFixed(3)} 1) translate(-800 -862)`);
q('.ha').setAttribute('r',(286+(fin?22*Math.abs(Math.sin(f*3)):4*Math.sin(u*2))).toFixed(1));
q('.et').innerHTML=fin&&!sort?ecl.map(([x,y,d,s])=>{const v=Math.max(0,Math.sin(f*2.6+d))*s;return v<.05?'':`<path transform="translate(${x.toFixed()} ${y.toFixed()}) scale(${v.toFixed(2)})" d="M0 -26Q3 -3 26 0Q3 3 0 26Q-3 3 -26 0Q-3 -3 0 -26Z" fill="#fffbe0"/>`}).join(''):''};
E.pose=pose;if(calme){pose(12.6);return}
let on=0,t0=0,dep=0;const b=t=>{if(!on)return;requestAnimationFrame(b);if(t-t0<30)return;if(t-t0<400)dep+=t-t0;t0=t;pose(dep/1000)};pose(0);new IntersectionObserver(([x])=>{const w=on;on=x.isIntersecting;if(on&&!w)requestAnimationFrame(b)}).observe(E)};
// --- parties à 500 points : le livre qui devient champ de bataille
D.petites=E=>{const r=R(12),N='#241a3a';const ru=(x,y,w,h,s)=>{const r=R(s);let o='',p=`${x},${y} ${x},${y-h}`;for(let i=1;i<7;i++)p+=` ${x+w*i/7},${y-h*(1-.11*i)-r()*22+10}`;p+=` ${x+w},${y-h*.2} ${x+w},${y}`;o+=G(p,'#7b6f8c');for(let i=0;i<3;i++)if(y-h*(.78-.2*i)<y-40)o+=P(`M${x+16+i*w*.3} ${y-14}V${y-h*(.5-.13*i)}Q${x+16+i*w*.3+w*.1} ${y-h*(.7-.17*i)} ${x+16+i*w*.3+w*.2} ${y-h*(.5-.13*i)}V${y-14}Z`,'#2c2142');return o};
let li='';for(let i=0;i<7;i++)li+=`<path d="M${300+i*8} ${842+i*17}Q540 ${800+i*17} 740 ${850+i*16}M${860} ${850+i*16}Q1060 ${800+i*17} ${1300-i*8} ${842+i*17}" stroke="#b79c6c" stroke-width="4" fill="none" stroke-dasharray="${60+i*9} 12"/>`;
E.innerHTML=`<defs>${grad('p1','#241a4a','#5a3a80','#e0856a')}</defs>`+B(0,0,1600,1000,'url(#p1)')+Array.from({length:60},()=>`<circle cx="${r()*1600}" cy="${r()*420}" r="${1+r()*2}" fill="#fff" opacity="${.3+r()*.6}"/>`).join('')+`<circle cx="800" cy="680" r="230" fill="#ffd98a"/><circle cx="800" cy="680" r="280" fill="#ffd98a" opacity=".22"/>`+B(0,930,1600,70,'#3a1f16')+
P('M190 960L250 800Q540 740 800 818Q1060 740 1350 800L1410 960Q1060 900 800 966Q540 900 190 960Z','#7a2320')+P('M225 938L270 790Q560 730 800 806V946Q540 880 225 938Z','#f7e7c1')+P('M1375 938L1330 790Q1040 730 800 806V946Q1060 880 1375 938Z','#ecd7a6')+li+
ru(430,820,190,250,3)+`<g transform="translate(1600 0) scale(-1 1)">${ru(420,822,200,290,8)}</g>`+ru(690,800,110,150,6)+
P('M250 812Q540 758 800 822Q1060 758 1350 812Q1060 800 800 850Q540 800 250 812Z','#8f9a4a')+'<g class="tr"><g class="fd"></g><g class="mo"></g><g class="ch"></g><g class="tp"></g><g class="fx"></g></g><g class="de"></g>';
const TOUR=16,C={r:['#d8452e','#8f2418'],t:['#2f8f8a','#1b5a5c']},q=s=>E.querySelector(s),ad=x=>x<=0?0:x>=1?1:x*x*(3-2*x),sol=x=>846+15*Math.exp(-(((x-800)/80)**2));
// chaque soldat : camp, arme, profondeur, puis [temps, x, inclinaison, saut avant d'arriver]
const HO=[
{c:'r',a:'f',z:-6,k:[[0,400]],tirs:[[1.5,1100],[3.6,1215],[7.4,1100],[9.6,1215],[12.2,1100],[13.6,858]]},
{c:'r',a:'f',z:3,k:[[0,500]],tirs:[[1.1,1025],[2.7,1100],[6.4,1100],[8,1215],[10.3,1100],[13.35,858]]},
{c:'r',a:'e',z:9,k:[[0,325],[8.6,325],[10.1,778],[12.75,778],[13.25,716,-94,46],[14.7,716,-94],[15.5,325,0,120]],duel:[10.1,12.75]},
{c:'r',a:'f',z:-9,k:[[0,578],[11.25,578],[11.95,520,-96,120],[14.6,520,-96],[15.3,578,0,60]],tirs:[[1.8,1025],[3.1,960],[7.6,1100],[9.2,1215]],jet:[4.05,1000]},
{c:'r',a:'b',z:-2,k:[[0,640],[2.2,640],[3,668],[11.25,668],[12,598,-92,150],[14.8,598,-92],[15.5,640,0,60]]},
{c:'r',a:'e',z:12,k:[[0,704],[1.4,704],[2.2,770],[6.5,770],[6.8,800,8],[7.2,774],[8.35,774],[8.85,738,-94,40],[14.5,738,-94],[15.2,704,0,60]],duel:[2.2,6.6],joie:[7.2,8.3]},
{c:'t',a:'e',z:11,k:[[0,896],[1.4,896],[2.2,840],[6.72,840],[7.25,900,94,54],[14.55,900,94],[15.25,896,0,60]],duel:[2.2,6.6]},
{c:'t',a:'f',z:-7,k:[[0,962],[5.3,962],[6.05,925,-96,170],[14.7,925,-96],[15.4,962,0,60]],tirs:[[1.3,704],[2.9,578],[4.3,640]]},
{c:'t',a:'b',z:1,k:[[0,1030],[5.3,1030],[6.1,1092,94,140],[14.6,1092,94],[15.3,1030,0,60]]},
{c:'t',a:'f',z:-8,k:[[0,1105],[7.6,1105],[8,1040],[15,1040],[15.6,1105]],tirs:[[1.7,500],[3.3,640],[5,500],[8.3,774],[9.7,578],[12.6,500]],jet:[10,640]},
{c:'t',a:'f',z:4,k:[[0,1200]],tirs:[[2.1,400],[4.6,500],[6.9,640],[9,578],[11.8,500],[13,400]]},
{c:'t',a:'e',z:8,k:[[0,1275],[8.6,1275],[10.1,846],[12.7,846],[12.9,820,-8],[13.2,848],[13.6,850],[14.1,900,94,46],[14.7,900,94],[15.5,1275,0,130]],duel:[10.1,12.75]}];
const jb=(x,f)=>`<path d="M${x-10} -46H${x+8}L${x+9} -5H${x+16}V0H${x-9}Z" fill="${f}"/>`;
HO.forEach((h,i)=>{const[c,d]=C[h.c];h.m=h.c=='r'?1:-1;h.g=document.createElementNS('http://www.w3.org/2000/svg','g');
h.g.innerHTML=`<ellipse class="om" cy="3" rx="36" ry="9" fill="#1a1226" opacity=".4"/><g class="ba"><ellipse cy="4" rx="40" ry="12" fill="#1a1226"/><ellipse rx="40" ry="11" fill="#5b4a3a"/></g><g class="co"><g class="j1">${jb(12,d)}</g><g class="j0">${jb(-12,d)}</g>${h.a=='b'?`<g class="ar"><path d="M44 6V-210" stroke="#d9c48a" stroke-width="7"/><path class="dr" fill="${c}"/><circle class="bl" r="13" fill="#ffd34d"/></g>`:''}<path d="M-27 -44L-30 -98Q0 -112 30 -98L27 -44Z" fill="${c}"/><path d="M0 -104Q20 -106 30 -98L27 -44H0Z" fill="${d}" opacity=".55"/><circle cx="-34" cy="-90" r="19" fill="${c}"/><path d="M-14 -108Q-16 -138 0 -138Q16 -138 14 -108Z" fill="${c}"/><rect x="-10" y="-125" width="24" height="7" fill="#ffd34d"/>${h.a=='e'?`<g class="ar"><path d="M32 -88L50 -64" stroke="${d}" stroke-width="16" stroke-linecap="round"/><path d="M45 -66V-170L52 -182L59 -170V-66Z" fill="#dfe6ee"/><path d="M52 -66V-182L59 -170V-66Z" fill="#a9b6c4"/><path d="M36 -66H69" stroke="#e6b23a" stroke-width="9"/><path d="M52 -64V-48" stroke="#5a3421" stroke-width="7"/></g>`:h.a=='f'?`<g class="ar"><path d="M-6 -78H72V-64H40V-50H28V-64H-6Z" fill="#1a1226"/><rect x="72" y="-75" width="20" height="7" fill="#1a1226"/><path d="M30 -88L40 -66" stroke="${d}" stroke-width="15" stroke-linecap="round"/></g>`:''}<circle cx="34" cy="-90" r="19" fill="${d}"/></g>`;
for(const k of['om','ba','co','j0','j1','ar','dr','bl'])h['_'+k]=h.g.querySelector('.'+k)});
[...HO].sort((a,b)=>a.z-b.z).forEach(h=>q('.tp').append(h.g));
const S=.84,ou=(h,t)=>{const k=h.k;let i=k.length-1;while(k[i][0]>t)i--;const a=k[i],b=k[i+1];if(!b)return{x:a[1],r:a[2]||0,h:0,v:0};const u=(t-a[0])/(b[0]-a[0]),e=b[3]?u:ad(u);return{x:a[1]+(b[1]-a[1])*e,r:(a[2]||0)+((b[2]||0)-(a[2]||0))*(b[3]?ad(u*1.15):e),h:b[3]?Math.sin(Math.PI*u)*b[3]:0,v:b[3]?0:(b[1]-a[1])/(b[0]-a[0])}};
const eclat=(x,y,a,n,l,co)=>{const r=R(Math.round(x*7+y)+3);let o='';for(let i=0;i<n;i++){const g=r()*TAU2,d=l*(.4+r()*.8)*a,e=l*.35*(1-a);o+=`<path d="M${(x+Math.cos(g)*d).toFixed(1)} ${(y+Math.sin(g)*d).toFixed(1)}l${(Math.cos(g)*e).toFixed(1)} ${(Math.sin(g)*e).toFixed(1)}" stroke="${co}" stroke-width="4" stroke-linecap="round"/>`}return o},TAU2=Math.PI*2;
const boum=(x,a)=>{const r=R(Math.round(x)),y=sol(x)-14;let o='';if(a<0||a>2)return o;for(let i=0;i<13;i++){const g=r()*TAU2,d=(28+r()*78)*(1-Math.exp(-a*4)),z=(20+r()*26)*(1-Math.exp(-a*5))*(1+a*.4);o+=`<circle cx="${(x+Math.cos(g)*d).toFixed(1)}" cy="${(y-28-Math.abs(Math.sin(g))*d*.9-a*46).toFixed(1)}" r="${z.toFixed(1)}" fill="${i%2?'#6b5a78':'#8f7f98'}" opacity="${(Math.max(0,1-a/1.7)*.8).toFixed(2)}"/>`}
if(a<.55)for(let i=0;i<10;i++){const g=r()*TAU2,d=(12+r()*58)*Math.min(1,a*5);o+=`<circle cx="${(x+Math.cos(g)*d).toFixed(1)}" cy="${(y-34+Math.sin(g)*d*.8).toFixed(1)}" r="${((36-i*2)*(1-a/.55)).toFixed(1)}" fill="${['#ff7a2e','#ffb03a','#ffe08a'][i%3]}"/>`}
if(a<.12)o+=`<circle cx="${x}" cy="${y-34}" r="${120+a*300}" fill="#fff6d8" opacity=".75"/>`;
// les morceaux de page s'envolent
for(let i=0;i<14;i++){const vx=(r()-.5)*330,vy=-(230+r()*260),yy=y+vy*a+300*a*a;if(yy<y+26)o+=`<rect x="-8" y="-6" width="${10+r()*10}" height="${8+r()*6}" fill="${i%3?'#f7e7c1':'#c9ad78'}" transform="translate(${(x+vx*a).toFixed(1)} ${yy.toFixed(1)}) rotate(${((r()*720-360)*a).toFixed()})"/>`}return o};
const PTS=[[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,-1],[-1,1],[1,1]],[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]];
const de=(x,y,ro,T,f,p,n)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ro.toFixed(1)})"><rect x="${-T}" y="${-T}" width="${T*2}" height="${T*2}" rx="${T*.34}" fill="${f}"/>${PTS[n].map(([a,b])=>`<circle cx="${a*T*.46}" cy="${b*T*.46}" r="${T*.18}" fill="${p}"/>`).join('')}</g>`;
const lance=(t,t0,x,y,ro,T,f,p,n0,n1)=>{const a=(t-t0)/1.15;if(a<0||a>=1)return de(x,y,ro,T,f,p,t<t0?n0:n1);const h=Math.abs(Math.sin(Math.PI*2.5*Math.pow(a,.8)+Math.PI/2*0))*150*(1-a)*(1-a);return de(x-46*Math.sin(Math.PI*a),y-h,ro+720*(1-(1-a)*(1-a)),T,f,p,Math.floor(a*13)%6==n1?n1:Math.floor(a*13+n1)%6)};
// le blindé des rouges
q('.ch').innerHTML=`<ellipse cy="4" rx="150" ry="13" fill="#1a1226" opacity=".45"/><g class="chc"><path d="M-136 -34L-112 -74H112L142 -40L112 0H-108Z" fill="#2b2230"/><path d="M-124 -36L-106 -64H106L128 -40L104 -8H-102Z" fill="#4a3d4c"/>${[-88,-44,0,44,88].map(x=>`<g transform="translate(${x} -30)"><circle r="19" fill="#2b2230"/><g class="ro"><circle r="14" fill="#8f7f98"/><path d="M-14 0H14M0 -14V14" stroke="#4a3d4c" stroke-width="5"/></g></g>`).join('')}<path class="ma" d="M-112 -69H112M-104 -4H104" stroke="#8f7f98" stroke-width="7" stroke-dasharray="11 9" fill="none"/><path d="M-128 -76L-104 -108H92L134 -76Z" fill="#d8452e"/><path d="M0 -108H92L134 -76H0Z" fill="#b2301f"/><path d="M-96 -92H-40" stroke="#ffd34d" stroke-width="7"/><g class="to"><path class="ca" d="M40 -140H176V-124H40ZM172 -146H194V-118H172Z" fill="#3a2f3e"/><path d="M-66 -108L-54 -160H42L66 -132L58 -108Z" fill="#d8452e"/><path d="M8 -160H42L66 -132L58 -108H8Z" fill="#8f2418"/><rect x="-40" y="-172" width="44" height="13" rx="5" fill="#8f2418"/><circle cx="-24" cy="-134" r="15" fill="#ffd34d"/><path d="M-34 -128L-24 -144L-14 -128Z" fill="#8f2418"/><path d="M-52 -160V-226" stroke="#3a2f3e" stroke-width="3"/></g></g>`;
// le monstre des verts
q('.mo').innerHTML=`<ellipse cy="4" rx="128" ry="14" fill="#1a1226" opacity=".45"/><g class="moc"><path class="qu" d="M52 -96Q120 -92 158 -40Q178 -12 226 -22Q176 14 128 -8Q92 -30 40 -36Z" fill="#1b5a5c"/><g class="p1"><path d="M52 -104Q98 -84 84 -38L92 -12H102V0H46L52 -40Q28 -70 52 -104Z" fill="#17494c"/></g><path d="M-6 -236L10 -274L22 -226ZM28 -216L56 -250L54 -200ZM56 -186L92 -210L76 -164ZM74 -146L112 -158L84 -122Z" fill="#f0a05a"/><path d="M-62 -204Q-28 -250 26 -222Q86 -186 92 -112Q92 -52 40 -40Q-20 -34 -44 -78Q-66 -120 -62 -204Z" fill="#2f8f8a"/><path d="M26 -222Q86 -186 92 -112Q92 -52 40 -40Q66 -100 26 -222Z" fill="#1b5a5c"/><path d="M-56 -168Q-20 -150 -14 -100Q-14 -64 2 -44Q-34 -48 -46 -82Q-60 -120 -56 -168Z" fill="#bfe0a8"/><path d="M-53 -142L-22 -136M-51 -116L-15 -110M-44 -88L-12 -84" stroke="#7fb08a" stroke-width="5"/><g class="p0"><path d="M-14 -96Q40 -92 28 -40L30 -12H36V0H-34L-30 -14L-18 -20Q-44 -62 -14 -96Z" fill="#2f8f8a"/><path d="M-34 0L-44 -4L-30 -14ZM-14 0L-24 -8L-8 -12Z" fill="#fff6e0"/></g><g class="te"><g class="mc"><path d="M-60 -196Q-108 -176 -146 -184Q-128 -158 -74 -160Q-46 -166 -42 -190Z" fill="#1b5a5c"/><path d="M-136 -183L-128 -202L-120 -180ZM-108 -180L-100 -198L-92 -178Z" fill="#fff6e0"/></g><path d="M-30 -178Q-24 -238 -76 -244Q-124 -240 -160 -206Q-158 -190 -142 -190Q-108 -196 -84 -186Q-60 -170 -30 -178Z" fill="#2f8f8a"/><path d="M-148 -192L-142 -172L-133 -192ZM-122 -193L-114 -172L-106 -192Z" fill="#fff6e0"/><path d="M-58 -240Q-44 -284 -4 -288Q-26 -262 -30 -222ZM-84 -243Q-84 -272 -62 -286Q-66 -262 -60 -240Z" fill="#fff0cf"/><path d="M-104 -222L-78 -226L-86 -210Z" fill="#ffd34d"/><circle cx="-90" cy="-219" r="4" fill="#24140f"/><circle cx="-146" cy="-209" r="4" fill="#17494c"/></g><g class="gf"><path d="M-22 -166Q-74 -150 -92 -106" stroke="#48aaa2" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M-106 -114Q-138 -92 -138 -56Q-118 -82 -96 -92ZM-92 -104Q-112 -72 -102 -40Q-90 -68 -76 -86ZM-80 -108Q-84 -76 -70 -50Q-66 -78 -62 -100Z" fill="#fff6e0"/></g></g>`;
const KC=[[0,290],[2.6,290],[5.2,560],[6.9,560],[7.8,612],[14.6,612],[15.8,290]],KM=[[0,1345],[5.6,1345],[8.4,1000],[10.6,1000],[11,958],[12.2,985],[13.62,985],[14.25,1040,82,10],[14.75,1040,82],[15.6,1345,0,130]],TC=[[4.6,1060,150],[6.6,1190,190],[9.5,985,170],[11.9,985,190],[13.5,985,200]];
const gros=(t,fx)=>{let o='';const c=ou({k:KC},t),m=ou({k:KM},t),yc=sol(c.x)-10,ym=sol(m.x)-12;let rec=0,coup=0;
for(const[t0,x,h]of TC){const a=t-t0;if(a>=0&&a<.5)rec=(1-a/.5)*(1-a/.5);const X=c.x+196*.86-10,Y=yc-132*.86;if(a>=0&&a<.13)o+=`<path transform="translate(${X} ${Y}) scale(1.5)" d="M0 -8L18 -26L24 -8L66 0L24 8L18 26L0 8Z" fill="#ffe08a"/><circle cx="${X}" cy="${Y}" r="36" fill="#fff6d8" opacity=".6"/>`;
if(a>=0&&a<.7)for(let i=0;i<4;i++)o+=`<circle cx="${(X+10+i*14*(1+a)).toFixed(1)}" cy="${(Y-a*40-i%2*10).toFixed(1)}" r="${(9+a*22).toFixed(1)}" fill="#b9a9bf" opacity="${(.6*(1-a/.7)).toFixed(2)}"/>`;
const tx=t0>9?m.x-40:x,ty=t0>9?ym-h:sol(x)-h*.4;if(a>=0&&a<.16){const u=a/.16;o+=`<path d="M${X+(tx-X)*Math.max(0,u-.2)} ${Y+(ty-Y)*Math.max(0,u-.2)}L${X+(tx-X)*u} ${Y+(ty-Y)*u}" stroke="#ffb03a" stroke-width="11" stroke-linecap="round"/>`}
const e=a-.16;if(e>=0&&e<.7){if(t0>9&&e<.45)coup=1-e/.45;const r=R(Math.round(t0*100));for(let i=0;i<9;i++){const g=r()*TAU2,d=(8+r()*52)*Math.min(1,e*5);o+=`<circle cx="${(tx+Math.cos(g)*d).toFixed(1)}" cy="${(ty+Math.sin(g)*d-e*30).toFixed(1)}" r="${((14+r()*20)*(1-e/.7)).toFixed(1)}" fill="${['#ff7a2e','#ffb03a','#ffe08a','#8f7f98'][i%4]}"/>`}}}
const rou=Math.abs(c.v)>5;q('.ch').setAttribute('transform',`translate(${c.x.toFixed(1)} ${yc.toFixed(1)}) scale(.86)`);
// bave acide du monstre sur le blindé
const bv=t-10.75;let choc=0;if(bv>=0&&bv<.55){const u=bv/.55,X=m.x-130,Y=ym-178;for(let i=0;i<5;i++){const v=Math.max(0,u-i*.06);o+=`<circle cx="${(X+(c.x+60-X)*v).toFixed(1)}" cy="${(Y+(yc-120-Y)*v-90*Math.sin(Math.PI*v)).toFixed(1)}" r="${14-i*2}" fill="${i%2?'#d9f26a':'#9fd63a'}"/>`}}
if(bv>=.55&&bv<1.1){choc=1-(bv-.55)/.55;o+=eclat(c.x+60,yc-120,(bv-.55)/.55,14,90,'#b9e34a')}
q('.chc').setAttribute('transform',`translate(${(-rec*13-choc*8).toFixed(1)} ${(rou?-Math.abs(Math.sin(t*16))*3:0).toFixed(1)}) rotate(${(-rec*3-choc*4).toFixed(2)})`);q('.ca').setAttribute('transform',`translate(${(-rec*26).toFixed(1)} 0)`);q('.to').setAttribute('transform',`rotate(${(t>9&&t<14.4?-3:0)} 0 -110)`);
E.querySelectorAll('.ro').forEach(e=>e.setAttribute('transform',`rotate(${(c.x*2.9).toFixed(1)})`));q('.ma').setAttribute('stroke-dashoffset',(-c.x*1.1%20).toFixed(1));
const mar=Math.abs(m.v)>10&&!m.r,pa=mar?Math.sin(t*7.5):0,mort=t>13.62&&t<15.2,cri=(t>8.5&&t<9.4)||(t>10.5&&t<11.2)||(t>12.6&&t<13.4),gr=cri?1:.18+.1*Math.sin(t*3);let ba=0;for(const a of[9.9,11.3,12.3])if(t>a&&t<a+.7){const u=(t-a)/.7;ba=u<.45?-62*ad(u/.45):-62+100*ad((u-.45)/.2)-38*ad((u-.7)/.3)}
q('.mo').setAttribute('transform',`translate(${m.x.toFixed(1)} ${ym.toFixed(1)}) scale(1.06)`);q('.moc').setAttribute('transform',`translate(0 ${(-m.h-Math.abs(pa)*9).toFixed(1)}) rotate(${(m.r+coup*9+(cri&&!mort?-4:0)+pa*2.5).toFixed(2)} 30 0)`);
q('.te').setAttribute('transform',`rotate(${(cri?11+2*Math.sin(t*38):3*Math.sin(t*2.2)).toFixed(2)} -34 -190)`);q('.mc').setAttribute('transform',`rotate(${(mort?-14:-gr*26).toFixed(1)} -46 -178)`);q('.gf').setAttribute('transform',`rotate(${(ba+(cri?-14:4*Math.sin(t*2.6))).toFixed(1)} -22 -166)`);q('.qu').setAttribute('transform',`rotate(${(6*Math.sin(t*3)).toFixed(1)} 46 -66)`);
q('.p0').setAttribute('transform',`translate(${(-pa*15).toFixed(1)} ${(-Math.max(0,Math.cos(t*7.5))*(mar?13:0)).toFixed(1)})`);q('.p1').setAttribute('transform',`translate(${(pa*15).toFixed(1)} ${(-Math.max(0,-Math.cos(t*7.5))*(mar?13:0)).toFixed(1)})`);
return o};
const pose=tt=>{const t=mod2(tt,TOUR);let f='',fd='';const im={};
for(const h of HO){const o=ou(h,t),m=h.m,y=sol(o.x)+h.z,vif=ad((t-.55)/.3)*(1-ad((t-15.45)/.3)),debout=Math.abs(o.r)<30;let r=o.r,ha=o.h,bra=0,pas=0;
const ev=Math.sin(Math.PI*Math.min(1,Math.max(0,(t-.45)/.5)))*16*(t<.95?1:0);ha+=ev;
if(Math.abs(o.v)>20){pas=Math.sin(t*17+h.z)*34;ha+=Math.abs(Math.cos(t*17+h.z))*9;r+=m*Math.sign(o.v*m)*7}else if(vif&&debout)ha+=Math.max(0,Math.sin(t*5+h.z*2))*2.5;
if(h.duel&&t>=h.duel[0]&&t<h.duel[1]){const u=mod2((t-h.duel[0])/.72+(h.c=='r'?0:.5),1),w=u<.55?-38*ad(u/.55):u<.72?-38+112*ad((u-.55)/.17):74*(1-ad((u-.72)/.28));bra=w;r+=m*w*.09;o.x+=m*Math.max(0,w)*.16;if(h.c=='r')pas=8}
if(h.duel&&h.c=='t'&&t>12.75&&t<13.6)bra=-20*ad((t-13.1)/.2);if(h.joie&&t>h.joie[0]&&t<h.joie[1]){bra=-14+10*Math.sin(t*12);ha+=Math.abs(Math.sin(t*9))*12}
if(h.duel&&Math.abs(o.v)>20)bra=-24;if(h.a=='b')bra=debout?5*Math.sin(t*3):0;
if(h.tirs)for(const[t0,xc]of h.tirs){const a=t-t0;if(a>-.25&&a<.35){if(a>=0&&a<.16){r-=m*6*(1-a/.16);bra-=9*(1-a/.16)}
const bx=o.x+m*92*S,by=y-72*S,cy=sol(xc)-66*S;if(a>=0&&a<.09)f+=`<path transform="translate(${bx.toFixed(1)} ${by.toFixed(1)}) scale(${m} 1)" d="M0 -6L16 -17L20 -5L42 0L20 5L16 17L0 6Z" fill="#ffe08a"/>`;
if(a>=0&&a<.2){const u=a/.2,v=Math.max(0,u-.28);f+=`<path d="M${(bx+(xc-bx)*v).toFixed(1)} ${(by+(cy-by)*v).toFixed(1)}L${(bx+(xc-bx)*u).toFixed(1)} ${(by+(cy-by)*u).toFixed(1)}" stroke="${h.c=='r'?'#ffd34d':'#8ff5e6'}" stroke-width="6" stroke-linecap="round"/>`}
if(a>=.18&&a<.35)f+=eclat(xc-m*16,cy,(a-.18)/.17,8,46,h.c=='r'?'#ffd34d':'#8ff5e6')}}
if(h.jet){const[t0,xc]=h.jet,a=t-t0;if(a>-.3&&a<.3){r+=m*(a<0?-12*ad((a+.3)/.3):14*(1-a/.3));bra=a<0?-40*ad((a+.3)/.3):20*(1-a/.3)}if(a>=0&&a<1.25){const u=a/1.25,gx=o.x+m*30+(xc-o.x-m*30)*u,gy=y-100+(sol(xc)-10-y+100)*u-190*Math.sin(Math.PI*u);f+=`<g transform="translate(${gx.toFixed(1)} ${gy.toFixed(1)}) rotate(${(a*700).toFixed()})"><rect x="-9" y="-12" width="18" height="24" rx="7" fill="#2b3a2a"/><rect x="-5" y="-18" width="10" height="7" fill="#e6b23a"/></g>`+(mod2(a*8,1)<.5?`<circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="5" fill="#ff5a3a"/>`:'')}}
// un soldat touché tremble sous l'impact
for(const g of HO)if(g.c!=h.c&&g.tirs)for(const[t0,xc]of g.tirs)if(debout&&Math.abs(xc-o.x)<22&&t>t0+.18&&t<t0+.4)r-=m*7*Math.sin((t-t0-.18)/.22*Math.PI);
h.g.setAttribute('transform',`translate(${o.x.toFixed(1)} ${y.toFixed(1)}) scale(${m*S} ${S})`);const lay=Math.min(1,Math.abs(o.r)/90);
h._om.setAttribute('rx',(36+34*lay).toFixed());h._om.setAttribute('opacity',Math.max(.1,.42-ha/400).toFixed(2));h._ba.setAttribute('opacity',(1-vif).toFixed(2));
h._co.setAttribute('transform',`translate(0 ${(-ha/S-lay*20).toFixed(1)}) rotate(${(r*m).toFixed(1)} 0 ${(-30*lay).toFixed(1)})`);
h._j0.setAttribute('transform',`rotate(${pas.toFixed(1)} -12 -46)`);h._j1.setAttribute('transform',`rotate(${(-pas).toFixed(1)} 12 -46)`);
if(h._ar)h._ar.setAttribute('transform',h.a=='b'?`rotate(${bra.toFixed(1)} 44 -60)`:`rotate(${bra.toFixed(1)} 34 -88)`);
if(h.a=='b'){const w=k=>(9*Math.sin(t*TAU2*1.25-k*2.4)*k).toFixed(1);h._dr.setAttribute('d',`M47 -208Q70 ${-208+ +w(.5)*1.4} 88 ${-208+ +w(.8)}T128 ${-208+ +w(1)}L112 ${-176+ +w(1)}L128 ${-144+ +w(1)}Q108 ${-144+ +w(.8)*1.4} 88 ${-144+ +w(.7)}T47 -144Z`);h._bl.setAttribute('cx',80);h._bl.setAttribute('cy',(-176+ +w(.6)).toFixed(1))}}
// fer contre fer
for(const[a,b]of[[2.2,6.6],[10.1,12.75]])if(t>a&&t<b){const u=mod2((t-a)/.36,1);const u2=mod2((t-a)/.36-1.28,1);if(t>a+.4&&u2<.42)f+=eclat(809,sol(809)-104+18*Math.sin(Math.floor((t-a)/.36-1.28)*2.1),u2/.42,9,62,'#fff1b0')}
f+=gros(t)+boum(1000,t-5.3)+boum(640,t-11.25);
// pages roussies
for(const[x,a]of[[1000,5.35],[640,11.3]]){const o=ad((t-a)/.1)*(1-ad((t-14.8)/.6));if(o>0)fd+=`<ellipse cx="${x}" cy="${sol(x)+4}" rx="76" ry="15" fill="#5b3a22" opacity="${(o*.75).toFixed(2)}"/><ellipse cx="${x}" cy="${sol(x)+4}" rx="50" ry="9" fill="#24140f" opacity="${(o*.8).toFixed(2)}"/>`}
q('.fd').innerHTML=fd;q('.fx').innerHTML=f;let se=0;for(const a of[5.3,11.25,14.1])if(t>a&&t<a+.45)se=(1-(t-a)/.45)*7*Math.sin(t*90);q('.tr').setAttribute('transform',`translate(${(se*.6).toFixed(1)} ${se.toFixed(1)})`);
q('.de').innerHTML=t<8?lance(t,0,850,945,-14,30,'#fff','#241a3a',5,3)+lance(t,.12,700,962,10,26,'#c8352b','#fff',4,5):lance(t,8.5,850,945,-14,30,'#fff','#241a3a',3,5)+lance(t,8.6,700,962,10,26,'#c8352b','#fff',5,4)};
const mod2=(a,b)=>(a%b+b)%b;
E.pose=pose;pose(calme?4:0);if(calme)return;
let on=0,t0=0,dep=0;const b=t=>{if(!on)return;requestAnimationFrame(b);const e=t-t0;if(e<22)return;t0=t;if(e<400)dep+=e/1000;pose(dep)};new IntersectionObserver(([x])=>{const w=on;on=x.isIntersecting;if(on&&!w)requestAnimationFrame(b)}).observe(E)};
// soldat touché par le dragon : il flambe, il reste des cendres, puis la relève arrive
const brule=(J,F,id,x,y)=>{const m=J&&J.m[id];if(J)J.so.push([id,x,y]);if(!m)return 0;const a=J.t-m.t,b=Math.floor(J.t*12+m.g*9);if(J.re)return b%2;
if(a<1.5){const o=x+[0,1,0,-1][b%4];F(o,y,5,6,'#2a1218');F(o+1,y-3,3,3,'#2a1218');F(o-1,y+1-b%2,2,5,'#ff8a2b');F(o+4,y-b%3,2,6,'#d8402a');F(o+1,y-6-b%3,3,5+b%3,'#ff8a2b');F(o+2,y-4-b%2,1,4,'#ffe08a')}else{F(x,y+4,6,2,'#120a0c');F(x+1,y+3,3,1,'#120a0c');if(a<3)F(x+2,y-Math.floor((a-1.5)*7),2,2,'#5a4650')}return 1};
// éclats, poussière, écume
const bouts=(F,J)=>{for(const p of J.fe)F(p.x,p.y,p.z,p.z,p.c)};
// le dragon vainqueur : sc 1 il montre ses muscles, sc 2 il se prélasse ; x centre, b sol, t temps dans la pose
const fier=(F,x,b,sc,t)=>{const R='#c8352b',H='#e8604a',D='#8f1f26',V='#e8a45a',O='#c97f3c',J='#ffd34d',N='#2a1218';
if(sc==1){const p=Math.sin(t*5.2)>0?1:0,d=Math.floor(t/1.2)%2?-1:1,M=(u,v,l,e,q)=>{F(x+u,b+v,l,e,q);F(x-u-l,b+v,l,e,q)};
M(11,-34-p,9,17,D);M(18,-38-p,6,13,D);F(x+7,b-5,13,4,R);F(x+18,b-9-p*2,4,7,R);M(2,-8,6,8,R);M(2,-2,8,2,D);F(x-7,b-20,14,13,R);M(0,-22,9+p,8,R);F(x-4,b-14,8,7,V);F(x-4,b-12,8,1,O);F(x-4,b-9,8,1,O);F(x,b-14,1,6,O);M(1,-20-p,6+p,5,H);
M(8,-22,10+p,4,R);M(10,-25-p*2,6,4+p*2,H);M(15+p,-31,4,10,R);M(14+p,-34,6,4,D);
F(x-5,b-32,10,10,R);F(x-5,b-35,2,3,D);F(x+3,b-35,2,3,D);F(d>0?x+4:x-10,b-28,6,5,R);F(d>0?x+1:x-3,b-30,2,2,J);F(d>0?x+3:x-9,b-24,6,1,N);F(d>0?x+7:x-8,b-24,1,2,'#fff');
if(p)for(const[u,v]of[[-24,-36],[23,-30],[-20,-16]]){F(x+u,b+v,1,3,'#fff6d0');F(x+u-1,b+v+1,3,1,'#fff6d0')}
}else{const r=Math.sin(t*1.8)>0?1:0,w=Math.round(2*Math.sin(t*2.6)),f=Math.round(1.5*Math.sin(t*3.4));
F(x-8,b-18-r,17,11,D);F(x-3,b-22-r,11,6,D);F(x-27,b-4,14,3,R);F(x-31,b-6-Math.abs(w),5,5,R);F(x-15,b-8-r,26,8+r,R);F(x-9,b-6-r,17,5+r,V);for(let i=0;i<3;i++)F(x-5+i*5,b-6-r,1,5+r,O);
F(x-14,b-14,5,8,R);F(x-20,b-14,8,4,R);F(x-23,b-17+f,4,6,D);F(x-1,b-9-r,8,3,H);
F(x+6,b-3,12,3,H);F(x+15,b-13,4,11,H);F(x+8,b-24,11,10,R);F(x+8,b-15,4,6,R);F(x+8,b-27,2,3,D);F(x+13,b-27,2,3,D);F(x+18,b-21,6,5,R);F(x+14,b-21,3,1,N);if(t%3>2.6)F(x+14,b-21,3,2,J);F(x+18,b-17,5,1,N);F(x+14,b-14,6,3,H);
for(let i=0;i<3;i++){const a=(t*.55+i/3)%1;F(x+25+Math.round(3*Math.sin(a*7+i)),b-21-a*24,2+a*3,2+a*3,a<.5?'#d8b8b0':'#a88a92')}}};
// hoplite envoyé en l'air par la massue
const vole=(F,x,y,a,M)=>{if(a>1.6)return;const X=x+M.vx*a,Y=y+M.vy*a+95*a*a,q=Math.floor(a*9)%4;if(q%2){F(X-1,Y,6,5,'#c8352b');F(q==1?X+5:X-4,Y+1,3,3,'#e9c49a');F(q==1?X+8:X-6,Y+1,2,3,'#e6b23a')}else{F(X,Y,5,6,'#c8352b');F(X+1,q?Y+6:Y-3,3,3,'#e9c49a');F(X+1,q?Y+9:Y-5,3,2,'#e6b23a')}F(X+6-M.vx*a*.3,Y-4-a*8,1,9,'#6b3f22');F(X-7-M.vx*a*.2,Y+2,4,5,'#e6b23a')};
// tentacule dirigé : une arche souple de la base jusqu'au doigt
const tentacule=(F,T,s,t)=>{const x0=T.bx,y0=s+16,x1=T.x,y1=T.y,cx=x0+(x0-x1)*.25+T.c*7,cy=Math.min(y0,y1)-8,N=26;for(let i=0;i<=N;i++){const u=i/N,v=1-u,z=Math.round(7-3*u),X=v*v*x0+2*u*v*cx+u*u*x1+Math.sin(t*5+u*6)*u*(1-u)*4,Y=v*v*y0+2*u*v*cy+u*u*y1;F(X-z/2,Y-z/2,z,z+1,'#8f3a6a')}
for(let i=3;i<=N;i+=4){const u=i/N,v=1-u;F(v*v*x0+2*u*v*cx+u*u*x1+Math.sin(t*5+u*6)*u*(1-u)*4-1,v*v*y0+2*u*v*cy+u*u*y1-1,2,2,'#f2a6c0')}F(x1-T.c*5-1,y1-3,5,5,'#8f3a6a');F(x0-7,y0+2,14,2,'#7cc4d0')};
// --- jeux au pixel : n = 0 armées, 1 mythologie, 2 pirates
const jeu=(n,f,x,y,w,h,k,J)=>{const F=(a,b,c,d,q)=>{const x0=Math.max(x,x+a),y0=Math.max(y,y+b),x1=Math.min(x+w,x+a+c),y1=Math.min(y+h,y+b+d);if(x1>x0&&y1>y0)f(x0,y0,x1-x0,y1-y0,q)},r=R(9+n),m=w/2,s=h-26;
if(n==0){F(0,0,w,h,'#43204f');F(0,h*.3,w,h,'#8f3a4a');F(0,h*.52,w,h,'#e0803a');F(m-11,h*.42,22,22,'#ffe08a');for(let i=0;i<w;i+=4){const q=14+9*Math.sin(i/13)+6*Math.sin(i/6);F(i,s-q-6,4,q+20,'#5a2440')}
F(m-34,s-34,16,34,'#2c1430');F(m-38,s-38,24,5,'#2c1430');for(let i=0;i<4;i++)F(m-38+i*7,s-42,4,5,'#2c1430');F(m+16,s-26,26,26,'#2c1430');for(let i=0;i<4;i++)F(m+15+i*8,s-30,4,5,'#2c1430');F(m-29,s-26,4,6,'#ffd34d');
// dragon
const a=k%4<2,X=J?Math.round(J.x):m-20+Math.round(16*Math.sin(k/9)),Y=J?Math.round(J.y)+(a?0:2):h*.26+(a?0:2),se=J?J.s:1,pe=J?J.p:0;
const Q=(u,v,l,e,q)=>{for(let i=0;i<l;i+=4){const n=Math.min(4,l-i),o=u+i;F(se>0?X+o:X+24-o-n,Y+v+Math.round(pe*(o+n/2-12)),n,e,q)}};
if(!J||!J.sc){Q(0,0,24,6,'#c8352b');Q(24,-4,9,7,'#c8352b');Q(30,-2,2,2,'#ffd34d');Q(-14,3,15,3,'#c8352b');Q(-18,1,5,3,'#c8352b');Q(6,a?-13:5,14,13,'#8f1f26');Q(1,a?-17:13,12,8,'#8f1f26');if(J?!J.tenu&&!J.fe.length&&k%12<6:k%12<6)Q(34,0,10+(k%3)*4,3,'#ffd34d')}
F(0,s,w,30,'#3a2a22');for(let L=0;L<3;L++)for(let i=0;i<w/2/7-1;i++){const j=(k+i+L)%4<2?1:0,yy=s-7+L*8;if(!brule(J,F,'b'+L+'_'+i,i*7+L*2,yy-j)){F(i*7+L*2,yy-j,5,6,'#2f5f8f');F(i*7+L*2+1,yy-3-j,3,3,'#e9c49a');F(i*7+L*2+5,yy-9-j,1,14,'#dfe6ee')}if(!brule(J,F,'v'+L+'_'+i,w-6-i*7-L*2,yy-j)){F(w-6-i*7-L*2,yy-j,5,6,'#6ea04a');F(w-5-i*7-L*2,yy-3-j,3,3,'#3f6a2c');F(w-8-i*7-L*2,yy-6-j,2,7,'#5a3d28')}}
for(const[a,c]of[[8,'#e6b23a'],[30,'#e6b23a'],[w-14,'#c8352b'],[w-36,'#c8352b']]){F(a,s-26,1,28,'#1a1010');F(a+1,s-26,9,8,c)}
if(J&&J.sc)fier(F,Math.round(m),93,J.sc,J.t-J.st);
if(J)for(const p of J.fe){const u=p.a/p.d,z=u<.25?3:u<.6?5:u<.8?4:2;F(p.x-z/2,p.y-z/2,z,z,u<.18?'#fff6d0':u<.42?'#ffd34d':u<.66?'#ff8a2b':u<.85?'#d8402a':'#5a2a30')}}
if(n==1){F(0,0,w,h,'#2f8fc9');F(0,h*.4,w,h,'#7cc4e6');F(m+20,8,14,14,'#fff3c0');for(let i=0;i<4;i++)F((i*41+k*.4)%(w+20)-18,12+i*8,18,4,'#eaf7ff');for(let i=0;i<w;i+=4)F(i,s-34+Math.abs(i-m*.5)*.3,4,60,'#8fb08a');for(let i=0;i<w;i+=4)F(i,s-18+6*Math.sin(i/12),4,40,'#c9b56a');F(0,s-2,w,40,'#b8923f');
const t=Math.round(m-38);F(t,s-2,54,4,'#e8dcc0');F(t+3,s-5,48,4,'#fff6e0');for(let i=0;i<6;i++)F(t+6+i*8,s-27,4,23,'#fff6e0'),F(t+8+i*8,s-27,2,23,'#d8c8a4');F(t+3,s-31,48,5,'#e8dcc0');for(let i=0;i<5;i++)F(t+3+i*5,s-33-i*2,48-i*10,3,'#d9774a');
const j=k%6<3?0:1,X=J?Math.round(J.x):Math.round(m+24),Y=J?Math.round(s+J.y):s,se=J?J.s:1,pa=J&&J.pa?Math.floor(J.t*7)%2+1:0,Q=(u,v,l,e,q)=>F(se>0?X+u:X+14-u-l,Y+v,l,e,q);
Q(0,-26-j,14,18,'#c98a5a');Q(2,-37-j,11,11,'#dba06e');Q(6,-34-j,4,4,'#fff');Q(7,-33-j,2,2,'#22303a');Q(1,-12-j,12,6,'#7a4a2a');Q(1,-7,4,pa==1?7:9,'#c98a5a');Q(9,-7,4,pa==2?7:9,'#c98a5a');if(!J){Q(14,-38-j,4,22,'#6b3f22');Q(13,-42-j,7,10,'#7a4a2a')}
for(let i=0;i<5;i++){let a=m-46+i*13,q=(k+i)%4<2?0:1;if(J){J.so[i]=a+3;const M=J.m[i];if(J.re)a-=(1-Math.min(1,(J.t-J.re)/2.4))*(m+20);else if(M){vole(F,a,s+8,J.t-M.t,M);continue}}F(a,s+8-q,5,6,'#c8352b');F(a+1,s+5-q,3,3,'#e9c49a');F(a+1,s+3-q,3,2,'#e6b23a');F(a+4,s+8-q,4,5,'#e6b23a');F(a-1,s-1-q,1,16,'#6b3f22')}F(m+26,s+10,10,5,'#ffd34d');F(m+30,s+7,6,4,'#ffe89a');if(J){const[hx,hy]=[16,-17-j],si=Math.sin(J.a),co=-Math.cos(J.a);for(let i=0;i<4;i++)Q(Math.round(10+i*2),Math.round(-23-j+i*2),5,5,'#dba06e');for(let r=0;r<18;r+=2)Q(Math.round(hx-2+si*r),Math.round(hy-2+co*r),4,4,'#6b3f22');for(let r=18;r<26;r+=2)Q(Math.round(hx-4+si*r),Math.round(hy-4+co*r),8,8,'#7a4a2a');Q(hx-2,hy-2,5,5,'#dba06e');bouts(F,J)}if(k%26<3){const l=Math.round(m-48);for(let i=0;i<5;i++)F(l+(i%2)*5,i*9,3,10,'#fffbe0')}}
if(n==2){F(0,0,w,h,'#0f2f4a');F(0,h*.34,w,h,'#1b6a7a');F(0,h*.52,w,h,'#f2a65a');F(m+14,h*.36,20,20,'#fff0b8');for(let i=0;i<34;i++){const a=r()*w,b=r()*h*.3;if(Math.abs(a-m)>w*.32||b>h*.2)F(a,b,1,1,'#fff')}for(let i=0;i<w;i+=4)F(i,s-12+Math.max(0,10-Math.abs(i-w*.12)*.5)*-1,4,14,i<w*.3?'#2f5a3a':'#1e7f8f');
const b=Math.round(m-30+(J?J.sx:0)),v=Math.round(1.5*Math.sin(k/3)),Y=s-12+v+(J?Math.round(J.d):0),ti=J?J.ti:0,S=(x,y,l,e,q)=>{if(!ti)return F(x,y,l,e,q);for(let i=0;i<l;i+=4){const n=Math.min(4,l-i);F(x+i,y+Math.round(ti*(x+i+n/2-b-29)),n,e,q)}};if(!J||J.d<85){S(b,Y,58,10,'#7a4522');S(b+4,Y+10,48,5,'#5a3018');S(b-5,Y-7,14,9,'#8f5228');S(b+50,Y-4,13,5,'#8f5228');S(b+62,Y-6,8,2,'#c98a3a');for(let i=0;i<5;i++)S(b+12+i*8,Y+3,4,3,'#1a1010');for(const[a,q]of[[12,34],[29,44],[45,30]]){S(b+a,Y-q,2,q,'#3a2010');S(b+a-7,Y-q+4,17,q*.38,'#f3e7cd');S(b+a-8,Y-q*.52+2,19,q*.36,'#e0cfa8')}S(b+31,Y-49,9,6,'#14101a');S(b+34,Y-47,3,3,'#fff');}
for(let L=0;L<4;L++)for(let i=-8;i<w;i+=8)F(i+(k*(L%2?1:-1)*.5+800)%8,s+L*7+Math.round(1.5*Math.sin((i+k)/9)),8,9,['#1e7f8f','#176a80','#11566e','#0c445c'][L]);
for(const[a,q]of[[m+34,0],[m-46,3]]){const te=J&&J.te[q?1:0];if(te&&te.on){tentacule(F,te,s,J.t);continue}const g=J&&J.co?12+5*Math.sin(J.t*7+q):8+3*Math.sin((k+q)/4);F(a,s+10-g*2,5,g*2+6,'#8f3a6a');F(a-3,s+8-g*2,5,5,'#8f3a6a');F(a+1,s+12-g*2,2,3,'#f2a6c0');F(a+1,s+18-g*2,2,3,'#f2a6c0')}if(J)bouts(F,J)}};
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const anime=(e,f)=>{let on=0,t0=0;const b=t=>{if(!on)return;if(t-t0>60&&!e.vif){t0=t;f(t)}requestAnimationFrame(b)};e.peins=f;f(0);addEventListener('resize',()=>f(performance.now()));if(!calme)new IntersectionObserver(([x])=>{const w=on;on=x.isIntersecting;if(on&&!w)requestAnimationFrame(b)}).observe(e)};
const pix=(c,H,mw,dess)=>anime(c,t=>{const W=Math.max(mw,Math.round(H*c.clientWidth/c.clientHeight)),g=c.getContext('2d');if(c.width!=W||c.height!=H){c.width=W;c.height=H}dess((x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))},W,H,Math.floor(t/260),g)});
// chacun chez soi : t = tête en appel (fond, pull, cheveux, casque)
const AMIS=[['#5a2a5e','#ff3d81','#3a2030','#22c3e6'],['#1f5a6b','#ffd34d','#c98a3a','#fff'],['#6b3a24','#6ee07a','#241a2c','#ffd34d'],['#2f3f7a','#22c3e6','#8a3f22','#fff']];
// la conversation : qui parle, son humeur (0 content, 1 surpris, 2 en colère), ce qu'il crie
const DIT=[[0,1,'OH!'],[2,0,'HA HA!'],[1,2,'GRRR!'],[3,1,'?!'],[0,0,'OUAIS!'],[2,2,'NON!!'],[3,0,'HI HI!'],[1,1,'HEIN?'],[2,1,'!!!'],[0,2,'@#*!'],[1,0,'WOUHOU!'],[3,2,'RAAH!'],[2,0,'BOUM!'],[0,1,'...?'],[3,0,'BRAVO!'],[1,2,'ZUT!!']],dit=k=>DIT[Math.floor(k/6)%DIT.length];
const LET={A:'010101111101101',B:'110101110101110',E:'111100110100111',G:'111100101101111',H:'101101111101101',I:'111010010010111',M:'101111111101101',N:'111101101101101',O:'111101101101111',R:'110101110101101',S:'111100111001111',T:'111010010010010',U:'101101101101111',V:'101101101101010',W:'101101111111101',Z:'111001010100111','!':'010010010000010','?':'111001010000010','.':'000000000000010','@':'111101111100111','#':'101111101111101','*':'101010111010101'};
const bulle=(f,cx,bas,e,W,k)=>{const[,u,t]=dit(k),q=k%6,l=[...t].reduce((n,c)=>n+(c==' '?2:4),-1),w=(l+4)*e,h=9*e,x=Math.max(2*e,Math.min(W-w-2*e,Math.round(cx-w/2))),y=bas-h-3*e-(q?0:e)+(u==2&&q%2?e:0),F=['#fff3b8','#ffffff','#d92b2b'][u],N=['#3a2030','#1d1547','#fff3b8'][u],B='#05030f',tx=Math.max(x+3*e,Math.min(x+w-5*e,cx-e));
f(x-e,y,w+2*e,h,B);f(x,y-e,w,h+2*e,B);f(tx-e,y+h,4*e,2*e,B);f(tx,y+h+2*e,2*e,e,B);
if(u==2)for(let i=0;i<w/e;i+=4){f(x+i*e,y-2*e,2*e,2*e,F);if(Math.abs(x+i*e-tx)>4*e)f(x+(i+1)*e,y+h,2*e,2*e,F)}
f(x,y,w,h,F);f(tx,y+h-e,2*e,2*e,F);f(tx,y+h+e,e,e,F);let X=x+2*e;for(const c of t){if(c==' '){X+=2*e;continue}[...LET[c]].forEach((b,i)=>b>0&&f(X+i%3*e,y+(2+Math.floor(i/3))*e,e,e,N));X+=4*e}};
const tete=(f,x,y,[a,b,c,d],i,k)=>{const[z,u]=dit(k),p=z==i,n='#22182e';f(x-1,y-1,20,17,p?'#6ee07a':'#2a2147');f(x,y,18,15,a);f(x+4,y+11,10,4,b);f(x+5,y+3,8,8,p&&u==2?'#e8876a':'#e9b48c');f(x+5,y+2,8,3,c);f(x+7,y+6,1,2,n);f(x+10,y+6,1,2,n);if(p){if(u==0){f(x+7,y+8,4,1,'#7a2f2f');if(k%2)f(x+8,y+9,2,1,'#7a2f2f')}else if(u==1)f(x+8,y+8,2,k%2?3:2,'#7a2f2f');else{f(x+6,y+5,2,1,n);f(x+10,y+5,2,1,n);f(x+7,y+9,4,k%2?2:1,'#7a2f2f')}}f(x+4,y+1,10,1,d);f(x+3,y+4,2,4,d);f(x+13,y+4,2,4,d);f(x+4,y+9,3,1,d)};
// --- prise en main : on appuie sur le monstre, on garde le doigt posé et on le dirige. L'image de départ ne change pas tant qu'on n'y touche pas.
const borne=(v,a,b)=>Math.max(a,Math.min(b,v)),vers=(a,b,v,dt)=>a+(b-a)*(1-Math.exp(-dt*v));
const eclats=(J,n,x,y,v,h,co,g=120)=>{for(let i=0;i<n;i++)J.fe.push({x:x+(Math.random()-.5)*8,y,vx:(Math.random()-.5)*v,vy:-Math.random()*h,a:0,d:.4+Math.random()*.5,z:1+Math.floor(Math.random()*3),c:co[Math.floor(Math.random()*co.length)],g})};
const bouge=(J,dt)=>{for(const p of J.fe){p.a+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt}J.fe=J.fe.filter(p=>p.a<p.d)};
const MONSTRES=[
// dragon : plus il est bas, plus il pique ; il crache tant qu'on appuie
J=>{let cx=0,cy=0,gx=0,gy=0,rec=0,em=0,li=0;Object.assign(J,{x:0,y:27,s:1,p:0,m:{},fin:0,re:0,sc:0,st:0});const rx=k=>Math.round(J.L/2-20)+Math.round(16*Math.sin(k/9)),Z={
boite:()=>J.sc||J.fin&&J.t-J.fin>1.3?0:[J.x-(J.s>0?20:12),J.y-20,56,46],prend:(a,b)=>{gx=a-J.x;gy=b-J.y;em=rec=0;Z.mene(a,b)},mene:(a,b)=>{cx=borne(a-gx,-8,J.L-16);cy=borne(b-gy,2,57)}};
return{z:[Z],pose:()=>{J.so=[]},repos:()=>{J.x=rx(J.k);J.y=27;J.s=1;J.p=0},pas:dt=>{const f=J.fin?J.t-J.fin:0,m=J.L/2;if(f>1.3)Z.tenu=0;J.tenu=Z.tenu;const R=rx(J.k),pose=f>1.3,vx=J.tenu?cx:pose?m-12:R,vy=J.tenu?cy:pose?72:27,v=J.tenu?16:pose?3.4:2.6,ox=J.x;J.x=vers(J.x,vx,v,dt);J.y=vers(J.y,vy,v,dt);
rec=borne(rec+J.x-ox,-5,5);if(J.tenu){if(rec>4)J.s=1;if(rec<-4)J.s=-1}else J.s=Math.abs(vx-J.x)<3?1:vx>J.x?1:-1;J.p=vers(J.p,pose?0:borne((J.y-27)/28,-.25,1)*.75,9,dt);
if(J.tenu){em+=dt*75;const n=Math.hypot(1,J.p*1.5);while(em>1){em--;const v=62+Math.random()*30,g=(Math.random()-.5)*.34;J.fe.push({x:J.s>0?J.x+35:J.x-11,y:J.y+1+J.p*22,vx:J.s*v/n,vy:v*(J.p*1.5/n+g),a:0,d:.55+Math.random()*.3,g:30})}}
bouge(J,dt);for(const p of J.fe){if(p.y>97){p.y=97;p.vy=0;p.vx*=.8}if(p.a<p.d*.85&&!J.re)for(const[id,x,y]of J.so)if(!J.m[id]&&p.x>x-2&&p.x<x+7&&p.y>y-5&&p.y<y+7)J.m[id]={t:J.t,g:Math.random()}}
// tout a brûlé : il se pose, montre ses muscles, se prélasse, puis la relève arrive
if(J.tenu)li=J.t;const nb=Object.keys(J.m).length;if(!J.fin&&!J.re&&nb&&J.so.every(q=>J.m[q[0]]))J.fin=J.t;const sc=f>13?0:f>7.2?2:f>3?1:0;if(sc!=J.sc){J.sc=sc;J.st=J.t}
if(!J.re&&nb&&(J.fin?f>13:J.t-li>6)){if(J.fin){J.x=m-12;J.y=66}J.fin=0;J.re=J.t}if(J.re&&J.t-J.re>.9){J.re=0;li=J.t;J.m={}}
return!J.tenu&&!J.fe.length&&!nb&&Math.abs(J.x-R)<1.5&&Math.abs(J.y-27)<1}}},
// cyclope : il marche sous le doigt ; doigt vers le haut il lève la massue, vers le bas il frappe
J=>{let cx=0,dy=0,gx=0,gy=0,arme=1,li=0;Object.assign(J,{x:0,y:0,s:1,a:0,m:{},so:[],fin:0,re:0,pa:0});const R=()=>Math.round(J.L/2+24),Z={boite:()=>J.fin||J.re?0:[J.x-8,79+J.y-46,34,56],prend:(a,b)=>{gx=a-J.x;gy=b;arme=1;Z.mene(a,b)},mene:(a,b)=>{cx=borne(a-gx,2,J.L-16);dy=b-gy;if(dy<-10)gy=b+10;if(dy>20)gy=b-20}};
return{z:[Z],pose:()=>{},repos:()=>{J.x=R();J.y=J.a=0;J.s=1},pas:dt=>{const f=J.fin?J.t-J.fin:0;if(J.fin)Z.tenu=0;const T=Z.tenu,ox=J.x,vx=T?cx:J.fin&&f<4.6?J.x:R();J.x=vers(J.x,vx,T?9:2.4,dt);const v=(J.x-ox)/dt;J.pa=Math.abs(v)>7;if(Math.abs(v)>9)J.s=v>0?1:-1;else if(!T&&!J.fin&&Math.abs(vx-J.x)<2)J.s=1;
const joie=J.fin&&f>.9&&f<4.6;J.y=joie?6-Math.abs(Math.sin((f-.9)*5.1))*8:vers(J.y,T||J.fin?6:0,8,dt);J.a=vers(J.a,joie?-.25+.3*Math.sin(f*10):T?dy<0?dy*.05:Math.min(2.55,dy*.23):0,T?24:9,dt);if(J.a<1.1)arme=1;
if(T&&arme&&dy>3&&!J.re){const D=g=>Math.min(...J.so.map((x,i)=>J.m[i]?99:Math.abs(x-J.x-(g>0?31:-17))));if(Math.min(D(1),D(-1))<20)J.s=D(1)<D(-1)?1:-1}
if(T&&arme&&J.a>2.05){arme=0;const hx=J.s>0?J.x+31:J.x-17;eclats(J,16,hx,92,70,55,['#e8dcc0','#c9a45a','#8a6a30']);for(let i=0;i<5;i++)if(!J.m[i]&&!J.re&&Math.abs(J.so[i]-hx)<13)J.m[i]={t:J.t,vx:J.s*(16+Math.random()*30),vy:-78-Math.random()*28}}
bouge(J,dt);if(T)li=J.t;const nb=Object.keys(J.m).length;if(nb==5&&!J.fin&&!J.re)J.fin=J.t;if(!J.re&&nb&&(J.fin?f>4.8:J.t-li>6)){J.re=J.t;J.fin=0}if(J.re&&J.t-J.re>2.4){J.re=0;J.m={};li=J.t}
return!T&&!nb&&!J.fe.length&&Math.abs(J.x-R())<1&&J.y<.5&&Math.abs(J.a)<.05}}},
// kraken : chaque tentacule suit le doigt ; posé sur le bateau il l'agrippe, et tirer vers le bas le coule
J=>{Object.assign(J,{sx:0,d:0,ti:0,co:0,te:[34,-46].map((h,i)=>({h,c:i?-1:1,x:0,y:0,tx:0,ty:0,bx:0,on:0,gr:0,y0:0,d0:0,gx:0,gy:0}))});const base=T=>J.L/2+T.h+2,haut=T=>79+10-2*(8+3*Math.sin((J.k+(T.c<0?3:0))/4)),Z=J.te.map(T=>({T,boite:()=>J.co?0:T.on?[T.x-13,T.y-13,26,30]:[base(T)-13,haut(T)-12,26,42],
prend(a,b){if(!T.on){T.on=1;T.x=T.bx=base(T);T.y=haut(T)}T.gx=a-T.x;T.gy=b-T.y;this.mene(a,b)},mene:(a,b)=>{T.tx=borne(a-T.gx,2,J.L-2);T.ty=borne(b-T.gy,8,103)}}));
return{z:Z,pose:()=>{},repos:()=>{},pas:dt=>{const m=J.L/2,f=J.co?J.t-J.co:0;let tire=0,inc=0;for(const z of Z){const T=z.T;if(J.co)z.tenu=0;if(!T.on)continue;const t=z.tenu;T.x=vers(T.x,t?T.tx:base(T),t?15:4,dt);T.y=vers(T.y,t?T.ty:haut(T),t?15:4,dt);T.bx=vers(T.bx,t?borne(T.bx,T.x-20,T.x+20):base(T),4,dt);
const u=T.x-(m-30),dans=u>4&&u<54&&T.y>67+J.d-46&&T.y<67+J.d+14;if(!t||u<-4||u>62)T.gr=0;else if(!T.gr&&dans){T.gr=1;T.y0=T.y;T.d0=J.d;eclats(J,8,T.x,T.y,50,30,['#f3e7cd','#8f5228','#c98a3a'])}
if(T.gr){tire=Math.max(tire,T.d0+Math.max(0,T.y-T.y0)*1.75);inc+=borne((T.x-m)/30,-1,1)}if(!t&&Math.abs(T.x-base(T))<1&&Math.abs(T.y-haut(T))<1.5)T.on=0}
if(J.co){if(f<3.2){J.d=Math.min(95,J.d+dt*26);J.ti=vers(J.ti,J.cote*.75,2,dt);if(J.d<85&&Math.random()<dt*40)eclats(J,2,m-24+Math.random()*48,80,24,34,['#eaf7ff','#7cc4d0'])}else if(f>5.5){J.d=0;J.ti=0;const u=Math.min(1,(f-5.5)/3.6);J.sx=-(1-u*(2-u))*(m+70);if(u==1){J.co=0;J.sx=0}}else J.d=95}
else{const od=J.d;J.d=vers(J.d,tire,tire>J.d?7:1.6,dt);J.ti=vers(J.ti,borne(inc,-1,1)*Math.min(1,J.d/40)*.5,5,dt);if(Math.abs(J.ti)<.012)J.ti=0;if(J.d-od>dt*8&&Math.random()<dt*50)eclats(J,2,m-26+Math.random()*52,80,30,38,['#eaf7ff','#7cc4d0']);if(J.d>44){J.co=J.t;J.cote=J.ti<0?-1:1;eclats(J,26,m,80,110,75,['#eaf7ff','#7cc4d0','#f3e7cd'])}}
bouge(J,dt);return!J.co&&J.d<.6&&!J.ti&&!J.fe.length&&!J.te.some(T=>T.on)}}}];
const prise=(c,n)=>{const J={t:0,k:0,L:94,fe:[],so:[]},H=MONSTRES[n](J);let W=100,dern=0;
const lieu=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)*W/b.width-3,(e.clientY-b.top)*180/b.height-25]};
const pas=now=>{const dt=Math.max(.001,Math.min(.05,(now-dern)/1000));dern=now;J.t+=dt;if(H.pas(dt)&&!H.z.some(z=>z.tenu))c.vif=0;c.peins(now);if(c.vif)requestAnimationFrame(pas)};
for(const z of H.z){const d=z.el=document.createElement('div');d.style.cssText='position:absolute;z-index:5;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent';c.parentNode.append(d);
d.onpointerdown=e=>{if(e.button||z.tenu)return;z.prend(...lieu(e));z.tenu=1;try{d.setPointerCapture(e.pointerId)}catch(_){}d.style.cursor='grabbing';e.preventDefault();if(!c.vif){c.vif=1;dern=performance.now();requestAnimationFrame(pas)}};
d.onpointermove=e=>{if(z.tenu)z.mene(...lieu(e))};d.onpointerup=d.onpointercancel=d.onlostpointercapture=()=>{z.tenu=0;d.style.cursor='grab'};d.oncontextmenu=e=>e.preventDefault()}
J.pose=(w,k)=>{W=w;J.L=w-6;J.k=k;if(!c.vif)H.repos();H.pose();const e=c.clientHeight/180;for(const z of H.z){const b=z.boite(),q=z.el.style;q.display=b?'':'none';if(b){q.left=c.offsetLeft+(b[0]+3)*e+'px';q.top=c.offsetTop+(b[1]+25)*e+'px';q.width=b[2]*e+'px';q.height=b[3]*e+'px'}}};return J};
const poste=n=>c=>{const J=c.closest('header.court')&&prise(c,n);pix(c,180,100,(f,W,H,k)=>{if(J)J.pose(W,k);const m=Math.round(W/2);f(0,0,W,H,'#1d1547');f(0,0,W,154,'#05030f');f(3,3,W-6,146,['#43204f','#2f8fc9','#0f2f4a'][n]);jeu(n,f,3,25,W-6,105,k,J&&c.vif?J:0);f(3,130,W-6,19,'#120c28');AMIS.forEach((a,i)=>tete(f,m-46+i*24,132,a,i,k+n*30));bulle(f,m-37+dit(k+n*30)[0]*24,131,1,W,k+n*30);f(W-7,151,2,1,'#6ee07a');
f(m-7,154,14,6,'#2c2450');f(m-17,159,34,2,'#3d3368');f(0,161,W,19,'#8a4a2c');f(0,161,W,2,'#b5673c');f(m-31,165,50,12,'#1a1430');for(let y=0;y<3;y++)for(let x=0;x<11;x++)f(m-29+x*4.2,167+y*3,3,2,(x*3+y*5+k)%17==0?'#fff':['#ff3d81','#ffd34d','#6ee07a','#22c3e6'][Math.floor(x/3)%4]);f(m+25,166,8,11,'#1a1430');f(m+28,167,2,3,'#22c3e6');f(m-45,165,8,9,'#c8352b');f(m-37,167,2,5,'#c8352b');f(m-44,164,6,1,'#3a1a0a')})};
D.jeu0=poste(0);D.jeu1=poste(1);D.jeu2=poste(2);
// une seule partie, quatre amis en appel : le carré de celui qui parle s'allume
D.salon=c=>pix(c,240,104,(f,W,H,k)=>{const m=Math.round(W/2),r=R(77),g=c.getContext('2d'),large=W>215,n=Math.floor(k/20)%3;f(0,0,W,H,'#17103a');for(let i=0;i<70;i++)f(r()*W,r()*200,1,1,(i+(k>>2))%9?'#8f86c9':'#fff');f(0,226,W,14,'#0d0823');
const w=large?Math.min(W-40,190):W-8,h=large?78:70,x=Math.round(m-w/2),y=large?74:60;
const M=large?[0,1,2,3].map(i=>[Math.round(m+(i-1.5)*Math.min(62,(W-6)/4)-24),180]):[[Math.round(m-w/4)-24,140],[Math.round(m+w/4)-24,140],[Math.round(m-w/4)-24,198],[Math.round(m+w/4)-24,198]];
M.forEach(([a,b],i)=>{const cx=a+24,by=y+h+3;if(large||i<2)for(let q=by;q<b;q+=2)f(cx,q,2,1,(q-k*2+999)%8<4?AMIS[i][1]:'#3a2f6b');else for(let q=by;q<b;q+=2)f(i==2?m-2:m+1,q,1,1,(q-k*2+999)%8<4?AMIS[i][1]:'#3a2f6b')});
g.globalAlpha=.16+.03*(k%2);f(x-4,y-5,w+8,h+10,'#22c3e6');g.globalAlpha=1;f(x-2,y-2,w+4,h+4,'#05030f');jeu(n,f,x,y,w,h,k);
M.forEach(([a,b],i)=>tete((x,y,w,h,q)=>f(a+4+x*2,b+2+y*2,w*2,h*2,q),1,1,AMIS[i],i,k));const[a,b]=M[dit(k)[0]];bulle(f,a+24,b,2,W,k)});
D.braises=c=>{const g=c.getContext('2d'),E=Array.from({length:90},()=>[Math.random(),Math.random(),Math.random()]);anime(c,t=>{if(c.width!=c.clientWidth||c.height!=c.clientHeight){c.width=c.clientWidth;c.height=c.clientHeight}g.clearRect(0,0,c.width,c.height);for(const e of E){e[1]-=.0025+e[2]*.006;e[0]+=Math.sin(t/900+e[2]*9)*.0013;if(e[1]<0){e[1]=1;e[0]=Math.random()}g.globalAlpha=Math.min(1,e[1]*1.6);g.fillStyle=e[2]>.5?'#ffd27a':'#ff7a2e';const s=1.5+e[2]*3;g.fillRect(e[0]*c.width,e[1]*c.height,s,s)}})};
// --- ciel de fin de page, et ciel lointain
D.ciel=E=>{const r=R(88);E.innerHTML=Array.from({length:170},()=>`<circle cx="${(r()*1600).toFixed()}" cy="${(r()*400).toFixed()}" r="${(.7+r()*1.6).toFixed(1)}" fill="#fff" opacity="${(.2+r()*.6).toFixed(2)}"/>`).join('')};
// --- le Maxime de profil, d'après ses plans (24 carreaux de long, 4 de haut, nez à droite)
const maxime=(X,Y,s)=>{const P=l=>l.map(([x,y])=>(X-x*s).toFixed(1)+','+(Y-y*s).toFixed(1)).join(' '),f=(c,...l)=>`<polygon points="${P(l)}" fill="${c}" stroke="${c}" stroke-width=".6"/>`,t=(c,w,o,...l)=>`<polyline points="${P(l)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" opacity="${o}"/>`;
return f('#ffe2b0',[23.6,.8],[24.35,.6],[24.35,-.6],[23.6,-.8])
+f('#5d6c80',[1.55,2],[20.05,2],[24,1],[11,.5],[9,.5],[4,1.3],[1,1.3])
+f('#76879c',[.25,1],[1.55,2],[1,1.3])
+f('#3f4c5e',[4,1.3],[9,.5],[9,-.5],[4,-1.3])
+f('#4b596c',[1,1.3],[4,1.3],[4,-1.3],[1,-1.3])
+f('#61728a',[0,0],[.25,1],[1,1.3],[1,-1.3],[.25,-1])
+f('#364252',[9,.5],[11,.5],[11,-.5],[9,-.5])
+f('#2c3746',[11,.5],[24,1],[24,-1],[11,-.5])
+f('#1a222e',[1.55,-2],[20.05,-2],[24,-1],[11,-.5],[9,-.5],[4,-1.3],[1,-1.3],[.25,-1])
+t('#93a5ba',1,.55,[.25,1],[1,1.3],[4,1.3],[9,.5],[11,.5],[24,1])
+t('#6d7f95',1,.4,[.25,-1],[1,-1.3],[4,-1.3],[9,-.5],[11,-.5],[24,-1])
+t('#93a5ba',1,.35,[1,1.3],[1,-1.3])+t('#93a5ba',1,.35,[4,1.3],[4,-1.3])
+t('#d5e2ee',1.6,.95,[0,0],[.25,1],[1.55,2],[20.05,2],[24,1])
+f('#ffd9a0',[.42,.75],[1,.98],[1,.5],[.36,.36])+f('#ffd9a0',[1.18,1],[2.7,1],[2.7,.52],[1.18,.52])};
D.espace=E=>{const r=R(41);E.innerHTML=`<defs><radialGradient id="u1" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#2f6f8f"/><stop offset=".35" stop-color="#123a55"/><stop offset="1" stop-color="#050a14"/></radialGradient><linearGradient id="u2"><stop offset="0" stop-color="#ffc27a" stop-opacity="0"/><stop offset="1" stop-color="#ffd9a0"/></linearGradient></defs>`+B(0,0,1600,1000,'#050812')+Array.from({length:260},()=>`<circle cx="${(r()*1600).toFixed()}" cy="${(r()*860).toFixed()}" r="${(.6+r()*1.9).toFixed(1)}" fill="${r()<.15?'#ffd9a0':'#fff'}" opacity="${(.2+r()*.8).toFixed(2)}"/>`).join('')+
`<circle cx="800" cy="1500" r="790" fill="#7fc9e6" opacity=".10"/><circle cx="800" cy="1500" r="762" fill="#7fc9e6" opacity=".25"/><circle cx="800" cy="1500" r="745" fill="url(#u1)"/><g class="fl"><rect x="330" y="579" width="312" height="16" fill="url(#u2)" opacity=".55"/><rect x="430" y="583" width="212" height="8" fill="url(#u2)"/>`+maxime(975,587,14)+'</g>'};
// --- la frise du vase : tous les rendez-vous de l'année en cortège
D.frise=c=>{const g=c.getContext('2d'),N='#1d110b',O='#cf6a2e',CR='#f3dcae',TAU=Math.PI*2,V=62;const mod=(a,b)=>(a%b+b)%b;
const F=(d,f=N)=>{g.fillStyle=f;g.fill(new Path2D(d))},T=(d,w=3,k=O)=>{g.strokeStyle=k;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(new Path2D(d))},ro=(x,y,r,f=N)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const li=(p,w,k=N)=>{g.strokeStyle=k;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const genou=(ax,ay,bx,by,l)=>{const dx=bx-ax,dy=by-ay,n=Math.hypot(dx,dy)||1,d=Math.min(l*2-.2,n),h=Math.sqrt(l*l-d*d/4);return[ax+dx/2+dy/n*h,ay+dy/2-dx/n*h]};
const PAS=112;
const jambe=q=>{q=mod(q,1);let x,y=0;if(q<.5)x=PAS*(.5-q*2);else{const u=(q-.5)*2;x=PAS*(-.5+u*u*(3-2*u));y=-Math.sin(Math.PI*u)*26}const h=[0,-148],f=[x-4,y-14],k=genou(...h,...f,71);li([h,k],33);li([k,f],21);F(`M${x-16} ${y-20}L${x-14} ${y}H${x+30}Q${x+28} ${y-12} ${x+6} ${y-20}Z`);T(`M${k[0]-7} ${k[1]+4}q8 7 15 0`,2.4);T(`M${x-13} ${y-26}l19 2M${x-14} ${y-36}l18 1`,2.4)};
const bras=(p,w=19)=>{li(p,w+5,O);li(p,w)};
const corps=(p,o)=>{const b=5*Math.cos(p*TAU*2);jambe(p+.5);g.save();g.translate(0,b);if(o.dos)o.dos(p);g.restore();jambe(p);g.save();g.translate(0,b);
F('M-31 -150L-44 -104Q0 -88 46 -108L31 -150L36 -238Q0 -262 -34 -238Z');T('M-31 -158H31M-31 -150H31',2.6);T('M-30 -142L-36 -106M-14 -142L-17 -100M4 -142L5 -98M20 -142L28 -102',2.4);T('M-20 -238Q-8 -196 -14 -164M6 -246Q14 -200 8 -164',2.4);T('M-42 -112Q0 -96 44 -114',2.4);
F('M-14 -238V-268H14V-238Z');F('M-28 -292Q-26 -326 6 -326Q30 -324 31 -304L43 -286Q40 -281 32 -281L33 -272Q32 -262 20 -262H-8Q-28 -266 -28 -292Z');
if(o.barbe!==0)F('M4 -268Q30 -262 32 -276L36 -250Q22 -234 4 -254Z');T('M12 -296Q20 -303 27 -296Q20 -291 12 -296',2.4);ro(20,-296.5,2.2,O);T('M10 -306Q20 -312 29 -306',2.4);T('M24 -274H33',2.2);
if(o.tete)o.tete(p);if(o.av)o.av(p);g.restore()};
const couronne=()=>{T('M-28 -300Q0 -318 31 -309',3,CR);for(let i=0;i<5;i++){const x=-22+i*11,y=-306-Math.sin(i/4*Math.PI)*8;F(`M${x} ${y}q-8 -9 -1 -16q9 6 1 16Z`,CR)}};
const cheveux=()=>{F('M-30 -286Q-40 -318 -12 -330Q20 -338 32 -308Q10 -312 -4 -300Q-8 -280 -20 -270Q-32 -274 -30 -286Z');T('M-24 -314q8 -8 16 -8M-28 -300q8 -8 18 -10M-26 -286q6 -6 12 -8',2.2)};
const GENS=[
// Apocalypse et 500 points
[270,{barbe:0,tete:()=>{F('M-30 -262V-300Q-28 -332 4 -334Q34 -330 35 -304L38 -262L22 -256L18 -284L8 -286L6 -256Z');T('M8 -286L30 -296',3);T('M-26 -270Q-30 -318 4 -326',2.4);F('M-50 -262Q-62 -350 -6 -374Q40 -376 46 -344Q20 -352 0 -338Q-34 -322 -34 -262Z',CR);T('M-46 -290L-34 -288M-44 -318L-30 -308M-30 -346L-18 -330M-4 -364L0 -346M22 -366L20 -350',2.4,N)},dos:()=>{li([[86,-10],[40,-392]],7);F('M40 -392L30 -372L44 -430L56 -376Z',CR);bras([[14,-226],[50,-206],[62,-196]])},av:()=>{ro(-4,-186,60,O);ro(-4,-186,56);ro(-4,-186,45,CR);ro(-4,-186,41);F('M-34 -168L-10 -216L2 -196L12 -208L28 -168Z',CR)}}],
// estaminet
[250,{tete:couronne,dos:p=>{bras([[-10,-226],[-46,-196],[-30,-164]])},av:p=>{const l=6*Math.sin(p*TAU);bras([[10,-226],[56,-232],[74,-280+l]]);g.save();g.translate(80,-290+l);g.rotate(.12);F('M-22 24L-19 -32H21L24 24Z',CR);T('M24 -20Q46 -20 44 0Q42 16 24 12',8,CR);T('M-20 12H22M-19 -20H20',3,N);F('M-24 -30Q-32 -52 -10 -52Q0 -68 14 -54Q34 -56 26 -30Z','#fff6e0');g.restore();for(let i=0;i<3;i++){const u=mod(p+i/3,1);ro(66+i*14,-352-u*26,5*(1-u),'#fff6e0')}}}],
// Saumur
[430,'char'],
// modélisme
[280,{tete:()=>{cheveux();T('M-30 -308Q0 -322 32 -314',5,CR)},dos:()=>{g.save();g.translate(-8,-214);g.rotate(-.62);li([[-20,0],[196,0]],11);F('M-16 -13H-58V13H-16Z',CR);F('M-58 -14Q-104 -16 -128 6Q-96 16 -58 14Z');T('M-68 -6L-108 2M-66 4L-104 6',2.4);T('M-48 -13V13M-28 -13V13',3,N);g.restore();bras([[-8,-226],[34,-186],[52,-216]],17)},av:()=>{bras([[8,-222],[44,-190],[88,-206]]);F('M70 -214H108V-206H70Z',CR);F('M80 -214L78 -240H100L98 -214ZM76 -240L74 -262H104L102 -240ZM82 -262Q82 -280 89 -280Q97 -280 96 -262Z',CR);T('M84 -270H95',2.6,N);T('M106 -238V-286',4,CR)}}],
// 25 bosses
[270,{dos:p=>{const s=Math.sin(p*TAU);bras([[10,-222],[42,-196],[66-14*s,-192]],16);li([[66-14*s,-214],[78-34*s,-4]],6);F('M-38 -246H-74Q-88 -240 -88 -196Q-88 -156 -74 -154H-36Z',CR);T('M-86 -204H-38M-66 -204V-178H-54V-204',3,N);F('M-86 -270H-40Q-32 -258 -40 -248H-86Q-94 -258 -86 -270Z',CR);T('M-74 -270V-248M-52 -270V-248',3,N)},tete:()=>{F('M-34 -306Q-30 -342 4 -340Q34 -338 34 -310H62Q58 -300 30 -300H-34Z',CR);T('M-33 -312H34',4,N)},av:p=>{const s=Math.sin(p*TAU+Math.PI);T('M-22 -240Q-6 -200 -30 -166',7,CR);bras([[-4,-224],[26,-194],[58-14*s,-194]]);li([[58-14*s,-216],[72-34*s,-2]],6)}}],
// jeux vidéo, chacun avec sa manette
[250,{tete:()=>{cheveux();T('M-18 -326Q2 -352 20 -326',8,CR);F('M-20 -312Q-20 -326 -6 -326Q8 -326 8 -308Q8 -288 -6 -288Q-20 -290 -20 -312Z',CR);ro(-6,-307,7);T('M-2 -290Q8 -268 28 -268',4,CR)},dos:()=>bras([[14,-222],[44,-186],[78,-196]],17),av:p=>{const s=2.5*Math.sin(p*TAU*3);bras([[-4,-222],[24,-176],[66,-188]]);g.save();g.translate(84,-198+s);g.rotate(-.16);F('M-30 -16Q0 -24 30 -16Q46 6 38 22Q28 28 18 10H-18Q-28 28 -38 22Q-46 6 -30 -16Z',CR);T('M-24 -4H-10M-17 -11V3',4,N);ro(14,-1,3.4);ro(23,-8,3.4);g.restore();T('M58 -194Q20 -120 -40 -146Q-76 -160 -96 -120',3,CR)}}],
// celui qui raconte et lance les dés
[290,{tete:()=>{couronne();F('M2 -268Q30 -262 32 -276L42 -216Q30 -196 10 -222Z');T('M14 -254Q22 -238 26 -216M24 -258Q30 -244 34 -222',2.2)},dos:()=>bras([[-10,-224],[-44,-198],[-40,-164]]),av:p=>{const u=mod(p*1,1),h=Math.sin(Math.PI*u)*58;bras([[8,-222],[48,-196],[86,-204]]);g.save();g.translate(90,-238-h);g.rotate(u*TAU);F('M-24 -18Q-24 -24 -18 -24H18Q24 -24 24 -18V18Q24 24 18 24H-18Q-24 24 -24 18Z',CR);for(const[a,b]of[[-11,-11],[11,-11],[0,0],[-11,11],[11,11]])ro(a,b,4);g.restore()}}]];
const L=GENS.reduce((a,b)=>a+b[0],0);
const char=t=>{const b=Math.abs(Math.sin(t*9))*2.5;F('M-168 -46L-140 -88H132L170 -50L138 0H-134Z');T('M-156 -46L-134 -78H126L156 -50L132 -10H-128Z',3);for(let i=0;i<5;i++){const x=-104+i*52;ro(x,-36,24,O);ro(x,-36,21);g.save();g.translate(x,-36);g.rotate(t*V/22);T('M-17 0H17M0 -17V17M-12 -12L12 12M12 -12L-12 12',2.6);g.restore()}
g.save();g.translate(0,-b);F('M-162 -94L-134 -134H112L168 -94Z');T('M-140 -104H140',3);T('M-116 -118q8 -10 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0',3,CR);F('M60 -176H214V-158H60ZM208 -184H236V-150H208Z');T('M208 -180V-154',3);F('M-86 -138L-70 -196H50L82 -166L72 -138Z');T('M-62 -186H46M-76 -148H66',2.6);ro(-10,-166,16,CR);F('M-20 -160L-10 -178L0 -160Z');
F('M-52 -196V-226Q-32 -238 -12 -226V-196Z');F('M-56 -228V-262Q-54 -290 -30 -290Q-6 -288 -6 -264L-3 -230L-14 -226L-18 -248L-26 -250L-28 -226Z');T('M-24 -250L-8 -258',3);F('M-74 -232Q-84 -308 -34 -326Q2 -326 4 -300Q-18 -306 -34 -294Q-60 -280 -60 -232Z',CR);T('M-70 -258L-60 -256M-66 -284L-54 -276M-48 -308L-42 -296M-22 -320L-20 -304',2.4,N);bras([[-22,-214],[16,-224],[44,-256]],14);g.restore()};
// grecque : le motif en méandre
const grecque=(y,h,d,W)=>{const m=h*1.15;g.fillStyle=N;g.fillRect(0,y,W,h);g.strokeStyle=O;g.lineWidth=h*.1;g.lineJoin='miter';g.lineCap='butt';const a=h*.17,z=h-a,k=(z-a)/4;g.beginPath();for(let x=-mod(d,m)-m;x<W+m;x+=m){g.moveTo(x,y+z);g.lineTo(x,y+a);g.lineTo(x+m*.76,y+a);g.lineTo(x+m*.76,y+a+k*3);g.lineTo(x+m*.27,y+a+k*3);g.lineTo(x+m*.27,y+a+k*1.55);g.lineTo(x+m*.5,y+a+k*1.55)}g.stroke();g.beginPath();g.moveTo(0,y+z);g.lineTo(W,y+z);g.stroke()};
const pose=t=>{const d=Math.min(2,devicePixelRatio||1),W=c.clientWidth,H=c.clientHeight;if(c.width!=Math.round(W*d)||c.height!=Math.round(H*d)){c.width=Math.round(W*d);c.height=Math.round(H*d)}g.setTransform(d,0,0,d,0,0);g.fillStyle=O;g.fillRect(0,0,W,H);
const s=Math.min(H*.42/440,Math.max(.6,W/1900)),b=Math.max(26,46*s),y0=H-b;grecque(0,b,-t*14,W);grecque(y0,b,t*V*s,W);const yf=y0-7;g.fillStyle=N;g.fillRect(0,yf-2,W,3);
g.save();g.translate(0,yf-2);g.scale(s,s);const vue=W/s,av=mod(t*V+vue*.12,L);
let x=0;GENS.forEach(([w,o],i)=>{for(let e=-2;e<3;e++){const X=vue/2+ (x+w/2-L/2)+av+e*L;if(X>-330&&X<vue+330){g.save();g.translate(X,0);o=='char'?char(t):corps(mod(t*V/(PAS*2)+i*.37,1),o);g.restore()}}x+=w});g.restore()};
c.pose=pose;let on=0,t0=0,dep=0;addEventListener('resize',()=>pose(dep));pose(0);if(calme)return;const b=t=>{if(!on)return;requestAnimationFrame(b);const e=t-t0;if(e<15)return;t0=t;if(e<400)dep+=e/1000;pose(dep)};new IntersectionObserver(([x])=>{const w=on;on=x.isIntersecting;if(on&&!w)requestAnimationFrame(b)}).observe(c)};
document.querySelectorAll('[data-d]').forEach(e=>{try{D[e.dataset.d](e)}catch(x){console.error(e.dataset.d,x)}});
