// Upgrade: Paper 3F Q13a, expression / equation / formula / identity / inequality. node algebra-words.js > exam3-q13a-algebra-words.json
const W=['Expression','Equation','Formula','Identity','Inequality'];
const ch=(options,answer,label)=>({type:'choice',label:label||'Look at each answer, then choose one',options,answer});
const MEAN={Expression:'terms with no $=$ sign',Equation:'has an $=$ sign and can be solved to find the letter',Formula:'a rule linking different quantities, e.g. a letter on its own $=$ ...',Identity:'true for every value of the letter (often written with $\\equiv$)',Inequality:'uses $<$, $>$, $\\leqslant$ or $\\geqslant$'};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const S1='Expression or equation?',S2='Spotting a formula',S3='Spotting an identity',S4='Spotting an inequality',S5='Choose the right one from a list';
const lt=s=>s.replace(/</g,'\\lt ').replace(/>/g,'\\gt ');
function build(D){const qs=[];
 [[D[0],S1],[D[1],S2],[D[2],S3],[D[3],S4]].forEach(([L,S])=>L.forEach(([tex,w],k)=>qs.push(Q(S,k+1,`Is this an expression, an equation, a formula, an identity or an inequality?<div style="text-align:center;font-size:1.25em;margin:10px 0">$${lt(tex)}$</div>`,[ch(W,W.indexOf(w))],[['B','B1',w,'']],1,
  `$${lt(tex)}$ is an <b>${w.toLowerCase()}</b>: it ${MEAN[w]}`))));
 D[4].forEach(([w,items,ans],k)=>qs.push(Q(S5,k+1,`Which of these is ${/^[AEIOU]/.test(w)?'an':'a'} ${w.toLowerCase()}?`,[ch(items.map(t=>`$${lt(t)}$`),ans)],[['B','B1',`$${lt(items[ans])}$`,'']],1,
  `$${lt(items[ans])}$ is the ${w.toLowerCase()}: it ${MEAN[w]}`)));
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([
 [['3x+4','Expression'],['2x+1=9','Equation'],['4y-7','Expression']],
 [['P=2l+2w','Formula'],['5n=20','Equation'],['v=u+at','Formula']],
 [['3x+2x\\equiv5x','Identity'],['2(x+3)\\equiv2x+6','Identity'],['x+5=12','Equation']],
 [['3m+5>17','Inequality'],['2y-1=9','Equation'],['A=\\pi r^2','Formula']],
 [['Equation',['4p+3q','y=mx+c','6t-1=11','2(t+1)\\equiv2t+2','t<4'],2],['Identity',['5a-a\\equiv4a','5a-1=9','5a+2','a\\geqslant3','F=ma'],0],['Expression',['3n+2=11','s=d\\div t','n>7','3n+2n\\equiv5n','8n-3'],4]]]);
const exam={parts:[ch(['$5n-3=7$','$A=\\frac{1}{2}bh$','$7a-2b$','$2e+e+5e=8e$','$3m+5\\gt 17$'],1,'Which one is the formula? Look at each answer, then choose one')],marks:1,
 ms:[['B','B1','$A=\\frac12bh$ ticked','only']],workedAnswer:'A formula links different quantities, with one of them written on its own: $\\mathbf{A=\\frac12bh}$ (the area of a triangle)<br>$5n-3=7$ is an equation, $7a-2b$ an expression, $2e+e+5e=8e$ an identity, $3m+5>17$ an inequality'};
const shadowQs=build([
 [['5a-2','Expression'],['3x-4=11','Equation'],['7p+q','Expression']],
 [['A=lw','Formula'],['4k=28','Equation'],['C=2\\pi r','Formula']],
 [['4y-y\\equiv3y','Identity'],['3(x-2)\\equiv3x-6','Identity'],['2x-1=7','Equation']],
 [['2n-3\\leqslant9','Inequality'],['n+8=15','Equation'],['V=lwh','Formula']],
 [['Formula',['3c-4','c+2=9','E=mc^2','c>1','3c+c\\equiv4c'],2],['Inequality',['2w+5','2w+5=11','2w+5\\gt 11','w=2l','2w+w\\equiv3w'],2],['Equation',['6r\\equiv2r+4r','6r-4','6r\\lt 4','6r-4=8','P=6r'],3]]]);
const shadowExam={question:'Which one of these is a formula?',parts:[ch(['$4x+1=13$','$9y-2z$','$V=lwh$','$3p+p\\equiv4p$','$2k-1\\lt 9$'],2)],marks:1,workedAnswer:'$\\mathbf{V=lwh}$ links volume, length, width and height: a formula'};
process.stdout.write(JSON.stringify({title:'Expressions, equations and formulae',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
