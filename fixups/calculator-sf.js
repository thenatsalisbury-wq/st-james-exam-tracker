// Upgrade: Paper 3F Q21a+b / 3H Q1a+b, using a calculator and rounding to significant figures. node calculator-sf.js > exam3-q21a-calculator-sf.json
const disp=v=>String(+v.toPrecision(10));
const sf=(v,n)=>+v.toPrecision(n);
const sfs=(v,n)=>{const r=sf(v,n);return Math.abs(r)>=1e6?String(r):(Math.abs(r)<1?r.toPrecision(n):String(r))};
const big=v=>{const [i,d]=String(v).split('.');return i.replace(/\B(?=(\d{3})+(?!\d))/g,'\\,')+(d!=null?'.'+d:'')};
// a calculator display answer: accept the value to at least 3 decimal places (rounded or truncated), like the mark scheme
const dispAns=(label,v)=>{const exact=Math.abs(v*1000-Math.round(v*1000))<1e-6;return exact?{type:'num',label,unit:'',answer:+v.toFixed(3),tol:0}:{type:'num',label,unit:'',answer:+v.toPrecision(10),min:Math.floor(v*1000)/1000,max:Math.ceil(v*1000)/1000,show:disp(v)}};
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
// rounding to n s.f. must not sit right on a boundary, so a small slip does not change the answer
const safe=(v,n)=>{const e=Math.floor(Math.log10(Math.abs(v)))-n+1,f=v/Math.pow(10,e)%1;if(Math.abs(f-0.5)<0.03)throw new Error('near a rounding boundary: '+v+' to '+n+' sf');return v};
const ord=n=>({1:'1 significant figure',2:'2 significant figures',3:'3 significant figures',4:'4 significant figures'})[n];
const S1='Rounding to significant figures',S2='Using brackets and the order of operations',S3='Fractions with powers and roots',S4='Calculate, then round',S5='Exam-style: display, then round';
function sfWork(v,n){const r=sf(v,n);
 return `The first significant figure is the first digit that is not $0$<br>Count ${n} significant figure${n>1?'s':''}, then look at the next digit: $5$ or more rounds up<br>$${big(String(v))}\\approx\\mathbf{${big(sfs(v,n))}}$`+(Number.isInteger(r)&&r>=100?'<br><span style="color:#b71c1c">Keep the zeros as place holders so the number stays the same size</span>':'')}
// expressions: [tex, value, steps]
const E=(tex,v,steps)=>({tex,v,steps});
function build(D){const qs=[];
 D[0].forEach(([v,n],i)=>qs.push(Q(S1,i+1,`Write $${big(String(v))}$ correct to ${ord(n)}.`,[num('Answer',sf(v,n))],[['B','B1',`$${big(sfs(v,n))}$`,'cao']],1,sfWork(v,n))));
 [[S2,D[1]],[S3,D[2]]].forEach(([S,list])=>list.forEach((e,i)=>qs.push(Q(S,i+1,`Work out the value of $\\displaystyle ${e.tex}$<br>Write down all the numbers on your calculator display.`,[dispAns('Display',e.v)],
  [['M','M1','for a correct partial calculation',e.steps.split('<br>')[0].replace(/^[^$]*/,'eg ')],['A','A1',`$${disp(e.v)}$`,Number.isInteger(e.v*1000)?'cao':'accept at least $3$ decimal places']],2,
  e.steps+`<br>Answer: $\\mathbf{${disp(e.v)}}$<br><span style="color:#b71c1c">Use brackets round the whole top and the whole bottom of a fraction</span>`))));
 D[3].forEach(([e,n],i)=>{safe(e.v,n);qs.push(Q(S4,i+1,`Work out $\\displaystyle ${e.tex}$<br>Give your answer correct to ${ord(n)}.`,[num('Answer',sf(e.v,n))],[['M','M1',`for $${disp(e.v)}$`,'or a correct partial calculation'],['A','A1',`$${sfs(e.v,n)}$`,'cao']],2,
  e.steps+`<br>Display: $${disp(e.v)}$<br>To ${ord(n)}: $\\mathbf{${sfs(e.v,n)}}$`))});
 D[4].forEach((e,i)=>{safe(e.v,3);qs.push(Q(S5,i+1,`(a) Work out the value of $\\displaystyle ${e.tex}$<br>Write down all the numbers on your calculator display.<br>(b) Write your answer to part (a) correct to $3$ significant figures.`,[dispAns('(a) Display',e.v),num('(b) 3 s.f.',sf(e.v,3))],
  [['M','M1','(a) for a correct partial calculation',e.steps.split('<br>')[0].replace(/^[^$]*/,'eg ')],['A','A1',`(a) $${disp(e.v)}$`,''],['B','B1',`(b) $${sfs(e.v,3)}$`,'ft from (a)']],3,
  `(a) ${e.steps}<br>Display: $\\mathbf{${disp(e.v)}}$<br>(b) ${sfWork(+disp(e.v),3).split('<br>').slice(1).join('<br>')}`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const r=Math.sqrt;
const qs=build([
 [[3.4672,3],[0.0058361,2],[45728,2]],
 [E('\\frac{7.3+4.9}{2.5\\times1.6}',(7.3+4.9)/(2.5*1.6),'Top: $7.3+4.9=12.2$<br>Bottom: $2.5\\times1.6=4$<br>$12.2\\div4$'),
  E('\\sqrt{19.36}+2.4^2',r(19.36)+2.4**2,'$\\sqrt{19.36}=4.4$<br>$2.4^2=5.76$<br>$4.4+5.76$'),
  E('3.2^3-\\frac{\\sqrt{12.25}}{0.8}',3.2**3-r(12.25)/0.8,'$3.2^3=32.768$<br>$\\sqrt{12.25}\\div0.8=3.5\\div0.8=4.375$<br>$32.768-4.375$')],
 [E('\\frac{\\sqrt{30.25}+1.7}{2.4\\times0.5}',(r(30.25)+1.7)/(2.4*0.5),'Top: $\\sqrt{30.25}+1.7=5.5+1.7=7.2$<br>Bottom: $2.4\\times0.5=1.2$<br>$7.2\\div1.2$'),
  E('2.1^2+\\frac{\\sqrt{40.96}-1.2}{1.5\\times2.2}',2.1**2+(r(40.96)-1.2)/(1.5*2.2),'$2.1^2=4.41$<br>Top: $\\sqrt{40.96}-1.2=6.4-1.2=5.2$, bottom: $1.5\\times2.2=3.3$<br>$4.41+5.2\\div3.3$'),
  E('\\frac{4.6^2-\\sqrt{18.49}}{3.1+0.9}',(4.6**2-r(18.49))/(3.1+0.9),'Top: $4.6^2-\\sqrt{18.49}=21.16-4.3=16.86$<br>Bottom: $3.1+0.9=4$<br>$16.86\\div4$')],
 [[E('\\frac{\\sqrt{58.6}}{2.3}',r(58.6)/2.3,'$\\sqrt{58.6}=7.6550…$<br>$7.6550…\\div2.3$'),3],
  [E('\\frac{12.7-3.85}{0.37}',(12.7-3.85)/0.37,'Top: $12.7-3.85=8.85$<br>$8.85\\div0.37$'),3],
  [E('1.9^3\\times0.38',1.9**3*0.38,'$1.9^3=6.859$<br>$6.859\\times0.38$'),2]],
 [E('2.2^3+\\frac{\\sqrt{20.25}-1.8}{1.4\\times1.5}',2.2**3+(r(20.25)-1.8)/(1.4*1.5),'$2.2^3=10.648$<br>Top: $\\sqrt{20.25}-1.8=4.5-1.8=2.7$, bottom: $1.4\\times1.5=2.1$<br>$10.648+2.7\\div2.1$'),
  E('\\frac{5.2^2+\\sqrt{7.84}}{3.6-1.25}',(5.2**2+r(7.84))/(3.6-1.25),'Top: $5.2^2+\\sqrt{7.84}=27.04+2.8=29.84$<br>Bottom: $3.6-1.25=2.35$<br>$29.84\\div2.35$'),
  E('1.8^3+\\frac{\\sqrt{32.49}-2.6}{2.2\\times1.3}',1.8**3+(r(32.49)-2.6)/(2.2*1.3),'$1.8^3=5.832$<br>Top: $\\sqrt{32.49}-2.6=5.7-2.6=3.1$, bottom: $2.2\\times1.3=2.86$<br>$5.832+3.1\\div2.86$')]]);
const ev=1.5**3+(r(46.24)-3.7)/(1.8*1.6);
const exam={parts:[{type:'num',label:'(a) Display',unit:'',answer:+ev.toPrecision(10),min:4.451,max:4.452,show:disp(ev)},num('(b) 3 s.f.',4.45)],marks:3,
 ms:[['M','M1','(a) for a correct partial calculation','eg $1.5^3=3.375$ or $\\sqrt{46.24}=6.8$ or $6.8-3.7=3.1$ or $1.8\\times1.6=2.88$'],['A','A1','(a) $4.451$ to $4.452$',''],['B','B1','(b) $4.45$','ft from (a)']],
 workedAnswer:`(a) $1.5^3=3.375$<br>Top: $\\sqrt{46.24}-3.7=6.8-3.7=3.1$, bottom: $1.8\\times1.6=2.88$<br>$3.375+3.1\\div2.88$<br>Display: $\\mathbf{${disp(ev)}}$<br>(b) $\\mathbf{4.45}$ (the next digit is $1$, so do not round up)`};
const shadowQs=build([
 [[5.8129,3],[0.0037482,2],[62351,2]],
 [E('\\frac{6.8+5.2}{1.5\\times3.2}',(6.8+5.2)/(1.5*3.2),'Top: $6.8+5.2=12$<br>Bottom: $1.5\\times3.2=4.8$<br>$12\\div4.8$'),
  E('\\sqrt{29.16}+1.3^2',r(29.16)+1.3**2,'$\\sqrt{29.16}=5.4$<br>$1.3^2=1.69$<br>$5.4+1.69$'),
  E('2.4^3-\\frac{\\sqrt{6.76}}{0.4}',2.4**3-r(6.76)/0.4,'$2.4^3=13.824$<br>$\\sqrt{6.76}\\div0.4=2.6\\div0.4=6.5$<br>$13.824-6.5$')],
 [E('\\frac{\\sqrt{17.64}+3.8}{1.6\\times0.5}',(r(17.64)+3.8)/(1.6*0.5),'Top: $\\sqrt{17.64}+3.8=4.2+3.8=8$<br>Bottom: $1.6\\times0.5=0.8$<br>$8\\div0.8$'),
  E('1.4^2+\\frac{\\sqrt{51.84}-2.5}{1.2\\times1.5}',1.4**2+(r(51.84)-2.5)/(1.2*1.5),'$1.4^2=1.96$<br>Top: $\\sqrt{51.84}-2.5=7.2-2.5=4.7$, bottom: $1.2\\times1.5=1.8$<br>$1.96+4.7\\div1.8$'),
  E('\\frac{3.8^2-\\sqrt{10.24}}{2.7+2.3}',(3.8**2-r(10.24))/(2.7+2.3),'Top: $3.8^2-\\sqrt{10.24}=14.44-3.2=11.24$<br>Bottom: $2.7+2.3=5$<br>$11.24\\div5$')],
 [[E('\\frac{\\sqrt{83.2}}{3.4}',r(83.2)/3.4,'$\\sqrt{83.2}=9.1214…$<br>$9.1214…\\div3.4$'),3],
  [E('\\frac{15.3-4.72}{0.43}',(15.3-4.72)/0.43,'Top: $15.3-4.72=10.58$<br>$10.58\\div0.43$'),3],
  [E('2.6^3\\times0.27',2.6**3*0.27,'$2.6^3=17.576$<br>$17.576\\times0.27$'),2]],
 [E('2.1^3+\\frac{\\sqrt{39.69}-2.9}{1.6\\times1.7}',2.1**3+(r(39.69)-2.9)/(1.6*1.7),'$2.1^3=9.261$<br>Top: $\\sqrt{39.69}-2.9=6.3-2.9=3.4$, bottom: $1.6\\times1.7=2.72$<br>$9.261+3.4\\div2.72$'),
  E('\\frac{4.3^2+\\sqrt{5.29}}{4.1-1.15}',(4.3**2+r(5.29))/(4.1-1.15),'Top: $4.3^2+\\sqrt{5.29}=18.49+2.3=20.79$<br>Bottom: $4.1-1.15=2.95$<br>$20.79\\div2.95$'),
  E('1.6^3+\\frac{\\sqrt{60.84}-3.1}{2.3\\times1.4}',1.6**3+(r(60.84)-3.1)/(2.3*1.4),'$1.6^3=4.096$<br>Top: $\\sqrt{60.84}-3.1=7.8-3.1=4.7$, bottom: $2.3\\times1.4=3.22$<br>$4.096+4.7\\div3.22$')]]);
const sv=1.4**3+(r(37.21)-2.8)/(1.6*1.9);safe(sv,3);
const shadowExam={question:'(a) Work out the value of $\\displaystyle 1.4^3+\\frac{\\sqrt{37.21}-2.8}{1.6\\times1.9}$<br>Write down all the numbers on your calculator display.<br><br>(b) Write your answer to part (a) correct to $3$ significant figures.',
 parts:[dispAns('(a) Display',sv),num('(b) 3 s.f.',sf(sv,3))],marks:3,workedAnswer:`(a) $1.4^3=2.744$<br>Top: $\\sqrt{37.21}-2.8=6.1-2.8=3.3$, bottom: $1.6\\times1.9=3.04$<br>Display: $\\mathbf{${disp(sv)}}$<br>(b) $\\mathbf{${sfs(sv,3)}}$`};
process.stdout.write(JSON.stringify({also:['21b'],title:'Using a calculator and significant figures',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
