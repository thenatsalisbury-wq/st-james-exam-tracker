// Upgrade: Paper 2H Q14, solving quadratic equations with the formula. node quadratic-formula.js > exam5-q14-quadratic-formula.json
const f=x=>String(+(+x).toPrecision(10));
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const sf=(v,n)=>+v.toPrecision(n);
// accept the 3 s.f. answer, or the 4 s.f. value (rounded either way), like the mark scheme ranges
const r3=(label,v)=>{const a=sf(v,3),lo=Math.min(a,sf(v,4)),hi=Math.max(a,sf(v,4));return {type:'num',label,unit:'',answer:a,min:Math.min(lo,a),max:Math.max(hi,a),show:String(a)}};
const r2dp=(label,v)=>{const a=+v.toFixed(2);return {type:'num',label,unit:'',answer:a,min:Math.min(a,+v.toFixed(3)),max:Math.max(a,+v.toFixed(3)),show:a.toFixed(2)}};
const t=(a,b,c)=>`${a===1?'':a===-1?'-':a}x^2${b===0?'':b===1?'+x':b===-1?'-x':(b>0?'+':'')+b+'x'}${c===0?'':(c>0?'+':'')+c}`;
const br=v=>v<0?`(${v})`:v;
const roots=(a,b,c)=>{const D=b*b-4*a*c;return [(-b-Math.sqrt(D))/(2*a),(-b+Math.sqrt(D))/(2*a)].sort((p,q)=>p-q)};
const formulaWork=(a,b,c,dp)=>{const D=b*b-4*a*c,r=roots(a,b,c),R=v=>dp?(+v.toFixed(2)).toFixed(2):String(sf(v,3));
 return `$a=${a}$, $b=${b}$, $c=${c}$<br>$x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}=\\dfrac{-${br(b)}\\pm\\sqrt{${br(b)}^2-4\\times${a}\\times${br(c)}}}{2\\times${a}}=\\dfrac{${-b}\\pm\\sqrt{${D}}}{${2*a}}$<br>$x=\\mathbf{${R(r[1])}}$ or $x=\\mathbf{${R(r[0])}}$`};
const S1='Getting the equation equal to 0',S2='Working out b² − 4ac',S3='Using the formula',S4='Rearrange, then use the formula',S5='Exam-style: give your answers to 3 s.f.';
function build(D){const qs=[];
 D[0].forEach(([lhs,rhs,a,b,c],i)=>qs.push(Q(S1,i+1,`Rearrange $${lhs}=${rhs}$ into the form $ax^2+bx+c=0$ where $a$ is positive.<br>Write down the values of $a$, $b$ and $c$.`,[num('$a$ =',a),num('$b$ =',b),num('$c$ =',c)],[['B','B1',`$${t(a,b,c)}=0$`,'oe']],1,
  `Move every term to the side with the $x^2$ term:<br>$${t(a,b,c)}=0$<br>So $a=\\mathbf{${a}}$, $b=\\mathbf{${b}}$, $c=\\mathbf{${c}}$<br><span style="color:#b71c1c">A term changes sign when it moves to the other side</span>`)));
 D[1].forEach(([a,b,c],i)=>{const D_=b*b-4*a*c;qs.push(Q(S2,i+1,`For the equation $${t(a,b,c)}=0$, work out the value of $b^2-4ac$`,[num('$b^2-4ac$ =',D_)],[['M','M1',`for $${br(b)}^2-4\\times${a}\\times${br(c)}$`,''],['A','A1',`$${D_}$`,'']],2,
  `$b^2-4ac=${br(b)}^2-4\\times${a}\\times${br(c)}=${b*b}${-4*a*c>=0?'+':''}${-4*a*c}=\\mathbf{${D_}}$`+(c<0?'<br><span style="color:#b71c1c">$c$ is negative, so $-4ac$ is positive</span>':'')))});
 D[2].forEach(([a,b,c],i)=>{const r=roots(a,b,c);qs.push(Q(S3,i+1,`Solve $${t(a,b,c)}=0$<br>Give your solutions correct to $2$ decimal places.`,[r2dp('Larger solution $x$ =',r[1]),r2dp('Smaller solution $x$ =',r[0])],
  [['M','M1','for correct substitution into the formula','condone one sign error'],['M','M1',`for $\\frac{${-b}\\pm\\sqrt{${b*b-4*a*c}}}{${2*a}}$`,''],['A','A1',`$${r[1].toFixed(2)}$ and $${r[0].toFixed(2)}$`,'']],3,formulaWork(a,b,c,1)))});
 D[3].forEach(([lhs,rhs,a,b,c],i)=>{const r=roots(a,b,c);qs.push(Q(S4,i+1,`Solve $${lhs}=${rhs}$<br>Give your solutions correct to $2$ decimal places.`,[r2dp('Larger solution $x$ =',r[1]),r2dp('Smaller solution $x$ =',r[0])],
  [['M','M1',`for rearranging to $${t(a,b,c)}=0$`,'oe'],['M','M1','for correct substitution into the formula',''],['A','A1',`$${r[1].toFixed(2)}$ and $${r[0].toFixed(2)}$`,'']],3,`First rearrange: $${t(a,b,c)}=0$<br>`+formulaWork(a,b,c,1)))});
 D[4].forEach(([lhs,rhs,a,b,c],i)=>{const r=roots(a,b,c);qs.push(Q(S5,i+1,`Solve $${lhs}=${rhs}$<br>Give your solutions correct to $3$ significant figures.`,[r3('Larger solution $x$ =',r[1]),r3('Smaller solution $x$ =',r[0])],
  [['M','M1',`for rearranging to $${t(a,b,c)}=0$`,'oe'],['M','M1','for correct substitution into the formula','condone one sign error'],['A','A1',`$${sf(r[1],3)}$ and $${sf(r[0],3)}$`,'']],3,`First rearrange: $${t(a,b,c)}=0$<br>`+formulaWork(a,b,c,0)))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([
 [['3x^2','5-2x',3,2,-5],['2x^2+7','6x',2,-6,7],['x^2','4x+9',1,-4,-9]],
 [[1,5,2],[2,-3,-4],[3,1,-6]],
 [[1,5,2],[2,-3,-4],[1,-6,4]],
 [['x^2','3x+5',1,-3,-5],['2x^2+x','7',2,1,-7],['3x^2','2-5x',3,5,-2]],
 [['5x^2','7-4x',5,4,-7],['3x^2+2','9x',3,-9,2],['2x^2','6-5x',2,5,-6]]]);
const exam={parts:[{type:'num',label:'Larger solution $x$ =',unit:'',answer:1.09,min:1.08,max:1.1,show:'1.09'},{type:'num',label:'Smaller solution $x$ =',unit:'',answer:-1.84,min:-1.84,max:-1.8,show:'−1.84'}],marks:3,
 ms:[['M','M1','for rearranging to $4x^2+3x-8\\ (=0)$','oe'],['M','M1','for $\\frac{-3\\pm\\sqrt{3^2-4\\times4\\times(-8)}}{2\\times4}$','or $\\frac{-3\\pm\\sqrt{137}}{8}$; condone one sign error'],['A','A1','$1.08$ to $1.1$ and $-1.8$ to $-1.84$','']],
 workedAnswer:'First rearrange: $4x^2+3x-8=0$<br>'+formulaWork(4,3,-8,0)};
const shadowQs=build([
 [['2x^2','3-7x',2,7,-3],['4x^2+1','5x',4,-5,1],['x^2','6x+2',1,-6,-2]],
 [[1,7,3],[3,-2,-5],[2,1,-4]],
 [[1,7,3],[3,-2,-5],[1,-5,3]],
 [['x^2','5x+2',1,-5,-2],['3x^2+x','5',3,1,-5],['2x^2','3-6x',2,6,-3]],
 [['3x^2','5-4x',3,4,-5],['2x^2+3','8x',2,-8,3],['5x^2','2-6x',5,6,-2]]]);
const sr=roots(3,2,-7);
const shadowExam={question:'Solve $\\quad 3x^2=7-2x$<br>Give your solutions correct to $3$ significant figures.',parts:[r3('Larger solution $x$ =',sr[1]),r3('Smaller solution $x$ =',sr[0])],marks:3,workedAnswer:'First rearrange: $3x^2+2x-7=0$<br>'+formulaWork(3,2,-7,0)};
process.stdout.write(JSON.stringify({title:'The quadratic formula',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
