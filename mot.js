// au toucher du mot grec : Akmè, sa traduction, puis ses synonymes
(function(){
const h=document.querySelector('.vase .h2');if(!h)return;
const M=['ἀκμή','Akmè','Le sommet','L’apogée','Le zénith','Le point culminant','La fleur de l’âge','Le faîte','La plénitude','Le summum'],CALME=matchMedia('(prefers-reduced-motion:reduce)').matches;
let n=0,occ=0;const s=document.createElement('span');s.textContent=M[0];s.style.cssText='display:inline-block;white-space:nowrap;transform-origin:50% 60%';h.textContent='';h.append(s);
h.setAttribute('role','button');h.tabIndex=0;h.setAttribute('aria-live','polite');h.style.cssText='cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none';
// la hauteur reste celle du mot grec : le texte dessous ne bouge pas
const taille=()=>{h.style.height='';s.style.fontSize='';if(!n)return;const g=s.textContent;s.textContent=M[0];const H=h.getBoundingClientRect().height;s.textContent=g;h.style.height=H+'px';const k=Math.min(1,h.clientWidth*.94/s.offsetWidth);s.style.fontSize=k*100+'%';s.style.lineHeight=H+'px'};
const change=()=>{n=(n+1)%M.length;s.textContent=M[n];s.style.lineHeight='';h.lang=n?(n==1?'grc-Latn':'fr'):'grc';taille()};
const va=()=>{if(CALME||!s.animate){change();return}if(occ)return;occ=1;s.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scaleX(.05)'}],{duration:150,easing:'ease-in',fill:'forwards'}).onfinish=a=>{change();a.target.cancel();occ=0;s.animate([{opacity:0,transform:'scaleX(.05)'},{opacity:1,transform:'scaleX(1.06)',offset:.7},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'})}};
h.addEventListener('click',va);h.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();va()}});addEventListener('resize',taille);
})();
