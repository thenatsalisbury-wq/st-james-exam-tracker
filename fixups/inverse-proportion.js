// Upgrade: Paper 1F Q23a, workers and jobs (inverse proportion). node inverse-proportion.js > exam1-q23a-inverse-proportion.json
const f=x=>String(+(+x).toPrecision(10));
const pl=(n,w)=>n===1?w:(w.endsWith('y')&&!/[aeiou]y$/.test(w)?w.slice(0,-1)+'ies':w.endsWith('s')||w.endsWith('sh')||w.endsWith('ch')?w+'es':w+'s');
function Q(set,pos,question,answer,ms,marks,worked){return {set,pos,question,parts:[{type:'num',label:'',unit:'hours',answer:+(+answer).toPrecision(10),tol:0}],ms,marks,workedAnswer:worked}}
const S1='More jobs, same workers',S2='More or fewer workers, same job',S3='How long for 1 worker?',S4='1 worker, more jobs',S5='Workers and jobs both change';
function build(V){const qs=[];
 V[0].forEach(([w,who,h,job,n],k)=>{const a=h*n;qs.push(Q(S1,k+1,`$${w}$ ${pl(w,who)} ${w===1?'takes':'take'} $${h}$ hours to ${job[0]} $1$ ${job[1]}.<br>How many hours will ${w===1?'it':'they'} take to ${job[0]} $${n}$ ${pl(n,job[1])}?`,a,[['M','M1',`for $${h}\\times${n}$`,'oe'],['A','A1',`$${f(a)}$`,'cao']],2,
  `The same ${pl(w,who)} ${w===1?'does':'do'} $${n}$ times as much work, so it takes $${n}$ times as long<br>$${h}\\times${n}=\\mathbf{${f(a)}}$ hours`))});
 V[1].forEach(([w,who,h,job,w2],k)=>{const a=w*h/w2;qs.push(Q(S2,k+1,`$${w}$ ${pl(w,who)} ${w===1?'takes':'take'} $${h}$ hours to ${job[0]} $1$ ${job[1]}.<br>How many hours would $${w2}$ ${pl(w2,who)} take to ${job[0]} $1$ ${job[1]}?`,a,[['M','M1',`for $${w}\\times${h}\\ (=${w*h})$`,''],['A','A1',`$${f(a)}$`,'cao']],2,
  `${w2>w?'More':'Fewer'} ${pl(2,who)} means ${w2>w?'less':'more'} time (inverse proportion)<br>Total work $=${w}\\times${h}=${w*h}$ ${who}-hours<br>$${w*h}\\div${w2}=\\mathbf{${f(a)}}$ hours`))});
 V[2].forEach(([w,who,h,job],k)=>{const a=w*h;qs.push(Q(S3,k+1,`$${w}$ ${pl(w,who)} ${w===1?'takes':'take'} $${h}$ hours to ${job[0]} $1$ ${job[1]}.<br>How many hours would $1$ ${who} take to ${job[0]} the ${job[1]}?`,a,[['M','M1',`for $${w}\\times${h}$`,''],['A','A1',`$${f(a)}$`,'cao']],2,
  `$1$ ${who} does the work of all $${w}$ alone, so it takes $${w}$ times as long<br>$${w}\\times${h}=\\mathbf{${f(a)}}$ hours`))});
 V[3].forEach(([w,who,h,job,n],k)=>{const a=w*h*n;qs.push(Q(S4,k+1,`$${w}$ ${pl(w,who)} ${w===1?'takes':'take'} $${h}$ hours to ${job[0]} $1$ ${job[1]}.<br>How many hours would $1$ ${who} take to ${job[0]} $${n}$ ${pl(n,job[1])}?`,a,[['M','M1',`for $${w}\\times${h}\\ (=${w*h})$`,''],['M','M1',`for $${w*h}\\times${n}$`,''],['A','A1',`$${f(a)}$`,'cao']],3,
  `$1$ ${who}, $1$ ${job[1]}: $${w}\\times${h}=${w*h}$ hours<br>$1$ ${who}, $${n}$ ${pl(n,job[1])}: $${w*h}\\times${n}=\\mathbf{${f(a)}}$ hours`))});
 V[4].forEach(([w,who,h,job,w2,n],k)=>{const a=w*h*n/w2;qs.push(Q(S5,k+1,`$${w}$ ${pl(w,who)} ${w===1?'takes':'take'} $${h}$ hours to ${job[0]} $1$ ${job[1]}.<br>How many hours will $${w2}$ ${pl(w2,who)} take to ${job[0]} $${n}$ ${pl(n,job[1])}?`,a,[['P','P1',`for $${w}\\times${h}\\ (=${w*h})$`,'hours for 1 '+who],['P','P1',`for $${w*h}\\times${n}\\div${w2}$`,'oe'],['A','A1',`$${f(a)}$`,'cao']],3,
  `$1$ ${who}, $1$ ${job[1]}: $${w}\\times${h}=${w*h}$ hours<br>$1$ ${who}, $${n}$ ${pl(n,job[1])}: $${w*h}\\times${n}=${w*h*n}$ hours<br>$${w2}$ ${pl(w2,who)}: $${w*h*n}\\div${w2}=\\mathbf{${f(a)}}$ hours`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([
 [[2,'worker',6,['paint','fence'],3],[1,'cleaner',5,['clean','room'],4],[3,'gardener',4.5,['dig','bed'],6]],
 [[4,'worker',6,['build','shed'],3],[6,'machine',10,['fill','tank'],5],[2,'pump',15,['empty','pond'],3]],
 [[3,'builder',12,['build','wall']],[5,'worker',8,['tile','floor']],[4,'painter',7.5,['paint','hall']]],
 [[2,'painter',10,['paint','house'],3],[4,'cleaner',3,['clean','office'],5],[6,'worker',4,['lay','path'],2]],
 [[2,'gardener',6,['plant','garden'],3,4],[4,'builder',9,['build','wall'],5,2],[5,'worker',8,['paint','house'],2,3]]]);
const exam={parts:[{type:'num',label:'(a)',unit:'hours',answer:45,tol:0},{type:'choice',label:'(b) Which is an assumption you made in part (a)?',options:['All the workers work at the same rate','The workers get faster on each house','The houses are different sizes','More workers means it takes longer'],answer:0}],marks:4,
 ms:[['P','P1','for $3\\times12\\ (=36)$','hours for 1 worker to paint 1 house'],['P','P1','for $36\\times5\\div4$','oe, e.g. $12\\times\\frac34\\times5$'],['A','A1','$45$','cao'],['C','C1','(b) e.g. all workers work at the same rate','or: the houses are all the same size']],
 workedAnswer:'(a) $1$ worker, $1$ house: $3\\times12=36$ hours<br>$1$ worker, $5$ houses: $36\\times5=180$ hours<br>$4$ workers: $180\\div4=\\mathbf{45}$ hours<br>(b) We assumed <b>all the workers work at the same rate</b> (and the houses are the same size)'};
const shadowQs=build([
 [[3,'worker',4,['paint','fence'],5],[1,'cleaner',6,['clean','room'],3],[2,'gardener',2.5,['dig','bed'],4]],
 [[3,'worker',8,['build','shed'],4],[5,'machine',12,['fill','tank'],6],[4,'pump',9,['empty','pond'],3]],
 [[4,'builder',9,['build','wall']],[6,'worker',5,['tile','floor']],[2,'painter',8.5,['paint','hall']]],
 [[3,'painter',6,['paint','house'],2],[5,'cleaner',2,['clean','office'],4],[2,'worker',7,['lay','path'],3]],
 [[3,'gardener',4,['plant','garden'],2,5],[2,'builder',15,['build','wall'],6,4],[4,'worker',6,['paint','house'],3,2]]]);
const shadowExam={question:'$4$ workers take $15$ hours to paint $1$ house.<br>(a) How many hours will $6$ workers take to paint $3$ of these houses?<br>(b) State one assumption you made in part (a).',parts:[{type:'num',label:'(a)',unit:'hours',answer:30,tol:0},{type:'choice',label:'(b) Which is an assumption you made in part (a)?',options:['All the workers work at the same rate','The workers get faster on each house','The houses are different sizes','More workers means it takes longer'],answer:0}],marks:4,
 workedAnswer:'$1$ worker, $1$ house: $4\\times15=60$ hours<br>$1$ worker, $3$ houses: $180$ hours<br>$6$ workers: $180\\div6=\\mathbf{30}$ hours<br>(b) All the workers work at the same rate'};
process.stdout.write(JSON.stringify({also:['23b'],title:'Workers and time (inverse proportion)',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
