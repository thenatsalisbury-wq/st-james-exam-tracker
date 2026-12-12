// Upgrade: Paper 3F Q27, finding original values in percentage calculations. node reverse-percentages.js > exam3-q27-reverse-percentages.json
const f=x=>String(+(+x).toFixed(4));
const gbp=x=>'£'+((Math.abs(x-Math.round(x))<1e-9)?String(Math.round(x)):(+x).toFixed(2));
const tex=x=>gbp(x).replace('£','\\text{£}');
function Q(set,pos,question,part,msr,marks,worked){return {set,pos,question,parts:[part],ms:msr,marks,workedAnswer:worked}}
const num=(label,ans)=>({type:'num',label,unit:'',answer:+(+ans).toFixed(4),tol:0});
const money=(label,ans)=>({type:'money',label,answer:+(+ans).toFixed(2)});
const S1='Percentage multipliers',S2='Increase or decrease using a multiplier',S3='Finding 100% from a percentage',S4='Original price after a discount',S5='Original amount after an increase or decrease';
function build(V,ctx){const qs=[];
 V[0].forEach(([dir,p],k)=>{const m=dir==='up'?1+p/100:1-p/100;qs.push(Q(S1,k+1,`What decimal do you multiply by to ${dir==='up'?'increase':'decrease'} an amount by $${p}\\%$?`,num('Multiplier',m),
  [['B','B1',`$${f(m)}$`,'oe']],1,`${dir==='up'?'Increasing':'Decreasing'} by $${p}\\%$ leaves $100\\%${dir==='up'?'+':'-'}${p}\\%=${f(100*m)}\\%$ of the amount<br>$${f(100*m)}\\%=\\mathbf{${f(m)}}$`))});
 V[1].forEach(([item,a,dir,p],k)=>{const m=dir==='up'?1+p/100:1-p/100,r=a*m;qs.push(Q(S2,k+1,dir==='up'?`${item} costs $${tex(a)}$<br>The price goes up by $${p}\\%$<br>Work out the new price.`:`${item} costs $${tex(a)}$<br>In a sale, the price is reduced by $${p}\\%$<br>Work out the sale price.`,money('New price',r),
  [['M','M1',`for $${tex(a)}\\times${f(m)}$`,`or $${tex(a)}${dir==='up'?'+':'-'}${f(p/100)}\\times${tex(a)}$ oe`],['A','A1',`$${tex(r)}$`,'cao']],2,`Multiplier $=${f(m)}$<br>$${f(a)}\\times${f(m)}=\\mathbf{${tex(r)}}$`))});
 V[2].forEach(([p,v],k)=>{const w=v*100/p;qs.push(Q(S3,k+1,`$${p}\\%$ of an amount is $${tex(v)}$<br>Work out the whole amount.`,money('Amount',w),
  [['M','M1',`for $${f(v)}\\div${p}\\times100$`,`or $${f(v)}\\div${f(p/100)}$ oe`],['A','A1',`$${tex(w)}$`,'cao']],2,`$${p}\\%=${tex(v)}$<br>$1\\%=${f(v)}\\div${p}=${tex(v/p)}$<br>$100\\%=${f(v/p)}\\times100=\\mathbf{${tex(w)}}$`))});
 V[3].forEach(([who,item,p,pay],k)=>{const m=1-p/100,o=pay/m;qs.push(Q(S4,k+1,`${who} buys ${item}.<br>${who} gets a discount of $${p}\\%$ off the price.<br>${who} pays $${tex(pay)}$<br>Work out the price before the discount.`,money('Price',o),
  [['M','M1',`for $${f(pay)}\\div${f(m)}$`,`or $${f(pay)}\\div${100-p}\\times100$ oe`],['A','A1',`$${tex(o)}$`,'cao']],2,
  `${who} pays $100\\%-${p}\\%=${100-p}\\%$ of the price<br>$${100-p}\\%=${tex(pay)}$, so price $=${f(pay)}\\div${f(m)}=\\mathbf{${tex(o)}}$<br><span style="color:#b71c1c">Not</span> $${f(pay)}+${p}\\%$ of $${f(pay)}$`))});
 V[4].forEach(([text,dir,p,now,label],k)=>{const m=dir==='up'?1+p/100:1-p/100,o=now/m;qs.push(Q(S5,k+1,text,money(label,o),
  [['M','M1',`for $${f(now)}\\div${f(m)}$`,`or $${f(now)}\\div${f(100*m)}\\times100$ oe`],['A','A1',`$${tex(o)}$`,'cao']],2,
  `The amount now is $100\\%${dir==='up'?'+':'-'}${p}\\%=${f(100*m)}\\%$ of the original<br>Original $=${f(now)}\\div${f(m)}=\\mathbf{${tex(o)}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([
 [['down',20],['up',15],['down',35]],
 [['A coat',60,'down',20],['A bike',250,'up',12],['A lamp',84,'down',35]],
 [[20,36],[80,240],[65,91]],
 [['Sam','a phone',10,450],['Priya','a sofa',25,1350],['Leo','a laptop',15,612]],
 [['The price of a train ticket goes up by $20\\%$<br>The new price is $\\text{£}96$<br>Work out the price before the increase.','up',20,96,'Old price'],
  ['Jo gets a pay rise of $5\\%$<br>Her new salary is $\\text{£}21\\,000$<br>Work out her salary before the pay rise.','up',5,21000,'Salary'],
  ['A shop reduces all prices by $30\\%$<br>A jacket now costs $\\text{£}59.50$<br>Work out the price of the jacket before the reduction.','down',30,59.5,'Price']]]);
const exam={parts:[{type:'money',label:'Price',answer:11500}],marks:2,
 ms:[['M','M1','for $9200\\div0.8$','or $9200\\div80\\times100$ oe'],['A','A1','$11\\,500$','cao']],
 workedAnswer:'Amy pays $100\\%-20\\%=80\\%$ of the price<br>$80\\%=\\text{£}9200$, so price $=9200\\div0.8=\\mathbf{\\text{£}11\\,500}$'};
const shadowQs=build([
 [['down',30],['up',8],['down',12]],
 [['A jumper',40,'down',30],['A tent',150,'up',8],['A clock',75,'down',12]],
 [[25,45],[60,96],[85,119]],
 [['Mia','a fridge',20,360],['Tom','a TV',40,540],['Ava','a bike',35,195]],
 [['The cost of a meal goes up by $10\\%$<br>The new cost is $\\text{£}33$<br>Work out the cost before the increase.','up',10,33,'Old cost'],
  ['Ben gets a pay rise of $4\\%$<br>His new salary is $\\text{£}26\\,000$<br>Work out his salary before the pay rise.','up',4,26000,'Salary'],
  ['A shop reduces all prices by $15\\%$<br>A rug now costs $\\text{£}85$<br>Work out the price of the rug before the reduction.','down',15,85,'Price']]]);
const shadowExam={question:'Raj buys a motorbike.<br><br>He gets a discount of $15\\%$ off the price of the motorbike.<br>Raj pays $\\text{£}5100$ for the motorbike.<br><br>Work out the price of the motorbike before the discount.',
 parts:[{type:'money',label:'Price',answer:6000}],marks:2,workedAnswer:'Raj pays $100\\%-15\\%=85\\%$ of the price<br>$85\\%=\\text{£}5100$, so price $=5100\\div0.85=\\mathbf{\\text{£}6000}$'};
process.stdout.write(JSON.stringify({title:'Reverse percentages',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
