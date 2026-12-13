/* Reads window.SITE_DATA (built by the small files in data/) and applies custom CSS, extra sections and footer.
   esc(), safeUrl(), Toast and showError() come from js/core.js. */
const CHECK={work:[['projects','data/projects.js'],['categories','data/categories.js']],project:[['projects','data/projects.js'],['categories','data/categories.js']],
 blog:[['posts','data/posts.js']],post:[['posts','data/posts.js']],about:[['site.about_heading','data/about.js']]};
const getPath=(o,p)=>p.split('.').reduce((a,k)=>a==null?a:a[k],o);
/* Always resolves. D.missing lists data files that did not load, so each page can show its own message. */
const siteReady=new Promise(ok=>{
 const D=window.SITE_DATA=window.SITE_DATA||{},page=document.body.dataset.page;
 D.missing=(CHECK[page]||[]).filter(([k])=>getPath(D,k)==null||(/^(projects|categories|posts)$/.test(k)&&!Array.isArray(D[k]))).map(x=>x[1]);
 if(D.missing.length)Toast.error('Could not load '+D.missing.join(', ')+'. The file is missing or has a typing mistake, so this page cannot show its content.');
 for(const k of['projects','categories','posts'])if(!Array.isArray(D[k]))D[k]=[];
 D.site=D.site||{};D.custom=D.custom||{};
 const C=D.custom;
 if(C.css){const st=document.createElement('style');st.textContent=C.css;document.head.append(st)}
 const x=document.getElementById('extra'),h=C[page+'_extra'];if(x&&h)x.innerHTML=h;
 const f=document.querySelector('footer');if(f&&D.site.footer)f.innerHTML=esc(D.site.footer)+' · <a href="login.html">Admin</a>';
 ok(D)});

/* Update <title>, description, canonical and social tags for pages whose content comes from data */
function setMeta(title,desc,img){
 const u=location.origin+location.pathname+location.search,set=(sel,attr,val)=>{const m=document.querySelector(sel);if(m&&val)m.setAttribute(attr,val)};
 document.title=title;set('meta[name=description]','content',desc);set('link[rel=canonical]','href',u);
 set('meta[property="og:title"]','content',title);set('meta[property="og:description"]','content',desc);set('meta[property="og:url"]','content',u);
 set('meta[name="twitter:title"]','content',title);set('meta[name="twitter:description"]','content',desc);
 if(img){const a=new URL(img,location.href).href;set('meta[property="og:image"]','content',a);set('meta[name="twitter:image"]','content',a)}}
/* Scripts inserted with innerHTML never run, so they are re-created here and run IN ORDER, like in a normal page:
   external scripts finish loading before the next script starts, and code waiting for DOMContentLoaded / load
   (which already happened) is called once all scripts have run. window.__cs tells the error catcher which script is running. */
async function runScripts(root){
 const list=[...root.querySelectorAll('script')];if(!list.length)return;
 const late=[],hook=(orig,tgt)=>function(t,f,o){if((t==='DOMContentLoaded'||t==='load')&&typeof f==='function'){late.push(()=>f.call(tgt,new Event(t)));return}return orig.call(this,t,f,o)};
 document.addEventListener=hook(EventTarget.prototype.addEventListener,document);window.addEventListener=hook(EventTarget.prototype.addEventListener,window);
 try{for(const o of list){
  const n=document.createElement('script');[...o.attributes].forEach(a=>n.setAttribute(a.name,a.value));
  if(o.src){n.async=false;await new Promise(ok=>{n.onload=n.onerror=ok;o.replaceWith(n)})}
  else{window.__cs={text:o.textContent};n.text=o.textContent;o.replaceWith(n)}}}
 finally{delete document.addEventListener;delete window.addEventListener}
 late.forEach(f=>{try{f()}catch(e){setTimeout(()=>{throw e})}});window.__cs=null}
/* Page body: stored inside the record (item.html in data/projects.js or data/posts.js). Old records may point to a file (item.hf). */
async function loadBody(item,box){
 if(item.html!=null||!item.hf){
  if(!String(item.html||'').trim())return showError(box,{kind:'info',title:'No content yet',text:'This page has no content. Add it in Admin, then reload.',actions:[{label:'Back to home',href:'index.html',ghost:true}]});
  box.innerHTML=item.html;runScripts(box);return}
 box.innerHTML='<p style="color:var(--mute)">Loading…</p>';
 try{const r=await fetch(item.hf);if(!r.ok)throw new Error(r.status===404?'The file '+item.hf+' was not found.':'The server answered '+r.status+' for '+item.hf+'.');const t=await r.text();if(!t.replace(/<link[^>]*>/gi,'').trim())return showError(box,{kind:'info',title:'No content yet',text:'This page has no content. Add it in Admin, then reload.',actions:[{label:'Back to home',href:'index.html',ghost:true}]});box.innerHTML=t;runScripts(box)}
 catch(e){const off=!navigator.onLine||e.name==='TypeError',msg=location.protocol==='file:'?'Browsers cannot read page files from a double-clicked file. Open the site with Live Server or from your web host.':off?'You seem to be offline. Check your connection and try again.':e.message;
  Toast.error('Could not load this page: '+msg);
  showError(box,{title:'This page could not be loaded',text:msg,actions:[{label:'Try again',onClick:()=>loadBody(item,box)},{label:'Back to home',href:'index.html',ghost:true}]})}}
