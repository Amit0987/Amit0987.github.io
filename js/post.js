/* Article page: post.html?id=slug renders one article from data/posts.js */
siteReady.then(D=>{
 const box=document.getElementById('postbox'),q=new URLSearchParams(location.search).get('id'),
  back=[{label:'All posts',href:'blog.html'},{label:'Home',href:'index.html',ghost:true}];
 if(D.missing.length)return showError(box,{title:'This article could not be loaded',text:'The file '+D.missing.join(', ')+' is missing or has a typing mistake.',actions:[{label:'Reload',onClick:()=>location.reload()},...back]});
 const i=D.posts.findIndex(x=>x.id===q),p=D.posts[i];
 if(!q)return showError(box,{kind:'info',title:'No article selected',text:'Open an article from the blog list.',actions:back});
 if(!p){document.title='Article not found — Amit Kumar';return showError(box,{title:'Article not found',text:'There is no article called “'+q+'”. It may have been renamed or removed.',actions:back})}
 const n=D.posts.length>1?D.posts[(i+1)%D.posts.length]:null;
 setMeta(p.title+' — Amit Kumar',String(p.summary||'').replace(/\s+/g,' ').slice(0,155));
 box.innerHTML=`<a class="back floating-back-btn" href="blog.html" title="Back to all posts"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg> All posts</a><br><span class="tag">${esc(p.label||p.category)}</span><h1>${esc(p.title)}</h1><div class="meta">${esc(p.date)} · ${esc(p.read)} · By Amit Kumar</div><div class="body"></div>`+(n?`<a class="next" href="post.html?id=${encodeURIComponent(n.id)}"><span><small>Next article</small><b>${esc(n.title)}</b></span><span class="go">→</span></a>`:'');
 if(p.css){const st=document.createElement('style');st.textContent=p.css;document.head.append(st)}
 loadBody(p,box.querySelector('.body'))});
