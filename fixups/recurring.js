// Upgrade: Paper 1H Q13, recurring decimals to fractions. node recurring.js > exam4-q13-recurring.json
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(label,n,d)=>{const g=gcd(n,d)||1;n/=g;d/=g;return {type:'frac',label,unit:'',answer:d===1?String(n):n+'/'+d}};
const ftx=(n,d)=>{const g=gcd(n,d)||1;n/=g;d/=g;return d===1?String(n):`\\frac{${n}}{${d}}`};
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
// a recurring decimal 0.<pre><rep><rep>... : pre = digits that don't repeat, rep = the repeating block
function R(pre,rep){
  const n=pre.length,m=rep.length,hi=10**(n+m),lo=10**n;
  const top=parseInt(pre+rep,10)-(n?parseInt(pre,10):0),bot=hi-lo;
  const dots=m===1?`\\dot{${rep}}`:`\\dot{${rep[0]}}${rep.slice(1,-1)}\\dot{${rep[m-1]}}`;
  const tex=`0.${pre}${dots}`;
  // x written out, and x times a power of ten, e.g. 1000x = 437.3737...
  const long=(p)=>{const digs=(pre+rep.repeat(6));const whole=digs.slice(0,Math.round(Math.log10(p)))||'0';const k=Math.round(Math.log10(p)),rest=digs.slice(k,k+Math.max(4,n+3*m-k))+'...';return `${p===1?'':p}x=${String(parseInt(whole,10))}.${rest}`};
  return {pre,rep,n,m,hi,lo,top,bot,tex,long,mult:(p)=>p===1?'x':p+'x'};
}
const S1='One digit repeats',S2='Two digits repeat',S3='One digit, then a repeating digit',S4='One digit, then two repeating digits',S5='Exam-style: show all your working';
function wk(r){
  const g=gcd(r.top,r.bot),simp=g>1?`=\\mathbf{${ftx(r.top,r.bot)}}`:'';
  return `$x=${r.long(1).slice(2)}$<br>`+(r.lo>1?`$${r.long(r.lo)}$<br>`:'')+`$${r.long(r.hi)}$<br>`+
    `$${r.mult(r.hi)}-${r.mult(r.lo)}=${r.top}$ <span style="color:#666">(the repeating parts cancel)</span><br>$${r.bot}x=${r.top}$<br>`+
    `$x=${g>1?`\\frac{${r.top}}{${r.bot}}`+simp:`\\mathbf{\\frac{${r.top}}{${r.bot}}}`}$`}
function stepQ(set,pos,r,given){
  // given: part (a) shows both long decimals and asks for the exact value of e.g. 9x (sets 1-3)
  const bx=(r.bot===1?'':r.bot)+'x',lowL=r.lo>1?r.long(r.lo):'x='+r.long(1).slice(2),highL=r.long(r.hi);
  const q=given?`Given that $${lowL}$ and $${highL}$<br>(a) Work out the exact value of $${bx}$<br>(b) Write $${r.tex}$ as a fraction in its simplest form.`
    :`Let $x=${r.tex}$<br>(a) Work out $${r.mult(r.hi)}-${r.mult(r.lo)}$<br>(b) Write $${r.tex}$ as a fraction in its simplest form.`;
  if(given){const ms=[['M','M1',`for $${r.mult(r.hi)}-${r.mult(r.lo)}$`,`e.g. $${highL.split('=')[1]}-${lowL.split('=')[1]}$`],['A','A1',`$${bx}=${r.top}$`,''],['A','A1',`$${ftx(r.top,r.bot)}$`,`oe, e.g. $\\frac{${r.top}}{${r.bot}}$`]];
    const w=`$${r.mult(r.hi)}-${r.mult(r.lo)}=${bx}$ <span style="color:#666">(${r.mult(r.hi)} take away ${r.mult(r.lo)})</span><br>$${highL.split('=')[1]}-${lowL.split('=')[1]}=${r.top}$ <span style="color:#666">(the repeating parts cancel)</span><br>So $${bx}=${r.top}$<br>$x=${gcd(r.top,r.bot)>1?`\\frac{${r.top}}{${r.bot}}=\\mathbf{${ftx(r.top,r.bot)}}`:`\\mathbf{\\frac{${r.top}}{${r.bot}}}`}$`;
    return Q(set,pos,q,[num(`(a) $${bx}$ =`,r.top),frac('(b) $x$ =',r.top,r.bot)],ms,3,w)}
  const ms=[['M','M1',`for $${r.long(r.hi)}$${r.lo>1?` and $${r.long(r.lo)}$`:''}`,'or the recurring decimals written with dots'],['M','M1',`for $${r.mult(r.hi)}-${r.mult(r.lo)}=${r.top}$`,`so $${r.bot}x=${r.top}$`],['A','A1',`$${ftx(r.top,r.bot)}$`,`oe, e.g. $\\frac{${r.top}}{${r.bot}}$`]];
  return Q(set,pos,q,[num(`(a) $${r.mult(r.hi)}-${r.mult(r.lo)}$ =`,r.top),frac('(b) $x$ =',r.top,r.bot)],ms,3,wk(r));
}
function examQ(set,pos,r){
  const q=`Express $${r.tex}$ as a fraction in its simplest form.<br>You must show all your working.`;
  const ms=[['M','M1',`for $x=${r.long(1).slice(2)}$ and a correct multiple, e.g. $${r.long(r.hi)}$`,''],['M','M1',`for two recurring decimals whose difference is a whole number, e.g. $${r.mult(r.hi)}-${r.mult(r.lo)}=${r.top}$`,'labels must be correct if shown'],['A','A1',`$${ftx(r.top,r.bot)}$`,'oe fraction. A correct answer with no working gets 0 marks in the exam']];
  return Q(set,pos,q,[frac('',r.top,r.bot)],ms,3,wk(r));
}
function build(D){const qs=[];
  [S1,S2,S3,S4].forEach((S,si)=>D[si].forEach(([pre,rep],k)=>qs.push(stepQ(S,k+1,R(pre,rep),si<3))));
  D[4].forEach(([pre,rep],k)=>qs.push(examQ(S5,k+1,R(pre,rep))));
  qs.forEach((q,i)=>q.num=String(i+1));return qs}
const qs=build([[['','7'],['','2'],['','5']],[['','27'],['','15'],['','72']],[['1','6'],['8','3'],['2','7']],[['2','45'],['1','36'],['7','18']],[['5','18'],['0','36'],['3','8']]]);
const ex=R('4','37');
const exam={parts:[frac('',ex.top,ex.bot)],marks:3,ms:[['M','M1','for $(x=)\\,0.43737...$ or $(10x=)\\,4.3737...$ or $(100x=)\\,43.737...$ or $(1000x=)\\,437.3737...$',''],['M','M1','for using two recurring decimals with a terminating difference, using correct multiples of $x$','e.g. $1000x-10x=437.3737...-4.3737...=433$, or $100x-x=43.3$. Labels must be correct if shown'],['A','A1','$\\frac{433}{990}$','oe, must be in the form $\\frac{a}{b}$ with whole numbers. A correct answer with no working gets 0 marks']],workedAnswer:wk(ex)};
const shadowQs=build([[['','4'],['','8'],['','6']],[['','18'],['','42'],['','54']],[['4','1'],['5','8'],['3','6']],[['3','27'],['6','09'],['4','12']],[['2','16'],['6','3'],['8','04']]]);
const sx=R('6','29');
const shadowExam={question:`Express $${sx.tex}$ as a fraction.<br>You must show all your working.`,parts:[frac('',sx.top,sx.bot)],marks:3,ms:examQ(S5,1,sx).ms,workedAnswer:wk(sx)};
process.stdout.write(JSON.stringify({title:'Recurring decimals to fractions',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
