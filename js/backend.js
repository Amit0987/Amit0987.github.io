/* Static storage for the admin panel. Writes REAL files, with no server (no PHP / Apache / Node).
   Local folder = File System Access API (Chrome / Edge): saves into data/ and uploads/ of your portfolio folder.
   GitHub       = GitHub REST API: commits data/ and uploads/ into your repo, which GitHub Pages serves.
   Only your choice of storage (a folder permission handle or GitHub token) is remembered in this browser.
   Every failure is turned into a plain-English message (nice / gerr) so the admin can show it in a toast. */
const Backend=(()=>{
 const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('pf_backend',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
 const kv=async(op,k,v)=>{try{const db=await idb();return await new Promise((ok,no)=>{const t=db.transaction('kv',op==='get'?'readonly':'readwrite'),s=t.objectStore('kv'),r=op==='get'?s.get(k):op==='set'?s.put(v,k):s.delete(k);t.oncomplete=()=>ok(r.result);t.onerror=()=>no(t.error)})}catch(e){return null}};
 /* any error -> Error with a readable message. code 'missing' = the file does not exist (not a failure) */
 const nice=(e,what)=>{if(e&&e.nice)return e;const n=e&&e.name,m=String(e&&e.message||e);let t;
  if(n==='NotFoundError')t=(what||'The file')+' was not found.';
  else if(n==='NotAllowedError'||n==='SecurityError')t='The browser no longer has permission to use your folder. Click "Storage" at the top, then "Reconnect".';
  else if(n==='QuotaExceededError')t='Your disk is full. Free some space and try again.';
  else if(n==='NoModificationAllowedError'||n==='InvalidStateError')t=(what||'The file')+' is locked or open in another program. Close it and try again.';
  else if(n==='TypeError'&&/fetch|network|load/i.test(m))t='Cannot reach GitHub. Check your internet connection and try again.';
  else t=m;
  const x=new Error(t);x.nice=true;x.cause=e;if(n==='NotFoundError')x.code='missing';return x};
 const gerr=async(r,what)=>{let j={};try{j=await r.json()}catch(e){}const m=j.message||'',w=what||'The file',
  t=r.status===401?'GitHub rejected your token (it may be expired or revoked). Click "Storage" and connect again with a new token.'
  :r.status===403?(/rate limit/i.test(m)?'GitHub rate limit reached. Wait a few minutes and try again.':'GitHub refused this change. The token needs "Contents: Read and write" for this repository.')
  :r.status===404?w+' was not found on GitHub (or the token cannot see this repository).'
  :r.status===409||r.status===422?'GitHub says '+w+' changed since you opened the admin. Reload this page and try again.'
  :'GitHub error '+r.status+(m?': '+m:'');
  const x=new Error(t);x.nice=true;x.status=r.status;if(r.status===404)x.code='missing';return x};
 let cur=null;
 const walk=async(root,dir,create)=>{let h=root;for(const s of dir.split('/').filter(Boolean))h=await h.getDirectoryHandle(s,{create});return h};
 const split=p=>{const i=p.lastIndexOf('/');return[p.slice(0,i),p.slice(i+1)]};
 const Local=root=>({kind:'local',label:root.name,
  async read(p){try{const[d,n]=split(p);return await (await (await (await walk(root,d)).getFileHandle(n)).getFile()).text()}catch(e){throw nice(e,p)}},
  async write(p,data,onp){
   const[d,n]=split(p);let lastErr;
   for(let attempt=0;attempt<4;attempt++){
    try{
     const dir=await walk(root,d,true),fh=await dir.getFileHandle(n,{create:true}),w=await fh.createWritable();
     if(typeof data==='string')await w.write(data);
     else{const rd=data.stream().getReader();let c=0;for(;;){const r=await rd.read();if(r.done)break;await w.write(r.value);c+=r.value.length;if(onp)onp(c/data.size*100)}}
     await w.close();return
    }catch(err){lastErr=err;if(err&&(err.name==='NotAllowedError'||err.name==='QuotaExceededError'))break;await new Promise(r=>setTimeout(r,80*(attempt+1)))}
   }
   throw nice(lastErr,p)},
  async list(d){const out=[];try{for await(const[n,e] of (await walk(root,d)).entries())if(e.kind==='file'&&!/^\./.test(n)){const f=await e.getFile();out.push({name:n,path:d+'/'+n,size:f.size,time:f.lastModified})}}catch(e){if(e.name!=='NotFoundError')throw nice(e,d)}return out},
  async remove(p){try{const[d,n]=split(p);await (await walk(root,d)).removeEntry(n)}catch(e){if(e.name!=='NotFoundError')throw nice(e,p)}}});
 const b64=blob=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=()=>no(r.error);r.readAsDataURL(blob)});
const unb64=s=>decodeURIComponent(escape(atob(s.replace(/\s/g,''))));
 const GH=c=>{const shas={}; /* file id (sha) of every file already seen: a save then needs 1 request per file instead of 2 */
  const H={Authorization:'Bearer '+c.token,Accept:'application/vnd.github+json'},url=p=>`https://api.github.com/repos/${c.repo}/contents/${p.split('/').map(encodeURIComponent).join('/')}`,ref=`?ref=${encodeURIComponent(c.branch)}`,
  req=async(u,o)=>{try{return await fetch(u,o)}catch(e){throw nice(e)}};
  const sha=async p=>{const r=await req(url(p)+ref,{headers:H,cache:'no-store'});if(r.status===404)return shas[p]=null;if(!r.ok)throw await gerr(r,p);return shas[p]=(await r.json()).sha};
  return{kind:'github',label:c.repo,
   async read(p){const r=await req(url(p)+ref,{headers:H,cache:'no-store'});if(r.status===404)shas[p]=null;if(!r.ok)throw await gerr(r,p);const j=await r.json();shas[p]=j.sha;
    if(j.encoding==='base64'&&(j.content||!j.size))return unb64(j.content||''); /* files over 1 MB come without content: ask for the raw file */
    const r2=await req(url(p)+ref,{headers:{...H,Accept:'application/vnd.github.raw+json'},cache:'no-store'});if(!r2.ok)throw await gerr(r2,p);return r2.text()},
   async write(p,data,onp){const content=typeof data==='string'?btoa(unescape(encodeURIComponent(data))):await b64(data);
    for(let tries=0;;tries++){const s=tries===0?shas[p]:await sha(p), /* unknown file: try to create it directly; if it exists GitHub says so and we retry with its id */
     r=await req(url(p),{method:'PUT',headers:H,body:JSON.stringify({message:'Admin: update '+p,content,branch:c.branch,...(s?{sha:s}:{})})});
     if(r.ok){try{shas[p]=(await r.json()).content.sha}catch(e){delete shas[p]}if(onp)onp(100);return}
     if((r.status===409||r.status===422)&&tries<2){delete shas[p];continue} /* file changed while saving: fetch the new version id and retry */
     throw await gerr(r,p)}},
   async list(d){const r=await req(url(d)+ref,{headers:H,cache:'no-store'});if(r.status===404)return[];if(!r.ok)throw await gerr(r,d);return(await r.json()).filter(x=>x.type==='file'&&!/^\./.test(x.name)).map(x=>({name:x.name,path:x.path,size:x.size,time:0}))},
   async remove(p){const s=(p in shas)?shas[p]:await sha(p);if(!s)return;const r=await req(url(p),{method:'DELETE',headers:H,body:JSON.stringify({message:'Admin: delete '+p,sha:s,branch:c.branch})});if(!r.ok){delete shas[p];throw await gerr(r,p)}shas[p]=null}}};
 return{get:()=>cur,kv,
  async pickLocal(){if(!window.showDirectoryPicker)throw new Error('This browser cannot save to a folder. Use Chrome or Edge, or choose GitHub.');
   let d;try{d=await showDirectoryPicker({mode:'readwrite'})}catch(e){throw e.name==='AbortError'?e:nice(e)}
   try{await d.getFileHandle('index.html')}catch(e){throw new Error('That folder has no index.html. Choose your portfolio folder itself (the one that contains index.html and the data folder).')}
   cur=Local(d);await kv('set','cfg',{type:'local',handle:d});return cur},
  async useGitHub(c){c={repo:String(c.repo||'').trim().replace(/^https?:\/\/github\.com\//,'').replace(/\.git$/,'').replace(/\/$/,''),branch:(c.branch||'main').trim()||'main',token:String(c.token||'').trim()};
   if(!/^[\w.-]+\/[\w.-]+$/.test(c.repo))throw new Error('Repository must look like owner/name (for example amit/portfolio).');
   if(!c.token)throw new Error('Paste your GitHub access token first.');
   let r;try{r=await fetch('https://api.github.com/repos/'+c.repo,{headers:{Authorization:'Bearer '+c.token}})}catch(e){throw nice(e)}
   if(!r.ok)throw r.status===404?new Error('Repository not found. Check the name, and that the token can access it.'):await gerr(r,'The repository');
   const j=await r.json();if(j.permissions&&!j.permissions.push)throw new Error('This token cannot write. Give it "Contents: Read and write".');
   cur=GH(c);await kv('set','cfg',{type:'github',...c});return cur},
  async restore(){const c=await kv('get','cfg');if(!c)return{state:'none'};if(c.type==='github'){cur=GH(c);return{state:'ready'}}
   if(c.handle){try{if(await c.handle.queryPermission({mode:'readwrite'})==='granted'){cur=Local(c.handle);return{state:'ready'}}}catch(e){}return{state:'permission',handle:c.handle}}return{state:'none'}},
  async grant(h){let p;try{p=await h.requestPermission({mode:'readwrite'})}catch(e){throw nice(e)}if(p!=='granted')throw new Error('Permission was not granted. Click Reconnect and choose "Allow".');cur=Local(h);return cur},
  async forget(){cur=null;await kv('del','cfg')}}})();

/* One-time "where should I save?" screen. Connect.ensure() resolves once a storage is ready. */
const Connect={ensure(){return new Promise(async res=>{
 if(Backend.get())return res(Backend.get());const r=await Backend.restore();if(r.state==='ready')return res(Backend.get());
 const st=document.getElementById('cn'); /* admin.html ships the screen as plain HTML; other pages fall back to a generated one */
 if(st){const x=s=>st.querySelector(s),run=async f=>{try{await f();st.hidden=true;res(Backend.get())}catch(e){if(e.name!=='AbortError')Toast.error(e.message)}};
  st.hidden=false;if(r.state==='permission'){x('#cn_hn').textContent=r.handle.name;x('#cn_rewrap').hidden=false;x('#cn_re').onclick=()=>run(()=>Backend.grant(r.handle))}
  x('#cn_l').onclick=()=>run(()=>Backend.pickLocal());
  x('#f-connect').onsubmit=e=>{e.preventDefault();run(()=>Backend.useGitHub({repo:x('#cn_r').value,branch:x('#cn_b').value,token:x('#cn_t').value}))};return}
 const box=document.createElement('div'),x=s=>box.querySelector(s);box.id='cn';document.body.append(box);
 box.innerHTML=`<div class="cnc"><h2>Where should your site be saved?</h2><p>One-time step. Your data goes into real files and your uploads into real folders. Your choice is remembered in this browser.</p>
  ${r.state==='permission'?`<button class="b" id="cn_re">Reconnect to “${esc(r.handle.name)}”</button><p>or choose again below</p>`:''}
  <div class="cnopts"><div><h3>📁 Folder on this computer</h3><p>Chrome / Edge. Saves into the <code>data/</code> and <code>uploads/</code> folders of your portfolio folder.</p><button class="b" id="cn_l">Choose portfolio folder</button></div>
  <div><h3>🐙 GitHub (publish online)</h3><p>Commits into your repo, which GitHub Pages serves. Token needs <b>Contents: Read and write</b>.</p><input id="cn_r" placeholder="owner/repository"><input id="cn_b" placeholder="branch (default: main)"><input id="cn_t" type="password" placeholder="Access token"><button class="b" id="cn_g">Connect GitHub</button></div></div></div>`;
 const run=async f=>{try{await f();box.remove();res(Backend.get())}catch(e){if(e.name!=='AbortError')Toast.error(e.message)}};
 x('#cn_l').onclick=()=>run(()=>Backend.pickLocal());x('#cn_g').onclick=()=>run(()=>Backend.useGitHub({repo:x('#cn_r').value,branch:x('#cn_b').value,token:x('#cn_t').value}));
 if(r.state==='permission')x('#cn_re').onclick=()=>run(()=>Backend.grant(r.handle))})}};

/* Reads and writes the site's real files: the data/*.js section files and uploads/videos|images|documents */
const KINDS={videos:['mp4','m4v','webm','mov','ogg','ogv'],images:['png','jpg','jpeg','gif','webp','avif'],documents:['pdf','doc','docx','xls','xlsx','ppt','pptx','txt','csv','rtf']};
const LIMIT_MB={images:5,documents:20,videos:50}; /* keeps the site fast; GitHub allows at most 100 MB per file */
/* One data file per admin section. Everything you add under Work lives in data/projects.js (page HTML + CSS included),
   everything under Blog lives in data/posts.js. Every file adds its part to window.SITE_DATA. */
const SECTIONS=[
 {file:'data/projects.js',key:'projects',label:'Admin > Work: projects (cards, page HTML and CSS)'},
 {file:'data/categories.js',key:'categories',label:'Admin > Work: categories'},
 {file:'data/posts.js',key:'posts',label:'Admin > Blog: posts (cards and article HTML)'},
 {file:'data/about.js',key:'site',pick:['about_heading','about_text','jobs_html','skills_html','education_html'],rest:1,label:'Admin > Site content: About page'},
 {file:'data/contact.js',key:'site',pick:['email','phone','linkedin','location','footer'],label:'Admin > Site content: Contact details and footer'},
 {file:'data/stats.js',key:'stats',label:'Admin > Site content: Work page numbers'},
 {file:'data/extras.js',key:'custom',pick:['work_extra','about_extra','blog_extra'],rest:1,label:'Admin > Pages & CSS: Extra sections'},
 {file:'data/styles.js',key:'custom',pick:['css'],label:'Admin > Pages & CSS: Custom CSS'}];
const BIG_FILE=250000; /* characters; above this the admin warns that the Work / Blog page will get slower */

const Files={
 disk:{},broken:{},legacy:[],warnings:[],unloaded:new WeakSet(),safe:x=>String(x).replace(/[^\w-]+/g,'-'),
 /* text of one section file */
 sectionText(s,D){let v=D[s.key];
  if(s.pick){const used=SECTIONS.filter(x=>x.key===s.key&&x.pick).flatMap(x=>x.pick),o={};v=v||{};for(const k of s.pick)if(k in v)o[k]=v[k];if(s.rest)for(const k of Object.keys(v))if(!used.includes(k))o[k]=v[k];v=o}
  else if(v==null)v=[];
  return `/* ${s.label}. Written by the admin panel. */\nwindow.SITE_DATA=window.SITE_DATA||{};\n`+(s.pick?`window.SITE_DATA.${s.key}=Object.assign(window.SITE_DATA.${s.key}||{},${JSON.stringify(v,null,2)});\n`:`window.SITE_DATA.${s.key}=${JSON.stringify(v,null,2)};\n`)},
 /* read a section file WITHOUT running it as code (no eval): the content is JSON between known markers */
 parse(t,s){const a=s.pick?`window.SITE_DATA.${s.key}||{},`:`window.SITE_DATA.${s.key}=`,i=t.indexOf(a),j=t.lastIndexOf(s.pick?');':';');
  if(i<0||j<i)throw new Error('the file does not look like one written by the admin (marker "'+a+'" not found)');
  return JSON.parse(t.slice(i+a.length,j))},
 /* Work: every project gets its own page files, created automatically and linked from data/projects.js:
     data/case/p-<id>.html        page HTML (the public page loads the CSS file named in projects.js)
     css/case_study/<id>.css      page CSS
   Blog: html / css stay inside the post in data/posts.js. Returns the data to write and the extra files. */
 split(D){const C={...D},files={};
  C.projects=(D.projects||[]).map(it=>{const o={...it};
   if(Files.unloaded.has(it)){delete o.html;delete o.css;return o} /* page files not opened in this session stay exactly as they are */
   const id=Files.safe(it.id),hf=it.hf||`data/case/p-${id}.html`,cf=(it.cf&&it.cf.startsWith('css/case_study/'))?it.cf:`css/case_study/${id}.css`;
   const html=typeof it.html==='string'?it.html:'',css=typeof it.css==='string'?it.css:'';
   files[cf]=css;files[hf]=html.replace(/<link\s+[^>]*href=["'][^"']*case_study\/[^"']+["'][^>]*>\s*/gi,'').trimStart();
   o.hf=hf;o.cf=cf;delete o.html;delete o.css;return o});
  C.posts=(D.posts||[]).map(it=>{const{html,css,hf,cf,...rest}=it;if(typeof html==='string'&&html.trim())rest.html=html;if(typeof css==='string'&&css.trim())rest.css=css;return rest});
  return{C,files}},
 async saveData(D,step){
  const{C,files}=Files.split(D),B=Backend.get(),todo=[];Files.warnings=[];
  /* remember each project's file paths in memory too (so editing and deleting use the same files) */
  (D.projects||[]).forEach((p,i)=>{if(C.projects[i]&&C.projects[i].hf){p.hf=C.projects[i].hf;p.cf=C.projects[i].cf}});
  for(const[f,t]of Object.entries(files))if(Files.disk[f]!==t)todo.push([f,t]);
  const secs=[];for(const s of SECTIONS){const t=Files.sectionText(s,C);if(Files.disk[s.file]!==t)secs.push([s.file,t,s])}
  if(!todo.length&&!secs.length)return false;
  for(const[f]of [...todo,...secs])if(Files.broken[f])throw new Error(f+' could not be read when the admin opened ('+Files.broken[f]+'), so saving was stopped to protect your content. Fix or restore that file, reload this page and try again.');
  for(const[f,t,s]of secs)if(t.length>BIG_FILE&&s.key==='posts')Files.warnings.push(f+' is now '+Math.round(t.length/1024)+' KB. Visitors download it on every visit. Upload images in Media and use their path instead of pasting image data.');
  const done=[],queue=[...todo.map(([f,t])=>[f,t]),...secs.map(([f,t])=>[f,t])],who=B.kind+':'+B.label;
  /* Journal: the whole save is remembered in this browser first. If the page is reloaded half-way (Live Server does this
     whenever a file changes) the admin finishes the save on the next start, so projects.js can never miss its paths. */
  await Backend.kv('set','pending',{who,files:queue});
  const left=[...queue];
  /* page files first, then the data file that points to them */
  const nPage=todo.length,total=queue.length;let n=0;
  const put=async(f,t)=>{await B.write(f,t);Files.disk[f]=t;done.push(f);left.splice(left.findIndex(x=>x[0]===f),1);n++;if(step)step(n,total)};
  if(step)step(0,total);
  if(B.kind==='local')await Promise.all(queue.slice(0,nPage).map(([f,t])=>put(f,t))); /* a folder on this computer handles several files at once */
  else for(const[f,t]of queue.slice(0,nPage))await put(f,t);   /* GitHub commits must go one after another */
  await Backend.kv('set','pending',{who,files:left});
  for(const[f,t]of queue.slice(nPage))await put(f,t);
  await Backend.kv('del','pending');
  Files.legacy=Files.legacy.filter(l=>{if(!done.includes(l.section))return true;B.remove(l.path).catch(()=>{});return false});
  return true},
 /* finish a save that was interrupted (page reloaded or closed). Returns how many files were written. */
 async recover(){const B=Backend.get(),p=await Backend.kv('get','pending');if(!p||!p.files||!p.files.length||p.who!==B.kind+':'+B.label){if(p)await Backend.kv('del','pending');return 0}
  const left=[...p.files];for(const[f,t]of p.files){await B.write(f,t);left.shift();await Backend.kv('set','pending',{who:p.who,files:left})}
  await Backend.kv('del','pending');return p.files.length},
 /* delete a work's page files (called after the work was removed from projects.js and saved) */
 async removePageFiles(it){const out=[];for(const f of[it.hf,it.cf]){if(!f||!/^(data\/case|css\/case_study)\//.test(f))continue;try{await Backend.get().remove(f);delete Files.disk[f]}catch(e){out.push(f+': '+e.message)}}return out},
 /* read one file: {text} | {missing:true} | {error:message}. The website's own copy is used only if the chosen storage does not have the file. */
 async readOne(file){const B=Backend.get();
  try{return{text:await B.read(file)}}catch(e){if(e.code!=='missing')return{error:e.message}}
  try{const r=await fetch(file,{cache:'no-store'});if(r.ok)return{text:await r.text()};if(r.status!==404)return{error:'the website answered '+r.status}}catch(e){}
  return{missing:true}},
 async loadData(){
  const D={};Files.broken={};Files.legacy=[];Files.unloaded=new WeakSet();
  const ok2=[],rs=await Promise.all(SECTIONS.map(s=>Files.readOne(s.file))); /* all data files at the same time */
  SECTIONS.forEach((s,i)=>{const r=rs[i];if(r.missing)return;
   if(r.error){Files.broken[s.file]=r.error;Toast.error('Could not read '+s.file+': '+r.error);return}
   Files.disk[s.file]=r.text;if(!r.text.trim())return;
   try{const v=Files.parse(r.text,s);if(s.pick)D[s.key]=Object.assign(D[s.key]||{},v);else if(Array.isArray(v))D[s.key]=v;else throw new Error('expected a list');ok2.push(s)}
   catch(e){Files.broken[s.file]=e.message;Toast.error('Could not understand '+s.file+': '+e.message+'. It will not be overwritten.')}});
  for(const k of['projects','posts','categories','stats'])D[k]=D[k]||[];D.site=D.site||{};D.custom=D.custom||{};
  for(const s of ok2)Files.disk[s.file]=Files.sectionText(s,D); /* what is on disk, in the admin's own format */
  /* Work: a project's HTML / CSS files are read only when you open that project (see loadPage), so the admin starts fast however many works exist */
  for(const it of D.projects)if(it.hf&&it.html==null)Files.unloaded.add(it);
  /* old blog posts that still keep their body in a file: read now, they move into posts.js on the next save */
  await Promise.all(D.posts.map(async it=>{for(const[key,ref]of[['html','hf'],['css','cf']]){
   if(it[key]!=null||!it[ref])continue;const r=await Files.readOne(it[ref]);
   if(r.error){Files.broken['data/posts.js']=it[ref]+': '+r.error;Toast.error('Could not read '+it[ref]+': '+r.error);continue}
   if(r.missing){it[key]='';continue}
   let h=r.text;if(key==='html'){const m=h.match(/<link\s+[^>]*href=["'](css\/case_study\/[^"']+)["'][^>]*>\s*/i);if(m){if(!it.cf)it.cf=m[1];h=h.replace(m[0],'')}}
   it[key]=h;Files.legacy.push({path:it[ref],section:'data/posts.js'})}}));
  return D},
 /* read the HTML + CSS files of one work (both at once). Called when the work is opened for editing. */
 async loadPage(it){if(!Files.unloaded.has(it))return;
  const[h,c]=await Promise.all([Files.readOne(it.hf),it.cf?Files.readOne(it.cf):{missing:true}]);
  for(const[key,ref,r]of[['html','hf',h],['css','cf',c]]){
   if(r.error){Files.broken[it[ref]]=r.error;Toast.error('Could not read '+it[ref]+': '+r.error+'. It will not be overwritten.');continue}
   if(r.missing){it[key]='';if(it[ref])Toast.warn('The file '+it[ref]+' is missing, so "'+(it.title||it.id)+'" has no '+key.toUpperCase()+' yet.');continue}
   let t=r.text;if(key==='html'){const m=t.match(/<link\s+[^>]*href=["'](css\/case_study\/[^"']+)["'][^>]*>\s*/i);if(m){if(!it.cf)it.cf=m[1];t=t.replace(m[0],'')}}
   it[key]=t;Files.disk[it[ref]]=r.text}
  Files.unloaded.delete(it)},
 async upload(file,onp){
  if(!file)throw new Error('No file was chosen.');
  const m=file.name.match(/\.([^.]+)$/),ext=m?m[1].toLowerCase():'',kind=Object.keys(KINDS).find(k=>KINDS[k].includes(ext));
  if(!kind)throw new Error((ext?'.'+ext:'This')+' file type is not allowed. Allowed: images ('+KINDS.images.join(', ')+'), videos ('+KINDS.videos.join(', ')+'), documents ('+KINDS.documents.join(', ')+').');
  if(!file.size)throw new Error('"'+file.name+'" is empty.');
  const mb=file.size/1048576;if(mb>LIMIT_MB[kind])throw new Error('"'+file.name+'" is '+mb.toFixed(1)+' MB. The limit for '+kind+' is '+LIMIT_MB[kind]+' MB. Compress it first; this keeps the site fast.');
  if(kind==='images'&&file.type&&!/^image\//.test(file.type))throw new Error('"'+file.name+'" does not look like a real image.');
  if(kind==='videos'&&file.type&&!/^(video|audio|application)\//.test(file.type))throw new Error('"'+file.name+'" does not look like a real video.');
  const base=file.name.replace(/\.[^.]+$/,'').replace(/[^a-z0-9_-]+/gi,'-').replace(/^-|-$/g,'').slice(0,40)||'file',path=`uploads/${kind}/${Date.now().toString(36)}-${base}.${ext}`;
  await Backend.get().write(path,file,onp);return path},
 async list(){const r=[];for(const k of Object.keys(KINDS))for(const f of await Backend.get().list('uploads/'+k))r.push({...f,kind:k,name:f.name.replace(/^[a-z0-9]{6,24}-/,'')});return r.sort((a,b)=>b.time-a.time)},
 del:p=>Backend.get().remove(p)};
