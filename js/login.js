/* login.html: sign in against data/users.js, or reset a forgotten password with the recovery code */
const q=s=>document.querySelector(s);
if(!Auth.has())location.replace('setup.html');else if(Auth.session())location.replace('admin.html');
/* simple brake on guessing: 5 wrong tries lock the form for 60 seconds (this tab) */
const LK='pf_lock',wait=()=>{try{const l=JSON.parse(sessionStorage.getItem(LK)||'{}');return l.until>Date.now()?Math.ceil((l.until-Date.now())/1000):0}catch(e){return 0}};
const fail=(el,m)=>{el.textContent=m;Toast.error(m)};
q('#lf').onsubmit=async e=>{e.preventDefault();const out=q('#le');out.textContent='';
 const w=wait();if(w)return fail(out,'Too many wrong attempts. Try again in '+w+' seconds.');
 const u=q('#lu').value.trim(),p=q('#pw').value;
 if(!u||!p)return fail(out,'Enter your username and password.');
 try{if(await Auth.login(u,p)){sessionStorage.removeItem(LK);return location.replace('admin.html')}
  const l=JSON.parse(sessionStorage.getItem(LK)||'{}'),n=(l.n||0)+1;sessionStorage.setItem(LK,JSON.stringify({n,until:n>=5?Date.now()+60000:0}));
  await new Promise(r=>setTimeout(r,500));fail(out,n>=5?'Too many wrong attempts. Try again in 60 seconds.':'Wrong username or password. '+(5-n)+' tries left.')}
 catch(x){fail(out,x.message)}};
q('#fg').onclick=e=>{e.preventDefault();q('#lf').hidden=true;q('#rf').hidden=false};
q('#bk').onclick=e=>{e.preventDefault();q('#rf').hidden=true;q('#lf').hidden=false};
q('#rf').onsubmit=async e=>{e.preventDefault();const out=q('#re');out.textContent='';
 if(!q('#ru').value.trim()||!q('#rc').value.trim()||!q('#rp').value)return fail(out,'Fill in the username, recovery code and new password.');
 try{const c=await Auth.reset(q('#ru').value,q('#rc').value,q('#rp').value);q('#rf').innerHTML=`<h1>Password changed ✓</h1><p>Your <b>new</b> recovery code (the old one no longer works). Save it somewhere safe:</p><div class="codebox">${esc(c)}</div><button class="b" id="rl" type="button">Go to login</button>`;q('#rl').onclick=()=>location.reload()}
 catch(x){fail(out,x.message)}};
