// Upgrade: Paper 2F Q20a+b / 2H Q2a+b, expanding double brackets and solving equations with x on both sides. node brackets-equations.js > exam2-q20a-brackets-equations.json
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
const alg=(label,a)=>({type:'alg',form:'expanded',label,unit:'',answer:a,show:a.replace('^2','²').replace(/-/g,'−')});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const sg=v=>v<0?'-'+(-v):'+'+v;          // signed term for TeX
const br=(a)=>`(x${sg(a)})`;
// x^2 + bx + c as text (for the checker) and TeX
function quad(a,b){const B=a+b,C=a*b,t=(B===0?'':B===1?'+x':B===-1?'-x':sg(B)+'x')+(C===0?'':sg(C));return {a:'x^2'+t,t:'x^2'+t}}
// the grid method as a little table
function grid(a,b){const td='border:1.5px solid #333;padding:6px 12px;text-align:center;min-width:42px',hd=td+';background:#f3f5f8;font-weight:bold';
 const m=(p,q)=>{const v=p*q;return v};
 return `<div style="margin:6px 0;overflow-x:auto"><table style="border-collapse:collapse;margin:0 auto;font-size:16px"><tr><td style="${hd}">$\\times$</td><td style="${hd}">$x$</td><td style="${hd}">$${sg(b)}$</td></tr>`+
  `<tr><td style="${hd}">$x$</td><td style="${td}">$x^2$</td><td style="${td}">$${sg(b)}x$</td></tr><tr><td style="${hd}">$${sg(a)}$</td><td style="${td}">$${sg(a)}x$</td><td style="${td}">$${sg(m(a,b))}$</td></tr></table></div>`}
const expandWork=(a,b)=>{const q=quad(a,b);return `Multiply every term in the first bracket by every term in the second:`+grid(a,b)+`$x^2${sg(b)}x${sg(a)}x${sg(a*b)}$<br>Collect the $x$ terms: $${sg(b)}x${sg(a)}x=${a+b===0?'0':sg(a+b)+'x'}$<br>$\\mathbf{${q.t}}$`+(a*b<0?`<br><span style="color:#b71c1c">A positive times a negative is negative: $${sg(a)}\\times${b<0?'('+b+')':sg(b)}=${a*b}$</span>`:'')};
const expandMs=(a,b)=>[['M','M1','for $3$ out of no more than $4$ terms correct with signs','or $4$ correct terms ignoring signs'],['A','A1',`$${quad(a,b).t}$`,'cao']];
// solve p + qx = rx + s  written as `${lhs} = ${rhs}`
function both(L,R){ // L=[k,c] meaning kx + c ; R=[k,c]
 const [k1,c1]=L,[k2,c2]=R,x=(c2-c1)/(k1-k2);return x}
const side=([k,c],first)=>first==='c'?`${c}${k<0?'-':'+'}${Math.abs(k)===1?'':Math.abs(k)}x`:`${k===1?'':k}x${c===0?'':sg(c)}`;
function solveWork(L,R,fL,fR){const [k1,c1]=L,[k2,c2]=R,x=both(L,R);
 if(k2===0){return `$${side(L,fL)}=${c2}$<br>${c1<0?'Add '+(-c1):'Subtract '+c1} on both sides: $${k1}x=${c2-c1}$<br>Divide by $${k1}$: $x=\\mathbf{${x}}$`}
 const big=k2>k1; // move x terms to the side with more x
 const kk=big?k2-k1:k1-k2, cc=big?c1-c2:c2-c1;
 return `${big?`Subtract $${k1}x$ from both sides: $${c1}=${kk}x${sg(c2)}$`:`Subtract $${k2}x$ from both sides: $${kk}x${sg(c1)}=${c2}$`}<br>`+
  `${big?(c2<0?`Add $${-c2}$ to both sides: $${c1-c2}=${kk}x$`:`Subtract $${c2}$ from both sides: $${c1-c2}=${kk}x$`):(c1<0?`Add $${-c1}$ to both sides: $${kk}x=${c2-c1}$`:`Subtract $${c1}$ from both sides: $${kk}x=${c2-c1}$`)}<br>`+
  `Divide by $${kk}$: $x=\\mathbf{${x}}$<br><span style="color:#2e7d32">Check: ${side(L,fL).replace(/x/,'\\times'+x).replace(/^/,'$')}=${k1*x+c1}$ and $${side(R,fR).replace(/x/,'\\times'+x)}=${k2*x+c2}$ ✓</span>`}
const solveMs=x=>[['M','M1','for a correct first step to get the $x$ terms on one side or the numbers on the other',''],['M','M1','for getting to $ax=b$',''],['A','A1',`$x=${x}$`,'oe']];
const S1='Expanding double brackets',S2='Double brackets with negatives',S3='Solving two-step equations',S4='x on both sides',S5='Exam-style: expand, then solve';
const eqTex=(L,R,fL,fR)=>`${side(L,fL)}=${R[0]===0?R[1]:side(R,fR)}`;
function build(D){const qs=[];
 [[S1,D[0]],[S2,D[1]]].forEach(([S,list])=>list.forEach(([a,b],i)=>qs.push(Q(S,i+1,`Expand and simplify<br>$${br(a)}${br(b)}$`,[alg('',quad(a,b).a)],expandMs(a,b),2,expandWork(a,b)))));
 D[2].forEach(([L,c],i)=>{const x=both(L,[0,c]);qs.push(Q(S3,i+1,`Solve<br>$${side(L,'x')}=${c}$`,[num('$x$ =',x)],[['M','M1','for a correct first step',''],['A','A1',`$x=${x}$`,'']],2,solveWork(L,[0,c],'x')))});
 D[3].forEach(([L,R,fL,fR],i)=>{const x=both(L,R);qs.push(Q(S4,i+1,`Solve<br>$${eqTex(L,R,fL,fR)}$`,[num('$x$ =',x)],solveMs(x),3,solveWork(L,R,fL,fR)))});
 D[4].forEach(([a,b,L,R,fL,fR],i)=>{const x=both(L,R);qs.push(Q(S5,i+1,`(a) Expand and simplify<br>$${br(a)}${br(b)}$<br>(b) Solve<br>$${eqTex(L,R,fL,fR)}$`,[alg('(a)',quad(a,b).a),num('(b) $x$ =',x)],
  expandMs(a,b).map(r=>[r[0],r[1],'(a) '+r[2],r[3]]).concat(solveMs(x).map(r=>[r[0],r[1],'(b) '+r[2],r[3]])),5,`(a) ${expandWork(a,b)}<br>(b) ${solveWork(L,R,fL,fR)}`))});
 qs.forEach((q,k)=>q.num=k+1);
 qs.forEach(q=>{q.parts.forEach(p=>{if(p.type==='num'&&!Number.isInteger(p.answer))throw new Error('not whole: '+q.question)})});return qs}
const qs=build([
 [[3,5],[2,7],[4,1]],
 [[5,-3],[-4,2],[-6,-3]],
 [[[3,5],20],[[4,-7],25],[[5,12],-3]],
 [[[5,3],[2,18],'x','x'],[[7,-4],[3,32],'x','x'],[[3,26],[8,-4],'c','x']],
 [[4,-9,[3,18],[8,-12],'c','x'],[-7,3,[2,30],[7,-10],'c','x'],[5,-11,[5,15],[9,-21],'c','x']]]);
const exam={parts:[alg('(a)','x^2-2x-48'),num('(b) $x$ =',7)],marks:5,
 ms:[['M','M1','(a) for $3$ out of no more than $4$ terms correct with signs','eg $x^2-8x+6x-48$'],['A','A1','(a) $x^2-2x-48$','cao'],['M','M1','(b) for a correct first step','eg $22=5x-13$'],['M','M1','(b) for $35=5x$','or $5x=35$'],['A','A1','(b) $x=7$','oe']],
 workedAnswer:'(a) '+expandWork(6,-8)+'<br>(b) '+solveWork([4,22],[9,-13],'c','x')};
const shadowQs=build([
 [[2,6],[5,4],[3,3]],
 [[7,-2],[-5,3],[-4,-5]],
 [[[4,9],29],[[6,-5],31],[[3,14],-1]],
 [[[6,2],[3,20],'x','x'],[[8,-6],[5,15],'x','x'],[[2,33],[7,-2],'c','x']],
 [[3,-10,[4,20],[9,-15],'c','x'],[-8,2,[3,27],[8,-13],'c','x'],[6,-9,[2,40],[7,-5],'c','x']]]);
const shadowExam={question:'(a) Expand and simplify<br>$(x+7)(x-5)$<br><br>(b) Solve<br>$26+3x=8x-14$',parts:[alg('(a)',quad(7,-5).a),num('(b) $x$ =',both([3,26],[8,-14]))],marks:5,workedAnswer:'(a) '+expandWork(7,-5)+'<br>(b) '+solveWork([3,26],[8,-14],'c','x')};
process.stdout.write(JSON.stringify({also:['20b'],title:'Expanding brackets and solving equations',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
