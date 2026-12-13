/* Blog list page: posts come from data/posts.js */
siteReady.then(D=>{
 const box=document.getElementById('posts'),F=document.querySelector('.filters');
 if(D.missing.length){F.hidden=true;return showError(box,{title:'Posts could not be loaded',text:'The file '+D.missing.join(', ')+' is missing or has a typing mistake.',actions:[{label:'Reload',onClick:()=>location.reload()}]})}
 if(!D.posts.length){F.hidden=true;return showError(box,{kind:'info',title:'No posts yet',text:'Nothing has been published yet. Please check back soon.'})}
 box.innerHTML=D.posts.map(p=>`<a class="post" data-c="${esc(p.category)}" href="post.html?id=${encodeURIComponent(p.id)}"><time>${esc(p.date)}</time><div><h2>${esc(p.title)}</h2><p>${esc(p.summary)}</p></div><span class="rd">${esc(p.read)}</span></a>`).join('');
 const note=document.createElement('div');box.after(note);
 F.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
  F.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));let n=0;
  box.querySelectorAll('.post').forEach(p=>{p.hidden=!(b.dataset.f==='all'||p.dataset.c===b.dataset.f);if(!p.hidden)n++});
  if(n)note.innerHTML='';else showError(note,{kind:'info',title:'Nothing here yet',text:'No posts in this category yet.',actions:[{label:'Show all posts',onClick:()=>F.querySelector('[data-f=all]').click()}]})}))});
