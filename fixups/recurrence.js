// Upgrade: Paper 1H Q18, recurrence relations u(n+1) = k u(n). node recurrence.js > exam4-q18-recurrence.json
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const big=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\\,');
const f=x=>String(+(+x).toFixed(6));
// answers as fractions where needed, so 7/5 and 1.4 are both accepted
const frac=(label,n,d)=>{d=d||1;const g=gcd(n,d)||1;n/=g;d/=g;if(d<0){n=-n;d=-d}return {type:'frac',label,unit:'',answer:d===1?String(n):n+'/'+d}};
const ftx=(n,d)=>{d=d||1;const g=gcd(n,d)||1;n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?String(n):`\\frac{${n}}{${d}}`};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const S1='Using u(n+1) = k × u(n)',S2='Other recurrence relations',S3='Finding k from the next term',S4='Finding k from two steps apart',S5='Exam-style: months and k';
const MONTH=['January','February','March','April','May','June','July','August','September','October','November','December'];
const root=(r,p)=>{const v=Math.pow(r,1/p);return v};
function build(D){const qs=[];
 D[0].forEach(([u1,k,L],k2)=>{const u2=u1*k,u3=u2*k;qs.push(Q(S1,k2+1,`A sequence is given by $${L}_{n+1}=${k}${L}_n$<br>$${L}_1=${u1}$<br>Work out $${L}_3$`,[{type:'num',label:`$${L}_3$ =`,unit:'',answer:+u3.toFixed(6),tol:0}],[['M','M1',`for $${L}_2=${f(u2)}$`,''],['A','A1',`$${f(u3)}$`,'']],2,
  `$${L}_2=${k}\\times${u1}=${f(u2)}$<br>$${L}_3=${k}\\times${f(u2)}=\\mathbf{${f(u3)}}$`))});
 D[1].forEach(([u1,a,b,n],k)=>{const T=[u1];for(let i=1;i<n;i++)T.push(a*T[i-1]+b);const rel=`${a===1?'':a}u_n${b>0?'+':'-'}${Math.abs(b)}`;
  qs.push(Q(S2,k+1,`A sequence is given by $u_{n+1}=${rel}$<br>$u_1=${u1}$<br>Work out $u_${n}$`,[{type:'num',label:`$u_${n}$ =`,unit:'',answer:T[n-1],tol:0}],[['M','M1',`for $u_2=${T[1]}$`,''],['A','A1',`$${T[n-1]}$`,'']],2,
   T.slice(1).map((v,i)=>`$u_${i+2}=${a===1?'':a+'\\times'}${T[i]<0?'('+T[i]+')':T[i]}${b>0?'+':'-'}${Math.abs(b)}=${v}$`).join('<br>').replace(/=([-\d]+)\$$/,'=\\mathbf{$1}$')))});
 D[2].forEach(([a,b,L,n],k)=>qs.push(Q(S3,k+1,`$${L}_{n+1}=k${L}_n$<br>$${L}_{${n}}=${big(a)}$ and $${L}_{${n+1}}=${big(b)}$<br>Find the value of $k$.`,[frac('$k$ =',b,a)],[['M','M1',`for $${big(b)}=${big(a)}k$`,`or $${big(b)}\\div${a<0?'('+big(a)+')':big(a)}$`],['A','A1',`$${ftx(b,a)}$`,f(b/a)]],2,
  `$${L}_{${n+1}}=k\\times ${L}_{${n}}$, so $${big(b)}=${big(a)}k$<br>$k=${big(b)}\\div${a<0?'('+big(a)+')':big(a)}=\\mathbf{${ftx(b,a)}}$${Number.isInteger(b/a)?'':` $=${f(b/a)}$`}`)));
 D[3].forEach(([a,b,L,n,rn,rd],k)=>qs.push(Q(S4,k+1,`$${L}_{n+1}=k${L}_n$ where $k>0$<br>$${L}_{${n}}=${big(a)}$ and $${L}_{${n+2}}=${big(b)}$<br>Find the value of $k$.`,[frac('$k$ =',rn,rd)],[['M','M1',`for $${big(b)}=${big(a)}k^2$`,''],['M','M1',`for $k^2=${ftx(b,a)}$`,''],['A','A1',`$${ftx(rn,rd)}$`,'']],3,
  `$${L}_{${n+1}}=${big(a)}k$, then $${L}_{${n+2}}=${big(a)}k\\times k=${big(a)}k^2$<br>So $${big(a)}k^2=${big(b)}$, giving $k^2=${ftx(b,a)}$<br>$k=\\sqrt{${ftx(b,a)}}=\\mathbf{${ftx(rn,rd)}}$`)));
 D[4].forEach(([m1,a,m2,b,rn,rd,what],k)=>{const p=m2-m1;qs.push(Q(S5,k+1,`At the end of month $n$, the ${what}, in £, was $P_n$<br>$P_{n+1}=kP_n$ where $k>0$<br>At the end of ${MONTH[m1]} it was £$${big(a)}$. At the end of ${MONTH[m2]} it was £$${big(b)}$.<br>Find the value of $k$.`,[frac('$k$ =',rn,rd)],
  [['P','P1',`for initial use of the formula, e.g. $${big(a)}k^${p}=${big(b)}$`,''],['P','P1','for a complete process to find $k$',''],['A','A1',`$${ftx(rn,rd)}$`,'oe']],3,
  `${MONTH[m1]} to ${MONTH[m2]} is $${p}$ months, so multiply by $k$ ${p} times: $${big(a)}k^${p}=${big(b)}$<br>$k^${p}=${ftx(b,a)}${p===2?'':''}$<br>$k=${p===2?'\\sqrt':'\\sqrt['+p+']'}{${ftx(b,a)}}=\\mathbf{${ftx(rn,rd)}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[[4,3,'u'],[200,1.5,'P'],[50,0.8,'u']],[[3,2,1,3],[10,1,-4,4],[2,3,-1,3]],[[12,30,'u',3],[400,340,'P',5],[-6,18,'u',5]],[[5,45,'u',1,3,1],[1000,810,'P',1,9,10],[9,49,'u',2,7,3]],
 [[2,8000,4,18000,3,2,'profit'],[0,50000,2,32000,4,5,'value of a machine'],[5,1250,8,10000,2,1,'number of followers']]]);
const exam={parts:[frac('$k$ =',7,5)],marks:3,ms:[['P','P1','for initial use of the formula','e.g. $49\\,000=25\\,000k^2$ or $49\\,000\\div25\\,000=\\frac{49}{25}$'],['P','P1','for a complete process to find $k$','e.g. $\\sqrt{\\frac{49}{25}}$'],['A','A1','$\\frac75$','oe, e.g. $1.4$']],
 workedAnswer:'May to July is $2$ months, so $25\\,000k^2=49\\,000$<br>$k^2=\\frac{49}{25}$<br>$k=\\sqrt{\\frac{49}{25}}=\\mathbf{\\frac75}$ $(=1.4)$'};
const shadowQs=build([[[5,2,'u'],[300,1.2,'P'],[80,0.75,'u']],[[4,2,-3,3],[20,1,-6,4],[1,3,2,3]],[[8,28,'u',3],[800,720,'P',5],[4,-10,'u',5]],[[2,50,'u',1,5,1],[2000,1280,'P',1,4,5],[25,64,'u',2,8,5]],
 [[3,6000,5,13500,3,2,'profit'],[0,40000,2,25600,4,5,'value of a van'],[5,500,8,864,6,5,'number of members']]]);
const shadowExam={question:'At the end of month $n$, the profit, in £, made by a company was $P_n$<br>At the end of the next month, the profit was $P_{n+1}$ where $P_{n+1}=kP_n$<br>At the end of March the profit was £$16\\,000$. At the end of May the profit was £$25\\,000$.<br>Find the value of the constant $k$.',parts:[frac('$k$ =',5,4)],marks:3,
 workedAnswer:'$16\\,000k^2=25\\,000$, so $k^2=\\frac{25}{16}$ and $k=\\mathbf{\\frac54}$ $(=1.25)$'};
process.stdout.write(JSON.stringify({title:'Recurrence relations',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
