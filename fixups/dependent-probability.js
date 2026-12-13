// Upgrade: Paper 3H Q22, probability without replacement (dependent events), including the algebra version. node dependent-probability.js > exam6-q22-dependent-probability.json
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(n,d)=>{const g=gcd(n,d)||1;return [n/g,d/g]};
const fs=(n,d)=>{const [a,b]=fr(n,d);return b===1?String(a):a+'/'+b};
const ft=(n,d)=>{const [a,b]=fr(n,d);return b===1?String(a):`\\frac{${a}}{${b}}`};
const frac=(label,n,d)=>({type:'frac',label,unit:'',answer:fs(n,d)});
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const COL={red:'#d32f2f',blue:'#1565c0',green:'#2e7d32',yellow:'#f9a825',white:'#999'};
// a two-stage tree diagram: first-pick fractions shown, second-pick shown or '?'
function tree(A,B,nA,nB,show2,hi){const n=nA+nB;const t=(x,y,v,c,an,sz)=>`<text x="${x}" y="${y}" text-anchor="${an||'middle'}" dominant-baseline="middle" font-family="Arial,sans-serif" font-size="${sz||14}" fill="${c||'#111'}" stroke="#fff" stroke-width="3" paint-order="stroke">${v}</text>`;
  const f=(a,b)=>`${a}/${b}`;let s='';const x0=20,y0=130,x1=170,x2=330;
  const L=(a,b,c,d,h)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${h?'#e65100':'#1f2a44'}" stroke-width="${h?3.2:1.8}"/>`;
  const first=[[A,nA,60],[B,nB,200]];
  first.forEach(([c1,k1,y1])=>{const h1=hi&&hi[0]===c1;s+=L(x0,y0,x1,y1,h1)+t((x0+x1)/2-6,(y0+y1)/2+(y1<y0?-12:14),f(k1,n),'#111')+t(x1+26,y1,c1,COL[c1],'middle',15);
    const sec=[[A,c1===A?nA-1:nA,y1-38],[B,c1===B?nB-1:nB,y1+38]];
    sec.forEach(([c2,k2,y2])=>{const h2=h1&&hi[1]===c2;s+=L(x1+52,y1,x2,y2,h2)+t((x1+52+x2)/2,(y1+y2)/2+(y2<y1?-12:14),show2?f(k2,n-1):'?',show2?'#111':'#c62828')+t(x2+30,y2,c2,COL[c2],'middle',15)})});
  s+=t(x1-10,16,'1st pick','#666','middle',12)+t(x2-30,16,'2nd pick','#666','middle',12);
  return `<svg width="400" height="262" viewBox="0 0 400 262" style="display:block;margin:6px auto;max-width:100%">${s}</svg>`}
// a bag of sweets: counts as text with a few coloured dots
function bag(lines){let s=`<path d="M70 50 Q60 40 80 36 L220 36 Q240 40 230 50 Q270 120 230 190 Q150 222 70 190 Q30 120 70 50Z" fill="#fff8e1" stroke="#8d6e63" stroke-width="2"/>`;
  const dots=[[95,178],[120,188],[150,192],[180,188],[205,178],[108,62],[192,62]];
  dots.forEach(([x,y],i)=>{s+=`<circle cx="${x}" cy="${y}" r="9" fill="${i%2?COL.green:COL.blue}" opacity=".35"/>`});
  lines.forEach((l,i)=>{s+=`<text x="150" y="${95+i*30}" text-anchor="middle" dominant-baseline="middle" font-family="Arial,sans-serif" font-size="17" font-weight="bold" fill="${l[1]}" stroke="#fff" stroke-width="4" paint-order="stroke">${l[0]}</text>`});
  return `<svg width="300" height="225" viewBox="0 0 300 225" style="display:block;margin:6px auto;max-width:100%">${s}</svg>`}
// the algebra version: b blue and y green; fractions drawn stacked
function algTree(b,show2,hi,note){const t=(x,y,v,c,an,sz,w)=>`<text x="${x}" y="${y}" text-anchor="${an||'middle'}" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="${sz||15}" fill="${c||'#111'}"${w?' font-weight="bold"':''} stroke="#fff" stroke-width="3" paint-order="stroke">${v}</text>`;
  const F=(x,y,n,d,c)=>{if(n==='?')return t(x,y,'?','#c62828','middle',17,1);const w=Math.max(n.length,d.length)*7.5+8;return t(x,y-10,it(n),c,'middle',15)+`<line x1="${x-w/2}" y1="${y}" x2="${x+w/2}" y2="${y}" stroke="${c||'#111'}" stroke-width="1.2"/>`+t(x,y+11,it(d),c,'middle',15)};
  const it=v=>v.replace(/y/g,'<tspan font-style="italic">y</tspan>');
  let s='';const x0=20,y0=196,x1=170,x2=340;const N=`y + ${b}`,N1=`y + ${b-1}`;
  const L=(a,bb,c,d,h)=>`<line x1="${a}" y1="${bb}" x2="${c}" y2="${d}" stroke="${h?'#e65100':'#1f2a44'}" stroke-width="${h?3.2:1.8}"/>`;
  [['blue',String(b),104],['green','y',288]].forEach(([c1,k1,y1])=>{const h1=hi&&hi[0]===c1;
    s+=L(x0,y0,x1,y1,h1)+F((x0+x1)/2-14,(y0+y1)/2+(y1<y0?-30:32),k1,N)+t(x1+26,y1,c1,COL[c1],'middle',15,1);
    const sec=c1==='blue'?[['blue',String(b-1),y1-58],['green','y',y1+58]]:[['blue',String(b),y1-58],['green','y − 1',y1+58]];
    sec.forEach(([c2,k2,y2])=>{const h2=h1&&hi[1]===c2;s+=L(x1+52,y1,x2,y2,h2)+F((x1+52+x2)/2-10,(y1+y2)/2+(y2<y1?-34:36),show2?k2:'?',show2?N1:'')+t(x2+30,y2,c2,COL[c2],'middle',15,1)})});
  s+=t(x1-10,12,'1st sweet','#666','middle',12)+t(x2+30,12,'2nd sweet','#666','middle',12);
  if(note)s+=t(200,392,note,'#555','middle',13);
  return `<svg width="410" height="${note?404:384}" viewBox="0 0 410 ${note?404:384}" style="display:block;margin:6px auto;max-width:100%">${s}</svg>`}
const S1='Two of the same colour',S2='One of each colour',S3='Writing the probability with algebra',S4='Forming and solving the quadratic',S5='Exam-style: find the number, then the probability';
const what=['counters','sweets','socks'];
function build(D){const qs=[];
  // Set 1: P(two A) without replacement. [A, B, nA, nB, thing]
  D[0].forEach(([A,B,nA,nB,th],k)=>{const n=nA+nB;
    qs.push(Q(S1,k+1,`A bag contains $${nA}$ ${A} ${th} and $${nB}$ ${B} ${th}.<br>Two ${th} are taken at random from the bag <b>without replacement</b>.<br>Work out the probability that both ${th} are ${A}.`+tree(A,B,nA,nB,false,[A,A]),[frac('',nA*(nA-1),n*(n-1))],
      [['M','M1',`for $\\frac{${nA}}{${n}}\\times\\frac{${nA-1}}{${n-1}}$`,'the second fraction has one fewer on top and bottom'],['A','A1',`$${ft(nA*(nA-1),n*(n-1))}$`,'oe']],2,
      `First pick ${A}: $\\frac{${nA}}{${n}}$<br>Now there is one fewer ${A} and one fewer altogether, so second pick ${A}: $\\frac{${nA-1}}{${n-1}}$<br>$\\frac{${nA}}{${n}}\\times\\frac{${nA-1}}{${n-1}}=\\frac{${nA*(nA-1)}}{${n*(n-1)}}=\\mathbf{${ft(nA*(nA-1),n*(n-1))}}$`))});
  // Set 2: P(one of each)
  D[1].forEach(([A,B,nA,nB,th],k)=>{const n=nA+nB,p=2*nA*nB;
    qs.push(Q(S2,k+1,`A bag contains $${nA}$ ${A} ${th} and $${nB}$ ${B} ${th}.<br>Two ${th} are taken at random from the bag without replacement.<br>Work out the probability that the two ${th} are different colours.`+tree(A,B,nA,nB,true),[frac('',p,n*(n-1))],
      [['M','M1',`for $\\frac{${nA}}{${n}}\\times\\frac{${nB}}{${n-1}}$ or $\\frac{${nB}}{${n}}\\times\\frac{${nA}}{${n-1}}$`,''],['M','M1','for adding the two products',''],['A','A1',`$${ft(p,n*(n-1))}$`,'oe']],3,
      `Two ways: ${A} then ${B}, or ${B} then ${A}<br>$\\frac{${nA}}{${n}}\\times\\frac{${nB}}{${n-1}}+\\frac{${nB}}{${n}}\\times\\frac{${nA}}{${n-1}}=\\frac{${nA*nB}}{${n*(n-1)}}+\\frac{${nA*nB}}{${n*(n-1)}}=\\frac{${p}}{${n*(n-1)}}=\\mathbf{${ft(p,n*(n-1))}}$`))});
  // Set 3: choose the algebraic expression. [blue count b, which: 'gg'|'bb'|'bg']
  D[2].forEach(([b,which],k)=>{const T=`(y+${b})`,T1=`(y+${b-1})`;
    const right=which==='gg'?`\\frac{y}{y+${b}}\\times\\frac{y-1}{y+${b-1}}`:which==='bb'?`\\frac{${b}}{y+${b}}\\times\\frac{${b-1}}{y+${b-1}}`:`\\frac{${b}}{y+${b}}\\times\\frac{y}{y+${b-1}}`;
    const wrong=which==='gg'?[`\\frac{y}{y+${b}}\\times\\frac{y}{y+${b}}`,`\\frac{y}{y+${b}}\\times\\frac{y-1}{y+${b}}`,`\\frac{y}{${b}}\\times\\frac{y-1}{${b-1}}`]:
      which==='bb'?[`\\frac{${b}}{y+${b}}\\times\\frac{${b}}{y+${b}}`,`\\frac{${b}}{y}\\times\\frac{${b-1}}{y-1}`,`\\frac{${b}}{y+${b}}\\times\\frac{${b-1}}{y+${b}}`]:
      [`\\frac{${b}}{y+${b}}\\times\\frac{y}{y+${b}}`,`\\frac{${b}}{y}\\times\\frac{y}{y-1}`,`\\frac{${b}}{y+${b}}\\times\\frac{y-1}{y+${b-1}}`];
    const pos=(k+1)%4,opts=wrong.slice();opts.splice(pos,0,right);
    const desc=which==='gg'?'both sweets are green':which==='bb'?'both sweets are blue':'the first sweet is blue and the second is green';
    qs.push(Q(S3,k+1,`There are only blue sweets and green sweets in a bag.<br>There are $${b}$ blue sweets and $y$ green sweets.<br>Two sweets are taken at random without replacement.<br>Which expression gives the probability that ${desc}?`+algTree(b,false,which==='gg'?['green','green']:which==='bb'?['blue','blue']:['blue','green'],'y = number of green sweets'),
      [{type:'choice',label:'Which expression? Look at each, then choose',options:opts.map(o=>`$\\displaystyle ${o}$`),answer:pos}],
      [['B','B1','for the total $y+'+b+'$ on the first pick and $y+'+(b-1)+'$ on the second',''],['B','B1',`$${right}$`,'']],2,
      `There are $y+${b}$ sweets altogether, then one fewer: $y+${b-1}$<br>${which==='gg'?`Green first: $\\frac{y}{y+${b}}$, then one fewer green: $\\frac{y-1}{y+${b-1}}$`:which==='bb'?`Blue first: $\\frac{${b}}{y+${b}}$, then one fewer blue: $\\frac{${b-1}}{y+${b-1}}$`:`Blue first: $\\frac{${b}}{y+${b}}$, then green (none taken yet): $\\frac{y}{y+${b-1}}$`}<br>So $\\mathbf{${right}}$`))});
  // Set 4: given P(two green) = N/Dn with b blue: form y^2 + By + C = 0 and solve
  D[3].forEach(([b,g],k)=>{const P=fr(g*(g-1),(g+b)*(g+b-1)),N=P[0],Dd=P[1];const A=Dd-N,B=-(Dd+N*(2*b-1)),C=-N*b*(b-1),G=gcd(gcd(A,B),C);const Bm=B/G,Cm=C/G;
    const other=Cm/g;
    qs.push(Q(S4,k+1,`There are only blue sweets and green sweets in a bag.<br>There are $${b}$ blue sweets and $y$ green sweets.<br>Two sweets are taken at random without replacement.<br>The probability that both sweets are green is $${ft(N,Dd)}$<br>(a) Show that $y^2+by+c=0$ and work out $b$ and $c$.<br>(b) Work out the number of green sweets.`+algTree(b,true,['green','green']),
      [num('(a) $b$ =',Bm),num('(a) $c$ =',Cm),num('(b) $y$ =',g)],
      [['M','M1',`for $\\frac{y}{y+${b}}\\times\\frac{y-1}{y+${b-1}}=${ft(N,Dd)}$`,''],['M','M1',`for $y^2${Bm<0?'-':'+'}${Math.abs(Bm)}y${Cm<0?'-':'+'}${Math.abs(Cm)}=0$`,''],['A','A1',`$${g}$`,'reject the negative solution']],3,
      `$\\frac{y(y-1)}{(y+${b})(y+${b-1})}=${ft(N,Dd)}$<br>Cross-multiply: $${Dd===1?'':Dd}y(y-1)=${N===1?'':N}(y+${b})(y+${b-1})$<br>$${Dd}y^2-${Dd}y=${N===1?'':N}y^2+${N*(2*b-1)}y+${N*b*(b-1)}$<br>$${A}y^2${B<0?'-':'+'}${Math.abs(B)}y${C<0?'-':'+'}${Math.abs(C)}=0$${G>1?`, divide by $${G}$`:''}: $y^2${Bm<0?'-':'+'}${Math.abs(Bm)}y${Cm<0?'-':'+'}${Math.abs(Cm)}=0$<br>$(y-${g})(y+${-other})=0$ so $y=${g}$ or $y=${other}$<br>You can't have a negative number of sweets, so $y=\\mathbf{${g}}$`))});
  // Set 5: exam-style: P(two green) given, find P(two blue)
  D[4].forEach(([b,g],k)=>qs.push(exQ(S5,k+1,b,g)));
  qs.forEach((q,i)=>q.num=String(i+1));return qs}
function exQ(set,pos,b,g){const n=b+g,P=fr(g*(g-1),n*(n-1)),N=P[0],Dd=P[1];const A=Dd-N,B=-(Dd+N*(2*b-1)),C=-N*b*(b-1),G=gcd(gcd(A,B),C),Bm=B/G,Cm=C/G,other=Cm/g;
  const q=`There are only blue sweets and green sweets in a bag.<br>There are $${b}$ blue sweets in the bag.<br>Mei takes at random a sweet from the bag and eats it. She then takes at random another sweet from the bag.<br>The probability that Mei will take two green sweets is $${ft(N,Dd)}$<br>Work out the probability that Mei will take two blue sweets.`+algTree(b,false,['green','green'],'Let y = the number of green sweets');
  const ms=[['P','P1',`for a correct product, e.g. $\\frac{y}{y+${b}}\\times\\frac{y-1}{y+${b-1}}=${ft(N,Dd)}$`,'$y$ = number of green sweets'],['P','P1',`for a three-term quadratic, e.g. $y^2${Bm<0?'-':'+'}${Math.abs(Bm)}y${Cm<0?'-':'+'}${Math.abs(Cm)}=0$`,''],['P','P1',`for solving it, e.g. $(y-${g})(y+${-other})=0$`,''],['P','P1',`for $\\frac{${b}}{${n}}\\times\\frac{${b-1}}{${n-1}}$`,'using their positive whole-number $y$'],['A','A1',`$${ft(b*(b-1),n*(n-1))}$`,'oe']];
  const w=`Let $y$ be the number of green sweets.<br>$\\frac{y}{y+${b}}\\times\\frac{y-1}{y+${b-1}}=${ft(N,Dd)}$<br>$${Dd===1?'':Dd}y(y-1)=${N===1?'':N}(y+${b})(y+${b-1})$ gives $y^2${Bm<0?'-':'+'}${Math.abs(Bm)}y${Cm<0?'-':'+'}${Math.abs(Cm)}=0$<br>$(y-${g})(y+${-other})=0$ so $y=${g}$ (not negative)<br>There are $${n}$ sweets: $P(\\text{two blue})=\\frac{${b}}{${n}}\\times\\frac{${b-1}}{${n-1}}=\\frac{${b*(b-1)}}{${n*(n-1)}}=\\mathbf{${ft(b*(b-1),n*(n-1))}}$`;
  return Q(set,pos,q,[frac('P(two blue) =',b*(b-1),n*(n-1))],ms,5,w)}
const main=build([
  [['red','blue',5,3,'counters'],['blue','green',4,6,'sweets'],['white','red',7,5,'socks']],
  [['red','blue',3,4,'counters'],['blue','green',5,5,'sweets'],['white','red',6,3,'socks']],
  [[8,'gg'],[6,'bb'],[5,'bg']],
  [[4,6],[5,4],[9,6]],
  [[7,9],[11,5],[6,15]]]);
const ex=exQ('',1,8,7);
const exam={parts:ex.parts,marks:5,ms:[['P','P1','for a correct product, e.g. $\\frac{y}{y+8}\\times\\frac{y-1}{y+7}\\,(=\\frac15)$','or with $x$ = total: $\\frac{x-8}{x}\\times\\frac{x-9}{x-1}$'],['P','P1','for a simplified three-term quadratic, e.g. $4y^2-20y-56\\,(=0)$ or $y^2-5y-14\\,(=0)$','or $x^2-21x+90\\,(=0)$'],['P','P1','for a process to solve their quadratic, e.g. $(y-7)(y+2)\\,(=0)$','or $(x-6)(x-15)$'],['P','P1','for $\\frac{8}{15}\\times\\frac{7}{14}$','using their positive whole-number solution'],['A','A1','$\\frac{4}{15}$','oe']],workedAnswer:ex.workedAnswer};
const shadowQs=build([
  [['red','blue',4,5,'counters'],['blue','green',6,3,'sweets'],['white','red',5,7,'socks']],
  [['red','blue',2,5,'counters'],['blue','green',4,4,'sweets'],['white','red',7,2,'socks']],
  [[7,'gg'],[9,'bb'],[4,'bg']],
  [[7,3],[11,10],[6,15]],
  [[9,6],[5,4],[4,6]]]);
const sx=exQ('',1,10,12);
const shadowExam={question:sx.question,parts:sx.parts,marks:5,ms:sx.ms,workedAnswer:sx.workedAnswer};
process.stdout.write(JSON.stringify({title:'Probability without replacement',format:'sets3',sets:[S1,S2,S3,S4,S5],qs:main,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
