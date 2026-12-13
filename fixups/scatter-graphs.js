// Upgrade: Paper 1F Q20a+b / 1H Q2a+b, scatter graphs: describing the relationship and estimating with a line of best fit. node scatter-graphs.js > exam1-q20a-scatter-graphs.json
const RR=x=>Math.round(x*10)/10;
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
// seeded random numbers so the graphs are the same every time
function rng(s){return ()=>{s=(s*16807)%2147483647;return (s-1)/2147483646}}
// points near y = m x + c (or random for no correlation), snapped to the minor grid
function pts(o){const r=rng(o.seed),P=[];for(let i=0;i<o.n;i++){const x=o.x0+(o.x1-o.x0)*(i+0.5+0.6*(r()-0.5))/o.n;
  const y=o.none?o.y0+(o.y1-o.y0)*(0.1+0.8*r()):o.m*x+o.c+o.noise*(r()*2-1);P.push([Math.round(x/o.gx)*o.gx,Math.round(y/o.gy)*o.gy])}return P}
// the scatter graph. g: {xmin,xmax,xstep,ymin,ymax,ystep,xminor,yminor,xlab,ylab}; P points; L: line [x1,y1,x2,y2]; read: dashed construction lines [[x,y],...]
function graph(g,P,L,read){const X0=52,Y0=250,W=250,H=220,sx=W/(g.xmax-g.xmin),sy=H/(g.ymax-g.ymin),X=x=>RR(X0+(x-g.xmin)*sx),Y=y=>RR(Y0-(y-g.ymin)*sy);
 let s=`<svg viewBox="0 0 330 300" width="330" style="max-width:100%;display:block;margin:6px auto" font-family="Times New Roman,serif" font-size="13">`;
 for(let x=g.xmin;x<=g.xmax+1e-9;x+=g.xminor)s+=`<line x1="${X(x)}" y1="${Y0}" x2="${X(x)}" y2="${Y(g.ymax)}" stroke="${Math.abs((x-g.xmin)/g.xstep-Math.round((x-g.xmin)/g.xstep))<1e-6?'#aab4c2':'#e1e6ed'}" stroke-width="1"/>`;
 for(let y=g.ymin;y<=g.ymax+1e-9;y+=g.yminor)s+=`<line x1="${X0}" y1="${Y(y)}" x2="${X(g.xmax)}" y2="${Y(y)}" stroke="${Math.abs((y-g.ymin)/g.ystep-Math.round((y-g.ymin)/g.ystep))<1e-6?'#aab4c2':'#e1e6ed'}" stroke-width="1"/>`;
 s+=`<line x1="${X0}" y1="${Y0}" x2="${X(g.xmax)+10}" y2="${Y0}" stroke="#111" stroke-width="1.6"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y(g.ymax)-10}" stroke="#111" stroke-width="1.6"/>`;
 for(let x=g.xmin;x<=g.xmax+1e-9;x+=g.xstep)s+=`<text x="${X(x)}" y="${Y0+15}" text-anchor="middle">${+x.toFixed(2)}</text>`;
 for(let y=g.ymin;y<=g.ymax+1e-9;y+=g.ystep)s+=`<text x="${X0-6}" y="${Y(y)+4}" text-anchor="end">${+y.toFixed(2)}</text>`;
 s+=`<text x="${X0+W/2}" y="${Y0+34}" text-anchor="middle" font-size="14">${g.xlab}</text><text transform="translate(14 ${Y0-H/2}) rotate(-90)" text-anchor="middle" font-size="14">${g.ylab}</text>`;
 if(L)s+=`<line x1="${X(L[0])}" y1="${Y(L[1])}" x2="${X(L[2])}" y2="${Y(L[3])}" stroke="#1565c0" stroke-width="2"/>`;
 (read||[]).forEach(([x,y])=>{s+=`<polyline points="${X(g.xmin)},${Y(y)} ${X(x)},${Y(y)} ${X(x)},${Y0}" fill="none" stroke="#c62828" stroke-width="1.6" stroke-dasharray="5 4"/>`});
 P.forEach(([x,y])=>{const a=X(x),b=Y(y);s+=`<path d="M${a-3.5} ${b-3.5}L${a+3.5} ${b+3.5}M${a-3.5} ${b+3.5}L${a+3.5} ${b-3.5}" stroke="#111" stroke-width="1.5"/>`});
 return s+'</svg>'}
// least squares line, drawn across the data
function fit(P){const n=P.length,mx=P.reduce((a,p)=>a+p[0],0)/n,my=P.reduce((a,p)=>a+p[1],0)/n;let sxy=0,sxx=0;P.forEach(([x,y])=>{sxy+=(x-mx)*(y-my);sxx+=(x-mx)**2});const m=sxy/sxx;return {m,c:my-m*mx}}
const S1='Types of correlation',S2='Describing the relationship',S3='Estimating from a line of best fit',S4='Working backwards from a line of best fit',S5='Exam-style: describe and estimate';
const REL={pos:(a,b)=>`As the ${a} increases, the ${b} increases`,neg:(a,b)=>`As the ${a} increases, the ${b} decreases`,none:(a,b)=>`There is no relationship between the ${a} and the ${b}`};
const corrName={pos:'Positive correlation',neg:'Negative correlation',none:'No correlation'};
// the acceptable range for an estimate read off the line: the line value, give or take tol, rounded out to the grid
const range=(v,t)=>({min:Math.floor((v-t)*2)/2,max:Math.ceil((v+t)*2)/2});
const show=v=>String(+v.toFixed(1));
function make(c){const P=pts(c.p),F=fit(P);return Object.assign({},c,{P,F,L:[c.g.xmin+(c.g.xmax-c.g.xmin)*0.04,F.m*(c.g.xmin+(c.g.xmax-c.g.xmin)*0.04)+F.c,c.g.xmax-(c.g.xmax-c.g.xmin)*0.04,F.m*(c.g.xmax-(c.g.xmax-c.g.xmin)*0.04)+F.c]})}
function build(D){const qs=[];
 D[0].forEach(([c,pos],i)=>{const k=make(c);qs.push(Q(S1,i+1,`The scatter graph shows information about ${c.what}.`+graph(c.g,k.P)+`What type of correlation does the scatter graph show?`,[ch('Choose one',[corrName[c.kind],...Object.keys(corrName).filter(x=>x!==c.kind).map(x=>corrName[x])],pos)],[['B','B1',corrName[c.kind],'']],1,
  {pos:'The points go <b>up</b> from left to right: <b>positive correlation</b>',neg:'The points go <b>down</b> from left to right: <b>negative correlation</b>',none:'The points are scattered with no pattern: <b>no correlation</b>'}[c.kind]))});
 D[1].forEach(([c,pos],i)=>{const k=make(c),opts=[REL[c.kind](c.a,c.b),...Object.keys(REL).filter(x=>x!==c.kind).map(x=>REL[x](c.a,c.b)),`The ${c.b} is directly proportional to the ${c.a}`].slice(0,4);
  qs.push(Q(S2,i+1,`The scatter graph shows information about ${c.what}.`+graph(c.g,k.P)+`Describe the relationship between the ${c.b} and the ${c.a}.`,[ch('Choose the best description',opts,pos)],[['C','C1','a valid description in context','eg '+opts[0]]],1,
   `${corrName[c.kind]}, so in words: <b>${opts[0]}</b><br><span style="color:#b71c1c">Say what happens in the context. "${c.kind==='none'?'No':'Positive'}" on its own does not get the mark</span>`))});
 [[S3,D[2],'x'],[S4,D[3],'y']].forEach(([S,list,given])=>list.forEach(([c,v,t],i)=>{const k=make(c),{m,c:cc}=k.F;
  const ans=given==='x'?m*v+cc:(v-cc)/m,pt=given==='x'?[v,ans]:[ans,v],r=range(ans,t);
  qs.push(Q(S,i+1,`The scatter graph shows information about ${c.what}. A line of best fit has been drawn.`+graph(c.g,k.P,k.L)+(given==='x'?`${c.ask1} ${v}${c.xu}.<br>Use the line of best fit to estimate ${c.ask2}.`:`${c.ask3} ${v}${c.yu}.<br>Use the line of best fit to estimate ${c.ask4}.`),
   [{type:'num',label:'Estimate',unit:(given==='x'?c.yu:c.xu).trim(),answer:+ans.toFixed(1),min:r.min,max:r.max,show:`${r.min} to ${r.max}`}],
   [['M','M1',`for a line from ${given==='x'?c.a:c.b} $=${v}$ to the line of best fit`,''],['A','A1',`$${r.min}$ to $${r.max}$`,'']],2,
   `Go ${given==='x'?'up':'across'} from ${v} to the line, then ${given==='x'?'across':'down'} to the other axis:`+graph(c.g,k.P,k.L,[pt])+`Estimate about $\\mathbf{${show(ans)}}$ (anything from $${r.min}$ to $${r.max}$)`))}));
 D[4].forEach(([c,pos,v,t],i)=>{const k=make(c),{m,c:cc}=k.F,ans=(v-cc)/m,r=range(ans,t),opts=[REL[c.kind](c.a,c.b),...Object.keys(REL).filter(x=>x!==c.kind).map(x=>REL[x](c.a,c.b)),`The ${c.b} is directly proportional to the ${c.a}`].slice(0,4);
  qs.push(Q(S5,i+1,`The scatter graph shows information about ${c.what}.`+graph(c.g,k.P)+`(a) Describe the relationship between the ${c.b} and the ${c.a}.<br>${c.ask3} ${v}${c.yu}.<br>(b) Using the scatter graph, estimate ${c.ask4}.`,
   [ch('(a) Choose the best description',opts,pos),{type:'num',label:'(b) Estimate',unit:c.xu.trim(),answer:+ans.toFixed(1),min:r.min,max:r.max,show:`${r.min} to ${r.max}`}],
   [['C','C1','(a) a valid description in context',''],['B','B2',`(b) $${r.min}$ to $${r.max}$`,''],['B','B1','(b) (B1) a line of best fit, or a point plotted at the right height','']],3,
   `(a) <b>${opts[0]}</b><br>(b) Draw a line of best fit, then go across from ${v} and down:`+graph(c.g,k.P,k.L,[[ans,v]])+`Estimate about $\\mathbf{${show(ans)}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
// contexts
const G=(xmin,xmax,xstep,xminor,ymin,ymax,ystep,yminor,xlab,ylab)=>({xmin,xmax,xstep,xminor,ymin,ymax,ystep,yminor,xlab,ylab});
const C={
 revise:(seed,kind)=>({what:'the hours some students spent revising and their test marks',a:'hours spent revising',b:'test mark',kind,g:G(0,10,2,1,0,50,10,5,'Hours spent revising','Test mark'),p:kind==='none'?{seed,n:14,x0:0.5,x1:9.5,gx:0.5,gy:1,none:1,y0:0,y1:50}:{seed,n:14,x0:0.5,x1:9.5,m:4,c:6,noise:4,gx:0.5,gy:1},xu:' hours',yu:'',ask1:'A student spent',ask2:'their test mark',ask3:'A student got a test mark of',ask4:'how many hours they spent revising'}),
 car:(seed)=>({what:'the ages and values of some cars',a:'age of the car',b:'value of the car',kind:'neg',g:G(0,10,2,1,0,20,4,2,'Age (years)','Value (£1000s)'),p:{seed,n:13,x0:0.5,x1:9.5,m:-1.7,c:18.5,noise:1.6,gx:0.5,gy:0.5},xu:' years old',yu:' thousand pounds',ask1:'A car is',ask2:'its value in £1000s',ask3:'A car is worth',ask4:'its age'}),
 shoe:(seed)=>({what:'the shoe sizes and IQ scores of some adults',a:'shoe size',b:'IQ score',kind:'none',g:G(4,12,2,1,80,130,10,5,'Shoe size','IQ score'),p:{seed,n:14,x0:4.5,x1:11.5,gx:0.5,gy:1,none:1,y0:80,y1:130},xu:'',yu:''}),
 ice:(seed)=>({what:'the temperature and the number of hot drinks sold in a cafe on some days',a:'temperature',b:'number of hot drinks sold',kind:'neg',g:G(0,25,5,1,0,80,20,4,'Temperature (°C)','Hot drinks sold'),p:{seed,n:15,x0:1,x1:24,m:-2.6,c:72,noise:5,gx:0.5,gy:2},xu:'°C',yu:' hot drinks',ask3:'On a different day, the cafe sold',ask4:'the temperature on that day',ask1:'On a day the temperature was',ask2:'the number of hot drinks sold'}),
 height:(seed)=>({what:'the heights and arm spans of some students',a:'height',b:'arm span',kind:'pos',g:G(140,190,10,2,140,190,10,2,'Height (cm)','Arm span (cm)'),p:{seed,n:15,x0:145,x1:185,m:1,c:0,noise:4,gx:1,gy:1},xu:' cm',yu:' cm',ask1:'A student is',ask2:'their arm span',ask3:'A student has an arm span of',ask4:'their height'}),
 run:(seed)=>({what:'the number of hours some runners trained each week and their 5 km times',a:'training time',b:'5 km time',kind:'neg',g:G(0,12,2,1,15,40,5,1,'Training (hours per week)','5 km time (minutes)'),p:{seed,n:14,x0:1,x1:11.5,m:-1.6,c:37,noise:1.8,gx:0.5,gy:0.5},xu:' hours',yu:' minutes',ask1:'A runner trains for',ask2:'their 5 km time',ask3:'A runner has a 5 km time of',ask4:'how many hours a week they train'}),
 sun:(seed)=>({what:'the number of hours of sunshine and the number of sun hats sold by a shop on some days',a:'number of hours of sunshine',b:'number of sun hats sold',kind:'pos',g:G(0,12,2,1,0,60,10,2,'Hours of sunshine','Sun hats sold'),p:{seed,n:15,x0:0.5,x1:11.5,m:4.3,c:6,noise:3.5,gx:0.5,gy:1},xu:' hours',yu:' sun hats',ask3:'On a different day, the shop sold',ask4:'the number of hours of sunshine that day'})};
const qs=build([
 [[C.revise(11,'pos'),0],[C.car(5),1],[C.shoe(7),2]],
 [[C.car(9),1],[C.sun(3),0],[C.shoe(13),3]],
 [[C.revise(17,'pos'),5,3],[C.car(21),4,1.5],[C.height(8),160,4]],
 [[C.revise(19,'pos'),30,1],[C.run(4),25,1],[C.car(27),10,1]],
 [[C.ice(6),2,50,2],[C.sun(15),0,40,1],[C.run(12),3,30,1]]]);
const exam={parts:[ch('(a) Choose the best description',['As the temperature increases, the number of ice creams sold increases','As the temperature increases, the number of ice creams sold decreases','There is no relationship between the temperature and the number of ice creams sold','The number of ice creams sold is directly proportional to the temperature'],2),
  {type:'num',label:'(b) Estimate',unit:'°C',answer:14.5,min:13,max:16,show:'13 to 16'}],marks:3,
 ms:[['C','C1','(a) a valid description, eg as the temperature increases, more ice creams are sold','"positive" on its own, or "directly proportional", does not score'],['B','B2','(b) $13$ to $16$',''],['B','B1','(b) (B1) a suitable line of best fit, or a point at $(x,58)$ with $x$ from $13$ to $16$','']],
 workedAnswer:'(a) <b>As the temperature increases, the number of ice creams sold increases</b> (positive correlation, said in context)<br>(b) Draw a line of best fit through the middle of the points. Go across from $58$ to the line, then down: about $\\mathbf{14.5}$ °C (accept $13$ to $16$)'};
const shadowQs=build([
 [[C.run(31),0],[C.revise(33,'pos'),2],[C.shoe(37),1]],
 [[C.run(35),2],[C.height(39),0],[C.shoe(41),1]],
 [[C.revise(43,'pos'),7,3],[C.run(45),6,1],[C.height(47),175,4]],
 [[C.sun(49),30,1],[C.car(51),12,1],[C.revise(53,'pos'),20,1]],
 [[C.car(55),1,8,1],[C.height(57),3,170,4],[C.ice(59),0,40,2]]]);
const sc=make(C.sun(61)),sv=(35-sc.F.c)/sc.F.m;
const shadowExam={question:`The scatter graph shows information about ${sc.what}.`+graph(sc.g,sc.P)+`(a) Describe the relationship between the number of sun hats sold and the number of hours of sunshine.<br><br>On a different day, the shop sold 35 sun hats.<br>(b) Using the scatter graph, estimate the number of hours of sunshine that day.`,
 parts:[ch('(a) Choose the best description',[REL.pos(sc.a,sc.b),REL.neg(sc.a,sc.b),REL.none(sc.a,sc.b),`The ${sc.b} is directly proportional to the ${sc.a}`],1),{type:'num',label:'(b) Estimate',unit:'hours',answer:+sv.toFixed(1),...range(sv,1),show:`${range(sv,1).min} to ${range(sv,1).max}`}],marks:3,
 workedAnswer:`(a) <b>${REL.pos(sc.a,sc.b)}</b><br>(b)`+graph(sc.g,sc.P,sc.L,[[sv,35]])+`About $\\mathbf{${show(sv)}}$ hours`};
process.stdout.write(JSON.stringify({also:['20b'],title:'Scatter graphs',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
