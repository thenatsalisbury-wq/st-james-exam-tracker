// Upgrade: Paper 3F Q18, fractions and percentages off a price (calculator). node fraction-percent-off.js > exam3-q18-fraction-percent-off.json
const m2=x=>(+x).toFixed(2), r2=x=>Math.round(x*100)/100;
const money=(label,a)=>({type:'money',label,unit:'',answer:r2(a)});
const fr=(n,d)=>`\\dfrac{${n}}{${d}}`;
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const box=(name,offer,price)=>`<div style="display:inline-block;border:1.5px solid #333;padding:8px 14px;margin:4px 6px;text-align:center;min-width:150px;vertical-align:top"><b>${name}</b><br>${offer} normal price<br>of £${m2(price)}</div>`;
const offerTxt=o=>o[0]==='f'?`$${fr(o[1],o[2])}$ off`:`$${o[1]}\\%$ off`;
const after=(o,p)=>o[0]==='f'?p*(1-o[1]/o[2]):p*(1-o[1]/100);
const offWork=(o,p)=>o[0]==='f'?`$£${m2(p)}\\div${o[2]}${o[1]>1?'\\times'+o[1]:''}=£${m2(p*o[1]/o[2])}$ off<br>$£${m2(p)}-£${m2(p*o[1]/o[2])}=£${m2(after(o,p))}$`:`$${o[1]}\\%$ of $£${m2(p)}=${o[1]/100}\\times${m2(p)}=£${m2(p*o[1]/100)}$ off<br>$£${m2(p)}-£${m2(p*o[1]/100)}=£${m2(after(o,p))}$`;
const S1='Fraction of an amount',S2='Fraction off a price',S3='Percentage of an amount',S4='Percentage off a price',S5='Which shop is cheaper?';
function build(D){const qs=[];
 D[0].forEach(([n,d,p],k)=>{const a=p*n/d;qs.push(Q(S1,k+1,`Work out $${fr(n,d)}$ of £${m2(p)}`,[money('',a)],[['M','M1',`for $${m2(p)}\\div${d}${n>1?'\\times'+n:''}$`,'oe'],['A','A1',`£${m2(a)}`,'']],2,`Divide by the bottom, times by the top<br>$£${m2(p)}\\div${d}=£${m2(p/d)}$${n>1?`<br>$£${m2(p/d)}\\times${n}=\\mathbf{£${m2(a)}}$`:` so the answer is $\\mathbf{£${m2(a)}}$`}`))});
 D[1].forEach(([n,d,p,item],k)=>{const o=['f',n,d];qs.push(Q(S2,k+1,`A ${item} normally costs £${m2(p)}<br>In a sale there is ${offerTxt(o)} the normal price.<br>Work out the sale price.`,[money('',after(o,p))],[['M','M1',`for $${m2(p)}\\div${d}${n>1?'\\times'+n:''}\\ (=${m2(p*n/d)})$`,`or $${m2(p)}\\times${fr(d-n,d)}$`],['A','A1',`£${m2(after(o,p))}`,'']],2,offWork(o,p)))});
 D[2].forEach(([pc,p],k)=>{const a=p*pc/100;qs.push(Q(S3,k+1,`Work out $${pc}\\%$ of £${m2(p)}`,[money('',a)],[['M','M1',`for $${pc/100}\\times${m2(p)}$`,'oe'],['A','A1',`£${m2(a)}`,'']],2,`$${pc}\\%=${pc/100}$<br>$${pc/100}\\times${m2(p)}=\\mathbf{£${m2(a)}}$`))});
 D[3].forEach(([pc,p,item],k)=>{const o=['p',pc];qs.push(Q(S4,k+1,`A ${item} normally costs £${m2(p)}<br>In a sale there is $${pc}\\%$ off.<br>Work out the sale price.`,[money('',after(o,p))],[['M','M1',`for $${pc/100}\\times${m2(p)}\\ (=${m2(p*pc/100)})$`,`or $${(100-pc)/100}\\times${m2(p)}$`],['A','A1',`£${m2(after(o,p))}`,'']],2,
  offWork(o,p)+`<br>Quicker: $${100-pc}\\%$ is left, so $${(100-pc)/100}\\times${m2(p)}=£${m2(after(o,p))}$`))});
 D[4].forEach(([A,oa,pa,B,ob,pb,item],k)=>{const a=after(oa,pa),b=after(ob,pb),cheap=a<b?0:1;
  qs.push(Q(S5,k+1,`${box(A,offerTxt(oa),pa)}${box(B,offerTxt(ob),pb)}<br>Where is a ${item} cheaper? Show your working.`,[money(`${A}`,a),money(`${B}`,b),{type:'choice',label:'Cheaper at',options:[A,B],answer:cheap}],
   [['M','M1',`for the offer at ${A}`,`e.g. ${oa[0]==='f'?`$${m2(pa)}\\div${oa[2]}$`:`$${oa[1]/100}\\times${m2(pa)}$`}`],['M','M1',`for the offer at ${B}`,`e.g. ${ob[0]==='f'?`$${m2(pb)}\\div${ob[2]}$`:`$${ob[1]/100}\\times${m2(pb)}$`}`],['A','A1',`£${m2(a)} and £${m2(b)}`,''],['C','C1',`${[A,B][cheap]}, with both prices`,'']],4,
   `<b>${A}:</b> `+offWork(oa,pa)+`<br><b>${B}:</b> `+offWork(ob,pb)+`<br>£${m2(Math.min(a,b))} < £${m2(Math.max(a,b))}, so it is cheaper at <b>${[A,B][cheap]}</b>`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[[1,3,4.35],[2,5,7.2],[3,4,5.6]],[[1,4,8.4,'scarf'],[1,3,5.7,'notebook'],[2,5,12.5,'lunchbox']],[[30,4.6],[15,24],[45,8.2]],[[20,6.45,'mug'],[35,18,'hoodie'],[12,25,'game']],
 [['Bake Shop',['f',1,4],3.6,'Cake Stop',['p',20],3.3,'cake'],['Pens Plus',['f',1,3],6.6,'Write Now',['p',25],6,'pen set'],['Toy Town',['f',2,5],9.5,'Play Place',['p',35],8.6,'toy car']]]);
const exam={parts:[money('Sweets Galore',1.94),money("Carol's Chocolate Shop",1.96),{type:'choice',label:'Cheaper at',options:['Sweets Galore',"Carol's Chocolate Shop"],answer:0}],marks:4,
 ms:[['M','M1','for $2.91\\div3\\ (=0.97)$','or $2.91\\times\\frac23$'],['M','M1','for $0.3\\times2.80\\ (=0.84)$','or $0.7\\times2.80$'],['A','A1','£1.94 and £1.96',''],['C','C1','Sweets Galore, with both prices','']],
 workedAnswer:'<b>Sweets Galore:</b> $£2.91\\div3=£0.97$ off, $£2.91-£0.97=£1.94$<br><b>Carol\'s:</b> $30\\%$ of $£2.80=£0.84$ off, $£2.80-£0.84=£1.96$<br>£1.94 < £1.96, so it is cheaper at <b>Sweets Galore</b>'};
const shadowQs=build([[[1,3,5.31],[2,5,8.4],[3,4,6.2]],[[1,4,9.6,'hat'],[1,3,4.8,'diary'],[2,5,11.5,'bottle']],[[30,5.2],[15,32],[45,6.4]],[[20,7.35,'cushion'],[35,22,'jacket'],[12,35,'lamp']],
 [['Card Corner',['f',1,4],4.4,'Gift Hub',['p',20],4.2,'card'],['Snack Shack',['f',1,3],7.2,'Munchies',['p',25],6.2,'snack box'],['Book Nook',['f',2,5],8.5,'Read More',['p',35],7.8,'book']]]);
const shadowExam={question:box('Fudge Factory','$\\dfrac13$ off',3.21)+box('Sweet Spot','$30\\%$ off',3.1)+'<br>Where is a bag of fudge cheaper, at Fudge Factory or at Sweet Spot? You must show all your working.',
 parts:[money('Fudge Factory',2.14),money('Sweet Spot',2.17),{type:'choice',label:'Cheaper at',options:['Fudge Factory','Sweet Spot'],answer:0}],marks:4,
 workedAnswer:'<b>Fudge Factory:</b> $£3.21\\div3=£1.07$ off, $£3.21-£1.07=£2.14$<br><b>Sweet Spot:</b> $30\\%$ of $£3.10=£0.93$ off, $£3.10-£0.93=£2.17$<br>Cheaper at <b>Fudge Factory</b>'};
process.stdout.write(JSON.stringify({title:'Fractions and percentages off',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
