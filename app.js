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
    if(/[a-zA-Z]/.test(c)&&!/[a-zA-Z]/.test(s[i-1]||'')){let j=i;while(/[a-zA-Z]/.test(s[j]||''))j++;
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
const CHSB={R,fmt,num,gcd,el,modul(m){MODS[m.id]=m},dizim(sinf,arr){LIST[sinf]=arr}};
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
    fb.innerHTML=ok?((tries?'✅ Durıs (kómek penen).':'✅ Durıs!')+(tries>0&&sol?'<details><summary>Sheshimdi kóriw</summary>'+sol+'</details>':'')):(`❌ Durıs juwap: <b>${fmt(q.tur==='tanla'?q.variantlar[q.javob]:'$'+num(q.javob)+'$')}</b>`+sol);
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
    const go=()=>{if(done)return;const v=parseAns(inp.value);if(isNaN(v)){fb.className='fb show hint';fb.innerHTML='Sandı jazıń: mısalı <b>25</b>, <b>−3</b>, <b>2,5</b> yamasa <b>5/6</b>';return}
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
  else home();
}
window.addEventListener('DOMContentLoaded',()=>{if(window.CHSB_PANEL)return;window.addEventListener('hashchange',render);render();flush()});
CHSB._test={parseAns,same,fmtMath,MODS,LIST};
})();
