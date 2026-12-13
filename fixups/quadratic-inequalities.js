// Upgrade: Paper 1H Q21, solving quadratic inequalities. node quadratic-inequalities.js > exam4-q21-quadratic-inequalities.json
// numbers are kept as fractions [n, d]
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const F=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return [n/g,d/g]};
const val=([n,d])=>n/d;
const ftx=([n,d])=>d===1?String(n):`${n<0?'-':''}\\frac{${Math.abs(n)}}{${d}}`;
const fans=([n,d])=>d===1?String(n):`${n}/${d}`;
const frac=(label,f)=>({type:'frac',label,unit:'',answer:fans(f)});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const sym={'>':'\\gt ','<':'\\lt ','>=':'\\ge ','<=':'\\le '};   // \lt and \gt, never raw < > (they break the page)
// a quadratic (px + q)(rx + s) with roots -q/p and -s/r
const poly=(p,q,r,s)=>[p*r,p*s+q*r,q*s];
const ptx=([a,b,c])=>`${a===1?'':a}x^2${b?(b>0?'+':'-')+(Math.abs(b)===1?'':Math.abs(b))+'x':''}${c?(c>0?'+':'-')+Math.abs(c):''}`;
const lin=(p,q)=>`${p===1?'':p}x${q>0?'+':'-'}${Math.abs(q)}`;
const roots=(p,q,r,s)=>[F(-q,p),F(-s,r)].sort((a,b)=>val(a)-val(b));
// the solution set of "quadratic op 0" (positive x² term): outside the roots for > / >=, between for < / <=
const sol=([lo,hi],op)=>op[0]==='>'?{out:true,lo,hi,op}:{out:false,lo,hi,op};
const stx=S=>{const s=sym[S.op.length>1?S.op[0]+'=':S.op];if(S.out){const a=S.op.length>1?'\\le ':'\\lt ',b=S.op.length>1?'\\ge ':'\\gt ';return `x${a}${ftx(S.lo)}\\ \\text{or}\\ x${b}${ftx(S.hi)}`}
 const a=S.op.length>1?'\\le ':'\\lt ';return `${ftx(S.lo)}${a}x${a}${ftx(S.hi)}`};
const opt=S=>'$'+stx(S)+'$';
// four options: the right one and three common mistakes
function choices(S,extra){const flip=Object.assign({},S,{out:!S.out}),strict=S.op.length>1?Object.assign({},S,{op:S.op[0]}):Object.assign({},S,{op:S.op+'='});
 const L=[opt(S),opt(flip),opt(strict)].concat(extra||[]);return [...new Set(L)].slice(0,4)}
const ch=(opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label:'Which is the solution? Look at each, then choose',options:o,answer:pos}};
const sketch=S=>S.out?`The graph is a ∪ shape. It is above the $x$-axis <b>outside</b> the roots`:`The graph is a ∪ shape. It is below the $x$-axis <b>between</b> the roots`;
const S1='Find the critical values',S2='Inequalities with x²',S3='Quadratic inequalities',S4='When x² has a number in front',S5='Exam-style: both inequalities';
function build(D){const qs=[];
 D[0].forEach(([p,q,r,s],k)=>{const P=poly(p,q,r,s),[a,b]=roots(p,q,r,s);qs.push(Q(S1,k+1,`Solve $${ptx(P)}=0$`,[frac('Smaller $x$ =',a),frac('Larger $x$ =',b)],[['M','M1',`for $(${lin(p,q)})(${lin(r,s)})$`,''],['A','A1',`$${ftx(a)}$ and $${ftx(b)}$`,'']],2,
  `Factorise: $${ptx(P)}=(${lin(p,q)})(${lin(r,s)})$<br>So $x=\\mathbf{${ftx(a)}}$ or $x=\\mathbf{${ftx(b)}}$`))});
 D[1].forEach(([n,op,pos],k)=>{const S=sol([F(-n),F(n)],op);qs.push(Q(S2,k+1,`Solve $x^2${sym[op]}${n*n}$`,[ch(choices(S,[`$x${sym[op]}${n}$`]),pos)],[['M','M1',`for the critical values $\\pm${n}$`,''],['A','A1',`$${stx(S)}$`,'']],2,
  `$x^2=${n*n}$ when $x=-${n}$ or $x=${n}$<br>${S.out?`$x^2$ is bigger than $${n*n}$ when $x$ is further from $0$ than $${n}$`:`$x^2$ is smaller than $${n*n}$ when $x$ is between $-${n}$ and $${n}$`}<br>So $\\mathbf{${stx(S)}}$<br>(A common mistake is just $x${sym[op]}${n}$, which misses the negative values.)`))});
 [[D[2],S3],[D[3],S4]].forEach(([L,SET])=>L.forEach(([p,q,r,s,op,pos],k)=>{const P=poly(p,q,r,s),R=roots(p,q,r,s),S=sol(R,op);
  qs.push(Q(SET,k+1,`Solve $${ptx(P)}${sym[op]}0$<br>First find the critical values, then choose the solution.`,[frac('Smaller critical value',R[0]),frac('Larger critical value',R[1]),ch(choices(S,[opt(Object.assign({},S,{lo:F(-R[0][0],R[0][1]),hi:F(-R[1][0],R[1][1])}))]),pos)],
   [['M','M1',`for $(${lin(p,q)})(${lin(r,s)})$ or critical values $${ftx(R[0])}$ and $${ftx(R[1])}$`,''],['M','M1','for choosing the correct region','e.g. from a sketch'],['A','A1',`$${stx(S)}$`,'']],3,
   `Factorise: $(${lin(p,q)})(${lin(r,s)})=0$ gives $x=${ftx(R[0])}$ or $x=${ftx(R[1])}$<br>${sketch(S)}<br>So $\\mathbf{${stx(S)}}$`))}));
 D[4].forEach(([[p,q,r,s,op],n,op2,pos],k)=>{const P=poly(p,q,r,s),R=roots(p,q,r,s),A=sol(R,op),B=sol([F(-n),F(n)],op2);
  // intersect the two solution sets (numerically, then express)
  const both=x=>{const inA=A.out?(x<val(A.lo)||x>val(A.hi)):(x>val(A.lo)&&x<val(A.hi)),inB=B.out?(x<-n||x>n):(x>-n&&x<n);return inA&&inB};
  const pts=[val(A.lo),val(A.hi),-n,n].sort((a,b)=>a-b),fr=[A.lo,A.hi,F(-n),F(n)].sort((a,b)=>val(a)-val(b));
  let ans;if(A.out&&B.out)ans={out:true,lo:fr[0],hi:fr[3],op:'>'};else if(!A.out&&!B.out)ans={out:false,lo:fr[1],hi:fr[2],op:'<'};else throw new Error('mixed');
  [-100,(pts[0]+pts[1])/2,(pts[1]+pts[2])/2,(pts[2]+pts[3])/2,100].forEach(x=>{const inAns=ans.out?(x<val(ans.lo)||x>val(ans.hi)):(x>val(ans.lo)&&x<val(ans.hi));if(inAns!==both(x))throw new Error('check '+k)});
  const wrong=[...new Set([opt(A),opt(B),opt(Object.assign({},ans,{out:!ans.out})),opt({out:ans.out,lo:fr[1],hi:fr[2],op:ans.op}),opt({out:ans.out,lo:fr[0],hi:fr[3],op:ans.op})])].filter(o=>o!==opt(ans)).slice(0,3);
  qs.push(Q(S5,k+1,`Find algebraically the set of values of $x$ for which<br>$${ptx(P)}${sym[op]}0\\quad\\text{and}\\quad x^2${sym[op2]}${n*n}$`,[frac(`Critical values of the first: smaller`,R[0]),frac('larger',R[1]),ch([opt(ans)].concat(wrong),pos)],
   [['M','M1',`for the critical values $${ftx(R[0])}$ and $${ftx(R[1])}$`,''],['M','M1',`for $${stx(A)}$`,''],['M','M1',`for $${stx(B)}$`,''],['A','A1',`$${stx(ans)}$`,'']],4,
   `First: $(${lin(p,q)})(${lin(r,s)})${sym[op]}0$ gives $${stx(A)}$<br>Second: $x^2${sym[op2]}${n*n}$ gives $${stx(B)}$<br>Both must be true. On a number line, keep only the parts covered by both:<br>$\\mathbf{${stx(ans)}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[[1,3,1,-4],[1,5,1,-2],[2,-1,1,3]],[[5,'<',1],[7,'>',2],[4,'<=',0]],[[1,3,1,-4,'<',2],[1,5,1,-3,'>',0],[1,-2,1,-5,'<=',3]],[[2,-1,1,3,'>',1],[3,2,1,-4,'<',3],[2,5,1,-3,'>=',0]],
 [[[1,6,1,-2,'>'],4,'>',2],[[2,-1,1,4,'<'],2,'<',0],[[3,-2,1,5,'>'],4,'>',3]]]);
const exam={parts:[frac('Critical values of the first: smaller',F(-8)),frac('larger',F(3,4)),ch(['$x\\lt -8\\ \\text{or}\\ x\\gt 6$','$x\\lt -8\\ \\text{or}\\ x\\gt \\frac{3}{4}$','$x\\lt -6\\ \\text{or}\\ x\\gt 6$','$-8\\lt x\\lt 6$'],1)],marks:4,
 ms:[['M','M1','for $(4x-3)(x+8)$ or critical values $-8$ and $\\frac34$','accept $=$ for this mark'],['M','M1','for $x\\lt -8$ and $x\\gt \\frac34$',''],['M','M1','for $x\\lt -6$ and $x\\gt 6$',''],['A','A1','$x\\lt -8,\\ x\\gt 6$','cao']],
 workedAnswer:'First: $(4x-3)(x+8)\\gt 0$ gives $x\\lt -8$ or $x\\gt \\frac34$<br>Second: $x^2\\gt 36$ gives $x\\lt -6$ or $x\\gt 6$<br>Both true: $\\mathbf{x\\lt -8}$ or $\\mathbf{x\\gt 6}$'};
const shadowQs=build([[[1,2,1,-5],[1,6,1,-3],[3,-1,1,2]],[[6,'<',2],[9,'>',0],[3,'<=',1]],[[1,2,1,-6,'<',0],[1,4,1,-2,'>',3],[1,-3,1,-4,'<=',1]],[[2,-3,1,2,'>',2],[3,1,1,-5,'<',0],[2,3,1,-4,'>=',3]],
 [[[1,3,1,-6,'>'],4,'>',1],[[2,-3,1,3,'<'],2,'<',3],[[3,-1,1,7,'>'],5,'>',0]]]);
const shadowExam={question:'Find algebraically the set of values of $x$ for which<br>$3x^2+22x-16\\gt 0\\quad\\text{and}\\quad x^2\\gt 49$',parts:[frac('Critical values of the first: smaller',F(-8)),frac('larger',F(2,3)),ch(['$x\\lt -8\\ \\text{or}\\ x\\gt 7$','$x\\lt -8\\ \\text{or}\\ x\\gt \\frac23$','$x\\lt -7\\ \\text{or}\\ x\\gt 7$','$-8\\lt x\\lt 7$'],2)],marks:4,
 workedAnswer:'$(3x-2)(x+8)\\gt 0$: $x\\lt -8$ or $x\\gt \\frac23$<br>$x^2\\gt 49$: $x\\lt -7$ or $x\\gt 7$<br>Both: $\\mathbf{x\\lt -8}$ or $\\mathbf{x\\gt 7}$'};
process.stdout.write(JSON.stringify({title:'Quadratic inequalities',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
