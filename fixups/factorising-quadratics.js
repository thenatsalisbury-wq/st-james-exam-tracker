// Upgrade: Paper 1F Q24, solving x^2 + bx + c = 0 by factorising. node factorising-quadratics.js > exam1-q24-factorising.json
const eq=(b,c)=>`x^2${b?(b>0?'+':'-')+(Math.abs(b)===1?'':Math.abs(b))+'x':''}${c?(c>0?'+':'-')+Math.abs(c):''}`;
const br=p=>`(x${p>0?'+':'-'}${Math.abs(p)})`;
const num=(label,ans)=>({type:'num',label,unit:'',answer:ans,tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const S1='Two numbers: multiply and add',S2='Factorising into two brackets',S3='Solving from brackets',S4='Solving: positive number at the end',S5='Solving: negative number at the end';
// roots r1<r2 of (x - r1)(x - r2): brackets (x + p)(x + q) with p=-r1, q=-r2
const sol=(p,q)=>[-p,-q].sort((a,b)=>a-b);
function build(V){const qs=[];
 V[0].forEach(([m,s],k)=>{const d=Math.sqrt(s*s-4*m),a=(s-d)/2,b=(s+d)/2;qs.push(Q(S1,k+1,`Find two numbers that multiply to make $${m}$ and add to make $${s}$`,[num('Smaller number',a),num('Larger number',b)],
  [['B','B1',`$${a}$ and $${b}$`,'']],1,`List pairs that multiply to $${m}$ and check which pair adds to $${s}$<br>$${a}\\times${b<0?'('+b+')':b}=${m}$ and $${a}+${b<0?'('+b+')':b}=${s}$: $\\mathbf{${a}}$ and $\\mathbf{${b}}$`))});
 V[1].forEach(([p,q],k)=>{const b=p+q,c=p*q;qs.push(Q(S2,k+1,`Factorise $${eq(b,c)}$`,[{type:'alg',form:'factorised',label:'',unit:'',answer:`${br(p)}${br(q)}`}],
  [['M','M1',`for $(x\\pm${Math.abs(p)})(x\\pm${Math.abs(q)})$`,''],['A','A1',`$${br(p)}${br(q)}$`,'']],2,`Two numbers that multiply to $${c}$ and add to $${b}$: $${p}$ and $${q}$<br>$\\mathbf{${br(p)}${br(q)}}$`))});
 V[2].forEach(([p,q],k)=>{const s=sol(p,q);qs.push(Q(S3,k+1,`Solve $${br(p)}${br(q)}=0$`,[num('Smaller x =',s[0]),num('Larger x =',s[1])],
  [['B','B1',`$${s[0]}$`,''],['B','B1',`$${s[1]}$`,'']],2,`If two brackets multiply to make $0$, one of them must be $0$<br>$x${p>0?'+':'-'}${Math.abs(p)}=0$ gives $x=${-p}$; $\\ x${q>0?'+':'-'}${Math.abs(q)}=0$ gives $x=${-q}$<br>$\\mathbf{x=${s[0]}}$ or $\\mathbf{x=${s[1]}}$`))});
 [[V[3],S4],[V[4],S5]].forEach(([L,S])=>L.forEach(([p,q],k)=>{const b=p+q,c=p*q,s=sol(p,q);qs.push(Q(S,k+1,`Solve $${eq(b,c)}=0$`,[num('Smaller x =',s[0]),num('Larger x =',s[1])],
  [['M','M1',`for $(x\\pm${Math.abs(p)})(x\\pm${Math.abs(q)})$`,''],['M','M1',`for $${br(p)}${br(q)}$`,''],['A','A1',`$${s[0]}$ and $${s[1]}$`,'']],3,
  `Two numbers that multiply to $${c}$ and add to $${b}$: $${p}$ and $${q}$<br>$${br(p)}${br(q)}=0$<br>$\\mathbf{x=${s[0]}}$ or $\\mathbf{x=${s[1]}}$`))}));
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[[12,7],[-10,3],[-18,3]],[[3,4],[5,-2],[-3,-5]],[[3,-5],[-4,-6],[7,1]],[[5,2],[-4,-5],[8,3]],[[5,-3],[4,-7],[10,-2]]]);
const exam={parts:[num('Smaller x =',-12),num('Larger x =',2)],marks:3,
 ms:[['M','M1','for $(x\\pm12)(x\\pm2)$',''],['M','M1','for $(x+12)(x-2)$',''],['A','A1','$-12$ and $2$','']],
 workedAnswer:'Two numbers that multiply to $-24$ and add to $10$: $12$ and $-2$<br>$(x+12)(x-2)=0$<br>$\\mathbf{x=-12}$ or $\\mathbf{x=2}$'};
const shadowQs=build([[[15,8],[-12,4],[-20,1]],[[2,5],[6,-3],[-4,-2]],[[2,-6],[-3,-8],[9,4]],[[6,1],[-3,-7],[9,2]],[[6,-2],[3,-8],[9,-4]]]);
const shadowExam={question:'Solve $x^2+4x-21=0$',parts:[num('Smaller x =',-7),num('Larger x =',3)],marks:3,workedAnswer:'Multiply to $-21$, add to $4$: $7$ and $-3$<br>$(x+7)(x-3)=0$, so $\\mathbf{x=-7}$ or $\\mathbf{x=3}$'};
process.stdout.write(JSON.stringify({title:'Solving quadratics by factorising',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
