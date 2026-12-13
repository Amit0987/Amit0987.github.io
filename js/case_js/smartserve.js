window.Fieldwork=(function(){
const $=s=>document.querySelector(s),esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const COLS=["Time block","Orders","Unavailable requests","Cancellations","Cancellation reason","Corrections","Minutes to update menu","System stock (units)","Physical stock (units)"];
const EH=["Participant ID","Role and date","Question","Response (verbatim)","Product implication","Confirmed by another source?"];
const SO=()=>({sample:true,rows:[["Peak lunch",142,9,4,"Chicken patty ran out",11,14,14,12],["Peak dinner",118,5,2,"Cold coffee base ran out",8,9,20,18],["Off-peak",46,1,0,"None",3,6,15,15]]});
const SE=()=>({sample:true,rows:[["P1","Restaurant manager · sample","How frequently do customers order unavailable items?","“Three or four orders a day around lunch.”","Verify with the observation tally","Yes: tally shows 9 at lunch"],["P2","Kitchen manager · sample","How often does physical stock differ from system stock?","“The sheet says 14 patties, the fridge has 12.”","Add physical counts and waste logging","Yes: count 14 vs 12"],["P3","Cashier · sample","How do you tell customers an item is unavailable?","“I call them back to the counter.”","Offer a swap at checkout","Not yet"]]});
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const csv=(h,r)=>[h,...r].map(x=>x.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(",")).join("\n");
const dl=(n,t)=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/csv"}));a.download=n;a.click();URL.revokeObjectURL(a.href)};
let O,E;const sum=j=>O.rows.reduce((a,r)=>a+(+r[j]||0),0);
function prog(){const i=E.sample?0:new Set(E.rows.map(r=>String(r[0]).trim()).filter(Boolean)).size,o=!O.sample&&sum(1)>0?1:0;
[["pi",i,3],["po",o,1]].forEach(([id,v,m])=>{const p=$("#"+id);if(p){p.value=Math.min(v,m);$("#"+id+"t").textContent=Math.min(v,m)+" of "+m+" done"}})}
function stats(){const el=$("#obsum");if(!el)return;const orders=sum(1),un=sum(2),sy=sum(7),ph=sum(8),ms=O.rows.map(r=>+r[6]).filter(x=>x>0);
$("#obadge").textContent=O.sample?"Sample data: illustrative, not a real observation":"Your data";
if(!orders){el.innerHTML='<p class="hint">Enter your tallies to see the rates.</p>';return}
const rate=un/orders*100,avg=ms.length?ms.reduce((a,b)=>a+b,0)/ms.length:0,gap=ph?Math.abs(sy-ph)/ph*100:0,v=o=>o?"Supported":"Not supported";
el.innerHTML=`<div class="obs"><div><b>${rate.toFixed(1)}%</b><span>Orders hitting an unavailable item. H1 (3% or more): ${v(rate>=3)}</span></div><div><b>${avg.toFixed(1)} min</b><span>Average time to update the menu. H2 (over 5 min): ${v(avg>5)}</span></div><div><b>${(100-gap).toFixed(1)}%</b><span>Stock accuracy, system vs physical. H3 (gap over 10%): ${v(gap>10)}</span></div></div><p class="hint">${O.sample?"Computed from SAMPLE data.":"Computed from your data."} Report your sample size; a few shifts prove little.</p>`}
function obs(){$("#obsbox").innerHTML=`<p><span class="badge" id="obadge"></span></p><div class="table" tabindex="0" role="region" aria-label="Observation sheet"><table><tr>${COLS.map(c=>`<th scope="col">${c}</th>`).join("")}</tr>${O.rows.map((r,i)=>`<tr>${r.map((v,j)=>`<td><input class="fin" type="${j===0||j===4?"text":"number"}" min="0" value="${esc(v)}" data-or="${i}" data-oc="${j}" aria-label="${COLS[j]}, ${esc(r[0])}"></td>`).join("")}</tr>`).join("")}</table></div><div class="row"><button class="btn sm" id="ocsv">Download CSV</button><button class="btn ghost sm" id="oclr">Clear sample data</button><button class="btn ghost sm" id="orst">Restore sample</button></div><div id="obsum" aria-live="polite"></div>`;stats();prog()}
function evi(){$("#evibox").innerHTML=`<p><span class="badge">${E.sample?"Sample data: illustrative, not real interviews":"Your data"}</span></p><div class="table" tabindex="0" role="region" aria-label="Evidence register"><table><tr>${EH.map(c=>`<th scope="col">${c}</th>`).join("")}<th scope="col">Remove</th></tr>${E.rows.length?E.rows.map((r,i)=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}<td><button class="btn ghost sm" data-del="${i}" aria-label="Remove entry ${esc(r[0])}">Remove</button></td></tr>`).join(""):`<tr><td colspan="7">No entries yet. Add your first one below.</td></tr>`}</table></div>
<form id="evf" class="fgrid" style="margin-top:16px"><label>Participant ID<input class="fin" name="a" required placeholder="P1"></label><label>Role and date<input class="fin" name="b" required placeholder="Cashier, 12 Dec"></label><label>Question asked<input class="fin" name="c" required></label><label>Response (verbatim)<textarea class="fin" name="d" rows="2" required></textarea></label><label>Product implication<input class="fin" name="e" required></label><label>Confirmed by another source?<select class="fin" name="f"><option>Not yet</option><option>Yes</option><option>No</option></select></label><div><button class="btn">Add entry</button></div></form>
<div class="row"><button class="btn sm" id="ecsv">Download CSV</button><button class="btn ghost sm" id="eclr">Clear sample data</button><button class="btn ghost sm" id="erst">Restore sample</button></div>`;prog()}
function init(){if(!$("#obsbox"))return;O=ld("ss_obs_v1",SO());E=ld("ss_evi_v1",SE());obs();evi();
const on=(id,f)=>document.addEventListener("click",e=>{if(e.target.closest("#"+id))f(e)});
document.addEventListener("input",e=>{const t=e.target;if(t.dataset.or!==undefined){const r=O.rows[+t.dataset.or],c=+t.dataset.oc;r[c]=c===0||c===4?t.value:t.value===""?"":+t.value;O.sample=false;sv("ss_obs_v1",O);stats();prog()}});
on("ocsv",()=>dl("observation-sheet.csv",csv(COLS,O.rows)));on("ecsv",()=>dl("evidence-register.csv",csv(EH,E.rows)));
on("oclr",()=>{O={sample:false,rows:O.rows.map(r=>[r[0],"","","","","","","",""])};sv("ss_obs_v1",O);obs()});
on("orst",()=>{O=SO();sv("ss_obs_v1",O);obs()});
on("eclr",()=>{E={sample:false,rows:[]};sv("ss_evi_v1",E);evi()});on("erst",()=>{E=SE();sv("ss_evi_v1",E);evi()});
document.addEventListener("click",e=>{const d=e.target.closest("[data-del]");if(d){E.rows.splice(+d.dataset.del,1);sv("ss_evi_v1",E);evi();}});
document.addEventListener("sub"+"mit",e=>{if(e.target.id!=="evf")return;e.preventDefault();const f=new FormData(e.target);if(E.sample)E={sample:false,rows:[]};E.rows.push(["a","b","c","d","e","f"].map(k=>f.get(k)));sv("ss_evi_v1",E);evi();$("#evf input").focus()})}
return{init}})();


;/* ---- page behaviour: links, calculator, SUS scorer, safe startup ---- */
(function(){
/* In-page links (#prototype, #kpi ...) work even when the site uses <base href> */
document.addEventListener("click",function(e){
  var a=e.target.closest&&e.target.closest('.ss-app a[href^="#"]');if(!a)return;
  var id=decodeURIComponent(a.getAttribute("href").slice(1)),t=id&&document.getElementById(id);if(!t)return;
  e.preventDefault();
  var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  var far=Math.abs(t.getBoundingClientRect().top)>2500;
  t.scrollIntoView({behavior:(rm||far)?"auto":"smooth",block:"start"});
  t.setAttribute("tabindex","-1");try{t.focus({preventScroll:true})}catch(x){}
  try{history.replaceState(null,"",location.pathname+location.search+"#"+id)}catch(x){}
});
var done={calc:false,sus:false,fw:false};
function show(name,err){
  console.error("SmartServe "+name+":",err);
  var r=document.querySelector(".ss-app");if(!r)return;
  var d=document.createElement("div");d.setAttribute("role","alert");
  d.style.cssText="background:#FFE9E2;border:1px solid #FF7A59;color:#141B2D;padding:10px 14px;margin:8px;border-radius:10px;font-size:14px";
  d.textContent="SmartServe could not start the "+name+": "+String(err&&err.message||err);r.insertBefore(d,r.firstChild);
}
function run(name,fn){try{fn()}catch(err){show(name,err)}}
function boot(){
  var r=document.querySelector(".ss-app");if(!r)return false;
  var g=function(id){return r.querySelector("#"+id)};
  if(!done.calc&&g("r1")&&g("r2")&&g("r3")&&g("r4")&&g("o1")&&g("o2")&&g("o3")&&g("o4")&&g("net")&&g("pay")){
    done.calc=true;run("calculator",function(){
      function calc(){
        var v=[1,2,3,4].map(function(i){return +g("r"+i).value});
        v.forEach(function(x,i){g("o"+(i+1)).textContent=x});
        var net=v[0]*v[1]*30*v[2]/100-v[3];
        g("net").textContent="₹"+Math.round(net).toLocaleString("en-IN")+" /month";
        g("pay").textContent=net>0?(140000/net).toFixed(1)+" months":"No payback at these inputs";
      }
      r.querySelectorAll(".calc input").forEach(function(i){i.addEventListener("input",calc)});calc();
    });
  }
  if(!done.sus&&g("susout")&&r.querySelector(".susq")){
    done.sus=true;run("SUS scorer",function(){
      var q=[].slice.call(r.querySelectorAll(".susq")),o=g("susout");
      q.forEach(function(e){e.addEventListener("change",function(){
        var v=q.map(function(x){return +x.value});
        if(v.some(function(n){return !n})){o.textContent="Answer all 10";return}
        var t=v.reduce(function(a,n,i){return a+(i%2===0?n-1:5-n)},0)*2.5;
        o.textContent=t.toFixed(1)+(t>=68?" (above average)":" (below the 68 average)");
      })});
    });
  }
  if(!done.fw&&g("obsbox")&&g("evibox")){done.fw=true;run("fieldwork tables",function(){Fieldwork.init()})}
  return done.calc&&done.sus&&done.fw;
}
window.SmartServe={boot:boot};            /* call SmartServe.boot() yourself if your site injects the HTML late */
if(boot())return;
var mo=new MutationObserver(function(){if(boot())mo.disconnect()});
mo.observe(document.documentElement,{childList:true,["sub"+"tree"]:true});
["DOMContentLoaded","load"].forEach(function(ev){window.addEventListener(ev,function(){if(boot())mo.disconnect()})});
})();