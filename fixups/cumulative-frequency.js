// Upgrade: Paper 3H Q10a+b+c, cumulative frequency tables and graphs. node cumulative-frequency.js > exam6-q10a-cumulative-frequency.json
const {plot}=require('./_plot.js');
const f=x=>String(+(+x).toFixed(2));
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
let ID=0;const P=(g,items)=>plot(Object.assign({},g,{id:'cf'+(++ID)}),items);
// smooth increasing curve through the points (monotone cubic interpolation)
function mono(xs,ys){const n=xs.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((ys[i+1]-ys[i])/(xs[i+1]-xs[i]));
 m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
 for(let i=0;i<n-1;i++){if(d[i]===0){m[i]=m[i+1]=0;continue}const a=m[i]/d[i],b=m[i+1]/d[i],s=a*a+b*b;if(s>9){const t=3/Math.sqrt(s);m[i]=t*a*d[i];m[i+1]=t*b*d[i]}}
 return x=>{if(x<=xs[0])return ys[0];if(x>=xs[n-1])return ys[n-1];let i=0;while(x>xs[i+1])i++;const h=xs[i+1]-xs[i],t=(x-xs[i])/h,t2=t*t,t3=t2*t;
  return (2*t3-3*t2+1)*ys[i]+(t3-2*t2+t)*h*m[i]+(-2*t3+3*t2)*ys[i+1]+(t3-t2)*h*m[i+1]}}
const inv=(F,y,a,b)=>{for(let k=0;k<60;k++){const c=(a+b)/2;if(F(c)<y)a=c;else b=c}return (a+b)/2};
// a data set: class boundaries and frequencies
function DS(o){const cf=[0];o.fr.forEach(v=>cf.push(cf[cf.length-1]+v));const F=mono(o.b,cf),N=cf[cf.length-1];
 const g={xmin:o.b[0],xmax:o.b[o.b.length-1],xstep:o.xstep,xminor:o.xminor,ymin:0,ymax:o.ymax||Math.ceil(N/o.ystep)*o.ystep,ystep:o.ystep,yminor:o.yminor,xlab:'',ylab:'',xtitle:o.xtitle,ytitle:'Cumulative frequency',W:300,H:250};
 return Object.assign({},o,{cf,F,N,g,x:p=>inv(F,p,g.xmin,g.xmax)})}
let STEP=0.1;const rngX=(v,t)=>({min:+(Math.floor((v-t)/STEP+1e-9)*STEP).toFixed(2),max:+(Math.ceil((v+t)/STEP-1e-9)*STEP).toFixed(2)});
const readX=(label,v,t,unit,step)=>{if(step)STEP=step;const r=rngX(v,t);return {type:'num',label,unit:unit||'',answer:+v.toFixed(1),min:r.min,max:r.max,show:`${f(r.min)} to ${f(r.max)}`}};
const readN=(label,v,t)=>{const a=Math.round(v);return {type:'num',label,unit:'',answer:a,min:a-t,max:a+t,show:`${a-t} to ${a+t}`}};
function cfTable(d,showCf,head){const td='border:1.5px solid #333;padding:5px 12px;text-align:center;white-space:nowrap',th=td+';font-weight:bold;background:#f3f5f8';
 return `<div style="margin:8px 0;overflow-x:auto"><table style="border-collapse:collapse;margin:0 auto;font-size:15px"><tr><th style="${th}">${head||d.head}</th><th style="${th}">${showCf?'Cumulative frequency':'Frequency'}</th></tr>`+
  d.fr.map((v,i)=>`<tr><td style="${td}">$${showCf?d.b[0]:d.b[i]}\\lt ${d.v}\\le ${d.b[i+1]}$</td><td style="${td}">$${showCf?d.cf[i+1]:v}$</td></tr>`).join('')+'</table></div>'}
const S1='Cumulative frequency tables',S2='The median from the graph',S3='Quartiles and the interquartile range',S4='Estimating how many',S5='Exam-style: all three parts';
// the exam's mistake: adding two cumulative frequencies
const claim=d=>`${d.who} says, "$${d.cf[1]+d.cf[2]}$ of the ${d.items} ${d.lessq} $${d.b[2]}$ ${d.unit} because $${d.cf[1]}+${d.cf[2]}=${d.cf[1]+d.cf[2]}$"`;
const claimOpts=d=>[`No: $${d.cf[2]}$ is the cumulative frequency, so $${d.cf[2]}$ ${d.items} ${d.lessq} $${d.b[2]}$`,`Yes: you add the numbers in the table`,`Yes: $${d.cf[1]}+${d.cf[2]}=${d.cf[1]+d.cf[2]}$`,`No: it should be $${d.cf[2]}+${d.cf[3]}$`];
const claimWork=d=>`<b>No.</b> Cumulative frequency is a running total: the $${d.cf[2]}$ already includes the $${d.cf[1]}$<br>So $${d.cf[2]}$ ${d.items} ${d.lessq} $${d.b[2]}$, not $${d.cf[1]+d.cf[2]}$`;
function build(D){const qs=[];
 {const d=D[0][0];qs.push(Q(S1,1,`The table shows information about the ${d.what}.`+cfTable(d,false)+`Work out the cumulative frequency for $${d.b[0]}\\lt ${d.v}\\le ${d.b[3]}$`,[num('Cumulative frequency',d.cf[3])],[['B','B1',`$${d.cf[3]}$`,'']],1,`Add up the frequencies so far: $${d.fr.slice(0,3).join('+')}=\\mathbf{${d.cf[3]}}$`))}
 {const d=D[0][1];qs.push(Q(S1,2,`The cumulative frequency table shows information about the ${d.what}.`+cfTable(d,true)+`How many ${d.items} were in the class $${d.b[2]}\\lt ${d.v}\\le ${d.b[3]}$?`,[num('Frequency',d.fr[2])],[['B','B1',`$${d.fr[2]}$`,'']],1,`$${d.cf[3]}$ were ${d.lessq} $${d.b[3]}$ and $${d.cf[2]}$ were ${d.lessq} $${d.b[2]}$<br>$${d.cf[3]}-${d.cf[2]}=\\mathbf{${d.fr[2]}}$`))}
 {const d=D[0][2];qs.push(Q(S1,3,`The cumulative frequency table shows information about the ${d.what}.`+cfTable(d,true)+claim(d)+`<br>Is ${d.who} correct?`,[ch('Choose one',claimOpts(d),2)],[['C','C1','No, with a reason',`eg the $${d.cf[2]}$ already includes the $${d.cf[1]}$`]],1,claimWork(d)))}
 D[1].forEach((d,i)=>{const m=d.x(d.N/2);qs.push(Q(S2,i+1,`The cumulative frequency graph shows information about the ${d.what}.`+P(d.g,[{f:d.F}])+`Use the graph to find an estimate for the median.`,[readX('Median',m,d.t,d.unit,d.xminor/2)],[['M','M1',`for reading across from $${d.N/2}$`,''],['A','A1',`$${f(m)}$ (accept $${rngX(m,d.t).min}$ to $${rngX(m,d.t).max}$)`,'']],2,
  `The median is halfway: $${d.N}\\div2=${d.N/2}$<br>Go across from $${d.N/2}$ to the curve, then down:`+P(d.g,[{f:d.F},{line:[d.g.xmin,d.N/2,m,d.N/2],color:'#c62828',dash:1},{line:[m,d.N/2,m,0],color:'#c62828',dash:1}])+`Median $\\approx\\mathbf{${f(m)}}$`))});
 D[2].forEach((d,i)=>{const q1=d.x(d.N/4),q3=d.x(3*d.N/4),iqr=q3-q1;qs.push(Q(S3,i+1,`The cumulative frequency graph shows information about the ${d.what}.`+P(d.g,[{f:d.F}])+`Use the graph to find an estimate for the interquartile range.`,[readX('Interquartile range',iqr,d.t*1.6,d.unit,d.xminor/2)],
  [['M','M1',`for readings at $${d.N/4}$ and $${3*d.N/4}$`,''],['A','A1',`$${f(iqr)}$ (accept $${rngX(iqr,d.t*1.6).min}$ to $${rngX(iqr,d.t*1.6).max}$)`,'']],2,
  `Lower quartile: a quarter of $${d.N}$ is $${d.N/4}$. Upper quartile: three quarters is $${3*d.N/4}$`+P(d.g,[{f:d.F},{line:[d.g.xmin,d.N/4,q1,d.N/4],color:'#c62828',dash:1},{line:[q1,d.N/4,q1,0],color:'#c62828',dash:1},{line:[d.g.xmin,3*d.N/4,q3,3*d.N/4],color:'#c62828',dash:1},{line:[q3,3*d.N/4,q3,0],color:'#c62828',dash:1}])+`IQR $\\approx${f(q3)}-${f(q1)}=\\mathbf{${f(iqr)}}$`))});
 D[3].forEach(([d,val,more],i)=>{const c=d.F(val),a=more?d.N-c:c;qs.push(Q(S4,i+1,`The cumulative frequency graph shows information about the ${d.what}.`+P(d.g,[{f:d.F}])+`Use the graph to find an estimate for the number of ${d.items} ${more?d.moreq:d.lessq} $${val}$ ${d.unit}.`,[readN('Number',a,2)],
  [['M','M1',`for reading up from $${val}$: about $${Math.round(c)}$`,''],['A','A1',`$${Math.round(a)}$`,'accept $\\pm2$']],2,
  `Go up from $${val}$ to the curve, then across: about $${Math.round(c)}$ ${d.items} were ${d.lessq} $${val}$`+P(d.g,[{f:d.F},{line:[val,0,val,c],color:'#c62828',dash:1},{line:[val,c,d.g.xmin,c],color:'#c62828',dash:1}])+(more?`${d.moreq[0].toUpperCase()+d.moreq.slice(1)} $${val}$: $${d.N}-${Math.round(c)}=\\mathbf{${Math.round(a)}}$<br><span style="color:#b71c1c">The graph gives "${d.lessq}", so take it away from the total</span>`:`So about $\\mathbf{${Math.round(a)}}$`)))});
 D[4].forEach(([t,d,val,pos],i)=>{const q1=d.x(d.N/4),q3=d.x(3*d.N/4),c=d.F(val),k=0;
  qs.push(Q(S5,i+1,`The cumulative frequency table shows information about the ${t.what}.`+cfTable(t,true)+claim(t)+`<br>(a) Is ${t.who} correct? Give a reason.<br>The cumulative frequency graph shows information about the ${d.what}.`+P(d.g,[{f:d.F}])+`(b) Use the graph to find an estimate for the interquartile range.<br>(c) Use the graph to find an estimate for the number of ${d.items} ${d.moreq} $${val}$ ${d.unit}.`,
   [ch('(a) Choose one',claimOpts(t),pos),readX('(b) Interquartile range',q3-q1,d.t*1.6,d.unit,d.xminor/2),readN('(c) Number',d.N-c,2)],
   [['C','C1','(a) No, with a reason',''],['M','M1',`(b) for readings at $${d.N/4}$ and $${3*d.N/4}$`,''],['A','A1',`(b) about $${f(q3-q1)}$`,''],['M','M1',`(c) for reading at $${val}$ (about $${Math.round(c)}$)`,''],['A','A1',`(c) $${Math.round(d.N-c)}$`,'']],5,
   `(a) ${claimWork(t)}<br>(b) IQR $\\approx${f(q3)}-${f(q1)}=\\mathbf{${f(q3-q1)}}$<br>(c) About $${Math.round(c)}$ were ${d.lessq} $${val}$, so $${d.N}-${Math.round(c)}=\\mathbf{${Math.round(d.N-c)}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
// data
const time=(fr,o)=>DS(Object.assign({what:'times, in minutes, some people took to finish a puzzle',items:'people',head:'Time ($t$ minutes)',v:'t',b:[0,10,20,30,40,50,60],fr,xstep:10,xminor:2,ystep:10,yminor:2,xtitle:'Time (minutes)',unit:'minutes',t:1.5,lessq:'took less than or equal to',moreq:'took more than',who:'Sam'},o||{}));
const mass=(fr,o)=>DS(Object.assign({what:'masses, in grams, of some apples',items:'apples',head:'Mass ($m$ g)',v:'m',b:[100,120,140,160,180,200],fr,xstep:20,xminor:4,ystep:10,yminor:2,xtitle:'Mass (grams)',unit:'grams',t:3,lessq:'weighed less than or equal to',moreq:'weighed more than',who:'Ali'},o||{}));
const ht=(fr,o)=>DS(Object.assign({what:'heights, in metres, of some trees',items:'trees',head:'Height ($h$ m)',v:'h',b:[4,5,6,7,8,9,10],fr,xstep:1,xminor:0.2,ystep:10,yminor:2,xtitle:'Height (metres)',unit:'metres',t:0.15,lessq:'were less than or equal to',moreq:'taller than',who:'Jo'},o||{}));
const jump=(fr)=>DS({what:'distances jumped by some long jump competitors',items:'distances',head:'Distance ($d$ m)',v:'d',b:[2,3,4,5,6,7],fr,xstep:1,xminor:0.2,ystep:10,yminor:2,xtitle:'Distance (m)',unit:'m',t:0.15,lessq:'were less than or equal to',moreq:'more than',who:'Kai'});
const qs=build([
 [time([4,9,15,12,6,2]),mass([3,8,14,10,5]),jump([6,18,24,8,4])],
 [time([6,14,24,20,12,4]),mass([4,10,18,12,6],{ymax:50}),ht([2,8,16,18,10,6])],
 [time([6,14,24,20,12,4]),mass([4,10,18,12,6],{ymax:50}),ht([2,8,16,18,10,6])],
 [[time([5,15,20,22,10,8]),40,true],[mass([6,10,16,12,6],{ymax:50}),150,false],[ht([4,10,14,16,10,6]),8.5,true]],
 [[jump([5,15,22,12,6]),ht([3,9,20,16,8,4]),8,1],[jump([8,20,16,10,6]),time([4,10,22,24,12,8]),45,3],[jump([4,12,26,14,4]),mass([5,12,20,15,8]),170,2]]]);
// the exam question
const exam={parts:[ch('(a) Choose one',['No: $50$ is the cumulative frequency, so $50$ distances were less than or equal to $9$ m','Yes: you add the numbers in the table','Yes: $5+50=55$','No: it should be $50+80$'],1),
  {type:'num',label:'(b) Interquartile range',unit:'metres',answer:1.7,min:1.5,max:1.9,show:'1.7 (accept 1.5 to 1.9)'},{type:'num',label:'(c) Number',unit:'',answer:8,min:7,max:9,show:'8 (accept 7 to 9)'}],marks:5,
 ms:[['C','C1','(a) No, with a reason','eg 50 of the distances are less than 9 m; the 50 includes the 5'],['M','M1','(b) for readings at $15$ and $45$','eg $7.1-5.4$'],['A','A1','(b) $1.7$','cao'],['M','M1','(c) for $52$ or reading at height $8$',''],['A','A1','(c) $8$','SCB1 for $9$']],
 workedAnswer:'(a) <b>No</b>: the table is cumulative, so $50$ distances were less than or equal to $9$ m. The $50$ already includes the $5$.<br>(b) Quarter of $60$ is $15$: about $5.4$ m. Three quarters is $45$: about $7.1$ m<br>IQR $\\approx7.1-5.4=\\mathbf{1.7}$ m<br>(c) At $8$ m the curve is at about $52$, so $60-52=\\mathbf{8}$ buildings'};
const shadowQs=build([
 [time([3,8,16,13,7,3]),mass([4,9,15,8,4]),jump([5,16,26,9,4])],
 [time([5,12,22,24,13,4]),mass([3,9,20,13,5],{ymax:50}),ht([3,7,18,16,10,6])],
 [time([5,12,22,24,13,4]),mass([3,9,20,13,5],{ymax:50}),ht([3,7,18,16,10,6])],
 [[time([4,12,24,20,12,8]),30,true],[mass([5,12,18,10,5],{ymax:50}),130,false],[ht([2,10,18,14,10,6]),6.5,true]],
 [[jump([6,14,20,14,6]),ht([4,10,18,14,10,4]),7.5,0],[jump([7,18,18,12,5]),time([6,12,20,22,14,6]),25,2],[jump([5,15,24,12,4]),mass([6,10,22,14,8]),150,3]]]);
const sd=ht([4,10,18,16,8,4]),st=jump([6,16,24,10,4]);
const shadowExam={question:'The cumulative frequency table shows information about the '+st.what+'.'+cfTable(st,true)+claim(st)+'<br>(a) Is Kai correct? Give a reason.<br>The cumulative frequency graph shows information about the '+sd.what+'.'+P(sd.g,[{f:sd.F}])+'(b) Use the graph to find an estimate for the interquartile range.<br>(c) Use the graph to find an estimate for the number of trees taller than $8$ metres.',
 parts:[ch('(a) Choose one',claimOpts(st),0),readX('(b) Interquartile range',sd.x(45)-sd.x(15),0.25,'metres',0.1),readN('(c) Number',sd.N-sd.F(8),2)],marks:5,
 workedAnswer:`(a) ${claimWork(st)}<br>(b) IQR $\\approx${f(sd.x(45))}-${f(sd.x(15))}=\\mathbf{${f(sd.x(45)-sd.x(15))}}$<br>(c) $${sd.N}-${Math.round(sd.F(8))}=\\mathbf{${Math.round(sd.N-sd.F(8))}}$`};
process.stdout.write(JSON.stringify({also:['10b','10c'],title:'Cumulative frequency',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
