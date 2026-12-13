// Upgrade: Paper 3H Q17, upper and lower bounds in calculations. node bounds-calculations.js > exam6-q17-bounds-calculations.json
const f=x=>String(+(+x).toPrecision(10));
const num=(label,a)=>({type:'num',label,unit:'',answer:+(+a).toPrecision(10),tol:0});
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const sf=(v,n)=>+v.toPrecision(n);
// a 3 s.f. answer: accept it rounded to 3 s.f. or to 4 s.f. (like the mark scheme's 2.759 to 2.76)
const ans3=(label,v)=>{const a=sf(v,3),b=sf(v,4);return {type:'num',label,unit:'',answer:a,min:Math.min(a,b),max:Math.max(a,b),show:String(a)}};
// value rounded to a unit: bounds are value ± half a unit
const B=(v,u)=>[+(v-u/2).toPrecision(10),+(v+u/2).toPrecision(10)];
const acc=u=>({1:'the nearest whole number',10:'the nearest 10',0.1:'1 decimal place',0.01:'2 decimal places',5:'the nearest 5',0.5:'the nearest 0.5'})[u];
const sfU=(v,n)=>Math.pow(10,Math.floor(Math.log10(Math.abs(v)))-n+1);
const S1='Bounds of a rounded value',S2='Bounds of sums and differences',S3='Bounds of products and quotients',S4='Which bounds do you use?',S5='Exam-style: upper bound of a formula';
function build(D){const qs=[];
 D[0].forEach(([v,how,n],i)=>{const u=how==='sf'?sfU(v,n):n,[lo,hi]=B(v,u),txt=how==='sf'?`correct to $${n}$ significant figures`:`correct to ${acc(u)}`;
  qs.push(Q(S1,i+1,`$x=${f(v)}$ ${txt}.<br>Write down the lower bound and the upper bound of $x$.`,[num('Lower bound',lo),num('Upper bound',hi)],[['B','B1',`$${f(lo)}$`,''],['B','B1',`$${f(hi)}$`,'']],2,
   `${how==='sf'?`$${n}$ significant figures of $${f(v)}$ means it is rounded to the nearest $${f(u)}$`:`It is rounded to the nearest $${f(u)}$`}<br>Half of $${f(u)}$ is $${f(u/2)}$<br>Lower bound $${f(v)}-${f(u/2)}=\\mathbf{${f(lo)}}$, upper bound $${f(v)}+${f(u/2)}=\\mathbf{${f(hi)}}$`))});
 D[1].forEach(([a,ua,b,ub,op,which,ctx],i)=>{const A=B(a,ua),Bb=B(b,ub);let v,why;
  if(op==='+'){v=which==='UB'?A[1]+Bb[1]:A[0]+Bb[0];why=which==='UB'?'biggest + biggest':'smallest + smallest'}
  else{v=which==='UB'?A[1]-Bb[0]:A[0]-Bb[1];why=which==='UB'?'biggest − smallest':'smallest − biggest'}
  qs.push(Q(S2,i+1,`${ctx[0]}<br>${ctx[1]} Work out the ${which==='UB'?'upper':'lower'} bound of ${ctx[2]}.`,[num(which==='UB'?'Upper bound':'Lower bound',v)],[['B','B1','for a correct bound used',''],['M','M1',`for ${why}`,''],['A','A1',`$${f(v)}$`,'']],3,
   `Bounds: $${f(A[0])}$ to $${f(A[1])}$ and $${f(Bb[0])}$ to $${f(Bb[1])}$<br>For the ${which==='UB'?'largest':'smallest'} ${op==='+'?'total':'difference'}, use <b>${why}</b><br>$${op==='+'?(which==='UB'?`${f(A[1])}+${f(Bb[1])}`:`${f(A[0])}+${f(Bb[0])}`):(which==='UB'?`${f(A[1])}-${f(Bb[0])}`:`${f(A[0])}-${f(Bb[1])}`)}=\\mathbf{${f(v)}}$`))});
 D[2].forEach(([a,ua,b,ub,op,which,ctx],i)=>{const A=B(a,ua),Bb=B(b,ub);let v,why,expr;
  if(op==='×'){v=which==='UB'?A[1]*Bb[1]:A[0]*Bb[0];why=which==='UB'?'biggest × biggest':'smallest × smallest';expr=which==='UB'?`${f(A[1])}\\times${f(Bb[1])}`:`${f(A[0])}\\times${f(Bb[0])}`}
  else{v=which==='UB'?A[1]/Bb[0]:A[0]/Bb[1];why=which==='UB'?'biggest ÷ smallest':'smallest ÷ biggest';expr=which==='UB'?`${f(A[1])}\\div${f(Bb[0])}`:`${f(A[0])}\\div${f(Bb[1])}`}
  const part=op==='×'?num(which==='UB'?'Upper bound':'Lower bound',v):ans3(which==='UB'?'Upper bound (3 s.f.)':'Lower bound (3 s.f.)',v);
  qs.push(Q(S3,i+1,`${ctx[0]}<br>${ctx[1]} Work out the ${which==='UB'?'upper':'lower'} bound of ${ctx[2]}.${op==='÷'?'<br>Give your answer correct to $3$ significant figures.':''}`,[part],[['B','B1','for a correct bound used',''],['M','M1',`for ${why}`,`$${expr}$`],['A','A1',`$${op==='÷'?sf(v,3):f(v)}$`,'']],3,
   `Bounds: $${f(A[0])}$ to $${f(A[1])}$ and $${f(Bb[0])}$ to $${f(Bb[1])}$<br>Use <b>${why}</b>: `+(op==='÷'?`$${expr}=${f(+v.toPrecision(8))}\\approx\\mathbf{${sf(v,3)}}$<br><span style="color:#b71c1c">Dividing by the <b>smallest</b> number gives the biggest answer</span>`:`$${expr}=\\mathbf{${f(v)}}$`)))});
 D[3].forEach(([formula,want,opts,pos],i)=>qs.push(Q(S4,i+1,`$${formula}$<br>Which bounds give the <b>${want==='UB'?'upper':'lower'}</b> bound of $D$?`,[ch('Choose one',opts,pos)],[['B','B1',opts[0],'']],1,
  `To make a fraction as ${want==='UB'?'big':'small'} as possible, make the top as ${want==='UB'?'big':'small'} as possible and the bottom as ${want==='UB'?'small':'big'} as possible.<br>To make $a-b$ big, use the biggest $a$ and the smallest $b$.<br><b>${opts[0]}</b>`)));
 D[4].forEach(([b,bn,fv,fn,v,vn],i)=>{const Bb=B(b,sfU(b,bn)),Bf=B(fv,sfU(fv,fn)),Bv=B(v,sfU(v,vn)),U=(Bb[1]-Bf[0])/Bv[0];
  qs.push(Q(S5,i+1,`$D=\\dfrac{b-f}{v}$<br>$b=${f(b)}$ correct to $${bn}$ significant figures.<br>$f=${f(fv)}$ correct to $${fn}$ significant figures.<br>$v=${f(v)}$ correct to $${vn}$ significant figures.<br>Work out the upper bound for the value of $D$.<br>Give your answer correct to $3$ significant figures.`,[ans3('Upper bound of $D$',U)],
   [['B','B1','for any correct bound',`eg $${f(Bb[1])}$ or $${f(Bf[0])}$ or $${f(Bv[0])}$`],['M','M1','for $\\dfrac{\\text{UB of }b-\\text{LB of }f}{\\text{LB of }v}$',`$\\frac{${f(Bb[1])}-${f(Bf[0])}}{${f(Bv[0])}}$`],['A','A1',`$${sf(U,3)}$`,'']],3,
   `Upper bound of $D$: biggest top, smallest bottom<br>Biggest top: biggest $b$ − smallest $f$ $=${f(Bb[1])}-${f(Bf[0])}=${f(+(Bb[1]-Bf[0]).toPrecision(10))}$<br>Smallest bottom: $${f(Bv[0])}$<br>$${f(+(Bb[1]-Bf[0]).toPrecision(10))}\\div${f(Bv[0])}=${f(+U.toPrecision(7))}\\approx\\mathbf{${sf(U,3)}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const DIV=['top UB, bottom LB','top LB, bottom UB','top UB, bottom UB','top LB, bottom LB'];
const qs=build([
 [[54,'sf',2],[6.7,'sf',2],[18.2,'sf',3]],
 [[12,1,8,1,'+','UB',['A rope is $12$ m long, correct to the nearest metre.','Another rope is $8$ m long, correct to the nearest metre.','the total length']],
  [7.4,0.1,2.6,0.1,'-','UB',['A plank is $7.4$ m long, correct to $1$ decimal place.','A piece $2.6$ m long, correct to $1$ decimal place, is cut off.','the length left']],
  [60,10,25,5,'-','LB',['A tank holds $60$ litres, correct to the nearest $10$ litres.','$25$ litres, correct to the nearest $5$ litres, is poured out.','the amount left']]],
 [[8,1,5,1,'×','UB',['A rectangle is $8$ cm long, correct to the nearest cm.','It is $5$ cm wide, correct to the nearest cm.','its area']],
  [120,10,9,1,'÷','UB',['A car travels $120$ km, correct to the nearest $10$ km.','It uses $9$ litres of fuel, correct to the nearest litre.','the number of km per litre']],
  [45,1,6.2,0.1,'÷','LB',['$45$ g of sugar, correct to the nearest gram, is shared into bags.','Each bag holds $6.2$ g, correct to $1$ decimal place.','the number of bags']]],
 [['D=\\frac{a}{c}','UB',['UB of $a$ ÷ LB of $c$','LB of $a$ ÷ UB of $c$','UB of $a$ ÷ UB of $c$','LB of $a$ ÷ LB of $c$'],2],
  ['D=\\frac{a}{c}','LB',['LB of $a$ ÷ UB of $c$','UB of $a$ ÷ LB of $c$','LB of $a$ ÷ LB of $c$','UB of $a$ ÷ UB of $c$'],0],
  ['D=\\frac{a-b}{c}','UB',['(UB of $a$ − LB of $b$) ÷ LB of $c$','(UB of $a$ − UB of $b$) ÷ LB of $c$','(UB of $a$ − LB of $b$) ÷ UB of $c$','(LB of $a$ − UB of $b$) ÷ LB of $c$'],3]],
 [[38,2,2.4,2,12.6,3],[72,2,5.8,2,18.3,3],[56,2,4.7,2,9.84,3]]]);
const exam={parts:[{type:'num',label:'Upper bound of $D$',unit:'',answer:2.76,min:2.759,max:2.76,show:'2.76'}],marks:3,
 ms:[['B','B1','for any correct bound','eg $44.5$, $45.5$, $3.15$, $3.25$, $15.35$ or $15.45$'],['M','M1','for $\\dfrac{\\text{UB of }b-\\text{LB of }f}{\\text{LB of }v}$','eg $\\frac{45.5-3.15}{15.35}$'],['A','A1','$2.759$ to $2.76$','from correct working']],
 workedAnswer:'Upper bound of $D$: biggest top, smallest bottom<br>$b$: $44.5$ to $45.5$; $f$: $3.15$ to $3.25$; $v$: $15.35$ to $15.45$<br>Biggest top: $45.5-3.15=42.35$<br>Smallest bottom: $15.35$<br>$42.35\\div15.35=2.75895…\\approx\\mathbf{2.76}$'};
const shadowQs=build([
 [[63,'sf',2],[4.8,'sf',2],[12.7,'sf',3]],
 [[15,1,9,1,'+','UB',['A path is $15$ m long, correct to the nearest metre.','Another path is $9$ m long, correct to the nearest metre.','the total length']],
  [8.3,0.1,3.5,0.1,'-','UB',['A pole is $8.3$ m long, correct to $1$ decimal place.','A piece $3.5$ m long, correct to $1$ decimal place, is cut off.','the length left']],
  [80,10,35,5,'-','LB',['A barrel holds $80$ litres, correct to the nearest $10$ litres.','$35$ litres, correct to the nearest $5$ litres, is used.','the amount left']]],
 [[6,1,9,1,'×','UB',['A rectangle is $6$ cm long, correct to the nearest cm.','It is $9$ cm wide, correct to the nearest cm.','its area']],
  [150,10,7,1,'÷','UB',['A van travels $150$ km, correct to the nearest $10$ km.','It uses $7$ litres of fuel, correct to the nearest litre.','the number of km per litre']],
  [64,1,7.5,0.1,'÷','LB',['$64$ g of flour, correct to the nearest gram, is shared into bowls.','Each bowl holds $7.5$ g, correct to $1$ decimal place.','the number of bowls']]],
 [['D=\\frac{p}{q}','UB',['UB of $p$ ÷ LB of $q$','LB of $p$ ÷ UB of $q$','UB of $p$ ÷ UB of $q$','LB of $p$ ÷ LB of $q$'],1],
  ['D=\\frac{p}{q}','LB',['LB of $p$ ÷ UB of $q$','UB of $p$ ÷ LB of $q$','LB of $p$ ÷ LB of $q$','UB of $p$ ÷ UB of $q$'],3],
  ['D=\\frac{p-r}{q}','LB',['(LB of $p$ − UB of $r$) ÷ UB of $q$','(LB of $p$ − LB of $r$) ÷ UB of $q$','(UB of $p$ − LB of $r$) ÷ LB of $q$','(LB of $p$ − UB of $r$) ÷ LB of $q$'],0]],
 [[48,2,3.6,2,13.2,3],[85,2,6.4,2,21.5,3],[67,2,5.3,2,11.8,3]]]);
const sU=(52.5-4.05)/14.65;
const shadowExam={question:'$D=\\dfrac{b-f}{v}$<br>$b=52$ correct to $2$ significant figures.<br>$f=4.1$ correct to $2$ significant figures.<br>$v=14.7$ correct to $3$ significant figures.<br>Work out the upper bound for the value of $D$.<br>Give your answer correct to $3$ significant figures.',
 parts:[ans3('Upper bound of $D$',sU)],marks:3,workedAnswer:`$(52.5-4.05)\\div14.65=${f(+sU.toPrecision(6))}\\approx\\mathbf{${sf(sU,3)}}$`};
process.stdout.write(JSON.stringify({title:'Bounds in calculations',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
