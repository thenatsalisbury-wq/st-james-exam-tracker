// Upgrade: Paper 3F Q23b and Q23c, index laws (same practice sets, each with its own exam question).
// node index-laws.js c > exam3-q23c-index-laws.json ; node index-laws.js b > exam3-q23b-index-laws.json
const P=(b,n)=>`${b}^{${n}}`;
function Q(set,pos,tex,base,ans,ms,marks,worked){return {set,pos,question:`Write $${tex}$ as a power of $${base}$`,parts:[{type:'alg',form:'power',label:'',unit:'',answer:`${base}^${ans}`}],ms,marks,workedAnswer:worked}}
const S1='Multiplying powers: add',S2='Dividing powers: subtract',S3='A power of a power: multiply',S4='Multiply, then divide',S5='Mixing the rules';
function build(V){const qs=[];
 V[0].forEach((t,k)=>{const b=t[0],ns=t.slice(1),a=ns.reduce((x,y)=>x+y,0),tex=ns.map(n=>n===1?String(b):P(b,n)).join('\\times');
  qs.push(Q(S1,k+1,tex,b,a,[['B','B1',`$${P(b,a)}$`,'cao']],1,`Same base, multiplying: add the powers${ns.includes(1)?` ($${b}=${P(b,1)}$)`:''}<br>$${ns.join('+')}=${a}$, so $\\mathbf{${P(b,a)}}$`))});
 V[1].forEach(([b,m,n,frac],k)=>{const a=m-n,tex=frac?`\\dfrac{${P(b,m)}}{${P(b,n)}}`:`${P(b,m)}\\div${P(b,n)}`;
  qs.push(Q(S2,k+1,tex,b,a,[['B','B1',`$${P(b,a)}$`,'cao']],1,`Same base, dividing: subtract the powers<br>$${m}-${n}=${a}$, so $\\mathbf{${P(b,a)}}$`))});
 V[2].forEach(([b,m,n],k)=>{const a=m*n;qs.push(Q(S3,k+1,`\\left(${P(b,m)}\\right)^{${n}}`,b,a,[['B','B1',`$${P(b,a)}$`,'cao']],1,`A power of a power: multiply the powers<br>$${m}\\times${n}=${a}$, so $\\mathbf{${P(b,a)}}$`))});
 V[3].forEach(([b,t,x,y],k)=>{const a=t-x-y;qs.push(Q(S4,k+1,`\\dfrac{${P(b,t)}}{${P(b,x)}\\times${P(b,y)}}`,b,a,[['M','M1',`for $${P(b,x+y)}$ or $${t}-${x}-${y}$`,''],['A','A1',`$${P(b,a)}$`,'cao']],2,
  `Bottom first: $${P(b,x)}\\times${P(b,y)}=${P(b,x+y)}$<br>Then divide: $${t}-${x+y}=${a}$, so $\\mathbf{${P(b,a)}}$`))});
 V[4].forEach((it,k)=>qs.push(Q(S5,k+1,it.tex,it.b,it.a,[['M','M1',`for $${it.m}$`,''],['A','A1',`$${P(it.b,it.a)}$`,'cao']],2,it.w)));
 qs.forEach((q,k)=>q.num=k+1);return qs}
const mix=(b,kind,x,y,z)=>{ // kind: 'pm' (b^x)^y × b^z ; 'pd' (b^x)^y ÷ b^z ; 'dp' b^x ÷ ((b^y)^2 × b^z)
 if(kind==='pm')return{b,tex:`\\left(${P(b,x)}\\right)^{${y}}\\times${P(b,z)}`,a:x*y+z,m:`${P(b,x*y)}`,w:`$\\left(${P(b,x)}\\right)^{${y}}=${P(b,x*y)}$<br>$${P(b,x*y)}\\times${P(b,z)}$: $${x*y}+${z}=${x*y+z}$, so $\\mathbf{${P(b,x*y+z)}}$`};
 if(kind==='pd')return{b,tex:`\\dfrac{\\left(${P(b,x)}\\right)^{${y}}}{${P(b,z)}}`,a:x*y-z,m:`${P(b,x*y)}`,w:`$\\left(${P(b,x)}\\right)^{${y}}=${P(b,x*y)}$<br>$${P(b,x*y)}\\div${P(b,z)}$: $${x*y}-${z}=${x*y-z}$, so $\\mathbf{${P(b,x*y-z)}}$`};
 return{b,tex:`\\dfrac{${P(b,x)}}{\\left(${P(b,y)}\\right)^{2}\\times${P(b,z)}}`,a:x-2*y-z,m:`${P(b,2*y+z)}`,w:`Bottom: $\\left(${P(b,y)}\\right)^{2}=${P(b,2*y)}$, then $\\times${P(b,z)}=${P(b,2*y+z)}$<br>$${x}-${2*y+z}=${x-2*y-z}$, so $\\mathbf{${P(b,x-2*y-z)}}$`}};
const sets=[S1,S2,S3,S4,S5];
const qs=build([[[5,4,7],[2,9,6],[7,12,8,1]],[[3,10,4,false],[6,25,9,false],[4,40,15,true]],[[2,5,3],[7,4,6],[5,12,5]],[[3,15,4,6],[2,30,8,2],[7,50,12,18]],[mix(5,'pm',3,4,2),mix(2,'pd',6,3,10),mix(3,'dp',40,5,4)]]);
const shadowQs=build([[[3,5,8],[6,7,11],[2,15,9,1]],[[5,12,7,false],[8,30,13,false],[2,50,26,true]],[[3,4,5],[6,7,3],[2,12,7]],[[5,20,3,9],[6,45,15,5],[3,100,25,35]],[mix(2,'pm',4,5,3),mix(7,'pd',5,4,6),mix(5,'dp',30,4,7)]]);
const which=process.argv[2]||'c';
const exam=which==='c'
 ?{parts:[{type:'alg',form:'power',label:'',unit:'',answer:'5^80'}],marks:2,ms:[['M','M1','for $5^{40}$ or $120-10-30$','or $5^{110}\\div5^{30}$ oe'],['A','A1','$5^{80}$','cao']],workedAnswer:'Bottom: $5^{10}\\times5^{30}=5^{40}$<br>$120-40=80$, so $\\mathbf{5^{80}}$'}
 :{parts:[{type:'alg',form:'power',label:'',unit:'',answer:'3^160'}],marks:1,ms:[['B','B1','$3^{160}$','cao']],workedAnswer:'A power of a power: multiply the powers<br>$20\\times8=160$, so $\\mathbf{3^{160}}$'};
const shadowExam=which==='c'
 ?{question:'Write $\\dfrac{7^{90}}{7^{20}\\times7^{40}}$ as a power of $7$',parts:[{type:'alg',form:'power',label:'',unit:'',answer:'7^30'}],marks:2,workedAnswer:'$7^{20}\\times7^{40}=7^{60}$<br>$90-60=30$, so $\\mathbf{7^{30}}$'}
 :{question:'Write $\\left(2^{15}\\right)^{6}$ as a power of $2$',parts:[{type:'alg',form:'power',label:'',unit:'',answer:'2^90'}],marks:1,workedAnswer:'$15\\times6=90$, so $\\mathbf{2^{90}}$'};
process.stdout.write(JSON.stringify({title:'Index laws',format:'sets3',sets,qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
