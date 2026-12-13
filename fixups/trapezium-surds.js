// Upgrade: Paper 1H Q20, area of a trapezium with surds. node trapezium-surds.js > exam4-q20-trapezium-surds.json
// A surd expression p + q√r is written [p, q, r]
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
const ab=(a,b)=>[num('$a$ =',a),num('$b$ =',b)];
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const tx=([p,q,r])=>{const s=q===0?'':(q===1?'':q===-1?'-':q)+`\\sqrt{${r}}`;if(!p)return s||'0';return q===0?String(p):`${p}${q>0?'+':''}${s}`};
const txt=([p,q,r],raw)=>{const rt=raw||r;const s=(Math.abs(q)===1?'':Math.abs(q))+'√'+rt;if(!p)return (q<0?'−':'')+s;return `${p} ${q<0?'−':'+'} ${s}`};
const S1='Simplifying surds',S2='Adding and subtracting surds',S3='Expanding brackets with surds',S4='Area of a trapezium with surds',S5='Exam-style: give the area as a + b√k';
// trapezium drawing, like the exam: top side, bottom side, height dashed from the top-left corner
function trap(top,bot,h){const W=330,H=170,A=[30,135],D=[300,135],B=[95,35],C=[205,35],R=x=>Math.round(x);
 const T=(x,y,t,a)=>`<text x="${R(x)}" y="${R(y)}" text-anchor="${a||'middle'}" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="14" fill="#111" stroke="white" stroke-width="3" paint-order="stroke">${t}</text>`;
 return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;margin:0 auto 6px;max-width:100%"><polygon points="${A} ${B} ${C} ${D}" fill="#f0f4ff" stroke="#111" stroke-width="1.7"/>`+
  `<line x1="${B[0]}" y1="${B[1]}" x2="${B[0]}" y2="${A[1]}" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/><polyline points="${B[0]},${A[1]-9} ${B[0]+9},${A[1]-9} ${B[0]+9},${A[1]}" fill="none" stroke="#111" stroke-width="1.2"/><polyline points="${B[0]},${B[1]+9} ${B[0]+9},${B[1]+9} ${B[0]+9},${B[1]}" fill="none" stroke="#111" stroke-width="1.2"/>`+
  T((B[0]+C[0])/2,B[1]-13,`(${top}) cm`)+T((A[0]+D[0])/2,A[1]+17,`(${bot}) cm`)+T(B[0]+12,(A[1]+B[1])/2,/[+−-]/.test(h)?`(${h}) cm`:`${h} cm`,'start')+T(A[0]-8,A[1]+4,'A','end')+T(B[0]-6,B[1]-8,'B','end')+T(C[0]+6,C[1]-8,'C','start')+T(D[0]+8,D[1]+4,'D','start')+'</svg>'}
// multiply (a + b√r)(c + d√r)
const mul=([a,b,r],[c,d])=>[a*c+b*d*r,a*d+b*c,r];
function build(D){const qs=[];
 D[0].forEach(([n,r],k)=>{const kk=Math.round(Math.sqrt(n/r));qs.push(Q(S1,k+1,`Write $\\sqrt{${n}}$ in the form $k\\sqrt{${r}}$, where $k$ is an integer.`,[num('$k$ =',kk)],[['B','B1',`$${kk}\\sqrt{${r}}$`,'']],1,
  `Find a square number that goes into $${n}$: $${n}=${kk*kk}\\times${r}$<br>$\\sqrt{${n}}=\\sqrt{${kk*kk}}\\times\\sqrt{${r}}=\\mathbf{${kk}\\sqrt{${r}}}$`))});
 D[1].forEach(([x,y,note],k)=>{const s=[x[0]+y[0],x[1]+y[1],x[2]];qs.push(Q(S2,k+1,`Simplify $${note?tx(x)+'+'+note:'('+tx(x)+')+('+tx(y)+')'}$<br>Give your answer in the form $a+b\\sqrt{${x[2]}}$`,ab(s[0],s[1]),[['M','M1','for adding the whole numbers and the surds separately',''],['A','A1',`$${tx(s)}$`,'']],2,
  `${note?`First simplify: $${note}=${tx(y)}$<br>`:''}Add the whole numbers: $${x[0]}+${y[0]}=${s[0]}$<br>Add the surds: $${x[1]}\\sqrt{${x[2]}}+${y[1]<0?'('+y[1]+')':y[1]}\\sqrt{${x[2]}}=${s[1]}\\sqrt{${x[2]}}$<br>Answer: $\\mathbf{${tx(s)}}$`))});
 D[2].forEach(([x,y],k)=>{const r=x[2],p=mul(x,y);qs.push(Q(S3,k+1,`Expand and simplify $(${tx(x)})(${tx(y)})$<br>Give your answer in the form $a+b\\sqrt{${r}}$`,ab(p[0],p[1]),[['M','M1','for 4 terms with at least 3 correct',''],['A','A1',`$${tx(p)}$`,'']],2,
  `$${x[0]}\\times${y[0]}=${x[0]*y[0]}$, $\\ ${x[0]}\\times${tx([0,y[1],r])}=${tx([0,x[0]*y[1],r])}$, $\\ ${tx([0,x[1],r])}\\times${y[0]}=${tx([0,x[1]*y[0],r])}$, $\\ ${tx([0,x[1],r])}\\times${tx([0,y[1],r])}=${x[1]*y[1]*r}$<br>Collect: $\\mathbf{${tx(p)}}$`))});
 D[3].forEach(([t,b,h],k)=>{const r=t[2],s=[t[0]+b[0],t[1]+b[1],r],half=[s[0]/2,s[1]/2,r],A=mul(half,h);
  qs.push(Q(S4,k+1,trap(txt(t),txt(b),h[1]?txt(h):String(h[0]))+`The diagram shows a trapezium. Work out its area.<br>Give your answer in the form $a+b\\sqrt{${r}}$`,ab(A[0],A[1]),[['M','M1',`for adding the parallel sides $(${tx(s)})$`,''],['M','M1',`for $\\frac12(${tx(s)})\\times${h[1]?'('+tx(h)+')':h[0]}$`,''],['A','A1',`$${tx(A)}$`,'']],3,
   `Area $=\\frac12(a+b)h$<br>Parallel sides: $(${tx(t)})+(${tx(b)})=${tx(s)}$<br>Half of it: $${tx(half)}$<br>$(${tx(half)})\\times${h[1]?'('+tx(h)+')':h[0]}=\\mathbf{${tx(A)}}$ cm²`))});
 D[4].forEach(([t,b,h,raw],k)=>{const r=t[2],s=[t[0]+b[0],t[1]+b[1],r],half=[s[0]/2,s[1]/2,r],A=mul(half,h),kk=Math.round(Math.sqrt(raw/r));
  qs.push(Q(S5,k+1,trap(txt(t),txt(b),`${h[0]} − √${raw}`)+`The diagram shows trapezium $ABCD$. Work out the area of the trapezium.<br>Give your answer in the form $a+b\\sqrt{${r}}$ where $a$ and $b$ are integers.`,ab(A[0],A[1]),
   [['B','B1',`for $\\sqrt{${raw}}=${kk}\\sqrt{${r}}$`,''],['P','P1',`for adding the parallel sides $(${tx(s)})$`,''],['P','P1','for multiplying by the height and expanding, 4 terms',''],['P','P1','for completing the process',''],['A','A1',`$${tx(A)}$`,'']],5,
   `Simplify the height: $\\sqrt{${raw}}=${kk}\\sqrt{${r}}$, so the height is $${tx(h)}$<br>Parallel sides: $(${tx(t)})+(${tx(b)})=${tx(s)}$, half is $${tx(half)}$<br>$(${tx(half)})(${tx(h)})=\\mathbf{${tx(A)}}$ cm²`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[[27,3],[50,2],[48,3]],[[[2,3,5],[4,-1,5]],[[7,-2,2],[1,5,2]],[[3,0,3],[1,3,3],'\\sqrt{12}+1+\\sqrt{3}']],[[[2,1,3],[3,1,3]],[[4,1,2],[1,-1,2]],[[3,-1,5],[2,1,5]]],
 [[[2,1,3],[4,1,3],[2,0,3]],[[1,1,5],[3,1,5],[0,1,5]],[[3,2,2],[5,-2,2],[2,1,2]]],
 [[[3,-1,3],[5,3,3],[4,-2,3],12],[[2,1,2],[6,3,2],[5,-2,2],8],[[1,1,5],[7,1,5],[6,-2,5],20]]]);
const exam={parts:ab(6,7),marks:5,ms:[['B','B1','for $\\sqrt{27}=3\\sqrt3$','at any stage'],['P','P1','for adding the parallel sides, $(5-\\sqrt3)+(1+5\\sqrt3)\\ (=6+4\\sqrt3)$',''],['P','P1','for multiplying by the height and expanding, 4 terms correct','e.g. $(3+2\\sqrt3)(8-3\\sqrt3)=24-9\\sqrt3+16\\sqrt3-18$'],['P','P1','for completing the process',''],['A','A1','$6+7\\sqrt3$','$a=6,\\ b=7$']],
 workedAnswer:'Simplify the height: $\\sqrt{27}=3\\sqrt3$, so the height is $8-3\\sqrt3$<br>Parallel sides: $(5-\\sqrt3)+(1+5\\sqrt3)=6+4\\sqrt3$, half is $3+2\\sqrt3$<br>$(3+2\\sqrt3)(8-3\\sqrt3)=24-9\\sqrt3+16\\sqrt3-18=\\mathbf{6+7\\sqrt3}$ cm²'};
const shadowQs=build([[[12,3],[18,2],[80,5]],[[[4,2,3],[1,-1,3]],[[6,-1,5],[2,3,5]],[[3,0,2],[2,3,2],'\\sqrt{8}+2+\\sqrt{2}']],[[[3,1,2],[2,1,2]],[[5,1,3],[1,-1,3]],[[4,-1,7],[1,1,7]]],
 [[[3,1,2],[5,1,2],[2,0,2]],[[2,1,3],[4,1,3],[0,1,3]],[[1,3,5],[7,-3,5],[3,1,5]]],
 [[[4,-1,2],[6,3,2],[5,-2,2],8],[[3,1,3],[1,3,3],[7,-2,3],12],[[2,1,5],[4,1,5],[5,-2,5],20]]]);
const shadowExam={question:'The diagram shows trapezium $ABCD$.'+trap('4 − √3','2 + 3√3','7 − √12')+'Work out the area of the trapezium.<br>Give your answer in the form $a+b\\sqrt3$ where $a$ and $b$ are integers.',parts:ab(15,1),marks:5,
 workedAnswer:'$\\sqrt{12}=2\\sqrt3$; parallel sides $6+2\\sqrt3$, half $3+\\sqrt3$<br>$(3+\\sqrt3)(7-2\\sqrt3)=21-6\\sqrt3+7\\sqrt3-6=\\mathbf{15+\\sqrt3}$'};
process.stdout.write(JSON.stringify({title:'Area of a trapezium with surds',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
