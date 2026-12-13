// Upgrade: Paper 3F Q23a, reciprocals. node reciprocals.js > exam3-q23a-reciprocals.json
// answers use the 'frac' type, so 1/4 and 0.25 are both accepted
const fr=(n,d)=>({type:'frac',label:'',unit:'',answer:d===1?String(n):n+'/'+d});
const tex=(n,d)=>d===1?String(n):`\\frac{${n}}{${d}}`;
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const S1='Reciprocal of a whole number',S2='Reciprocal of a fraction',S3='Reciprocal of a simple decimal',S4='Harder decimals',S5='Putting it together';
const ask=x=>`Find the reciprocal of $${x}$`;
const decFrac=x=>{const s=String(x),k=s.includes('.')?s.split('.')[1].length:0,d=10**k,n=Math.round(x*d),g=gcd(n,d);return [n/g,d/g,n,d]};
function decQ(set,k,x){const [n,d,n0,d0]=decFrac(x),rn=d,rd=n,dec=+(rn/rd).toFixed(6);
 return Q(set,k+1,ask(x),[fr(rn,rd)],[['B','B1',`$${tex(rn,rd)}$`,rd===1?'':`or $${dec}$`]],1,
  `Reciprocal $=1\\div$ the number<br>$${x}=${tex(n0,d0)}${n0!==n?`=${tex(n,d)}`:''}$, so flip it: $${tex(d,n)}${rd!==1?`=${dec}`:''}$<br>The reciprocal of $${x}$ is $\\mathbf{${rd===1?rn:tex(rn,rd)}}$`)}
function build(D){const qs=[];
 D[0].forEach((n,k)=>qs.push(Q(S1,k+1,ask(n),[fr(1,n)],[['B','B1',`$${tex(1,n)}$`,`or $${+(1/n).toFixed(6)}$`]],1,`The reciprocal of a number is $1\\div$ the number<br>$1\\div${n}=\\mathbf{${tex(1,n)}}$`)));
 D[1].forEach(([n,d],k)=>qs.push(Q(S2,k+1,ask(tex(n,d)),[fr(d,n)],[['B','B1',`$${tex(d,n)}$`,n===1?'':`or $${+(d/n).toFixed(6)}$`]],1,`To find the reciprocal of a fraction, flip it upside down<br>$${tex(n,d)}\\to\\mathbf{${n===1?d:tex(d,n)}}$`)));
 D[2].forEach((x,k)=>qs.push(decQ(S3,k,x)));
 D[3].forEach((x,k)=>qs.push(decQ(S4,k,x)));
 D[4].forEach((it,k)=>{if(it[0]==='times')qs.push(Q(S5,k+1,`A number is multiplied by its reciprocal. For example, $${it[1]}\\times${tex(1,it[1])}$<br>What is the answer always?`,[fr(1,1)],[['B','B1','$1$','']],1,`$${it[1]}\\times${tex(1,it[1])}=${tex(it[1],it[1])}=\\mathbf{1}$<br>A number times its reciprocal is always $1$`));
  else if(it[0]==='mixed'){const [w,n,d]=it.slice(1),top=w*d+n;qs.push(Q(S5,k+1,ask(`${w}\\tfrac{${n}}{${d}}`),[fr(d,top)],[['M','M1',`for $${tex(top,d)}$`,''],['A','A1',`$${tex(d,top)}$`,`or $${+(d/top).toFixed(6)}$`]],2,
   `Change to an improper fraction first: $${w}\\tfrac{${n}}{${d}}=${tex(top,d)}$<br>Flip it: $\\mathbf{${tex(d,top)}}$`))}
  else qs.push(decQ(S5,k,it[1]))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[4,9,20],[[1,6],[2,3],[5,8]],[0.5,0.25,0.2],[0.01,0.4,1.25],[['times',7],['dec',0.125],['mixed',2,1,2]]]);
const exam={parts:[fr(10,1)],marks:1,ms:[['B','B1','$10$','']],workedAnswer:'$0.1=\\frac{1}{10}$, so flip it: $\\frac{10}{1}=\\mathbf{10}$<br>(Check: $1\\div0.1=10$)'};
const shadowQs=build([[5,8,25],[[1,7],[3,4],[7,10]],[0.2,0.125,0.05],[0.001,0.8,2.5],[['times',9],['dec',0.02],['mixed',1,1,4]]]);
const shadowExam={question:'Find the value of the reciprocal of $0.01$',parts:[fr(100,1)],marks:1,workedAnswer:'$0.01=\\frac{1}{100}$, so the reciprocal is $\\mathbf{100}$'};
process.stdout.write(JSON.stringify({title:'Reciprocals',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
