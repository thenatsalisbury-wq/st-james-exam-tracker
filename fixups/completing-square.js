// Upgrade: Paper 1H Q17, completing the square to find a turning point. node completing-square.js > exam4-q17-completing-square.json
const f=x=>String(+(+x).toFixed(4));
const num=(label,a)=>({type:'num',label,unit:'',answer:+(+a).toFixed(4),tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const sg=v=>v<0?f(v):'+'+f(v);
const quad=(b,c)=>`x^2${b===0?'':b===1?'+x':b===-1?'-x':sg(b)+'x'}${c===0?'':sg(c)}`;
const sq=(p,q)=>`(x${sg(p)})^2${q===0?'':sg(q)}`;
// x^2 + bx + c = (x + b/2)^2 + c - (b/2)^2
const cs=(b,c)=>[b/2,c-(b/2)*(b/2)];
const work=(b,c)=>{const [p,q]=cs(b,c);return `Half of $${f(b)}$ is $${f(p)}$, so start with $(x${sg(p)})^2$<br>$(x${sg(p)})^2=${quad(b,f(p*p)*1)}$, which has an extra $${f(p*p)}$<br>$${quad(b,c)}=(x${sg(p)})^2-${f(p*p)}${sg(c)}=\\mathbf{${sq(p,q)}}$`};
const S1='Completing the square for x² + bx',S2='Completing the square with a number on the end',S3='Turning points from the completed square',S4='Odd numbers and halves',S5='Exam-style: find the turning point';
function build(D){const qs=[];
 D[0].forEach((b,i)=>{const [p,q]=cs(b,0);qs.push(Q(S1,i+1,`Write $${quad(b,0)}$ in the form $(x+p)^2+q$`,[num('$p$ =',p),num('$q$ =',q)],[['B','B1',`$${sq(p,q)}$`,'']],1,work(b,0)))});
 D[1].forEach(([b,c],i)=>{const [p,q]=cs(b,c);qs.push(Q(S2,i+1,`Write $${quad(b,c)}$ in the form $(x+p)^2+q$`,[num('$p$ =',p),num('$q$ =',q)],[['M','M1',`for $(x${sg(p)})^2$`,''],['A','A1',`$${sq(p,q)}$`,'']],2,work(b,c)))});
 D[2].forEach(([p,q],i)=>qs.push(Q(S3,i+1,`Write down the coordinates of the turning point of $y=${sq(p,q)}$`,[num('$x$ =',-p),num('$y$ =',q)],[['B','B1',`$(${f(-p)},\\ ${f(q)})$`,'']],1,
  `The smallest value of $(x${sg(p)})^2$ is $0$, when $x=${f(-p)}$<br>Then $y=${f(q)}$<br>Turning point $\\mathbf{(${f(-p)},\\ ${f(q)})}$<br><span style="color:#b71c1c">The $x$ value has the opposite sign to the number in the bracket</span>`)));
 D[3].forEach(([b,c,ask],i)=>{const [p,q]=cs(b,c);
  if(ask==='tp')qs.push(Q(S4,i+1,`By completing the square, find the coordinates of the turning point of $y=${quad(b,c)}$`,[num('$x$ =',-p),num('$y$ =',q)],[['M','M1',`for $(x${sg(p)})^2$`,''],['A','A1',`$(${f(-p)},\\ ${f(q)})$`,'']],2,work(b,c)+`<br>Turning point $\\mathbf{(${f(-p)},\\ ${f(q)})}$`));
  else qs.push(Q(S4,i+1,`Write $${quad(b,c)}$ in the form $(x+p)^2+q$`,[num('$p$ =',p),num('$q$ =',q)],[['M','M1',`for $(x${sg(p)})^2$`,''],['A','A1',`$${sq(p,q)}$`,'']],2,work(b,c)))});
 D[4].forEach(([b,c],i)=>{const [p,q]=cs(b,c);qs.push(Q(S5,i+1,`By completing the square, find the coordinates of the turning point of the curve with equation $y=${quad(b,c)}$<br>You must show all your working.`,[num('$x$ =',-p),num('$y$ =',q)],
  [['M','M1',`for $(x${sg(p)})^2$`,''],['M','M1',`for $${sq(p,q)}$`,''],['A','A1',`$(${f(-p)},\\ ${f(q)})$`,'']],3,work(b,c)+`<br>Turning point $\\mathbf{(${f(-p)},\\ ${f(q)})}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[8,10,-4],[[6,11],[-8,20],[2,-5]],[[4,-7],[-3,2],[1,5]],[[3,1,'pq'],[-5,2,'pq'],[1,3,'tp']],[[8,21],[-10,30],[4,13]]]);
const exam={parts:[num('$x$ =',-3),num('$y$ =',11)],marks:3,ms:[['M','M1','for $(x+3)^2$','or $(x+3)^2-9+20$'],['M','M1','for $(x+3)^2+11$',''],['A','A1','$(-3,\\ 11)$','']],workedAnswer:work(6,20)+'<br>Turning point $\\mathbf{(-3,\\ 11)}$'};
const shadowQs=build([[12,6,-6],[[4,9],[-6,14],[2,-8]],[[5,-2],[-1,6],[2,3]],[[5,3,'pq'],[-3,1,'pq'],[-1,4,'tp']],[[6,17],[-8,23],[10,32]]]);
const shadowExam={question:'By completing the square, find the coordinates of the turning point of the curve with equation $y=x^2+8x+25$<br>You must show all your working.',parts:[num('$x$ =',-4),num('$y$ =',9)],marks:3,workedAnswer:work(8,25)+'<br>Turning point $\\mathbf{(-4,\\ 9)}$'};
process.stdout.write(JSON.stringify({title:'Completing the square',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
