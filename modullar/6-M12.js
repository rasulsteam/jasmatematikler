/* 6-M12 Sızıqlı teńleme — 19-, 22-, 23-sorawlar. Ózegi: sheshimniń úsh jaǵdayı */
(function(){
const {R,num,gcd,fmt,jil,tarezi}=CHSB;
const r2=v=>+v.toFixed(8);
const lcm=(a,b)=>a*b/gcd(a,b);
/* [[koefficient, hárip|'' ],...] -> "3x - 5" */
function ex(terms){
  let s='';
  terms.filter(t=>t[0]!==0).forEach(([c,v],i)=>{const a=Math.abs(c),b=v?(a===1?v:num(a)+v):num(a);s+=i===0?(c<0?'-':'')+b:` ${c<0?'-':'+'} ${b}`});
  return s||'0';
}
const kx=(k,v='x')=>k===0?`0 * ${v}`:ex([[k,v]]);
const M=s=>'$'+s+'$';
const ga=n=>({4:'ke',6:'ǵa',12:'ge'})[n]; /* LCM tiń jalǵawı */
const bolu=(a,b)=>b<0?`${num(a)} : (${num(b)})`:`${num(a)} : ${num(b)}`;
/* ax = b dan juwapqa shekem */
const aqir=(a,b,x,v='x')=>a===1?[M(`${v} = ${num(x)}`)]:[M(`${kx(a,v)} = ${num(b)}`),M(`${v} = ${bolu(b,a)} = ${num(x)}`)];

const BIR='Bir sheshimi bar',JOQ='Sheshimi joq',KOP='Sheksiz kóp sheshimi bar';

/* 1) a·x = b : úsh jaǵday */
function gAxb(){
  const t=R.pick(['bir','nol','joq','kop','joq','kop']);let a,b,v,d;
  if(t==='bir'){a=R.int(2,9);const x=R.nz(-6,9);b=a*x;d=M(`x = ${x}`);v=[d,M(`x = ${x===b-a?x+1:b-a}`),JOQ,KOP]}
  else if(t==='nol'){a=R.int(2,9);b=0;d=M('x = 0');v=[d,M(`x = ${a}`),JOQ,KOP]}
  else if(t==='joq'){a=0;b=R.nz(-9,12);d=JOQ;v=[d,M('x = 0'),M(`x = ${b}`),KOP]}
  else{a=0;b=0;d=KOP;v=[d,'Tek '+M('x = 0'),JOQ,'Tek '+M('x = 1')]}
  const o=R.shuffle(v);
  return{id:`axb ${a}x=${b}`,tur:'tanla',q:`Teńlemeni sheshiń: ${M(`${kx(a)} = ${b}`)}`,variantlar:o,javob:o.indexOf(d),
    yordam:[a?`$x$ tıń aldında nol emes san tur. ${M(`x = ${b} : ${a}`)}`:`$x$ ornına $1$, $5$, $100$ di qoyıp kóriń. Shep tárepte ne shıǵadı?`,...(a?[]:['Nolge neni kóbeytsek te — $0$. Oń tárepte ne tur?'])],
    yechim:[a?M(`x = ${b} : ${a} = ${b/a}`):b?`$0 * x$ hár dayım $0$. Al oń tárepte ${M(b)} tur. ${M(`0 ≠ ${b}`)} → sheshimi joq.`:'$0 * x$ hár dayım $0$, oń tárepte de $0$. Qálegen san durıs → sheksiz kóp sheshim.'],
    check(){const f=x=>a*x-b,z=f(1)-f(0);return z?o.indexOf(M(`x = ${-f(0)/z}`)):o.indexOf(f(0)?JOQ:KOP)}};
}
/* 2) ax + b = cx + d : neshe sheshim? */
function gJagday(){
  const t=R.pick(['bir','joq','kop']),a=R.int(2,9),m=R.nz(-5,6),qw=R.pick([true,false]);
  const b=a*m;let c=a,d=b;
  if(t==='joq')d=b+R.nz(-7,7);
  if(t==='bir'){do{c=R.int(1,9)}while(c===a);d=b+(a-c)*R.nz(-5,5)}
  const L=qw?`${a}(${ex([[1,'x'],[m,'']])})`:ex([[a,'x'],[b,'']]),P=t!=='bir'&&R.pick([true,false])&&d?ex([[d,''],[c,'x']]):ex([[c,'x'],[d,'']]),o=[BIR,JOQ,KOP],k=a-c,s=d-b,j=k?0:s?1:2;
  return{id:`jagday ${L}=${P}`,tur:'tanla',q:`Teńlemeniń neshe sheshimi bar? ${M(`${L} = ${P}`)}`,variantlar:o,javob:j,
    yordam:[`${qw?`Aldın qawsırmanı ashıń: ${M(ex([[a,'x'],[b,'']]))}. `:''}$x$ lardı shepke, sanlardı ońǵa jıynań.`,`Shıǵadı: ${M(`${kx(k)} = ${s}`)}. $x$ tıń aldında nol tur ma?`],
    yechim:[...(qw?[`Qawsırmanı ashamız: ${M(`${ex([[a,'x'],[b,'']])} = ${P}`)}`]:[]),`Jıynaymız: ${M(`${kx(k)} = ${s}`)}`,[`$x$ tıń aldında nol emes → bir sheshim: ${M('x = '+(k?s/k:0))}`,`$0 * x$ hár dayım $0$, al ${M(`0 ≠ ${s}`)} → sheshimi joq`,'$0 = 0$ hár dayım durıs → sheksiz kóp sheshim'][j]],
    check(){const f=x=>a*(x+m)-(c*x+d),z=f(1)-f(0);return z?0:f(0)?1:2}};
}
/* 3) ax + b = cx + d */
function gOddiy(){
  let a,c;do{a=R.int(2,9);c=R.nz(-6,8)}while(a-c<1);
  const x=R.nz(-9,9),b=R.nz(-15,15),d=(a-c)*x+b,L=ex([[a,'x'],[b,'']]),P=ex([[c,'x'],[d,'']]);
  return{id:`odd ${L}=${P}`,tur:'son',q:`Teńlemeni sheshiń: ${M(`${L} = ${P}`)}`,javob:x,
    yordam:['$x$ lı aǵzalardı shepke, sanlardı ońǵa ótkeriń. Teńlikten ótken aǵzanıń belgisi ózgeredi.',`${M(`${ex([[a,'x'],[-c,'x']])} = ${d} ${b<0?'+':'-'} ${Math.abs(b)}`)}`],
    yechim:[M(`${ex([[a,'x'],[-c,'x']])} = ${d} ${b<0?'+':'-'} ${Math.abs(b)}`),...aqir(a-c,d-b,x)],check(){return (d-b)/(a-c)}};
}
/* 4) qawsırmalı */
function gQavs(){
  let a,c;do{a=R.int(2,6);c=R.int(2,5)}while(a===c);
  const x=R.nz(-9,9),b=R.nz(-9,9),d=R.nz(-9,9),s=a*(x+b)-c*(x+d),e=a*b-c*d;
  const L=`${a}(${ex([[1,'x'],[b,'']])}) - ${c}(${ex([[1,'x'],[d,'']])})`,ash=ex([[a,'x'],[a*b,''],[-c,'x'],[-c*d,'']]);
  return{id:`qv ${L}=${s}`,tur:'son',q:`Teńlemeni sheshiń: ${M(`${L} = ${s}`)}`,javob:x,
    yordam:[`Aldın qawsırmalardı ashıń. Ekinshisiniń aldında «−» bar: ${M(`-${c} * ${d<0?`(${d})`:d} = ${-c*d}`)}.`,`Ashılǵanı: ${M(`${ash} = ${s}`)}`],
    yechim:[M(`${ash} = ${s}`),M(`${ex([[a-c,'x'],[e,'']])} = ${s}`),...(e||a-c!==1?aqir(a-c,s-e,x):[])],check(){return (s-a*b+c*d)/(a-c)}};
}
/* 5) onlıq koefficientli */
function gOnli(){
  let a,c,e,b,d,x;
  do{a=R.int(11,49)/10;c=R.int(11,49)/10;e=R.int(2,4);b=R.int(2,6);d=R.int(1,5);x=R.pick([-4,-3,-2,-1,1,2,3,4,5,-0.5,0.5,-0.4,0.2,1.5])}while(c*e-a<0.3);
  const f=r2(a*(b-x)-c*(d-e*x)),k=r2(c*e-a),s=r2(a*b-c*d),L=`${num(a)}(${b} - x) - ${num(c)}(${d} - ${e}x)`,ash=ex([[r2(a*b),''],[-a,'x'],[-r2(c*d),''],[r2(c*e),'x']]);
  return{id:`onli ${L}=${num(f)}`,tur:'son',q:`Teńlemeni sheshiń: ${M(`${L} = ${num(f)}`)}`,javob:x,
    yordam:[`Qawsırmalardı ashıń. Dıqqat: ${M(`-${num(c)} * (-${e}x) = +${num(r2(c*e))}x`)}.`,`Ashılǵanı: ${M(`${ash} = ${num(f)}`)}`],
    yechim:[M(`${ash} = ${num(f)}`),M(`${ex([[k,'x'],[s,'']])} = ${num(f)}`),...aqir(k,r2(f-s),x)],
    check(){return (f-a*b+c*d)/(c*e-a)}};
}
/* 6) bólshekli */
function gKasr(){
  const D=[2,3,4,6];let d1,d2,a1,a2,y,b1,b2,L,N;
  do{d1=R.pick(D);d2=R.pick(D);a1=R.int(1,5);a2=R.int(1,4);y=R.nz(-9,9);b1=R.nz(-9,9);b2=R.nz(-9,9);L=lcm(d1,d2);N=Math.round(((a1*y+b1)/d1-(a2*y+b2)/d2)*L)}while(d1===d2||a1*d2===a2*d1||a1*y+b1===0||a2*y+b2===0);
  const g=gcd(Math.abs(N)||L,L),oq=N===0?'0':L/g===1?String(N/g):`${N<0?'-':''}{${Math.abs(N)/g}/${L/g}}`;
  const n1=ex([[a1,'y'],[b1,'']]),n2=ex([[a2,'y'],[b2,'']]),p=L/d1,q=L/d2,k=a1*p-a2*q,s=b1*p-b2*q,kob=(m,n)=>m===1?`(${n})`:`${m}(${n})`;
  return{id:`kasr (${n1})/${d1}-(${n2})/${d2}=${oq.replace(/[{}]/g,'')}`,tur:'son',q:`Teńlemeni sheshiń: ${M(`{${n1}/${d1}} - {${n2}/${d2}} = ${oq}`)}`,javob:y,
    yordam:[`Bólimler $${d1}$ hám $${d2}$. Ekewine de bólinetuǵın san — $${L}$. Hár aǵzanı $${L}$ ${ga(L)} kóbeytiń, bólimler joǵaladı.`,`${M(`${kob(p,n1)} - ${kob(q,n2)} = ${N}`)} — endi qawsırmalardı ashıń.`],
    yechim:[`$${L}$ ${ga(L)} kóbeytemiz: ${M(`${kob(p,n1)} - ${kob(q,n2)} = ${N}`)}`,`Ashamız: ${M(`${ex([[a1*p,'y'],[b1*p,''],[-a2*q,'y'],[-b2*q,'']])} = ${N}`)}`,...(s?[M(`${ex([[k,'y'],[s,'']])} = ${N}`)]:[]),...aqir(k,N-s,y,'y')],
    check(){const A=a1/d1-a2/d2,B=b1/d1-b2/d2;return (N/L-B)/A}};
}
/* 7) ápiwayı k: kx + b = cx + d */
function gK(){
  const c=R.int(2,9),b=R.nz(-9,9),kp=R.pick([true,false]),d=kp?b:b+R.nz(-8,8),e=R.pick([0,0,1,2,3]);
  const shep=e?`(k + ${e})x ${b<0?'-':'+'} ${Math.abs(b)}`:`kx ${b<0?'-':'+'} ${Math.abs(b)}`,P=ex([[c,'x'],[d,'']]);
  return{id:`k ${shep}=${P}`,tur:'son',q:`$k$ nıń qanday mánisinde teńleme <b>${kp?'sheksiz kóp sheshimge iye':'sheshimge iye emes'}</b>? ${M(`${shep} = ${P}`)}`,javob:c-e,
    yordam:[`Bul tek $0 * x$ payda bolǵanda júz beredi. Onıń ushın eki tárepte $x$ tıń aldındaǵı sanlar <b>teń</b> bolıwı kerek.`,e?M(`k + ${e} = ${c}`):`Oń tárepte $x$ tıń aldında $${c}$ tur. Shep tárepte de sonday bolsın.`],
    yechim:[`$x$ tıń aldındaǵı sanlar teń: ${M(`${e?`k + ${e}`:'k'} = ${c}`)}${e?` → ${M(`k = ${c-e}`)}`:''}`,kp?`Onda $0 * x = 0$ → sheksiz kóp sheshim ✓`:`Onda ${M(`0 * x = ${d-b}`)} → sheshimi joq ✓`],
    check(){for(let k=-9;k<=12;k++)if(k+e===c)return k}};
}
/* 8) 19-soraw túri */
function gParam(){
  let k0,a,b,c,d,e,f;
  do{k0=R.nz(-4,4);a=R.int(2,6);e=R.int(1,5);b=R.int(1,6);c=R.int(1,4);d=R.int(1,4);f=(e*k0-a*k0+c*d)/e}while(a===e||!Number.isInteger(f));
  const g=-a*b-c*k0,bl=f===0?'k':`(k ${f<0?'+':'-'} ${Math.abs(f)})`,on=`${e===1?'':e}${bl}x`;
  const s=`${a}(kx - ${b}) - ${c===1?'':c}(${d===1?'':d}x + k) = ${on} ${g<0?'-':'+'} ${Math.abs(g)}`.replace(/ [+-] 0$/,'');
  const ck=c===1?'k':c+'k';
  return{id:'param '+s,tur:'son',q:`$k$ nıń qanday mánisinde teńleme sheksiz kóp sheshimge iye boladı?<br>${M(s)}`,javob:k0,
    yordam:['Sheksiz kóp sheshim ushın shep hám oń tárep <b>birdey</b> bolıwı kerek: $x$ tıń aldındaǵı sanlar da, $x$ siz sanlar da.',`Qawsırmalardı ashıń. $x$ siz sanlar: shepte ${M(`-${a*b} - ${ck}`)}, ońda ${M(g)}. Olardı teńlestiriń.`],
    yechim:[`Shep tárep: ${M(`${a}kx - ${a*b} - ${c*d===1?'':c*d}x - ${ck}`)}`,`$x$ siz sanlar teń: ${M(`-${a*b} - ${ck} = ${g}`)} → ${M(`k = ${k0}`)}`,`Tekseremiz, $x$ tıń aldı: shepte ${M(`${a} * ${k0<0?`(${k0})`:k0} - ${c*d} = ${a*k0-c*d}`)}, ońda ${M(e*(k0-f))} — teń ✓`],
    check(){const k=(c*d-e*f)/(a-e);return Math.abs(-a*b-c*k-g)<1e-9?k:NaN}};
}
function gChsb(){
  const b=R.pick([gOnli,gKasr,gParam])(),a=b.javob;
  const o=R.shuffle([a,-a,a+1,a-2,a+2].filter((v,i,s)=>s.indexOf(v)===i).slice(0,4)),bc=b.check;
  return Object.assign({},b,{id:'ulgi '+b.id,tur:'tanla',variantlar:o.map(v=>M(num(v))),javob:o.indexOf(a),check(){const v=bc();return o.findIndex(x=>Math.abs(x-v)<1e-6)}});
}

const bx='<div class="bx"></div>',qt='<div class="qt"></div>';
const q=(c,s)=>c.querySelector(s);

CHSB.modul({
  id:'6-M12',sinf:'6',nom:'Sızıqlı teńleme',savol:[19,22,23],darslik:'5.1–5.4',
  maqsad:'Teńlemeni sheshiw — $x$ ornına qaysı san durıs kelerin tabıw. Bul temada teńlemeniń <b>úsh jaǵdayın</b> úyrenemiz: <b>bir</b> sheshimi bar, sheshimi <b>joq</b>, yamasa sheshimi <b>sheksiz kóp</b>. Keyin qawsırmalı hám bólshekli teńlemelerdi sheshemiz.',
  oldingi:['Oń hám teris sanlardı qosıw hám kóbeytiw','Qawsırmanı ashıw: $3(x - 2) = 3x - 6$'],
  tushuntir:[
    {s:'Teńleme — bul tárezi',h:`${bx}${qt}
      <p class="k" data-k="0">Shep hám oń tárep teń. Hár qutıda $x$ dana tas bar. $x$ neshe?</p>
      <p class="k" data-k="1">Eki tárepten de $1$ den alamız — tárezi teń turaberedi.</p>
      <p class="k" data-k="2">Eki qutıda $6$ tas → bir qutıda $6 : 2 = 3$ tas.</p>
      <div class="k rule" data-k="3">Eki tárepke <b>birdey</b> ámel islesek, teńlik buzılmaydı. $x = 3$ — teńlemeniń <b>sheshimi</b> (onı <b>túbiri</b> dep te ataydı). Tekseriw: $2 * 3 + 1 = 7$ ✓</div>`,n:3,
      init(c,o){o.T=tarezi(q(c,'.bx'),{l:[2,1],r:[0,7]})},
      on(k,c,o){o.T.qoy(k<1?{l:[2,1],r:[0,7]}:k<2?{l:[2,0],r:[0,6]}:{l:[1,0],r:[0,3]});
        jil(q(c,'.qt'),k<1?[['x','2x','tx'],['b','+ 1','tn'],['=','='],['d','7','tn']]:k<2?[['x','2x','tx'],['=','='],['d','6','tn']]:[['x','x','tx'],['=','='],['d','3','tk']])}},
    {s:'$x$ lar shepke, sanlar ońǵa',h:`${qt}
      <p class="k" data-k="1">$2x$ ti shepke ótkeremiz. Teńlikten ótkende belgisi ózgeredi: $+2x$ → $-2x$.</p>
      <p class="k" data-k="2">$-4$ ti ońǵa ótkeremiz: $-4$ → $+4$.</p>
      <p class="k" data-k="3">Hár tárepti esaplaymız: $5x - 2x = 3x$, $8 + 4 = 12$.</p>
      <p class="k" data-k="4">$x$ tıń aldındaǵı sanǵa bólemiz: $12 : 3 = 4$.</p>
      <div class="k rule" data-k="4">Teńlikten ótken aǵza <b>belgisin ózgertedi</b>.</div>`,n:4,
      on(k,c){jil(q(c,'.qt'),[
        [['a','5x','tx'],['b','- 4','tn'],['=','='],['c','2x','tx'],['d','+ 8','tn']],
        [['a','5x','tx'],['c','- 2x','tx'],['b','- 4','tn'],['=','='],['d','8','tn']],
        [['a','5x','tx'],['c','- 2x','tx'],['=','='],['d','8','tn'],['b','+ 4','tn']],
        [['a','3x','tx'],['=','='],['d','12','tn']],
        [['a','x','tx'],['=','='],['d','4','tk']]][k])}},
    {s:'1-jaǵday: bir sheshim',h:`<p class="big">$2x = 6$</p>
      <p>$x$ ornına sanlardı qoyıp kóremiz:</p>
      <table class="t"><tr><th>$x$</th><th>$2x$</th><th>$6$ ǵa teń be?</th></tr>
      <tr class="k" data-k="1"><td>$1$</td><td>$2$</td><td>✗</td></tr><tr class="k" data-k="1"><td>$2$</td><td>$4$</td><td>✗</td></tr>
      <tr class="k c5" data-k="2"><td>$3$</td><td>$6$</td><td>✓</td></tr><tr class="k" data-k="3"><td>$4$</td><td>$8$</td><td>✗</td></tr></table>
      <p class="k" data-k="3">Tek bir san durıs keldi: $x = 3$.</p>
      <div class="k rule" data-k="4">$x$ tıń aldında <b>nol emes</b> san tursa → <b>bir sheshim</b>. Bólemiz: $x = 6 : 2$.<br>⚠ $3x = 0$ de sonday: $x = 0 : 3 = 0$. Bul da bir sheshim!</div>`,n:4},
    {s:'2-jaǵday: sheshimi joq',h:`${bx}${qt}
      <p class="k" data-k="0">Eki tárepte de bir qutıdan. Shepte jáne $3$ tas, ońda $5$ tas.</p>
      <p class="k" data-k="1">Eki tárepten birdey qutını alamız: $3$ hám $5$ qaldı. Olar <b>teń emes</b>.</p>
      <p class="k" data-k="2">Qutıda $1$ tas bolsın, $100$ tas bolsın — báribir oń jaq $2$ ge awır.</p>
      <p class="k" data-k="3">Jazıp sheshsek: $x - x = 5 - 3$, yaǵnıy $0 * x = 2$. Nolge neni kóbeytsek te $0$ shıǵadı, $2$ shıqpaydı.</p>
      <div class="k rule" data-k="3">$0 * x = 2$ (nol emes san) → <b>sheshimi joq</b>.</div>`,n:3,
      init(c,o){o.T=tarezi(q(c,'.bx'),{l:[1,3],r:[1,5]})},
      on(k,c,o){o.T.qoy({l:[k>=1?0:1,3],r:[k>=1?0:1,5],t:1});
        jil(q(c,'.qt'),k<1?[['x','x','tx'],['b','+ 3','tn'],['=','='],['y','x','tx'],['d','+ 5','tn']]:k<3?[['b','3','tn'],['=','≠','tq'],['d','5','tn']]:[['x','0 * x','tx'],['=','='],['d','2','tq']])}},
    {s:'3-jaǵday: sheksiz kóp sheshim',h:`${bx}${qt}
      <p class="k" data-k="0">Endi eki tárep <b>birdey</b>: bir qutı hám $3$ tas.</p>
      <p class="k" data-k="1">Qutını alsaq: $3 = 3$. Teń!</p>
      <p class="k" data-k="2">Qutıda $1$ tas bolsa da, $100$ tas bolsa da — tárezi teń turadı. Demek $x$ ornına <b>qálegen san</b> durıs.</p>
      <p class="k" data-k="3">Jazıp sheshsek: $x - x = 3 - 3$, yaǵnıy $0 * x = 0$. Bul hár dayım durıs.</p>
      <div class="k rule" data-k="3">$0 * x = 0$ → <b>sheksiz kóp sheshim</b>. (Juwap «$x = 0$» emes! $x = 7$ de durıs.)</div>`,n:3,
      init(c,o){o.T=tarezi(q(c,'.bx'),{l:[1,3],r:[1,3]})},
      on(k,c,o){o.T.qoy({l:[k===1?0:1,3],r:[k===1?0:1,3],t:0});
        jil(q(c,'.qt'),k===1?[['b','3','tn'],['=','=','tk'],['d','3','tn']]:k<3?[['x','x','tx'],['b','+ 3','tn'],['=','='],['y','x','tx'],['d','+ 3','tn']]:[['x','0 * x','tx'],['=','=','tk'],['d','0','tk']])}},
    {s:'Úsh jaǵday bir kóriniste',h:`<p>Hár teńlemeni <b>san · x = san</b> túrine keltiremiz. Keyin $x$ tıń aldına qaraymız:</p>
      <div class="jag"><div class="j1 k" data-k="1"><b class="kt">$2x = 6$</b>aldında nol emes<br><b>bir sheshim</b><br>$x = 3$</div>
      <div class="j0 k" data-k="2"><b class="kt">$0 * x = 5$</b>nol = nol emes san<br><b>sheshimi joq</b></div>
      <div class="jk k" data-k="3"><b class="kt">$0 * x = 0$</b>nol = nol<br><b>sheksiz kóp sheshim</b></div></div>
      <div class="k" data-k="4"><p>Ózińiz sınap kóriń — sanlardı ózgertiń:</p><div class="lab"></div><div class="rule labj"></div></div>`,n:4,
      init(c,o){let a=2,b=6;const L=q(c,'.lab'),J=q(c,'.labj'),E=CHSB.el;
        const bos=(f,t)=>E('button',{class:'btn',onclick:()=>{f();chiz()}},t),sa=E('span',{class:'labn'}),sb=E('span',{class:'labn'}),ch=v=>Math.max(-9,Math.min(9,v));
        const gr=(...k)=>E('span',{class:'row',style:'gap:6px'},...k);
        L.append(gr(bos(()=>a=ch(a-1),'−'),sa,bos(()=>a=ch(a+1),'+')),E('span',{html:fmt('$* x =$')}),gr(bos(()=>b=ch(b-1),'−'),sb,bos(()=>b=ch(b+1),'+')));
        const chiz=()=>{sa.textContent=num(a);sb.textContent=num(b);const g=gcd(a,b),p=b/g*(a<0?-1:1),s=Math.abs(a)/g;
          J.className='rule labj '+(a?'j1':b?'j0':'jk');J.innerHTML=fmt(a?`Bir sheshim: $x = ${s===1?p:`${p<0?'-':''}{${Math.abs(p)}/${s}}`}$`:b?`Sheshimi joq: $0 * x$ hár dayım $0$, al $0 ≠ ${b}$.`:'Sheksiz kóp sheshim: $x$ — qálegen san.')};chiz()}},
    {s:'Qawsırma bolsa — aldın ashamız',h:`${qt}
      <p class="k" data-k="1">$3$ ti hár birine kóbeytemiz: $3 * x = 3x$, $3 * (-2) = -6$.</p>
      <p class="k" data-k="2">$-2$ ni hár birine: $-2 * x = -2x$, $-2 * 1 = -2$. «−» belgisin umıtpań!</p>
      <p class="k" data-k="3">$x$ lardı bólek, sanlardı bólek jıynaymız: $3x - 2x = x$, $-6 - 2 = -8$.</p>
      <p class="k" data-k="4">$-8$ ońǵa ótedi: $4 + 8 = 12$.</p>
      <div class="k rule" data-k="4">Qawsırmanı ash → jıyna → ótker → ból. Tekseriw: $3 * 10 - 2 * 13 = 30 - 26 = 4$ ✓</div>`,n:4,
      on(k,c){jil(q(c,'.qt'),[
        [['a','3(x - 2)','tx'],['e','- 2(x + 1)','tn'],['=','='],['d','4']],
        [['a','3x','tx'],['b','- 6','tx'],['e','- 2(x + 1)','tn'],['=','='],['d','4']],
        [['a','3x','tx'],['b','- 6','tx'],['e','- 2x','tn'],['f','- 2','tn'],['=','='],['d','4']],
        [['a','x','tx'],['b','- 8','tn'],['=','='],['d','4']],
        [['a','x','tx'],['=','='],['d','4'],['b','+ 8 = 12','tk']]][k])}},
    {s:'Onlıq bólshekler — jol sol-sol',h:`${qt}
      <p class="k" data-k="1">Qawsırmalardı ashamız. Dıqqat: $-4,8 * (-3x) = +14,4x$ — eki «−» birge «+» beredi.</p>
      <p class="k" data-k="2">Jıynaymız: $-3,2x + 14,4x = 11,2x$ hám $16 - 9,6 = 6,4$.</p>
      <p class="k" data-k="3">$6,4$ ti ońǵa ótkeremiz: $1,92 - 6,4 = -4,48$.</p>
      <p class="k" data-k="4">Bólemiz: $-4,48 : 11,2 = -44,8 : 112 = -0,4$.</p>`,n:4,
      on(k,c){jil(q(c,'.qt'),[
        [['a','3,2(5 - x)','tx'],['e','- 4,8(2 - 3x)','tn'],['=','='],['d','1,92']],
        [['a','16','tx'],['b','- 3,2x','tx'],['e','- 9,6','tn'],['f','+ 14,4x','tn'],['=','='],['d','1,92']],
        [['b','11,2x','tx'],['a','+ 6,4','tn'],['=','='],['d','1,92']],
        [['b','11,2x','tx'],['=','='],['d','-4,48','tn']],
        [['b','x','tx'],['=','='],['d','-0,4','tk']]][k])}},
    {s:'Bólshek bolsa — bólimnen qutılamız',h:`${qt}
      <p class="k" data-k="0">Bólimler: $6$ hám $4$. Ekewine de bólinetuǵın eń kishi san — $12$.</p>
      <p class="k" data-k="1">Hár aǵzanı $12$ ge kóbeytemiz: $12 : 6 = 2$, $12 : 4 = 3$, oń tárepte $2 * 12 = 24$. Alımdı <b>qawsırmaǵa</b> alamız!</p>
      <p class="k" data-k="2">Ashamız: $-3 * (-7) = +21$.</p>
      <p class="k" data-k="3">Jıynaymız: $10y - 3y = 7y$, $6 + 21 = 27$.</p>
      <p class="k" data-k="4">$7y = 24 - 27 = -3$ → $y = -{3/7}$.</p>
      <div class="k rule" data-k="4">Aldın bólim, keyin qawsırma. Juwap bólshek bolıp shıqsa — qorıqpań, bul da sheshim.</div>`,n:4,
      on(k,c){jil(q(c,'.qt'),[
        [['a','{5y + 3/6}','tx'],['e','- {y - 7/4}','tn'],['=','='],['d','2']],
        [['a','2(5y + 3)','tx'],['e','- 3(y - 7)','tn'],['=','='],['d','24']],
        [['a','10y','tx'],['b','+ 6','tx'],['e','- 3y','tn'],['f','+ 21','tn'],['=','='],['d','24']],
        [['a','7y','tx'],['b','+ 27','tn'],['=','='],['d','24']],
        [['a','y','tx'],['=','='],['d','-{3/7}','tk']]][k])}},
    {s:'$k$ nıń qanday mánisinde?',h:`${qt}
      <p class="k" data-k="0">$k$ — biz tańlaytuǵın san. Teńleme <b>sheksiz kóp</b> sheshimge iye bolsın deymiz.</p>
      <p class="k" data-k="1">Onıń ushın eki tárep birdey bolıwı kerek. $+6$ birdey. $x$ tıń aldı da birdey bolsın: $k = 5$.</p>
      <p class="k" data-k="2">Shınında da, $k = 5$ te $5x + 6 = 5x + 6$ → $0 * x = 0$ ✓</p>
      <p class="k" data-k="3">Al $5x + 6 = 5x + 9$ bolsa — $0 * x = 3$, sheshimi joq.</p>
      <div class="k rule" data-k="4">Sheksiz kóp sheshim: $x$ tıń aldındaǵı sanlar <b>teń</b> hám $x$ siz sanlar da <b>teń</b>.<br>Sheshimi joq: $x$ tıń aldı teń, biraq $x$ siz sanlar <b>hár túrli</b>.</div>`,n:4,
      on(k,c){jil(q(c,'.qt'),k===0?[['a','kx','tx'],['b','+ 6','tn'],['=','='],['c','5x','tx'],['d','+ 6','tn']]:k<3?[['a','5x','tx'],['b','+ 6','tn'],['=','=','tk'],['c','5x','tx'],['d','+ 6','tn']]:[['a','5x','tx'],['b','+ 6','tn'],['=','=','tq'],['c','5x','tx'],['d','+ 9','tq']])}},
    {s:'Úlgi másele: $k$ ushın',h:`<p>Sheksiz kóp sheshim bolsın: $4(kx - 3) - 2(2x + k) = 2(k - 1)x - 14$</p>${qt}
      <p class="k" data-k="1">Qawsırmalardı ashamız.</p>
      <p class="k" data-k="2">$x$ siz sanlar teń bolsın: $-12 - 2k = -14$ → $2k = 2$ → $k = 1$.</p>
      <p class="k" data-k="3">$x$ tıń aldın tekseremiz ($k = 1$): shepte $4 - 4 = 0$, ońda $2 - 2 = 0$. Teń ✓</p>
      <div class="k rule" data-k="3">Juwap: $k = 1$. Eki shárt te orınlandı.</div>`,n:3,
      on(k,c){jil(q(c,'.qt'),k<1?[['a','4(kx - 3)'],['b','- 2(2x + k)'],['=','='],['c','2(k - 1)x'],['d','- 14']]:k<3?[['a','4kx - 4x','tx'],['b','- 12 - 2k','tn'],['=','='],['c','2kx - 2x','tx'],['d','- 14','tn']]:[['a','0 * x','tx'],['b','- 14','tn'],['=','=','tk'],['c','0 * x','tx'],['d','- 14','tn']])}}
  ],
  misol:[
    {masala:'Teńlemeni sheshiń: $7x - 5 = 3x + 11$',qadamlar:[
      {t:'men',h:'$3x$ shepke ótedi hám $-3x$ boladı. $-5$ ońǵa ótedi hám $+5$ boladı: $7x - 3x = 11 + 5$.'},
      {t:'birge',h:'Shep tárep: $7x - 3x$',q:{q:'$7x - 3x = ?x$ (tek sandı jazıń)',javob:4}},
      {t:'birge',h:'Oń tárep:',q:{q:'$11 + 5 = $ ?',javob:16}},
      {t:'oz',h:'$4x = 16$.',q:{q:'$x = $ ?',javob:4,yordam:['$16 : 4$']}},
      {t:'men',h:'Tekseremiz: $7 * 4 - 5 = 23$ hám $3 * 4 + 11 = 23$ ✓'}]},
    {masala:'Neshe sheshimi bar: $2(x + 3) = 2x + 6$ ?',qadamlar:[
      {t:'men',h:'Qawsırmanı ashamız: $2x + 6 = 2x + 6$.'},
      {t:'birge',h:'$x$ lardı shepke jıynaymız: $2x - 2x$.',q:{q:'$2x - 2x = ?x$ (tek sandı jazıń)',javob:0}},
      {t:'birge',h:'Oń tárep: $6 - 6$.',q:{q:'$6 - 6 = $ ?',javob:0}},
      {t:'oz',h:'$0 * x = 0$ shıqtı. Juwaptı tańlań.',q:{tur:'tanla',q:'$0 * x = 0$',variantlar:[BIR,JOQ,KOP],javob:2,yordam:['$x$ ornına $1$ di, keyin $7$ ni qoyıp kóriń. Ekewi de durıs pa?']}}]},
    {masala:'Teńlemeni sheshiń: ${y + 1/2} - {y - 2/3} = 2$',qadamlar:[
      {t:'men',h:'$2$ ge de, $3$ ke de bólinetuǵın san — $6$. Hár aǵzanı $6$ ǵa kóbeytemiz: $3(y + 1) - 2(y - 2) = 12$.'},
      {t:'birge',h:'Ashamız: $3y + 3 - 2y + 4 = 12$. Sanlardı jıynań:',q:{q:'$3 + 4 = $ ?',javob:7}},
      {t:'oz',h:'$y + 7 = 12$.',q:{q:'$y = $ ?',javob:5,yordam:['$7$ ońǵa ótse, $-7$ boladı.']}}]}
  ],
  xato:[
    {masala:'Teńlemeni sheshiń: $2x + 3 = 2x + 5$',qatorlar:['$2x - 2x = 5 - 3$','$0 * x = 2$','$x = 0$'],xatoQator:2,
     yordam:'$x = 0$ di teńlemege qoyıp kóriń: $3 = 5$ pe?',izoh:'$0 * x$ hár dayım $0$, al bizge $2$ kerek. Bunday $x$ joq → <b>sheshimi joq</b>.'},
    {masala:'Teńlemeni sheshiń: $3(x - 2) - 2(x - 4) = 5$',qatorlar:['$3x - 6 - 2x - 8 = 5$','$x - 14 = 5$','$x = 19$'],xatoQator:0,
     yordam:'$-2 * (-4)$ neshege teń?',izoh:'$-2 * (-4) = +8$. Durısı: $3x - 6 - 2x + 8 = 5$ → $x + 2 = 5$ → $x = 3$.'},
    {masala:'Teńlemeni sheshiń: $6x - 4 = 2x + 12$',qatorlar:['$6x + 2x = 12 + 4$','$8x = 16$','$x = 2$'],xatoQator:0,
     yordam:'$2x$ teńlikten ótti. Belgisi ózgerdi me?',izoh:'$2x$ shepke ótse $-2x$ boladı: $6x - 2x = 16$ → $4x = 16$ → $x = 4$.'}
  ],
  tekshir:[gOddiy,gJagday,gQavs],
  diag:[gChsb],
  mashq:[{d:1,g:gOddiy},{d:1,g:gAxb},{d:2,g:gJagday},{d:2,g:gQavs},{d:2,g:gK},{d:3,g:gOnli},{d:3,g:gKasr},{d:3,g:gParam}],
  yakuniy:[gQavs,gJagday,gOnli,gKasr,gParam,gK],
  _gen:{gAxb,gJagday,gOddiy,gQavs,gOnli,gKasr,gK,gParam,gChsb}
});
})();
