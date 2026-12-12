// Upgrade: Paper 2F Q22, sharing in a ratio then working with grams and kilograms. node ratio-mass.js > exam2-q22-ratio-mass.json
const f=x=>String(+(+x).toFixed(3));
const num=(label,a,unit)=>({type:'num',label,unit:unit||'',answer:+(+a).toFixed(3),tol:0});
const yn=a=>({type:'choice',label:'Is the claim correct?',options:['Yes','No'],answer:a?0:1});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const big=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\\,');
const share=(T,a,b)=>[T*a/(a+b),T*b/(a+b)];
const S1='Sharing in a ratio',S2='Grams and kilograms',S3='Lots of the same thing',S4='Ratio, then total mass',S5='Exam-style: is the claim correct?';
function build(D){const qs=[];
 D[0].forEach(([T,a,b,ask,what],k)=>{const [x,y]=share(T,a,b),ans=ask==='larger'?Math.max(x,y):Math.min(x,y),p=T/(a+b);
  qs.push(Q(S1,k+1,`${what[0]} are shared in the ratio $${a}:${b}$. There are $${T}$ altogether.<br>How many are in the ${ask} share?`,[num('',ans)],[['M','M1',`for $${T}\\div${a+b}\\ (=${p})$`,''],['A','A1',`$${ans}$`,'']],2,
   `There are $${a}+${b}=${a+b}$ parts<br>One part $=${T}\\div${a+b}=${p}$<br>The shares are $${a}\\times${p}=${x}$ and $${b}\\times${p}=${y}$, so the ${ask} share is $\\mathbf{${ans}}$`))});
 D[1].forEach(([v,from],k)=>{const to=from==='g'?'kg':'g',a=from==='g'?v/1000:v*1000;
  qs.push(Q(S2,k+1,`Change $${big(v)}$ ${from} into ${to==='kg'?'kilograms':'grams'}.`,[num('',a,to)],[['B','B1',`$${big(a)}$`,'']],1,`$1$ kg $=1000$ g, so ${from==='g'?'divide':'multiply'} by $1000$<br>$${big(v)}${from==='g'?'\\div':'\\times'}1000=\\mathbf{${big(f(a))}}$ ${to}`))});
 D[2].forEach(([n,each,item],k)=>{const g=n*each;qs.push(Q(S3,k+1,`Each ${item} weighs $${each}$ g.<br>Work out the total weight of $${n}$ ${item}s in kilograms.`.replace('boxs','boxes'),[num('',g/1000,'kg')],[['M','M1',`for $${n}\\times${each}\\ (=${big(g)})$`,''],['A','A1',`$${f(g/1000)}$`,'']],2,
  `$${n}\\times${each}=${big(g)}$ g<br>$${big(g)}\\div1000=\\mathbf{${f(g/1000)}}$ kg`))});
 D[3].forEach(([T,a,b,s,l,names,unit],k)=>{const [x,y]=share(T,a,b),tot=x*s+y*l,U=unit==='ml'?['ml','litres',1000]:['g','kg',1000];
  qs.push(Q(S4,k+1,`A shop has $${T}$ ${names[2]}.<br>number of ${names[0]} : number of ${names[1]} $=${a}:${b}$<br>Each of the ${names[0]} ${unit==='ml'?'holds':'weighs'} $${s}$ ${U[0]}. Each of the ${names[1]} ${unit==='ml'?'holds':'weighs'} $${l}$ ${U[0]}.<br>Work out the total ${unit==='ml'?'volume':'mass'}, in ${U[1]}.`,[num('',tot/U[2],U[1])],
   [['M','M1',`for $${T}\\div${a+b}$ and the numbers $${x}$ and $${y}$`,''],['M','M1',`for $${x}\\times${s}+${y}\\times${l}\\ (=${big(tot)})$`,''],['A','A1',`$${f(tot/U[2])}$`,'']],3,
   `Share $${T}$ in the ratio $${a}:${b}$: one part $=${T}\\div${a+b}=${T/(a+b)}$, so $${x}$ ${names[0]} and $${y}$ ${names[1]}<br>$${x}\\times${s}=${big(x*s)}$ and $${y}\\times${l}=${big(y*l)}$<br>Total $=${big(tot)}$ ${U[0]} $=\\mathbf{${f(tot/U[2])}}$ ${U[1]}`))});
 D[4].forEach(([who,T,a,b,s,l,cmp,lim],k)=>{const [x,y]=share(T,a,b),tot=x*s+y*l,kg=tot/1000,ok=cmp==='less'?kg<lim:kg>lim;
  qs.push(Q(S5,k+1,`${who} wants to make a total of $${T}$ bags of sweets.<br>number of small bags : number of large bags $=${a}:${b}$<br>Each small bag will contain $${s}$ grams. Each large bag will contain $${l}$ grams.<br>${who} thinks ${who==='Ben'||who==='Kai'||who==='Jay'?'he':'she'} will need ${cmp} than $${lim}$ kilograms of sweets.<br>Is ${who} correct? Fill in each step.`,
   [num('Small bags',x),num('Large bags',y),num('Total',kg,'kg'),yn(ok)],[['P','P1',`for $${T}\\div${a+b}$`,''],['P','P1',`for $${x}$ and $${y}$`,''],['P','P1',`for $${x}\\times${s}$ or $${y}\\times${l}$`,''],['P','P1',`for $${big(tot)}$ g or $${f(kg)}$ kg`,''],['C','C1',`${ok?'Yes':'No'}, with $${f(kg)}$ kg`,'']],5,
   `One part $=${T}\\div${a+b}=${T/(a+b)}$: $\\ ${x}$ small bags and $${y}$ large bags<br>$${x}\\times${s}=${big(x*s)}$ g and $${y}\\times${l}=${big(y*l)}$ g<br>Total $=${big(tot)}$ g $=${f(kg)}$ kg<br>$${f(kg)}$ is ${kg<lim?'less':'more'} than $${lim}$, so <b>${ok?'Yes':'No'}</b>`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[[60,2,3,'larger',['Sweets']],[90,4,5,'smaller',['Stickers']],[120,7,3,'larger',['Marbles']]],[[3500,'g'],[2.4,'kg'],[750,'g']],[[36,85,'bag'],[12,350,'box'],[8,450,'jar']],
 [[50,3,2,40,55,['plain cakes','iced cakes','cakes'],'g'],[80,5,3,100,250,['small bags','large bags','bags'],'g'],[120,2,1,150,300,['small cups','large cups','cups'],'ml']],
 [['Mia',100,3,2,90,150,'less',12],['Ben',140,4,3,120,250,'less',24],['Ava',90,2,1,75,180,'more',10]]]);
const exam={parts:[num('Small bags',112),num('Large bags',48),num('Total',19.12,'kg'),yn(true)],marks:5,
 ms:[['P','P1','for $160\\div(7+3)\\ (=16)$',''],['P','P1','for $112$ and $48$',''],['P','P1','for $112\\times85\\ (=9520)$ or $48\\times200\\ (=9600)$',''],['P','P1','for $19\\,120$ g or $19.12$ kg',''],['C','C1','Yes, with $19.12$ kg (or $19\\,120$ g)','']],
 workedAnswer:'One part $=160\\div10=16$: $\\ 112$ small bags and $48$ large bags<br>$112\\times85=9520$ g and $48\\times200=9600$ g<br>Total $=19\\,120$ g $=19.12$ kg<br>$19.12$ is less than $20$, so <b>Yes</b>'};
const shadowQs=build([[[80,3,5,'larger',['Cards']],[72,5,4,'smaller',['Badges']],[150,7,3,'larger',['Beads']]],[[4200,'g'],[3.6,'kg'],[650,'g']],[[48,75,'bag'],[15,320,'box'],[6,550,'jar']],
 [[60,2,1,45,60,['plain cakes','iced cakes','cakes'],'g'],[90,4,5,120,200,['small bags','large bags','bags'],'g'],[150,2,3,200,250,['small cups','large cups','cups'],'ml']],
 [['Zoe',120,5,3,80,160,'less',14],['Kai',100,7,3,90,300,'less',15],['Ella',80,3,1,70,250,'more',9]]]);
const shadowExam={question:'Jay wants to make a total of $200$ bags of sweets to sell at a fair.<br>number of small bags : number of large bags $=3:2$<br>Each small bag will contain $70$ grams of sweets. Each large bag will contain $150$ grams of sweets.<br>Jay thinks he will need less than $20$ kilograms of sweets to fill $200$ bags.<br>Is Jay correct? You must show how you get your answer.',
 parts:[num('Small bags',120),num('Large bags',80),num('Total',20.4,'kg'),yn(false)],marks:5,workedAnswer:'One part $=200\\div5=40$: $\\ 120$ small, $80$ large<br>$120\\times70=8400$ g, $80\\times150=12\\,000$ g<br>Total $20\\,400$ g $=20.4$ kg, more than $20$, so <b>No</b>'};
process.stdout.write(JSON.stringify({title:'Ratio and mass',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
