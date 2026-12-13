/* Work-detail page builder. Used by project.html AND by the admin live preview, so both look identical.
   Gives full freedom to custom HTML & CSS authored in the Admin panel. */
const PV={
 e:s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
 /* Heading and intro may contain HTML (<br>, <em>, <span class="hl">, <a>, <mark>...). Scripts, iframes and on* handlers are removed. */
 rich(h){const t=document.createElement('template');t.innerHTML=String(h==null?'':h);t.content.querySelectorAll('script,iframe,object,embed,link,meta,base,style,form,svg,math').forEach(n=>n.remove());
  t.content.querySelectorAll('*').forEach(n=>[...n.attributes].forEach(a=>{const k=a.name.toLowerCase();
   if(k.startsWith('on')||k==='srcdoc'||k==='formaction'||(k==='style'&&/expression|url\(/i.test(a.value))||(['href','src','xlink:href','action','poster','data'].includes(k)&&!safeUrl(a.value)))n.removeAttribute(a.name)}));return t.innerHTML},
 /* the same text without tags (browser tab, search results) */
 text(h){const t=document.createElement('template');t.innerHTML=String(h==null?'':h);return t.content.textContent.replace(/\s+/g,' ').trim()},
 /* top of the page: back link, and the content container */
 top(p,c,body){
  const E=PV.e;
  const content = body != null ? body : (p.html || '');
  const back = `<a class="back-link floating-back-btn" href="index.html" title="Back to all work"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg> All work</a>`;
  
  // When custom HTML exists (or hideHead is chosen), give 100% full freedom without forced headers or video boxes
  if((content && content.trim()) || p.hf || p.hideHead === 'yes'){
   return `${back}\n<div class="project-custom-page body">${content}</div>`;
  }
  
  // Fallback for simple projects with no custom HTML yet
  const h=p.heading?PV.rich(p.heading):E(p.title),intro=p.intro?PV.rich(p.intro):E(p.summary);
  const head=`<span class="tag">${E(c?c.label:'')}</span>${(p.tags||[]).map(t=>`<span class="tag">${E(t)}</span>`).join('')}<h1>${h}</h1><div class="lede">${intro}</div>`;
  const V=safeUrl(p.video),I=safeUrl(p.image),K=safeUrl(p.link),Dc=safeUrl(p.doc),media=V?`<video class="pvid" preload="none" src="${E(V)}"${I?` poster="${E(I)}"`:''} controls playsinline></video>`:I?`<img class="pvid" src="${E(I)}" alt="${E(p.title)}" decoding="async">`:'';
  return `${back}<br>${head}${media}${K?`<a class="btn" href="${E(K)}" target="_blank" rel="noopener">Open prototype ↗</a>`:''}${Dc?` <a class="btn ghost" href="${E(Dc)}" download>Download document</a>`:''}<div class="body">${content}</div>`;
 },
 /* background settings + your CSS, as one stylesheet text */
 css(p){const clean=v=>String(v).replace(/[;{}<>]/g,''),url=v=>String(v).replace(/["'\\()<>\n\r]/g,'');let s='';
  if(p.bgcolor)s+=`body{background:${clean(p.bgcolor)};background-repeat:no-repeat;background-size:cover;min-height:100vh}`;
  if(p.bgimage){const r=p.bgmode==='repeat';s+=`body{background-image:url("${url(p.bgimage)}");background-size:${r?'auto':'cover'};background-position:center;background-repeat:${r?'repeat':'no-repeat'};background-attachment:${p.bgmode==='fixed'?'fixed':'scroll'}}`}
  return s+'\n'+(p.css||'')},
 /* apply to the live page */
 apply(p){let st=document.getElementById('pcss');if(!st){st=document.createElement('style');st.id='pcss';document.head.append(st)}
  st.textContent=PV.css(p);document.body.classList.toggle('pg-light',p.pgtext==='light')},
 /* full document for the admin preview iframe */
 doc(p,c){return `<!doctype html><meta charset="utf-8"><base href="${new URL('./',location.href).href}"><link rel="stylesheet" href="css/style.css"><link rel="stylesheet" href="css/project.css"><style>#wipe,#bar,#dot,#glow,nav{display:none!important}body{padding:24px 16px;overflow-x:hidden}</style><style>${PV.css(p).replace(/<\/style/gi,'<\\/style')}</style><body class="${p.pgtext==='light'?'pg-light':''}"><div class="wrap project-detail" id="projbox">${PV.top(p,c,p.html||'')}</div></body>`}
};
