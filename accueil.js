/* Accueil : l'intérieur de la fenêtre ovale, animé sous l'image. Rayons, nuages et cyprès bougent, le reste est fixe. */
(function(){
const lisse=(p,ferme,n=14)=>{const o=[],N=p.length,q=i=>ferme?p[(i+N)%N]:p[Math.max(0,Math.min(N-1,i))];for(let i=0;i<(ferme?N:N-1);i++)for(let k=0;k<n;k++){const t=k/n,a=q(i-1),b=q(i),c=q(i+1),d=q(i+2);o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}if(!ferme)o.push(p[N-1]);return o};
const poly=(c,p,k)=>{c.fillStyle=k;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fill()};
const rond=(c,x,y,r,k)=>{c.fillStyle=k;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const trace=(c,p,w,k,f=false)=>{c.strokeStyle=k;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();p.forEach((a,i)=>i?c.lineTo(...a):c.moveTo(...a));if(f)c.closePath();c.stroke()};
const clip=(c,p,f)=>{c.save();c.beginPath();p.forEach((a,i)=>i?c.lineTo(...a):c.moveTo(...a));c.closePath();c.clip();f();c.restore()};
const cimeP=(X,A,B,w,o=0)=>lisse([[-1.25,.0],[-.95,.10],[-.72,.32],[-.55,.38],[-.38,.62],[-.24,.74],[-.10,.93],[0,1],[.09,.90],[.20,.70],[.36,.60],[.50,.38],[.70,.28],[.95,.08],[1.25,0]].map(([a,b])=>[X+a*w,B-b*(B-A)]),false,8);
const bzp=(P,n=22)=>{const o=[P[0]];for(let i=0;i+3<P.length;i+=3)for(let k=1;k<=n;k++){const t=k/n,m=1-t,[a,b,c,d]=P.slice(i,i+4);o.push([0,1].map(j=>m*m*m*a[j]+3*m*m*t*b[j]+3*m*t*t*c[j]+t*t*t*d[j]))}return o};
const volu=(p,r,s,tours=1.55)=>{const n=p.length,a=Math.atan2(p[n-1][1]-p[n-2][1],p[n-1][0]-p[n-2][0]),cx=p[n-1][0]-Math.sin(a)*r*s,cy=p[n-1][1]+Math.cos(a)*r*s,a0=Math.atan2(p[n-1][1]-cy,p[n-1][0]-cx),o=[...p];for(let i=1;i<=46;i++){const t=i/46,b=a0+s*t*tours*6.283,q=r*Math.pow(1-t*.86,1.05);o.push([cx+Math.cos(b)*q,cy+Math.sin(b)*q])}return o};
const ruban=(c,p,w,k,b,o={})=>{const n=p.length-1,f=i=>{const t=i/n;return w*(o.f?o.f(t):.34+.66*Math.pow(Math.sin(Math.PI*Math.min(1,t*.92+.12)),.8))/2},dess=(e,q)=>{const G=[],D=[];for(let i=0;i<=n;i++){const a=p[Math.max(0,i-1)],z=p[Math.min(n,i+1)],l=Math.hypot(z[0]-a[0],z[1]-a[1])||1,nx=-(z[1]-a[1])/l,ny=(z[0]-a[0])/l,r=f(i)+e;G.push([p[i][0]+nx*r,p[i][1]+ny*r]);D.push([p[i][0]-nx*r,p[i][1]-ny*r])}poly(c,[...G,...D.reverse()],q);rond(c,...p[0],f(0)+e,q);rond(c,...p[n],f(n)+e,q)};if(b)dess(b[1],b[0]);dess(0,k)};
const vrille=(c,P,r,s,w,k,b,t)=>ruban(c,volu(bzp(P),r,s,t),w,k,b);
const N='#17382f',V=['#1f5a48','#3f8068','#7fae7f'],o={M:['#fff3d8'],TC:'#c9553a',ciel:['#3f9aa8','#8fcabc','#ffeeb4','#ffc070'],sol:'#fff8d8',sol2:'#ffd46a',nue:'#fff3d8',mt:['#e07a4a','#c9553a','#a83f30'],mt2:['#7fae9a','#5f9484'],neige:'#fff8e4'};
const DUREE=8,sin=(t,n,d=0)=>Math.sin(6.28318*(t*n/DUREE+d));
const geo=(W,H,P)=>({u:P?W/390:W/1440,X:P?W*.5:W*.725,a:P?W*.268:W*.128,b:P?H*.158:H*.255,by:P?H*.446:H*.485});
// ciel et rayons : ils oscillent autour du soleil, leur lumière ondule
function ciel(c,g,t){const{u,X,a,b,by}=g,sy=by-b*.34,G=c.createLinearGradient(0,by-b,0,by+b*.7);o.ciel.forEach((k,i)=>G.addColorStop(i/3,k));c.fillStyle=G;c.fillRect(X-a*1.1,by-b*1.1,a*2.2,b*2.2);
 const R=Math.max(a,b)*3,d=.085*sin(t,1);for(let i=0;i<24;i++){const q=i*Math.PI/12+.13+d+.018*sin(t,2,i*.21),q2=(i+1)*Math.PI/12+.13+d+.018*sin(t,2,(i+1)*.21);if(i%2)poly(c,[[X,sy],[X+Math.cos(q)*R,sy+Math.sin(q)*R],[X+Math.cos(q2)*R,sy+Math.sin(q2)*R]],'rgba(255,255,255,'+(.235+.11*sin(t,1,i/8)).toFixed(3)+')');trace(c,[[X,sy],[X+Math.cos(q)*R,sy+Math.sin(q)*R]],1.2*u,N)}
 for(const[k,z]of[[.52,o.sol2],[.40,o.sol]]){rond(c,X,sy,a*k+1.6*u,N);rond(c,X,sy,a*k,z)}}
// nuages : ils glissent et leurs volutes respirent
function nuages(c,g,t){const{u,X,a,b,by}=g;for(const[e,yy,s]of[[-1,.02,1],[1,-.16,.85]])for(let i=0;i<3;i++){const d=a*(.08*sin(t,1,.12*i+(e>0?.3:0))+.012*sin(t,2,.2*i)),x0=X+e*a*1.05,y0=by+b*(yy+i*.075),h=1.6*u*sin(t,1,.25+.17*i);vrille(c,[[x0,y0],[x0-e*a*.18*s+d*.5,y0+4*u+h],[x0-e*a*(.24+.07*i)*s+d,y0-9*u-h],[x0-e*a*(.36+.08*i)*s+d,y0-3*u]],a*.062*s*(1+.07*sin(t,1,.4+.2*i)),e,a*.045,o.nue,[N,1*u],1.2)}}
// montagnes, sentier, colline et temple : dessinés une seule fois
function relief(c,g){const{u,X,a,b,by}=g;
  const m=(x,A,B,w,K,n)=>{const p=cimeP(x,A,B,w),Q=[...p,[x+w*1.3,B+b],[x-w*1.3,B+b]];poly(c,Q,K[0]);clip(c,Q,()=>{for(let i=1;i<n;i++){const l=p.map(([q,v],j)=>[x+(q-x)*(1-.015*i),v+(B-A)*i/n*1.05+Math.sin(j*.13+i*1.1)*4*u]);poly(c,[...l,[x+w*1.3,B+b],[x-w*1.3,B+b]],K[i%K.length]);trace(c,l,1.2*u,N)}});trace(c,p,2.6*u,N);return p};
  m(X-a*.80,by-b*.02,by+b*.7,a*.66,o.mt2,5);m(X+a*.82,by+b*.08,by+b*.7,a*.62,o.mt2,5);m(X,by-b*.44,by+b*.78,a*.98,o.mt,8);
  {const p=cimeP(X,by-b*.44,by+b*.78,a*.98).filter(q=>q[1]<by-b*.17);const l=[...p,[X+a*.16,by-b*.10],[X+a*.08,by-b*.17],[X+a*.01,by-b*.04],[X-a*.08,by-b*.15],[X-a*.17,by-b*.08]];poly(c,l,o.neige);trace(c,l,1.8*u,N,true)}
  const h2=lisse([[X-a*1.2,by+b*.42],[X-a*.55,by+b*.40],[X-a*.05,by+b*.62],[X+a*.40,by+b*.50],[X+a*1.2,by+b*.55]]),Q2=[...h2,[X+a*1.2,by+b*1.2],[X-a*1.2,by+b*1.2]];ruban(c,bzp([[X+a*.02,by+b*.70],[X+a*.40,by+b*.48],[X+a*.40,by+b*.36],[X+a*.08,by+b*.30],[X-a*.22,by+b*.24],[X-a*.14,by+b*.12],[X+a*.06,by+b*.10],[X+a*.16,by+b*.08],[X+a*.08,by-b*.02],[X+a*.02,by-b*.06]]),a*.075,o.neige,[N,1*u],{f:t=>1-.72*t});poly(c,Q2,V[1]);clip(c,Q2,()=>{for(let i=1;i<6;i++)trace(c,h2.map(([q,v],j)=>[q,v+i*b*.075+Math.sin(j*.2+i)*3*u]),1.3*u,V[2])});trace(c,h2,2.4*u,N);
  const T=(x,y,s)=>{c.fillStyle=o.M[0];c.strokeStyle=N;c.lineWidth=1.3*u;for(let i=0;i<5;i++){c.beginPath();c.rect(x-s*.5+i*s*.235,y-s*.50,s*.085,s*.50);c.fill();c.stroke()}for(const[w,yy,hh]of[[.62,0,.07],[.58,-.60,.10]]){c.beginPath();c.rect(x-s*w,y+yy*s,2*s*w,hh*s);c.fill();c.stroke()}c.beginPath();c.moveTo(x-s*.62,y-s*.60);c.lineTo(x,y-s*.86);c.lineTo(x+s*.62,y-s*.60);c.closePath();c.fillStyle=o.TC;c.fill();c.stroke()};T(X-a*.52,by+b*.395,a*.33);}
// cyprès : le pied tient, la cime plie contre le vent
function cypres(c,g,t){const{u,X,a,b,by}=g;[[-.86,.30],[.62,.34],[.78,.26]].forEach(([q,s],i)=>{const x=X+a*q,y=by+b*.52,h=b*s*1.2,f=h*(.045+.095*sin(t,1,-.13*i)+.022*sin(t,3,.2*i)),v=([m,n])=>[m+f*Math.pow(Math.max(0,(y-n)/h),1.7),n],p=lisse([[x,y-h],[x+h*.075,y-h*.8],[x+h*.10,y-h*.6],[x+h*.125,y-h*.40],[x+h*.12,y-h*.25],[x,y],[x-h*.12,y-h*.25],[x-h*.125,y-h*.40],[x-h*.10,y-h*.6],[x-h*.075,y-h*.8]].map(v),true);poly(c,p,V[0]);trace(c,p,1.3*u,N,true)})}
const im=document.getElementById('accueil'),cv=document.getElementById('fenetre'),c=cv.getContext('2d');let g,z,ox,oy,fixe,vu=true,der=0;
function pose(){if(!im.naturalWidth)return;const bw=im.clientWidth,bh=im.clientHeight,nw=im.naturalWidth,nh=im.naturalHeight,P=nw<nh*1.12,W=P?390:810*nw/nh,H=P?390*nh/nw:810,k=Math.max(bw/W,bh/H),r=Math.min(2,devicePixelRatio||1);g=geo(W,H,P);const m=3*g.u,x=g.X-g.a-m,y=g.by-g.b-m,w=2*(g.a+m),h=2*(g.b+m);
 cv.style.left=(bw-W*k)/2+x*k+'px';cv.style.top=(bh-H*k)/2+y*k+'px';cv.style.width=w*k+'px';cv.style.height=h*k+'px';cv.width=Math.round(w*k*r);cv.height=Math.round(h*k*r);z=k*r;ox=x;oy=y;
 fixe=document.createElement('canvas');fixe.width=cv.width;fixe.height=cv.height;const f=fixe.getContext('2d');f.setTransform(z,0,0,z,-ox*z,-oy*z);relief(f,g);dessin(0)}
function dessin(t){c.setTransform(z,0,0,z,-ox*z,-oy*z);ciel(c,g,t);nuages(c,g,t);c.setTransform(1,0,0,1,0,0);c.drawImage(fixe,0,0);c.setTransform(z,0,0,z,-ox*z,-oy*z);cypres(c,g,t)}
im.addEventListener('load',pose);if(im.complete)pose();addEventListener('resize',pose);
window.__fenetre=dessin;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){if('IntersectionObserver'in window)new IntersectionObserver(e=>{vu=e[e.length-1].isIntersecting}).observe(cv);
 (function b(n){requestAnimationFrame(b);if(!vu||!g||window.__fige||n-der<30)return;der=n;dessin(n/1000%DUREE)})(0)}
})();
