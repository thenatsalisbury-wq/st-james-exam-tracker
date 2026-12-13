// Upgrade: Paper 3H Q12a+b, direct and inverse proportion equations. node proportion-equations.js > exam6-q12a-proportion-equations.json
const f=x=>String(+(+x).toFixed(6));
const num=(label,a)=>({type:'num',label,unit:'',answer:+(+a).toFixed(6),tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const P={1:'x',2:'x^2',3:'x^3','-1':'\\frac{1}{x}','-2':'\\frac{1}{x^2}','-0.5':'\\frac{1}{\\sqrt{x}}'};
const pw=(x,n)=>Math.pow(x,n);
const wordOf=n=>n>0?`directly proportional to $${P[n]}$`:`inversely proportional to $${({1:'x',2:'x^2',0.5:'\\sqrt{x}'})[-n]}$`;
const form=n=>n>0?`y=k${P[n]}`:`y=\\frac{k}{${({1:'x',2:'x^2',0.5:'\\sqrt{x}'})[-n]}}`;
// table for inverse proportion: a row and b row, '' for gaps
function tab(A,Bv){const td='border:1.5px solid #333;padding:6px 14px;text-align:center;min-width:44px',th=td+';font-style:italic;font-weight:bold';
 return `<div style="margin:8px 0;overflow-x:auto"><table style="border-collapse:collapse;margin:0 auto;font-size:16px"><tr><td style="${th}">a</td>${A.map(v=>`<td style="${td}">${v===''?'':'$'+f(v)+'$'}</td>`).join('')}</tr><tr><td style="${th}">b</td>${Bv.map(v=>`<td style="${td}">${v===''?'':'$'+f(v)+'$'}</td>`).join('')}</tr></table></div>`}
const S1='Direct proportion: find k, then use it',S2='Inverse proportion tables',S3='Inverse proportion equations',S4='What happens when x is multiplied?',S5='Exam-style: table, then show';
function build(D){const qs=[];
 D[0].forEach(([n,y0,x0,x1],i)=>{const k=y0/pw(x0,n),y1=k*pw(x1,n);qs.push(Q(S1,i+1,`$y$ is ${wordOf(n)}<br>$y=${f(y0)}$ when $x=${f(x0)}$<br>Find $y$ when $x=${f(x1)}$`,[num('$y$ =',y1)],
  [['M','M1',`for $${form(n)}$`,''],['M','M1',`for $k=${f(k)}$`,''],['A','A1',`$${f(y1)}$`,'cao']],3,
  `$${form(n)}$<br>$${f(y0)}=k\\times${n===1?f(x0):f(x0)+'^{'+n+'}'}$, so $k=${f(y0)}\\div${f(pw(x0,n))}=${f(k)}$<br>$y=${f(k)}\\times${n===1?f(x1):f(x1)+'^{'+n+'}'}=\\mathbf{${f(y1)}}$`))});
 D[1].forEach(([a0,b0,a1,b2],i)=>{const k=a0*b0,b1=k/a1,a2=k/b2;qs.push(Q(S2,i+1,`$b$ is inversely proportional to $a$.<br>Complete the table of values.`+tab([a0,a1,''],[b0,'',b2]),[num(`$b$ when $a=${f(a1)}$`,b1),num(`$a$ when $b=${f(b2)}$`,a2)],
  [['M','M1',`for $${f(a0)}\\times${f(b0)}=${f(k)}$`,'or a scale factor method'],['A','A1',`$${f(b1)}$ and $${f(a2)}$`,'cao']],2,
  `Inversely proportional means $a\\times b$ is always the same<br>$${f(a0)}\\times${f(b0)}=${f(k)}$<br>$b=${f(k)}\\div${f(a1)}=\\mathbf{${f(b1)}}$<br>$a=${f(k)}\\div${f(b2)}=\\mathbf{${f(a2)}}$<br><span style="color:#b71c1c">When $a$ gets bigger, $b$ gets smaller</span>`))});
 D[2].forEach(([n,y0,x0,x1],i)=>{const r=({'-1':1,'-2':2,'-0.5':0.5})[n],k=y0*pw(x0,r),y1=k/pw(x1,r),sq={1:a=>f(a),2:a=>f(a)+'^2',0.5:a=>'\\sqrt{'+f(a)+'}'}[r];
  qs.push(Q(S3,i+1,`$y$ is ${wordOf(n)}<br>$y=${f(y0)}$ when $x=${f(x0)}$<br>Find $y$ when $x=${f(x1)}$`,[num('$y$ =',y1)],
   [['M','M1',`for $${form(n)}$`,''],['M','M1',`for $k=${f(k)}$`,''],['A','A1',`$${f(y1)}$`,'cao']],3,
   `$${form(n)}$<br>$${f(y0)}=\\dfrac{k}{${sq(x0)}}$, so $k=${f(y0)}\\times${sq(x0)}=${f(k)}$<br>$y=\\dfrac{${f(k)}}{${sq(x1)}}=\\mathbf{${f(y1)}}$`))});
 D[3].forEach(([n,m],i)=>{const r=pw(m,n);qs.push(Q(S4,i+1,`$y$ is ${wordOf(n)}<br>$x$ is multiplied by $${m}$<br>What is $y$ multiplied by?`,[num('$y$ is multiplied by',r)],[['B','B1',`$${f(r)}$`,`oe eg $\\frac{1}{${f(1/r)}}$`]],1,
  n>0?`$y=k${P[n]}$, so replacing $x$ with $${m}x$ gives $k(${m}x)^{${n}}=${f(r)}\\times kx^{${n}}$<br>$y$ is multiplied by $${m}^{${n}}=\\mathbf{${f(r)}}$`:`$y=\\frac{k}{x^{${-n}}}$, so replacing $x$ with $${m}x$ divides $y$ by $${m}^{${-n}}=${f(1/r)}$<br>$y$ is multiplied by $\\mathbf{${f(r)}}$ $\\left(=\\frac{1}{${f(1/r)}}\\right)$`))});
 D[4].forEach(([a0,b0,a1,b2,n,q0,m],i)=>{const k=a0*b0,b1=k/a1,a2=k/b2,r=pw(m,n),q1=q0*r;
  qs.push(Q(S5,i+1,`$b$ is inversely proportional to $a$.<br>(a) Complete the table of values.`+tab([a0,a1,''],[b0,'',b2])+`$q$ is directly proportional to $m^{${n}}$<br>$q=${f(q0)}$ when $m=n$<br>(b) Show that $q=${f(q1)}$ when $m=${m}n$: what is $q$ multiplied by?`,
   [num(`(a) $b$ when $a=${f(a1)}$`,b1),num(`(a) $a$ when $b=${f(b2)}$`,a2),num('(b) $q$ is multiplied by',r)],
   [['M','M1','(a) for a correct method for one gap',''],['A','A1',`(a) $${f(b1)}$ and $${f(a2)}$`,'cao'],['M','M1',`(b) for $q=km^{${n}}$ with $k=\\frac{${f(q0)}}{n^{${n}}}$`,''],['M','M1',`(b) for substituting $m=${m}n$`,`eg $k(${m}n)^{${n}}$`],['C','C1',`(b) shown: $${f(q0)}\\times${f(r)}=${f(q1)}$`,'']],5,
   `(a) $${f(a0)}\\times${f(b0)}=${f(k)}$, so $b=${f(k)}\\div${f(a1)}=\\mathbf{${f(b1)}}$ and $a=${f(k)}\\div${f(b2)}=\\mathbf{${f(a2)}}$<br>(b) $q=km^{${n}}$ and $${f(q0)}=kn^{${n}}$<br>When $m=${m}n$: $q=k(${m}n)^{${n}}=${f(r)}\\times kn^{${n}}=${f(r)}\\times${f(q0)}=${f(q1)}$<br>$q$ is multiplied by $\\mathbf{${f(r)}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([
 [[1,12,3,7],[2,18,3,5],[3,16,2,3]],
 [[2,30,4,5],[4,45,8,9],[5,24,10,4]],
 [[-1,6,4,8],[-2,8,3,6],[-0.5,10,4,25]],
 [[3,2],[2,3],[-2,2]],
 [[4,90,8,12,2,7,3],[2,150,5,20,3,2.5,2],[6,30,9,15,3,1.5,3]]]);
const exam={parts:[num('(a) $b$ when $a=6$',60),num('(a) $a$ when $b=10$',36),num('(b) $q$ is multiplied by',64)],marks:5,
 ms:[['M','M1','(a) for a start, eg $3\\times\\frac{120}{10}$ or $120\\div\\frac{6}{3}$',''],['A','A1','(a) $a=36$, $b=60$','cao'],['M','M1','(b) for $q=km^3$, eg $12.5=k\\times n^3$','or $k=\\frac{12.5}{n^3}$'],['M','M1','(b) for substituting two of $m=4n$, $k$, $q=800$','eg $\\frac{12.5}{n^3}\\times(4n)^3$'],['C','C1','(b) shown: $12.5\\times64=800$','']],
 workedAnswer:'(a) $3\\times120=360$, so $b=360\\div6=\\mathbf{60}$ and $a=360\\div10=\\mathbf{36}$<br>(b) $q=km^3$ and $12.5=kn^3$<br>When $m=4n$: $q=k(4n)^3=64kn^3=64\\times12.5=800$<br>$q$ is multiplied by $\\mathbf{64}$, so $q=800$ ✓'};
const shadowQs=build([
 [[1,20,4,9],[2,12,2,5],[3,54,3,2]],
 [[3,40,6,8],[5,36,9,12],[2,90,12,15]],
 [[-1,9,4,6],[-2,5,4,10],[-0.5,6,9,36]],
 [[2,4],[3,3],[-1,5]],
 [[5,72,9,24,2,4,5],[3,80,12,30,3,0.5,3],[4,45,10,9,3,2.5,2]]]);
const shadowExam={question:'$b$ is inversely proportional to $a$.<br>(a) Complete the table of values.'+tab([4,10,''],[90,'',12])+'$q$ is directly proportional to $m^3$<br>$q=4.5$ when $m=n$<br>(b) Show that $q=288$ when $m=4n$',
 parts:[num('(a) $b$ when $a=10$',36),num('(a) $a$ when $b=12$',30),num('(b) $q$ is multiplied by',64)],marks:5,workedAnswer:'(a) $4\\times90=360$: $b=360\\div10=\\mathbf{36}$, $a=360\\div12=\\mathbf{30}$<br>(b) $q=k(4n)^3=64kn^3=64\\times4.5=288$ ✓'};
process.stdout.write(JSON.stringify({also:['12b'],title:'Direct and inverse proportion equations',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
