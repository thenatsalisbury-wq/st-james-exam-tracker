// Upgrade: Paper 3H Q8, Pythagoras on coordinates, then the circumference of a circle. node circle-coordinates.js > exam6-q8-circle-coordinates.json
const RR=x=>Math.round(x*10)/10, PI=Math.PI;
const sf3=x=>+x.toPrecision(3);
const num=(label,a,unit,tol)=>({type:'num',label,unit:unit||'',answer:a,tol:tol||0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const tol3=x=>Math.pow(10,Math.floor(Math.log10(Math.abs(x)))-2);
// A above C, C left of B: A=(x1,y1), B=(x2,y2), C=(x1,y2). circle with diameter AB if o.circle
function fig(A,B,o){o=o||{};const C=[A[0],B[1]];const pts=[A,B,C];const cx=(A[0]+B[0])/2,cy=(A[1]+B[1])/2,r=Math.hypot(A[0]-B[0],A[1]-B[1])/2;
  const xs=pts.map(p=>p[0]).concat(o.circle?[cx-r,cx+r]:[],[0]),ys=pts.map(p=>p[1]).concat(o.circle?[cy-r,cy+r]:[],[0]);
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);const sc=Math.min(260/(x1-x0||1),230/(y1-y0||1)),pad=36;
  const X=x=>RR(pad+(x-x0)*sc),Y=y=>RR(pad+(y1-y)*sc),W=RR((x1-x0)*sc+pad*2+70),H=RR((y1-y0)*sc+pad*2);
  const t=(x,y,v,a,c,sz,it)=>`<text x="${x}" y="${y}" text-anchor="${a||'middle'}" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="${sz||15}" fill="${c||'#111'}"${it?' font-style="italic"':''} stroke="#fff" stroke-width="3" paint-order="stroke">${v}</text>`;
  let s=`<line x1="${X(x0)-10}" y1="${Y(0)}" x2="${X(x1)+20}" y2="${Y(0)}" stroke="#111" stroke-width="1.5"/><line x1="${X(0)}" y1="${Y(y0)+10}" x2="${X(0)}" y2="${Y(y1)-20}" stroke="#111" stroke-width="1.5"/>`+t(X(x1)+28,Y(0),'x','middle','#111',15,true)+t(X(0),Y(y1)-28,'y','middle','#111',15,true)+t(X(0)-10,Y(0)+12,'O','middle','#111',14,true);
  if(o.circle)s+=`<circle cx="${X(cx)}" cy="${Y(cy)}" r="${RR(r*sc)}" fill="none" stroke="#1f2a44" stroke-width="1.6"/>`;
  if(!o.noC){s+=`<polyline points="${X(A[0])},${Y(A[1])} ${X(C[0])},${Y(C[1])} ${X(B[0])},${Y(B[1])}" fill="none" stroke="${o.hiLegs?'#1565c0':'#1f2a44'}" stroke-width="${o.hiLegs?2.6:1.6}"/>`+`<rect x="${X(C[0])}" y="${Y(C[1])-11}" width="11" height="11" fill="none" stroke="#111"/>`}
  s+=`<line x1="${X(A[0])}" y1="${Y(A[1])}" x2="${X(B[0])}" y2="${Y(B[1])}" stroke="${o.hiAB?'#e65100':'#1f2a44'}" stroke-width="${o.hiAB?2.8:1.6}"/>`;
  const lab=(p,n,dx,dy,an)=>t(X(p[0])+dx,Y(p[1])+dy,`<tspan font-style="italic">${n}</tspan>${o.coords===false?'':` (${p[0]<0?'−'+(-p[0]):p[0]}, ${p[1]<0?'−'+(-p[1]):p[1]})`}`,an||'start');
  s+=lab(A,'A',6,-12)+lab(B,'B',8,12);if(!o.noC)s+=t(X(C[0])-10,Y(C[1])+12,'C','end','#111',15,true);
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;margin:6px auto;max-width:100%">${s}</svg>`}
const pt=p=>`(${p[0]},\\,${p[1]})`;
const S1='Lengths from coordinates',S2='Length of a line between two points',S3='Circumference from the diameter',S4='Area of a circle from a diameter',S5='Exam-style: circumference of the circle';
function build(D){const qs=[];
  // Set 1: AC (vertical) and CB (horizontal)
  D[0].forEach(([A,B],k)=>{const ac=A[1]-B[1],cb=B[0]-A[0];
    qs.push(Q(S1,k+1,`$ABC$ is a right-angled triangle. $A$ is $${pt(A)}$ and $B$ is $${pt(B)}$.<br>$C$ is directly below $A$ and level with $B$.<br>Work out the lengths of $AC$ and $CB$.`+fig(A,B,{hiLegs:true}),[num('$AC$ =',ac),num('$CB$ =',cb)],
      [['B','B1',`$AC=${A[1]}-${B[1]}=${ac}$`,''],['B','B1',`$CB=${B[0]}-${A[0]}=${cb}$`,'']],2,
      `$C$ has the same $x$ as $A$ and the same $y$ as $B$: $C=${pt([A[0],B[1]])}$<br>$AC$ is vertical: subtract the $y$-coordinates, $${A[1]}-${B[1]}=\\mathbf{${ac}}$<br>$CB$ is horizontal: subtract the $x$-coordinates, $${B[0]}-${A[0]}=\\mathbf{${cb}}$`))});
  // Set 2: AB by Pythagoras
  D[1].forEach(([A,B],k)=>{const dx=B[0]-A[0],dy=A[1]-B[1],d=Math.hypot(dx,dy);
    qs.push(Q(S2,k+1,`$A$ is the point $${pt(A)}$ and $B$ is the point $${pt(B)}$.<br>Work out the length of $AB$.`+fig(A,B,{hiAB:true}),[num('$AB$ =',d)],
      [['M','M1',`for $${dx}^2+${dy}^2$`,'differences in $x$ and in $y$'],['A','A1',`$${d}$`,'']],2,
      `Difference in $x$: $${B[0]}-${A[0]<0?'('+A[0]+')':A[0]}=${dx}$. Difference in $y$: $${A[1]}-${B[1]<0?'('+B[1]+')':B[1]}=${dy}$<br>$AB^2=${dx}^2+${dy}^2=${dx*dx+dy*dy}$<br>$AB=\\sqrt{${dx*dx+dy*dy}}=\\mathbf{${d}}$`))});
  // Set 3: circumference from diameter (or radius)
  D[2].forEach(([d,useR],k)=>{const c=PI*d;
    qs.push(Q(S3,k+1,`A circle has ${useR?`a radius of $${d/2}$ cm`:`a diameter of $${d}$ cm`}.<br>Work out the circumference of the circle. Give your answer correct to 3 significant figures.`,[num('circumference =',sf3(c),'cm',tol3(c))],
      [['M','M1',useR?`for $2\\times\\pi\\times${d/2}$`:`for $\\pi\\times${d}$`,''],['A','A1',`$${c.toPrecision(3)}$`,'']],2,
      `Circumference $=\\pi d${useR?'=2\\pi r':''}$<br>$${useR?`2\\times\\pi\\times${d/2}`:`\\pi\\times${d}`}=${c.toFixed(4)}...=\\mathbf{${c.toPrecision(3)}}$ cm`))});
  // Set 4: area from a diameter AB given by coordinates (no C)
  D[3].forEach(([A,B],k)=>{const dx=B[0]-A[0],dy=A[1]-B[1],d=Math.hypot(dx,dy),r=d/2,a=PI*r*r;
    qs.push(Q(S4,k+1,`$A$ is $${pt(A)}$ and $B$ is $${pt(B)}$.<br>$AB$ is a diameter of a circle.<br>Work out the area of the circle. Give your answer correct to 3 significant figures.`+fig(A,B,{circle:true,hiAB:true,noC:true}),[num('area =',sf3(a),'',tol3(a))],
      [['M','M1',`for $AB=\\sqrt{${dx}^2+${dy}^2}\\,(=${d})$`,''],['M','M1',`for $\\pi\\times${r}^2$`,'radius is half the diameter'],['A','A1',`$${a.toPrecision(3)}$`,'']],3,
      `$AB=\\sqrt{${dx}^2+${dy}^2}=\\sqrt{${dx*dx+dy*dy}}=${d}$<br>Radius $=${d}\\div2=${r}$<br>Area $=\\pi\\times${r}^2=${a.toFixed(3)}...=\\mathbf{${a.toPrecision(3)}}$`))});
  // Set 5: exam-style
  D[4].forEach(([A,B],k)=>qs.push(exQ(S5,k+1,A,B)));
  qs.forEach((q,i)=>q.num=String(i+1));return qs}
function exQ(set,pos,A,B){const ac=A[1]-B[1],cb=B[0]-A[0],d=Math.hypot(ac,cb),c=PI*d;if(!Number.isInteger(d))throw new Error('d '+d);
  const q=`The points $A$, $B$ and $C$ lie on a circle.<br>$ABC$ is a right-angled triangle.`+fig(A,B,{circle:true})+`The coordinates of $A$ are $${pt(A)}$<br>The coordinates of $B$ are $${pt(B)}$<br>$AB$ is a diameter of the circle.<br>Work out the circumference of the circle. Give your answer correct to 3 significant figures.`;
  const ms=[['P','P1',`for one side of the triangle, e.g. $${A[1]}-${B[1]}\\,(=${ac})$ or $${B[0]}-${A[0]}\\,(=${cb})$`,''],['P','P1',`for starting to find the diameter, e.g. $${ac}^2+${cb}^2\\,(=${ac*ac+cb*cb})$`,''],['P','P1',`for the diameter $\\sqrt{${ac*ac+cb*cb}}\\,(=${d})$`,''],['P','P1',`for $\\pi\\times${d}$`,''],['A','A1',`$${c.toPrecision(3)}$`,'']];
  const w=`$AC=${A[1]}-${B[1]}=${ac}$ and $CB=${B[0]}-${A[0]}=${cb}$<br>$AB^2=${ac}^2+${cb}^2=${ac*ac+cb*cb}$, so $AB=${d}$ (the diameter)<br>Circumference $=\\pi\\times${d}=${c.toFixed(4)}...=\\mathbf{${c.toPrecision(3)}}$`;
  return Q(set,pos,q,[num('circumference =',sf3(c),'',tol3(c))],ms,5,w)}
const main=build([
  [[[3,14],[11,2]],[[2,10],[9,4]],[[4,20],[16,5]]],
  [[[1,9],[7,1]],[[2,13],[14,8]],[[3,27],[10,3]]],
  [[11],[14],[20,true]],
  [[[2,11],[14,2]],[[1,17],[9,2]],[[4,24],[24,3]]],
  [[[2,13],[10,7]],[[3,14],[8,2]],[[3,25],[23,4]]]]);
const ex=exQ('',1,[5,18],[13,3]);
const exam={parts:[{type:'num',label:'circumference =',unit:'',answer:53.4,min:53.4,max:53.45,show:'53.4'}],marks:5,
  ms:[['P','P1','for one side of the triangle, e.g. $13-5\\,(=8)$ or $18-3\\,(=15)$','or half lengths, e.g. $4$ and $7.5$'],['P','P1','for starting to find the diameter, e.g. $8^2+15^2\\,(=289)$','or the radius: $4^2+7.5^2\\,(=72.25)$'],['P','P1','for the diameter $\\sqrt{289}\\,(=17)$','or the radius $8.5$'],['P','P1','for $\\pi\\times17$','or $2\\pi\\times8.5$'],['A','A1','$53.4$','accept $53.4$ to $53.45$']],workedAnswer:ex.workedAnswer};
const shadowQs=build([
  [[[4,15],[9,3]],[[1,12],[13,7]],[[2,18],[10,3]]],
  [[[2,11],[8,3]],[[1,15],[13,6]],[[2,26],[9,2]]],
  [[16],[29],[34,true]],
  [[[3,9],[15,4]],[[2,19],[14,3]],[[2,24],[22,3]]],
  [[[3,17],[15,8]],[[4,19],[16,3]],[[2,30],[42,21]]]]);
const sx=exQ('',1,[6,27],[30,20]);
const shadowExam={question:sx.question,parts:sx.parts,marks:5,ms:sx.ms,workedAnswer:sx.workedAnswer};
process.stdout.write(JSON.stringify({title:'Pythagoras on coordinates: circumference',format:'sets3',sets:[S1,S2,S3,S4,S5],qs:main,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
