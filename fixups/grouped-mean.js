// Upgrade: Paper 3F Q24 / 3H Q4, estimating the mean from grouped data. node grouped-mean.js > exam3-q24-grouped-mean.json
const f=x=>String(+(+x).toFixed(4));
const num=(label,a,unit)=>({type:'num',label,unit:unit||'',answer:+(+a).toFixed(4),tol:0});
const money=(label,a)=>({type:'money',label,answer:+(+a).toFixed(2)});
// options: the first one is right; it is moved to position pos
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const mid=([a,b])=>(a+b)/2;
const ivl=([a,b],v)=>`$${f(a)}\\lt ${v}\\le ${f(b)}$`;
// grouped frequency table. head: column heading; v: the letter; cls: [[lo,hi]]; fr: frequencies; extra: 'mid' shows a midpoint column,
// 'midfx' shows a frequency × midpoint column instead
function table(head,v,cls,fr,extra){const wide=extra&&extra!=='mid',td=`padding:5px ${extra?8:12}px;border:1px solid #333;text-align:center;white-space:nowrap`,th=td+';font-weight:bold;background:#f3f5f8;line-height:1.25';
 const hd=head.replace(' (','<br>(');
 let h=`<div style="margin:8px 0;overflow-x:auto"><table style="border-collapse:collapse;margin:0 auto;font-size:${extra?15:16}px"><tr><th style="${th}">${hd}</th><th style="${th}">Frequency</th>`;
 if(extra==='mid')h+=`<th style="${th}">Midpoint</th>`;if(extra==='midfx')h+=`<th style="${th}">Frequency<br>$\\times$ midpoint</th>`;
 h+='</tr>';
 cls.forEach((c,i)=>{h+=`<tr><td style="${td}">${ivl(c,v)}</td><td style="${td}">$${fr[i]}$</td>`;
  if(extra==='mid')h+=`<td style="${td}">$${f(mid(c))}$</td>`;
  if(extra==='midfx')h+=`<td style="${td}">$${f(mid(c)*fr[i])}$</td>`;
  h+='</tr>'});
 return h+'</table></div>'}
const sum=a=>a.reduce((x,y)=>x+y,0);
const fx=(cls,fr)=>cls.map((c,i)=>mid(c)*fr[i]);
// the worked answer and mark scheme for a full estimate of the mean
function meanWork(cls,fr,unit){const p=fx(cls,fr),S=sum(p),N=sum(fr),m=S/N;
 return {m,S,N,work:`Midpoints: ${cls.map(c=>`$${f(mid(c))}$`).join(', ')}<br>Frequency $\\times$ midpoint: ${cls.map((c,i)=>`$${fr[i]}\\times${f(mid(c))}=${f(p[i])}$`).join(', ')}<br>Total $=${f(S)}$, total frequency $=${N}$<br>Mean $\\approx ${f(S)}\\div${N}=\\mathbf{${unit==='£'?'\\text{£}':''}${f(m)}}$${unit&&unit!=='£'?' '+unit:''}`,
  ms:[['M','M1',`for $5$ products $f\\times x$ using midpoints`,`eg ${cls.slice(0,2).map((c,i)=>`$${fr[i]}\\times${f(mid(c))}$`).join(', ')} … or $${f(S)}$`],['M','M1',`for $\\Sigma fx\\div${N}$`,`eg $${f(S)}\\div${N}$`],['A','A1',`$${f(m)}$`,'cao']]}}
const ok=x=>{if(Math.abs(x*100-Math.round(x*100))>1e-9)throw new Error('mean not 2dp: '+x);return x};
const S1='Midpoints of class intervals',S2='Frequency × midpoint',S3='Mean from the totals',S4='Estimating the mean from a table',S5='Exam-style: estimate the mean';
function build(D){const qs=[];
 // set 1: midpoints
 D[0].forEach(([c,v,what,unit],k)=>qs.push(Q(S1,k+1,`A class interval for ${what} is ${ivl(c,v)}<br>Work out the midpoint of this class interval.`,[num('Midpoint',mid(c),unit)],[['B','B1',`$${f(mid(c))}$`,'']],1,
  `Add the two ends and halve: $(${f(c[0])}+${f(c[1])})\\div2=\\mathbf{${f(mid(c))}}$`)));
 // set 2: frequency × midpoint
 {const [c,n,v,who,what,unit]=D[1][0],m=mid(c);
  qs.push(Q(S2,1,`${n} ${who} each have ${what} in the class ${ivl(c,v)}<br>Use the midpoint to estimate the <b>total</b> for these ${n} ${who}.`,[unit==='£'?money('Total',m*n):num('Total',m*n,unit)],[['M','M1',`for $${n}\\times${f(m)}$`,''],['A','A1',`$${f(m*n)}$`,'']],2,
   `Midpoint $=(${f(c[0])}+${f(c[1])})\\div2=${f(m)}$<br>Each of the ${n} ${who} counts as $${f(m)}$<br>$${n}\\times${f(m)}=\\mathbf{${f(m*n)}}$`))}
 D[1].slice(1).forEach(([head,v,cls,fr,showMid],k)=>{const p=fx(cls,fr),S=sum(p);
  qs.push(Q(S2,k+2,`The table shows some information.`+table(head,v,cls,fr,showMid?'mid':'')+`Work out the total of frequency $\\times$ midpoint for the whole table.`,[num('Total',S)],
   [['M','M1',`for ${cls.length} products $f\\times x$`,''],['A','A1',`$${f(S)}$`,'']],2,
   `${cls.map((c,i)=>`$${fr[i]}\\times${f(mid(c))}=${f(p[i])}$`).join('<br>')}<br>Total $=${p.map(f).join('+')}=\\mathbf{${f(S)}}$`))});
 // set 3: mean from the totals
 {const [S,N,who,what,unit]=D[2][0],m=ok(S/N);
  qs.push(Q(S3,1,`For a grouped frequency table of the ${what} of ${N} ${who}:<br>the total of frequency $\\times$ midpoint is $${f(S)}$<br>Work out an estimate for the mean.`,[num('Mean',m,unit)],[['M','M1',`for $${f(S)}\\div${N}$`,''],['A','A1',`$${f(m)}$`,'']],2,
   `Mean $=\\dfrac{\\text{total of } f\\times x}{\\text{total frequency}}$<br>$${f(S)}\\div${N}=\\mathbf{${f(m)}}$`))}
 D[2].slice(1).forEach(([head,v,cls,fr,unit],k)=>{const p=fx(cls,fr),S=sum(p),N=sum(fr),m=ok(S/N);
  qs.push(Q(S3,k+2,`The table shows some information.`+table(head,v,cls,fr,'midfx')+`Work out an estimate for the mean.`,[num('Mean',m,unit)],
   [['M','M1',`for $${f(S)}\\div${N}$`,`total frequency is $${fr.join('+')}=${N}$`],['A','A1',`$${f(m)}$`,'']],2,
   `Add the last column: $${p.map(f).join('+')}=${f(S)}$<br>Add the frequencies: $${fr.join('+')}=${N}$<br>Mean $\\approx ${f(S)}\\div${N}=\\mathbf{${f(m)}}$<br><span style="color:#b71c1c">Divide by ${N} (the number of values), not by ${cls.length} (the number of rows)</span>`))});
 // set 4: full tables
 D[3].forEach(([intro,head,v,cls,fr,unit],k)=>{const w=meanWork(cls,fr,unit);ok(w.m);
  qs.push(Q(S4,k+1,intro+table(head,v,cls,fr)+`Work out an estimate for the mean.`,[unit==='£'?money('Mean',w.m):num('Mean',w.m,unit)],w.ms,3,w.work))});
 // set 5: exam-style, with the classic mistakes
 {const [intro,head,v,cls,fr,unit,who]=D[4][0],p=fx(cls,fr),S=sum(p),N=sum(fr),wrong=f(S/cls.length),mids=sum(cls.map(mid));
  qs.push(Q(S5,1,intro+table(head,v,cls,fr)+`${who} works out $${f(S)}\\div${cls.length}=${wrong}$<br>What has ${who} done wrong?`,
   [ch('What is wrong?',[`Divided by ${cls.length} instead of the total frequency, ${N}`,`Used the midpoints instead of the end points`,`Should have added the midpoints instead`,`Nothing, the mean is ${wrong}`],2)],[['B','B1',`divided by number of classes, not $${N}$`,'']],1,
   `$${f(S)}$ is right: it is the total of frequency $\\times$ midpoint<br>But there are $${N}$ values, not $${cls.length}$, so divide by <b>$${N}$</b><br>Mean $\\approx${f(S)}\\div${N}=${f(S/N)}$`))}
 D[4].slice(1).forEach(([intro,head,v,cls,fr,unit,why],k)=>{const w=meanWork(cls,fr,unit);ok(w.m);
  const parts=[unit==='£'?money('Mean',w.m):num('Mean',w.m,unit)];let ms=w.ms,marks=3,work=w.work;
  if(why){parts.push(ch('Why is your answer only an estimate?',['We do not know the exact values in each class','The frequencies might be wrong','We should have used the end points','The table has too many rows'],1));
   ms=ms.concat([['C','C1','we do not know the exact values (we used midpoints)','']]);marks=4;work+='<br>It is an estimate because <b>we do not know the exact values</b>, so we used the midpoints'}
  qs.push(Q(S5,k+2,intro+table(head,v,cls,fr)+`Work out an estimate for the mean.`,parts,ms,marks,work))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const T=[[0,10],[10,20],[20,30],[30,40],[40,50]];
const qs=build([
 [[[10,20],'a','amounts of money (£a)',''],[[40,60],'t','times ($t$ minutes)','minutes'],[[0,5],'h','heights ($h$ m)','m']],
 [[[20,30],6,'m','people','an amount of money, £$m$, ','£'],
  ['Time ($t$ minutes)','t',[[0,10],[10,20],[20,30]],[4,7,2],true],
  ['Mass ($m$ kg)','m',[[0,4],[4,8],[8,12]],[3,6,5],false]],
 [[540,20,'students','scores',''],
  ['Length ($l$ cm)','l',[[0,10],[10,20],[20,30],[30,40]],[2,5,9,4],'cm'],
  ['Age ($a$ years)','a',[[0,20],[20,40],[40,60],[60,80]],[6,10,3,1],'years']],
 [['25 people ran a race.<br>The table shows information about their times.','Time ($t$ minutes)','t',[[20,30],[30,40],[40,50],[50,60]],[3,9,10,3],'minutes'],
  ['40 students did a test.<br>The table shows information about their marks.','Mark ($m$)','m',[[0,10],[10,20],[20,30],[30,40],[40,50]],[2,6,15,12,5],''],
  ['20 people took part in a charity bake sale.<br>The table shows information about the amounts of money they raised.','Amount of money (£$a$)','a',T,[2,5,6,4,3],'£']],
 [['30 people did a sponsored swim.<br>The table shows information about the amounts of money they collected.','Amount of money (£$a$)','a',T,[2,8,10,6,4],'£','Jay'],
  ['50 plants were measured.<br>The table shows information about their heights.','Height ($h$ cm)','h',[[0,20],[20,40],[40,60],[60,80],[80,100]],[4,11,17,12,6],'cm',false],
  ['40 people did a sponsored run.<br>The table shows information about the amounts of money they collected.','Amount of money (£$a$)','a',T,[3,9,12,10,6],'£',true]]]);
const exam={parts:[money('Mean',26)],marks:3,
 ms:[['M','M1','for $5$ products $f\\times x$ using midpoints (or values in the intervals)','eg $5\\times1$, $15\\times10$, $25\\times8$, $35\\times7$, $45\\times4$ or $780$'],['M','M1','for $\\Sigma fx\\div30$','eg $780\\div30$'],['A','A1','$26$','cao']],
 workedAnswer:'Midpoints: $5,\\ 15,\\ 25,\\ 35,\\ 45$<br>$1\\times5=5$, $10\\times15=150$, $8\\times25=200$, $7\\times35=245$, $4\\times45=180$<br>Total $=780$<br>Mean $\\approx780\\div30=\\mathbf{\\text{£}26}$'};
const shadowQs=build([
 [[[30,40],'a','amounts of money (£a)',''],[[20,40],'t','times ($t$ minutes)','minutes'],[[0,3],'h','heights ($h$ m)','m']],
 [[[10,20],8,'m','people','an amount of money, £$m$, ','£'],
  ['Time ($t$ minutes)','t',[[0,10],[10,20],[20,30]],[5,3,6],true],
  ['Mass ($m$ kg)','m',[[0,6],[6,12],[12,18]],[4,7,1],false]],
 [[720,30,'students','scores',''],
  ['Length ($l$ cm)','l',[[0,10],[10,20],[20,30],[30,40]],[3,7,6,4],'cm'],
  ['Age ($a$ years)','a',[[0,20],[20,40],[40,60],[60,80]],[2,9,6,3],'years']],
 [['20 people ran a race.<br>The table shows information about their times.','Time ($t$ minutes)','t',[[20,30],[30,40],[40,50],[50,60]],[2,8,6,4],'minutes'],
  ['25 students did a test.<br>The table shows information about their marks.','Mark ($m$)','m',[[0,10],[10,20],[20,30],[30,40],[40,50]],[1,4,9,8,3],''],
  ['40 people took part in a charity car wash.<br>The table shows information about the amounts of money they raised.','Amount of money (£$a$)','a',T,[4,12,10,8,6],'£']],
 [['30 people did a sponsored cycle.<br>The table shows information about the amounts of money they collected.','Amount of money (£$a$)','a',T,[4,7,9,6,4],'£','Kim'],
  ['20 plants were measured.<br>The table shows information about their heights.','Height ($h$ cm)','h',[[0,20],[20,40],[40,60],[60,80],[80,100]],[1,5,8,4,2],'cm',false],
  ['50 people did a sponsored walk.<br>The table shows information about the amounts of money they collected.','Amount of money (£$a$)','a',T,[5,10,15,12,8],'£',true]]]);
const shadowExam={question:'30 people did a sponsored skip.<br>The table shows information about the amounts of money they collected.'+table('Amount of money (£$a$)','a',T,[2,6,10,8,4])+'Calculate an estimate for the mean amount of money.',
 parts:[money('Mean',ok(sum(fx(T,[2,6,10,8,4]))/30))],marks:3,workedAnswer:meanWork(T,[2,6,10,8,4],'£').work};
process.stdout.write(JSON.stringify({title:'Estimating the mean from grouped data',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
