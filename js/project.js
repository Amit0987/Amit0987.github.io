/* Project page: project.html?id=slug (video, prototype link and custom HTML/CSS from data/projects.js) */
siteReady.then(D=>{
 const box=document.getElementById('projbox'),q=new URLSearchParams(location.search).get('id'),
  back=[{label:'All work',href:'index.html'}];
 if(D.missing.length)return showError(box,{title:'This project could not be loaded',text:'The file '+D.missing.join(', ')+' is missing or has a typing mistake.',actions:[{label:'Reload',onClick:()=>location.reload()},...back]});
 const p=D.projects.find(x=>x.id===q);
 if(!q)return showError(box,{kind:'info',title:'No project selected',text:'Open a project from the Work page.',actions:back});
 if(!p){document.title='Project not found — Amit Kumar';return showError(box,{title:'Project not found',text:'There is no project called “'+q+'”. It may have been renamed or removed.',actions:back})}
 const c=D.categories.find(x=>x.id===p.category);setMeta(p.title+' — Amit Kumar',(p.summary||'').replace(/\s+/g,' ').slice(0,155),safeUrl(p.image));
 box.innerHTML=PV.top(p,c);
 PV.apply(p);
 /* the page CSS file named in data/projects.js (cf) is linked as a normal stylesheet */
 if(!p.css&&safeUrl(p.cf)){const l=document.createElement('link');l.rel='stylesheet';l.href=p.cf;document.head.append(l)}
 const body=box.querySelector('.body');if(p.html==null&&p.hf||p.html)loadBody(p,body);else if(!p.video&&!p.image&&!p.link)loadBody(p,body)});
