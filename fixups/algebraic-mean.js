// Upgrade: Paper 2H Q8, the mean of two groups written with letters ("show that the mean is (4x+5y)/9"). node algebraic-mean.js > exam5-q8-algebraic-mean.json
const f=x=>String(+(+x).toFixed(4));
const num=(label,a)=>({type:'num',label,unit:'',answer:+(+a).toFixed(4),tol:0});
const alg=(label,a,show)=>({type:'alg',label,unit:'',answer:a,show:show||a});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const S1='From a mean to a total',S2='The mean of two groups',S3='Totals with letters',S4='Simplifying the mean',S5='Exam-style: show the mean';
function simp(a,b){const n=a+b,g=gcd(gcd(a,b),n);return {p:a/g,q:b/g,d:n/g,g}}
const meanTex=(a,b,x,y)=>{const s=simp(a,b);return `\\frac{${s.p===1?'':s.p}${x}+${s.q===1?'':s.q}${y}}{${s.d}}`};
const meanAlg=(a,b,x,y)=>{const s=simp(a,b);return `(${s.p}${x}+${s.q}${y})/${s.d}`};
function build(D){const qs=[];
 D[0].forEach(([n,m,thing,lt],i)=>{if(lt){const mm=lt.match(/^(\d*)([a-z])$/),tot=(n*(+mm[1]||1))+mm[2];qs.push(Q(S1,i+1,`The mean weight of $${n}$ ${thing} is $${lt}$ kg.<br>Write an expression for the total weight of the ${thing}.`,[alg('Total',tot)],[['B','B1',`$${tot}$`,'']],1,`Total $=$ number $\\times$ mean $=${n}\\times ${lt}=\\mathbf{${tot}}$`))}
  else qs.push(Q(S1,i+1,`The mean of $${n}$ numbers is $${m}$<br>Work out the total of the numbers.`,[num('Total',n*m)],[['B','B1',`$${n*m}$`,'']],1,`Total $=$ number $\\times$ mean $=${n}\\times${m}=\\mathbf{${n*m}}$`))});
 D[1].forEach(([a,ma,b,mb,ga,gb,what],i)=>{const t=a*ma+b*mb,m=t/(a+b);qs.push(Q(S2,i+1,`$${a}$ ${ga} have a mean ${what} of $${ma}$<br>$${b}$ ${gb} have a mean ${what} of $${mb}$<br>Work out the mean ${what} of all $${a+b}$ of them.`,[num('Mean',m)],
  [['M','M1',`for $${a}\\times${ma}+${b}\\times${mb}$`,`$=${t}$`],['M','M1',`for $\\div${a+b}$`,''],['A','A1',`$${f(m)}$`,'']],3,
  `Total for ${ga}: $${a}\\times${ma}=${a*ma}$<br>Total for ${gb}: $${b}\\times${mb}=${b*mb}$<br>Mean $=\\dfrac{${a*ma}+${b*mb}}{${a+b}}=\\dfrac{${t}}{${a+b}}=\\mathbf{${f(m)}}$<br><span style="color:#b71c1c">Not $\\frac{${ma}+${mb}}{2}$: the groups are different sizes</span>`))});
 D[2].forEach(([a,b,x,y,ga,gb],i)=>qs.push(Q(S3,i+1,`There are $${a}$ ${ga} with a mean weight of $${x}$ grams<br>and $${b}$ ${gb} with a mean weight of $${y}$ grams.<br>(a) Write an expression for the total weight.<br>(b) How many are there altogether?`,[alg('(a) Total weight',`${a}${x}+${b}${y}`),num('(b) Number',a+b)],
  [['M','M1',`(a) $${a}${x}+${b}${y}$`,''],['B','B1',`(b) $${a+b}$`,'']],2,`(a) ${ga}: $${a}${x}$, ${gb}: $${b}${y}$, total $\\mathbf{${a}${x}+${b}${y}}$<br>(b) $${a}+${b}=\\mathbf{${a+b}}$`)));
 D[3].forEach(([a,b,x,y],i)=>{const s=simp(a,b);qs.push(Q(S4,i+1,`Simplify fully $\\quad\\dfrac{${a}${x}+${b}${y}}{${a+b}}$`,[alg('',meanAlg(a,b,x,y))],[['M','M1',`for dividing every term by a common factor`,''],['A','A1',`$${meanTex(a,b,x,y)}$`,'']],2,
  `Every number ($${a}$, $${b}$ and $${a+b}$) divides by $${s.g}$<br>$\\dfrac{${a}${x}+${b}${y}}{${a+b}}=\\mathbf{${meanTex(a,b,x,y)}}$`))});
 D[4].forEach(([a,b,ga,gb],i)=>{const s=simp(a,b);qs.push(Q(S5,i+1,`There are $${a}$ ${ga} and $${b}$ ${gb} in a box.<br>The ${ga} have a mean weight of $x$ grams.<br>The ${gb} have a mean weight of $y$ grams.<br>Show that the mean weight of all of them is $\\dfrac{${s.p}x+${s.q}y}{${s.d}}$ grams.`,
  [alg('Total weight',`${a}x+${b}y`),num('Total number',a+b),num('Divide everything by',s.g)],
  [['M','M1','for the total weight of one group',`eg $${a}x$`],['M','M1',`for $\\frac{${a}x+${b}y}{${a+b}}$`,''],['C','C1',`for simplifying to $${meanTex(a,b,'x','y')}$`,'']],3,
  `Total weight: $${a}x+${b}y$<br>Number: $${a}+${b}=${a+b}$<br>Mean $=\\dfrac{${a}x+${b}y}{${a+b}}$<br>Divide every number by $${s.g}$: $\\mathbf{${meanTex(a,b,'x','y')}}$ ✓`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([
 [[12,8,'',''],[5,0,'bags','x'],[20,0,'boxes','3y']],
 [[10,6,15,8,'boys','girls','score'],[8,40,12,30,'cats','dogs','weight (kg)'],[6,15,14,20,'small parcels','large parcels','weight (kg)']],
 [[30,20,'a','p','apples','pears'],[25,15,'m','n','melons','nectarines'],[18,12,'x','y','eggs','potatoes']],
 [[30,20,'a','p'],[24,36,'x','y'],[16,40,'m','n']],
 [[24,40,'apples','oranges'],[30,45,'lemons','limes'],[56,21,'pears','plums']]]);
const exam={parts:[alg('Total weight','48x+60y'),num('Total number',108),num('Divide everything by',12)],marks:3,
 ms:[['M','M1','for $48x$ or $60y$','or $48+60=108$'],['M','M1','for $\\frac{48x+60y}{108}$',''],['C','C1','for $\\frac{48x+60y}{108}$ simplified to $\\frac{4x+5y}{9}$','']],
 workedAnswer:'Total weight: $48x+60y$<br>Number of fruit: $48+60=108$<br>Mean $=\\dfrac{48x+60y}{108}$<br>Divide every number by $12$: $\\mathbf{\\dfrac{4x+5y}{9}}$ ✓'};
const shadowQs=build([
 [[15,6,'',''],[8,0,'bags','x'],[30,0,'boxes','2y']],
 [[12,5,8,9,'boys','girls','score'],[10,20,15,30,'cats','dogs','weight (kg)'],[4,12,16,17,'small parcels','large parcels','weight (kg)']],
 [[40,25,'a','p','apples','pears'],[16,24,'m','n','melons','nectarines'],[35,15,'x','y','eggs','potatoes']],
 [[20,30,'a','p'],[18,27,'x','y'],[21,28,'m','n']],
 [[36,48,'apples','oranges'],[20,50,'lemons','limes'],[45,27,'pears','plums']]]);
const shadowExam={question:'There are $36$ apples and $54$ oranges in a box.<br>The apples have a mean weight of $x$ grams.<br>The oranges have a mean weight of $y$ grams.<br>Show that the apples and oranges have a mean weight of $\\dfrac{2x+3y}{5}$ grams.',
 parts:[alg('Total weight','36x+54y'),num('Total number',90),num('Divide everything by',18)],marks:3,workedAnswer:'$\\dfrac{36x+54y}{90}$, divide by $18$: $\\mathbf{\\dfrac{2x+3y}{5}}$'};
process.stdout.write(JSON.stringify({title:'The mean of two groups with algebra',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
