/* 6-M6 Shınjırlı bólshekler — CHSB-2, 21-soraw */
(function(){
const {R,num,gcd}=CHSB;
/* [a;b,c,d] -> p/q */
function val(cs){let p=cs[cs.length-1],q=1;for(let i=cs.length-2;i>=0;i--){[p,q]=[cs[i]*p+q,p]}return[p,q]}
/* p/q -> [a;b,c,...] (Evklid) */
function cf(p,q){const r=[];while(q){r.push(Math.floor(p/q));[p,q]=[q,p%q]}return r}
const chain=(cs,L)=>{const n=L||['a','b','c','d'];let s=`{1/${n[cs.length-1]}}`;for(let i=cs.length-2;i>=1;i--)s=`{1/${n[i]} + ${s}}`;return `${n[0]} + ${s}`};
const chainNum=cs=>chain(cs,cs.map(String));
function gen(len){let cs;do{cs=[R.int(1,3),...Array.from({length:len-1},()=>R.int(1,6))];}while(cs[len-1]<2);return cs}

function gIkki(){
  const cs=gen(2),[p,q]=val(cs);
  return{id:'ikki '+cs,tur:'son',q:`${'$'}{${p}/${q}} = a + {1/b}${'$'}, bunda $a$, $b$ — natural sanlar. $b$ nı tabıń.`,javob:cs[1],
    yordam:[`Pútin bólimin ajıratıń: $${p} : ${q} = ${cs[0]}$ (qaldıq $${p-cs[0]*q}$).`,`${'$'}{${p}/${q}} = ${cs[0]} + {${p-cs[0]*q}/${q}}${'$'}, al ${'$'}{${p-cs[0]*q}/${q}} = {1/{${q}/${p-cs[0]*q}}}${'$'}.`],
    yechim:[`${'$'}{${p}/${q}} = ${cs[0]} + {1/${cs[1]}}${'$'} → $b = ${cs[1]}$`],check(){return cf(p,q)[1]}};
}
function gAjrat(){
  const cs=gen(R.pick([3,4])),[p,q]=val(cs),L=['a','b','c','d'].slice(0,cs.length),k=R.int(1,cs.length-1);
  const steps=[];{let P=p,Q=q;for(let i=0;i<cs.length;i++){const a=Math.floor(P/Q),r=P-a*Q;steps.push(`${'$'}{${P}/${Q}} = ${a}${r?` + {${r}/${Q}}`:''}${'$'}`);[P,Q]=[Q,r];if(!r)break}}
  return{id:'ajrat '+cs+k,tur:'son',q:`${'$'}{${p}/${q}} = ${chain(cs,L)}${'$'}, bunda ${L.map(x=>'$'+x+'$').join(', ')} — natural sanlar. $${L[k]}$ nı tabıń.`,javob:cs[k],
    yordam:['Hár qádemde: pútin bólimin ajırat → qalǵan bólshekti «tóńkerip» ${1/…}$ túrinde jaz → qaytala.',steps[0]+(steps[1]?', '+steps[1]:'')],
    yechim:[...steps,`Demek ${L.map((x,i)=>`$${x} = ${cs[i]}$`).join(', ')}`],check(){return cf(p,q)[k]}};
}
function gChsb(){
  const cs=gen(4),[p,q]=val(cs),[a,b,c,d]=cs,ans=+(c*d/(a+b)).toFixed(8);
  if(!Number.isInteger(ans*4))return gChsb();
  let o=[ans,ans+0.5,ans+1.5,ans-0.25,ans*2].filter((v,i,s)=>v>0&&s.indexOf(v)===i).slice(0,4);o=R.shuffle(o);
  return{id:'chsb '+cs,tur:'tanla',q:`${'$'}{${p}/${q}} = ${chain(cs)}${'$'} teńligi berilgen, $a$, $b$, $c$, $d$ — natural sanlar. ${'$'}{c * d/a + b}${'$'} nı tabıń.`,
    variantlar:o.map(v=>'$'+num(v)+'$'),javob:o.indexOf(ans),
    yordam:['Shınjırlı bólshekke jayıń: pútin bólim → tóńkeriw → qaytalaw.'],
    yechim:[`$a = ${a}$, $b = ${b}$, $c = ${c}$, $d = ${d}$`,`${'$'}{${c} * ${d}/${a} + ${b}} = ${num(ans)}${'$'}`],
    check(){const [A,B,C,D]=cf(p,q);const v=C*D/(A+B);return o.findIndex(x=>Math.abs(x-v)<1e-9)}};
}
function gHisob(){
  const cs=gen(R.pick([2,3])),[p,q]=val(cs);
  return{id:'hisob '+cs,tur:'son',q:`${'$'}${chainNum(cs)} = {m/n}${'$'} (qısqarmaytuǵın bólshek). $m + n$ di tabıń.`,javob:p+q,
    yordam:['<b>Tómennen</b> joqarıǵa esaplań: eń ishki bólshekten baslań.',cs.length===3?`${'$'}${cs[1]} + {1/${cs[2]}} = {${cs[1]*cs[2]+1}/${cs[2]}}${'$'}, al onıń keri sanı ${'$'}{${cs[2]}/${cs[1]*cs[2]+1}}${'$'}.`:`${'$'}{1/${cs[1]}}${'$'} ge $${cs[0]}$ di qosıń.`],
    yechim:[`${'$'}${chainNum(cs)} = {${p}/${q}}${'$'}`,`$m + n = ${p} + ${q} = ${p+q}$`],
    check(){const [P,Q]=val(cf(p,q));return P+Q}};
}

CHSB.modul({
  id:'6-M6',sinf:'6',nom:'Shınjırlı bólshekler',savol:[21],darslik:'(qosımsha material)',
  maqsad:'Bólshekti «shınjırǵa» jayıwdı úyrenemiz: pútin bólimin ajırat → qalǵanın tóńker → qaytala. Hám keri baǵıtta — shınjırdı ápiwayı bólshekke aylandırıw.',
  oldingi:['Bólshektiń pútin bólimin ajıratıw (aralas san)','Keri san: ${3/7}$ tıń kerisi ${7/3}$'],
  tushuntir:[
    {s:'Bir qádem: pútin + tóńkeriw',h:`<p class="big">${'$'}{38/29} = ?${'$'}</p>
      <p class="k" data-k="1">$38 : 29 = 1$ (qaldıq $9$) → ${'$'}{38/29} = 1 + {9/29}${'$'}.</p>
      <p class="k" data-k="2">${'$'}{9/29}${'$'} di tóńkeremiz: ${'$'}{9/29} = {1/{29/9}}${'$'}.</p>
      <div class="k rule" data-k="2">Hár qádem: <b>pútin bólimin ajırat</b>, qalǵan bólshekti <b>${'$'}{1/…}${'$'}</b> túrinde jaz.</div>`,n:2},
    {s:'Qaytalaymız',h:`<p class="big">${'$'}{29/9}${'$'} → ?</p>
      <p class="k" data-k="1">${'$'}{29/9} = 3 + {2/9} = 3 + {1/{9/2}}${'$'}</p>
      <p class="k" data-k="2">${'$'}{9/2} = 4 + {1/2}${'$'} — tawsıldı.</p>
      <p class="k" data-k="3">${'$'}{38/29} = 1 + {1/3 + {1/4 + {1/2}}}${'$'} → $a = 1$, $b = 3$, $c = 4$, $d = 2$.</p>
      <p class="k" data-k="4">${'$'}{c * d/a + b} = {8/4} = 2${'$'}</p>
      <div class="k rule" data-k="4">Bul Evklid algoritmi: alım hám bólimdi izbe-iz bóle beriw. Bólindiler — shınjırdıń sanları.</div>`,n:4},
    {s:'Keri baǵıt: tómennen joqarıǵa',h:`<p class="big">${'$'}2 + {1/3 + {1/4}} = ?${'$'}</p>
      <p class="k" data-k="1">Eń ishki: ${'$'}3 + {1/4} = {13/4}${'$'}.</p>
      <p class="k" data-k="2">Kerisi: ${'$'}{4/13}${'$'}. Endi ${'$'}2 + {4/13} = {30/13}${'$'}.</p>
      <div class="k rule" data-k="2">Esaplaw — tómennen joqarıǵa; jayıw — joqarıdan tómenge.</div>`,n:2}
  ],
  misol:[
    {masala:'${17/5} = a + {1/b + {1/c}}$',qadamlar:[
      {t:'men',h:'$17 : 5 = 3$ (qaldıq $2$) → ${17/5} = 3 + {2/5}$.'},
      {t:'birge',h:'${2/5} = {1/{5/2}}$, al ${5/2} = 2 + {1/2}$.',q:{q:'$b = $ ?',javob:2}},
      {t:'birge',h:'',q:{q:'$c = $ ?',javob:2}},
      {t:'oz',h:'',q:{q:'$a + b + c = $ ?',javob:7}}]},
    {masala:'$1 + {1/2 + {1/3}} = ?$',qadamlar:[
      {t:'men',h:'Eń ishki: $2 + {1/3} = {7/3}$.'},
      {t:'birge',h:'Kerisi ${3/7}$. $1 + {3/7} = {m/7}$',q:{q:'$m = $ ?',javob:10}},
      {t:'oz',h:'Tekseriń: ${10/7}$ di jayıń — $1$, $2$, $3$ shıǵıwı kerek.',q:{q:'$10 : 7$ qaldıǵı = ?',javob:3}}]}
  ],
  xato:[
    {masala:'${38/29}$ dı jayıń.',qatorlar:['${38/29} = 1 + {9/29}$','${9/29} = 3 + {2/9}$'],xatoQator:1,
     yordam:'${9/29}$ birden kishi — onıń pútin bólimi bar ma?',izoh:'Aldın tóńkeriw kerek: ${9/29} = {1/{29/9}}$, keyin ${29/9} = 3 + {2/9}$.'},
    {masala:'$2 + {1/3 + {1/4}}$ ni esaplań.',qatorlar:['$3 + {1/4} = {13/4}$','$2 + {13/4} = {21/4}$'],xatoQator:1,
     yordam:'Bólshek ${1/(3 + {1/4})}$ edi — ${13/4}$ emes, onıń kerisi kerek.',izoh:'$2 + {4/13} = {30/13}$.'}
  ],
  tekshir:[gIkki,gHisob,gAjrat],
  diag:[gChsb],
  mashq:[{d:1,g:gIkki},{d:2,g:gHisob},{d:2,g:gAjrat},{d:3,g:gChsb}],
  yakuniy:[gIkki,gHisob,gAjrat,gChsb],
  _gen:{gIkki,gAjrat,gChsb,gHisob}
});
})();
