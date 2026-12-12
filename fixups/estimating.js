// Upgrade: Paper 1F Q26, estimating calculations. node estimating.js > exam1-q26-estimating.json
const f=x=>String(+(+x).toPrecision(10));
function Q(set,pos,question,answer,ms,marks,worked,label){return {set,pos,question,parts:[{type:'num',label:label||'',unit:'',answer:+(+answer).toPrecision(10),tol:0}],ms,marks,workedAnswer:worked}}
const sf1=x=>{const p=Math.pow(10,Math.floor(Math.log10(Math.abs(x))));return +(Math.round(x/p)*p).toPrecision(10)};
const S1='Rounding to 1 significant figure',S2='Estimating a square',S3='Dividing by a decimal',S4='Estimating a calculation',S5='A square divided by a decimal';
function build(V){const qs=[];
 V[0].forEach((x,k)=>{const r=sf1(x);qs.push(Q(S1,k+1,`Round $${x}$ to $1$ significant figure.`,r,[['B','B1',`$${r}$`,'cao']],1,`The first significant figure is the first digit that isn't zero<br>$${x}\\approx\\mathbf{${r}}$`))});
 V[1].forEach((x,k)=>{const r=sf1(x);qs.push(Q(S2,k+1,`By rounding to $1$ significant figure, work out an estimate for $${x}^2$`,r*r,[['M','M1',`for $${r}^2$`,''],['A','A1',`$${f(r*r)}$`,'cao']],2,`$${x}\\approx${r}$<br>$${r}^2=${r}\\times${r}=\\mathbf{${f(r*r)}}$`))});
 V[2].forEach(([a,b],k)=>{const v=a/b,m=Math.round(1/b*1e6)/1e6;qs.push(Q(S3,k+1,`Work out $${a}\\div${b}$ without a calculator.`,v,[['M','M1',`for $\\dfrac{${f(a*Math.pow(10,String(b).split('.')[1].length))}}{${f(b*Math.pow(10,String(b).split('.')[1].length))}}$`,'or another correct method'],['A','A1',`$${f(v)}$`,'cao']],2,
  `Multiply both numbers by $${f(Math.pow(10,String(b).split('.')[1].length))}$ so you divide by a whole number<br>$${a}\\div${b}=${f(a*Math.pow(10,String(b).split('.')[1].length))}\\div${f(b*Math.pow(10,String(b).split('.')[1].length))}=\\mathbf{${f(v)}}$`))});
 V[3].forEach(([top,bot,tex],k)=>{const T=top.map(sf1),B=sf1(bot),v=T.reduce((a,x)=>a*x,1)/B;qs.push(Q(S4,k+1,`Work out an estimate for $${tex}$`,v,[['M','M1',`for rounding to $${T.join('\\times')}$ and $${B}$`,'at least two correct'],['M','M1',`for $\\dfrac{${f(T.reduce((a,x)=>a*x,1))}}{${B}}$`,''],['A','A1',`$${f(v)}$`,'cao']],3,
  `Round each number to $1$ s.f.: $\\dfrac{${T.join('\\times')}}{${B}}=\\dfrac{${f(T.reduce((a,x)=>a*x,1))}}{${B}}=\\mathbf{${f(v)}}$`))});
 V[4].forEach(([a,b],k)=>{const A=sf1(a),B=sf1(b),v=A*A/B;qs.push(Q(S5,k+1,`Work out an estimate for $\\dfrac{${a}^2}{${b}}$`,v,[['M','M1',`for $${A}$ and $${B}$`,'at least one correct'],['M','M1',`for $\\dfrac{${f(A*A)}}{${B}}$`,'or $\\dfrac{'+A+'^2}{'+B+'}$'],['A','A1',`$${f(v)}$`,'cao']],3,
  `$${a}\\approx${A}$ and $${b}\\approx${B}$<br>$\\dfrac{${A}^2}{${B}}=\\dfrac{${f(A*A)}}{${B}}=\\mathbf{${f(v)}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[4.87,0.019,376],[2.9,6.2,0.31],[[8,0.02],[6,0.3],[12,0.04]],
 [[[6.12,3.9],0.21,'\\dfrac{6.12\\times3.9}{0.21}'],[[19.6],0.48,'\\dfrac{19.6}{0.48}'],[[8.1,2.97],0.31,'\\dfrac{8.1\\times2.97}{0.31}']],
 [[4.1,0.019],[2.08,0.39],[5.9,0.32]]]);
const exam={parts:[{type:'num',label:'',unit:'',answer:450,tol:0}],marks:3,
 ms:[['M','M1','for rounding to $3$ and $0.02$','at least one correct'],['M','M1','for $\\dfrac{9}{0.02}$','or $\\dfrac{3^2}{0.02}$'],['A','A1','$450$','cao']],
 workedAnswer:'$3.1\\approx3$ and $0.019\\approx0.02$<br>$\\dfrac{3^2}{0.02}=\\dfrac{9}{0.02}=900\\div2=\\mathbf{450}$'};
const shadowQs=build([[6.42,0.038,851],[3.8,7.1,0.42],[[6,0.02],[9,0.3],[15,0.05]],
 [[[4.08,5.2],0.19,'\\dfrac{4.08\\times5.2}{0.19}'],[[29.7],0.62,'\\dfrac{29.7}{0.62}'],[[7.2,3.04],0.48,'\\dfrac{7.2\\times3.04}{0.48}']],
 [[3.9,0.021],[6.1,0.28],[1.96,0.082]]]);
const shadowExam={question:'Work out an estimate for $\\dfrac{2.1^2}{0.038}$',parts:[{type:'num',label:'',unit:'',answer:100,tol:0}],marks:3,
 workedAnswer:'$2.1\\approx2$ and $0.038\\approx0.04$<br>$\\dfrac{2^2}{0.04}=\\dfrac{4}{0.04}=\\mathbf{100}$'};
process.stdout.write(JSON.stringify({title:'Estimating calculations',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
