/* Shared on every page: nav pill, page transitions, cursor dot, scroll bar, background glow.
   Same behaviour as before, but: pointer/scroll work is batched with requestAnimationFrame,
   transitions are shorter, and they are skipped for visitors who prefer reduced motion. */
(()=>{
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,
 wipe=document.getElementById('wipe'),pill=document.getElementById('pill'),
 cur=document.querySelector('nav a[aria-current=page]'),
 box=()=>cur?{l:cur.offsetLeft,w:cur.offsetWidth}:null,
 place=b=>{if(b){pill.style.left=b.l+'px';pill.style.width=b.w+'px'}};
/* nav pill */
const now=box();pill.style.transition='none';place(now);pill.offsetWidth;pill.style.transition='';
addEventListener('resize',()=>place(box()));
document.fonts&&document.fonts.ready.then(()=>place(box()));
/* page transition: cover, then navigate; the new page reveals itself */
if(reduce)wipe.className='';else{wipe.className='out';setTimeout(()=>wipe.className='',340)}
addEventListener('pageshow',e=>{if(e.persisted)wipe.className=''});
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');
 if(!a)return;
 if(a.classList.contains('resume-download')&&window.Toast)Toast.success('Résumé download started');
 if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button||a.target||a.hasAttribute('download')||reduce)return;
 if(/^(mailto|tel):/.test(a.getAttribute('href'))||a.origin!==location.origin)return;
 if(a.pathname===location.pathname&&a.search===location.search)return;
 e.preventDefault();wipe.className='in';setTimeout(()=>{location.href=a.href},260)});
/* cursor dot + glow follow the pointer (one update per frame) */
const dot=document.getElementById('dot'),glow=document.createElement('div');glow.id='glow';document.body.prepend(glow);
const fine=matchMedia('(pointer:fine)').matches;let px=0,py=0,pend=false;
if(fine)addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;if(pend)return;pend=true;requestAnimationFrame(()=>{pend=false;dot.style.left=px+'px';dot.style.top=py+'px';glow.style.setProperty('--mx',px+'px');glow.style.setProperty('--my',py+'px')})},{passive:true});
document.addEventListener('pointerover',e=>dot.classList.toggle('big',!!e.target.closest('a,button')));
/* scroll progress bar (one update per frame) */
const bar=document.createElement('div');bar.id='bar';document.body.append(bar);
let tick=false;
addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;const d=document.documentElement;bar.style.transform=`scaleX(${scrollY/((d.scrollHeight-innerHeight)||1)})`})},{passive:true});
/* background orbs in every section */
document.querySelectorAll('.wrap:not(.hero)').forEach((w,i)=>{w.classList.add('fx','fx'+(i%3+1));w.insertAdjacentHTML('beforeend','<i class="orb o1"></i><i class="orb o2"></i><i class="orb o3"></i>')});

/* ---- parallax: every layer gets --sy (px) from its distance to the middle of the screen.
   CSS decides how each layer uses it (see "v3 theme layer"). One shared requestAnimationFrame loop,
   only for layers that are on screen. Off for "reduce motion"; softer on phones. ---- */
if(!reduce){
 const K=innerWidth<760?.55:1,P=[];
 const add=(sel,k,ref)=>document.querySelectorAll(sel).forEach((el,i)=>P.push({el,ref:ref&&el.closest(ref),k:typeof k==='function'?k(i):k,c:0,v:0,on:true}));
 const story=document.getElementById('story'),sbox=document.querySelector('.stagebox');
 let raf=0;
 const measure=()=>P.forEach(p=>{const r=(p.ref||p.el).getBoundingClientRect();p.c=r.top+scrollY+r.height/2-(p.ref?0:p.v)});
 const frame=()=>{raf=0;const mid=scrollY+innerHeight/2;
  for(const p of P){if(!p.on)continue;p.v=Math.max(-80,Math.min(80,(mid-p.c)*p.k*K));p.el.style.setProperty('--sy',p.v.toFixed(1)+'px')}
  if(story&&sbox){const r=story.getBoundingClientRect(),t=r.height-innerHeight;sbox.style.setProperty('--sp',(t>0?Math.min(1,Math.max(0,-r.top/t)):0).toFixed(3))}};
 const ask=()=>{if(!raf)raf=requestAnimationFrame(frame)};
 const init=()=>{P.length=0;
  add('.hx-card.d',-.1,'.hx-art');add('.hx-card.p',.07,'.hx-art');add('.hx-tag',i=>[.16,-.12,.1][i%3],'.hx-art');add('.hx-path',.05,'.hx-art');
  add('.orb.o1',.16);add('.orb.o2',-.12);add('.orb.o3',.2);add('.art',.07);
  const io=new IntersectionObserver(es=>es.forEach(e=>{P.forEach(x=>{if((x.ref||x.el)===e.target)x.on=e.isIntersecting});ask()}),{rootMargin:'120px'});
  new Set(P.map(p=>p.ref||p.el)).forEach(e=>io.observe(e));
  measure();ask()};
 addEventListener('scroll',ask,{passive:true});
 addEventListener('resize',()=>{measure();ask()});
 addEventListener('load',()=>setTimeout(init,200));
 (typeof siteReady!=='undefined'?siteReady:Promise.resolve()).then(()=>setTimeout(init,300)); /* cards are drawn from data, so measure after they exist */
}
/* ---- magnetic buttons: they lean toward the pointer (fine pointers only) ---- */
if(fine&&!reduce){let m=null;
 document.addEventListener('pointermove',e=>{const b=e.target.closest&&e.target.closest('.btn,.next .go,.sub a');
  if(m&&m!==b){m.style.translate='';m=null}
  if(!b)return;const r=b.getBoundingClientRect();m=b;b.style.translate=`${((e.clientX-r.left)/r.width-.5)*10}px ${((e.clientY-r.top)/r.height-.5)*8}px`},{passive:true});
 document.addEventListener('pointerleave',()=>{if(m){m.style.translate='';m=null}},true)}
})();
