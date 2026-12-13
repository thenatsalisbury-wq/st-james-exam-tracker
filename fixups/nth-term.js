// Upgrade: Paper 1F Q22a+b / 1H Q4a+b, nth term of arithmetic sequences. node nth-term.js > exam1-q22a-nth-term.json
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
const alg=(label,a)=>({type:'alg',label,unit:'',answer:a});
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const tx=v=>v<0?'-'+(-v):String(v);
const terms=(a,d,k)=>Array.from({length:k||5},(_,i)=>a+i*d);
const seq=L=>`<div style="text-align:center;font-size:18px;margin:8px 0;word-spacing:4px">${L.map(v=>`$${tx(v)}$`).join('&emsp;&emsp;')}</div>`;
// nth term dn + c as text for the alg checker and as TeX
function nth(d,c){const D=Math.abs(d)===1?'n':Math.abs(d)+'n';let r;
 if(d>0)r=D+(c>0?'+'+c:c<0?'-'+(-c):'');else r=c!==0?String(c)+'-'+D:'-'+D;
 return {a:r,t:r}}
const nthWork=(L,d)=>{const c=L[0]-d,n=nth(d,c);return `Difference: $${tx(L[1])}-${tx(L[0])}=${tx(d)}$, so it starts $${d===-1?'-':d}n$<br>$${d}n$ gives $${terms(d,d,3).map(tx).join(',\\ ')},…$<br>To get $${tx(L[0])}$ from $${tx(d)}$ you ${c>=0?'add '+c:'subtract '+(-c)}<br>$n$th term $=\\mathbf{${n.t}}$`};
const nthMs=(d,c)=>[['B','B2',`$${nth(d,c).t}$`,'oe'],['B','B1',`(B1) for $${d}n+k$ where $k\\ne${tx(c)}$`,'']];
const S1='The common difference',S2='Finding the nth term',S3='Decreasing sequences',S4='Is it a term?',S5='Exam-style: nth term and show it is a term';
function build(D){const qs=[];
 D[0].slice(0,2).forEach(([a,d],k)=>{const L=terms(a,d);qs.push(Q(S1,k+1,`Here are the first five terms of an arithmetic sequence.`+seq(L)+`What is the difference between one term and the next?`,[num('Difference',d)],[['B','B1',`$${tx(d)}$`,'']],1,
  `$${tx(L[1])}-${tx(L[0])}=${tx(d)}$<br>Each term is $\\mathbf{${tx(d)}}$ ${d>0?'more':'less'} than the one before${d<0?' (the difference is negative)':''}`))});
 {const [a,d]=D[0][2],L=terms(a,d);qs.push(Q(S1,3,`Here are the first five terms of an arithmetic sequence.`+seq(L)+`Work out the term that would come <b>before</b> the first term (the zero term).`,[num('Zero term',a-d)],[['B','B1',`$${tx(a-d)}$`,'']],1,
  `The difference is $${tx(d)}$, so go back one step<br>$${tx(L[0])}-${d<0?'('+tx(d)+')':d}=\\mathbf{${tx(a-d)}}$<br>This is the number you add on in the $n$th term`))}
 [[S2,D[1]],[S3,D[2]]].forEach(([S,list])=>list.forEach(([a,d],k)=>{const L=terms(a,d);qs.push(Q(S,k+1,`Here are the first five terms of an arithmetic sequence.`+seq(L)+`Find an expression, in terms of $n$, for the $n$th term of this sequence.`,[alg('$n$th term',nth(d,a-d).a)],nthMs(d,a-d),2,nthWork(L,d)))}));
 D[3].forEach(([d,c,v,kind],k)=>{const r=(v-c)/d,n=nth(d,c).t;
  if(kind==='which')qs.push(Q(S4,k+1,`The $n$th term of a sequence is $${n}$<br>$${tx(v)}$ is a term of this sequence. Which term is it?`,[num('$n$ =',r)],[['M','M1',`for $${n}=${tx(v)}$`,''],['A','A1',`$n=${r}$`,'']],2,
   `Solve $${n}=${tx(v)}$<br>${d>0?`$${d}n=${tx(v)}${c>0?'-'+c:'+'+(-c)}=${tx(v-c)}$`:`$${tx(d)}n=${tx(v)}${c>0?'-'+c:'+'+(-c)}=${tx(v-c)}$`}<br>$n=${tx(v-c)}\\div${d<0?'('+tx(d)+')':d}=\\mathbf{${r}}$`));
  else{const yes=Number.isInteger(r)&&r>0;qs.push(Q(S4,k+1,`The $n$th term of a sequence is $${n}$<br>Is $${tx(v)}$ a term of this sequence?`,[ch('Choose one',yes?[`Yes: $${n}=${tx(v)}$ gives $n=${r}$, a whole number`,`No: $${tx(v)}$ is not in the ${Math.abs(d)} times table`,`No: the sequence ${d>0?'goes up':'goes down'}`,`Yes: because $${tx(v)}$ is ${v%2?'odd':'even'}`]:[`No: $${n}=${tx(v)}$ gives $n=${+r.toFixed(2)}$, not a whole number`,`Yes: $${tx(v)}$ is between two terms`,`Yes: $${n}=${tx(v)}$ gives $n=${Math.round(r)}$`,`No: $${tx(v)}$ is ${v%2?'odd':'even'}`],k===1?2:1)],
   [['M','M1',`for $${n}=${tx(v)}$`,''],['C','C1',yes?`$n=${r}$, so it is a term`:`$n=${+r.toFixed(2)}$ is not a whole number, so it is not a term`,'']],2,
   `Solve $${n}=${tx(v)}$<br>$n=${tx(v-c)}\\div${d<0?'('+tx(d)+')':d}=${+r.toFixed(2)}$<br>${yes?`$n$ is a whole number, so $${tx(v)}$ <b>is</b> a term (the ${r}th)`:`$n$ is not a whole number, so $${tx(v)}$ is <b>not</b> a term`}`))}});
 D[4].forEach(([a,d,d2,c2,v],k)=>{const L=terms(a,d),n2=nth(d2,c2).t,r=(v-c2)/d2;
  qs.push(Q(S5,k+1,`Here are the first five terms of an arithmetic sequence.`+seq(L)+`(a) Find an expression, in terms of $n$, for the $n$th term of this sequence.<br>The $n$th term of a different sequence is $${n2}$<br>(b) Show that $${tx(v)}$ is a term of this sequence: which term is it?`,
   [alg('(a) $n$th term',nth(d,a-d).a),num('(b) $n$ =',r)],nthMs(d,a-d).concat([['M','M1',`(b) for $${n2}=${tx(v)}$`,'or listing terms'],['C','C1',`(b) $n=${r}$ shown`,'']]),4,
   `(a) ${nthWork(L,d)}<br>(b) Solve $${n2}=${tx(v)}$: $${tx(d2)}n=${tx(v-c2)}$, so $n=\\mathbf{${r}}$, a whole number, so it is a term`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([
 [[6,5],[20,-4],[7,3]],
 [[5,3],[2,7],[10,4]],
 [[20,-3],[9,-4],[6,-2]],
 [[3,1,31,'which'],[5,-2,47,'yes/no'],[-4,1,-23,'which']],
 [[3,6,-3,2,-19],[7,5,2,-5,19],[1,8,-5,3,-37]]]);
const exam={parts:[alg('(a) $n$th term','9n-5'),num('(b) Which term is $-27$? $n$ =',7)],marks:4,
 ms:[['B','B2','(a) $9n-5$','oe'],['B','B1','(a) (B1) for $9n+c$, $c\\ne-5$',''],['M','M1','(b) for $1-4n=-27$ or $1-4\\times7$','or listing terms'],['C','C1','(b) shown, eg $1-4n=-27$ and $n=7$','']],
 workedAnswer:'(a) Difference $9$, so $9n$: $9,\\ 18,\\ 27,…$<br>$9-5=4$, so $n$th term $=\\mathbf{9n-5}$<br>(b) $1-4n=-27$<br>$-4n=-28$, $n=\\mathbf{7}$, a whole number, so $-27$ is the 7th term'};
const shadowQs=build([
 [[4,5],[30,-6],[9,4]],
 [[6,4],[1,9],[12,3]],
 [[25,-4],[11,-3],[8,-5]],
 [[4,3,51,'which'],[2,-5,38,'yes/no'],[-3,2,-31,'which']],
 [[5,7,-4,3,-25],[6,2,3,-6,21],[3,4,-2,5,-21]]]);
const shadowExam={question:'Here are the first five terms of an arithmetic sequence.'+seq(terms(2,7))+'(a) Find an expression, in terms of $n$, for the $n$th term of this sequence.<br><br>The $n$th term of a different sequence is $3-5n$<br>(b) Show that $-32$ is a term of this sequence.',
 parts:[alg('(a) $n$th term','7n-5'),num('(b) Which term is $-32$? $n$ =',7)],marks:4,workedAnswer:'(a) Difference $7$, so $7n$: $7,\\ 14,…$<br>$7-5=2$, so $\\mathbf{7n-5}$<br>(b) $3-5n=-32$, $-5n=-35$, $n=\\mathbf{7}$, a whole number'};
process.stdout.write(JSON.stringify({also:['22b'],title:'nth term of arithmetic sequences',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
