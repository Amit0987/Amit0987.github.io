/* Admin panel (static, no server).
   Every input, textarea, select, file picker, colour picker and dialog is a real HTML tag written in admin.html.
   This file only fills those tags with data, reads them back, and saves through Backend/Files.
   Fields are matched by their name="" attribute: <input name="title"> edits item.title.
   Each admin section saves into its own file in data/ (see SECTIONS in js/backend.js).

   Rules:
   - All data lives in data/projects.js (Work) and data/posts.js (Blog), plus the other data/*.js files
   - Saving writes directly to your chosen storage (local folder or GitHub)
   - Save buttons are locked while a save runs, so a double tap cannot send two writes */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const E=esc; /* from js/core.js */
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50)||'item';
const bad=e=>Toast.error(e.message||String(e));
const ok=m=>Toast.success(m);

/* quick-insert snippets for the HTML and CSS boxes */
const SN={
 'Case Study Shell':'<section class="cs-hero">\n  <span class="cs-badge">Case Study</span>\n  <h1>Project Title</h1>\n  <p class="cs-lead">Brief overview of what you built, why, and the impact.</p>\n</section>\n\n<section class="cs-metrics">\n  <div class="cs-metric"><b>80%</b><span>Workflow automated</span></div>\n  <div class="cs-metric"><b>-54%</b><span>Turnaround time</span></div>\n  <div class="cs-metric"><b>+34%</b><span>Adoption</span></div>\n</section>\n\n<section class="cs-section">\n  <h2>1. Problem Framing</h2>\n  <p>Explain the background, core challenges, and user pain points.</p>\n</section>\n\n<section class="cs-section">\n  <h2>2. Solution & Architecture</h2>\n  <p>Detail how the solution was designed, tested, and shipped.</p>\n</section>\n',
 'Section + Heading':'<section class="cs-section">\n  <h2>Section Heading</h2>\n  <p>Write your detailed content here.</p>\n</section>\n',
 'Metrics Grid':'<div class="cs-metrics">\n  <div class="cs-metric"><b>40%</b><span>Faster workflow</span></div>\n  <div class="cs-metric"><b>80%</b><span>Automated</span></div>\n  <div class="cs-metric"><b>0</b><span>Disputes</span></div>\n</div>\n',
 'Heading + text':'<h2>Heading</h2>\n<p>Write your text here.</p>\n',
 'Takeaways box':'<div class="key"><b>Key takeaways</b><ul><li>Point one</li><li>Point two</li></ul></div>\n',
 'Two columns':'<div class="cs-grid-2"><div><h3>Left Column</h3><p>Text</p></div><div><h3>Right Column</h3><p>Text</p></div></div>\n',
 'Quote':'<blockquote style="border-left:4px solid #8F6CFF;padding-left:16px;margin:20px 0;font-style:italic">Your quote here.</blockquote>\n',
 'Embed (Figma / YouTube)':'<iframe src="https://" style="width:100%;height:450px;border:0;border-radius:16px" allowfullscreen></iframe>\n',
 'Embed':'<iframe src="https://" style="width:100%;height:450px;border:0;border-radius:16px" allowfullscreen></iframe>\n'
};
const CS={
 'Full width':'.project-custom-page { max-width: 1100px; margin: 0 auto; }\n',
 'Centered hero':'.cs-hero { text-align: center; max-width: 800px; margin: 0 auto 50px; }\n',
 'Metrics grid':'.cs-metrics { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; margin: 30px 0; }\n.cs-metric { background: var(--card, #FFFFFF); border: 1px solid var(--line, #E3E0F1); border-radius: 16px; padding: 20px; }\n.cs-metric b { display: block; font-size: 36px; font-weight: 700; color: var(--ink, #16132B); line-height: 1.1; }\n.cs-metric span { font-size: 13px; color: var(--mute, #5B5878); }\n',
 'Dark section':'.cs-dark { background: var(--ink, #16132B); color: #FFFFFF; padding: 40px; border-radius: 20px; margin: 40px 0; }\n.cs-dark h2, .cs-dark h3 { color: #FFFFFF; }\n.cs-dark p { color: rgba(245,244,250,0.85); }\n',
 'Rounded images':'.project-custom-page img, .project-custom-page video { border-radius: 16px; max-width: 100%; height: auto; }\n',
 'Wider page':'#projbox{max-width:1100px}\n',
 'Centered heading':'#projbox h1,#projbox .lede{text-align:center}\n',
 'Huge heading':'#projbox h1{font-size:clamp(40px,8vw,92px)}\n',
 'Violet heading':'#projbox h1{color:#5B3FD9}\n',
 'Soft gradient':'body{background:linear-gradient(135deg,#F5F4FA,#E3E0F1)}\n'
};
const DOC_TYPES='.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.rtf';

let D,me,tab='projects',cur=-1;
const FORM={projects:$('#f-projects'),posts:$('#f-posts'),site:$('#f-site'),pages:$('#f-pages')};

/* ---------- tiny dialog helpers (replace prompt / confirm / alert) ---------- */
const ask=(title,label,type='text')=>new Promise(res=>{const d=$('#dlg-prompt'),i=$('#dp-input');$('#dp-title').textContent=title;$('#dp-label').textContent=label;i.type=type;i.value='';d.returnValue='';d.addEventListener('close',()=>res(d.returnValue==='ok'?i.value:null),{once:true});d.showModal();i.focus()});
const sure=(msg,okLabel='Delete')=>new Promise(res=>{const d=$('#dlg-confirm');$('#dc-text').textContent=msg;$('#dc-ok').textContent=okLabel;d.returnValue='';d.addEventListener('close',()=>res(d.returnValue==='ok'),{once:true});d.showModal()});
const tell=(title,text,code)=>{const d=$('#dlg-msg');$('#dm-title').textContent=title;$('#dm-text').textContent=text;$('#dm-code').value=code||'';$('#dm-code').parentElement.hidden=!code;$('#dm-copy').hidden=!code;d.showModal()};

/* ---------- generic: fill tags from an object, read them back ---------- */
const skip=el=>!el.name||['file','button','submit','reset'].includes(el.type);
function fill(form,obj){
 clearFlags(form);
 for(const el of form.elements){if(skip(el))continue;const v=obj[el.name];el.value=Array.isArray(v)?v.join(', '):(v==null?'':v);if(el.tagName==='SELECT'&&el.selectedIndex<0)el.selectedIndex=0;el.removeAttribute('aria-invalid')}
 $$('[data-color]',form).forEach(c=>{const t=form.elements[c.dataset.color].value;c.value=/^#[0-9a-f]{6}$/i.test(t)?t:'#ffffff'});
 previews(form)}
function read(form){const o={};for(const el of form.elements){if(skip(el))continue;o[el.name]=el.name==='tags'?el.value.split(',').map(s=>s.trim()).filter(Boolean):el.value}return o}
/* current cover image / video under their fields. Updates only when the path really changed, and only shows
   the media once it has loaded, so typing a path never flashes a broken picture or moves the page. */
function previews(form){$$('[data-preview]',form).forEach(p=>{const v=form.elements[p.dataset.preview].value.trim();
 if(p.dataset.src===v)return;p.dataset.src=v;
 if(!v){p.hidden=true;p.removeAttribute('src');return}
 p.hidden=true;p.onload=p.onloadeddata=()=>{if(p.dataset.src===v)p.hidden=false};p.onerror=()=>{p.hidden=true;Toast.warn('Could not load the preview for "'+v+'". Check that the file exists and the path is spelled right.')};p.src=v})}

/* ---------- validation: every problem is shown under its field AND as a message ---------- */
const isUrl=v=>{try{return /^https?:$/.test(new URL(v).protocol)}catch(e){return false}};
const okMedia=v=>!v||isUrl(v)||(/^(uploads|assets)\/[\w.\-\/]+$/.test(v)&&!v.includes('..'));
const bigInline=s=>{let max=0,i=-1;const re=/[A-Za-z0-9+\/=]*/y;while((i=s.indexOf('base64,',i+1))>=0){re.lastIndex=i+7;const n=re.exec(s)[0].length;if(n>max)max=n}return Math.round(max*.75/1024)};
function clearFlags(form){$$('.ferr',form).forEach(n=>n.remove());$$('[aria-invalid]',form).forEach(n=>{n.removeAttribute('aria-invalid');n.removeAttribute('aria-describedby')})}
function flag(form,errs){clearFlags(form);
 errs.forEach(([f,m])=>{const el=form.elements[f];if(!el)return;el.setAttribute('aria-invalid','true');const s=document.createElement('small');s.className='ferr';s.id=(el.id||f)+'_err';s.setAttribute('role','alert');s.textContent=m;el.setAttribute('aria-describedby',s.id);(el.closest('label')||el.parentNode).append(s)});
 const first=form.elements[errs[0][0]];if(first)first.focus();
 Toast.error(errs[0][1]+(errs.length>1?' ('+(errs.length-1)+' more problem'+(errs.length>2?'s':'')+' marked in the form)':''));return false}
function validate(kind,o){const E2=[],add=(f,m)=>E2.push([f,m]);
 if(kind==='projects'||kind==='posts'){
  if(!String(o.title||'').trim())add('title','Title is required.');else if(o.title.length>160)add('title','Title is too long (160 characters at most).');
  if(!o.category)add('category',kind==='projects'?'Choose a category. Use "Add category" if the list is empty.':'Choose a category.');
  if(kind==='projects'){
   if(o.link&&!isUrl(o.link))add('link','External link must start with http:// or https:// (example: https://www.figma.com/...).');
   for(const[f,l]of[['image','Cover image'],['video','Preview video'],['doc','Document'],['bgimage','Background image']])if(o[f]&&!okMedia(o[f]))add(f,l+': use the Upload button, or paste a full https:// link. A local path must start with uploads/ and cannot contain "..".');
   if(o.tags&&o.tags.length>12)add('tags','Use 12 tags or fewer.')}
  for(const f of['html','css']){const kb=bigInline(o[f]||'');if(kb>150)add(f,'This contains an embedded (base64) file of about '+kb+' KB. That makes the whole site slow. Upload it with the Media library (or the Image button) and use its path instead.')}}
 if(kind==='site'){
  if(o.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.email))add('email','That email address does not look right (example: name@example.com).');
  if(o.phone&&!/^\+?[\d\s().\-]{6,24}$/.test(o.phone))add('phone','Phone can contain only digits, spaces, + ( ) - and .');
  if(o.linkedin&&!isUrl(o.linkedin))add('linkedin','LinkedIn must be a full link starting with https://');
  o.stats.split('\n').forEach((l,i)=>{if(!l.trim())return;const p=l.split('|');if(p.length<2||!p[0].trim()||!p.slice(1).join('|').trim())add('stats','Line '+(i+1)+' needs a value, then "|", then a label (example: 40% | faster workflow).')})}
 return E2}

/* ---------- save ---------- */
let saving=false;
async function save(){if(saving)return false;saving=true;
 try{const sb=$('form[data-busy] button[type=submit]'),changed=await Files.saveData(D,(i,n)=>{if(sb&&n>1)sb.textContent='Saving '+i+' of '+n+'…'});changed?ok('Saved.'):Toast.info('No changes to save.');Files.warnings.forEach(w=>Toast.warn(w,10000));return true}
 catch(e){bad(e);return false}finally{saving=false}}
/* run a save with the form's Save button locked */
async function withLock(form,fn){const b=$('button[type=submit]',form);if(form.dataset.busy)return;form.dataset.busy='1';
 if(b){b.disabled=true;b.dataset.label=b.textContent;b.textContent='Saving…'}
 try{return await fn()}finally{delete form.dataset.busy;if(b){b.disabled=false;b.textContent=b.dataset.label}}}
const ins=(ta,t)=>{ta.setRangeText(t,ta.selectionStart,ta.selectionEnd,'end');ta.focus();ta.dispatchEvent(new Event('input',{bubbles:true}))};

/* ---------- Work + Blog: list on the left, form on the right ---------- */
function fillCategories(){const sel=FORM.projects.elements.category;sel.innerHTML=D.categories.map(c=>`<option value="${E(c.id)}">${E(c.label)}</option>`).join('')}
function renderList(k){const L=D[k];
 $('#list-'+k).innerHTML=L.map((x,i)=>`<li class="${i===cur?'on':''}"><span data-e="${i}" tabindex="0" role="button">${E(x.title)}<small>${E(k==='projects'?(D.categories.find(c=>c.id===x.category)||{}).label:x.category)}</small></span><i data-u="${i}" title="Move up" role="button" tabindex="0">↑</i><i data-d="${i}" title="Move down" role="button" tabindex="0">↓</i><i data-x="${i}" title="Delete" role="button" tabindex="0">✕</i></li>`).join('');
 $('#h-'+k).textContent=(cur>=0?'Edit ':'New ')+(k==='projects'?'project':'post')}
/* draw the form for the current item — data comes directly from D (no localStorage) */
function showItems(k){
 const it=cur>=0?D[k][cur]:{},form=FORM[k];
 renderList(k);if(k==='projects')fillCategories();
 fill(form,it);
 $('#pv-'+k).hidden=true}

for(const k of ['projects','posts']){
 $('#list-'+k).addEventListener('click',async e=>{
  const t=e.target.closest('[data-e],[data-u],[data-d],[data-x]');if(!t)return;
  const L=D[k],d=t.dataset;
  if(d.e!==undefined){cur=+d.e;if(k==='projects'){try{await Files.loadPage(L[cur])}catch(x){bad(x)}}return showItems(k)}
  const i=+(d.u!==undefined?d.u:d.d!==undefined?d.d:d.x);
  if(d.x!==undefined){
    if(!await sure('Delete "'+L[i].title+'"? This cannot be undone.'))return;
    const gone=L[i];
    L.splice(i,1);cur=-1;
    if(!await save()){L.splice(i,0,gone);cur=i;return showItems(k)}
    if(k==='projects'){const bad2=await Files.removePageFiles(gone);if(bad2.length)Toast.warn('The work was deleted, but these files could not be removed: '+bad2.join('; '))}
    return showItems(k)}
  else{const j=i+(d.u!==undefined?-1:1);if(j<0||j>=L.length)return;[L[i],L[j]]=[L[j],L[i]];cur=cur===i?j:cur===j?i:cur}
  if(await save())showItems(k)});
 $('#list-'+k).addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role=button]')){e.preventDefault();e.target.click()}});
 /* save a project / post: the form is NOT redrawn, so scroll and cursor stay put */
 FORM[k].addEventListener('submit',e=>{e.preventDefault();const form=FORM[k];
  withLock(form,async()=>{const L=D[k],o=read(form);
   const errs=validate(k,o);if(errs.length)return flag(form,errs);clearFlags(form);
   const keep=cur>=0?L[cur]:{};let id=keep.id||slug(o.title);while(L.some((x,i)=>x.id===id&&i!==cur))id+='-'+Math.random().toString(36).slice(2,5);
   /* do not store empty fields or untouched defaults, so a save without real changes writes nothing */
   const DEF={hideHead:'no',bgmode:'cover',pgtext:'dark'};
   for(const n of Object.keys(o)){const v=o[n];if(!(n in keep)&&(v===''||(Array.isArray(v)&&!v.length)||DEF[n]===v))delete o[n]}
   const rec={...keep,...o,id},prev=cur;
   if(cur>=0)L[cur]=rec;else if(k==='posts'){L.unshift(rec);cur=0}else{L.push(rec);cur=L.length-1}
   if(await save()){renderList(k);return}
   /* save failed: undo the in-memory change so the list matches what is on disk */
   if(prev>=0)L[prev]=keep;else{L.splice(k==='posts'?0:L.length-1,1);cur=-1}})})}

/* buttons: new, add category, preview, discard, insert snippet / image / document */
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]'),sn=e.target.closest('[data-s]'),cs=e.target.closest('[data-cs]');
 const form=e.target.closest('form');
 if(sn&&form)return ins(form.elements.html,SN[sn.dataset.s]);
 if(cs&&form)return ins(form.elements.css,CS[cs.dataset.cs]);
 if(!b)return;
 const act=b.dataset.act,k=form&&form.dataset.kind||tab;
 if(act==='new'){cur=-1;return showItems(k)}
 if(act==='addcat'){const n=await ask('New category','Category name');if(!n||!n.trim())return;D.categories.push({id:slug(n),label:n.trim()});if(await save()){const v=FORM.projects.elements.category.value;fillCategories();FORM.projects.elements.category.value=v;renderList('projects')}}
 if(act==='revert'&&form){const kk=form.dataset.kind;
  if(kk==='projects'||kk==='posts')showItems(kk);else if(kk==='site')showSite();else showPages();Toast.info('Changes discarded.')}
 if(act==='preview'&&form){const f=$('#pv-'+form.dataset.kind);f.hidden=!f.hidden;if(f.hidden)return;
  const o=read(form);
  f.srcdoc=form.dataset.kind==='projects'?PV.doc({...(cur>=0?D.projects[cur]:{}),...o},D.categories.find(c=>c.id===o.category))
   :`<base href="${new URL('./',location.href).href}"><link rel="stylesheet" href="css/style.css"><body><div class="wrap art-page" style="padding-top:30px"><div class="body">${o.html}</div></div></body>`}
 if((act==='img'||act==='doc')&&form){const i=$('#ifile'),ta=form.elements.html;i.accept=act==='img'?'image/*':DOC_TYPES;
  i.onchange=async()=>{try{const f=i.files[0];if(!f)return;const p=await Files.upload(f);ins(ta,act==='img'?`<img src="${p}" alt="">\n`:`<p><a href="${p}" download>${E(f.name)}</a></p>\n`);ok('Uploaded and inserted.')}catch(x){bad(x)}i.value=''};i.click()}
});

/* colour picker sync — keeps the hex input and colour swatch in step as you type */
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.matches&&t.matches('[data-color]'))t.form.elements[t.dataset.color].value=t.value;
 else if(t.name&&t.form){const pk=t.form.querySelector(`[data-color="${t.name}"]`);if(pk&&/^#[0-9a-f]{6}$/i.test(t.value))pk.value=t.value}
 if(t.getAttribute&&t.getAttribute('aria-invalid')){t.removeAttribute('aria-invalid');const m=document.getElementById((t.id||t.name)+'_err');if(m)m.remove()}
});
/* previews refresh when a path is committed (leaving the field / pressing Enter), never per keystroke */
document.addEventListener('change',async e=>{
 const i=e.target;
 if(i.matches('input[data-up]')){
  const form=i.form,n=i.dataset.up,bar=$(`[data-bar="${n}"]`,form);
  try{bar.hidden=false;form.elements[n].value=await Files.upload(i.files[0],v=>bar.value=v);form.elements[n].dispatchEvent(new Event('input',{bubbles:true}));previews(form);ok('Uploaded. Now click Save.')}catch(x){bad(x)}
  bar.hidden=true;i.value='';return}
 if(i.form&&i.form.querySelector('[data-preview]')&&i.type==='text')previews(i.form)});

/* ---------- Site content (data/about.js, data/contact.js, data/stats.js) ---------- */
function showSite(){const S=D.site=D.site||{};fill(FORM.site,{...S,stats:(D.stats||[]).map(x=>x.v+' | '+x.l).join('\n')})}
FORM.site.addEventListener('submit',e=>{e.preventDefault();withLock(FORM.site,async()=>{const S=D.site=D.site||{},o=read(FORM.site),errs=validate('site',o);if(errs.length)return flag(FORM.site,errs);clearFlags(FORM.site);const backup=[JSON.stringify(S),JSON.stringify(D.stats)];
 for(const[n,v]of Object.entries(o))if(n!=='stats')S[n]=v;
 D.stats=o.stats.split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const r=l.split('|');return{v:r[0].trim(),l:r.slice(1).join('|').trim()}});
 if(await save()){}else{D.site=JSON.parse(backup[0]);D.stats=JSON.parse(backup[1])}})});

/* ---------- Pages & CSS (data/extras.js, data/styles.js) ---------- */
function showPages(){fill(FORM.pages,D.custom)}
FORM.pages.addEventListener('submit',e=>{e.preventDefault();withLock(FORM.pages,async()=>{const backup=JSON.stringify(D.custom);Object.assign(D.custom,read(FORM.pages));
 if(await save()){}else D.custom=JSON.parse(backup)})});

/* ---------- Users (data/users.js) ---------- */
function showUsers(){
 $('#h-me').textContent='My account ('+me.name+')';
 $('#f-pw').reset();$('#f-newuser').reset();
 const admin=me.role==='admin';$('#admin-users').hidden=!admin;
 if(admin)$('#list-users').innerHTML=Auth.list().map(u=>`<li><span>${E(u.name)}<small>${u.role==='admin'?'Admin (everything)':'Editor (content only)'}</small></span><button type="button" class="b ghost" data-cp="${E(u.name)}">Change password</button><button type="button" class="b ghost" data-rm="${E(u.name)}">Delete</button></li>`).join('')}
$('#f-pw').addEventListener('submit',e=>{e.preventDefault();const f=e.target.elements;withLock(e.target,async()=>{
 try{if(f.new.value!==f.new2.value)throw new Error('Passwords do not match');if(!await Auth.verify(me.name,f.old.value))throw new Error('Current password is wrong');await Auth.setPassword(me.name,f.new.value);ok('Password changed (saved in data/users.js)');showUsers()}catch(x){bad(x)}})});
$('#f-newuser').addEventListener('submit',e=>{e.preventDefault();const f=e.target.elements;withLock(e.target,async()=>{
 try{const c=await Auth.create(f.username.value,f.password.value,f.role.value);tell('User created','Give this recovery code to the user. It is shown only once.',c);showUsers()}catch(x){bad(x)}})});
$('#dm-copy').addEventListener('click',()=>{navigator.clipboard&&navigator.clipboard.writeText($('#dm-code').value).then(()=>ok('Recovery code copied'))});
$('#list-users').addEventListener('click',async e=>{
 const cp=e.target.closest('[data-cp]'),rm=e.target.closest('[data-rm]');
 if(cp){const p=await ask('Change password','New password for '+cp.dataset.cp+' (10+ characters)','password');if(!p)return;try{await Auth.setPassword(cp.dataset.cp,p);ok('Password changed')}catch(x){bad(x)}}
 if(rm){if(!await sure('Delete user '+rm.dataset.rm+'?'))return;try{await Auth.remove(rm.dataset.rm);if(rm.dataset.rm.toLowerCase()===me.name.toLowerCase()){Auth.logout();location.replace('login.html')}else showUsers()}catch(x){bad(x)}}});

/* ---------- Media ---------- */
async function showMedia(){const files=await Files.list();
 $('#list-media').innerHTML=files.map(f=>`<li><span><a href="${E(f.path)}" target="_blank" rel="noopener">${E(f.name)}</a><small>${E(f.path)} · ${(f.size/1048576).toFixed(2)} MB</small></span><button type="button" class="b ghost" data-cpy="${E(f.path)}">Copy path</button><button type="button" class="b ghost" data-fx="${E(f.path)}">Delete</button></li>`).join('')||'<li><span>No files yet</span></li>'}
$('#m_file').addEventListener('change',async e=>{const bar=$('#m_bar');try{bar.hidden=false;await Files.upload(e.target.files[0],v=>bar.value=v);ok('Uploaded.')}catch(x){bad(x)}bar.hidden=true;e.target.value='';showMedia()});
$('#list-media').addEventListener('click',async e=>{
 const c=e.target.closest('[data-cpy]'),x=e.target.closest('[data-fx]');
 if(c){navigator.clipboard&&navigator.clipboard.writeText(c.dataset.cpy);ok('Path copied')}
 if(x&&await sure('Delete this file?')){try{await Files.del(x.dataset.fx)}catch(err){bad(err)}showMedia()}});

/* ---------- tabs + start ---------- */
function render(){
 $$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
 $$('.view').forEach(v=>v.hidden=v.id!=='v-'+tab);
 if(tab==='projects'||tab==='posts')showItems(tab);else if(tab==='site')showSite();else if(tab==='pages')showPages();else if(tab==='users')showUsers();else if(tab==='media')showMedia()}

(async()=>{
 if(!Auth.has())return location.replace('setup.html');
 me=Auth.session();if(!me)return location.replace('login.html');
 try{await Connect.ensure();const n=await Files.recover();if(n)Toast.success('An interrupted save was finished ('+n+' file'+(n>1?'s':'')+' written).',8000);D=await Files.loadData()}catch(e){Toast.error(e.message);document.body.innerHTML='<div class="err-card" role="alert"><span class="err-ic">!</span><div><h2>The admin could not start</h2><p>'+E(e.message)+'</p><div class="err-act"><button type="button" class="b" id="rt">Try again</button><button type="button" class="b ghost" id="st">Change storage</button></div></div></div>';$('#rt').onclick=()=>location.reload();$('#st').onclick=async()=>{await Backend.forget();location.reload()};return}
 /* Clear any old localStorage drafts from previous versions — no longer used */
 try{Object.keys(localStorage).filter(k=>k.startsWith('ak.draft.')).forEach(k=>localStorage.removeItem(k))}catch(e){}
 const B=Backend.get();
 $('#who').textContent='Signed in as '+me.name+' ('+me.role+') · saving to '+(B.kind==='github'?'GitHub '+B.label:'folder "'+B.label+'"');
 $$('#tabs [data-admin]').forEach(b=>b.hidden=me.role!=='admin');
 const kept={};
 $('#tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;kept[tab]=cur;tab=b.dataset.t;const n=kept[tab];cur=(D[tab]&&n>=0&&n<D[tab].length)?n:-1;render()};
 $('#out').onclick=e=>{e.preventDefault();Auth.logout();location.replace('login.html')};
 $('#chg').onclick=async e=>{e.preventDefault();await Backend.forget();location.reload()};
 render();
 /* sign out after 30 minutes without activity */
 Auth.touch();['pointerdown','keydown','scroll'].forEach(ev=>addEventListener(ev,()=>Auth.touch(),{passive:true}));
 setInterval(()=>{if(!Auth.session()){Toast.warn('You were signed out after 30 minutes without activity. Unsaved changes in the form were not saved.',60000);setTimeout(()=>location.replace('login.html'),2500)}},15000)})();
