// Percentage change. Full upgrade for Paper 3H Q11 (multipliers in a formula); quick 2-set upgrade for Paper 1H Q8 (percentage profit).
// node percentage-change.js -> writes exam6-q11-percentage-change.json and exam4-q8-percentage-change.json
const fs=require('fs');
const f=x=>String(+(+x).toFixed(6));
const num=(label,a)=>({type:'num',label,unit:'',answer:+(+a).toFixed(6),tol:0});
const pct=(label,a)=>({type:'num',label,unit:'%',answer:+(+a).toFixed(4),tol:0.0001});
const gbp=v=>'\\text{£}'+(Number.isInteger(v)?v:v.toFixed(2));
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const S1='Percentage change',S2='Percentage profit and loss',S3='Multipliers',S4='Two changes one after another',S5='Exam-style: changes in a formula';
function build(D){const qs=[];
 D[0].forEach(([a,b,what],i)=>{const c=(b-a)/a*100;qs.push(Q(S1,i+1,`${what[0]} from $${a}$ to $${b}$<br>Work out the percentage ${c>0?'increase':'decrease'}.`,[pct(`Percentage ${c>0?'increase':'decrease'}`,Math.abs(c))],
  [['M','M1',`for $\\frac{${Math.abs(b-a)}}{${a}}$`,'or $'+f(b/a)+'$'],['A','A1',`$${f(Math.abs(c))}$`,'']],2,
  `Change $=${b}-${a}=${b-a}$<br>Percentage change $=\\dfrac{\\text{change}}{\\text{original}}\\times100=\\dfrac{${Math.abs(b-a)}}{${a}}\\times100=\\mathbf{${f(Math.abs(c))}\\%}$<br><span style="color:#b71c1c">Divide by the <b>original</b> amount</span>`))});
 D[1].forEach(([who,item,buy,sell],i)=>{const c=(sell-buy)/buy*100,pl=c>0?'profit':'loss';qs.push(Q(S2,i+1,`${who} buys ${item} for $${gbp(buy)}$<br>${who.split(' ')[0]} sells it for $${gbp(sell)}$<br>Work out the percentage ${pl}.`,[pct(`Percentage ${pl}`,Math.abs(c))],
  [['P','P1',`for $${Math.abs(sell-buy)}$`,`or $\\frac{${sell}}{${buy}}$`],['P','P1',`for $\\frac{${Math.abs(sell-buy)}}{${buy}}\\times100$`,'oe'],['A','A1',`$${f(Math.abs(c))}$`,'']],3,
  `${pl[0].toUpperCase()+pl.slice(1)} $=${gbp(Math.max(sell,buy))}-${gbp(Math.min(sell,buy))}=${gbp(Math.abs(sell-buy))}$<br>Percentage ${pl} $=\\dfrac{${Math.abs(sell-buy)}}{${buy}}\\times100=\\mathbf{${f(Math.abs(c))}\\%}$<br><span style="color:#b71c1c">Divide by what ${who.split(' ')[0]} paid, not what it sold for</span>`))});
 D[2].forEach(([dir,p],i)=>{const m=dir==='up'?1+p/100:1-p/100;qs.push(Q(S3,i+1,`An amount ${dir==='up'?'increases':'decreases'} by $${p}\\%$<br>What do you multiply by?`,[num('Multiplier',m)],[['B','B1',`$${f(m)}$`,'']],1,
  `$100\\%${dir==='up'?'+':'-'}${p}\\%=${f(100*m)}\\%$, so multiply by $\\mathbf{${f(m)}}$`))});
 D[3].forEach(([d1,p1,d2,p2],i)=>{const m=(d1==='up'?1+p1/100:1-p1/100)*(d2==='up'?1+p2/100:1-p2/100),c=(m-1)*100;qs.push(Q(S4,i+1,`A price ${d1==='up'?'increases':'decreases'} by $${p1}\\%$<br>The new price then ${d2==='up'?'increases':'decreases'} by $${p2}\\%$<br>Work out the overall percentage ${c>0?'increase':'decrease'}.`,[pct(`Percentage ${c>0?'increase':'decrease'}`,Math.abs(c))],
  [['P','P1','for both multipliers',''],['P','P1',`for multiplying them: $${f(m)}$`,''],['A','A1',`$${f(Math.abs(c))}$`,'']],3,
  `Multipliers: $${f(d1==='up'?1+p1/100:1-p1/100)}$ and $${f(d2==='up'?1+p2/100:1-p2/100)}$<br>Together: $${f(d1==='up'?1+p1/100:1-p1/100)}\\times${f(d2==='up'?1+p2/100:1-p2/100)}=${f(m)}$<br>$${f(m)}$ is a ${c>0?'rise':'fall'} of $\\mathbf{${f(Math.abs(c))}\\%}$<br><span style="color:#b71c1c">Do not just add or take away the percentages</span>`))});
 D[4].forEach(([tex,fn,vars,txt],i)=>{const ms=vars.map(([v,d,p])=>d==='up'?1+p/100:1-p/100),m=fn(...ms),c=(m-1)*100;
  qs.push(Q(S5,i+1,`$${tex}$<br>${vars.map(([v,d,p])=>`The value of $${v}$ ${d==='up'?'increases':'decreases'} by $${p}\\%$`).join('<br>')}<br>Work out the percentage ${c>0?'increase':'decrease'} in the value of $${tex.split('=')[0]}$.`,[pct(`Percentage ${c>0?'increase':'decrease'}`,Math.abs(c))],
   [['P','P1','for one correct multiplier',`eg $${f(ms[0])}$`],['P','P1','for putting the multipliers into the formula',txt(ms)],['A','A1',`$${f(Math.abs(c))}$`,'cao']],3,
   `Multipliers: ${vars.map(([v],k)=>`$${v}\\to${f(ms[k])}$`).join(', ')}<br>Put them into the formula: ${txt(ms)}$=${f(m)}$<br>$${f(m)}$ means a ${c>0?'rise':'fall'} of $\\mathbf{${f(Math.abs(c))}\\%}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const D=[
 [[40,52,['A plant grows']],[250,210,['The number of visitors to a museum falls']],[80,92,['The price of a ticket goes up']]],
 [['Leo','a bike',400,460],['Priya','a phone',350,245],['Sam','a car',8000,9200]],
 [['down',35],['up',45],['down',8]],
 [['up',20,'down',20],['down',10,'down',10],['up',50,'up',20]],
 [['A=\\frac{p^2}{q}',(p,q)=>p*p/q,[['p','up',20],['q','up',20]],m=>`$\\frac{${f(m[0])}^2}{${f(m[1])}}$`],['V=r^2h',(r,h)=>r*r*h,[['r','down',10],['h','up',20]],m=>`$${f(m[0])}^2\\times${f(m[1])}$`],['T=\\frac{a}{b^2}',(a,b)=>a/(b*b),[['a','up',8],['b','down',20]],m=>`$\\frac{${f(m[0])}}{${f(m[1])}^2}$`]]];
const SD=[
 [[50,61,['A tree grows']],[300,255,['The number of people at a show falls']],[60,75,['The price of a meal goes up']]],
 [['Mia','a sofa',500,620],['Tom','a laptop',450,360],['Zoe','a van',6000,6900]],
 [['down',25],['up',35],['down',4]],
 [['up',10,'down',10],['down',20,'down',20],['up',30,'up',20]],
 [['A=\\frac{p^2}{q}',(p,q)=>p*p/q,[['p','up',10],['q','up',10]],m=>`$\\frac{${f(m[0])}^2}{${f(m[1])}}$`],['V=r^2h',(r,h)=>r*r*h,[['r','down',20],['h','up',25]],m=>`$${f(m[0])}^2\\times${f(m[1])}$`],['T=\\frac{a}{b^2}',(a,b)=>a/(b*b),[['a','up',28],['b','down',20]],m=>`$\\frac{${f(m[0])}}{${f(m[1])}^2}$`]]];
const qs=build(D),sqs=build(SD);
const full={title:'Percentage change and multipliers',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,
 exam:{parts:[pct('Percentage decrease',65)],marks:3,ms:[['P','P1','for one correct multiplier','eg $0.7$ or $1.4$'],['P','P1','for $0.7^2\\div1.4\\ (=0.35)$','oe'],['A','A1','$65$','cao']],
  workedAnswer:'Multipliers: $n\\to0.7$, $u\\to1.4$<br>$H=\\frac{n^2}{u}$ is multiplied by $\\frac{0.7^2}{1.4}=\\frac{0.49}{1.4}=0.35$<br>$0.35$ means $H$ is $35\\%$ of what it was: a decrease of $\\mathbf{65\\%}$'},
 shadow:{qs:sqs,exam:{question:'$H=\\dfrac{n^2}{u}$<br>The value of $n$ decreases by $20\\%$<br>The value of $u$ increases by $60\\%$<br>Work out the percentage decrease in the value of $H$.',parts:[pct('Percentage decrease',60)],marks:3,workedAnswer:'$\\frac{0.8^2}{1.6}=\\frac{0.64}{1.6}=0.4$, so a decrease of $\\mathbf{60\\%}$'}}};
const quick={title:'Percentage change',format:'sets3',sets:[S1,S2],qs:qs.slice(0,6),
 exam:{parts:[pct('Percentage profit',20)],marks:3,ms:[['P','P1','for $7200-6000\\ (=1200)$','or $\\frac{7200}{6000}$'],['P','P1','for $\\frac{1200}{6000}\\times100$','oe'],['A','A1','$20$','cao']],
  workedAnswer:'Profit $=\\text{£}7200-\\text{£}6000=\\text{£}1200$<br>Percentage profit $=\\dfrac{1200}{6000}\\times100=\\mathbf{20\\%}$'},
 shadow:{qs:sqs.slice(0,6),exam:{question:'Jake buys a motorbike for $\\text{£}5000$<br>He sells the same motorbike for $\\text{£}5750$<br>Work out Jake\'s percentage profit.',parts:[pct('Percentage profit',15)],marks:3,workedAnswer:'$\\frac{750}{5000}\\times100=\\mathbf{15\\%}$'}}};
fs.writeFileSync(__dirname+'/exam6-q11-percentage-change.json',JSON.stringify(full));
fs.writeFileSync(__dirname+'/exam4-q8-percentage-change.json',JSON.stringify(quick));
console.log(qs.map(q=>q.num+':'+q.parts[0].answer).join(' '),'|',sqs.map(q=>q.num+':'+q.parts[0].answer).join(' '));
