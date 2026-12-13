// Upgrade: Paper 1F Q21a+b+c / 1H Q3a+b+c, probability tables, finding totals and relative frequency. node probability-tables.js > exam1-q21a-probability-tables.json
const f=x=>String(+(+x).toFixed(6));
const num=(label,a)=>({type:'num',label,unit:'',answer:+(+a).toFixed(6),tol:0});
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
// the paper's table: a row of colours and a row of probabilities ('' or a letter for a gap)
function table(head,cols,ps){if(ps.every(p=>typeof p==='number')&&Math.abs(ps.reduce((a,b)=>a+b,0)-1)>1e-9)throw new Error('table does not add to 1: '+ps);const td='border:1.5px solid #333;padding:6px 10px;text-align:center',th=td+';font-weight:bold;text-align:left';
 return `<div style="margin:8px 0"><table style="border-collapse:collapse;margin:0 auto;font-size:16px"><tr><td style="${th}">${head[0]}</td><td style="${th}">${head[1]}</td></tr>${cols.map((c,k)=>`<tr><td style="${td}">${c}</td><td style="${td}">${typeof ps[k]==='number'?'$'+f(ps[k])+'$':ps[k]}</td></tr>`).join('')}</table></div>`}
const bag=(things,what)=>`In a bag there are only ${things.slice(0,-1).join(' counters, ')} counters and ${things[things.length-1]} counters.<br>A counter is taken at random from the bag.<br>The table shows the probability of taking each colour of counter.`;
const sum=a=>a.reduce((x,y)=>x+y,0);
const S1='Probabilities add up to 1',S2='The probability of not happening',S3='Finding how many',S4='Relative frequency',S5='Exam-style: all three parts';
function build(D){const qs=[];
 // set 1: missing probability
 D[0].forEach(([cols,ps,gap],i)=>{const shown=ps.map((p,k)=>k===gap?'':p),miss=1-sum(ps.filter((_,k)=>k!==gap));
  qs.push(Q(S1,i+1,bag(cols)+table(['Colour','Probability'],cols,shown)+`Work out the probability of taking ${/^[aeiou]/.test(cols[gap])?'an':'a'} ${cols[gap]} counter.`,[num('Probability',miss)],[['M','M1',`for $1-(${ps.filter((_,k)=>k!==gap).map(f).join('+')})$`,''],['A','A1',`$${f(miss)}$`,'oe']],2,
   `All the probabilities add up to $1$<br>$${ps.filter((_,k)=>k!==gap).map(f).join('+')}=${f(1-miss)}$<br>$1-${f(1-miss)}=\\mathbf{${f(miss)}}$`))});
 // set 2: not / or
 D[1].forEach(([cols,ps,kind,a,b],i)=>{let ans,txt,w;
  if(kind==='not'){ans=1-ps[a];txt=`Work out the probability of taking a counter that is <b>not</b> ${cols[a]}.`;w=`P(not ${cols[a]}) $=1-$ P(${cols[a]})<br>$1-${f(ps[a])}=\\mathbf{${f(ans)}}$`}
  else{ans=ps[a]+ps[b];txt=`Work out the probability of taking a counter that is ${cols[a]} or ${cols[b]}.`;w=`A counter cannot be both colours, so add<br>$${f(ps[a])}+${f(ps[b])}=\\mathbf{${f(ans)}}$`}
  qs.push(Q(S2,i+1,bag(cols)+table(['Colour','Probability'],cols,ps)+txt,[num('Probability',ans)],[['B','B1',`$${f(ans)}$`,'oe']],1,w))});
 // set 3: how many
 D[2].forEach(([cols,ps,kind,a,n,b],i)=>{let ans,txt,w,ms;
  if(kind==='expect'){ans=n*ps[a];txt=`There are $${n}$ counters in the bag.<br>How many ${cols[a]} counters are there?`;w=`$${f(ps[a])}$ of the counters are ${cols[a]}<br>$${n}\\times${f(ps[a])}=\\mathbf{${f(ans)}}$`;ms=[['M','M1',`for $${n}\\times${f(ps[a])}$`,''],['A','A1',`$${f(ans)}$`,'cao']]}
  else if(kind==='total'){ans=n/ps[a];txt=`There are $${n}$ ${cols[a]} counters in the bag.<br>Work out the total number of counters in the bag.`;w=`$${f(ps[a])}$ of the total is $${n}$<br>Total $=${n}\\div${f(ps[a])}=\\mathbf{${f(ans)}}$<br><span style="color:#b71c1c">Divide, do not multiply: the total must be bigger than ${n}</span>`;ms=[['P','P1',`for $${n}\\div${f(ps[a])}$`,'oe'],['A','A1',`$${f(ans)}$`,'cao']]}
  else{const T=n/ps[a];ans=T*ps[b];txt=`There are $${n}$ ${cols[a]} counters in the bag.<br>How many ${cols[b]} counters are in the bag?`;w=`Total $=${n}\\div${f(ps[a])}=${f(T)}$<br>${cols[b][0].toUpperCase()+cols[b].slice(1)}: $${f(T)}\\times${f(ps[b])}=\\mathbf{${f(ans)}}$`;ms=[['P','P1',`for $${n}\\div${f(ps[a])}$`,`$=${f(T)}$`],['P','P1',`for $${f(T)}\\times${f(ps[b])}$`,''],['A','A1',`$${f(ans)}$`,'cao']]}
  if(!Number.isInteger(+ans.toFixed(6)))throw new Error('not whole '+ans);
  qs.push(Q(S3,i+1,bag(cols)+table(['Colour','Probability'],cols,ps)+txt,[num('Answer',ans)],ms,ms.length,w))});
 // set 4: relative frequency
 D[3].forEach(([kind,t,a,b],i)=>{let ans,txt,w,ms;
  if(kind==='est'){ans=a/b;txt=`${t}<br>Give your answer as a decimal.`;w=`Estimate $=\\dfrac{\\text{number of times it happened}}{\\text{number of goes}}=\\dfrac{${a}}{${b}}=\\mathbf{${f(ans)}}$`;ms=[['M','M1',`for $\\frac{${a}}{${b}}$`,''],['A','A1',`$${f(ans)}$`,'oe']]}
  else{ans=a*b;txt=t;w=`Expected number $=$ probability $\\times$ number of goes<br>$${f(a)}\\times${b}=\\mathbf{${f(ans)}}$`;ms=[['M','M1',`for $${f(a)}\\times${b}$`,''],['A','A1',`$${f(ans)}$`,'cao']]}
  qs.push(Q(S4,i+1,txt,[num(kind==='est'?'Estimate':'Expected number',ans)],ms,2,w))});
 // set 5: all three parts
 D[4].forEach(([cols,ps,a,b,n,ex,pos],i)=>{const T=n/ps[b];
  qs.push(Q(S5,i+1,bag(cols)+table(['Colour','Probability'],cols,ps)+`(a) Work out the probability of taking a counter that is <b>not</b> ${cols[a]}.<br>There are $${n}$ ${cols[b]} counters in the bag.<br>(b) Work out the total number of counters in the bag.<br>${ex.text}<br>(c) Explain what ${ex.who} could do differently to get a better estimate.`,
   [num('(a) Probability',1-ps[a]),num('(b) Total',T),ch('(c) Choose the best answer',[ex.right,...ex.wrong],pos)],
   [['B','B1',`(a) $${f(1-ps[a])}$`,'oe'],['P','P1',`(b) for $${n}\\div${f(ps[b])}$`,''],['A','A1',`(b) $${f(T)}$`,'cao'],['C','C1',`(c) ${ex.right.toLowerCase()}`,'']],4,
   `(a) $1-${f(ps[a])}=\\mathbf{${f(1-ps[a])}}$<br>(b) $${n}\\div${f(ps[b])}=\\mathbf{${f(T)}}$<br>(c) <b>${ex.right}</b>: more goes give a more reliable estimate`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const C4=['blue','green','red','yellow'],C4b=['red','white','black','orange'],C3=['pink','purple','grey'];
const EX=(who,thing,a,b,right,wrong)=>({who,text:`${who} ${thing} $${b}$ times. It ${a.split('|')[0]} $${a.split('|')[1]}$ times.<br>${who} estimates the probability as $\\dfrac{${a.split('|')[1]}}{${b}}$`,right,wrong});
const qs=build([
 [[C4,[0.3,0.25,0.15,0.3],3],[C3,[0.45,0.2,0.35],1],[C4b,[0.1,0.35,0.4,0.15],0]],
 [[C4,[0.15,0.35,0.2,0.3],'not',1],[C4b,[0.25,0.1,0.45,0.2],'or',0,3],[C3,[0.42,0.33,0.25],'not',2]],
 [[C4,[0.2,0.25,0.15,0.4],'expect',2,60],[C4b,[0.3,0.2,0.1,0.4],'total',0,24],[C4,[0.15,0.35,0.1,0.4],'other',0,18,3]],
 [['est','A dice is rolled $50$ times. It lands on six $12$ times. Work out an estimate for the probability of rolling a six.',12,50],
  ['est','A spinner is spun $150$ times. It lands on red $45$ times. Work out an estimate for the probability of landing on red.',45,150],
  ['exp','The probability that a biased coin lands on heads is $0.65$<br>The coin is thrown $200$ times.<br>Work out an estimate for the number of times it lands on heads.',0.65,200]],
 [[C4,[0.25,0.15,0.4,0.2],2,1,24,EX('Mia','spins a spinner','lands on blue|7',20,'Spin the spinner more times',['Use a different spinner','Spin two spinners at the same time','Say the probability is exactly a quarter']),0],
  [C4b,[0.35,0.15,0.3,0.2],0,3,50,EX('Ravi','rolls a biased dice','lands on six|4',15,'Roll the dice more times',['Use a fair dice','Roll more than one dice','Say the probability is exactly one sixth']),2],
  [C4,[0.1,0.45,0.25,0.2],1,0,12,EX('Leah','drops a drawing pin','lands point up|11',25,'Drop the drawing pin more times',['Use a different drawing pin','Drop two drawing pins at once','Say the probability is exactly a half']),3]]]);
const exam={parts:[num('(a) Probability',0.7),num('(b) Total',200),ch('(c) Choose the best answer',['Throw the coin more times','Use a fair coin','Use more than one coin','Say the probability is 0.65'],1)],marks:4,
 ms:[['B','B1','(a) $0.7$','oe'],['P','P1','(b) for $40\\div0.2$','or $40\\div2\\times10$'],['A','A1','(b) $200$','cao'],['C','C1','(c) throw the coin more times','not "use a fair coin" or "use more coins"']],
 workedAnswer:'(a) P(not green) $=1-0.3=\\mathbf{0.7}$<br>(b) $0.2$ of the counters are blue, and there are $40$ blue<br>Total $=40\\div0.2=\\mathbf{200}$<br>(c) <b>Throw the coin more times</b>: more throws give a more reliable estimate'};
const shadowQs=build([
 [[C4,[0.2,0.35,0.1,0.35],2],[C3,[0.3,0.25,0.45],0],[C4b,[0.15,0.25,0.4,0.2],3]],
 [[C4,[0.25,0.4,0.15,0.2],'not',3],[C4b,[0.3,0.15,0.35,0.2],'or',1,2],[C3,[0.18,0.47,0.35],'not',0]],
 [[C4,[0.3,0.1,0.25,0.35],'expect',0,80],[C4b,[0.25,0.15,0.4,0.2],'total',2,32],[C4,[0.2,0.3,0.15,0.35],'other',2,9,1]],
 [['est','A dice is rolled $40$ times. It lands on four $9$ times. Work out an estimate for the probability of rolling a four.',9,40],
  ['est','A spinner is spun $120$ times. It lands on green $42$ times. Work out an estimate for the probability of landing on green.',42,120],
  ['exp','The probability that a biased dice lands on six is $0.3$<br>The dice is rolled $150$ times.<br>Work out an estimate for the number of times it lands on six.',0.3,150]],
 [[C4,[0.3,0.2,0.15,0.35],0,2,21,EX('Sam','spins a spinner','lands on red|6',20,'Spin the spinner more times',['Use a different spinner','Spin two spinners at the same time','Say the probability is exactly a quarter']),1],
  [C4b,[0.2,0.25,0.35,0.2],1,0,30,EX('Ella','throws a biased coin','lands on tails|9',16,'Throw the coin more times',['Use a fair coin','Throw more than one coin','Say the probability is exactly a half']),0],
  [C4,[0.35,0.1,0.3,0.25],3,1,8,EX('Josh','rolls a biased dice','lands on one|3',12,'Roll the dice more times',['Use a fair dice','Roll more than one dice','Say the probability is exactly one sixth']),2]]]);
const shadowExam={question:bag(C4)+table(['Colour','Probability'],C4,[0.25,0.35,0.15,0.25])+'(a) Work out the probability of taking a counter that is <b>not</b> red.<br><br>There are $24$ red counters in the bag.<br>(b) Work out the total number of counters in the bag.<br><br>Nadia has a biased coin. She throws the coin $20$ times. The coin lands on tails $7$ times.<br>Nadia estimates the probability that the coin lands on tails as $\\dfrac{7}{20}$<br>(c) Explain what Nadia could do differently to find a better estimate for the probability that the coin lands on tails.',
 parts:[num('(a) Probability',0.85),num('(b) Total',160),ch('(c) Choose the best answer',['Throw the coin more times','Use a fair coin','Use more than one coin','Say the probability is 0.35'],2)],marks:4,
 workedAnswer:'(a) $1-0.15=\\mathbf{0.85}$<br>(b) $24\\div0.15=\\mathbf{160}$<br>(c) <b>Throw the coin more times</b>'};
process.stdout.write(JSON.stringify({also:['21b','21c'],title:'Probability tables and estimates',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
