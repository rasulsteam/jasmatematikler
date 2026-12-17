/* 6-M14 Pul hám kupyuralar (3a + 7b) — CHSB-2, 25-soraw */
(function(){
const {R,num}=CHSB;
const PAIRS=[[3,7],[2,5],[3,5],[5,7],[4,7],[3,8]];
const can=(p,q,S)=>{for(let b=0;b*q<=S;b++)if((S-b*q)%p===0)return true;return false};
const ways=(p,q,S)=>{const w=[];for(let b=0;b*q<=S;b++)if((S-b*q)%p===0)w.push([(S-b*q)/p,b]);return w};
const mk=v=>num(v*1000);

function gMumkin(){
  const [p,q]=R.pick(PAIRS);let S,yes;
  do{S=[0,1,2,3].map(()=>R.int(Math.max(p,q)+1,30));yes=S.filter(s=>can(p,q,s)).length}while(new Set(S).size<4||yes===4&&Math.random()<0.7);
  const list=S.map((s,i)=>`${i+1}) $${mk(s)}$ som`).join('&nbsp;&nbsp; ');
  return{id:`mumkin ${p},${q},${S}`,tur:'son',q:`Sardordıń pulı tek $${mk(p)}$ somlıq hám $${mk(q)}$ somlıq kupyuralardan ibarat. Tómendegi summalardıń <b>neshewi</b> Sardordaǵı pullardıń jámi muǵdarı bolıwı múmkin?<br>${list}`,javob:yes,
    yordam:[`Mıńlardı alıp taslań: $${p}a + ${q}b = S$. Hár summa ushın $b = 0, 1, 2, …$ dep $${q}b$ nı alıp, qalǵanı $${p}$ ge bólinetuǵının tekseriń.`,`Mısalı $${S[0]}$: ${ways(p,q,S[0]).length?`$${p} * ${ways(p,q,S[0])[0][0]} + ${q} * ${ways(p,q,S[0])[0][1]} = ${S[0]}$ ✓`:'hesh bir $b$ ushın shıqpaydı ✗'}`],
    yechim:[S.map((s,i)=>{const w=ways(p,q,s);return `${i+1}) ${w.length?`$${p} * ${w[0][0]} + ${q} * ${w[0][1]}$ ✓`:'✗'}`}).join('; '),`Juwap: $${yes}$`],
    check(){return S.filter(s=>{for(let a=0;a*p<=s;a++)for(let b=0;a*p+b*q<=s;b++)if(a*p+b*q===s)return true;return false}).length}};
}
function gNeshe(){
  const [p,q]=R.pick(PAIRS);let a,b,S,w;
  do{a=R.int(1,8);b=R.int(1,6);S=a*p+b*q;w=ways(p,q,S).filter(x=>x[0]>0&&x[1]>0)}while(w.length!==1);
  const n=a+b;
  return{id:`neshe ${p},${q},${S}`,tur:'son',q:`Hámyanda tek $${mk(p)}$ somlıq hám $${mk(q)}$ somlıq kupyuralar bar, hár túrinen keminde birewi. Jámi $${mk(S)}$ som. Hámyanda neshe kupyura bar?`,javob:n,
    yordam:[`$${p}a + ${q}b = ${S}$, $a ≥ 1$, $b ≥ 1$. $b = 1, 2, 3, …$ dep tekseriń.`,`$${q}b$ nı alǵanda qalǵanı $${p}$ ge bóliniwi kerek.`],
    yechim:[`$${p} * ${a} + ${q} * ${b} = ${S}$`,`Kupyuralar: $${a} + ${b} = ${n}$`],
    check(){const x=ways(p,q,S).filter(x=>x[0]>0&&x[1]>0);return x.length===1?x[0][0]+x[0][1]:NaN}};
}
function gEng(){
  const [p,q]=R.pick(PAIRS.filter(([p,q])=>p>2));
  const F=p*q-p-q;
  return{id:`eng ${p},${q}`,tur:'son',q:`Tek $${mk(p)}$ hám $${mk(q)}$ somlıq kupyuralar menen tólewge <b>bolmaytuǵın</b> eń úlken summa neshe mıń som? (Juwaptı mıń somda jazıń.)`,javob:F,
    yordam:[`Kesteni dúziń: $${q} * b$ ($b = 0, 1, …, ${p-1}$) hám oǵan $${p}$ ti qosa beriń. Hár qaldıq ($: ${p}$) ushın eń kishi summa.`,`Eń úlken «tesik»: $${p} * ${q} - ${p} - ${q}$.`],
    yechim:[`Kishi summalardı tekserseńiz, $${F}$ tólenbeydi, al onnan úlkenleri hámmesi tólenedi.`,`$${p} * ${q} - ${p} - ${q} = ${F}$`],
    check(){let last=0;for(let s=1;s<=p*q*2;s++)if(!can(p,q,s))last=s;return last}};
}
function gChsb(){
  const [p,q]=[3,7];let S,mask;
  do{S=[0,1,2,3].map(()=>R.int(4,26)).sort((a,b)=>a-b);mask=S.map(s=>can(p,q,s))}while(new Set(S).size<4||mask.every(Boolean)&&Math.random()<0.75);
  const yes=S.map((s,i)=>mask[i]?i+1:0).filter(Boolean);
  const label=v=>v.length===4?'barlıǵı':v.length===0?'hesh biri':v.join(', ');
  const cands=[yes,[1,2,3,4],[1,3],[2,3,4],[1,2,4],[2,4],[1,4],[3,4]].map(label);
  const o=R.shuffle([...new Set(cands)].slice(0,4));
  const list=S.map((s,i)=>`${i+1}) $${mk(s)}$ som`).join('&nbsp;&nbsp; ');
  return{id:'chsb '+S,tur:'tanla',q:`Sardordıń pulı tek $3000$ somlıq hám $7000$ somlıq kupyuralardan ibarat. Tómendegi summalardan qaysıları Sardordaǵı pullardıń jámi muǵdarı bolıwı múmkin?<br>${list}`,
    variantlar:o,javob:o.indexOf(label(yes)),
    yordam:['$3a + 7b = S$: $b = 0, 1, 2, …$ dep $7b$ nı alıp, qalǵanı $3$ ke bólinetuǵının tekseriń.'],
    yechim:[S.map((s,i)=>{const w=ways(p,q,s);return `${i+1}) ${w.length?`$3 * ${w[0][0]} + 7 * ${w[0][1]}$ ✓`:'✗'}`}).join('; ')],
    check(){const v=S.map((s,i)=>{for(let b=0;7*b<=s;b++)if((s-7*b)%3===0)return i+1;return 0}).filter(Boolean);return o.indexOf(label(v))}};
}

CHSB.modul({
  id:'6-M14',sinf:'6',nom:'Pul hám kupyuralar',savol:[25],darslik:'4.10',
  maqsad:'$3a + 7b = S$ túrindegi máselelerdi sistemalı tekseriwdi úyrenemiz: bir kupyuranıń sanın $0, 1, 2, …$ dep alıp, qalǵanınıń bólinetuǵının qaraymız. Hám qaldıqlar arqalı tez tekseriw usılı.',
  oldingi:['Bóliniw belgileri','Qaldıqlı bóliw'],
  tushuntir:[
    {s:'Teńleme: $3a + 7b = S$',h:`<p class="big">$3000$ hám $7000$ somlıq kupyuralar. $31 000$ som bolıwı múmkin be?</p>
      <p class="k" data-k="1">Mıńlardı alıp taslaymız: $3a + 7b = 31$ ($a$, $b$ — kupyuralar sanı, $0, 1, 2, …$).</p>
      <p class="k" data-k="2">$b = 0$: $31 : 3$ — bólinbeydi. $b = 1$: $24 : 3 = 8$ ✓</p>
      <p class="k" data-k="3">Demek $31 = 3 * 8 + 7 * 1$ — múmkin!</p>
      <div class="k rule" data-k="3">$7b$ nı alıp, qalǵanı $3$ ke bólinse — boladı. $b$ nı $0$ den baslap, $7b ≤ S$ bolǵansha tekseriń.</div>`,n:3},
    {s:'Kesteli usıl',h:`<p class="big">$S = 3a + 7b$</p>
      <p class="k" data-k="1">$b = 0$: $0, 3, 6, 9, 12, …$ ($3$ ke eseli)</p>
      <p class="k" data-k="2">$b = 1$: $7, 10, 13, 16, …$ &nbsp; $b = 2$: $14, 17, 20, …$</p>
      <p class="k" data-k="3">$12$ den baslap hámme san bar! Tólenbeytuǵınlar: $1, 2, 4, 5, 8, 11$.</p>
      <div class="k rule" data-k="3">$3 * 7 - 3 - 7 = 11$ — eń úlken «tólenbeytuǵın» summa. $11$ den úlkenleriniń hámmesi múmkin.</div>`,n:3},
    {s:'Úlgi másele',h:`<p class="big">$24 000$, $31 000$, $38 000$, $52 000$</p>
      <p class="k" data-k="1">$24 = 3 * 8$ ✓; $31 = 3 * 8 + 7$ ✓</p>
      <p class="k" data-k="2">$38 = 3 * 8 + 7 * 2$ ✓; $52 = 3 * 15 + 7$ ✓</p>
      <p class="k" data-k="3">Hámmesi $11$ den úlken — demek <b>barlıǵı</b> múmkin.</p>
      <div class="k rule" data-k="3">Test sorawında: aldın summanı $11$ menen salıstırıń — úlken bolsa, birden ✓.</div>`,n:3}
  ],
  misol:[
    {masala:'$2000$ hám $5000$ somlıq kupyuralar menen $13 000$ som tólewge bola ma?',qadamlar:[
      {t:'men',h:'$2a + 5b = 13$. $b = 0$: $13$ — taq, $2$ ge bólinbeydi.'},
      {t:'birge',h:'$b = 1$: $13 - 5 = 8$.',q:{q:'$8 : 2 = $ ?',javob:4}},
      {t:'oz',h:'Demek $13 = 2 * 4 + 5 * 1$. Jámi neshe kupyura?',q:{q:'$4 + 1 = $ ?',javob:5}}]},
    {masala:'$3000$ hám $5000$ somlıq kupyuralar. Tólenbeytuǵın eń úlken summa (mıń somda)?',qadamlar:[
      {t:'men',h:'Formula: $3 * 5 - 3 - 5$.'},
      {t:'birge',h:'',q:{q:'$15 - 8 = $ ?',javob:7}},
      {t:'oz',h:'Tekseriń: $8 = 3 + 5$, $9 = 3 * 3$, $10 = 5 * 2$ — al $7$?',q:{q:'$7$ tólene me? (1 — awa, 0 — yaq)',javob:0}}]}
  ],
  xato:[
    {masala:'$3a + 7b = 20$ sheshimi bar ma?',qatorlar:['$20 : 3$ bólinbeydi','$20 : 7$ bólinbeydi','Demek sheshim joq'],xatoQator:2,
     yordam:'Eki túrli kupyura birge qollanıla ma?',izoh:'$b = 2$: $20 - 14 = 6 = 3 * 2$ ✓. $20 = 3 * 2 + 7 * 2$.'},
    {masala:'$3000$ hám $7000$ som menen $11 000$?',qatorlar:['$11 > 10$, sonlıqtan múmkin'],xatoQator:0,
     yordam:'Shegara san qaysı edi?',izoh:'$11$ — tólenbeytuǵın eń úlken summa: $11$, $4$ ($b = 1$) — $3$ ke bólinbeydi. Múmkin emes!'}
  ],
  tekshir:[gMumkin,gNeshe,gMumkin],
  diag:[gChsb],
  mashq:[{d:1,g:gNeshe},{d:2,g:gMumkin},{d:3,g:gEng},{d:3,g:gChsb}],
  yakuniy:[gMumkin,gNeshe,gEng,gChsb],
  _gen:{gMumkin,gNeshe,gEng,gChsb}
});
})();
