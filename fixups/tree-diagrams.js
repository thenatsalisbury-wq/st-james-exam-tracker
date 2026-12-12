// Upgrade: Paper 3F Q29b, probability with replacement (tree diagrams). node tree-diagrams.js > exam3-q29b-tree-diagrams.json
const R=x=>Math.round(x*10)/10;
const g=(a,b)=>b?g(b,a%b):Math.abs(a);
const simp=(n,d)=>{const k=g(n,d);return [n/k,d/k]};
const fr=(n,d)=>{const [a,b]=simp(n,d);return b===1?String(a):a+'/'+b};
const tx=(n,d)=>`\\dfrac{${n}}{${d}}`;
const T=(x,y,t,a,sz)=>`<text x="${R(x)}" y="${R(y)}" text-anchor="${a||'middle'}" dominant-baseline="middle" font-family="Outfit,sans-serif" font-size="${sz||13}" font-weight="600" stroke="white" stroke-width="3" paint-order="stroke" fill="#222">${t}</text>`;
// a probability on a branch: "a/b" drawn as a stacked fraction, a decimal as text, "?" in orange
function P(x,y,v){if(v==='?')return T(x,y,'?','middle',16).replace('fill="#222"','fill="#c45a00"');
 if(/\//.test(v)){const [n,d]=v.split('/');const w=Math.max(n.length,d.length)*7+4;return `<g>${T(x,y-8,n,'middle',12)}<line x1="${R(x-w/2)}" y1="${R(y)}" x2="${R(x+w/2)}" y2="${R(y)}" stroke="#222" stroke-width="1.2"/>${T(x,y+8,d,'middle',12)}</g>`}
 return T(x,y,v,'middle',12)}
// two-stage tree. names [A,B], p1 [pA,pB] for the first pick, p2 [[pA,pB] after A, [pA,pB] after B]; null hides a branch label
function tree(names,p1,p2,heads){const W=330,H=200,x0=14,x1=104,x2=236,ys=[52,148],y2=[[24,80],[120,176]];
 let o=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;margin:0 auto 6px">`;
 if(heads)o+=T(x1-10,10,heads[0],'middle',11).replace('fill="#222"','fill="#7a8494"')+T(x2-10,10,heads[1],'middle',11).replace('fill="#222"','fill="#7a8494"');
 const ln=(a,b,c,d)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#333" stroke-width="1.5"/>`;
 [0,1].forEach(i=>{o+=ln(x0,100,x1-30,ys[i]);o+=T(x1-22,ys[i],names[i],'start');if(p1[i]!=null)o+=P((x0+x1-30)/2-4+(i?6:-2),(100+ys[i])/2+(i?10:-10),p1[i]);
  [0,1].forEach(j=>{o+=ln(x1+28,ys[i],x2-30,y2[i][j]);o+=T(x2-22,y2[i][j],names[j],'start');if(p2&&p2[i]&&p2[i][j]!=null)o+=P((x1+28+x2-30)/2+(j?6:-2),(ys[i]+y2[i][j])/2+(j?10:-10),p2[i][j])})});
 return o+'</svg>'}
function Q(set,pos,question,ans,msr,marks,worked,opts){return {set,pos,question,parts:[Object.assign({type:'frac',label:'Probability',unit:'',answer:ans},opts||{})],ms:msr,marks,workedAnswer:worked}}
const S1='Probability of one pick',S2='Filling in a tree diagram',S3='Multiplying for two events',S4='Two picks with replacement',S5='Adding the right branches';
function build(V){const qs=[];
 V[0].forEach(([bag,want],k)=>{const tot=bag.reduce((a,x)=>a+x[0],0),n=bag.find(x=>x[1]===want)[0];
  qs.push(Q(S1,k+1,`A bag contains ${bag.map(x=>x[0]+' '+x[1]+' counters').join(bag.length>2?', ':' and ').replace(/, ([^,]*)$/,' and $1')}.<br>A counter is taken at random.<br>Work out the probability that it is ${want}.`,fr(n,tot),
   [['B','B1',`$${tx(n,tot)}$`,'oe']],1,`There are $${tot}$ counters and $${n}$ are ${want}<br>P(${want}) $=\\mathbf{${tx(n,tot)}}$`))});
 V[1].forEach((it,k)=>qs.push(Q(S2,k+1,it.q,it.a,[['B','B1',`$${it.ms}$`,'oe']],1,it.w)));
 V[2].forEach((it,k)=>qs.push(Q(S3,k+1,it.q,it.a,[['M','M1',`for $${it.m}$`,''],['A','A1',`$${it.ms}$`,'oe']],2,it.w)));
 V[3].forEach(([a,an,b,bn,want],k)=>{const tot=a+b,n=want===an?a:b;
  qs.push(Q(S4,k+1,`There are only $${a}$ ${an} beads and $${b}$ ${bn} beads in a box.<br>Kim takes at random a bead from the box.<br>She writes down the colour and puts the bead back in the box.<br>She then takes at random a second bead.<br>Work out the probability that Kim takes two ${want} beads.`,fr(n*n,tot*tot),
   [['M','M1',`for $${tx(n,tot)}\\times${tx(n,tot)}$`,''],['A','A1',`$${tx(n*n,tot*tot)}$`,'oe']],2,
   `The bead goes back, so the second pick is the same as the first<br>P(${want}) $=${tx(n,tot)}$ each time<br>P(two ${want}) $=${tx(n,tot)}\\times${tx(n,tot)}=\\mathbf{${tx(n*n,tot*tot)}}$`))});
 V[4].forEach(([a,an,b,bn,kind],k)=>{const t=a+b,pa=a+'/'+t,pb=b+'/'+t,d=t*t;let n,q,m,w;
  if(kind==='one'){n=2*a*b;q=`Work out the probability that Kim takes one ${an} bead and one ${bn} bead.`;m=`${tx(a,t)}\\times${tx(b,t)}+${tx(b,t)}\\times${tx(a,t)}`;w=`Two branches give one of each: ${an} then ${bn}, or ${bn} then ${an}<br>$${tx(a,t)}\\times${tx(b,t)}+${tx(b,t)}\\times${tx(a,t)}=${tx(a*b,d)}+${tx(a*b,d)}=\\mathbf{${tx(n,d)}}$`}
  else if(kind==='same'){n=a*a+b*b;q=`Work out the probability that both beads are the same colour.`;m=`${tx(a,t)}\\times${tx(a,t)}+${tx(b,t)}\\times${tx(b,t)}`;w=`Same colour means both ${an} or both ${bn}<br>$${tx(a*a,d)}+${tx(b*b,d)}=\\mathbf{${tx(n,d)}}$`}
  else{n=d-b*b;q=`Work out the probability that at least one bead is ${an}.`;m=`1-${tx(b,t)}\\times${tx(b,t)}`;w=`At least one ${an} is everything except two ${bn}<br>$1-${tx(b,t)}\\times${tx(b,t)}=1-${tx(b*b,d)}=\\mathbf{${tx(n,d)}}$`}
  qs.push(Q(S5,k+1,`There are only $${a}$ ${an} beads and $${b}$ ${bn} beads in a box. Kim takes a bead at random, puts it back, then takes a second bead at random.`+tree([an[0].toUpperCase()+an.slice(1),bn[0].toUpperCase()+bn.slice(1)],[pa,pb],[[pa,pb],[pa,pb]],['1st bead','2nd bead'])+q,fr(n,d),
   [['M','M1',`for $${m}$`,''],['A','A1',`$${tx(n,d)}$`,'oe']],2,w))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([
 [[[[4,'red'],[6,'blue']],'red'],[[[5,'green'],[3,'yellow']],'yellow'],[[[9,'white'],[2,'black'],[4,'grey']],'black']],
 [{q:`The tree diagram shows the probabilities for the first of two picks.`+tree(['Red','Blue'],['3/8','?'],null,['1st pick',''])+`Work out the missing probability.`,a:'5/8',ms:'\\dfrac{5}{8}',w:`The two branches add up to $1$<br>$1-\\dfrac{3}{8}=\\mathbf{\\dfrac{5}{8}}$`},
  {q:`The probability that a train is late is $0.35$`+tree(['Late','Not late'],['0.35','?'],null,['Monday',''])+`Work out the probability that the train is not late.`,a:'0.65',ms:'0.65',w:`$1-0.35=\\mathbf{0.65}$`},
  {q:`A bag has 2 red and 5 blue counters. A counter is taken, then put back. A second counter is taken.`+tree(['Red','Blue'],['2/7','5/7'],[['?',null],[null,null]],['1st','2nd'])+`Work out the missing probability.`,a:'2/7',ms:'\\dfrac{2}{7}',w:`The counter is put back, so the bag is the same for the second pick<br>P(red) is still $\\mathbf{\\dfrac{2}{7}}$`}],
 [{q:`A fair coin is thrown and a fair six-sided dice is rolled.<br>Work out the probability of getting a head and a $6$.`,a:'1/12',m:'\\dfrac{1}{2}\\times\\dfrac{1}{6}',ms:'\\dfrac{1}{12}',w:`P(head) $=\\dfrac12$, P(6) $=\\dfrac16$<br>$\\dfrac12\\times\\dfrac16=\\mathbf{\\dfrac{1}{12}}$`},
  {q:`The probability that it rains on Saturday is $0.3$<br>The probability that it rains on Sunday is $0.4$<br>The two days are independent.<br>Work out the probability that it rains on both days.`,a:'0.12',m:'0.3\\times0.4',ms:'0.12',w:`$0.3\\times0.4=\\mathbf{0.12}$`},
  {q:`The probability that a spinner lands on red is $\\dfrac{1}{4}$<br>The spinner is spun twice.<br>Work out the probability that it lands on red both times.`,a:'1/16',m:'\\dfrac14\\times\\dfrac14',ms:'\\dfrac{1}{16}',w:`$\\dfrac14\\times\\dfrac14=\\mathbf{\\dfrac{1}{16}}$`}],
 [[5,'red',3,'blue','red'],[4,'green',6,'yellow','yellow'],[2,'black',8,'white','black']],
 [[3,'red',2,'blue','one'],[3,'white',7,'black','same'],[4,'red',6,'blue','least']]]);
const exam={parts:[{type:'frac',label:'Probability',unit:'',answer:'9/100'}],marks:2,
 ms:[['M','M1','for $\\dfrac{3}{10}\\times\\dfrac{3}{10}$',''],['A','A1','$\\dfrac{9}{100}$','oe']],
 workedAnswer:'The button goes back, so P(black) $=\\dfrac{3}{10}$ both times<br>P(two black) $=\\dfrac{3}{10}\\times\\dfrac{3}{10}=\\mathbf{\\dfrac{9}{100}}$'};
const shadowQs=build([
 [[[[3,'red'],[7,'blue']],'blue'],[[[6,'green'],[5,'yellow']],'green'],[[[8,'white'],[3,'black'],[5,'grey']],'grey']],
 [{q:`The tree diagram shows the probabilities for the first of two picks.`+tree(['Red','Blue'],['?','4/9'],null,['1st pick',''])+`Work out the missing probability.`,a:'5/9',ms:'\\dfrac{5}{9}',w:`$1-\\dfrac{4}{9}=\\mathbf{\\dfrac{5}{9}}$`},
  {q:`The probability that a bus is early is $0.15$`+tree(['Early','Not early'],['0.15','?'],null,['Monday',''])+`Work out the probability that the bus is not early.`,a:'0.85',ms:'0.85',w:`$1-0.15=\\mathbf{0.85}$`},
  {q:`A bag has 4 red and 5 blue counters. A counter is taken, then put back. A second counter is taken.`+tree(['Red','Blue'],['4/9','5/9'],[[null,null],[null,'?']],['1st','2nd'])+`Work out the missing probability.`,a:'5/9',ms:'\\dfrac{5}{9}',w:`The counter is put back, so P(blue) is still $\\mathbf{\\dfrac{5}{9}}$`}],
 [{q:`A fair coin is thrown and a fair six-sided dice is rolled.<br>Work out the probability of getting a tail and an even number.`,a:'1/4',m:'\\dfrac12\\times\\dfrac36',ms:'\\dfrac14',w:`$\\dfrac12\\times\\dfrac36=\\mathbf{\\dfrac{3}{12}}=\\dfrac14$`},
  {q:`The probability that Ali walks to school is $0.6$ each day.<br>Work out the probability that he walks on Monday and on Tuesday.`,a:'0.36',m:'0.6\\times0.6',ms:'0.36',w:`$0.6\\times0.6=\\mathbf{0.36}$`},
  {q:`The probability that a spinner lands on blue is $\\dfrac{2}{5}$<br>The spinner is spun twice.<br>Work out the probability that it lands on blue both times.`,a:'4/25',m:'\\dfrac25\\times\\dfrac25',ms:'\\dfrac{4}{25}',w:`$\\dfrac25\\times\\dfrac25=\\mathbf{\\dfrac{4}{25}}$`}],
 [[6,'red',4,'blue','blue'],[3,'green',5,'yellow','green'],[7,'black',3,'white','black']],
 [[2,'red',3,'blue','one'],[4,'white',6,'black','same'],[1,'red',4,'blue','least']]]);
const shadowExam={question:'There are only $5$ red sweets and $4$ green sweets in a bag.<br><br>Zara takes at random a sweet from the bag.<br>She writes down the colour of the sweet and puts the sweet back into the bag.<br>Zara then takes at random a second sweet from the bag.<br><br>Work out the probability that Zara takes two green sweets.',
 parts:[{type:'frac',label:'Probability',unit:'',answer:'16/81'}],marks:2,workedAnswer:'P(green) $=\\dfrac49$ both times<br>$\\dfrac49\\times\\dfrac49=\\mathbf{\\dfrac{16}{81}}$'};
process.stdout.write(JSON.stringify({title:'Probability with replacement',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
