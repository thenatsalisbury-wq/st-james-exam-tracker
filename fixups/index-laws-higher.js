// Index laws. Full upgrade for Paper 3H Q14 (negative and fractional powers); quick 2-set upgrade for Paper 1H Q11a (simplifying with index laws).
// node index-laws-higher.js -> writes exam6-q14-negative-fractional-indices.json and exam4-q11a-simplifying-indices.json
const fs=require('fs');
const frac=(label,a)=>({type:'frac',label,unit:'',answer:a});
const alg=(label,a,show)=>({type:'alg',label,unit:'',answer:a,show});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const T=s=>s.replace(/(-?\d+)\/(\d+)/g,'\\frac{$1}{$2}').replace('\\frac{-','-\\frac{');
// ---------- 3H Q14: negative and fractional powers ----------
const S1='Negative powers',S2='Fractional powers',S3='Roots and reciprocals as powers',S4='Writing numbers as products of powers',S5='Exam-style: find x and y';
function buildH(D){const qs=[];
 D[0].forEach(([q,a,w],i)=>qs.push(Q(S1,i+1,q,[frac('Answer',a)],[['B','B1',`$${T(a)}$`,'oe']],1,w)));
 D[1].forEach(([q,a,w],i)=>qs.push(Q(S2,i+1,q,[frac('Answer',a)],[['M','M1','for a correct first step',''],['A','A1',`$${T(a)}$`,'oe']],2,w)));
 D[2].forEach(([q,a,w],i)=>qs.push(Q(S3,i+1,q,[frac('Power',a)],[['B','B1',`$${T(a)}$`,'oe']],1,w)));
 D[3].forEach(([q,p,x,y,w],i)=>qs.push(Q(S4,i+1,q,[frac(`$x$ =`,x),frac(`$y$ =`,y)],[['M','M1',`for writing the number as a product of $${p[0]}$ and $${p[1]}$`,''],['A','A1',`$x=${T(x)}$ and $y=${T(y)}$`,'oe']],2,w)));
 D[4].forEach(([q,p,x,y,w],i)=>qs.push(Q(S5,i+1,q,[frac(`$x$ =`,x),frac(`$y$ =`,y)],[['M','M1','for writing the number under the root as a product of primes',''],['M','M1','for a negative or a half power used correctly',''],['A','A1',`$x=${T(x)}$ and $y=${T(y)}$`,'oe']],3,w)));
 qs.forEach((q,k)=>q.num=k+1);return qs}
const neg='<br><span style="color:#b71c1c">A negative power means "one over"; it does not make the answer negative</span>';
const H=[
 [['Write $2^{-3}$ as a fraction.','1/8','$2^{-3}=\\dfrac{1}{2^3}=\\mathbf{\\dfrac{1}{8}}$'+neg],['Write $5^{-2}$ as a fraction.','1/25','$5^{-2}=\\dfrac{1}{5^2}=\\mathbf{\\dfrac{1}{25}}$'+neg],['$\\dfrac{1}{27}=3^n$<br>Find $n$.','-3','$27=3^3$, so $\\dfrac{1}{27}=\\dfrac{1}{3^3}=3^{\\mathbf{-3}}$']],
 [['Work out $25^{\\frac{1}{2}}$','5','A power of $\\frac{1}{2}$ means square root: $\\sqrt{25}=\\mathbf{5}$'],['Work out $8^{\\frac{2}{3}}$','4','Cube root first: $\\sqrt[3]{8}=2$<br>Then square: $2^2=\\mathbf{4}$'],['Work out $16^{-\\frac{1}{2}}$','1/4','Square root: $\\sqrt{16}=4$<br>Negative power: one over: $\\mathbf{\\dfrac{1}{4}}$']],
 [['$\\sqrt{7}=7^n$<br>Find $n$.','1/2','A square root is a power of $\\frac{1}{2}$: $n=\\mathbf{\\frac{1}{2}}$'],['$\\dfrac{1}{\\sqrt{5}}=5^n$<br>Find $n$.','-1/2','$\\sqrt{5}=5^{\\frac{1}{2}}$, and one over makes the power negative: $n=\\mathbf{-\\frac{1}{2}}$'],['$\\sqrt[3]{2}=2^n$<br>Find $n$.','1/3','A cube root is a power of $\\frac{1}{3}$: $n=\\mathbf{\\frac{1}{3}}$']],
 [['$12=2^x\\times3^y$<br>Find $x$ and $y$.',[2,3],'2','1','$12=2\\times2\\times3=2^{\\mathbf{2}}\\times3^{\\mathbf{1}}$'],['$\\dfrac{1}{18}=2^x\\times3^y$<br>Find $x$ and $y$.',[2,3],'-1','-2','$18=2\\times3^2$<br>$\\dfrac{1}{18}=\\dfrac{1}{2\\times3^2}=2^{\\mathbf{-1}}\\times3^{\\mathbf{-2}}$'],['$\\sqrt{20}=2^x\\times5^y$<br>Find $x$ and $y$.',[2,5],'1','1/2','$20=2^2\\times5$<br>$\\sqrt{20}=\\sqrt{2^2}\\times\\sqrt{5}=2^{\\mathbf{1}}\\times5^{\\mathbf{\\frac{1}{2}}}$']],
 [['$\\dfrac{1}{\\sqrt{75}}=3^x\\times5^y$<br>Find the value of $x$ and the value of $y$.',[3,5],'-1/2','-1','$75=3\\times5^2$<br>$\\sqrt{75}=3^{\\frac{1}{2}}\\times5$<br>$\\dfrac{1}{\\sqrt{75}}=3^{\\mathbf{-\\frac{1}{2}}}\\times5^{\\mathbf{-1}}$'],
  ['$\\dfrac{1}{\\sqrt{24}}=2^x\\times3^y$<br>Find the value of $x$ and the value of $y$.',[2,3],'-3/2','-1/2','$24=2^3\\times3$<br>$\\sqrt{24}=2^{\\frac{3}{2}}\\times3^{\\frac{1}{2}}$ (half of each power)<br>$\\dfrac{1}{\\sqrt{24}}=2^{\\mathbf{-\\frac{3}{2}}}\\times3^{\\mathbf{-\\frac{1}{2}}}$'],
  ['$\\dfrac{1}{\\sqrt{72}}=2^x\\times3^y$<br>Find the value of $x$ and the value of $y$.',[2,3],'-3/2','-1','$72=2^3\\times3^2$<br>$\\sqrt{72}=2^{\\frac{3}{2}}\\times3$<br>$\\dfrac{1}{\\sqrt{72}}=2^{\\mathbf{-\\frac{3}{2}}}\\times3^{\\mathbf{-1}}$']]];
const SH=[
 [['Write $3^{-2}$ as a fraction.','1/9','$3^{-2}=\\dfrac{1}{3^2}=\\mathbf{\\dfrac{1}{9}}$'+neg],['Write $4^{-3}$ as a fraction.','1/64','$4^{-3}=\\dfrac{1}{64}$'+neg],['$\\dfrac{1}{32}=2^n$<br>Find $n$.','-5','$32=2^5$, so $n=\\mathbf{-5}$']],
 [['Work out $36^{\\frac{1}{2}}$','6','$\\sqrt{36}=\\mathbf{6}$'],['Work out $27^{\\frac{2}{3}}$','9','$\\sqrt[3]{27}=3$, $3^2=\\mathbf{9}$'],['Work out $25^{-\\frac{1}{2}}$','1/5','$\\sqrt{25}=5$, one over: $\\mathbf{\\frac{1}{5}}$']],
 [['$\\sqrt{11}=11^n$<br>Find $n$.','1/2','$n=\\mathbf{\\frac{1}{2}}$'],['$\\dfrac{1}{\\sqrt{3}}=3^n$<br>Find $n$.','-1/2','$n=\\mathbf{-\\frac{1}{2}}$'],['$\\sqrt[3]{5}=5^n$<br>Find $n$.','1/3','$n=\\mathbf{\\frac{1}{3}}$']],
 [['$18=2^x\\times3^y$<br>Find $x$ and $y$.',[2,3],'1','2','$18=2\\times3^2$'],['$\\dfrac{1}{20}=2^x\\times5^y$<br>Find $x$ and $y$.',[2,5],'-2','-1','$20=2^2\\times5$, so $\\frac{1}{20}=2^{-2}\\times5^{-1}$'],['$\\sqrt{18}=2^x\\times3^y$<br>Find $x$ and $y$.',[2,3],'1/2','1','$18=2\\times3^2$, so $\\sqrt{18}=2^{\\frac{1}{2}}\\times3$']],
 [['$\\dfrac{1}{\\sqrt{75}}=3^x\\times5^y$<br>Find the value of $x$ and the value of $y$.',[3,5],'-1/2','-1','$75=3\\times5^2$, so $\\frac{1}{\\sqrt{75}}=3^{-\\frac{1}{2}}\\times5^{-1}$'],['$\\dfrac{1}{\\sqrt{50}}=2^x\\times5^y$<br>Find the value of $x$ and the value of $y$.',[2,5],'-1/2','-1','$50=2\\times5^2$, so $\\frac{1}{\\sqrt{50}}=2^{-\\frac{1}{2}}\\times5^{-1}$'],['$\\dfrac{1}{\\sqrt{28}}=2^x\\times7^y$<br>Find the value of $x$ and the value of $y$.',[2,7],'-1','-1/2','$28=2^2\\times7$, so $\\frac{1}{\\sqrt{28}}=2^{-1}\\times7^{-\\frac{1}{2}}$']]];
const hq=buildH(H),hs=buildH(SH);
fs.writeFileSync(__dirname+'/exam6-q14-negative-fractional-indices.json',JSON.stringify({title:'Negative and fractional powers',format:'sets3',sets:[S1,S2,S3,S4,S5],qs:hq,
 exam:{parts:[frac('$x$ =','-1'),frac('$y$ =','-1/2')],marks:3,ms:[['M','M1','for $63=3^2\\times7$','or $\\frac{1}{\\sqrt{63}}=63^{-\\frac{1}{2}}$'],['A','A2','$x=-1$ and $y=-0.5$','oe'],['A','A1','(A1) for $x=-1$ or $y=-0.5$','']],
  workedAnswer:'$63=3^2\\times7$<br>$\\sqrt{63}=3\\times7^{\\frac{1}{2}}$<br>$\\dfrac{1}{\\sqrt{63}}=3^{-1}\\times7^{-\\frac{1}{2}}$<br>$x=\\mathbf{-1}$, $y=\\mathbf{-\\frac{1}{2}}$'},
 shadow:{qs:hs,exam:{question:'$\\dfrac{1}{\\sqrt{99}}=3^x\\times11^y$<br>Find the value of $x$ and the value of $y$.',parts:[frac('$x$ =','-1'),frac('$y$ =','-1/2')],marks:3,workedAnswer:'$99=3^2\\times11$, so $\\frac{1}{\\sqrt{99}}=3^{-1}\\times11^{-\\frac{1}{2}}$'}}}));
// ---------- 1H Q11a: simplifying (quick, 2 sets) ----------
const Q1='Multiplying, dividing and powers of powers',Q2='Simplifying fractions with powers';
function buildL(D){const qs=[];
 D[0].forEach(([q,a,sh,w],i)=>qs.push(Q(Q1,i+1,`Simplify $\\quad ${q}$`,[alg('',a,sh)],[['B','B1',`$${sh.replace(/\^(\d+)/g,'^{$1}')}$`,'cao']],1,w)));
 D[1].forEach(([q,a,sh,w],i)=>qs.push(Q(Q2,i+1,`Simplify $\\quad ${q}$`,[alg('',a,sh)],[['B','B2',`$${sh.replace(/\^(\d+)/g,'^{$1}')}$`,'cao'],['B','B1','(B1) two parts of the answer right','']],2,w)));
 qs.forEach((q,k)=>q.num=k+1);return qs}
const L=[
 [['\\dfrac{x^7}{x^2}','x^5','x^5','Dividing: take away the powers: $7-2=5$, so $\\mathbf{x^5}$'],['3x^2\\times4x^5','12x^7','12x^7','Multiply the numbers: $3\\times4=12$<br>Add the powers: $2+5=7$<br>$\\mathbf{12x^7}$'],['(x^3)^4','x^12','x^12','Power of a power: multiply: $3\\times4=12$, so $\\mathbf{x^{12}}$']],
 [['\\dfrac{10x^6y^3}{2x^2y}','5x^4y^2','5x^4y^2','Numbers: $10\\div2=5$<br>$x$: $6-2=4$<br>$y$: $3-1=2$ ($y$ on its own is $y^1$)<br>$\\mathbf{5x^4y^2}$'],['\\dfrac{24a^5b^7}{6ab^3}','4a^4b^4','4a^4b^4','$24\\div6=4$, $a^{5-1}=a^4$, $b^{7-3}=b^4$<br>$\\mathbf{4a^4b^4}$'],['\\dfrac{15x^8y^4}{5x^3y^4}','3x^5','3x^5','$15\\div5=3$, $x^{8-3}=x^5$, $y^{4-4}=y^0=1$<br>$\\mathbf{3x^5}$']]];
const SL=[
 [['\\dfrac{x^9}{x^4}','x^5','x^5','$9-4=5$'],['5x^3\\times2x^4','10x^7','10x^7','$5\\times2=10$, $3+4=7$'],['(x^2)^5','x^10','x^10','$2\\times5=10$']],
 [['\\dfrac{12x^7y^5}{4x^2y}','3x^5y^4','3x^5y^4','$12\\div4=3$, $x^5$, $y^4$'],['\\dfrac{20a^6b^5}{5ab^2}','4a^5b^3','4a^5b^3','$4a^5b^3$'],['\\dfrac{21x^6y^3}{7x^2y^3}','3x^4','3x^4','$3x^4$']]];
fs.writeFileSync(__dirname+'/exam4-q11a-simplifying-indices.json',JSON.stringify({title:'Simplifying with index laws',format:'sets3',sets:[Q1,Q2],qs:buildL(L),
 exam:{parts:[alg('','6x^8y^2','6x^8y^2')],marks:2,ms:[['B','B2','$6x^8y^2$','cao'],['B','B1','(B1) two of $6$, $x^8$, $y^2$ right','']],workedAnswer:'Numbers: $18\\div3=6$<br>$x$: $9-1=8$<br>$y$: $6-4=2$<br>$\\mathbf{6x^8y^2}$'},
 shadow:{qs:buildL(SL),exam:{question:'Simplify $\\quad\\dfrac{20x^8y^7}{4xy^3}$',parts:[alg('','5x^7y^4','5x^7y^4')],marks:2,workedAnswer:'$\\mathbf{5x^7y^4}$'}}}));
console.log('written');
