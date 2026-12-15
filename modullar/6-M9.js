/* 6-M9 Ańlatpanıń mánisi — CHSB-2, 15-, 16-sorawlar (BSB 6-2-15: 67%) */
(function(){
const {R,num}=CHSB;
const r2=v=>+v.toFixed(8);
const par=v=>v<0?`(${num(v)})`:num(v);

function gQoy(){
  const x=R.nz(-5,5),a=R.nz(-5,5),b=R.nz(-9,9),c=R.nz(-9,9),v=R.int(1,3);
  let s,ans,sub,f;
  if(v===1){s=`${a}x^2 ${b<0?'-':'+'} ${Math.abs(b)}x ${c<0?'-':'+'} ${Math.abs(c)}`;f=t=>a*t*t+b*t+c;
    sub=`${a} * ${par(x)}^2 ${b<0?'-':'+'} ${Math.abs(b)} * ${par(x)} ${c<0?'-':'+'} ${Math.abs(c)}`}
  else if(v===2){s=`${a}(x ${b<0?'-':'+'} ${Math.abs(b)})`;f=t=>a*(t+b);sub=`${a} * (${par(x)} ${b<0?'-':'+'} ${Math.abs(b)})`}
  else{s=`x^2 - ${Math.abs(a)===1?"":Math.abs(a)}x`;f=t=>t*t-Math.abs(a)*t;sub=`${par(x)}^2 - ${Math.abs(a)} * ${par(x)}`}
  s=s.replace(/^1x/,'x').replace(/^-1x/,'-x').replace(/^1\(/,'(');ans=f(x);
  return{id:`qoy ${s} ${x}`,tur:'son',q:`$x = ${num(x)}$ bolǵanda $${s}$ ańlatpasınıń mánisin tabıń.`,javob:ans,
    yordam:['Teris sandı <b>qawsırmaǵa alıp</b> qoyıń. Aldın dárejeni, keyin kóbeytiwdi, aqırında qosıw-alıwdı orınlań.',`$${sub}$`],
    yechim:[`$${sub} = ${num(ans)}$`],
    check(){const js=s.replace(/x\^2/g,'(x*x)').replace(/(\d)([x(])/g,'$1*$2').replace(/x/g,'('+x+')');return Function('return '+js)()}};
}
function gKasr(){
  const k=R.int(2,5),m=R.pick([2,3,4,5,7,9]),q=k*R.int(1,4),rr=m*R.int(1,3),D=R.nz(-4,6),Rz=R.nz(-5,5);
  const s=D+rr/m,p=Rz*D+q/k;
  if(p===0||s===0)return gKasr();
  const ex=`{${p} - ${q}x/${rr}y ${s<0?'-':'+'} ${Math.abs(s)}}`;
  return{id:`kasr ${ex}`,tur:'son',q:`$x = {1/${k}}$, $y = -{1/${m}}$ bolǵanda $${ex}$ ańlatpasınıń mánisin tabıń.`,javob:Rz,
    yordam:['Alımdı hám bólimdi bólek esaplań.',`Alım: $${p} - ${q} * {1/${k}} = ${p} - ${q/k}$. Bólim: $${rr} * (-{1/${m}}) ${s<0?'-':'+'} ${Math.abs(s)} = ${-rr/m} ${s<0?'-':'+'} ${Math.abs(s)}$`],
    yechim:[`Alım: $${p} - ${q/k} = ${num(p-q/k)}$`,`Bólim: $${num(-rr/m)} ${s<0?'-':'+'} ${Math.abs(s)} = ${num(D)}$`,`$${num(p-q/k)} : ${par(D)} = ${num(Rz)}$`],
    check(){const x=1/k,y=-1/m;return (p-q*x)/(rr*y+s)}};
}
function gBlok(){
  const K=R.int(4,9),t=R.pick([0.5,1.5,2,2.5,-0.5,1,0.2,0.8]),c0=R.int(1,9),C=R.int(6,15);
  const a1=R.int(11,K*10-11)/10,a2=r2(K-a1),b1=R.int(11,K*10-11)/10,b2=r2(K-b1),c1=R.int(11,C*10-11)/10,c2=r2(C-c1);
  const T=R.shuffle([[a1,'r'],[c1,''],[b1,'s'],[a2,'r'],[c2,''],[b2,'s']]);
  const s=T.map(([k,v])=>num(k)+v).join(' + ');
  const v=r2(t+c0),ans=r2(K*t+C);
  return{id:'blok '+s,tur:'son',q:`Eger $r + s + ${c0} = ${num(v)}$ bolsa, $${s}$ ańlatpasınıń mánisin tabıń.`,javob:ans,
    yordam:[`Shárttan: $r + s = ${num(v)} - ${c0} = ${num(t)}$.`,`Uqsas aǵzalardı jıynań: $${num(a1)}r + ${num(a2)}r = ${K}r$, $${num(b1)}s + ${num(b2)}s = ${K}s$. Demek $${K}(r + s)$.`],
    yechim:[`$r + s = ${num(t)}$`,`$= ${K}r + ${K}s + ${C} = ${K}(r + s) + ${C}$`,`$= ${K} * ${par(t)} + ${C} = ${num(ans)}$`],
    check(){const r=0.37,ss=t-r;return T.reduce((acc,[k,vv])=>acc+k*(vv==='r'?r:vv==='s'?ss:1),0)}};
}
function gChsb(){
  const b=R.pick([gBlok,gKasr])(),a=b.javob;
  let o=[a,r2(a+0.1),r2(a-0.1),r2(a+0.2),-a].filter((v,i,s)=>s.indexOf(v)===i).slice(0,4);
  if(Number.isInteger(a))o=[a,a+1,a-1,-a||4].filter((v,i,s)=>s.indexOf(v)===i);
  while(o.length<4)o.push(a+o.length*3);
  o=R.shuffle(o.slice(0,4));const bc=b.check;
  return Object.assign({},b,{id:'chsb '+b.id,tur:'tanla',variantlar:o.map(v=>'$'+num(v)+'$'),javob:o.indexOf(a),check(){const v=bc();return o.findIndex(x=>Math.abs(x-v)<1e-6)}});
}

CHSB.modul({
  id:'6-M9',sinf:'6',nom:'Ańlatpanıń mánisi',savol:[15,16],darslik:'4.2, 4.7',
  maqsad:'Ańlatpaǵa sandı durıs qoyıwdı (teris sandı qawsırmaǵa!) hám ámeller tártibin úyrenemiz. CHSB 15-sorawı: $r$ hám $s$ ti tappay-aq — uqsas aǵzalardı jıynap, $r + s$ blogın kóriw.',
  oldingi:['Ámeller tártibi','Uqsas aǵzalardı jıynaw (aldıńǵı modul)','Ondıq bólsheklerdi qosıw'],
  tushuntir:[
    {s:'Teris sandı qawsırmaǵa!',h:`<p class="big">$x = -3$ bolǵanda $2x^2 - 5x$ = ?</p>
      <p class="k" data-k="1">Qoyamız: $2 * (-3)^2 - 5 * (-3)$. Qawsırmasız $-3^2 = -9$ bolıp ketedi — qáte!</p>
      <p class="k" data-k="2">Dáreje: $(-3)^2 = 9$ → $2 * 9 = 18$.</p>
      <p class="k" data-k="3">$-5 * (-3) = 15$ → $18 + 15 = 33$.</p>
      <div class="k rule" data-k="3">Teris sandı hám bólshekti <b>dáyim qawsırmaǵa</b> alıp qoyıń. Tártip: dáreje → kóbeytiw/bóliw → qosıw/alıw.</div>`,n:3},
    {s:'Bólshek ańlatpa',h:`<p class="big">$x = {1/2}$, $y = -{1/7}$: &nbsp; ${'$'}{3 - 4x/7y + 9}${'$'}</p>
      <p class="k" data-k="1">Alım: $3 - 4 * {1/2} = 3 - 2 = 1$.</p>
      <p class="k" data-k="2">Bólim: $7 * (-{1/7}) + 9 = -1 + 9 = 8$.</p>
      <p class="k" data-k="3">Juwap: ${'$'}{1/8}${'$'}.</p>
      <div class="k rule" data-k="3">Alımdı hám bólimdi <b>bólek</b> esaplań, keyin bólıń.</div>`,n:3},
    {s:'$r$ hám $s$ ti tappay-aq',h:`<p class="big">$r + s + 7 = 7,5$ &nbsp; → &nbsp; $4,1r + 6,3 + 2,6s + 2,9r + 5,7 + 4,4s$ = ?</p>
      <p class="k" data-k="1">Shárttan: <span class="blk lit">$r + s = 0,5$</span>.</p>
      <p class="k" data-k="2">Uqsas aǵzalar: $4,1r + 2,9r = 7r$; $2,6s + 4,4s = 7s$; $6,3 + 5,7 = 12$.</p>
      <p class="k" data-k="3">$7r + 7s + 12 = 7(r + s) + 12 = 7 * 0,5 + 12 = 15,5$.</p>
      <div class="k rule" data-k="3">Eki ózgeriwshi, bir shárt → olardı tabıw múmkin emes. Demek ańlatpada <b>$r + s$ blogın</b> izleń!</div>`,n:3}
  ],
  misol:[
    {masala:'$x = -2$ bolǵanda $3x^2 + 4x - 1$ = ?',qadamlar:[
      {t:'men',h:'Qoyamız: $3 * (-2)^2 + 4 * (-2) - 1$.'},
      {t:'birge',h:'Dáreje: $(-2)^2$',q:{q:'$3 * (-2)^2 = $ ?',javob:12}},
      {t:'birge',h:'$4 * (-2)$',q:{q:'$4 * (-2) = $ ?',javob:-8}},
      {t:'oz',h:'Hámmesin qosıń: $12 - 8 - 1$',q:{q:'Juwap = ?',javob:3}}]},
    {masala:'$a + b + 3 = 5$ bolsa, $1,5a + 4 + 3,5b + 3,5a + 1,5b$ = ?',qadamlar:[
      {t:'men',h:'Shárttan $a + b = 2$.'},
      {t:'birge',h:'$1,5a + 3,5a$ = ?',q:{q:'$a$ niń koefficienti = ?',javob:5}},
      {t:'birge',h:'$3,5b + 1,5b = 5b$. Demek $5a + 5b + 4 = 5(a + b) + 4$.',q:{q:'$5(a + b) = $ ?',javob:10}},
      {t:'oz',h:'Juwaptı tabıń.',q:{q:'Ańlatpanıń mánisi = ?',javob:14}}]}
  ],
  xato:[
    {masala:'$x = -4$ bolǵanda $x^2 + 2x$ = ?',qatorlar:['$-4^2 + 2 * (-4)$','$= -16 - 8$','$= -24$'],xatoQator:0,
     yordam:'Teris sandı dárejege kótergende ne kerek?',izoh:'$(-4)^2 = 16$ — qawsırma kerek! Durısı: $16 - 8 = 8$.'},
    {masala:'$r + s + 2 = 5$ bolsa, $3r + 3s + 1$ = ?',qatorlar:['$r + s = 5$','$3(r + s) + 1 = 3 * 5 + 1$','$= 16$'],xatoQator:0,
     yordam:'Shárttegi $+2$ ni umıtpadıńız ba?',izoh:'$r + s = 5 - 2 = 3$. Durısı: $3 * 3 + 1 = 10$.'},
    {masala:'$x = 3$ bolǵanda $2 + 4x$ = ?',qatorlar:['$2 + 4 * 3$','$= 6 * 3$','$= 18$'],xatoQator:1,
     yordam:'Ámeller tártibi: qaysısı aldın — qosıw ma, kóbeytiw me?',izoh:'Aldın kóbeytiw: $4 * 3 = 12$, keyin $2 + 12 = 14$.'}
  ],
  tekshir:[gQoy,gKasr,gBlok],
  diag:[gChsb],
  mashq:[{d:1,g:gQoy},{d:2,g:gKasr},{d:2,g:gBlok},{d:3,g:gChsb}],
  yakuniy:[gQoy,gKasr,gBlok],
  _gen:{gQoy,gKasr,gBlok,gChsb}
});
})();
