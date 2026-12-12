// Upgrade: Paper 3F Q15, currency conversion graphs. node currency.js > exam3-q15-currency.json
const R=x=>Math.round(x*10)/10, f=x=>{x=+(+x).toFixed(2);return x%1&&x>=10?x.toFixed(2):String(x)};
const T=(x,y,t,a,sz,fill)=>`<text x="${R(x)}" y="${R(y)}" text-anchor="${a||'middle'}" dominant-baseline="middle" font-family="Outfit,sans-serif" font-size="${sz||11}" font-weight="600" fill="${fill||'#333'}">${t}</text>`;
// conversion graph: other currency (0-50) across, pounds (0-ymax) up; straight line through (50, 50*rate)
const CUR={'¤':'US dollars (¤)','€':'euros (€)'};   // ¤ stands for $ and becomes maths at the end, so it never clashes with $…$ maths
function graph(sym,rate,ymax){const S=5,ox=58,oy=12,W=50*S+ox+24,H=ymax*S+oy+44,X=x=>ox+x*S,Y=y=>oy+(ymax-y)*S;
 let o=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;margin:0 auto 6px;max-width:100%">`;
 for(let x=0;x<=50;x+=2)o+=`<line x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(ymax)}" stroke="${x%10===0?'#b8c0cb':'#e3e7ed'}" stroke-width="1"/>`;
 for(let y=0;y<=ymax;y+=2)o+=`<line x1="${X(0)}" y1="${Y(y)}" x2="${X(50)}" y2="${Y(y)}" stroke="${y%10===0?'#b8c0cb':'#e3e7ed'}" stroke-width="1"/>`;
 o+=`<line x1="${X(0)}" y1="${Y(0)}" x2="${X(50)+10}" y2="${Y(0)}" stroke="#222" stroke-width="1.8"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(ymax)-8}" stroke="#222" stroke-width="1.8"/>`;
 for(let x=0;x<=50;x+=10)o+=T(X(x),Y(0)+11,x,'middle',11);
 for(let y=0;y<=ymax;y+=10)o+=T(X(0)-6,Y(y),y,'end',11);
 o+=T(X(25),Y(0)+29,CUR[sym].replace('¤','$'),'middle',12,'#111')+T(14,Y(ymax/2),'£','middle',13,'#111');
 const xe=Math.min(50,ymax/rate);o+=`<line x1="${X(0)}" y1="${Y(0)}" x2="${R(X(xe))}" y2="${R(Y(xe*rate))}" stroke="#111" stroke-width="1.6"/>`;
 return o+'</svg>'}
const money=(sym,a,w)=>({type:'num',label:sym,unit:'',answer:+(+a).toFixed(2),tol:0,...(w?{min:+(a-w).toFixed(2),max:+(a+w).toFixed(2),show:f(a)}:{})});
const ch=(options,answer)=>({type:'choice',label:'Look at each answer, then choose one',options,answer});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const S1='Reading the graph: into pounds',S2='Reading the graph: out of pounds',S3='Amounts bigger than the graph',S4='Using an exchange rate',S5='Is there enough money?';
// graph g = [sym, rate, ymax]
function build(D,G){const qs=[];
 D[0].forEach(([g,a],k)=>{const [s,r,m]=G[g],p=a*r;qs.push(Q(S1,k+1,`You can use this graph to change between ${CUR[s]} and pounds (£).${graph(s,r,m)}Change ${s}${a} into pounds.`,[money('£',p,1)],[['B','B1',`£${f(p)}`,'accept ±£1']],1,`Go up from ${s}${a} to the line, then across to the pounds axis<br>${s}${a} $\\approx$ <b>£${f(p)}</b>`))});
 D[1].forEach(([g,p],k)=>{const [s,r,m]=G[g],a=p/r;qs.push(Q(S2,k+1,`You can use this graph to change between ${CUR[s]} and pounds (£).${graph(s,r,m)}Change £${p} into ${CUR[s].split(' (')[0]}.`,[money(s,a,1)],[['B','B1',`${s}${f(a)}`,`accept ±${s}1`]],1,`Go across from £${p} to the line, then down to the ${CUR[s].split(' (')[0]} axis<br>£${p} $\\approx$ <b>${s}${f(a)}</b>`))});
 D[2].forEach(([g,v,dir],k)=>{const [s,r,m]=G[g],n=dir==='to£'?v/50:v/(50*r),base=dir==='to£'?`${s}50 = £${f(50*r)}`:`£${f(50*r)} = ${s}50`,ans=dir==='to£'?v*r:v/r,w=n;
  qs.push(Q(S3,k+1,`You can use this graph to change between ${CUR[s]} and pounds (£).${graph(s,r,m)}Change ${dir==='to£'?s+v+' into pounds':'£'+v+' into '+CUR[s].split(' (')[0]}.`,[money(dir==='to£'?'£':s,ans,w)],[['M','M1',`for reading a pair of values, e.g. ${base}`,''],['M','M1',`for scaling up, e.g. $\\times${f(n)}$`,''],['A','A1',`${dir==='to£'?'£':s}${f(ans)}`,`accept ${dir==='to£'?'£':s}${f(ans-w)} to ${dir==='to£'?'£':s}${f(ans+w)}`]],3,
   `${v} is off the graph, so read a pair you can see: ${base}<br>${dir==='to£'?s:'£'}${v} is $${f(n)}$ times as much<br>$${f(dir==='to£'?50*r:50)}\\times${f(n)}=$ <b>${dir==='to£'?'£':s}${f(ans)}</b>`))});
 D[3].forEach(([s,rate,v,dir],k)=>{const ans=dir==='to£'?v/rate:v*rate,unit=dir==='to£'?'£':s;
  qs.push(Q(S4,k+1,`The exchange rate is £1 = ${s}${rate.toFixed(2)}<br>Change ${dir==='to£'?s+v+' into pounds':'£'+v+' into '+CUR[s].split(' (')[0]}.`,[money(unit,ans)],[['M','M1',`for $${v}${dir==='to£'?'\\div':'\\times'}${f(rate)}$`,''],['A','A1',`${unit}${f(ans)}`,'']],2,
   dir==='to£'?`Each £1 buys ${s}${rate.toFixed(2)}, so divide to get pounds<br>$${v}\\div${f(rate)}=$ <b>£${f(ans)}</b>`:`Each £1 is worth ${s}${rate.toFixed(2)}, so multiply<br>$${v}\\times${f(rate)}=$ <b>${s}${f(ans)}</b>`))});
 D[4].forEach((d,k)=>{const [s,r,m]=G[d.g],tot=d.items.reduce((a,b)=>a+b[1],0),p=tot*r,n=tot/50,w=+(n).toFixed(2);
  if(d.has!==undefined){const ok=d.has>=p;
   qs.push(Q(S5,k+1,`You can use this graph to change between ${CUR[s]} and pounds (£).${graph(s,r,m)}${d.who} would like to buy ${d.items.map(i=>`${i[0]} (${s}${i[1]})`).join(', ').replace(/, ([^,]*)$/,' and $1')}.<br>${d.who} has £${d.has}<br>Work out the total cost in pounds. Does ${d.who} have enough money?`,
    [money('Total cost £',p,w),ch(['Yes','No'],ok?0:1)],[['P','P1',`for the total ${s}${tot}`,''],['P','P1',`for reading a pair, e.g. ${s}50 = £${f(50*r)}`,''],['P','P1',`for $${f(50*r)}\\times${f(n)}$ oe`,`£${f(p-w)} to £${f(p+w)}`],['C','C1',`${ok?'Yes':'No'}, with £${f(p)}`,'']],4,
    `Total: ${d.items.map(i=>s+i[1]).join(' + ')} = ${s}${tot}<br>From the graph ${s}50 = £${f(50*r)}, and ${s}${tot} is $${f(n)}$ lots of ${s}50<br>$${f(50*r)}\\times${f(n)}=$ £${f(p)}<br>£${f(p)} ${ok?'≤':'>'} £${d.has}, so <b>${ok?'Yes':'No'}</b>`))}
  else{const [item,usd]=d.items[0],cheap=p<d.uk;
   qs.push(Q(S5,k+1,`You can use this graph to change between ${CUR[s]} and pounds (£).${graph(s,r,m)}${d.item} ${d.item.startsWith('A ')?'costs':'cost'} ${s}${usd} in ${d.where} and £${d.uk} in the UK.<br>Change ${s}${usd} into pounds. Where are they cheaper?`,
    [money('£',p,w),ch([`In ${d.where}`,'In the UK'],cheap?0:1)],[['P','P1',`for reading a pair, e.g. ${s}50 = £${f(50*r)}`,''],['P','P1',`for converting ${s}${usd}`,`£${f(p-w)} to £${f(p+w)}`],['P','P1',`for comparing £${f(p)} with £${d.uk}`,''],['C','C1',`${cheap?d.where:'the UK'}, with £${f(p)}`,'']],4,
    `From the graph ${s}50 = £${f(50*r)}<br>${s}${usd} is $${f(n)}$ lots of ${s}50: $${f(50*r)}\\times${f(n)}=$ £${f(p)}<br>£${f(p)} ${cheap?'<':'>'} £${d.uk}, so cheaper <b>${cheap?'in '+d.where:'in the UK'}</b>`))}});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const G=[['¤',0.8,40],['€',0.85,50]];
const qs=build([[[0,20],[0,35],[1,40]],[[0,24],[0,36],[1,17]],[[0,200,'to£'],[0,120,'from£'],[1,400,'to£']],[['¤',1.3,50,'from£'],['¤',1.3,91,'to£'],['€',1.15,230,'to£']],
 [{g:0,who:'Sam',items:[['a hoodie',60],['a cap',45],['a watch',70]],has:130},{g:1,who:'Priya',items:[['a jacket',70],['boots',120],['a bag',60]],has:220},{g:0,item:'Trainers',items:[['trainers',85]],where:'Florida',uk:70}]],G);
const exam={parts:[money('Total cost £',288,8),ch(['Yes','No'],0)],marks:4,
 ms:[['P','P1','for the total $\\$90+\\$175+\\$135\\ (=\\$400)$',''],['P','P1','for reading a pair from the graph, e.g. $\\$50=£36$','£35 to £37'],['P','P1','for $36\\times8$ oe','£280 to £296'],['C','C1','Yes, with £288','supported by working']],
 workedAnswer:'Total: $\\$90+\\$175+\\$135=\\$400$<br>From the graph $\\$50=£36$, and $\\$400$ is $8$ lots of $\\$50$<br>$36\\times8=£288$<br>£288 ≤ £300, so <b>Yes</b> (with £12 to spare)'};
const G2=[['¤',0.7,40],['€',0.9,50]];
const shadowQs=build([[[0,30],[0,50],[1,20]],[[0,14],[0,35],[1,36]],[[0,300,'to£'],[0,140,'from£'],[1,500,'to£']],[['¤',1.4,40,'from£'],['¤',1.4,84,'to£'],['€',1.2,150,'to£']],
 [{g:0,who:'Ellie',items:[['a top',40],['shorts',70],['sunglasses',90]],has:150},{g:1,who:'Josh',items:[['a shirt',180],['a game',120]],has:250},{g:0,item:'A jacket',items:[['jacket',110]],where:'New York',uk:75}]],G2);
const shadowExam={question:'You can use this graph to change between US dollars (¤) and pounds (£).'+graph('¤',0.7,40)+'Leo is on holiday in California. He would like to buy a phone case (¤120), a hat (¤95) and a skateboard (¤185).<br>Leo has £270<br>Does Leo have enough money to buy these three items? You must show how you get your answer.',
 parts:[money('Total cost £',280,8),ch(['Yes','No'],1)],marks:4,workedAnswer:'Total: $\\$120+\\$95+\\$185=\\$400$<br>$\\$50=£35$, and $\\$400$ is $8$ lots: $35\\times8=£280$<br>£280 > £270, so <b>No</b>'};
process.stdout.write(JSON.stringify({title:'Currency conversion graphs',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}).replace(/\(¤(\d+(?:\.\d+)?)\)/g,'$(\\\\$$$1)$').replace(/¤(\d+(?:\.\d+)?)/g,'$\\\\$$$1$').replace(/¤/g,'$\\\\$$$'));
