// Upgrade: Paper 2H Q20a+b, composite and inverse functions. node functions.js > exam5-q20a-functions.json
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
const alg=(label,a)=>({type:'alg',label,unit:'',answer:a});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const br=v=>v<0?`(${v})`:String(v);
// a function: tex for f(x), js evaluator, and tex with x replaced by a value
const F=(tex,fn,sub)=>({tex,fn,sub});
const lin=(a,b)=>F(`${a===1?'':a}x${b<0?b:'+'+b}`,x=>a*x+b,v=>`${a}\\times${br(v)}${b<0?b:'+'+b}`);
const sq=(c)=>F(`x^2${c<0?c:'+'+c}`,x=>x*x+c,v=>`${br(v)}^2${c<0?c:'+'+c}`);
const frac=(p,q,r,sign)=>F(sign<0?`\\frac{${p}-${q===1?'':q}x}{${r}}`:`\\frac{x${p<0?p:'+'+p}}{${r}}`,sign<0?x=>(p-q*x)/r:x=>(x+p)/r,sign<0?v=>`\\frac{${p}-${q}\\times${br(v)}}{${r}}`:v=>`\\frac{${br(v)}${p<0?p:'+'+p}}{${r}}`);
const cube=(a,b)=>F(`(${a===1?'':a}x${b<0?b:'+'+b})^3`,x=>Math.pow(a*x+b,3),v=>`(${a}\\times${br(v)}${b<0?b:'+'+b})^3`);
const S1='Working out a function',S2='Composite functions',S3='Finding the inverse function',S4='Using an inverse function',S5='Exam-style: gf and the inverse';
function build(D){const qs=[];
 D[0].forEach(([name,fx,v],i)=>{const a=fx.fn(v);qs.push(Q(S1,i+1,`$${name}(x)=${fx.tex}$<br>Find $${name}(${v})$`,[num(`$${name}(${v})$ =`,a)],[['B','B1',`$${a}$`,'']],1,`Put $x=${v}$ in place of $x$: $${fx.sub(v)}=\\mathbf{${a}}$`))});
 D[1].forEach(([f,g,order,v],i)=>{const first=order==='fg'?g:f,second=order==='fg'?f:g,n1=order==='fg'?'g':'f',n2=order==='fg'?'f':'g',m=first.fn(v),a=second.fn(m);
  qs.push(Q(S2,i+1,`$\\mathrm{f}(x)=${f.tex}$<br>$\\mathrm{g}(x)=${g.tex}$<br>Find $\\mathrm{${order}}(${v})$`,[num(`$\\mathrm{${order}}(${v})$ =`,a)],[['M','M1',`for $\\mathrm{${n1}}(${v})=${m}$`,''],['A','A1',`$${a}$`,'cao']],2,
   `Work from the inside out: do $\\mathrm{${n1}}$ first, then $\\mathrm{${n2}}$<br>$\\mathrm{${n1}}(${v})=${first.sub(v)}=${m}$<br>$\\mathrm{${n2}}(${m})=${second.sub(m)}=\\mathbf{${a}}$<br><span style="color:#b71c1c">$\\mathrm{${order}}(x)$ means $\\mathrm{${n2}}(\\mathrm{${n1}}(x))$: the letter next to the $x$ goes first</span>`))});
 D[2].forEach(([fx,inv,invTex,steps],i)=>qs.push(Q(S3,i+1,`$\\mathrm{f}(x)=${fx.tex}$<br>Find $\\mathrm{f}^{-1}(x)$`,[alg('$\\mathrm{f}^{-1}(x)$ =',inv,invTex)],[['M','M1','for $x=$ the function of $y$, or a correct first step to rearrange',''],['A','A1',`$${invTex}$`,'oe']],2,
  `Write $y=${fx.tex}$ and make $x$ the subject:<br>${steps}<br>So $\\mathrm{f}^{-1}(x)=\\mathbf{${invTex}}$`)));
 D[3].forEach(([name,fx,v,ans,steps],i)=>qs.push(Q(S4,i+1,`$\\mathrm{${name}}(x)=${fx.tex}$<br>Find $\\mathrm{${name}}^{-1}(${v})$`,[num(`$\\mathrm{${name}}^{-1}(${v})$ =`,ans)],[['M','M1',`for $${fx.tex}=${v}$`,'or a correct inverse function'],['A','A1',`$${ans}$`,'cao']],2,
  `$\\mathrm{${name}}^{-1}(${v})$ is the input that gives $${v}$<br>Solve $${fx.tex}=${v}$<br>${steps}<br>Check: $\\mathrm{${name}}(${ans})=${fx.fn(ans)}$ ✓`)));
 D[4].forEach(([f,g,v,w,steps],i)=>{const m=f.fn(v),a=g.fn(m),x=Math.round(Math.cbrt(w));
  const inv=(Math.cbrt(w)-g.b)/g.a;
  qs.push(Q(S5,i+1,`The functions f and g are such that<br>$\\mathrm{f}(x)=${f.tex}$<br>$\\mathrm{g}(x)=${g.tex}$<br>(a) Find $\\mathrm{gf}(${v})$<br>(b) Find $\\mathrm{g}^{-1}(${w})$`,[num(`(a) $\\mathrm{gf}(${v})$ =`,a),num(`(b) $\\mathrm{g}^{-1}(${w})$ =`,inv)],
   [['M','M1',`(a) for $\\mathrm{f}(${v})=${m}$ and an intention to find $\\mathrm{g}(${m})$`,''],['A','A1',`(a) $${a}$`,'cao'],['M','M1',`(b) for $${g.tex}=${w}$`,'or a correct inverse'],['M','M1',`(b) for $${g.a}x${g.b<0?g.b:'+'+g.b}=${x}$`,''],['A','A1',`(b) $${inv}$`,'cao']],5,
   `(a) $\\mathrm{f}(${v})=${f.sub(v)}=${m}$<br>$\\mathrm{g}(${m})=${g.sub(m)}=\\mathbf{${a}}$<br>(b) Solve $${g.tex}=${w}$<br>Cube root: $${g.a}x${g.b<0?g.b:'+'+g.b}=${x}$<br>$${g.a}x=${x-g.b}$, $x=\\mathbf{${inv}}$`))});
 qs.forEach((q,k)=>q.num=k+1);
 qs.forEach(q=>q.parts.forEach(p=>{if(p.type==='num'&&!Number.isInteger(p.answer))throw new Error('not whole: '+q.question)}));return qs}
const G=(a,b)=>Object.assign(cube(a,b),{a,b});
const qs=build([
 [['\\mathrm{f}',lin(3,-2),4],['\\mathrm{g}',sq(-5),-3],['\\mathrm{h}',frac(10,1,4,-1),-2]],
 [[lin(2,1),sq(0),'fg',3],[lin(2,1),sq(0),'gf',3],[frac(5,0,2,1),lin(3,-4),'gf',1]],
 [[lin(3,5),'(x-5)/3','\\frac{x-5}{3}','$y=3x+5$<br>$y-5=3x$<br>$x=\\frac{y-5}{3}$'],[frac(-4,0,2,1),'2x+4','2x+4','$y=\\frac{x-4}{2}$<br>$2y=x-4$<br>$x=2y+4$'],[lin(-2,7),'(7-x)/2','\\frac{7-x}{2}','$y=7-2x$<br>$2x=7-y$<br>$x=\\frac{7-y}{2}$']],
 [['f',lin(4,-3),21,6,'$4x=24$, $x=6$'],['g',G(2,1),125,2,'Cube root: $2x+1=5$, so $x=2$'],['h',frac(6,0,5,1),4,14,'$x+6=20$, $x=14$']],
 [[frac(4,5,2,-1),G(2,-3),-2,125],[frac(9,4,5,-1),G(1,-6),-4,64],[frac(1,8,3,-1),G(4,-7),-1,-27]]]);
const exam={parts:[num('(a) $\\mathrm{gf}(-1)$ =',64),num('(b) $\\mathrm{g}^{-1}(343)$ =',5)],marks:5,
 ms:[['M','M1','(a) for $\\mathrm{f}(-1)=\\frac{5-7\\times(-1)}{3}\\ (=4)$ and an intention to find $\\mathrm{g}(4)$',''],['A','A1','(a) $64$','cao'],['M','M1','(b) for $(3x-8)^3=343$','or a correct inverse'],['M','M1','(b) for $3x-8=7$',''],['A','A1','(b) $5$','cao']],
 workedAnswer:'(a) $\\mathrm{f}(-1)=\\frac{5-7\\times(-1)}{3}=\\frac{12}{3}=4$<br>$\\mathrm{g}(4)=(3\\times4-8)^3=4^3=\\mathbf{64}$<br>(b) Solve $(3x-8)^3=343$<br>Cube root: $3x-8=7$<br>$3x=15$, $x=\\mathbf{5}$'};
const shadowQs=build([
 [['\\mathrm{f}',lin(5,-4),3],['\\mathrm{g}',sq(-7),-4],['\\mathrm{h}',frac(12,1,3,-1),-3]],
 [[lin(3,2),sq(0),'fg',1],[lin(3,2),sq(0),'gf',1],[frac(7,0,3,1),lin(2,-5),'gf',2]],
 [[lin(4,3),'(x-3)/4','\\frac{x-3}{4}','$y=4x+3$<br>$y-3=4x$<br>$x=\\frac{y-3}{4}$'],[frac(-6,0,3,1),'3x+6','3x+6','$y=\\frac{x-6}{3}$<br>$3y=x-6$<br>$x=3y+6$'],[lin(-5,9),'(9-x)/5','\\frac{9-x}{5}','$y=9-5x$<br>$5x=9-y$<br>$x=\\frac{9-y}{5}$']],
 [['f',lin(6,-5),31,6,'$6x=36$, $x=6$'],['g',G(3,-1),8,1,'Cube root: $3x-1=2$, so $x=1$'],['h',frac(4,0,7,1),2,10,'$x+4=14$, $x=10$']],
 [[frac(8,5,3,-1),G(2,-5),-2,27],[frac(3,2,5,-1),G(5,-4),-1,216],[frac(2,7,4,-1),G(3,-2),-2,-8]]]);
const sf=frac(4,5,3,-1),sg=G(2,-5);
const shadowExam={question:'The functions f and g are such that<br>$\\mathrm{f}(x)=\\frac{4-5x}{3}$<br>$\\mathrm{g}(x)=(2x-5)^3$<br>(a) Find $\\mathrm{gf}(-1)$<br>(b) Find $\\mathrm{g}^{-1}(125)$',
 parts:[num('(a) $\\mathrm{gf}(-1)$ =',sg.fn(sf.fn(-1))),num('(b) $\\mathrm{g}^{-1}(125)$ =',5)],marks:5,workedAnswer:`(a) $\\mathrm{f}(-1)=\\frac{4+5}{3}=3$, $\\mathrm{g}(3)=(6-5)^3=\\mathbf{1}$<br>(b) $2x-5=5$, $x=\\mathbf{5}$`};
process.stdout.write(JSON.stringify({also:['20b'],title:'Composite and inverse functions',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
