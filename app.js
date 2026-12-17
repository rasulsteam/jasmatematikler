/* CHSB tayarlıq — tiykarǵı dvigatel. Modullar modullar/*.js da CHSB.modul({...}) arqalı dizimge alınadı. */
(function(){
'use strict';
const SB_URL='https://vcotwcnhxytbdleduumo.supabase.co';
const SB_KEY='sb_publishable_O5ym1WuxjgdlovSf4dUSDw_mvKwm5lP';
const TEST_KOD='0000';
const STEPS=['Tez tekseriw','Túsindiriw','Sheshilgen mısal','Qáteni tap','Shınıǵıw','Juwmaqlawshı tekseriw','Takırarlaw'];
const TAKROR_KUN=2;

/* ---------- járdemshi ---------- */
const $=(s,r=document)=>r.querySelector(s);
const el=(tag,attrs={},...kids)=>{const e=document.createElement(tag);for(const[k,v]of Object.entries(attrs)){if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else e.setAttribute(k,v)}for(const k of kids){if(k!=null)e.append(k)}return e};
const R={
  int:(a,b)=>a+Math.floor(Math.random()*(b-a+1)),
  pick:a=>a[Math.floor(Math.random()*a.length)],
  shuffle:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
  nz:(a,b)=>{let x;do{x=R.int(a,b)}while(x===0);return x}
};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
/* san kórinisi: 2.5 -> 2,5 ; -3 -> −3 */
const num=x=>{if(typeof x!=='number')return String(x);let s=(Math.round(x*1e9)/1e9).toString().replace('.',',');return s.replace('-','−')};
/* juwaptı kórsetiw: shekli onlıq bolsa — onlıq, bolmasa bólshek ({a/b}) */
const kas=x=>{if(typeof x!=='number'||Math.abs(x*1e4-Math.round(x*1e4))<1e-6)return num(x);
  for(let q=2;q<=9999;q++){const p=Math.round(x*q);if(Math.abs(p/q-x)<1e-10){const a=Math.abs(p),w=Math.floor(a/q);return(p<0?'-':'')+(w||'')+`{${a-w*q}/${q}}`}}return num(x)};
/* matematikalıq jazıw: $...$ ishinde {a/b} -> bólshek, ^n -> dáreje, * -> ·, - -> − , latın háripleri kursiv */
function fmtMath(s){
  let out='',i=0;
  const frac=()=>{ // {alım/bólim} (ishinde bir qabat {} bolıwı múmkin)
    let depth=0,j=i,parts=['',''],p=0;
    for(j=i+1;j<s.length;j++){const c=s[j];if(c==='{'){depth++;parts[p]+=c}else if(c==='}'){if(depth===0)break;depth--;parts[p]+=c}else if(c==='/'&&depth===0&&p===0){p=1}else parts[p]+=c}
    i=j+1;return `<span class="fr"><span>${fmtMath(parts[0])}</span><span>${fmtMath(parts[1])}</span></span>`;
  };
  while(i<s.length){
    const c=s[i];
    if(c==='{'){out+=frac();continue}
    if(c==='^'){let j=i+1,t='';if(s[j]==='('){j++;while(j<s.length&&s[j]!==')')t+=s[j++];j++}else{while(j<s.length&&/[0-9a-zn]/.test(s[j])&&t.length<3)t+=s[j++]}out+=`<sup>${fmtMath(t)}</sup>`;i=j;continue}
    if(c==='*'){out+='·';i++;continue}
    if(c==='-'){out+='−';i++;continue}
    if(c==='.'&&/\d/.test(s[i-1]||'')&&/\d/.test(s[i+1]||'')){out+=',';i++;continue}
    if(/[a-zA-Z]/.test(c)&&!/[a-zA-Z']/.test(s[i-1]||'')){let j=i;while(/[a-zA-Z]/.test(s[j]||''))j++;
      const w=s.slice(i,j);if(w.length<=3&&/^[a-z]+$/.test(w)||w.length===1){out+=[...w].map(ch=>`<i>${ch}</i>`).join('');i=j;continue}}
    if(c==='<'){const j=s.indexOf('>',i);if(j>i&&/[a-zA-Z/]/.test(s[i+1]||'')){out+=s.slice(i,j+1);i=j+1;continue}out+='&lt;';i++;continue}
    out+=c;i++;
  }
  return out;
}
const fmt=s=>String(s).replace(/\$([^$]+)\$/g,(_,m)=>`<span class="m">${fmtMath(m)}</span>`);
/* juwaptı oqıw: 5 ; -5 ; 2,5 ; 5/6 ; 2 1/3 */
function parseAns(t){
  t=String(t).trim().replace(/−/g,'-').replace(/\s+/g,' ').replace(',', '.');
  let m;
  if((m=t.match(/^(-?)(\d+) (\d+)\/(\d+)$/)))return (m[1]?-1:1)*(+m[2]+ +m[3]/ +m[4]);
  if((m=t.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/)))return +m[2]===0?NaN:+m[1]/ +m[2];
  if(/^-?\d+(\.\d+)?$/.test(t))return +t;
  return NaN;
}
const same=(a,b)=>Math.abs(a-b)<1e-7*Math.max(1,Math.abs(b));

/* ---------- saqlaw hám server ---------- */
const LS={get:(k,d)=>{try{const v=localStorage.getItem('chsb_'+k);return v?JSON.parse(v):d}catch(e){return d}},set:(k,v)=>localStorage.setItem('chsb_'+k,JSON.stringify(v))};
let user=LS.get('user',null); // {kod,ism,sinf,holat:{modul:{qadam,ozlashtirdi,takror}},diag:{modul:[t,j]}}
let online=null;
async function rpc(fn,args){
  const r=await fetch(`${SB_URL}/rest/v1/rpc/${fn}`,{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify(args)});
  if(!r.ok){const t=await r.text();throw new Error(t||r.status)}
  const tx=await r.text();return tx?JSON.parse(tx):null;
}
function setNet(v){online=v;const n=$('#net');if(n){n.className='net '+(v?'on':'off');n.textContent=v?'serverge baylanǵan':'oflayn — keyin jiberiledi'}}
function queue(row){if(!user||user.kod===TEST_KOD)return;const q=LS.get('navbat',[]);q.push({...row,vaqt:new Date().toISOString()});LS.set('navbat',q)}
let flushing=false;
async function flush(){
  if(flushing||!user||user.kod===TEST_KOD)return;flushing=true;
  try{
    if(user.oflayn){const r=await rpc('chsb_kir',{p_kod:user.kod});
      if(!r){flushing=false;LS.set('navbat',[]);LS.set('hnavbat',[]);user=null;LS.set('user',null);alertBad();return}
      user.ism=r.ism;user.sinf=r.sinf;delete user.oflayn;
      for(const h of r.holat||[]){const u=user.holat[h.modul];if(!u||(u.qadam||0)<h.qadam)user.holat[h.modul]={qadam:h.qadam,ozlashtirdi:h.ozlashtirdi,takror:h.takror}}
      saveUser();if(location.hash==='#/'||location.hash==='')render()}
    let q=LS.get('navbat',[]);
    while(q.length){const part=q.slice(0,100);await rpc('chsb_yoz',{p_kod:user.kod,p_qatorlar:part});q=LS.get('navbat',[]).slice(part.length);LS.set('navbat',q)}
    const hq=LS.get('hnavbat',[]);
    for(const h of hq){await rpc('chsb_holat_yoz',h)}
    LS.set('hnavbat',[]);setNet(true);
  }catch(e){setNet(false)}
  flushing=false;
}
setInterval(flush,15000);window.addEventListener('online',flush);
function saveUser(){LS.set('user',user)}
function alertBad(){render();const a=$('#app');if(a)a.prepend(el('div',{class:'card',style:'background:var(--orange-s)'},'Kod qáte eken. Muǵallimnen durıs kodtı sorap, qaytadan kiriń.'))}
function hol(mid){return user.holat[mid]||(user.holat[mid]={qadam:0,ozlashtirdi:null,takror:null})}
function setStep(mid,q,{oz=false,tak=false}={}){
  const h=hol(mid);h.qadam=Math.max(h.qadam,q);
  if(oz&&!h.ozlashtirdi)h.ozlashtirdi=new Date().toISOString();
  if(tak)h.takror=new Date().toISOString();
  saveUser();
  if(user.kod!==TEST_KOD){const hq=LS.get('hnavbat',[]);hq.push({p_kod:user.kod,p_modul:mid,p_qadam:q,p_ozlashtirdi:oz,p_takror:tak});LS.set('hnavbat',hq);flush()}
}
function log(mid,tur,togri,q,javob){queue({modul:mid,tur,togri,savol:(q&&q.id)||'',javob:javob==null?'':String(javob)})}

/* ---------- modullar ---------- */
const MODS={};const LIST={'6':[],'7':[]};
/* ---------- geometriyalıq sızılma ----------
 p:{A:[x,y]} ; seg:[['A','B',{t:belgi sanı,d:punktir,c:reń,l:'jazıw'}]] ; mu:[['P','V','Q','jazıw',{n:doǵa sanı,sq:tuwrı múyesh,c}]] ; fill:[[['A','B','C'],'reń']] ; nol:[jazılmaytuǵın noqatlar] ; dir:{A:[dx,dy]} */
function chizma(o){
  const W=o.w||300,H=o.h||220,P=30,N=Object.keys(o.p),xs=N.map(k=>o.p[k][0]),ys=N.map(k=>o.p[k][1]);
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),sc=Math.min((W-2*P)/((x1-x0)||1),(H-2*P)/((y1-y0)||1));
  const ox=(W-sc*(x1-x0))/2,oy=(H-sc*(y1-y0))/2,Q={};N.forEach(k=>Q[k]=[ox+sc*(o.p[k][0]-x0),H-oy-sc*(o.p[k][1]-y0)]);
  const n1=v=>v.toFixed(1),un=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/d,(b[1]-a[1])/d]};
  const cx=N.reduce((t,k)=>t+Q[k][0],0)/N.length,cy=N.reduce((t,k)=>t+Q[k][1],0)/N.length;
  const tx=(x,y,t,c,z)=>`<text x="${n1(x)}" y="${n1(y+5)}" text-anchor="middle" font-size="${z||15}" font-weight="700" fill="${c||'#1d2140'}" style="paint-order:stroke;stroke:#fff;stroke-width:4px">${t}</text>`;
  let g=`<svg class="geo" viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%;display:block;margin:8px auto;background:#fff;font-family:var(--fm)">`,top='';
  for(const[f,c]of o.fill||[])g+=`<polygon points="${f.map(k=>n1(Q[k][0])+','+n1(Q[k][1])).join(' ')}" fill="${c}"/>`;
  for(const[a,v,b,l,z={}]of o.mu||[]){const V=Q[v],u=un(V,Q[a]),w=un(V,Q[b]),c=z.c||'#7b5cff';
    if(z.sq){const r=12;g+=`<path d="M${n1(V[0]+u[0]*r)} ${n1(V[1]+u[1]*r)} L${n1(V[0]+(u[0]+w[0])*r)} ${n1(V[1]+(u[1]+w[1])*r)} L${n1(V[0]+w[0]*r)} ${n1(V[1]+w[1]*r)}" fill="none" stroke="${c}" stroke-width="2"/>`;continue}
    const half=Math.acos(Math.max(-1,Math.min(1,u[0]*w[0]+u[1]*w[1])))/2,r=z.r||(half<.3?34:22),sw=u[0]*w[1]-u[1]*w[0]>0?1:0;
    for(let i=0;i<(z.n||1);i++){const q=r+4*i;g+=`<path d="M${n1(V[0]+u[0]*q)} ${n1(V[1]+u[1]*q)} A${q} ${q} 0 0 ${sw} ${n1(V[0]+w[0]*q)} ${n1(V[1]+w[1]*q)}" fill="none" stroke="${c}" stroke-width="2"/>`}
    if(l){let m=[u[0]+w[0],u[1]+w[1]],d=Math.hypot(...m);if(d<.01){m=[-u[1],u[0]];d=1}const e=Math.min(62,Math.max(r+15,15/Math.max(.2,Math.sin(half))));top+=tx(V[0]+m[0]/d*e,V[1]+m[1]/d*e,l,c,14)}}
  const nb={};
  for(const[a,b,z={}]of o.seg||[]){const A=Q[a],B=Q[b],u=un(A,B),m=[(A[0]+B[0])/2,(A[1]+B[1])/2];(nb[a]=nb[a]||[]).push(u);(nb[b]=nb[b]||[]).push([-u[0],-u[1]]);
    g+=`<line x1="${n1(A[0])}" y1="${n1(A[1])}" x2="${n1(B[0])}" y2="${n1(B[1])}" stroke="${z.c||'#1d2140'}" stroke-width="${z.w||2.5}" ${z.d?'stroke-dasharray="6 5"':''} stroke-linecap="round"/>`;
    for(let i=0;i<(z.t||0);i++){const k=(i-(z.t-1)/2)*5,x=m[0]+u[0]*k,y=m[1]+u[1]*k;g+=`<line x1="${n1(x-u[1]*7)}" y1="${n1(y+u[0]*7)}" x2="${n1(x+u[1]*7)}" y2="${n1(y-u[0]*7)}" stroke="#e0533d" stroke-width="2.5"/>`}
    if(z.l){let k=[-u[1],u[0]];if(k[0]*(m[0]-cx)+k[1]*(m[1]-cy)<0)k=[-k[0],-k[1]];top+=tx(m[0]+k[0]*17,m[1]+k[1]*15,z.l,'#2f6bff',14)}}
  for(const k of N){if((o.nol||[]).includes(k))continue;let d=(o.dir||{})[k];
    if(!d){const v=(nb[k]||[]).reduce((t,u)=>[t[0]-u[0],t[1]-u[1]],[0,0]);let l=Math.hypot(...v);d=l>.15?[v[0]/l,v[1]/l]:un([cx,cy],Q[k])}
    g+=`<circle cx="${n1(Q[k][0])}" cy="${n1(Q[k][1])}" r="3" fill="#1d2140"/>`;top+=tx(Q[k][0]+d[0]*15,Q[k][1]+d[1]*15,k,null,16)}
  return g+top+'</svg>';
}
/* ---------- animaciyalar ----------
 jil(box,[[id,matematika,klass],...]) — aǵzalar jańa ornına jıljıp baradı (id birdey bolsa). Klasslar: tx (x lı), tn (san), tq (qızıl), tk (jasıl), ts (sızılǵan) */
const tinish=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function jil(box,toks){
  const eski={};box.querySelectorAll('[data-t]').forEach(e=>{eski[e.dataset.t]=[e.getBoundingClientRect(),e.dataset.m]});
  box.classList.add('jil');box.innerHTML='';
  const els=toks.map(([id,m,c])=>{const e=el('span',{class:'tok '+(c||''),'data-t':id,'data-m':m,html:fmt('$'+m+'$')});box.append(e);return e});
  if(tinish())return;
  els.forEach(e=>{const o=eski[e.dataset.t];if(!e.animate)return;
    if(!o){e.animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'none'}],{duration:450,delay:350,fill:'backwards',easing:'ease-out'});return}
    const n=e.getBoundingClientRect(),dx=o[0].left-n.left,dy=o[0].top-n.top;
    if(Math.abs(dx)+Math.abs(dy)>2)e.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:`translate(${dx/2}px,${dy/2-(Math.abs(dx)>60?34:0)}px)`},{transform:'none'}],{duration:850,easing:'ease-in-out'});
    if(o[1]!==e.dataset.m)e.animate([{background:'#ffd23f'},{background:'#ffd23f',offset:.7},{background:'transparent'}],{duration:1500})});
}
/* tárezi: T=tarezi(box,{l:[x sanı,1 sanı],r:[..]}) ; T.qoy({l:[..],r:[..],t:-1|0|1}) — jaǵdaydı ózgertedi (t>0 — oń jaq awır) */
function tarezi(box,m){
  const item=(x,y,t,k)=>t==='x'?`<g class="tz ${k}"><rect x="${x-17}" y="${y-34}" width="34" height="34" rx="7" fill="#2f6bff" stroke="#1d2140" stroke-width="2.5"/><text x="${x}" y="${y-10}" text-anchor="middle" font-size="21" fill="#fff" font-style="italic">x</text></g>`
    :`<g class="tz ${k}"><circle cx="${x}" cy="${y-13}" r="12" fill="#ffd23f" stroke="#1d2140" stroke-width="2.5"/><text x="${x}" y="${y-7}" text-anchor="middle" font-size="16" fill="#1d2140">1</text></g>`;
  const yuk=(cx,[nx,nu],s)=>{let g='';const wx=nx*38,cols=nu>6?4:Math.min(nu,3),wu=cols*27,x0=cx-(wx+wu)/2;
    for(let i=0;i<nx;i++)g+=item(x0+19+i*38,178,'x',`${s}x${i}`);
    for(let i=0;i<nu;i++)g+=item(x0+wx+14+(i%cols)*27,178-Math.floor(i/cols)*26,'1',`${s}u${i}`);return g};
  const lagan=(cx,s)=>`<g class="tp" data-s="${s}"><path d="M${cx} 70 L${cx-70} 180 M${cx} 70 L${cx+70} 180" stroke="#1d2140" stroke-width="2" fill="none"/>${yuk(cx,m[s],s)}<path d="M${cx-84} 180 H${cx+84} Q${cx} 212 ${cx-84} 180z" fill="#ff8a1f" stroke="#1d2140" stroke-width="3"/></g>`;
  box.innerHTML=`<svg class="svg" viewBox="0 0 480 250" style="max-width:460px;margin:0 auto"><path d="M240 62 V232 M180 236 H300" stroke="#1d2140" stroke-width="8" stroke-linecap="round"/><g class="ty"><path d="M110 70 H370" stroke="#1d2140" stroke-width="8" stroke-linecap="round"/></g><circle cx="240" cy="68" r="10" fill="#ff8a1f" stroke="#1d2140" stroke-width="3"/>${lagan(110,'l')}${lagan(370,'r')}</svg>`;
  return{qoy(o){const t=o.t||0;box.querySelector('.ty').style.transform=`rotate(${t*7}deg)`;
    box.querySelector('[data-s=l]').style.transform=`translateY(${-t*16}px)`;box.querySelector('[data-s=r]').style.transform=`translateY(${t*16}px)`;
    for(const s of['l','r']){for(let i=0;i<m[s][0];i++)box.querySelector('.'+s+'x'+i).classList.toggle('ket',i>=o[s][0]);for(let i=0;i<m[s][1];i++)box.querySelector('.'+s+'u'+i).classList.toggle('ket',i>=o[s][1])}}};
}
/* PVQ múyeshiniń graduslıq ólshemi koordinatalar boyınsha (tekseriw ushın) */
const burchak=(p,v,q)=>{const a=Math.atan2(p[1]-v[1],p[0]-v[0]),b=Math.atan2(q[1]-v[1],q[0]-v[0]);let d=Math.abs(a-b)*180/Math.PI;return d>180?360-d:d};
const CHSB={R,fmt,num,gcd,el,chizma,burchak,jil,tarezi,modul(m){MODS[m.id]=m},dizim(sinf,arr){LIST[sinf]=arr}};
window.CHSB=CHSB;

/* ---------- soraw vidjeti ----------
 q: {q, tur:'son'|'tanla', javob, variantlar?, yordam?:[], yechim?:[], id}
 opt: {hint:true/false, onDone(togri,javob)} */
function ask(box,q,opt){
  const hint=opt.hint!==false;let tries=0,done=false;CHSB._last=q;
  const card=el('div',{class:'card'});
  if(opt.label)card.append(el('div',{class:'small mut',html:opt.label}));
  card.append(el('div',{class:'q',html:fmt(q.q)}));
  const fb=el('div',{class:'fb'});
  const finish=(ok,ans)=>{
    if(done)return;done=true;
    const sol=q.yechim&&q.yechim.length?'<ol class="sol">'+q.yechim.map(s=>`<li>${fmt(s)}</li>`).join('')+'</ol>':'';
    fb.className='fb show '+(ok?'ok':'no');
    fb.innerHTML=ok?((tries?'✅ Durıs (kómek penen).':'✅ Durıs!')+(tries>0&&sol?'<details><summary>Sheshimdi kóriw</summary>'+sol+'</details>':'')):(`❌ Durıs juwap: <b>${fmt(q.tur==='tanla'?q.variantlar[q.javob]:'$'+kas(q.javob)+'$')}</b>`+sol);
    const nx=el('button',{class:'btn main',onclick:()=>{nx.disabled=true;opt.onDone(ok&&tries===0,ans)}},'Dawam etiw →');
    fb.append(el('div',{style:'margin-top:8px'},nx));setTimeout(()=>nx.focus(),50);
  };
  const wrong=(ans)=>{
    tries++;
    if(hint&&q.yordam&&tries<=q.yordam.length){fb.className='fb show hint';fb.innerHTML='💡 '+fmt(q.yordam[tries-1])+'<div class="small mut">Jáne bir ret urınıp kóriń.</div>';return}
    finish(false,ans);
  };
  if(q.tur==='tanla'){
    const box2=el('div',{class:'opts'});
    q.variantlar.forEach((v,i)=>{const b=el('button',{class:'opt',html:`<b>${'ABCDE'[i]})</b>${fmt(v)}`,onclick:()=>{
      if(done||b.classList.contains('no'))return;
      if(i===q.javob){b.classList.add('ok');finish(true,'ABCDE'[i])}else{b.classList.add('no');wrong('ABCDE'[i])}
    }});box2.append(b)});
    card.append(box2);
  }else{
    const inp=el('input',{class:'ans',inputmode:'text',autocomplete:'off',placeholder:'juwap'});
    const go=()=>{if(done)return;const v=parseAns(inp.value);if(isNaN(v)){fb.className='fb show hint';fb.innerHTML='Sandı jazıń: mısalı <b>25</b>, <b>−3</b>, <b>2,5</b> <b>5/6</b> yamasa <b>2 1/3</b>';return}
      if(same(v,q.javob)){inp.style.background='var(--green-s)';finish(true,inp.value)}else{inp.classList.add('no');inp.style.background='var(--coral-s)';setTimeout(()=>inp.style.background='#fff',600);wrong(inp.value)}};
    inp.addEventListener('keydown',e=>{if(e.key==='Enter')go()});
    card.append(el('div',{class:'row'},inp,el('button',{class:'btn main',onclick:go},'Tekseriw')));
    if(q.birlik)card.lastChild.append(el('span',{class:'mut',html:q.birlik}));
    setTimeout(()=>inp.focus(),60);
  }
  card.append(fb);box.append(card);
  card.scrollIntoView({behavior:'smooth',block:'nearest'});
  return card;
}
const gen=g=>{const q=g();q.id=q.id||'';return q};

/* ---------- ekranlar ---------- */
const app=()=>$('#app');
function header(){
  return el('div',{class:'top'},
    el('span',{class:'logo'},'2-sherek · takırarlaw'),
    el('span',{class:'sp'}),
    user?el('span',{class:'who'},`${user.ism} · ${user.sinf}-klass`):null,
    el('span',{id:'net',class:'net '+(online===false?'off':'on')},online===false?'oflayn':'…'),
    user?el('button',{class:'btn ghost small',onclick:()=>{location.hash='#/'}},'🏠'):null,
    user?el('button',{class:'btn ghost small',onclick:()=>{if(confirmExit()){user=null;LS.set('user',null);location.hash='#/';render()}}},'Shıǵıw'):null);
}
function confirmExit(){return true}
function screen(...kids){const a=app();a.innerHTML='';a.append(header(),...kids.filter(k=>k!=null));window.scrollTo(0,0);flush()}

function loginScreen(){
  const inp=el('input',{class:'ans kod',inputmode:'numeric',maxlength:'4',placeholder:'••••'});
  const msg=el('div',{class:'fb'});
  const go=async()=>{
    const k=inp.value.trim();if(k.length!==4){msg.className='fb show hint';msg.textContent='Kod 4 sannan ibarat.';return}
    if(k===TEST_KOD){user={kod:k,ism:'Sınaw',sinf:LS.get('test_sinf','6'),holat:{},diag:{}};saveUser();render();return}
    msg.className='fb show hint';msg.textContent='Tekserilmekte…';
    try{const r=await rpc('chsb_kir',{p_kod:k});setNet(true);
      if(!r){msg.className='fb show no';msg.textContent='Bunday kod joq. Muǵallimnen sorań.';return}
      user={kod:k,ism:r.ism,sinf:r.sinf,holat:{},diag:{}};
      for(const h of r.holat||[])user.holat[h.modul]={qadam:h.qadam,ozlashtirdi:h.ozlashtirdi,takror:h.takror};
      for(const d of r.diag||[]){const x=user.diag[d.modul]||(user.diag[d.modul]=[0,0]);x[1]++;if(d.togri)x[0]++}
      saveUser();render();
    }catch(e){setNet(false);msg.className='fb show no';msg.innerHTML='';
      msg.append('Server menen baylanıs joq. Internetti tekserip, qaytadan urınıń — yamasa házirshe serversiz baslań (nátiyjeler keyin óz-ózinen jiberiledi):',
        el('div',{class:'row',style:'justify-content:center;margin-top:8px'},...['6','7'].map(sn=>el('button',{class:'btn y',onclick:()=>{
          user={kod:k,ism:'Oqıwshı '+k,sinf:sn,holat:{},diag:{},oflayn:true};saveUser();render()}},sn+'-klass'))))}
  };
  inp.addEventListener('keydown',e=>{if(e.key==='Enter')go()});
  screen(el('div',{class:'card',style:'text-align:center;padding:30px 16px'},
    el('h1',{},'2-sherek temaların takırarlaymız'),
    el('p',{class:'mut'},'Hár soraw qaysı temaǵa tiyisli ekenin bilip, sol temanı qádem-qádem ózlestiremiz.'),
    el('p',{},'Muǵallim bergen 4 sanlı kodıńızdı jazıń:'),
    el('div',{class:'row',style:'justify-content:center'},inp,el('button',{class:'btn main big',onclick:go},'Kiriw')),msg,
    el('p',{class:'mut',style:'margin-top:22px'},'Kodıńız joq pa?'),
    el('button',{class:'btn y',onclick:regScreen},'🆕 Jańa oqıwshıman — kod alıw')));
  setTimeout(()=>inp.focus(),50);
}

function regScreen(){
  const ism=el('input',{class:'ans',placeholder:'Familiya Atı',style:'width:100%;max-width:22em;text-align:left'});
  let sinf='';const gr=el('input',{class:'ans',placeholder:'A',maxlength:'6',style:'width:5em'});
  const sb=['6','7'].map(s=>el('button',{class:'btn',onclick:()=>{sinf=s;sb.forEach(b=>b.classList.toggle('y',b.textContent===s+'-klass'))}},s+'-klass'));
  const msg=el('div',{class:'fb'});
  const bad=t=>{msg.className='fb show no';msg.textContent=t};
  const go=async()=>{
    const i=ism.value.trim().replace(/\s+/g,' ');
    if(!sinf)return bad('Klasıńızdı tańlań (6 yamasa 7).');
    if(i.length<5||!i.includes(' '))return bad('Familiyańız hám atıńızdı tolıq jazıń, mısalı: Ernazarov Aziz');
    if(!gr.value.trim())return bad('Klass háripin jazıń (mısalı A yamasa B).');
    msg.className='fb show hint';msg.textContent='Dizimge alınbaqta…';
    try{const r=await rpc('chsb_royxat',{p_ism:i,p_sinf:sinf,p_guruh:gr.value});setNet(true);
      user={kod:r.kod,ism:r.ism,sinf:r.sinf,holat:{},diag:{}};saveUser();
      screen(el('div',{class:'card',style:'text-align:center;padding:30px 16px'},
        el('h1',{},'✅ Dizimge alındıńız!'),el('p',{},`${r.ism} · ${r.guruh}`),
        el('p',{},'Seniń kodıń:'),el('div',{style:'font-size:56px;font-weight:900;letter-spacing:8px;margin:6px 0 10px'},r.kod),
        el('p',{class:'fb show hint'},'📝 Bul kodtı dápterińe jazıp al! Basqa telefonnan yamasa qaytadan kirgende kerek boladı.'),
        el('button',{class:'btn main big',onclick:()=>{location.hash='#/';render()}},'Baslaw →')));
    }catch(e){const t=String(e.message||e);
      if(/ism bar/.test(t))bad('Bul atı-familiya menen oqıwshı burın dizimge alınǵan. Kodıńızdı umıtsańız, muǵallimnen sorań.');
      else if(/ism notogri/.test(t))bad('Familiya hám attı tolıq jazıń.');
      else if(/kop sorov|toldi/.test(t))bad('Házir múmkin emes, birazdan soń qaytadan urınıń.');
      else{setNet(false);bad('Server menen baylanıs joq. Internetti tekserip, qaytadan urınıń.')}}
  };
  screen(el('div',{class:'card',style:'padding:24px 16px'},
    el('h1',{},'Jańa oqıwshı'),
    el('p',{},'1) Familiyańız hám atıńız:'),ism,
    el('p',{},'2) Klasıńız:'),el('div',{class:'row'},...sb),
    el('p',{},'3) Klass háripi (A, B, …):'),gr,
    el('div',{class:'row',style:'margin-top:16px'},el('button',{class:'btn main big',onclick:go},'Kod alıw'),el('button',{class:'btn ghost',onclick:loginScreen},'← Artqa')),msg));
  setTimeout(()=>ism.focus(),50);
}

function modStatus(m){
  const h=user.holat[m.id],d=user.diag[m.id];
  if(!MODS[m.id])return{c:'lock',i:'🔒',t:'tayarlanbaqta'};
  if(h&&h.ozlashtirdi){
    const last=new Date(h.takror||h.ozlashtirdi);const due=(Date.now()-last)/864e5>=TAKROR_KUN;
    return{c:'done',i:'✅',t:'ózlestirildi',due};
  }
  if(h&&h.qadam>0)return{c:'prog',i:'🟡',t:`${h.qadam}/7 qádem`};
  if(d&&d[0]<d[1])return{c:'weak',i:'🔴',t:'diagnostikada qáte — aldın usı'};
  if(d&&d[0]===d[1])return{c:'',i:'⚪',t:'diagnostika: durıs'};
  return{c:'',i:'⚪',t:'baslanbaǵan'};
}
function home(){
  const list=LIST[user.sinf]||[];
  const ready=list.filter(m=>MODS[m.id]);
  const diagDone=ready.length&&ready.every(m=>user.diag[m.id]);
  const nOz=ready.filter(m=>user.holat[m.id]&&user.holat[m.id].ozlashtirdi).length;
  const top=el('div',{class:'card'},
    el('h1',{},`Sálem, ${user.ism.split(' ').slice(-1)[0]}!`),
    el('div',{class:'prog'},el('i',{style:`width:${list.length?100*nOz/list.length:0}%`})),
    el('div',{class:'small mut'},`${nOz} / ${list.length} tema ózlestirildi`),
    el('div',{class:'row',style:'margin-top:10px'},
      el('button',{class:'btn '+(diagDone?'':'y'),onclick:()=>{location.hash='#/diag'}},diagDone?'🔍 Diagnostikanı qaytalaw':'🔍 Diagnostika: qay jerim álsiz?'),
      ready.length?el('button',{class:'btn',onclick:()=>{location.hash='#/sinaw'}},'📝 Aralas sınaw'):null,
      user.kod===TEST_KOD?el('button',{class:'btn ghost',onclick:()=>{user.sinf=user.sinf==='6'?'7':'6';LS.set('test_sinf',user.sinf);saveUser();render()}},`Sınaw: ${user.sinf==='6'?'7':'6'}-klasqa ótiw`):null));
  const due=list.filter(m=>MODS[m.id]&&modStatus(m).due);
  const g=el('div',{class:'grid'});
  const sorted=list.slice().sort((a,b)=>rank(a)-rank(b));
  function rank(m){const s=modStatus(m);return {weak:0,prog:1,'':2,done:3,lock:4}[s.c]}
  for(const m of sorted){
    const s=modStatus(m);const h=user.holat[m.id];
    g.append(el('button',{class:'mod '+s.c,onclick:()=>{if(MODS[m.id])location.hash='#/m/'+m.id}},
      el('span',{class:'st'},s.i),
      el('div',{class:'t'},m.nom),
      el('div',{class:'s'},m.darslik?`Sabaqlıq: ${m.darslik}`:''),
      el('div',{class:'s'},s.t),
      s.due?el('span',{class:'due'},'⟳ takırarlaw waqtı'):null,
      MODS[m.id]?el('div',{class:'bar'},el('i',{style:`width:${h?100*h.qadam/7:0}%`})):null));
  }
  screen(top,
    due.length?el('div',{class:'card',style:'background:var(--orange-s)'},el('b',{},'⟳ Búgin takırarlaw kerek: '),due.map(m=>m.nom).join(', ')):null,
    el('div',{class:'legend'},el('span',{},'🔴 aldın usılardı'),el('span',{},'🟡 baslanǵan'),el('span',{},'✅ ózlestirildi'),el('span',{},'🔒 tez arada')),
    g);
}

/* ---- diagnostika ---- */
function diagScreen(){
  const ready=(LIST[user.sinf]||[]).filter(m=>MODS[m.id]&&MODS[m.id].diag);
  const qs=[];for(const m of ready)for(const g of MODS[m.id].diag)qs.push([m,g]);
  let i=0;const res={};
  const box=el('div');
  const pr=el('div',{class:'prog'},el('i',{style:'width:0'}));
  screen(el('div',{class:'card'},el('h1',{},'🔍 Diagnostika'),el('p',{},'Hár tema boyınsha qısqa soraw. Kómek joq — óz bilgenińizshe sheshiń. Bul baha emes: qaysı temadan baslaw kerekligin anıqlaydı.'),pr),box);
  const next=()=>{
    pr.firstChild.style.width=(100*i/qs.length)+'%';
    if(i>=qs.length)return finish();
    const[m,g]=qs[i];const q=gen(g);
    box.innerHTML='';
    ask(box,q,{hint:false,label:`${i+1} / ${qs.length} · ${m.nom}`,onDone:(ok,ans)=>{
      log(m.id,'diag',ok,q,ans);(res[m.id]=res[m.id]||[0,0]);res[m.id][1]++;if(ok)res[m.id][0]++;i++;next()}});
  };
  const finish=()=>{
    for(const k in res)user.diag[k]=res[k];saveUser();
    const weak=ready.filter(m=>res[m.id]&&res[m.id][0]<res[m.id][1]);
    box.innerHTML='';
    box.append(el('div',{class:'card'},el('h2',{},'Nátiyje'),
      el('table',{class:'t'},el('tr',{},el('th',{},'Tema'),el('th',{},'Durıs')),
        ...ready.map(m=>{const r=res[m.id]||[0,0];return el('tr',{},el('td',{class:'nm'},m.nom),el('td',{class:r[0]===r[1]?'c5':r[0]?'c3':'c1'},`${r[0]} / ${r[1]}`))})),
      el('p',{},weak.length?`Aldın mına temalardan baslań: `+weak.map(m=>m.nom).join(', ')+'.':'Barlıǵı durıs! Endi temalardı juwmaqlawshı tekseriw menen bekkemleń.'),
      el('button',{class:'btn main',onclick:()=>{location.hash='#/'}},'Bas betke')));
    flush();
  };
  next();
}

/* ---- aralas sınaw: barlıq temalardan, juwaplar aqırında tekseriledi ---- */
function sinawJasa(){
  const qs=[];
  for(const m of LIST[user.sinf]||[]){const M=MODS[m.id];if(!M)continue;
    m.savol.forEach((n,i)=>{const g=(M._gen||{})[(m.sinaw||[])[i]]||M.diag[0],q=gen(g);
      qs.push({n,mid:m.id,nom:m.nom,q:{id:q.id,q:q.q,tur:q.tur,javob:q.javob,variantlar:q.variantlar,yechim:q.yechim,birlik:q.birlik}})})}
  qs.sort((a,b)=>a.n-b.n);
  return{sinf:user.sinf,qs,ans:qs.map(()=>null),i:0,t0:Date.now()};
}
const sinawDurs=(x,a)=>a!=null&&a!==''&&(x.q.tur==='tanla'?a===x.q.javob:same(parseAns(a),x.q.javob));
function sinawScreen(){
  const key='sinaw_'+user.kod+'_'+user.sinf;let s=LS.get(key,null);
  const save=()=>LS.set(key,s);
  const start=()=>{s=sinawJasa();save();show()};
  if(s&&s.t1)return natiyje();
  if(s)return show();
  screen(el('div',{class:'card'},el('h1',{},'📝 Aralas sınaw'),
    el('p',{},'Barlıq temalardan aralas sorawlar. Juwaplar aqırında birden tekseriledi: sorawlar arasında erkin júriw hám juwaptı ózgertiw múmkin.'),
    el('p',{class:'mut'},'Hár ret sanlar jańa. Betti jawıp qoysańız da, juwaplar saqlanadı.'),
    el('button',{class:'btn main big',onclick:start},'Baslaw →')));
  function show(){
    const x=s.qs[s.i],N=s.qs.length,bos=()=>s.ans.filter(a=>a==null||a==='').length;
    const chips=el('div',{class:'chips'});
    const draw=()=>{chips.innerHTML='';s.qs.forEach((y,j)=>chips.append(el('button',{class:'chip'+(j===s.i?' cur':'')+(s.ans[j]!=null&&s.ans[j]!==''?' bar':''),onclick:()=>{s.i=j;save();show()}},String(j+1))))};draw();
    const card=el('div',{class:'card'},el('div',{class:'small mut'},`${s.i+1} / ${N}`),el('div',{class:'q',html:fmt(x.q.q)}));
    const msg=el('div',{class:'fb'});
    if(x.q.tur==='tanla'){const b2=el('div',{class:'opts'});
      x.q.variantlar.forEach((v,j)=>b2.append(el('button',{class:'opt'+(s.ans[s.i]===j?' sel':''),html:`<b>${'ABCDE'[j]})</b>${fmt(v)}`,onclick:e=>{s.ans[s.i]=j;save();b2.querySelectorAll('.opt').forEach(o=>o.classList.remove('sel'));e.currentTarget.classList.add('sel');draw()}})));
      card.append(b2)}
    else{const inp=el('input',{class:'ans',autocomplete:'off',placeholder:'juwap'});inp.value=s.ans[s.i]||'';
      inp.addEventListener('input',()=>{s.ans[s.i]=inp.value.trim();save();draw()});
      inp.addEventListener('keydown',e=>{if(e.key==='Enter')next()});
      card.append(el('div',{class:'row'},inp,x.q.birlik?el('span',{class:'mut',html:x.q.birlik}):null))}
    const ok=()=>{if(x.q.tur==='tanla')return true;const a=s.ans[s.i];if(!a||!isNaN(parseAns(a)))return true;
      msg.className='fb show hint';msg.innerHTML='Sandı jazıń: mısalı <b>25</b>, <b>−3</b>, <b>2,5</b>, <b>5/6</b> yamasa <b>2 1/3</b>';return false};
    function next(){if(!ok())return;if(s.i<N-1){s.i++;save();show()}}
    const fin=el('button',{class:'btn ok',onclick:()=>{if(!ok())return;const b=bos();
      if(b&&!fin.dataset.q){fin.dataset.q=1;fin.textContent='Awa, juwmaqlaw';msg.className='fb show hint';msg.textContent=`${b} soraw juwapsız qaldı. Sonda da juwmaqlaysız ba?`;return}
      s.t1=Date.now();save();s.qs.forEach((y,j)=>{const a=s.ans[j];log(y.mid,'sinaw',sinawDurs(y,a),y.q,y.q.tur==='tanla'&&a!=null?'ABCDE'[a]:a)});natiyje()}},'Juwmaqlaw ✓');
    card.append(msg,el('div',{class:'row',style:'margin-top:14px'},
      s.i?el('button',{class:'btn',onclick:()=>{s.i--;save();show()}},'← Artqa'):null,
      s.i<N-1?el('button',{class:'btn main',onclick:next},'Keyingi →'):null,fin));
    screen(el('div',{class:'card'},el('b',{},'📝 Aralas sınaw'),chips),card);
  }
  function natiyje(){
    const ok=s.qs.map((x,j)=>sinawDurs(x,s.ans[j])),n=ok.filter(Boolean).length,N=s.qs.length,T={};
    s.qs.forEach((x,j)=>{const t=T[x.mid]=T[x.mid]||{nom:x.nom,t:0,j:0};t.j++;if(ok[j])t.t++});
    const weak=Object.entries(T).filter(([,t])=>t.t<t.j).sort((a,b)=>a[1].t/a[1].j-b[1].t/b[1].j);
    const jz=(x,a)=>a==null||a===''?'—':x.q.tur==='tanla'?x.q.variantlar[a]:String(a);
    screen(el('div',{class:'card'},el('h1',{},`Nátiyje: ${n} / ${N} (${Math.round(100*n/N)}%)`),
        el('div',{class:'prog'},el('i',{style:`width:${100*n/N}%`})),
        el('div',{class:'small mut'},`Waqıt: ${Math.max(1,Math.round((s.t1-s.t0)/60000))} minut`),
        weak.length?el('div',{},el('h3',{},'Usı temalardı qaytalań:'),el('div',{class:'row'},...weak.map(([id,t])=>el('button',{class:'btn small',onclick:()=>{location.hash='#/m/'+id}},`${t.nom} (${t.t}/${t.j})`)))):el('p',{},'🎉 Barlıǵı durıs!'),
        el('div',{class:'row',style:'margin-top:14px'},el('button',{class:'btn main',onclick:()=>{location.hash='#/'}},'Bas betke'),el('button',{class:'btn y',onclick:start},'⟳ Jańa sınaw'))),
      el('div',{class:'card'},el('h2',{},'Sorawlardı kóriw'),...s.qs.map((x,j)=>el('details',{class:'kor'},el('summary',{},`${ok[j]?'✅':'❌'} ${j+1}-soraw · ${x.nom}`),
        el('div',{class:'q',html:fmt(x.q.q)}),
        el('p',{html:`Seniń juwabıń: <b>${fmt(x.q.tur==='tanla'?jz(x,s.ans[j]):jz(x,s.ans[j]).replace(/[<>&]/g,''))}</b> · Durıs juwap: <b>${fmt(x.q.tur==='tanla'?x.q.variantlar[x.q.javob]:'$'+kas(x.q.javob)+'$')}</b>`}),
        el('ol',{class:'sol',html:(x.q.yechim||[]).map(t=>`<li>${fmt(t)}</li>`).join('')})))));
  }
}

/* ---- modul ---- */
function modScreen(mid,stepArg){
  const m=MODS[mid];if(!m){location.hash='#/';return}
  const h=hol(mid);
  const s=stepArg==null?null:+stepArg;
  const steps=el('div',{class:'steps'},...STEPS.map((t,i)=>el('span',{class:(s===i+1?'cur ':'')+(h.qadam>i?'done':''),style:'cursor:pointer',onclick:()=>{location.hash=`#/m/${mid}/${i+1}`}},`${i+1}. ${t}`)));
  const head=el('div',{class:'card'},el('div',{class:'small mut'},`${m.sinf}-klass${m.darslik?' · Sabaqlıq: '+m.darslik:''}`),el('h1',{},m.nom),steps);
  const body=el('div');
  screen(head,body);
  const go=n=>{location.hash=`#/m/${mid}/${n}`};
  if(s==null){
    body.append(el('div',{class:'card'},
      el('h2',{},'Bul temada ne úyrenemiz?'),el('div',{html:fmt(m.maqsad)}),
      m.oldingi?el('div',{},el('h3',{},'Aldın biliw kerek:'),el('ul',{},...m.oldingi.map(x=>el('li',{html:fmt(x)})))):null,
      el('div',{class:'row',style:'margin-top:12px'},el('button',{class:'btn main big',onclick:()=>go(Math.min(h.qadam+1,7))},h.qadam?`Dawam etiw (${Math.min(h.qadam+1,7)}-qádem) →`:'Baslaw →'),
        modStatus({id:mid}).due?el('button',{class:'btn y',onclick:()=>go(7)},'⟳ Takırarlaw'):null)));
    return;
  }
  const done=(n,extra)=>{setStep(mid,n,extra||{});};
  ({1:stTekshir,2:stTushuntir,3:stMisol,4:stXato,5:stMashq,6:stYakuniy,7:stTakror})[s](m,body,done,go);
}

function stTekshir(m,body,done,go){
  const gens=m.tekshir;let i=0,ok=0;
  body.append(el('div',{class:'card'},el('b',{},'1-qádem. Tez tekseriw. '),'Úsh soraw: bul temanı burınnan bilesiz be? Kómek joq.'));
  const box=el('div');body.append(box);
  const next=()=>{
    if(i>=gens.length){
      done(1);
      const all=ok===gens.length;
      body.append(el('div',{class:'card',style:all?'background:var(--green-s)':''},
        el('h2',{},`${ok} / ${gens.length} durıs`),
        el('p',{},all?'Ájayıp! Bul temanı bilesiz. Túsindiriwdi ótkerip jiberip, tuwrıdan-tuwrı juwmaqlawshı tekseriwge ótiwińiz múmkin.':'Keliń, temanı qádem-qádem úyrenemiz.'),
        el('div',{class:'row'},
          all?el('button',{class:'btn ok',onclick:()=>{for(let k=2;k<=5;k++)done(k);go(6)}},'Juwmaqlawshı tekseriwge →'):null,
          el('button',{class:'btn '+(all?'':'main'),onclick:()=>go(2)},'Túsindiriw →'))));
      return;
    }
    const q=gen(gens[i]);
    ask(box,q,{hint:false,label:`${i+1} / ${gens.length}`,onDone:(t,a)=>{log(m.id,'tekshir',t,q,a);if(t)ok++;i++;next()}});
  };
  next();
}

function stTushuntir(m,body,done,go){
  const sl=m.tushuntir;let si=0,k=0;
  const card=el('div',{class:'card slide'});
  const nav=el('div',{class:'row',style:'margin-top:12px'});
  const cnt=el('span',{class:'small mut'});
  body.append(el('div',{class:'card'},el('b',{},'2-qádem. Túsindiriw. '),'«Keyingi» túymesin basıp, hár qádemdi kórip barıń.'),card);
  const show=()=>{
    const s=sl[si];card.innerHTML='';k=0;
    card.append(el('h2',{html:fmt(s.s)}),el('div',{html:fmt(s.h)}),nav);
    s.ctx={};if(s.init)s.init(card,s.ctx);
    upd();
  };
  const ks=()=>[...card.querySelectorAll('.k')].sort((a,b)=>(+a.dataset.k||0)-(+b.dataset.k||0));
  const total=()=>Math.max(s0().n||0,...ks().map(x=>+x.dataset.k||0));
  const s0=()=>sl[si];
  const upd=()=>{
    ks().forEach(x=>x.classList.toggle('show',(+x.dataset.k||0)<=k));
    if(s0().on)s0().on(k,card,s0().ctx);
    nav.innerHTML='';
    const last=k>=total();
    nav.append(
      el('button',{class:'btn',disabled:si===0&&k===0?'':null,onclick:()=>{if(k>0){k--;upd()}else if(si>0){si--;show()}}},'← Artqa'),
      last&&si===sl.length-1?el('button',{class:'btn ok',onclick:()=>{done(2);go(3)}},'Túsindim! Mısalǵa →'):
      el('button',{class:'btn main',onclick:()=>{if(!last){k++;upd()}else{si++;show()}}},last?'Keyingi slayd →':'Keyingi ▸'),
      cnt);
    cnt.textContent=`slayd ${si+1}/${sl.length}`;
    nav.lastChild.previousSibling.focus();
  };
  show();
}

function stMisol(m,body,done,go){
  const list=Array.isArray(m.misol)?m.misol:[m.misol];let mi=0;
  body.append(el('div',{class:'card'},el('b',{},'3-qádem. Sheshilgen mısal. '),el('span',{class:'who-tag men'},'MEN'),'kórsetemen → ',el('span',{class:'who-tag birge'},'BIRGE'),'sheshemiz → ',el('span',{class:'who-tag oz'},'ÓZIŃ'),'sheshesiz.'));
  const box=el('div');body.append(box);
  const run=()=>{
    const ex=list[mi];let i=0;
    const card=el('div',{class:'card'},el('h3',{},`Mısal ${mi+1}`),el('div',{class:'q',html:fmt(ex.masala)}));
    box.append(card);
    const nextStep=()=>{
      if(i>=ex.qadamlar.length){
        mi++;
        if(mi<list.length){card.append(el('button',{class:'btn main',onclick:e=>{e.target.remove();run()}},'Keyingi mısal →'))}
        else{done(3);card.append(el('div',{class:'fb show ok'},'Mısal sheshildi! ',el('button',{class:'btn main',onclick:()=>go(4)},'Qáteni tabıwǵa →')))}
        return;
      }
      const st=ex.qadamlar[i++];
      const tag={men:'MEN',birge:'BIRGE',oz:'ÓZIŃ'}[st.t];
      const d=el('div',{class:'estep'},el('span',{class:'who-tag '+st.t},tag),el('span',{html:fmt(st.h)}));
      card.append(d);
      if(st.q){
        const q=Object.assign({tur:'son',id:'misol'},st.q);
        ask(d,q,{hint:true,onDone:(ok,a)=>{log(m.id,'misol',ok,q,a);nextStep()}});
      }else{
        const b=el('button',{class:'btn',style:'margin-top:6px',onclick:()=>{b.remove();nextStep()}},'Keyingi qádem ▸');d.append(el('div',{},b));b.focus();
      }
      d.scrollIntoView({behavior:'smooth',block:'nearest'});
    };
    nextStep();
  };
  run();
}

function stXato(m,body,done,go){
  const list=m.xato;let xi=0;
  body.append(el('div',{class:'card'},el('b',{},'4-qádem. Qáteni tap. '),'Bir oqıwshı máseleni sheshken, biraq bir qatarda qáte jibergen. Qáte qatardı basıń.'));
  const box=el('div');body.append(box);
  const run=()=>{
    const x=list[xi];let tries=0;
    const card=el('div',{class:'card'},el('div',{class:'q',html:fmt(x.masala)}));
    const fb=el('div',{class:'fb'});
    x.qatorlar.forEach((t,i)=>{
      const b=el('button',{class:'wline',html:`${i+1}) `+fmt(t),onclick:()=>{
        if(card.dataset.ok)return;
        if(i===x.xatoQator){card.dataset.ok=1;b.classList.add('bad');log(m.id,'xato',tries===0,{id:'xato'+xi},i+1);
          fb.className='fb show ok';fb.innerHTML='✅ Tuwrı taptıńız! '+fmt(x.izoh);
          xi++;
          fb.append(el('div',{style:'margin-top:8px'},xi<list.length?el('button',{class:'btn main',onclick:e=>{e.target.disabled=true;run()}},'Jáne biri →'):el('button',{class:'btn main',onclick:()=>{done(4);go(5)}},'Shınıǵıwǵa →')));
        }else{tries++;b.classList.add('no');setTimeout(()=>b.classList.remove('no'),400);b.classList.add('okk');fb.className='fb show hint';fb.innerHTML='Bul qatar durıs. '+(tries>=2&&x.yordam?fmt(x.yordam):'Jáne izleń.')}
      }});card.append(b)});
    card.append(fb);box.append(card);card.scrollIntoView({behavior:'smooth',block:'nearest'});
  };
  run();
}

function stMashq(m,body,done,go){
  const lv=[1,1,2,2,3,3];const plan=lv.map(d=>m.mashq.filter(g=>g.d===d)).map(a=>a.length?R.pick(a):null).filter(Boolean);
  let i=0,extra=0,ok=0;
  const pr=el('div',{class:'prog'},el('i',{style:'width:0'}));
  const lbl=el('div',{class:'small mut'});
  body.append(el('div',{class:'card'},el('b',{},'5-qádem. Shınıǵıw. '),'Ápiwayıdan quramalıǵa. Qáte bolsa — kómek shıǵadı. Hár ret sanlar jańa.',pr,lbl));
  const box=el('div');body.append(box);
  const next=()=>{
    pr.firstChild.style.width=(100*i/plan.length)+'%';lbl.textContent=`${i} / ${plan.length}`;
    if(i>=plan.length){done(5);box.append(el('div',{class:'card',style:'background:var(--green-s)'},el('h2',{},`Shınıǵıw tamam: ${ok} / ${i}`),el('p',{},'Endi juwmaqlawshı tekseriw: qatarınan 3 durıs juwap kerek, kómeksiz.'),el('button',{class:'btn main',onclick:()=>go(6)},'Juwmaqlawshı tekseriwge →')));return}
    const g=plan[i];const q=gen(g.g);
    ask(box,q,{hint:true,label:`Dárejesi: ${'★'.repeat(g.d)}${'☆'.repeat(3-g.d)}`,onDone:(t,a)=>{
      log(m.id,'mashq',t,q,a);if(t)ok++;
      if(!t&&extra<3){extra++;plan.splice(i+1,0,g)}
      i++;next()}});
  };
  next();
}

function stYakuniy(m,body,done,go){
  let streak=0,n=0;const MAX=10;
  const st=el('div',{class:'streak'});
  const upd=()=>{st.textContent='⭐'.repeat(streak)+'☆'.repeat(3-streak)};upd();
  body.append(el('div',{class:'card'},el('b',{},'6-qádem. Juwmaqlawshı tekseriw. '),'Qatarınan 3 durıs juwap — tema ózlestiriledi. Kómek joq. Qáte bolsa, esap qaytadan baslanadı.',st));
  const box=el('div');body.append(box);
  let last=-1;
  const next=()=>{
    if(streak>=3){done(6,{oz:true});box.append(el('div',{class:'card',style:'background:var(--green-s);text-align:center'},el('h1',{},'🎉 Tema ózlestirildi!'),el('p',{},`2–3 kúnnen soń bul tema bas bette «⟳ takırarlaw» belgisi menen qaytadı.`),el('button',{class:'btn main',onclick:()=>{done(7);location.hash='#/'}},'Bas betke')));return}
    if(n>=MAX){box.append(el('div',{class:'card',style:'background:var(--orange-s)'},el('h2',{},'Házirshe jetkiliksiz'),el('p',{},'Shınıǵıwdı jáne bir ret islep, keyin qaytıp keliń.'),el('div',{class:'row'},el('button',{class:'btn main',onclick:()=>go(5)},'Shınıǵıwǵa'),el('button',{class:'btn',onclick:()=>go(2)},'Túsindiriwge'))));return}
    let gi;do{gi=R.int(0,m.yakuniy.length-1)}while(m.yakuniy.length>1&&gi===last);last=gi;
    const q=gen(m.yakuniy[gi]);n++;
    ask(box,q,{hint:false,label:`${n}-soraw`,onDone:(t,a)=>{log(m.id,'yakuniy',t,q,a);streak=t?streak+1:0;upd();next()}});
  };
  next();
}

function stTakror(m,body,done,go){
  const h=hol(m.id);
  if(!h.ozlashtirdi){body.append(el('div',{class:'card'},el('p',{},'Takırarlaw tema ózlestirilgennen soń ashıladı.'),el('button',{class:'btn main',onclick:()=>go(6)},'Juwmaqlawshı tekseriwge →')));return}
  body.append(el('div',{class:'card'},el('b',{},'7-qádem. Takırarlaw. '),'Umıtılmaǵanın tekseremiz: 2 soraw, kómeksiz.'));
  const box=el('div');body.append(box);
  const gs=R.shuffle(m.yakuniy).slice(0,2);let i=0,ok=0;
  const next=()=>{
    if(i>=gs.length){
      if(ok===gs.length){done(7,{tak:true});box.append(el('div',{class:'card',style:'background:var(--green-s)'},el('h2',{},'✅ Umıtılmaǵan!'),el('button',{class:'btn main',onclick:()=>{location.hash='#/'}},'Bas betke')))}
      else box.append(el('div',{class:'card',style:'background:var(--orange-s)'},el('h2',{},`${ok} / ${gs.length}`),el('p',{},'Bir az umıtılǵan. Shınıǵıwdı qaytalap, keyin jáne takırarlań.'),el('button',{class:'btn main',onclick:()=>go(5)},'Shınıǵıwǵa')));
      return}
    const q=gen(gs[i]);ask(box,q,{hint:false,label:`${i+1} / ${gs.length}`,onDone:(t,a)=>{log(m.id,'takror',t,q,a);if(t)ok++;i++;next()}});
  };
  next();
}

/* ---------- marshrut ---------- */
function render(){
  if(!user){loginScreen();return}
  const h=location.hash.replace(/^#\/?/,'').split('/');
  if(h[0]==='m')modScreen(h[1],h[2]);
  else if(h[0]==='diag')diagScreen();
  else if(h[0]==='sinaw')sinawScreen();
  else home();
}
window.addEventListener('DOMContentLoaded',()=>{if(window.CHSB_PANEL)return;window.addEventListener('hashchange',render);render();flush()});
CHSB._test={parseAns,same,fmtMath,MODS,LIST};
})();
