// Upgrade: Paper 2F Q24 / 2H Q6, compound interest (including adding money and a change of rate). node compound-interest.js > exam2-q24-compound-interest.json
const f=x=>String(+(+x).toFixed(4));
const r2=x=>Math.round((x+1e-9)*100)/100;
const gbp=x=>'£'+((Math.abs(x-Math.round(x))<1e-9)?String(Math.round(x)):(+x).toFixed(2));
const tex=x=>gbp(x).replace('£','\\text{£}');
const num=(label,a)=>({type:'num',label,unit:'',answer:+(+a).toFixed(4),tol:0});
// money to the penny; tol 0.01 lets in a 1p difference from rounding each year
const money=(label,a,tol)=>{const o={type:'money',label,answer:r2(a)};if(tol)o.tol=tol;return o};
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const mult=p=>+(1+p/100).toFixed(6);
const yrs=n=>'$'+n+'$ '+(n===1?'year':'years');
// year-by-year working: a at p% for n years
const steps=(a,p,n)=>{let s='',v=a;for(let i=1;i<=n;i++){const w=v*mult(p);s+=`Year ${i}: $${f(r2(v))}\\times${f(mult(p))}=${f(r2(w))}$<br>`;v=w}return s};
const S1='Interest for one year',S2='Compound interest over several years',S3='Simple or compound?',S4='Adding money part way through',S5='Exam-style: the rate changes';
function build(D){const qs=[];
 // set 1
 {const [p]=D[0][0];qs.push(Q(S1,1,`A savings account pays $${f(p)}\\%$ interest per year.<br>What decimal do you multiply by to find the amount in the account after $1$ year?`,[num('Multiplier',mult(p))],[['B','B1',`$${f(mult(p))}$`,'oe']],1,
  `After a year you have $100\\%+${f(p)}\\%=${f(100+p)}\\%$ of the money<br>$${f(100+p)}\\%=\\mathbf{${f(mult(p))}}$`))}
 {const [a,p]=D[0][1],i=a*p/100;qs.push(Q(S1,2,`Kai puts $${tex(a)}$ in a savings account.<br>The account pays $${f(p)}\\%$ interest per year.<br>How much <b>interest</b> does Kai get after $1$ year?`,[money('Interest',i)],[['M','M1',`for $${f(a)}\\times${f(p/100)}$`,'oe'],['A','A1',`$${tex(r2(i))}$`,'']],2,
  `$${f(p)}\\%$ of $${tex(a)}$: $${f(a)}\\times${f(p/100)}=\\mathbf{${tex(r2(i))}}$`))}
 {const [a,p]=D[0][2],t=a*mult(p);qs.push(Q(S1,3,`Lily puts $${tex(a)}$ in a savings account.<br>The account pays $${f(p)}\\%$ interest per year.<br>How much money is in the account after $1$ year?`,[money('Total',t)],[['M','M1',`for $${f(a)}\\times${f(mult(p))}$`,`or $${f(a)}+${f(a)}\\times${f(p/100)}$`],['A','A1',`$${tex(r2(t))}$`,'']],2,
  `Multiplier $=${f(mult(p))}$<br>$${f(a)}\\times${f(mult(p))}=\\mathbf{${tex(r2(t))}}$`))}
 // set 2
 D[1].forEach(([who,a,p,n],k)=>{const t=a*Math.pow(mult(p),n);qs.push(Q(S2,k+1,`${who} invests $${tex(a)}$ in a savings account.<br>The account pays compound interest at a rate of $${f(p)}\\%$ per year.<br>How much money is in the account at the end of $${n}$ years?`,[money('Total',t,0.01)],
  [['M','M1',`for $${f(a)}\\times${f(mult(p))}$`,'first year'],['M','M1',`for $${f(a)}\\times${f(mult(p))}${n>1?`^{${n}}`:``}$`,'or year by year'],['A','A1',`$${tex(r2(t))}$`,'accept $1$p either way']],3,
  steps(a,p,n)+`Or in one go: $${f(a)}\\times${f(mult(p))}${n>1?`^{${n}}`:``}=\\mathbf{${tex(r2(t))}}$`))});
 // set 3
 {const [a,p,n]=D[2][0],i=a*p/100*n;qs.push(Q(S3,1,`Ava puts $${tex(a)}$ in an account that pays <b>simple</b> interest of $${f(p)}\\%$ per year.<br>How much interest does she get in total over $${n}$ years?`,[money('Interest',i)],[['M','M1',`for $${f(a)}\\times${f(p/100)}\\times${n}$`,''],['A','A1',`$${tex(r2(i))}$`,'']],2,
  `Simple interest is the same every year<br>One year: $${f(a)}\\times${f(p/100)}=${f(a*p/100)}$<br>$${n}$ years: $${f(a*p/100)}\\times${n}=\\mathbf{${tex(r2(i))}}$`))}
 {const [a,p,n]=D[2][1],t=a*Math.pow(mult(p),n),i=t-a;qs.push(Q(S3,2,`Ben puts $${tex(a)}$ in an account that pays <b>compound</b> interest of $${f(p)}\\%$ per year.<br>How much <b>interest</b> does he get in total over $${n}$ years?`,[money('Interest',i,0.01)],[['M','M1',`for $${f(a)}\\times${f(mult(p))}${n>1?`^{${n}}`:``}$`,`$=${f(r2(t))}$`],['M','M1',`for $${f(r2(t))}-${f(a)}$`,''],['A','A1',`$${tex(r2(i))}$`,'']],3,
  `Amount at the end: $${f(a)}\\times${f(mult(p))}${n>1?`^{${n}}`:``}=${f(r2(t))}$<br>Interest $=${f(r2(t))}-${f(a)}=\\mathbf{${tex(r2(i))}}$<br><span style="color:#b71c1c">The question asks for the interest, not the total</span>`))}
 {const [a,n,pa,pb]=D[2][2],A=a*(1+pa*n/100),B=a*Math.pow(mult(pb),n),best=A>B?0:1;
  const opts=[`Account ${best?'B':'A'}`,`Account ${best?'A':'B'}`,'They give the same amount'];
  qs.push(Q(S3,3,`Zara has $${tex(a)}$ to invest for $${n}$ years.<br>Account A pays <b>simple</b> interest of $${f(pa)}\\%$ per year.<br>Account B pays <b>compound</b> interest of $${f(pb)}\\%$ per year.<br>Which account will give Zara more money at the end of $${n}$ years?`,[ch('Which account?',opts,best?0:1)],
   [['M','M1',`for $${f(a)}+${f(a)}\\times${f(pa/100)}\\times${n}$`,`$=${f(r2(A))}$`],['M','M1',`for $${f(a)}\\times${f(mult(pb))}${n>1?`^{${n}}`:``}$`,`$=${f(r2(B))}$`],['C','C1',`Account ${best?'B':'A'} with both values`,'']],3,
   `Account A: $${f(a)}+${f(a)}\\times${f(pa/100)}\\times${n}=${tex(r2(A))}$<br>Account B: $${f(a)}\\times${f(mult(pb))}${n>1?`^{${n}}`:``}=${tex(r2(B))}$<br><b>Account ${best?'B':'A'}</b> gives more`))}
 // set 4
 {const [who,a,p,n,extra]=D[3][0],t=a*Math.pow(mult(p),n);qs.push(Q(S4,1,`${who} invests $${tex(a)}$ in a savings account.<br>The account pays compound interest at a rate of $${f(p)}\\%$ per year for ${yrs(n)}.<br>At the end of ${yrs(n)}, ${who} puts an extra $${tex(extra)}$ into the account.<br>How much money is in the account now?`,[money('Total',t+extra,0.01)],
  [['M','M1',`for $${f(a)}\\times${f(mult(p))}${n>1?`^{${n}}`:``}$`,`$=${f(r2(t))}$`],['A','A1',`$${tex(r2(t+extra))}$`,'']],2,`$${f(a)}\\times${f(mult(p))}${n>1?`^{${n}}`:``}=${f(r2(t))}$<br>Add the extra: $${f(r2(t))}+${f(extra)}=\\mathbf{${tex(r2(t+extra))}}$`))}
 D[3].slice(1).forEach(([who,a,p,n,extra],k)=>{const t=a*Math.pow(mult(p),n),e=(t+extra)*mult(p);qs.push(Q(S4,k+2,`${who} invests $${tex(a)}$ in a savings account.<br>The account pays compound interest at a rate of $${f(p)}\\%$ per year.<br>At the end of ${yrs(n)}, ${who} puts an extra $${tex(extra)}$ into the account.<br>The account still pays $${f(p)}\\%$ per year.<br>How much money is in the account at the end of year $${n+1}$?`,[money('Total',e,0.01)],
  [['P','P1',`for $${f(a)}\\times${f(mult(p))}${n>1?`^{${n}}`:``}$`,`$=${f(r2(t))}$`],['P','P1',`for $${f(r2(t))}+${f(extra)}$`,`$=${f(r2(t+extra))}$`],['P','P1',`for $(${f(r2(t))}+${f(extra)})\\times${f(mult(p))}$`,''],['A','A1',`$${tex(r2(e))}$`,'accept $1$p either way']],4,
  `First ${yrs(n)}: $${f(a)}\\times${f(mult(p))}${n>1?`^{${n}}`:``}=${f(r2(t))}$<br>Add the extra: $${f(r2(t))}+${f(extra)}=${f(r2(t+extra))}$<br>Year ${n+1}: $${f(r2(t+extra))}\\times${f(mult(p))}=\\mathbf{${tex(r2(e))}}$<br><span style="color:#b71c1c">The extra money only gets interest after it is put in</span>`))});
 // set 5
 D[4].forEach(([who,a,p,n,extra,q,verb],k)=>{const t=a*Math.pow(mult(p),n),mid=t+(verb==='takes out'?-extra:extra),e=mid*mult(q);
  qs.push(Q(S5,k+1,`${who} invests $${tex(a)}$ in a savings account.<br>The account pays compound interest at a rate of $${f(p)}\\%$ per year for ${yrs(n)}.<br>`+(extra?`At the end of ${yrs(n)}, ${who} ${verb} $${tex(extra)}$ ${verb==='takes out'?'from':'into'} the account.<br>`:'')+`In year $${n+1}$, the interest rate changes to $${f(q)}\\%$<br>Calculate the total amount of money in the account at the end of year $${n+1}$.`,[money('Total',e,0.01)],
   [['P','P1',`for $${f(a)}\\times${f(mult(p))}$`,'first year'],['P','P1',`for $${f(a)}\\times${f(mult(p))}${n>1?`^{${n}}`:``}$`,`$=${f(r2(t))}$`],['P','P1',extra?`for $(${f(r2(t))}${verb==='takes out'?'-':'+'}${f(extra)})\\times${f(mult(q))}$`:`for $${f(r2(t))}\\times${f(mult(q))}$`,''],['A','A1',`$${tex(r2(e))}$`,'accept $1$p either way']],4,
   `First ${yrs(n)} at $${f(p)}\\%$: $${f(a)}\\times${f(mult(p))}${n>1?`^{${n}}`:``}=${f(r2(t))}$<br>`+(extra?`${verb==='takes out'?'Take away':'Add'} $${f(extra)}$: $${f(r2(mid))}$<br>`:'')+`Year ${n+1} at $${f(q)}\\%$: $${f(r2(mid))}\\times${f(mult(q))}=\\mathbf{${tex(r2(e))}}$<br><span style="color:#b71c1c">Use the new multiplier, $${f(mult(q))}$, only for year ${n+1}</span>`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([
 [[3],[400,5],[1200,2.5]],
 [['Omar',500,4,2],['Erin',2000,3,3],['Finn',3500,2.6,4]],
 [[600,5,3],[800,4,3],[1000,4,6,5.5]],
 [['Noah',1000,2,1,300],['Ruby',2500,4,2,500],['Theo',1800,3,2,700]],
 [['Isla',3000,2,2,0,5,''],['Leo',5000,3.2,3,1000,4,'puts an extra'],['Maya',2400,4.5,2,400,2.8,'takes out']]]);
const exam={parts:[money('Total',6482.3)],marks:4,
 ms:[['P','P1','for interest for the first year','eg $4200\\times0.038\\ (=159.6)$ or $4200\\times1.038\\ (=4359.6)$'],['P','P1','for using compound interest','eg $4200\\times1.038^3\\ (=4697.22…)$'],['P','P1','for the full process','eg $(4697.22…+1500)\\times1.046$'],['A','A1','$6482$ to $6483$','']],
 workedAnswer:'First 3 years at $3.8\\%$: $4200\\times1.038^3=4697.22…$<br>Add the extra: $4697.22…+1500=6197.22…$<br>Year 4 at $4.6\\%$: $6197.22…\\times1.046=\\mathbf{\\text{£}6482.30}$'};
exam.parts[0].min=6482;exam.parts[0].max=6483;
const shadowQs=build([
 [[4],[600,3],[1500,3.5]],
 [['Sara',800,5,2],['Jack',3000,2,3],['Alfie',4200,1.8,4]],
 [[900,4,3],[1200,3,3],[2000,4,4,4.2]],
 [['Ella',2000,3,1,450],['Owen',1500,5,2,800],['Grace',2200,2,2,600]],
 [['Tom',4000,3,2,0,1.5,''],['Nina',6000,2.4,3,1200,3.5,'puts an extra'],['Zak',3600,3.5,2,500,4.2,'takes out']]]);
const sx=(5200*Math.pow(1.034,3)+1800)*1.051;
const shadowExam={question:'Jamie invests $\\text{£}5200$ in a savings account.<br>The account pays compound interest at a rate of $3.4\\%$ per year for $3$ years.<br><br>At the end of $3$ years, Jamie puts an extra $\\text{£}1800$ into the account.<br><br>In the fourth year, the annual interest rate of the account changes to $5.1\\%$<br><br>Calculate the total amount of money in the account at the end of the fourth year.',
 parts:[money('Total',sx,0.01)],marks:4,workedAnswer:`First 3 years at $3.4\\%$: $5200\\times1.034^3=${f(r2(5200*Math.pow(1.034,3)))}$<br>Add the extra: $${f(r2(5200*Math.pow(1.034,3)+1800))}$<br>Year 4 at $5.1\\%$: $\\times1.051=\\mathbf{${tex(r2(sx))}}$`};
process.stdout.write(JSON.stringify({title:'Compound interest',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
