/* setup.html: first run only. Creates the first admin in data/users.js and shows a recovery code once. */
const q=s=>document.querySelector(s);
if(Auth.has())location.replace('login.html');
q('#sf').onsubmit=async e=>{e.preventDefault();const out=q('#se');out.textContent='';
 const fail=m=>{out.textContent=m;Toast.error(m)};
 if(q('#sp').value!==q('#sp2').value)return fail('Passwords do not match.');
 try{const u=q('#su').value,code=await Auth.create(u,q('#sp').value,'admin');await Auth.login(u,q('#sp').value);
  q('#sf').innerHTML=`<h1>Account created ✓</h1><p>Save this <b>recovery code</b>. It is the only way to reset a forgotten password, and it is shown just once:</p><div class="codebox">${esc(code)}</div><button class="b" id="go" type="button">Continue to admin</button>`;q('#go').onclick=()=>location.replace('admin.html')}
 catch(x){fail(x.message)}};
