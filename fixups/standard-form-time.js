// Upgrade: Paper 2F Q23b, standard form with a calculator (orbits and time). node standard-form-time.js > exam2-q23b-standard-form.json
const f=x=>String(+(+x).toPrecision(12));
const sf=(m,e)=>`${m}\\times10^{${e}}`;
const val=(m,e)=>+(m*Math.pow(10,e)).toPrecision(12);
const big=x=>{const s=f(x);return s.replace(/\B(?=(\d{3})+(?!\d))/g,'\\,')};
function Q(set,pos,question,label,unit,answer,ms,marks,worked){return {set,pos,question,parts:[{type:'num',label,unit,answer,tol:0}],ms,marks,workedAnswer:worked}}
const S1='Standard form as an ordinary number',S2='Dividing numbers in standard form',S3='Converting time to minutes',S4='How many times does it fit?',S5='Time for each one';
const TU={h:['hours',60],d:['days',1440]};
function build(V){const qs=[];
 V[0].forEach(([m,e],k)=>{const v=val(m,e);qs.push(Q(S1,k+1,`Write $${sf(m,e)}$ as an ordinary number.`,'','',v,[['B','B1',`$${big(v)}$`,'cao']],1,`$10^{${e}}$ moves the digits $${e}$ places to the left (multiply by $${big(Math.pow(10,e))}$)<br>$${sf(m,e)}=\\mathbf{${big(v)}}$`))});
 V[1].forEach(([a,ea,b,eb],k)=>{const v=val(a,ea)/val(b,eb);qs.push(Q(S2,k+1,`Work out $\\left(${sf(a,ea)}\\right)\\div\\left(${sf(b,eb)}\\right)$<br>Give your answer as an ordinary number.`,'','',+v.toPrecision(12),[['M','M1',`for $${big(val(a,ea))}\\div${big(val(b,eb))}$`,'or use of the calculator\'s $\\times10^x$ key'],['A','A1',`$${big(v)}$`,'cao']],2,
  `Type it in with the $\\times10^x$ key, or as ordinary numbers:<br>$${big(val(a,ea))}\\div${big(val(b,eb))}=\\mathbf{${big(v)}}$`))});
 V[2].forEach(([n,u],k)=>{const v=n*TU[u][1];qs.push(Q(S3,k+1,`How many minutes are there in $${n}$ ${TU[u][0]}?`,'','minutes',v,[['M','M1',u==='d'?`for $${n}\\times24\\times60$`:`for $${n}\\times60$`,'oe'],['A','A1',`$${big(v)}$`,'cao']],2,
  u==='d'?`$1$ day $=24\\times60=1440$ minutes<br>$${n}\\times1440=\\mathbf{${big(v)}}$ minutes`:`$1$ hour $=60$ minutes<br>$${n}\\times60=\\mathbf{${big(v)}}$ minutes`))});
 V[3].forEach(([txt,a,ea,b,eb,unit,lab],k)=>{const v=val(b,eb)/val(a,ea);qs.push(Q(S4,k+1,txt.replace('{A}',`$${sf(a,ea)}$`).replace('{B}',`$${sf(b,eb)}$`),lab,'',+v.toPrecision(12),[['M','M1',`for $\\left(${sf(b,eb)}\\right)\\div\\left(${sf(a,ea)}\\right)$`,'oe'],['A','A1',`$${big(v)}$`,'cao']],2,
  `Total $\\div$ each one: $${big(val(b,eb))}\\div${big(val(a,ea))}=\\mathbf{${big(v)}}$`))});
 V[4].forEach(([txt,a,ea,b,eb,n,u,what],k)=>{const cnt=val(b,eb)/val(a,ea),mins=n*TU[u][1],v=mins/cnt;qs.push(Q(S5,k+1,txt.replace('{A}',`$${sf(a,ea)}$`).replace('{B}',`$${sf(b,eb)}$`).replace('{T}',`$${n}$ ${n===1?TU[u][0].slice(0,-1):TU[u][0]}`),'','minutes',+v.toPrecision(12),
  [['P','P1',`for $\\left(${sf(b,eb)}\\right)\\div\\left(${sf(a,ea)}\\right)\\ (=${big(cnt)})$`,''],['P','P1',`for $${u==='d'?n+'\\times24\\times60':n+'\\times60'}\\ (=${big(mins)})$`,''],['P','P1',`for $${big(mins)}\\div${big(cnt)}$`,''],['A','A1',`$${big(v)}$`,'cao']],4,
  `Number of ${what}: $${big(val(b,eb))}\\div${big(val(a,ea))}=${big(cnt)}$<br>Time in minutes: ${u==='d'?`$${n}\\times24\\times60=${big(mins)}$`:`$${n}\\times60=${big(mins)}$`}<br>Minutes for each one: $${big(mins)}\\div${big(cnt)}=\\mathbf{${big(v)}}$ minutes`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([
 [[3.6,5],[2.07,3],[4.8,6]],
 [[6,6,2,3],[8.4,5,1.2,2],[1.35,6,4.5,3]],
 [[8,'h'],[2,'d'],[7,'d']],
 [['A lorry travels {A} km on each trip.<br>In one month it travels a total of {B} km.<br>How many trips does it make?',2.4,2,1.2,4,'','Trips'],
  ['One lap of a track is {A} metres.<br>A cyclist rides a total of {B} metres.<br>How many laps does she ride?',4.2,3,1.26,5,'','Laps'],
  ['A printer prints {A} pages each hour.<br>It prints a total of {B} pages.<br>How many hours does it take?',1.5,3,2.7,4,'','Hours']],
 [['A bus travels {A} km on each trip.<br>It travels a total of {B} km in {T}.<br>Each trip takes the same time.<br>How many minutes does each trip take?',3.6,2,2.88,3,2,'d','trips'],
  ['A drone flies {A} metres on each lap.<br>It flies a total of {B} metres in {T}.<br>How many minutes does each lap take?',5,3,1.5,5,1,'d','laps'],
  ['A runner runs {A} metres on each lap.<br>She runs a total of {B} metres in {T}.<br>How many minutes does each lap take?',2.5,3,1.2,5,4,'h','laps']]]);
const exam={parts:[{type:'num',label:'',unit:'minutes',answer:72,tol:0}],marks:4,
 ms:[['P','P1','for $\\left(2.544\\times10^7\\right)\\div\\left(4.24\\times10^4\\right)\\ (=600)$','the number of orbits'],['P','P1','for $30\\times24\\times60\\ (=43\\,200)$','minutes in 30 days'],['P','P1','for $43\\,200\\div600$','or $30\\times24\\div600\\ (=1.2\\text{ hours})$ and $\\times60$'],['A','A1','$72$','cao']],
 workedAnswer:'Number of orbits: $25\\,440\\,000\\div42\\,400=600$<br>Minutes in 30 days: $30\\times24\\times60=43\\,200$<br>Minutes for each orbit: $43\\,200\\div600=\\mathbf{72}$ minutes'};
const shadowQs=build([
 [[2.5,4],[7.01,3],[1.9,7]],
 [[9,6,3,2],[7.2,5,1.8,3],[2.25,6,7.5,2]],
 [[5,'h'],[3,'d'],[10,'d']],
 [['A van travels {A} km on each delivery round.<br>In one year it travels a total of {B} km.<br>How many rounds does it do?',3.2,2,1.6,4,'','Rounds'],
  ['One length of a pool is {A} metres.<br>A swimmer swims a total of {B} metres.<br>How many lengths does he swim?',2.5,1,1.5,3,'','Lengths'],
  ['A machine fills {A} bottles each hour.<br>It fills a total of {B} bottles.<br>How many hours does it take?',2.4,3,6,4,'','Hours']],
 [['A ferry travels {A} km on each crossing.<br>It travels a total of {B} km in {T}.<br>How many minutes does each crossing take?',4.5,1,1.08,3,3,'d','crossings'],
  ['A train travels {A} km on each journey.<br>It travels a total of {B} km in {T}.<br>How many minutes does each journey take?',1.2,2,2.4,3,1,'d','journeys'],
  ['A skater skates {A} metres on each lap.<br>She skates a total of {B} metres in {T}.<br>How many minutes does each lap take?',4,2,1.2,4,2,'h','laps']]]);
const shadowExam={question:'A space station orbits around the Earth.<br>The space station travels a distance of $4.5\\times10^4$ kilometres for each orbit.<br>The space station travels a total of $1.08\\times10^7$ kilometres in $20$ days.<br><br>How many minutes does the space station take to complete each orbit?',
 parts:[{type:'num',label:'',unit:'minutes',answer:120,tol:0}],marks:4,
 workedAnswer:'Number of orbits: $10\\,800\\,000\\div45\\,000=240$<br>Minutes in 20 days: $20\\times24\\times60=28\\,800$<br>$28\\,800\\div240=\\mathbf{120}$ minutes'};
process.stdout.write(JSON.stringify({title:'Standard form: time for each orbit',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
