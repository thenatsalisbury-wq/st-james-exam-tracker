// Upgrade: Paper 2F Q15a, finding a bearing. node bearings.js > exam2-q15a-bearings.json
const R=x=>Math.round(x*10)/10, rad=d=>d*Math.PI/180;
const dir=(b,r)=>[Math.sin(rad(b))*r,-Math.cos(rad(b))*r];       // compass bearing -> screen offset
const T=(x,y,t,a,sz,it)=>`<text x="${R(x)}" y="${R(y)}" text-anchor="${a||'middle'}" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="${sz||15}"${it?' font-style="italic"':''} fill="#111" stroke="white" stroke-width="3" paint-order="stroke">${t}</text>`;
const north=(p,len)=>`<line x1="${R(p[0])}" y1="${R(p[1])}" x2="${R(p[0])}" y2="${R(p[1]-len)}" stroke="#111" stroke-width="1.6"/><path d="M${R(p[0]-4)},${R(p[1]-len+7)} L${R(p[0])},${R(p[1]-len)} L${R(p[0]+4)},${R(p[1]-len+7)}" fill="none" stroke="#111" stroke-width="1.6"/>`+T(p[0],p[1]-len-11,'N','middle',14);
const cross=(p,name,dx)=>`<path d="M${R(p[0]-5)},${R(p[1]-5)} L${R(p[0]+5)},${R(p[1]+5)} M${R(p[0]+5)},${R(p[1]-5)} L${R(p[0]-5)},${R(p[1]+5)}" stroke="#111" stroke-width="1.7"/>`+T(p[0]+(dx||-14),p[1]+10,name,'middle',16,true);
// arc at p from bearing a to bearing a+span (span>0 clockwise, <0 anticlockwise), with a label
function arc(p,a,span,label,r){r=r||30;const s=dir(a,r),e=dir(a+span,r),m=dir(a+span/2,r+20);
 return `<path d="M${R(p[0]+s[0])},${R(p[1]+s[1])} A${r},${r} 0 ${Math.abs(span)>180?1:0} ${span>0?1:0} ${R(p[0]+e[0])},${R(p[1]+e[1])}" fill="none" stroke="#c62828" stroke-width="1.6"/>`+T(p[0]+m[0],p[1]+m[1],label,'middle',14)}
const svg=(W,H,b)=>`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;margin:0 auto 6px;max-width:100%">${b}</svg>`;
// one point O with a north line and a line out to a point, angle marked from a given starting direction
function one(b,from,span,name){const O=[150,130],E=dir(b,105),P=[O[0]+E[0],O[1]+E[1]];let o=north(O,85);
 if(from===180)o+=`<line x1="${O[0]}" y1="${O[1]}" x2="${O[0]}" y2="${O[1]+90}" stroke="#777" stroke-width="1.2" stroke-dasharray="5,4"/>`+T(O[0],O[1]+102,'S','middle',13);
 if(from===90)o+=`<line x1="${O[0]}" y1="${O[1]}" x2="${O[0]+100}" y2="${O[1]}" stroke="#777" stroke-width="1.2" stroke-dasharray="5,4"/>`+T(O[0]+112,O[1],'E','middle',13);
 o+=`<line x1="${O[0]}" y1="${O[1]}" x2="${R(P[0])}" y2="${R(P[1])}" stroke="#111" stroke-width="1.6"/>`+cross(O,'O',-14)+cross(P,name,P[0]>O[0]?14:-14)+arc(O,from,span,Math.abs(span)+'°');
 return svg(300,250,o)}
// two points A (from) and B, north lines at both, angle marked at the point named in at
function two(names,b,at,span,start){const W=330,d=dir(b,190),top=Math.min(-d[1]/2,d[1]/2),cy=112-top,A=[165-d[0]/2,cy-d[1]/2],B=[165+d[0]/2,cy+d[1]/2],H=Math.round(Math.max(A[1],B[1])+62),P={[names[0]]:A,[names[1]]:B};
 let o=north(A,80)+north(B,80)+`<line x1="${R(A[0])}" y1="${R(A[1])}" x2="${R(B[0])}" y2="${R(B[1])}" stroke="#111" stroke-width="1.6"/>`+cross(A,names[0],A[0]<B[0]?-14:14)+cross(B,names[1],B[0]>A[0]?14:-14);
 if(at)o+=arc(P[at],start,span,Math.abs(span)+'°',28);return svg(W,H,o)}
const num=a=>({type:'num',label:'Bearing',unit:'°',answer:a,tol:0});
const three=b=>String(b).padStart(3,'0');
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const COMP={north:0,'north-east':45,east:90,'south-east':135,south:180,'south-west':225,west:270,'north-west':315};
const S1='Compass directions as bearings',S2='Reading a bearing',S3='When the angle isn’t from north',S4='Back bearings',S5='Exam-style: bearing of one point from another';
function build(D){const qs=[];
 D[0].forEach((c,k)=>{const b=COMP[c];qs.push(Q(S1,k+1,`Write down the bearing of the direction <b>${c}</b>.`,[num(b)],[['B','B1',three(b),'']],1,`Bearings are measured clockwise from north and written with $3$ figures<br>North $000°$, east $090°$, south $180°$, west $270°$, and the in-between directions are halfway<br>${c[0].toUpperCase()+c.slice(1)} is <b>${three(b)}°</b>`))});
 D[1].forEach(([b,how],k)=>{const span=how==='cw'?b:b-360;qs.push(Q(S2,k+1,one(b,0,span,'P')+`Find the bearing of $P$ from $O$.`,[num(b)],[['B','B1',three(b),'']],1,
  how==='cw'?`The angle is measured clockwise from north, so the bearing is <b>${three(b)}°</b>`:`The $${360-b}°$ is measured <b>anticlockwise</b> from north<br>Clockwise it is $360-${360-b}=${b}$, so the bearing is <b>${three(b)}°</b>`))});
 D[2].forEach(([b,from,span],k)=>qs.push(Q(S3,k+1,one(b,from,span,'P')+`Find the bearing of $P$ from $O$.`,[num(b)],[['M','M1',from===0?`for $360-${-span}$`:`for $${from}+${span}$`,''],['A','A1',three(b),'']],2,
  from===0?`The angle is anticlockwise from north: $360-${-span}=\\mathbf{${three(b)}}°$`:`Clockwise from north to ${from===180?'south':'east'} is $${from}°$, then another $${span}°$<br>$${from}+${span}=\\mathbf{${three(b)}}°$`)));
 D[3].forEach(([b,n1,n2],k)=>{const back=(b+180)%360;qs.push(Q(S4,k+1,`The bearing of $${n2}$ from $${n1}$ is $${three(b)}°$.<br>Work out the bearing of $${n1}$ from $${n2}$.`,[num(back)],[['M','M1',`for $${three(b)}${b<180?'+':'-'}180$`,''],['A','A1',three(back),'']],2,
  `Going back the other way is a half turn: ${b<180?'add':'subtract'} $180°$<br>$${b}${b<180?'+':'-'}180=\\mathbf{${three(back)}}°$`+two([n1,n2],b,n1,b,0)))});
 D[4].forEach(([names,b,ask,span,start],k)=>{const [A,B]=names,fromA=ask===B,ans=fromA?b:(b+180)%360,at=span?(fromA?A:A):null;
  qs.push(Q(S5,k+1,two(names,b,A,span,start)+`Find the bearing of $${ask}$ from $${ask===B?A:B}$.`,[num(ans)],[['B','B1',three(ans),'']],1,
   fromA?(span>0?`Stand at $${A}$, face north and turn clockwise to face $${B}$: <b>${three(ans)}°</b>`:`At $${A}$ the $${-span}°$ is anticlockwise from north, so the bearing is $360-${-span}=$ <b>${three(ans)}°</b>`)
    :`The angle at $${A}$ gives the bearing of $${B}$ from $${A}$: $${three(b)}°$<br>We want the bearing of $${A}$ from $${B}$, the other way round, so ${b<180?'add':'subtract'} $180°$: <b>${three(ans)}°</b>`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([['east','south-west','north-west'],[[64,'cw'],[138,'cw'],[260,'acw']],[[325,0,-35],[220,180,40],[115,90,25]],[[70,'A','B'],[125,'C','D'],[290,'E','F']],
 [[['Q','P'],310,'P',-50,0],[['A','B'],115,'B',115,0],[['A','B'],60,'A',60,0]]]);
const exam={parts:[{type:'num',label:'Bearing',unit:'°',answer:283,min:281,max:285,show:'283'}],marks:1,ms:[['B','B1','$283$','accept $281$ to $285$']],
 workedAnswer:'Stand at $Q$ and face north. Turn clockwise until you face $P$.<br>Measure the angle anticlockwise from north to the line $QP$: about $77°$<br>So the bearing is $360-77=$ <b>283°</b> (anything from $281°$ to $285°$)'};
const shadowQs=build([['south','north-east','south-east'],[[72,'cw'],[146,'cw'],[235,'acw']],[[312,0,-48],[210,180,30],[125,90,35]],[[40,'G','H'],[160,'J','K'],[300,'L','M']],
 [[['Q','P'],295,'P',-65,0],[['A','B'],130,'B',130,0],[['A','B'],75,'A',75,0]]]);
const shadowExam={question:'The map shows two points, $P$ and $Q$.'+two(['Q','P'],288,'Q',-72,0)+'Find the bearing of $P$ from $Q$.',parts:[{type:'num',label:'Bearing',unit:'°',answer:288,tol:0}],marks:1,
 workedAnswer:'At $Q$ the angle from north to $P$ is $72°$ anticlockwise<br>$360-72=$ <b>288°</b>'};
process.stdout.write(JSON.stringify({title:'Bearings',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
