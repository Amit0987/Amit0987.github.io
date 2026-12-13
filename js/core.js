const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* returns the link only if it is http(s), mailto, tel or a relative path; otherwise '' (blocks javascript:, data:, vbscript: ...) */
const safeUrl=u=>{const s=String(u==null?'':u).trim(),t=s.replace(/[\u0000-\u001f\u007f\s]+/g,'');if(/^[a-z][a-z0-9+.\-]*:/i.test(t))return /^(https?|mailto|tel):/i.test(t)?s:'';return t[0]==='\\'?'':s};
/* js/core.js - loaded FIRST on every page.
   1. esc() / safeUrl()  : escape text, accept only safe links
   2. Toast              : success|error|info|warn messages
   3. showError()        : in-page error / empty-state card
   4. Global error catcher: runtime errors, missing files, blocked content, failed promises - all shown as toasts
   Toast notifications (global): Toast.success|error|info|warn(message)
   Auto-dismiss with progress bar, close button, pauses on hover/focus, de-duplicates, max 4 at once.
   Errors use role="alert". Injects its own tiny CSS on first use (no extra request). */
const Toast=(()=>{
 const MAX=4,TIME={success:4000,info:4500,warn:6000,error:8000},ICON={success:'✓',error:'!',info:'i',warn:'▲'},live=new Map();let host;
 const css='.toasts{position:fixed;z-index:1000;top:max(14px,env(safe-area-inset-top));left:12px;right:12px;display:grid;gap:10px;justify-items:end;pointer-events:none;font:500 14px/1.4 Poppins,system-ui,sans-serif}@media(min-width:640px){.toasts{left:auto;right:20px;width:380px}}'
 +'.toast{pointer-events:auto;position:relative;width:100%;display:grid;grid-template-columns:auto 1fr auto auto;gap:10px;align-items:center;padding:12px 6px 14px 12px;background:#16132B;color:#fff;border-radius:14px;box-shadow:0 14px 40px rgba(0,0,0,.28);overflow:hidden;animation:tin .25s ease-out}.toast.out{opacity:0;transform:translateX(14px);transition:.18s}'
 +'.toast i{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#00C46A;color:#16132B;font:700 13px Poppins,sans-serif;font-style:normal}.toast.error i{background:#ff9b8f}.toast.warn i{background:#ffd479}.toast.info i{background:#b9d6ff}'
 +'.toast p{margin:0;overflow-wrap:anywhere;color:#fff;font-size:14px}.toast b{font-size:12px;background:rgba(255,255,255,.18);border-radius:99px;padding:2px 8px}'
 +'.toast button{width:44px;height:44px;margin:-9px 0;border:0;border-radius:10px;background:none;color:#fff;font-size:22px;cursor:pointer}.toast button:hover{background:rgba(255,255,255,.14)}'
 +'.toast s{position:absolute;left:0;bottom:0;height:4px;width:100%;background:#00C46A;transform-origin:0 0;animation:tbar linear forwards}.toast.error s{background:#ff9b8f}.toast.warn s{background:#ffd479}.toast.info s{background:#b9d6ff}'
 +'@keyframes tin{from{opacity:0;transform:translateY(-8px)}}@keyframes tbar{to{transform:scaleX(0)}}@media(prefers-reduced-motion:reduce){.toast,.toast s{animation-duration:.001ms!important}}';
 function drop(r){if(!r.el.isConnected)return;clearTimeout(r.t);live.delete(r.key);r.el.classList.add('out');setTimeout(()=>r.el.remove(),180)}
 function arm(r,ms){clearTimeout(r.t);r.left=ms;r.at=Date.now();r.t=setTimeout(()=>drop(r),ms);const s=r.el.querySelector('s');s.style.animation='none';s.offsetWidth;s.style.animation='';s.style.animationDuration=ms+'ms';s.style.animationPlayState='running'}
 function show(type,msg,ms){
  if(!host){const st=document.createElement('style');st.textContent=css;document.head.append(st);host=document.createElement('div');host.className='toasts';host.setAttribute('aria-label','Notifications');document.body.append(host)}
  msg=String(msg==null?'':msg);ms=ms||TIME[type];const key=type+'|'+msg,d=live.get(key);
  if(d){d.n++;const c=d.el.querySelector('b');c.textContent='×'+d.n;c.hidden=false;arm(d,ms);return}
  while(live.size>=MAX)drop(live.values().next().value);
  const el=document.createElement('div');el.className='toast '+type;el.setAttribute('role',type==='error'?'alert':'status');
  el.innerHTML='<i aria-hidden="true"></i><p></p><b hidden></b><button type="button" aria-label="Dismiss notification">×</button><s aria-hidden="true"></s>';
  el.querySelector('i').textContent=ICON[type];el.querySelector('p').textContent=msg;
  const r={key,el,n:1,t:0,left:ms,at:0};live.set(key,r);
  el.querySelector('button').onclick=()=>drop(r);
  const stop=()=>{clearTimeout(r.t);r.left-=Date.now()-r.at;el.querySelector('s').style.animationPlayState='paused'},go=()=>{r.at=Date.now();r.t=setTimeout(()=>drop(r),Math.max(r.left,800));el.querySelector('s').style.animationPlayState='running'};
  el.onmouseenter=stop;el.onmouseleave=go;el.onfocusin=stop;el.onfocusout=go;host.append(el);arm(r,ms)}
 addEventListener('offline',()=>show('warn','You are offline. Some things may not work.'));
 addEventListener('online',()=>show('success','Back online.'));
 return{success:(m,t)=>show('success',m,t),error:(m,t)=>show('error',m,t),info:(m,t)=>show('info',m,t),warn:(m,t)=>show('warn',m,t)}})();

/* In-page message card (same look as the site). o = {kind:'error'|'info', title, text, actions:[{label,href|onClick,ghost}]} */
function showError(box,o){const info=o.kind==='info';
 box.innerHTML='<div class="err-card'+(info?' info':'')+'" role="'+(info?'status':'alert')+'"><span class="err-ic" aria-hidden="true">'+(info?'i':'!')+'</span><div><h2>'+esc(o.title)+'</h2><p>'+esc(o.text)+'</p><div class="err-act"></div></div></div>';
 const bar=box.querySelector('.err-act');
 (o.actions||[]).forEach(a=>{const el=document.createElement(a.href?'a':'button');el.className='btn'+(a.ghost?' ghost':'');el.textContent=a.label;if(a.href)el.href=a.href;else{el.type='button';el.onclick=a.onClick}bar.append(el)})}

/* Global error catcher: nothing fails silently. */
(()=>{
 const base=location.href.slice(0,location.href.lastIndexOf('/')+1),
  same=u=>{try{return new URL(u,location.href).origin===location.origin}catch(e){return false}},
  rel=u=>{try{const x=new URL(u,location.href);return x.href.startsWith(base)?x.href.slice(base.length).replace(/[?#].*$/,''):x.pathname}catch(e){return String(u)}};
 addEventListener('error',e=>{
  const t=e.target;
  if(t&&t!==window&&t.tagName){ /* a file failed to load */
   const url=t.currentSrc||t.src||t.href;if(!url||!same(url))return;const n=rel(url),g=t.tagName;
   if(g==='SCRIPT')return Toast.error(/^data\//.test(n)?'Could not load '+n+'. The file is missing or cannot be read.':'Could not load the script '+n+'.');
   if(g==='LINK')return Toast.error('Could not load the stylesheet '+n+'. The page may look wrong.');
   if(g==='IMG')return Toast.warn('Image not found: '+n);
   if(g==='VIDEO'||g==='SOURCE'||g==='AUDIO')return Toast.warn('Video could not be loaded: '+n);
   return}
  const m=String(e.message||'').replace(/^Uncaught /,'');if(!m||/ResizeObserver loop/i.test(m))return;
  if(m==='Script error.')return Toast.error('A script from another website failed to run.');
  const f=e.filename&&same(e.filename)?rel(e.filename):'',cs=window.__cs;
  if(cs&&e.lineno&&(!f||/\.html?$/.test(f)||f===rel(location.href))){ /* a script that belongs to the page content */
   const src=cs.text.split('\n'),show=n=>'line '+n+': '+(src[n-1]||'').trim().slice(0,110),
    seen=[e.lineno],stack=String(e.error&&e.error.stack||'');
   /* the call trail: lines of THIS script that led to the error (for example the line that passed a missing element to a helper) */
   for(const r of stack.matchAll(/(?:<anonymous>|https?:[^\s()@]*?\.html?(?:\?[^\s():]*)?):(\d+):\d+/g)){const n=+r[1];if(n&&!seen.includes(n))seen.push(n)}
   const msg='A script in this page\'s content failed: '+m+(/null|undefined/.test(m)?' (an element the script looks for was not found on the page)':'')+'. Failed at '+show(seen[0])+(seen.length>1?'. Called from '+seen.slice(1,4).map(show).join(' <- '):'');
   console.error(msg,e.error);return Toast.error(msg,20000)}
  Toast.error((/^data\//.test(f)?'Problem in '+f+(e.lineno?' (line '+e.lineno+')':'')+': ':'Something went wrong: ')+m+(f&&!/^data\//.test(f)?' ('+f+(e.lineno?':'+e.lineno:'')+')':''))},true);
 addEventListener('unhandledrejection',e=>{const r=e.reason;if(r&&r.name==='AbortError')return;Toast.error('Something went wrong: '+(r&&r.message?r.message:String(r)))});
 addEventListener('securitypolicyviolation',e=>Toast.warn('Blocked for security: '+(e.blockedURI&&e.blockedURI!=='inline'?e.blockedURI:'inline '+e.effectiveDirective)+'. Only trusted sources are allowed on this site.'));
})();
