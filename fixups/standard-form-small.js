// Upgrade: Paper 2F Q23a / 2H Q5a, standard form with negative powers. node standard-form-small.js > exam2-q23a-standard-form-small.json
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
// decimal string with thin spaces in threes after the point, like the paper: 0.000 037
const dec=(a,n)=>{const s=(a*Math.pow(10,n)).toFixed(Math.max(0,-n+String(a).replace('.','').length-1)).replace(/0+$/,'').replace(/\.$/,'');const [i,d]=s.split('.');return d?i+'.'+d.replace(/(\d{3})(?=\d)/g,'$1\\,'):i};
const sfT=(a,n)=>`${a}\\times10^{${n}}`;
// a standard form answer: two boxes
const sfParts=(a,n,pre)=>[num((pre||'')+'Number',a),num('Power of 10',n)];
const moves=(a,n)=>`Put the decimal point after the first digit that is not $0$: $${a}$<br>Count how many places the point moves to get from $${dec(a,n)}$ to $${a}$: $${-n}$ places to the right<br>A small number has a <b>negative</b> power: $\\mathbf{${sfT(a,n)}}$`;
const S1='Negative powers of 10',S2='Standard form to ordinary numbers',S3='Small numbers in standard form',S4='Is it in standard form?',S5='Exam-style: write it in standard form';
function build(D){const qs=[];
 D[0].forEach(([k,n],i)=>{if(k==='dec')qs.push(Q(S1,i+1,`Write $10^{${n}}$ as a decimal.`,[num('Decimal',+Math.pow(10,n).toFixed(-n))],[['B','B1',`$${dec(1,n)}$`,'']],1,`$10^{${n}}=\\dfrac{1}{10^{${-n}}}=\\dfrac{1}{${Math.pow(10,-n)}}=\\mathbf{${dec(1,n)}}$<br>The $1$ is in place ${-n} after the decimal point`));
  else qs.push(Q(S1,i+1,`Write $${dec(1,n)}$ as a power of $10$.`,[num('Power of 10',n)],[['B','B1',`$10^{${n}}$`,'']],1,`The $1$ is ${-n} places after the decimal point, so $${dec(1,n)}=\\mathbf{10^{${n}}}$`))});
 D[1].forEach(([a,n],i)=>qs.push(Q(S2,i+1,`Write $${sfT(a,n)}$ as an ordinary number.`,[num('Ordinary number',+(a*Math.pow(10,n)).toFixed(12))],[['B','B1',`$${dec(a,n)}$`,'']],1,
  `$\\times10^{${n}}$ means move the digits ${-n} places to the right (the number gets smaller)<br>$${a}\\to\\mathbf{${dec(a,n)}}$<br><span style="color:#b71c1c">Check: it should be a small number, less than $1$</span>`)));
 D[2].forEach(([a,n],i)=>qs.push(Q(S3,i+1,`Write $${dec(a,n)}$ in standard form.<br>Fill in the number (at least $1$ and less than $10$) and the power of $10$`,sfParts(a,n),[['B','B1',`$${sfT(a,n)}$`,'cao']],1,moves(a,n))));
 D[3].forEach(([a,n,pos],i)=>{const right=`$${sfT(a,n)}$`,w=[`$${sfT(+(a*10).toFixed(6),n-1)}$`,`$${sfT(a,-n)}$`,`$${sfT(+(a/10).toFixed(6),n+1)}$`];
  qs.push(Q(S4,i+1,`Which of these is $${dec(a,n)}$ written in standard form?`,[ch('Choose one',[right,...w],pos)],[['B','B1',right,'']],1,
   `In standard form the first number must be from $1$ up to (but not including) $10$<br>$${+(a*10).toFixed(6)}$ is too big and $${+(a/10).toFixed(6)}$ is too small<br>$${dec(a,n)}$ is less than $1$, so the power is negative: $\\mathbf{${sfT(a,n)}}$`))});
 D[4].forEach(([a,n],i)=>qs.push(Q(S5,i+1,`Write $${dec(a,n)}$ in standard form.`,sfParts(a,n),[['B','B1',`$${sfT(a,n)}$`,'cao']],1,moves(a,n))));
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([
 [['dec',-2],['dec',-3],['pow',-4]],
 [[4.2,-3],[7,-4],[1.05,-2]],
 [[6,-3],[4.5,-4],[7.2,-2]],
 [[3.8,-3,0],[5.1,-4,2],[2.6,-5,1]],
 [[2.9,-5],[6.1,-6],[4.08,-4]]]);
const exam={parts:sfParts(3.7,-5),marks:1,ms:[['B','B1','$3.7\\times10^{-5}$','cao']],workedAnswer:moves(3.7,-5)};
const shadowQs=build([
 [['dec',-1],['dec',-4],['pow',-3]],
 [[3.6,-2],[9,-3],[2.07,-4]],
 [[8,-4],[1.5,-3],[6.3,-2]],
 [[4.7,-4,1],[9.2,-3,0],[1.6,-6,2]],
 [[8.4,-5],[3.3,-7],[5.06,-3]]]);
const shadowExam={question:'Write $'+dec(4.6,-6)+'$ in standard form.',parts:sfParts(4.6,-6),marks:1,workedAnswer:moves(4.6,-6)};
process.stdout.write(JSON.stringify({title:'Standard form with negative powers',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
