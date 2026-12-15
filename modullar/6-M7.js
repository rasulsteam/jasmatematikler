/* 6-M7 Algebralıq ańlatpa túsinikleri — CHSB-2, 9-, 10-, 12-sorawlar (BSB 6-2-12: 61%) */
(function(){
const {R,num}=CHSB;
function ex(terms){
  let s='';
  terms.filter(t=>t[0]!==0).forEach(([c,v],i)=>{
    const a=Math.abs(c),sg=c<0?'-':'+';
    const body=v?(a===1?v:num(a)+v):num(a);
    s+=i===0?(c<0?'-':'')+body:` ${sg} ${body}`;
  });
  return s||'0';
}
/* ańlatpa qatarın aǵzalarǵa ajıratıw (tekseriw ushın, generatorǵa ǵárezsiz) */
function parse(s){
  return s.replace(/ - /g,' + -').split(' + ').map(t=>{
    const sg=t[0]==='-'?-1:1,m=t.replace(/^-/,'').match(/^([\d,]*)([a-z]?)$/);
    return{k:sg*(m[1]===''?1:+m[1].replace(',','.')),v:m[2]};
  });
}
const coefOf=(s,v)=>{const t=parse(s).find(t=>t.v===v);return t?t.k:0};
const freeOf=s=>{const t=parse(s).find(t=>t.v==='');return t?t.k:0};
const kf=()=>Math.random()<0.35?R.pick([1,-1]):R.nz(-9,9);

function terms(nv,free=true){
  const vs=R.shuffle(['a','b','c','x','y','m']).slice(0,nv);
  const t=vs.map(v=>[kf(),v]);if(free)t.push([R.nz(-12,12),'']);
  return R.shuffle(t);
}
function gHad(){
  const t=terms(R.int(2,3)),s=ex(t),kind=R.pick(['san','koef','koef','ozod']);
  if(kind==='san')return{id:'san '+s,tur:'son',q:`$${s}$ ańlatpasında neshe aǵza bar?`,javob:t.length,
    yordam:['Aǵzalar «+» hám «−» belgileri menen ajıratıladı. Hár bir aǵzanı óz belgisi menen sanań.'],
    yechim:[`Aǵzalar: ${t.map(x=>'$'+ex([x])+'$').join(', ')}`,`Barlıǵı: $${t.length}$`],
    check(){return parse(s).length}};
  if(kind==='ozod'){const c=t.find(x=>x[1]==='')[0];
    return{id:'ozod '+s,tur:'son',q:`$${s}$ ańlatpasınıń azat aǵzasın tabıń.`,javob:c,
      yordam:['Azat aǵza — ózgeriwshisi joq san. Aldındaǵı belgisi menen birge alınadı.'],
      yechim:[`Ózgeriwshisiz aǵza: $${num(c)}$`],check(){return freeOf(s)}}}
  const p=R.pick(t.filter(x=>x[1]));
  return{id:'koef '+s+p[1],tur:'son',q:`$${s}$ ańlatpasında $${p[1]}$ ózgeriwshisiniń koefficientin tabıń.`,javob:p[0],
    yordam:[`Koefficient — háriptiń aldındaǵı san, <b>belgisi menen</b>. $${p[1]}$ jalǵız tursa, koefficienti $1$, al $-${p[1]}$ bolsa, $-1$.`],
    yechim:[`$${ex([p])}$ aǵzası → koefficient $${num(p[0])}$`],check(){return coefOf(s,p[1])}};
}
function gTasdiq(){
  const [v1,v2,v3]=R.shuffle(['a','b','c','x','y']);
  const k1=R.nz(-9,9),k2=R.int(2,9)*R.pick([1,-1]),k3=R.pick([1,-1]),c=R.nz(-9,9);
  const t=[[k1,v1],[k2,v2],[k3,v3],[c,'']],s=ex(t);
  const st=(n,a,b,z)=>({n,a,b,z,txt:`Ańlatpada $${n}$ aǵza bar, $${v1}$ niń koefficienti $${num(a)}$, $${v3}$ niń koefficienti $${num(b)}$, azat aǵza $${num(z)}$.`});
  const good=st(4,k1,k3,c);
  const pool=[st(3,k1,k3,c),st(4,-k1,k3,c),st(4,k1,-k3,c),st(4,k1,k3,-c),st(3,Math.abs(k1),Math.abs(k3),c),st(4,k1,0,c),st(3,-k1,-k3,-c)];
  const vs=[good];for(const p of R.shuffle(pool)){if(vs.length>=4)break;if(!vs.some(v=>v.txt===p.txt))vs.push(p)}
  const o=R.shuffle(vs);
  return{id:'tasdiq '+s,tur:'tanla',q:`$${s}$ ańlatpası haqqında qaysı tastıyıqlaw durıs?`,
    variantlar:o.map(v=>v.txt),javob:o.indexOf(good),
    yordam:[`Aǵzalardı belgisi menen jazıń: ${t.map(x=>'$'+ex([x])+'$').join(', ')}.`,`$${ex([[k3,v3]])}$ — bul $${num(k3)} * ${v3}$.`],
    yechim:[`$${t.length}$ aǵza; $${v1}$: $${num(k1)}$; $${v3}$: $${num(k3)}$; azat aǵza: $${num(c)}$`],
    check(){const n=parse(s).length,a=coefOf(s,v1),b=coefOf(s,v3),z=freeOf(s);return o.findIndex(v=>v.n===n&&v.a===a&&v.b===b&&v.z===z)}};
}
function gOzg(){
  let items,cnt;
  do{items=[0,1,2,3].map(()=>Math.random()<0.6?{v:1,s:ex(terms(R.int(1,2),Math.random()<0.6))}:
      {v:0,s:R.pick([`${R.int(5,30)} - ${R.int(2,9)} * ${R.int(2,5)}`,`{${R.int(1,8)}/${R.int(9,15)}} + ${R.int(1,9)}`,`${R.int(2,9)} * (${R.int(1,9)} - ${R.int(10,20)})`])});
    cnt=items.filter(i=>i.v).length}while(cnt===0);
  const list=items.map((it,i)=>`${i+1}) $${it.s}$`).join('&nbsp;&nbsp; ');
  return{id:'ozg '+list,tur:'son',q:`Tómendegi ańlatpalardıń neshewinde ózgeriwshi qatnasqan?<br>${list}`,javob:cnt,
    yordam:['Ózgeriwshi — hárip ($a$, $x$, $y$ …). Tek sanlar hám ámeller bolsa — bul sanlı ańlatpa.'],
    yechim:[items.map((it,i)=>`${i+1}) ${it.v?'hárip bar ✓':'tek sanlar ✗'}`).join('; '),`Juwap: $${cnt}$`],
    check(){return items.filter(it=>/[a-z]/.test(it.s)).length}};
}
function frac(n,k,r){return `{${n}/${ex([[k,'x'],[-k*r,'']])}}`}
function gMaxraj1(){
  const k=R.int(1,5),r=R.nz(-9,9),n=R.pick([String(R.int(1,9)),'x',ex([[1,'x'],[R.nz(-5,5),'']])]);
  const d=ex([[k,'x'],[-k*r,'']]);
  return{id:`max1 ${d}`,tur:'son',q:`$x$ tıń qanday mánisinde $${frac(n,k,r)}$ bólshegi mániske iye bolmaydı?`,javob:r,
    yordam:['Nolge bóliwge bolmaydı. Bólimin nolge teńlestiriń.',`$${d} = 0$`],
    yechim:[`$${d} = 0$`,`$${k===1?'':k}x = ${num(k*r)}$ → $x = ${num(r)}$`],check(){return k*r/k}};
}
function gMaxraj(){
  let rs;do{rs=[R.nz(-6,6),R.nz(-6,6),R.nz(-6,6)]}while(new Set(rs).size<3);
  const ks=rs.map(()=>R.int(1,3)),ns=rs.map(()=>R.pick(['1','2','x','3']));
  const s=rs.map((r,i)=>frac(ns[i],ks[i],r)).join(' + ');
  const sum=rs.reduce((a,b)=>a+b,0);
  return{id:'max '+s,tur:'son',q:`$${s}$ ańlatpası mániske iye bolmaytuǵın $x$ mánisleriniń qosındısın tabıń.`,javob:sum,
    yordam:['Hár bir bólshektiń bólimin nolge teńlestirip, $x$ tı tabıń.',`Bólimler: ${rs.map((r,i)=>'$'+ex([[ks[i],'x'],[-ks[i]*r,'']])+' = 0$').join(', ')}`],
    yechim:[rs.map((r,i)=>'$'+ex([[ks[i],'x'],[-ks[i]*r,'']])+' = 0$ → $x = '+num(r)+'$').join('; '),`Qosındı: $${rs.map(r=>r<0?'('+num(r)+')':num(r)).join(' + ')} = ${num(sum)}$`],
    check(){return rs.map((r,i)=>-(-ks[i]*r)/ks[i]).reduce((a,b)=>a+b,0)}};
}
function gChsb(){
  const b=R.pick([gMaxraj,gOzg,gHad])();if(b.tur==='tanla')return b;
  const a=b.javob;let o=[a,a+1,a-1,-a||2,a+2].filter((v,i,s)=>s.indexOf(v)===i).slice(0,4);o=R.shuffle(o);
  const bc=b.check;
  return Object.assign({},b,{id:'chsb '+b.id,tur:'tanla',variantlar:o.map(v=>'$'+num(v)+'$'),javob:o.indexOf(a),check(){const v=bc();return o.indexOf(v)}});
}

CHSB.modul({
  id:'6-M7',sinf:'6',nom:'Algebralıq ańlatpa túsinikleri',savol:[9,10,12],darslik:'4.1–4.3',
  maqsad:'Ańlatpanı «oqıwdı» úyrenemiz: ózgeriwshi bar ma, neshe aǵza, hár aǵzanıń koefficienti (belgisi menen!), azat aǵza. Hám bólshek qashan mániske iye bolmaytuǵının tabamız.',
  oldingi:['Oń hám teris sanlar','Bólshek: alımı hám bólimi'],
  tushuntir:[
    {s:'Ózgeriwshi bar ma?',h:`<p class="big">$3x - 5y$ &nbsp;|&nbsp; $4 - 8 + 6$</p>
      <p class="k" data-k="1">Birinshisinde háripler bar: $x$, $y$ — bul <b>algebralıq ańlatpa</b>.</p>
      <p class="k" data-k="2">Ekinshisinde tek sanlar — bul <b>sanlı ańlatpa</b>, ózgeriwshi joq.</p>
      <div class="k rule" data-k="2">Ózgeriwshi — mánisi ózgere alatuǵın hárip. Bir hárip bolsa da — ańlatpa algebralıq.</div>`,n:2},
    {s:'Aǵza, koefficient, azat aǵza',h:`<p class="big">$-3a + 5b - c + 7$</p>
      <p class="k" data-k="1">Aǵzalar belgisi menen: <span class="blk lit">$-3a$</span> <span class="blk lit">$+5b$</span> <span class="blk lit">$-c$</span> <span class="blk lit">$+7$</span> — $4$ aǵza.</p>
      <p class="k" data-k="2">$a$ niń koefficienti $-3$ (belgisi menen!), $b$ niki $5$.</p>
      <p class="k" data-k="3">$-c = -1 * c$ → $c$ niń koefficienti $-1$. Jasırın «1» di umıtpań!</p>
      <p class="k" data-k="4">Ózgeriwshisiz aǵza $7$ — <b>azat aǵza</b>.</p>
      <div class="k rule" data-k="4">Koefficient = háriptiń aldındaǵı san <b>belgisi menen</b>. Hárip jalǵız tursa: $1$ yamasa $-1$.</div>`,n:4},
    {s:'Bólshek qashan mániske iye emes?',h:`<p class="big">${'$'}{x/3x - 9} + {2/x - 4} + {1/2x + 2}${'$'}</p>
      <p class="k" data-k="1">Nolge bóliwge bolmaydı! Hár bir bólimdi nolge teńlestiremiz.</p>
      <p class="k" data-k="2">$3x - 9 = 0$ → $x = 3$; &nbsp; $x - 4 = 0$ → $x = 4$; &nbsp; $2x + 2 = 0$ → $x = -1$.</p>
      <p class="k" data-k="3">Bul mánislerdiń qosındısı: $3 + 4 + (-1) = 6$.</p>
      <div class="k rule" data-k="3">Bólim $= 0$ bolatuǵın $x$ — «qadaǵan» mánis. Alımǵa qaramań, tek <b>bólimge</b>!</div>`,n:3}
  ],
  misol:[
    {masala:'$-4m + y - 9 + 2x$ ańlatpasın talqılań.',qadamlar:[
      {t:'men',h:'Aǵzalar belgisi menen: $-4m$, $+y$, $-9$, $+2x$.'},
      {t:'birge',h:'Neshe aǵza?',q:{q:'Aǵzalar sanı = ?',javob:4}},
      {t:'birge',h:'$y$ jalǵız tur — aldında jasırın san bar.',q:{q:'$y$ tıń koefficienti = ?',javob:1,yordam:['$y = 1 * y$']}},
      {t:'oz',h:'Azat aǵza — ózgeriwshisiz san, belgisi menen.',q:{q:'Azat aǵza = ?',javob:-9,yordam:['$-9$ dıń aldında «−» tur.']}}]},
    {masala:'${1/x - 5} + {x/2x + 6}$ ańlatpası mániske iye bolmaytuǵın $x$ lardıń qosındısı.',qadamlar:[
      {t:'men',h:'Hár bir bólimdi nolge teńlestiremiz.'},
      {t:'birge',h:'$x - 5 = 0$',q:{q:'$x = $ ?',javob:5}},
      {t:'birge',h:'$2x + 6 = 0$',q:{q:'$x = $ ?',javob:-3,yordam:['$2x = -6$']}},
      {t:'oz',h:'Qosındısın tabıń.',q:{q:'$5 + (-3) = $ ?',javob:2}}]}
  ],
  xato:[
    {masala:'$-3a + 5b - c + 7$ haqqında.',qatorlar:['Aǵzalar: $-3a$, $5b$, $-c$, $7$ — $4$ aǵza','$a$ niń koefficienti $-3$','$c$ niń koefficienti $1$'],xatoQator:2,
     yordam:'$c$ niń aldında qanday belgi tur?',izoh:'$-c = -1 * c$, sonlıqtan $c$ niń koefficienti $-1$.'},
    {masala:'${x/x - 4} + {3/2x + 6}$ mániske iye bolmaytuǵın $x$ lar.',qatorlar:['$x = 0$ (birinshi bólshektiń alımı)','$2x + 6 = 0$ → $x = -3$','Juwap: $0$ hám $-3$'],xatoQator:0,
     yordam:'Mániske iye bolmawı alımǵa baylanıslı ma, bólimge me?',izoh:'Alım nolge teń bolıwı múmkin. Bólimdi qaraw kerek: $x - 4 = 0$ → $x = 4$. Juwap: $4$ hám $-3$.'},
    {masala:'Neshe ańlatpada ózgeriwshi bar? 1) $7 - 2 * 3$ 2) $5x$ 3) $a - 4$',qatorlar:['1) — tek sanlar','2) — $x$ bar','3) — $a$ bar','Juwap: $3$'],xatoQator:3,
     yordam:'Hárip qatnaspaǵan ańlatpa da sanaldı ma?',izoh:'1) sanlı ańlatpa. Ózgeriwshi tek 2) hám 3) te bar. Juwap: $2$.'}
  ],
  tekshir:[gHad,gOzg,gMaxraj1],
  diag:[gChsb],
  mashq:[{d:1,g:gHad},{d:1,g:gOzg},{d:1,g:gMaxraj1},{d:2,g:gTasdiq},{d:2,g:gHad},{d:3,g:gMaxraj},{d:3,g:gChsb}],
  yakuniy:[gHad,gTasdiq,gOzg,gMaxraj,gMaxraj1],
  _gen:{gHad,gTasdiq,gOzg,gMaxraj1,gMaxraj,gChsb}
});
})();
