// Upgrade: Paper 1F Q19, multiplying decimals without a calculator. node multiply-decimals.js > exam1-q19-multiply-decimals.json
const dp=x=>{const s=String(x);return s.includes('.')?s.split('.')[1].length:0};
const ip=x=>Math.round(x*10**dp(x));                 // 5.8 -> 58
const prod=(a,b)=>+(ip(a)*ip(b)/10**(dp(a)+dp(b))).toFixed(dp(a)+dp(b));
const raw=(a,b)=>{const n=dp(a)+dp(b),r=(ip(a)*ip(b)/10**n).toFixed(n),p=prod(a,b);return String(p)===r?`\\mathbf{${p}}`:`${r}=\\mathbf{${p}}`};
const num=a=>({type:'num',label:'',unit:'',answer:a,tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
// written method for two whole numbers: split the second number into tens and ones
function method(a,b){const t=Math.floor(b/10)*10,o=b%10;if(!t)return `$${a}\\times${b}=${a*b}$`;
 return `$${a}\\times${t}=${a*t}$<br>$${a}\\times${o}=${a*o}$<br>$${a*t}+${a*o}=${a*b}$`}
const S1='Multiplying whole numbers',S2='A decimal times a whole number',S3='Using a fact you know',S4='A decimal times a decimal',S5='Exam-style: decimal × decimal';
function build(D){const qs=[];
 D[0].forEach(([a,b],k)=>qs.push(Q(S1,k+1,`Work out $${a}\\times${b}$<br>Do not use a calculator.`,[num(a*b)],[['M','M1','for a complete method','e.g. grid or column, with no more than one error'],['A','A1',`$${a*b}$`,'']],2,method(a,b)+`<br>Answer: $\\mathbf{${a*b}}$`)));
 D[1].forEach(([a,b],k)=>{const p=prod(a,b),A=ip(a);qs.push(Q(S2,k+1,`Work out $${a}\\times${b}$<br>Do not use a calculator.`,[num(p)],[['M','M1',`for $${A}\\times${b}\\ (=${A*b})$`,'or a complete method'],['A','A1',`$${p}$`,'']],2,
  `Ignore the decimal point: $${A}\\times${b}=${A*b}$<br>$${a}$ has $${dp(a)}$ decimal place${dp(a)>1?'s':''}, so the answer does too<br>$${a}\\times${b}=${raw(a,b)}$`))});
 D[2].forEach(([x,y,a,b],k)=>{const p=prod(a,b),n=dp(a)+dp(b);qs.push(Q(S3,k+1,`You are told that $${x}\\times${y}=${x*y}$<br>Use this to work out $${a}\\times${b}$`,[num(p)],[['M','M1',`for digits $${x*y}$ with the decimal point moved`,''],['A','A1',`$${p}$`,'']],2,
  `$${a}\\times${b}$ has the same digits as $${x}\\times${y}=${x*y}$<br>Count the decimal places: $${a}$ has $${dp(a)}$ and $${b}$ has $${dp(b)}$, so $${n}$ altogether<br>$\\mathbf{${p}}$`))});
 D[3].forEach(([a,b],k)=>{const p=prod(a,b),A=ip(a),B=ip(b),n=dp(a)+dp(b);qs.push(Q(S4,k+1,`Work out $${a}\\times${b}$<br>Do not use a calculator.`,[num(p)],[['M','M1',`for $${A}\\times${B}\\ (=${A*B})$`,''],['A','A1',`$${p}$`,'']],2,
  `Ignore the decimal points: $${A}\\times${B}=${A*B}$<br>$${a}$ and $${b}$ have $${n}$ decimal places altogether, so move the point $${n}$ places<br>$${a}\\times${b}=${raw(a,b)}$`))});
 D[4].forEach(([a,b],k)=>{const p=prod(a,b),A=ip(a),B=ip(b);qs.push(Q(S5,k+1,`Work out $${a}\\times${b}$<br>Do not use a calculator.`,[num(p)],[['M','M1',`for a complete method, e.g. $${A}\\times${B}$`,'with relative place value correct'],['M','M1',`for the digits $${A*B}$`,''],['A','A1',`$${p}$`,'']],3,
  `Work out $${A}\\times${B}$:<br>`+method(A,B)+`<br>$${a}\\times${b}$ has $2$ decimal places altogether: $\\mathbf{${p}}$<br>Check: about $${Math.round(a)}\\times${Math.round(b)}=${Math.round(a)*Math.round(b)}$ ✓`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[[47,23],[64,18],[36,27]],[[4.6,3],[0.7,8],[2.35,4]],[[36,24,3.6,2.4],[53,17,5.3,1.7],[28,46,2.8,0.46]],[[0.6,0.4],[1.2,0.3],[2.5,1.4]],[[4.7,2.6],[6.3,3.8],[7.4,2.9]]]);
const exam={parts:[num(18.56)],marks:3,ms:[['M','M1','for a complete method, e.g. $58\\times32$','with relative place value correct'],['M','M1','for the digits $1856$',''],['A','A1','$18.56$','']],
 workedAnswer:'Work out $58\\times32$:<br>$58\\times30=1740$<br>$58\\times2=116$<br>$1740+116=1856$<br>$5.8\\times3.2$ has $2$ decimal places altogether: $\\mathbf{18.56}$<br>Check: about $6\\times3=18$ ✓'};
const shadowQs=build([[[53,24],[76,15],[43,29]],[[3.7,4],[0.9,6],[1.25,8]],[[42,35,4.2,3.5],[61,19,6.1,1.9],[33,52,0.33,5.2]],[[0.7,0.3],[1.5,0.4],[3.5,1.2]],[[3.9,2.4],[5.6,4.3],[8.2,1.7]]]);
const shadowExam={question:'Work out $6.4\\times2.7$',parts:[num(17.28)],marks:3,workedAnswer:'$64\\times27$: $64\\times20=1280$, $64\\times7=448$, $1280+448=1728$<br>$2$ decimal places: $\\mathbf{17.28}$'};
process.stdout.write(JSON.stringify({title:'Multiplying decimals',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
