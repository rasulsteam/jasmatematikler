/* 7-G2 Úshmúyeshliklerdiń teńlik belgileri — 14-, 17-, 18-sorawlar */
(function(){
const {R,chizma,burchak}=CHSB;
const rad=g=>g*Math.PI/180;
/* eki úshmúyeshlik qatar: s — tárep belgileri [AB,BC,AC], m — múyesh doǵaları [A,B,C], L — múyesh jazıwları */
function ekew(s=[0,0,0],m=[0,0,0],L={}){
  const t=[[0,0],[1.5,3.1],[4.4,0]],k=5.9,p={A:t[0],B:t[1],C:t[2],D:[t[0][0]+k,0],E:[t[1][0]+k,t[1][1]],F:[t[2][0]+k,0]},seg=[],mu=[];
  for(const[a,b,c]of[['A','B','C'],['D','E','F']]){seg.push([a,b,{t:s[0]}],[b,c,{t:s[1]}],[a,c,{t:s[2]}]);
    [[b,a,c],[a,b,c],[b,c,a]].forEach((q,i)=>{const l=L[q[1]]||'';if(m[i]||l)mu.push([...q,l,{n:m[i]||1}])})}
  return chizma({p,seg,mu,w:380,h:180,dir:{A:[-.4,1],C:[.2,1],D:[-.2,1],F:[.4,1]}});
}
const NOM={tmt:'Eki tárepi hám olar arasındaǵı múyeshi boyınsha',mtm:'Bir tárepi hám oǵan irgeles eki múyeshi boyınsha',ttt:'Úsh tárepi boyınsha',joq:'Teńligin tastıyıqlawǵa maǵlıwmat jetpeydi'};

/* 14-soraw: O da kesilisetuǵın eki kesindi */
function kes(al,be){
  const O=[0,0],l=2.6,r=3.4,u=[-.55,1],n=Math.hypot(...u),A=[u[0]/n*l,u[1]/n*l],t=rad(90+al);
  // OAC úshmúyeshliginde ∠A=al, ∠O=be ; C noqatın A menen salıstırıp buramız
  const a0=Math.atan2(A[1],A[0]),ac=l*Math.sin(rad(al))/Math.sin(rad(al+be)),C=[ac*Math.cos(a0+rad(be)),ac*Math.sin(a0+rad(be))];
  return{A,C,B:[-A[0],-A[1]],D:[-C[0],-C[1]],O};
}
function kesRasm(p,mu){return chizma({p,seg:[['A','C'],['B','D'],['A','O',{t:1}],['O','B',{t:1}],['C','O',{t:2}],['O','D',{t:2}]],mu,dir:{O:[.9,-.9]}})}
function gSiz(){
  const al=R.int(40,85),be=R.int(45,85);if(al+be>145||al+be<95)return gSiz();
  const p=kes(al,be),o=[al,90-al,180-al,al+10].filter((v,i,s)=>s.indexOf(v)===i&&v>0);while(o.length<4)o.push(al+7*o.length);const s=R.shuffle(o);
  return{id:`siz ${al}`,tur:'tanla',q:`Sızılmadan $x$ múyeshti tabıń.${kesRasm(p,[['C','A','O','x'],['D','B','O',al+'°']])}`,variantlar:s.map(v=>`$${v}°$`),javob:s.indexOf(al),
    yordam:['Belgilengen kesindiler teń. $O$ noqattaǵı vertikal múyeshler de teń — qaysı teńlik belgisi?'],
    yechim:['$AO = OB$, $CO = OD$ (belgi boyınsha), $∠AOC = ∠BOD$ (vertikal múyeshler)','Eki tárep hám olar arasındaǵı múyesh boyınsha $△AOC = △BOD$',`$x = ∠A = ∠B = ${al}°$`],check(){return s.findIndex(v=>Math.abs(v-burchak(p.D,p.B,p.O))<1e-6)}};
}
function gSiz2(){
  const al=R.int(35,80),be=R.int(45,85);if(al+be>145||al+be<95)return gSiz2();
  const p=kes(al,be),v=180-al-be;
  return{id:`siz2 ${al},${be}`,tur:'son',q:`Sızılmadan $x$ múyeshti tabıń.${kesRasm(p,[['O','C','A','x'],['D','B','O',al+'°'],['B','O','D',be+'°',{r:16}]])}`,javob:v,birlik:'°',
    yordam:['$△AOC = △BOD$. Demek $∠C = ∠D$.',`$BOD$ úshmúyeshliginde: $180° - ${al}° - ${be}°$`],
    yechim:['$△AOC = △BOD$ (eki tárep hám vertikal múyesh)',`$∠D = 180° - ${al}° - ${be}° = ${v}°$`,`$x = ∠C = ∠D = ${v}°$`],check(){return burchak(p.O,p.C,p.A)}};
}
function tenglik(lo,hi,d){let a,b,c,e,x,v;do{x=R.int(5,20);a=R.int(2,5);c=a+R.int(1,3);v=R.int(lo,hi);b=v-a*x;e=v-c*x}while(!b||!e||Math.abs(b)>40||Math.abs(e)>60);
  const t=(k,m)=>`${k}x ${m<0?'-':'+'} ${Math.abs(m)}${d}`;return{x,v,a,b,c,e,L:t(a,b),P:t(c,e)}}
const yech=(u,d)=>[`$${u.L} = ${u.P}$`,...(u.c-u.a>1?[`$${u.c-u.a}x = ${u.b-u.e}${d}$`]:[]),`$x = ${u.x}${d}$`];
function tengSavol(id,shart,rasm,m1,m2,bel){
  const u=tenglik(30,90,'°');
  return{id:`${id} ${u.L}=${u.P}`.replace(/°/g,''),tur:'son',q:`$ABC$ hám $DEF$ úshmúyeshliklerinde ${shart}. Eger $∠${m1} = ${u.L}$ hám $∠${m2} = ${u.P}$ bolsa, $x$ tiń mánisin tabıń.${rasm}`,javob:u.x,birlik:'°',
    yordam:[`${bel} úshmúyeshlikler teń. Teń úshmúyeshliklerde sáykes múyeshler teń: $∠${m1} = ∠${m2}$.`,`Teńleme: $${u.L} = ${u.P}$`],
    yechim:[`${bel} $△ABC = △DEF$ → $∠${m1} = ∠${m2}$`,...yech(u,'°'),`Tekseriw: $∠${m1} = ${u.v}°$, $∠${m2} = ${u.v}°$`],check(){return(u.e-u.b)/(u.a-u.c)}};
}
const gMtm=()=>tengSavol('mtm','$AB = DE$, $∠A = ∠D$ hám $∠B = ∠E$',ekew([1,0,0],[1,2,0]),'C','F','Bir tárepi hám oǵan irgeles eki múyeshi boyınsha');
const gTtt=()=>tengSavol('ttt','$AB = DE$, $BC = EF$ hám $AC = DF$',ekew([1,2,3]),'ABC','DEF','Úsh tárepi boyınsha');
const gTmt=()=>tengSavol('tmt','$AB = DE$, $BC = EF$ hám $∠B = ∠E$',ekew([1,2,0],[0,1,0]),'A','D','Eki tárepi hám olar arasındaǵı múyeshi boyınsha');
function gTomon(){
  const u=tenglik(8,40,''),k=R.pick([0,1]);
  return{id:`tomon ${u.L}=${u.P} ${k}`,tur:'son',q:`$△ABC = △DEF$. $AC = ${u.L}$, $DF = ${u.P}$ (sm). ${k?'$AC$ uzınlıǵın tabıń.':'$x$ ti tabıń.'}${ekew([0,0,1])}`,javob:k?u.v:u.x,birlik:k?'sm':'',
    yordam:['Teń úshmúyeshliklerde sáykes tárepler teń: $AC = DF$.',`$${u.L} = ${u.P}$${k?'. $x$ ti tapqannan keyin ornına qoyıń!':''}`],
    yechim:[...yech(u,''),...(k?[`$AC = ${u.a} * ${u.x} ${u.b<0?'-':'+'} ${Math.abs(u.b)} = ${u.v}$ sm`]:[])],check(){const x=(u.e-u.b)/(u.a-u.c);return k?u.a*x+u.b:x}};
}
function gBelgi(){
  const V=[['tmt',[1,2,0],[0,1,0]],['tmt',[1,0,2],[1,0,0]],['tmt',[0,1,2],[0,0,1]],['mtm',[1,0,0],[1,2,0]],['mtm',[0,1,0],[0,1,2]],['mtm',[0,0,1],[1,0,2]],['ttt',[1,2,3],[0,0,0]],['joq',[0,0,0],[1,2,3]],['joq',[1,2,0],[0,0,1]]];
  const t=R.pick(['tmt','mtm','ttt','joq']),v=R.pick(V.filter(w=>w[0]===t)),o=R.shuffle(['tmt','mtm','ttt','joq']);
  return{id:`belgi ${v}`,tur:'tanla',q:`Sızılmada teń elementler belgilengen. $ABC$ hám $DEF$ úshmúyeshlikleri qaysı belgi boyınsha teń?${ekew(v[1],v[2])}`,variantlar:o.map(k=>NOM[k]),javob:o.indexOf(t),
    yordam:['Neshe tárep hám neshe múyesh belgilengen? Múyesh eki táreptiń <b>arasında</b> ma?'],
    yechim:[{tmt:'Eki tárep hám olardıń arasındaǵı múyesh teń.',mtm:'Bir tárep hám onıń eki ushındaǵı múyeshler teń.',ttt:'Úsh tárep te teń.',joq:v[1][0]?'Múyesh eki táreptiń arasında emes — bunday belgi joq.':'Úsh múyeshi teń, biraq ólshemleri hár túrli bolıwı múmkin.'}[t]],
    check(){const ns=v[1].filter(Boolean).length,nm=v[2].filter(Boolean).length;let z='joq';
      if(ns===3)z='ttt';else if(ns===2&&nm===1){const j=v[2].findIndex(Boolean),T=[[0,2],[0,1],[1,2]][j];if(T.every(i=>v[1][i]))z='tmt'}
      else if(ns===1&&nm===2){const i=v[1].findIndex(Boolean),M=[[0,1],[1,2],[0,2]][i];if(M.every(q=>v[2][q]))z='mtm'}return o.indexOf(z)}};
}

CHSB.modul({
  id:'7-G2',sinf:'7',nom:'Úshmúyeshliklerdiń teńlik belgileri',savol:[14,17,18],darslik:'Geometriya 13, 15, 16',
  maqsad:'Sızılmadan yamasa shártten teń úshmúyeshliklerdi tanıwdı, sáykes elementlerin tabıwdı hám teńleme dúziwdi úyrenemiz.',
  oldingi:['Vertikal múyeshler teń','Sızıqlı teńleme sheshiw: $3x + 6 = 5x - 18$'],
  tushuntir:[
    {s:'Úsh belgi',h:`<div class="bx"></div>
      <p class="k" data-k="1"><b>1-belgi:</b> eki tárep hám olar <b>arasındaǵı</b> múyesh.</p>
      <p class="k" data-k="2"><b>2-belgi:</b> bir tárep hám oǵan <b>irgeles</b> eki múyesh.</p>
      <p class="k" data-k="3"><b>3-belgi:</b> úsh tárep.</p>
      <div class="k rule" data-k="4">Úsh múyesh teń bolıwı <b>jetkiliksiz</b>: úlken hám kishi úshmúyeshliktiń múyeshleri birdey bolıwı múmkin.</div>`,n:4,
      on(k,c){c.querySelector('.bx').innerHTML=k<=1?ekew([1,0,2],[1,0,0]):k===2?ekew([0,0,1],[1,0,2]):k===3?ekew([1,2,3]):ekew([0,0,0],[1,2,3])}},
    {s:'Jasırın teńlikti kóriń',h:`<div class="bx"></div>
      <p class="k" data-k="1">Belgi boyınsha: $AO = OB$ hám $CO = OD$.</p>
      <p class="k" data-k="2">Belgilenbegen, biraq teń: $∠AOC = ∠BOD$ — <b>vertikal múyeshler</b>.</p>
      <p class="k" data-k="3">1-belgi boyınsha $△AOC = △BOD$ → $x = 67°$.</p>
      <div class="k rule" data-k="3">Teń tárepke <b>qarsı</b> jatqan múyeshler teń. $x$ — $CO$ ǵa qarsı, $67°$ — $OD$ ǵa qarsı.</div>`,n:3,
      on(k,c){c.querySelector('.bx').innerHTML=kesRasm(kes(67,62),[['C','A','O','x'],['D','B','O','67°'],...(k>=2?[['A','O','C','',{c:'#11a36a',n:2,r:14}],['B','O','D','',{c:'#11a36a',n:2,r:14}]]:[])])}},
    {s:'Sáykes elementler → teńleme',h:`<p class="big">$AB = DE$, $∠A = ∠D$, $∠B = ∠E$</p>
      <p class="k" data-k="1">2-belgi: $△ABC = △DEF$. Háripler tártibi: $A ↔ D$, $B ↔ E$, $C ↔ F$.</p>
      <p class="k" data-k="2">Demek $∠C = ∠F$: $3x + 6° = 5x - 18°$.</p>
      <p class="k" data-k="3">$24° = 2x$ → $x = 12°$.</p>
      <p class="k" data-k="4">Tekseriw: $3 * 12° + 6° = 42°$, $5 * 12° - 18° = 42°$ ✓</p>
      <div class="k rule" data-k="4">$x$ soralǵan ba yamasa múyesh pe — sorawdı qaytadan oqıń!</div>`,n:4}
  ],
  misol:[
    {masala:`$AB = DE$, $BC = EF$, $AC = DF$. $∠ABC = 4x + 7°$, $∠DEF = 6x - 23°$. $x$ ti tabıń.${ekew([1,2,3])}`,qadamlar:[
      {t:'men',h:'Úsh tárepi teń → 3-belgi boyınsha $△ABC = △DEF$.'},
      {t:'men',h:'$B$ ǵa $E$ sáykes → $4x + 7° = 6x - 23°$.'},
      {t:'birge',h:'$x$ lerdi bir jaqqa, sanlardı ekinshi jaqqa: $2x = 7 + 23$.',q:{q:'$7 + 23 = $ ?',javob:30}},
      {t:'oz',h:'$x$ ti tabıń.',q:{q:'$x = $ ? (gradus)',javob:15,yordam:['$30 : 2$']}},
      {t:'oz',h:'Tekseriw: $∠ABC$ neshe gradus?',q:{q:'$4 * 15 + 7 = $ ?',javob:67}}]},
    {masala:'$△ABC = △DEF$, $AB = 2x + 5$, $DE = 4x - 9$ (sm). $DE$ uzınlıǵın tabıń.',qadamlar:[
      {t:'men',h:'$AB$ ǵa $DE$ sáykes: $2x + 5 = 4x - 9$.'},
      {t:'birge',h:'$2x = 14$',q:{q:'$x = $ ?',javob:7}},
      {t:'oz',h:'Soralǵanı $x$ emes, $DE$!',q:{q:'$DE = $ ? (sm)',javob:19,yordam:['$4 * 7 - 9$']}}]}
  ],
  xato:[
    {masala:'$△ABC = △DEF$, $∠A = 50°$, $∠E = 70°$. $∠F$ ti tabıń.',qatorlar:['$∠D = ∠A = 50°$','$∠C = ∠E = 70°$','$∠F = ∠C = 70°$'],xatoQator:1,
     yordam:'Háripler tártibine qarań: $E$ qaysı hárip penen sáykes?',izoh:'$E$ ge $B$ sáykes. $∠D = 50°$, $∠E = 70°$ → $∠F = 180° - 120° = 60°$.'},
    {masala:'$AC = DF$, $AC = 3x + 4$, $DF = 5x - 6$. $AC$ nı tabıń.',qatorlar:['$3x + 4 = 5x - 6$','$2x = 10$, $x = 5$','Juwap: $AC = 5$'],xatoQator:2,
     yordam:'$5$ — bul neniń mánisi?',izoh:'$5$ — bul $x$. $AC = 3 * 5 + 4 = 19$.'}
  ],
  tekshir:[gBelgi,gSiz,gMtm],
  diag:[gSiz],
  mashq:[{d:1,g:gBelgi},{d:1,g:gSiz},{d:2,g:gMtm},{d:2,g:gTtt},{d:2,g:gTmt},{d:3,g:gTomon},{d:3,g:gSiz2}],
  yakuniy:[gBelgi,gMtm,gTtt,gTomon,gSiz2],
  _gen:{gSiz,gSiz2,gMtm,gTtt,gTmt,gTomon,gBelgi}
});
})();
