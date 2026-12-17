/* 6-M1 San nurındaǵı racional san — 1-soraw */
(function(){
const {R,num,gcd}=CHSB;
const F=(a,b)=>`{${a}/${b}}`;
/* san nurı: a..b aralıq, n — hár birlik neshe bólekke bólingen, jaz — jazılatuǵın sanlar, A — noqat, hi — belgilengen bólek */
function nur({a,b,n,jaz,A,nom='A',hi}){
  const W=600,x0=30,x1=560,H=96,y=44,s=v=>x0+12+(v-a)/(b-a)*(x1-x0-40);
  let g=`<svg class="svg" viewBox="0 0 ${W} ${H}" style="max-width:600px"><line x1="${x0-16}" y1="${y}" x2="${x1+14}" y2="${y}" stroke="#1d2140" stroke-width="4"/><path d="M${x1+8} ${y-9} L${x1+30} ${y} L${x1+8} ${y+9}z" fill="#1d2140"/>`;
  if(hi)g+=`<line x1="${s(hi[0])}" y1="${y}" x2="${s(hi[1])}" y2="${y}" stroke="#ffd23f" stroke-width="10"/>`;
  for(let i=0;i<=Math.round((b-a)*n);i++){const v=a+i/n,p=i%n===0;g+=`<line x1="${s(v)}" y1="${y-(p?14:9)}" x2="${s(v)}" y2="${y+(p?14:9)}" stroke="#1d2140" stroke-width="3"/>`}
  for(const j of jaz)g+=`<circle cx="${s(j)}" cy="${y}" r="6" fill="#1d2140"/><text x="${s(j)}" y="${y+42}" text-anchor="middle" font-size="26">${num(j)}</text>`;
  if(A!=null)g+=`<circle cx="${s(A)}" cy="${y}" r="8" fill="#fff" stroke="#e0533d" stroke-width="4"/><text x="${s(A)}" y="${y-18}" text-anchor="middle" font-size="26" fill="#e0533d" font-style="italic">${nom}</text>`;
  return g+'</svg>';
}
const JAZ='<div class="small mut">Aralas sandı bılay jazıń: 2 1/3</div>';
const bol=()=>{const n=R.pick([3,4,5,6,7,8]);return[n,R.int(1,n-1)]};

function gBolek(){
  const a=R.int(0,9),n=R.pick([3,4,5,6,7,8,10]);
  return{id:`bolek ${a},${n}`,tur:'son',q:`San nurında $${a}$ hám $${a+1}$ arası teń bóleklerge bólingen. Bir bólektiń uzınlıǵı neshege teń?${nur({a,b:a+1,n,jaz:[a,a+1]})}`,javob:1/n,
    yordam:['Belgilerdi emes, <b>bóleklerdi</b> (aralıqlardı) sanań.',`$1$ birlik $${n}$ teń bólekke bólingen.`],
    yechim:[`$${a}$ hám $${a+1}$ arasında $${n}$ teń bólek bar.`,`Bir bólek: $1 : ${n} = ${F(1,n)}$`],check(){return 1/n}};
}
function gOqi(){
  const a=R.int(0,9),[n,j]=bol(),A=a+j/n;
  return{id:`oqi ${a} ${j}/${n}`,tur:'son',q:`San nurındaǵı $A$ noqattıń koordinatasın tabıń.${nur({a,b:a+1,n,jaz:[a,a+1],A})}${JAZ}`,javob:(a*n+j)/n,
    yordam:[`$${a}$ hám $${a+1}$ arasında neshe teń bólek bar? Bir bólek neshege teń?`,`Bir bólek $${F(1,n)}$. $A$ noqat $${a}$ den $${j}$ bólek ońda.`],
    yechim:[`Bir bólek: $${F(1,n)}$`,`$A = ${a||''}${F(j,n)}$`],check(){return A}};
}
function gArg(){
  const a=R.int(0,9),[n,j]=bol(),A=a+1+j/n;
  return{id:`arg ${a+1} ${j}/${n}`,tur:'son',q:`San nurında berilgen $A$ noqattıń koordinatasın racional san túrinde jazıń.${nur({a,b:A+1/n,n,jaz:[a,a+1],A})}${JAZ}`,javob:((a+1)*n+j)/n,
    yordam:[`$${a}$ hám $${a+1}$ arası neshe bólekke bólingen? $A$ noqat $${a+1}$ sanınan <b>keyin</b> tur.`,`Bir bólek $${F(1,n)}$. $${a+1}$ sanınan ońǵa qaray $${j}$ bólek júremiz.`],
    yechim:[`$${a}$ hám $${a+1}$ arasında $${n}$ teń bólek → bir bólek $${F(1,n)}$`,`$A = ${a+1} + ${F(j,n)} = ${a+1}${F(j,n)}$`],check(){return A}};
}
function gAlim(){
  const a=R.int(1,9),n=R.int(3,9);let j;do{j=R.int(1,n-1)}while(gcd(j,n)>1);
  return{id:`alim ${a} ${j}/${n}`,tur:'son',q:`Aralas sandı bólshekke aylandırıń: $${a}${F(j,n)} = ${F('m',n)}$. $m$ di tabıń.`,javob:a*n+j,
    yordam:[`$${a}$ pútinde neshe $${F(1,n)}$ bar? $${a} * ${n}$.`,`$m = ${a} * ${n} + ${j}$`],
    yechim:[`$${a} = ${F(a*n,n)}$`,`$m = ${a*n} + ${j} = ${a*n+j}$`],check(){return Math.round((a+j/n)*n)}};
}
function gTeris(){
  const a=R.int(1,7),[n,j]=bol(),A=-(a+j/n);
  return{id:`teris -${a} ${j}/${n}`,tur:'son',q:`San kósherindegi $A$ noqattıń koordinatasın tabıń.${nur({a:-a-1,b:-a,n,jaz:[-a-1,-a],A})}<div class="small mut">Bılay jazıń: −2 1/3</div>`,javob:-(a*n+j)/n,
    yordam:[`Teris sanlarda esaptı nolge jaqın sannan — $-${a}$ den <b>shepke</b> qaray baslań.`,`$-${a}$ den shepke $${j}$ bólek, hár biri $${F(1,n)}$.`],
    yechim:[`Bir bólek: $${F(1,n)}$`,`$A = -(${a} + ${F(j,n)}) = -${a}${F(j,n)}$`],check(){return A}};
}
function gKeng(){
  const a=R.int(0,7),n=R.pick([3,5,7,9]),j=R.int(1,n-1),A=a+2*j/n;
  const W=nur({a:0,b:n,n:1,jaz:[],A:j}).replace('</svg>',`<text x="42" y="86" text-anchor="middle" font-size="26">${a}</text><text x="532" y="86" text-anchor="middle" font-size="26">${a+2}</text></svg>`);
  return{id:`keng ${a} ${j}/${n}`,tur:'son',q:`Dıqqat: san nurında $${a}$ hám $${a+2}$ arası $${n}$ teń bólekke bólingen. $A$ noqattıń koordinatasın tabıń.${W}${JAZ}`,javob:(a*n+2*j)/n,
    yordam:[`Bul jerde aralıqtıń uzınlıǵı $1$ emes, $${a+2} - ${a} = 2$. Bir bólek: $2 : ${n}$.`,`Bir bólek $${F(2,n)}$, $A$ ǵa shekem $${j}$ bólek.`],
    yechim:[`Bir bólek: $2 : ${n} = ${F(2,n)}$`,`$A = ${a} + ${j} * ${F(2,n)} = ${a} + ${F(2*j,n)} = ${F(a*n+2*j,n)}$`],check(){return A}};
}
function gChsb(){
  const a=R.int(1,9),j=R.int(1,2),n=j===2?R.pick([3,5]):R.int(3,6),A=a+1+j/n;
  const V=[[a+1,j,n],[a+1,j,n+1],[a,j,n],[a+1,3-j,n],[a+2,j,n],[a+1,j,n+2]];
  const o=[];for(const v of V){if(!o.some(w=>Math.abs(w[0]+w[1]/w[2]-v[0]-v[1]/v[2])<1e-9))o.push(v)}
  const four=R.shuffle(o.slice(0,4)),t=v=>`$${v[0]}${F(v[1],v[2])}$`;
  return{id:`ulgi ${a+1} ${j}/${n}`,tur:'tanla',q:`San nurında berilgen $A$ noqattıń koordinatasın racional san túrinde jazıń.${nur({a,b:A+1/n,n,jaz:[a,a+1],A})}`,
    variantlar:four.map(t),javob:four.indexOf(V[0]),
    yordam:['Belgilerdi emes, aralıqlardı (bóleklerdi) sanań.'],
    yechim:[`$${a}$ hám $${a+1}$ arasında $${n}$ teń bólek → bir bólek $${F(1,n)}$`,`$A = ${a+1}${F(j,n)}$`],
    check(){return four.findIndex(v=>Math.abs(v[0]+v[1]/v[2]-A)<1e-9)}};
}

CHSB.modul({
  id:'6-M1',sinf:'6',nom:'San nurındaǵı racional san',savol:[1],darslik:'3.1',
  maqsad:'San nurındaǵı (kósherindegi) noqattıń koordinatasın oqıwdı úyrenemiz: birlik neshe teń bólekke bólingen → bir bólek neshege teń → noqatqa shekem neshe bólek.',
  oldingi:['Bólshektiń alımı hám bólimi','Aralas san: $2{1/3}$ — bul $2 + {1/3}$'],
  tushuntir:[
    {s:'Bóleklerdi sanaymız',h:`<div class="bx"></div>
      <p class="k" data-k="1">$6$ hám $7$ arasında <b>3 teń bólek</b> bar (ishki belgi 2, biraq aralıq 3!).</p>
      <p class="k" data-k="2">Bir bólek: $1 : 3 = {1/3}$.</p>
      <div class="k rule" data-k="3">Bólim $=$ birliktegi <b>bólekler</b> sanı. Belgilerdi emes, aralıqlardı sanań!</div>`,n:3,
      on(k,c){c.querySelector('.bx').innerHTML=nur({a:6,b:7+2/3,n:3,jaz:[6,7],hi:k>=2?[6,6+1/3]:k>=1?[6,7]:null})}},
    {s:'Noqattıń koordinatası',h:`<div class="bx"></div>
      <p class="k" data-k="1">$A$ noqat $7$ den keyin tur → pútin bólimi $7$.</p>
      <p class="k" data-k="2">$7$ den $A$ ǵa shekem <b>1 bólek</b>, yaǵnıy jáne $+ {1/3}$.</p>
      <p class="k" data-k="3">$A = 7 + {1/3} = 7{1/3}$.</p>
      <div class="k rule" data-k="4">Koordinata $=$ shep jaqtaǵı pútin san $+$ bólekler sanı $*$ bir bólek.</div>`,n:4,
      on(k,c){c.querySelector('.bx').innerHTML=nur({a:6,b:7+2/3,n:3,jaz:[6,7],A:7+1/3,hi:k>=2?[7,7+1/3]:k>=1?[6,7]:null})}},
    {s:'Aralas san ↔ bólshek',h:`<p class="big">$7{1/3} = ?$</p>
      <p class="k" data-k="1">Hár pútinde úsh dana «úshten bir» bar: $7 * 3 = 21$.</p>
      <p class="k" data-k="2">Jáne $1$ dana: $21 + 1 = 22$.</p>
      <p class="k" data-k="3">$7{1/3} = {22/3}$. Noldan $A$ ǵa shekem $22$ bólek.</p>
      <div class="k rule" data-k="3">Jańa alım $=$ pútin $*$ bólim $+$ alım. Bólim ózgermeydi.</div>`,n:3},
    {s:'Teris sanlar — shepke qaray',h:`<div class="bx"></div>
      <p class="k" data-k="1">$-2$ den <b>shepke</b> qaray 1 bólek: $-2 - {1/4}$.</p>
      <p class="k" data-k="2">$A = -2{1/4}$ ($-3{3/4}$ emes!).</p>
      <div class="k rule" data-k="2">Teris sanda esap nolge jaqın pútin sannan baslanadı hám shepke baradı.</div>`,n:2,
      on(k,c){c.querySelector('.bx').innerHTML=nur({a:-3,b:-2,n:4,jaz:[-3,-2],A:-2.25,hi:k>=1?[-2.25,-2]:null})}}
  ],
  misol:[
    {masala:`$A$ noqattıń koordinatasın tabıń.${nur({a:4,b:5.6,n:5,jaz:[4,5],A:5.4})}`,qadamlar:[
      {t:'men',h:'Aldın jazılǵan eki pútin sandı tabamız: $4$ hám $5$.'},
      {t:'birge',h:'$4$ hám $5$ arasında neshe bólek bar?',q:{q:'Bólekler sanı = ?',javob:5,yordam:['Aralıqlardı sanań, belgilerdi emes.']}},
      {t:'birge',h:'$5$ ten $A$ ǵa shekem neshe bólek?',q:{q:'Bólekler sanı = ?',javob:2,yordam:['$5$ ten ońǵa qaray sekirip sanań.']}},
      {t:'oz',h:'Koordinatanı jazıń (aralas san bılay jazıladı: 2 1/3).',q:{q:'$A = $ ?',javob:27/5,yordam:['Pútin bólimi $5$, bir bólek $ {1/5}$.']}}]},
    {masala:'$5{2/5} = {m/5}$. $m$ di tabıń.',qadamlar:[
      {t:'men',h:'Hár birlikte $5$ bólek bar.'},
      {t:'birge',h:'$5$ birlikte:',q:{q:'$5 * 5 = $ ?',javob:25}},
      {t:'oz',h:'Jáne $2$ bólek qosamız.',q:{q:'$m = $ ?',javob:27,yordam:['$25 + 2$']}}]}
  ],
  xato:[
    {masala:`$A$ noqattıń koordinatasın tabıń.${nur({a:2,b:3.5,n:4,jaz:[2,3],A:3.25})}`,qatorlar:['$2$ hám $3$ arasında $3$ belgi bar → bir bólek ${1/3}$','$A$ noqat $3$ ten $1$ bólek ońda','Juwap: $3$ pútin hám bir bólek'],xatoQator:0,
     yordam:'Belgilerdi sanaw kerek pe, aralıqlardı ma?',izoh:'$3$ ishki belgi birlikti <b>4 bólekke</b> bóledi. Bir bólek ${1/4}$, $A = 3{1/4}$.'},
    {masala:'$4{3/7}$ ni bólshekke aylandırıń.',qatorlar:['$4 = {28/7}$','$28 + 3 = 31$','$4{3/7} = {31/4}$'],xatoQator:2,
     yordam:'Bólim ózgere me?',izoh:'Bólim ózgermeydi: $4{3/7} = {31/7}$.'}
  ],
  tekshir:[gOqi,gArg,gAlim],
  diag:[gChsb],
  mashq:[{d:1,g:gBolek},{d:1,g:gOqi},{d:2,g:gArg},{d:2,g:gAlim},{d:3,g:gTeris},{d:3,g:gKeng}],
  yakuniy:[gOqi,gArg,gTeris,gAlim,gChsb],
  _gen:{gBolek,gOqi,gArg,gAlim,gTeris,gKeng,gChsb}
});
})();
