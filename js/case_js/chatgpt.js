document.querySelectorAll('.kb').forEach(function(k){['qwertyuiop','asdfghjkl','zxcvbnm'].forEach(function(r){var d=document.createElement('div');r.split('').forEach(function(c){var s=document.createElement('span');s.textContent=c;d.appendChild(s)});k.appendChild(d)})});

(function(){
'use strict';
var $=function(i){return document.getElementById(i)};
if(!$('pp'))return;
var S='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
var I={menu:S+'<path d="M4 8h16M4 16h10"/></svg>',edit:S+'<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/></svg>',plus:S+'<path d="M12 5v14M5 12h14"/></svg>',
mic:S+'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',send:S+'<path d="M12 19V5M6 11l6-6 6 6"/></svg>',
stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="7" width="10" height="10" rx="2"/></svg>',
copy:S+'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg>',
up:S+'<path d="M7 11v9H4v-9zM7 11l4-8c2 0 3 1 3 3v3h5a2 2 0 0 1 2 2l-1 6a2 2 0 0 1-2 2H7"/></svg>',
re:S+'<path d="M20 11a8 8 0 1 0-2 6M20 4v7h-7"/></svg>',chev:S+'<path d="M6 9l6 6 6-6"/></svg>',x:S+'<path d="M6 6l12 12M18 6L6 18"/></svg>'};
var SAM=[
{n:'Sales analysis',say:'Analyze our sales date from the last three months and identify the main reasons for the decline.',bad:'sales date',re:/sales/,ans:'Here are the main reasons for the sales decline:\n- Lower demand in the key market\n- Stronger competition\n- Seasonal factors\nWant me to go deeper on any of these?'},
{n:'Leave email',say:'Draft an email to my manager asking for live from Monday to Wednesday.',bad:'for live',re:/email|leave/,ans:'Here is a draft:\n\nHi, I would like to request time off from Monday to Wednesday. Please let me know if that works for the team.\n\nThanks'},
{n:'Board summary',say:'Summarize this report in five bullet points for the bored meeting.',bad:'bored meeting',re:/summar|report/,ans:'Here is a five-point summary:\n- The goal\n- Results so far\n- Risks\n- Budget\n- Next steps'}];
var CHIPS=['Summarize a document','Help me plan a trip','Write a professional email'];
var st={mode:'new',si:0,v:null,txt:''},chats=[],cur=null,gen=null,vt=null,atts=[],model='Auto';
var pp=$('pp');
pp.innerHTML='<div class="sb"><span>9:41</span><span>5G</span></div>'+
'<div class="hd"><button class="ib" id="bMenu" aria-label="Open menu">'+I.menu+'</button><button class="mdl" id="bMdl" aria-label="Choose model">ChatGPT <small id="mlab">Auto</small>'+I.chev+'</button><button class="ib" id="bNew" aria-label="New chat">'+I.edit+'</button></div>'+
'<div id="chat"><div class="home" id="home"><b>What can I help with?</b></div><div id="msgs"></div></div>'+
'<div class="dock"><div class="acts" id="rev" hidden><span class="hint">Check the words, then send.</span><button type="button" id="aRedo">Redo</button><button type="button" id="aClr">Clear</button><button type="button" class="g" id="aType">Switch to typing</button></div>'+
'<div class="atts" id="atts"></div><div class="cmp" id="cmp"><button class="ib" id="bPlus" aria-label="Add">'+I.plus+'</button><textarea id="ta" rows="1" placeholder="Ask anything" aria-label="Message"></textarea><button class="ib mic hot" id="bMic" aria-label="Dictate">'+I.mic+'</button><button class="go" id="bGo" aria-label="Send" hidden></button></div></div>'+
'<div class="vo" id="vo" hidden><div class="orb"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><b style="font-size:17px">Listening</b><div class="live"><small>Live transcript</small><span id="lv"></span></div><div class="vbtn"><button type="button" id="vCan">Cancel</button><button type="button" class="k" id="vStop">Stop recording</button></div></div>'+
'<div class="rvw" id="rvw" hidden><div class="rvh"><button type="button" id="rvX">Cancel</button><b>Review prompt</b><button type="button" class="rvs" id="rvS">Send</button></div><div class="rvb"><p class="rvn">Voice input. Read every word, fix anything the mic got wrong, then send.</p><textarea id="rta" aria-label="Edit your prompt"></textarea><div class="rvm"><span id="rwc"></span><span id="rhint" hidden></span></div><div class="acts"><button type="button" id="rRedo">Redo</button><button type="button" id="rClr">Clear</button><button type="button" class="g" id="rHint">Show hint</button></div></div></div>'+
'<div class="scr" id="scr"></div><div class="drw" id="drw"></div>'+
'<div class="menu" id="mdlm" hidden></div><div class="menu" id="plusm" hidden><button data-f="photo.jpg">Add photos</button><button data-f="report.pdf">Add files</button></div><div id="toast" hidden></div>';
var ta=$('ta'),msgs=$('msgs'),chat=$('chat');
function toast(t){var e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){e.hidden=true},1600)}
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function fmt(t){var out='',ul=false;t.split('\n').forEach(function(l){var m=/^- (.*)/.exec(l);if(m){if(!ul){out+='<ul>';ul=true}out+='<li>'+esc(m[1])+'</li>'}else{if(ul){out+='</ul>';ul=false}if(l.trim())out+='<p>'+esc(l)+'</p>'}});return out+(ul?'</ul>':'')}
function setBtn(){var has=ta.value.trim()||atts.length;$('bMic').hidden=!!(has||gen);var g=$('bGo');g.hidden=!(has||gen);g.innerHTML=gen?I.stop:I.send;g.setAttribute('aria-label',gen?'Stop':'Send')}
function grow(){ta.style.height='auto';ta.style.height=Math.min(ta.scrollHeight,96)+'px'}
function scroll(){chat.scrollTop=chat.scrollHeight}
function newChat(){if(cur&&!cur.m.length){draw();return}cur={t:'New chat',m:[]};chats.unshift(cur);draw()}
function draw(){msgs.innerHTML='';$('home').hidden=!!cur.m.length;cur.m.forEach(function(m){msgs.appendChild(mk(m))});scroll();
 $('rev').hidden=true;$('cmp').classList.remove('rv')}
function mk(m){var d=document.createElement('div');
 if(m.r==='u'){d.className='u';d.textContent=m.t;if(m.a){var s=document.createElement('small');s.textContent='Attached: '+m.a;d.appendChild(s)}}
 else{d.className='a';d.innerHTML='<div class="at">'+fmt(m.t)+'</div><div class="ac"><button data-a="copy" aria-label="Copy">'+I.copy+'</button><button data-a="up" class="'+(m.f==='up'?'on':'')+'" aria-label="Good response">'+I.up+'</button><button data-a="dn" class="dn '+(m.f==='dn'?'on':'')+'" aria-label="Bad response">'+I.up+'</button><button data-a="re" aria-label="Regenerate">'+I.re+'</button></div>'}
 d._m=m;return d}
function brain(q){var l=q.toLowerCase(),k;for(k=0;k<SAM.length;k++)if(SAM[k].re.test(l))return SAM[k].ans;
 if(/trip|travel|plan/.test(l))return 'Here is a simple plan:\n- Pick dates and a budget\n- Book travel and stay\n- List 3 things you want to see\n- Leave one free day';
 if(/^(hi|hello|hey)\b/.test(l))return 'Hello! What would you like to work on today?';
 return 'Here is a quick take on "'+q.slice(0,60)+(q.length>60?'...':'')+'":\n- Start with the goal\n- List what you already know\n- Take the smallest next step\nTell me more and I will be more specific.'}
function stream(m,el){var w=m.full.split(' '),n=0,at=el.querySelector('.at');el.classList.add('busy');at.innerHTML='<span class="dt"></span>';m.t='';
 gen=setTimeout(function tick(){n++;m.t=w.slice(0,n).join(' ');at.innerHTML=fmt(m.t);scroll();if(n>=w.length){end()}else gen=setTimeout(tick,45)},600);setBtn();
 function end(){gen=null;el.classList.remove('busy');setBtn()}
 stream.end=function(){clearTimeout(gen);gen=null;el.classList.remove('busy');if(!m.t)at.innerHTML=fmt(m.t='Stopped.');setBtn()}}
function reply(q){var m={r:'a',t:'',full:brain(q)},el=mk(m);msgs.appendChild(el);cur.m.push(m);stream(m,el);scroll()}
function send(){var t=ta.value.trim();if(!t&&!atts.length)return;if(gen)return;
 if(!t)t='Please look at the attached file.';
 $('home').hidden=true;var m={r:'u',t:t,a:atts.join(', ')};cur.m.push(m);if(cur.t==='New chat')cur.t=t;msgs.appendChild(mk(m));
 if(st.v){var sec=Math.round((Date.now()-st.v.t0)/100)/10,bad=t.toLowerCase().indexOf(SAM[st.v.si].bad)>-1;
  $('sT').textContent=sec.toFixed(1);$('sE').textContent=st.v.ed;$('sM').textContent=bad?'Yes':'No';$('ppRate').hidden=false;
  st.cur={mode:st.v.mode,sec:sec,ed:st.v.ed,bad:bad,conf:0};Array.prototype.forEach.call($('ppBtns').children,function(b){b.className=''});st.v=null}
 ta.value='';atts=[];drawAtts();grow();$('rev').hidden=true;$('cmp').classList.remove('rv');setBtn();scroll();reply(t)}
function drawAtts(){var a=$('atts');a.innerHTML='';atts.forEach(function(n,i){var s=document.createElement('span');s.className='att';s.textContent=n;var b=document.createElement('button');b.innerHTML=I.x;b.setAttribute('aria-label','Remove '+n);b.onclick=function(){atts.splice(i,1);drawAtts();setBtn()};s.appendChild(b);a.appendChild(s)})}
// voice
function listen(keep){var w=SAM[st.si].say.split(' '),n=0,o=keep&&st.v;st.v={t0:o?o.t0:Date.now(),ed:o?o.ed:0,si:st.si,mode:st.mode};st.txt='';$('lv').textContent='';$('vo').hidden=false;
 vt=setInterval(function(){n++;st.txt=w.slice(0,n).join(' ');$('lv').textContent=st.txt;if(n>=w.length){clearInterval(vt);setTimeout(function(){if(!$('vo').hidden)stop()},500)}},230)}
function stop(){clearInterval(vt);$('vo').hidden=true;if(!st.txt){st.v=null;return}
 if(st.mode==='old'){ta.value=st.txt;grow();setBtn();send()}else openReview()}
function openReview(){var r=$('rta');r.value=st.txt;$('rhint').hidden=true;$('rHint').textContent='Show hint';$('rvw').hidden=false;wc();r.focus({preventScroll:true});try{r.setSelectionRange(r.value.length,r.value.length)}catch(e){}}
function wc(){var n=$('rta').value.trim().split(/\s+/).filter(Boolean).length;$('rwc').textContent=n+(n===1?' word':' words')}
function cancel(){clearInterval(vt);$('vo').hidden=true;st.v=null}
$('bMic').onclick=function(){listen()};
$('rta').oninput=function(){if(st.v)st.v.ed++;wc()};
$('rvS').onclick=function(){var t=$('rta').value.trim();if(!t){toast('Add some words first');return}ta.value=t;$('rvw').hidden=true;grow();send()};
$('rvX').onclick=function(){$('rvw').hidden=true;st.v=null;ta.value='';grow();setBtn()};
$('rRedo').onclick=function(){$('rvw').hidden=true;listen(true)};
$('rClr').onclick=function(){$('rta').value='';if(st.v)st.v.ed++;wc();$('rta').focus({preventScroll:true})};
$('rHint').onclick=function(){var h=$('rhint'),s=SAM[st.v?st.v.si:st.si];h.hidden=!h.hidden;this.textContent=h.hidden?'Show hint':'Hide hint';h.textContent='The mic may have misheard \u201c'+s.bad+'\u201d.'};
$('vStop').onclick=stop;$('vCan').onclick=cancel;
$('aRedo').onclick=function(){ta.value='';grow();setBtn();listen()};
$('aClr').onclick=function(){ta.value='';if(st.v)st.v.ed++;grow();setBtn();ta.focus({preventScroll:true})};
$('aType').onclick=function(){ta.focus({preventScroll:true})};
ta.oninput=function(){if(st.v)st.v.ed++;grow();setBtn()};
ta.onkeydown=function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}};
$('bGo').onclick=function(){if(gen)stream.end();else send()};
// header, drawer, menus
function closeAll(){$('drw').classList.remove('on');$('scr').classList.remove('on');$('mdlm').hidden=true;$('plusm').hidden=true}
function drawer(){var d=$('drw');d.innerHTML='<button class="row nc" id="dNew">'+I.edit+'New chat</button><b>Chats</b>';
 chats.filter(function(c){return c.m.length}).forEach(function(c){var b=document.createElement('button');b.className='row'+(c===cur?' on':'');b.textContent=c.t;b.onclick=function(){if(gen)stream.end();cur=c;draw();closeAll()};d.appendChild(b)});
 if(!d.querySelector('.row:not(.nc)')){var p=document.createElement('span');p.style.cssText='color:#8a8a8a;padding:6px 8px;font-size:13px';p.textContent='Your chats will show here.';d.appendChild(p)}
 $('dNew').onclick=function(){newChat();closeAll()}}
$('bMenu').onclick=function(){drawer();$('drw').classList.add('on');$('scr').classList.add('on')};
$('scr').onclick=closeAll;
$('bNew').onclick=function(){if(gen)stream.end();ta.value='';atts=[];drawAtts();st.v=null;grow();setBtn();newChat();toast('New chat')};
$('bMdl').onclick=function(){var m=$('mdlm');if(!m.hidden){m.hidden=true;return}m.innerHTML='';['Auto','Fast','Thinking'].forEach(function(n){var b=document.createElement('button');b.textContent=n;if(n===model)b.className='on';b.onclick=function(){model=n;$('mlab').textContent=n;m.hidden=true};m.appendChild(b)});m.hidden=false};
$('bPlus').onclick=function(){$('plusm').hidden=!$('plusm').hidden};
Array.prototype.forEach.call($('plusm').children,function(b){b.onclick=function(){atts.push(b.getAttribute('data-f'));drawAtts();setBtn();$('plusm').hidden=true}});
CHIPS.forEach(function(c){var b=document.createElement('button');b.className='sg';b.textContent=c;b.onclick=function(){ta.value=c+': ';grow();setBtn();ta.focus({preventScroll:true})};$('home').appendChild(b)});
msgs.onclick=function(e){var b=e.target.closest('button[data-a]');if(!b)return;var el=b.closest('.a'),m=el._m,a=b.getAttribute('data-a');
 if(a==='copy'){try{navigator.clipboard.writeText(m.t)}catch(x){}toast('Copied')}
 else if(a==='up'||a==='dn'){m.f=m.f===a?'':a;el.querySelector('[data-a=up]').classList.toggle('on',m.f==='up');el.querySelector('[data-a=dn]').classList.toggle('on',m.f==='dn');if(m.f)toast('Thanks for the feedback')}
 else if(a==='re'&&!gen){m.full=brain(cur.m[cur.m.indexOf(m)-1].t);stream(m,el)}};
// side panel
function pick(box,fn){Array.prototype.forEach.call(box.children,function(b,i){b.onclick=function(){Array.prototype.forEach.call(box.children,function(x){x.classList.remove('on')});b.classList.add('on');fn(b,i)}})}
pick($('ppMode'),function(b){st.mode=b.getAttribute('data-m');toast(st.mode==='new'?'Proposed: review before send':'Current: sends on stop')});
SAM.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.textContent=s.n;if(!i)b.className='on';$('ppSam').appendChild(b)});
pick($('ppSam'),function(b,i){st.si=i});
for(var k=1;k<=5;k++)(function(k){var b=document.createElement('button');b.type='button';b.textContent=k;b.setAttribute('aria-label','Confidence '+k+' of 5');
 b.onclick=function(){if(!st.cur||st.cur.conf)return;st.cur.conf=k;b.className='on';var c=st.cur,t=$('ppLog');t.hidden=false;var r=t.querySelector('table').insertRow(-1);
 [c.mode==='new'?'Proposed':'Current',c.sec.toFixed(1)+' s',c.ed,c.bad?'Yes':'No',k+'/5'].forEach(function(v){r.insertCell(-1).textContent=v})};$('ppBtns').appendChild(b)})(k);
$('ppReset').onclick=function(){['sT','sE','sM'].forEach(function(i){$(i).textContent='–'});$('ppRate').hidden=true;st.cur=null;$('ppLog').hidden=true;var tb=$('ppLog').querySelector('table');while(tb.rows.length>1)tb.deleteRow(1)};
newChat();setBtn();
})();

(function(){
var dock=document.getElementById('dock');if(!dock)return;
var links=[].slice.call(dock.querySelectorAll('a')),
    secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
function mark(){var y=innerHeight*.4,k=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<y)k=i});
 links.forEach(function(a,i){var on=i===k;if(on!==a.classList.contains('on')){a.classList.toggle('on',on);if(on)dock.scrollTo({left:a.offsetLeft-dock.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}})}
addEventListener('scroll',mark,{passive:true});mark();
})();

(function(){
var d=document,$=function(i){return d.getElementById(i)},reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
d.documentElement.classList.add('js');
// waveform
var w=$('wave');if(w)for(var i=0;i<56;i++){var b=d.createElement('i');b.style.cssText='--h:'+(20+Math.round(Math.abs(Math.sin(i*.7)+Math.sin(i*.23))*38))+'%;--d:-'+(Math.random()*2.4).toFixed(2)+'s';w.appendChild(b)}
if(reduce&&w)w.querySelectorAll('i').forEach(function(x){x.style.animation='none'});
// hero dictation: speak, spot the mistake, fix it, send
var words='Analyze our sales date from the last three months and identify the main reasons for the decline.'.split(' '),hp=$('hp'),hc=$('hc'),T=[];
function step(n){['h1s','h2s','h3s'].forEach(function(id,k){$(id).classList.toggle('on',k===n)})}
function later(f,ms){T.push(setTimeout(f,ms))}
function line(fix){return words.map(function(x,k){return k===4?(fix?'<mark class="fix">data</mark>':'<mark class="bad">date</mark>'):x}).join(' ')}
function run(){T.forEach(clearTimeout);T=[];hs.classList.remove('on');hp.textContent='';hc.textContent='The mic is listening.';step(0);
 if(reduce){hp.innerHTML=line(1);hs.classList.add('on');step(2);hc.textContent='Fixed before sending.';return}
 words.forEach(function(x,k){later(function(){hp.innerHTML=words.slice(0,k+1).map(function(y,q){return q===4?'<mark class="bad">date</mark>':y}).join(' ')},400+k*170)});
 var t=400+words.length*170;
 later(function(){step(1);hc.textContent='The mic heard “date”. You spot it before it sends.'},t+300);
 later(function(){hp.innerHTML=line(1);hc.textContent='Fixed to “data”. You stayed in control.'},t+1900);
 later(function(){step(2);hs.classList.add('on');hc.textContent='Now it is safe to send.'},t+3100)}
var hs=$('hs');if(hs&&hp&&hc&&$('hr')){$('hr').onclick=run;run()}
// reveal charts once
var tg=[$('fun'),$('segs')].filter(Boolean);
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.3});tg.forEach(function(t){io.observe(t)})}else tg.forEach(function(t){t.classList.add('in')});
})();

(function(){var t=document.getElementById('try'),dk=document.getElementById('dock');
if(t&&dk&&'IntersectionObserver' in window)new IntersectionObserver(function(e){dk.classList.toggle('hide',e[0].isIntersecting)},{threshold:.05}).observe(t)})();

(function(){var b=document.getElementById('back');if(!b)return;
b.addEventListener('click',function(){if(history.length>1)history.back();else location.href='./'})})();
