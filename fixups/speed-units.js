// Upgrade: Paper 3F Q26b, changing km/h into m/s. node speed-units.js > exam3-q26b-speed-units.json
const f=x=>String(+(+x).toFixed(2)), big=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\\,');
const num=(label,unit,a)=>({type:'num',label,unit,answer:a,tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const S1='Changing units of distance and time',S2='Working out a speed',S3='From m/s to bigger units',S4='From km/h to m/s',S5='Show that…';
const TU={h:['hours','hour',3600],min:['minutes','minute',60]};
function build(D){const qs=[];
 D[0].forEach(([v,u],k)=>{if(u==='km'){qs.push(Q(S1,k+1,`How many metres are there in $${f(v)}$ km?`,[num('','m',v*1000)],[['B','B1',`$${big(v*1000)}$`,'']],1,`$1$ km $=1000$ m<br>$${f(v)}\\times1000=\\mathbf{${big(v*1000)}}$ m`))}
  else{const [pl,sg,sec]=TU[u],a=v*sec;qs.push(Q(S1,k+1,`How many seconds are there in $${f(v)}$ ${v===1?sg:pl}?`,[num('','seconds',a)],[['B','B1',`$${big(a)}$`,'']],1,u==='h'?`$1$ hour $=60$ minutes $=60\\times60=3600$ seconds<br>$${f(v)}\\times3600=\\mathbf{${big(a)}}$`:`$1$ minute $=60$ seconds<br>$${f(v)}\\times60=\\mathbf{${big(a)}}$`))}});
 D[1].forEach(([d,du,t,tu,who],k)=>{const s=d/t,unit=du==='km'?'km/h':'m/s';qs.push(Q(S2,k+1,`${who} travels $${big(d)}$ ${du==='km'?'km':'m'} in $${f(t)}$ ${tu}.<br>Work out the average speed in ${unit}.`,[num('Speed',unit,s)],[['M','M1',`for $${big(d)}\\div${f(t)}$`,''],['A','A1',`$${f(s)}$`,'']],2,`Speed $=$ distance $\\div$ time<br>$${big(d)}\\div${f(t)}=\\mathbf{${f(s)}}$ ${unit}`))});
 D[2].forEach(([v,ask],k)=>{let a,q,w,unit;
  if(ask==='min'){a=v*60;unit='m';q=`An object moves at $${v}$ m/s.<br>How many metres does it travel in $1$ minute?`;w=`In $1$ second it travels $${v}$ m<br>$1$ minute $=60$ seconds: $${v}\\times60=\\mathbf{${big(a)}}$ m`}
  else if(ask==='h'){a=v*3600;unit='m';q=`An object moves at $${v}$ m/s.<br>How many metres does it travel in $1$ hour?`;w=`$1$ hour $=3600$ seconds<br>$${v}\\times3600=\\mathbf{${big(a)}}$ m`}
  else{a=v*3.6;unit='km/h';q=`Change a speed of $${v}$ m/s into km/h.`;w=`In $1$ hour: $${v}\\times3600=${big(v*3600)}$ m<br>$${big(v*3600)}$ m $=\\mathbf{${f(a)}}$ km, so $${f(a)}$ km/h`}
  qs.push(Q(S3,k+1,q,[num('',unit,a)],[['M','M1',ask==='kmh'?`for $${v}\\times3600$ or $\\div1000$`:`for $${v}\\times${ask==='min'?60:3600}$`,''],['A','A1',`$${big(a)}$`,'']],2,w))});
 D[3].forEach((v,k)=>{const a=v/3.6;qs.push(Q(S4,k+1,`Change a speed of $${v}$ km/h into m/s.`,[num('','m/s',a)],[['M','M1',`for $${v}\\times1000\\ (=${big(v*1000)})$ or $\\div3600$`,'oe'],['A','A1',`$${f(a)}$`,'']],2,`$${v}$ km $=${big(v*1000)}$ m, travelled in $1$ hour $=3600$ seconds<br>$${big(v*1000)}\\div3600=\\mathbf{${f(a)}}$ m/s`))});
 D[4].forEach((v,k)=>{const a=v/3.6;qs.push(Q(S5,k+1,`Show that a speed of $${v}$ kilometres per hour is equal to a speed of $${f(a)}$ metres per second.<br>Fill in each step.`,
  [num(`$${v}$ km =`,'m',v*1000),num('$1$ hour =','seconds',3600),num(`$${big(v*1000)}\\div3600=$`,'m/s',a)],[['M','M1',`for $${v}\\times1000$ or $\\div3600$`,'or $\\div60\\div60$'],['A','A1',`$${big(v*1000)}\\div3600=${f(a)}$`,'with full working']],2,
  `$${v}$ km $=${v}\\times1000=${big(v*1000)}$ m<br>$1$ hour $=60\\times60=3600$ seconds<br>$${big(v*1000)}\\div3600=\\mathbf{${f(a)}}$ m/s ✓`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[[7.2,'km'],[3,'min'],[0.5,'h']],[[150,'km',2,'hours','A car'],[400,'m',50,'seconds','A runner'],[45,'km',1.5,'hours','A cyclist']],[[20,'min'],[15,'h'],[5,'kmh']],[72,36,90],[126,270,540]]);
const exam={parts:[num('$810$ km =','m',810000),num('$1$ hour =','seconds',3600),num('$810\\,000\\div3600=$','m/s',225)],marks:2,
 ms:[['M','M1','for $810\\times1000\\ (=810\\,000)$ or $\\div3600$','or $\\div60\\div60$'],['A','A1','$810\\,000\\div3600=225$','with full working']],
 workedAnswer:'$810$ km $=810\\times1000=810\\,000$ m<br>$1$ hour $=60\\times60=3600$ seconds<br>$810\\,000\\div3600=\\mathbf{225}$ m/s ✓'};
const shadowQs=build([[[4.6,'km'],[5,'min'],[0.25,'h']],[[210,'km',3,'hours','A coach'],[300,'m',60,'seconds','A swimmer'],[60,'km',2.5,'hours','A rower']],[[25,'min'],[12,'h'],[10,'kmh']],[108,54,18],[144,360,720]]);
const shadowExam={question:'Show that a speed of $630$ kilometres per hour is equal to a speed of $175$ metres per second.',parts:[num('$630$ km =','m',630000),num('$1$ hour =','seconds',3600),num('$630\\,000\\div3600=$','m/s',175)],marks:2,
 workedAnswer:'$630$ km $=630\\,000$ m<br>$1$ hour $=3600$ seconds<br>$630\\,000\\div3600=\\mathbf{175}$ m/s ✓'};
process.stdout.write(JSON.stringify({title:'Changing km/h into m/s',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
