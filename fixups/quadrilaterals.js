// Upgrade: Paper 1F Q3, naming quadrilaterals. node quadrilaterals.js > exam1-q3-quadrilaterals.json
const R=x=>Math.round(x*10)/10;
const NAMES=['Square','Rectangle','Parallelogram','Rhombus','Trapezium','Kite'];
const ch=(answer,options)=>({type:'choice',label:'Look at each answer, then choose one',options:options||NAMES,answer:(options||NAMES).indexOf(answer)});
// quadrilateral with marks: par = [[edge, n arrows]], eq = [[edge, n ticks]], right = [corner indexes]
function quad(P,opt){opt=opt||{};let o=`<svg width="240" height="160" viewBox="0 0 240 160" style="display:block;margin:0 auto 6px">`;
 o+=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="#f0f4ff" stroke="#222" stroke-width="1.8" stroke-linejoin="round"/>`;
 const E=i=>[P[i],P[(i+1)%4]];
 (opt.par||[]).forEach(([i,n])=>{const [a,b]=E(i);let dx=b[0]-a[0],dy=b[1]-a[1];if(dx<-1e-9||(Math.abs(dx)<1e-9&&dy>0)){dx=-dx;dy=-dy}  /* parallel sides: arrows point the same way */
  const L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;for(let k=0;k<n;k++){const cx=(a[0]+b[0])/2+ux*(k*7-(n-1)*3.5),cy=(a[1]+b[1])/2+uy*(k*7-(n-1)*3.5);
  o+=`<polyline points="${R(cx-ux*7-uy*5)},${R(cy-uy*7+ux*5)} ${R(cx)},${R(cy)} ${R(cx-ux*7+uy*5)},${R(cy-uy*7-ux*5)}" fill="none" stroke="#222" stroke-width="1.5"/>`}});
 (opt.eq||[]).forEach(([i,n])=>{const [a,b]=E(i),dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;for(let k=0;k<n;k++){const cx=(a[0]+b[0])/2+ux*(k*5-(n-1)*2.5),cy=(a[1]+b[1])/2+uy*(k*5-(n-1)*2.5);
  o+=`<line x1="${R(cx-uy*6)}" y1="${R(cy+ux*6)}" x2="${R(cx+uy*6)}" y2="${R(cy-ux*6)}" stroke="#222" stroke-width="1.5"/>`}});
 (opt.right||[]).forEach(i=>{const p=P[i],a=P[(i+3)%4],b=P[(i+1)%4],u=[(a[0]-p[0]),(a[1]-p[1])],v=[(b[0]-p[0]),(b[1]-p[1])],lu=Math.hypot(...u),lv=Math.hypot(...v),s=10;
  const q1=[p[0]+u[0]/lu*s,p[1]+u[1]/lu*s],q2=[p[0]+u[0]/lu*s+v[0]/lv*s,p[1]+u[1]/lu*s+v[1]/lv*s],q3=[p[0]+v[0]/lv*s,p[1]+v[1]/lv*s];
  o+=`<polyline points="${R(q1[0])},${R(q1[1])} ${R(q2[0])},${R(q2[1])} ${R(q3[0])},${R(q3[1])}" fill="none" stroke="#222" stroke-width="1.3"/>`});
 return o+'</svg>'}
const SH={
 square:quad([[70,20],[170,20],[170,120],[70,120]],{eq:[[0,1],[1,1],[2,1],[3,1]],right:[0,1,2,3]}),
 rectangle:quad([[40,30],[200,30],[200,120],[40,120]],{right:[0,1,2,3],eq:[[0,2],[2,2],[1,1],[3,1]]}),
 parallelogram:quad([[70,30],[210,30],[170,125],[30,125]],{par:[[0,1],[2,1],[1,2],[3,2]]}),
 rhombus:quad([[120,10],[190,75],[120,140],[50,75]],{eq:[[0,1],[1,1],[2,1],[3,1]]}),
 trapezium:quad([[80,30],[170,30],[215,125],[25,125]],{par:[[0,1],[2,1]]}),
 kite:quad([[120,10],[175,55],[120,145],[65,55]],{eq:[[0,1],[3,1],[1,2],[2,2]]}),
 rtrap:quad([[40,30],[150,30],[210,125],[40,125]],{par:[[0,1],[2,1]],right:[0,3]}),
 tiltpar:quad([[40,40],[160,15],[200,115],[80,140]],{par:[[0,1],[2,1],[1,2],[3,2]]}),
 udtrap:quad([[25,30],[215,30],[160,125],[80,125]],{par:[[0,1],[2,1]],eq:[[1,1],[3,1]]}),
 sq2:quad([[120,15],[185,80],[120,145],[55,80]],{eq:[[0,1],[1,1],[2,1],[3,1]],right:[0,1,2,3]}),
 trap2:quad([[30,40],[210,40],[150,125],[60,125]],{par:[[0,1],[2,1]]}),
 kite2:quad([[60,75],[140,30],[220,75],[140,120]],{eq:[[0,1],[3,1],[1,2],[2,2]]})};
const PROP={Square:'four equal sides and four right angles',Rectangle:'four right angles and opposite sides equal',Parallelogram:'two pairs of parallel sides (and no right angles)',Rhombus:'four equal sides (and no right angles)',Trapezium:'exactly one pair of parallel sides',Kite:'two pairs of equal sides next to each other, and no parallel sides'};
const num=(a)=>({type:'num',label:'',unit:'',answer:a,tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const S1='Counting parallel sides',S2='Naming quadrilaterals (1)',S3='Naming quadrilaterals (2)',S4='Naming from a description',S5='Trapezium or not?';
function build(D){const qs=[];
 D[0].forEach(([sh,n,name],k)=>qs.push(Q(S1,k+1,SH[sh]+`The arrows show sides that are parallel.<br>How many pairs of parallel sides does this shape have?`,[num(n)],[['B','B1',`$${n}$`,'']],1,`${n===0?'There are no arrows, so':'Matching arrows show a pair: '} ${n} pair${n===1?'':'s'} of parallel sides${name?` (a ${name.toLowerCase()})`:''}`)));
 [[D[1],S2],[D[2],S3],[D[4],S5]].forEach(([L,S])=>L.forEach(([sh,name],k)=>qs.push(Q(S,k+1,SH[sh]+`Write down the mathematical name of this quadrilateral.`,[ch(name)],[['B','B1',name,'']],1,`<b>${name}</b>: ${PROP[name]}`))));
 D[3].forEach(([desc,name],k)=>qs.push(Q(S4,k+1,`A quadrilateral has ${desc}.<br>What is its mathematical name?`,[ch(name)],[['B','B1',name,'']],1,`${PROP[name][0].toUpperCase()+PROP[name].slice(1)}: a <b>${name.toLowerCase()}</b>`)));
 // keep the sets in order 1..5
 const order=[S1,S2,S3,S4,S5];qs.sort((a,b)=>order.indexOf(a.set)-order.indexOf(b.set)||a.pos-b.pos);
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[['trapezium',1,'Trapezium'],['parallelogram',2,'Parallelogram'],['kite',0,'Kite']],
 [['rectangle','Rectangle'],['parallelogram','Parallelogram'],['rhombus','Rhombus']],
 [['kite','Kite'],['square','Square'],['trapezium','Trapezium']],
 [['exactly one pair of parallel sides','Trapezium'],['two pairs of equal sides next to each other and no parallel sides','Kite'],['four equal sides and no right angles','Rhombus']],
 [['rtrap','Trapezium'],['tiltpar','Parallelogram'],['udtrap','Trapezium']]]);
const exam={parts:[ch('Trapezium')],marks:1,ms:[['B','B1','Trapezium','accept trapezoid']],workedAnswer:'The arrows show exactly one pair of parallel sides, so it is a <b>trapezium</b>'};
const shadowQs=build([[['trap2',1,'Trapezium'],['tiltpar',2,'Parallelogram'],['kite2',0,'Kite']],
 [['parallelogram','Parallelogram'],['sq2','Square'],['rectangle','Rectangle']],
 [['rhombus','Rhombus'],['kite2','Kite'],['trap2','Trapezium']],
 [['four right angles and opposite sides equal','Rectangle'],['two pairs of parallel sides and no right angles','Parallelogram'],['exactly one pair of parallel sides','Trapezium']],
 [['udtrap','Trapezium'],['parallelogram','Parallelogram'],['rtrap','Trapezium']]]);
const shadowExam={question:'Write down the mathematical name of this quadrilateral.'+SH.trap2,parts:[ch('Trapezium')],marks:1,workedAnswer:'Exactly one pair of parallel sides: a <b>trapezium</b>'};
process.stdout.write(JSON.stringify({title:'Naming quadrilaterals',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
