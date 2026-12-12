// Upgrade: Paper 2F Q25, error intervals (what is wrong with Lewis's method). node error-intervals.js > exam2-q25-error-intervals.json
const f=x=>String(+(+x).toPrecision(10));
const num=(label,ans,unit)=>({type:'num',label,unit:unit||'',answer:+(+ans).toPrecision(10),tol:0});
const ch=(options,answer,label)=>({type:'choice',label:label||'',options,answer});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const acc=a=>({10:'the nearest $10$',5:'the nearest $5$',1:'the nearest whole number',0.1:'$1$ decimal place',100:'the nearest $100$',0.5:'the nearest $0.5$',2:'the nearest $2$',0.01:'$2$ decimal places'}[a]);
const S1='Half of the rounding unit',S2='Lower and upper bounds',S3='Choose the error interval',S4='Spot the mistake',S5='Bounds in context';
function build(V){const qs=[];
 V[0].forEach((a,k)=>qs.push(Q(S1,k+1,`A number is rounded to ${acc(a)}.<br>What is the most it could have been rounded up or down by?`,[num('',a/2)],
  [['B','B1',`$${f(a/2)}$`,'cao']],1,`The rounding unit is $${f(a)}$<br>Half of it: $${f(a)}\\div2=\\mathbf{${f(a/2)}}$`)));
 V[1].forEach(([v,a,unit],k)=>qs.push(Q(S2,k+1,`${({kg:'A mass',g:'A mass',s:'A time'})[unit]||'A length'} is $${f(v)}$ ${unit}, correct to ${acc(a)}.<br>Write down the lower bound and the upper bound.`,[num('Lower bound',v-a/2,unit),num('Upper bound',v+a/2,unit)],
  [['M','M1',`for $${f(a/2)}$ seen`,''],['A','A1',`$${f(v-a/2)}$ and $${f(v+a/2)}$`,'']],2,`Half of $${f(a)}$ is $${f(a/2)}$<br>Lower: $${f(v)}-${f(a/2)}=\\mathbf{${f(v-a/2)}}$, upper: $${f(v)}+${f(a/2)}=\\mathbf{${f(v+a/2)}}$`)));
 V[2].forEach(([v,a,order],k)=>{const lo=v-a/2,hi=v+a/2;const opts=[`$${f(lo)}\\leqslant x\\lt ${f(hi)}$`,`$${f(v-a)}\\leqslant x\\lt ${f(v+a)}$`,`$${f(lo)}\\lt x\\leqslant${f(hi)}$`,(a>=1?`$${f(v-0.5)}\\leqslant x\\lt ${f(v+0.5)}$`:`$${f(v-a)}\\leqslant x\\lt ${f(v)}$`)];
  const o=order.map(i=>opts[i]);qs.push(Q(S3,k+1,`$x=${f(v)}$, correct to ${acc(a)}.<br>Which is the error interval for $x$?`,[ch(o,order.indexOf(0),'Look at each answer, then choose one')],
  [['B','B1',o[order.indexOf(0)],'']],1,`Half of $${f(a)}$ is $${f(a/2)}$, so from $${f(lo)}$ up to $${f(hi)}$<br>The lower bound is included ($\\leqslant$); the upper bound is not ($<$), because $${f(hi)}$ would round up<br>$\\mathbf{${f(lo)}\\leqslant x\\lt ${f(hi)}}$`))});
 V[3].forEach((it,k)=>qs.push(Q(S4,k+1,it.q,[ch(it.o,it.a,'What is wrong? Look at each answer, then choose one')],[['B','B1',it.o[it.a],'oe']],1,it.w)));
 V[4].forEach(([txt,v,a,unit],k)=>qs.push(Q(S5,k+1,txt+`<br>Write down the error interval for this.`,[num('Lower bound',v-a/2,unit),num('Upper bound',v+a/2,unit)],
  [['B','B1',`$${f(v-a/2)}$`,''],['B','B1',`$${f(v+a/2)}$`,'']],2,`Half of $${f(a)}$ is $${f(a/2)}$<br>$\\mathbf{${f(v-a/2)}\\leqslant}$ value $\\mathbf{\\lt ${f(v+a/2)}}$`)));
 qs.forEach((q,k)=>q.num=k+1);return qs}
const wrongs=(v,a,lo,hi,kind)=>{const W={half:`They added and subtracted $${f(a)}$; it should be half of $${f(a)}$, which is $${f(a/2)}$`,signs:`The signs are the wrong way round: it should be $\\leqslant$ at the lower bound and $<$ at the upper bound`,unit:`They used the wrong rounding unit: it should be half of $${f(a)}$`,fine:`Nothing is wrong`};return W[kind]};
const qs=build([
 [10,5,0.1],
 [[40,10,'cm'],[80,5,'cm'],[6.3,0.1,'m']],
 [[60,10,[1,0,2,3]],[35,5,[2,1,3,0]],[4.7,0.1,[0,3,1,2]]],
 [{q:'Amir is asked for the error interval of a mass, $70$ kg correct to the nearest $10$ kg.<br>He writes: $\\quad60\\leqslant m\\lt 80$',o:[`He should have used $5$, half of $10$: $65\\leqslant m\\lt 75$`,`The signs are the wrong way round`,`He should have written $69\\leqslant m<71$`,`Nothing is wrong`],a:0,w:'For the nearest $10$, the most it can be out by is half of $10$, which is $5$<br>So $\\mathbf{65\\leqslant m<75}$'},
  {q:'Beth is asked for the error interval of a time, $25$ seconds correct to the nearest $5$ seconds.<br>She writes: $\\quad20\\leqslant t\\lt 30$',o:[`She should have used $1$, not $5$`,`The upper bound should be $25$`,`She should have used $2.5$, half of $5$: $22.5\\leqslant t\\lt 27.5$`,`Nothing is wrong`],a:2,w:'Half of $5$ is $2.5$, so $\\mathbf{22.5\\leqslant t<27.5}$'},
  {q:'Cal is asked for the error interval of a length, $8.4$ cm correct to $1$ decimal place.<br>He writes: $\\quad8.35\\lt l\\leqslant8.45$',o:[`He should have used $0.5$`,`The signs are the wrong way round: $8.35\\leqslant l\\lt 8.45$`,`The lower bound should be $8.3$`,`Nothing is wrong`],a:1,w:'The lower bound is included and the upper bound is not<br>$\\mathbf{8.35\\leqslant l\\lt 8.45}$'}],
 [['The mass of a parcel is $250$ g, correct to the nearest $10$ g.',250,10,'g'],['The height of a tree is $12$ m, correct to the nearest metre.',12,1,'m'],['The length of a pencil is $14.5$ cm, correct to the nearest $0.5$ cm.',14.5,0.5,'cm']]]);
const exam={parts:[ch([`He should have subtracted $5$ and added $5$ to the other side`,`He should have used $\\leqslant$ at both ends`,`He should have used $2.5$, half of $5$, not $5$`,`He should have rounded to the nearest $10$ first`],2,'What is wrong with Lewis\'s method? Look at each answer, then choose one')],marks:1,
 ms:[['B','B1','He used $5$ when it should be $2.5$ (half of $5$)','accept a correct interval $77.5\\leqslant h\\lt 82.5$ with a reason']],
 workedAnswer:'Correct to the nearest $5$ cm means the height could be up to half of $5$, which is $2.5$, either side of $80$<br>Lewis used $5$, not $2.5$. It should be $\\mathbf{77.5\\leqslant\\text{height}\\lt 82.5}$'};
const shadowQs=build([
 [100,2,0.01],
 [[30,10,'kg'],[45,5,'cm'],[2.8,0.1,'m']],
 [[90,10,[3,1,0,2]],[15,5,[0,2,1,3]],[7.2,0.1,[2,0,3,1]]],
 [{q:'Dan is asked for the error interval of a mass, $50$ g correct to the nearest $10$ g.<br>He writes: $\\quad40\\leqslant m\\lt 60$',o:[`The signs are the wrong way round`,`He should have used $5$, half of $10$: $45\\leqslant m\\lt 55$`,`He should have written $49\\leqslant m<51$`,`Nothing is wrong`],a:1,w:'Half of $10$ is $5$, so $\\mathbf{45\\leqslant m<55}$'},
  {q:'Eve is asked for the error interval of a speed, $60$ mph correct to the nearest $5$ mph.<br>She writes: $\\quad57.5\\leqslant s\\lt 62.5$',o:[`She should have used $5$`,`The upper bound should be $62$`,`The signs are the wrong way round`,`Nothing is wrong`],a:3,w:'Half of $5$ is $2.5$ and the signs are right<br>$\\mathbf{57.5\\leqslant s\\lt 62.5}$ is correct'},
  {q:'Fin is asked for the error interval of a length, $3.6$ m correct to $1$ decimal place.<br>He writes: $\\quad3.55\\lt l\\leqslant3.65$',o:[`He should have used $0.5$`,`The lower bound should be $3.5$`,`The signs are the wrong way round: $3.55\\leqslant l\\lt 3.65$`,`Nothing is wrong`],a:2,w:'$\\mathbf{3.55\\leqslant l\\lt 3.65}$'}],
 [['The mass of a bag is $350$ g, correct to the nearest $10$ g.',350,10,'g'],['The length of a room is $7$ m, correct to the nearest metre.',7,1,'m'],['The time for a race is $11.5$ s, correct to the nearest $0.5$ s.',11.5,0.5,'s']]]);
const shadowExam={question:'The mass of a bag is $40$ kg, correct to the nearest $10$ kg.<br>Zoe is asked to write down the error interval for the mass.<br>Here is her working.<div style="text-align:center;margin:8px 0">$40-10\\leqslant\\text{mass}\\lt 40+10$<br>$30\\leqslant\\text{mass}\\lt 50$</div>Zoe\'s method is wrong. Explain what is wrong with Zoe\'s method.',
 parts:[ch([`She should have used $\\leqslant$ at both ends`,`She should have used $5$, half of $10$, not $10$`,`She should have used $1$, not $10$`,`The lower bound should be $40$`],1,'What is wrong? Look at each answer, then choose one')],marks:1,workedAnswer:'Half of $10$ is $5$, so it should be $\\mathbf{35\\leqslant\\text{mass}\\lt 45}$'};
process.stdout.write(JSON.stringify({title:'Error intervals',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
