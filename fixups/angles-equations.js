// Upgrade: Paper 3F Q19, angle facts with ratio and an isosceles triangle. node angles-equations.js > exam3-q19-angles-equations.json
const R=x=>Math.round(x*10)/10;
const T=(x,y,t,sz,it)=>`<text x="${R(x)}" y="${R(y)}" text-anchor="middle" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="${sz||15}"${it?' font-style="italic"':''} fill="#111">${t}</text>`;
const ang=t=>typeof t==='number'?`${t}°`:`<tspan font-style="italic">${t}</tspan>°`;
// arc + label for the angle at P between rays to A and B (interior angle)
function mark(P,A,B,t,r){if(t==='')return '';r=r||20;const u=[A[0]-P[0],A[1]-P[1]],v=[B[0]-P[0],B[1]-P[1]],lu=Math.hypot(...u),lv=Math.hypot(...v),U=[u[0]/lu,u[1]/lu],V=[v[0]/lv,v[1]/lv];
 const s=[P[0]+U[0]*r,P[1]+U[1]*r],e=[P[0]+V[0]*r,P[1]+V[1]*r],cr=U[0]*V[1]-U[1]*V[0],bis=[U[0]+V[0],U[1]+V[1]],lb=Math.hypot(...bis)||1;
 const d=r+(typeof t==='number'?17:12);
 return `<path d="M${R(s[0])},${R(s[1])} A${r},${r} 0 0 ${cr>0?1:0} ${R(e[0])},${R(e[1])}" fill="none" stroke="#111" stroke-width="1.3"/>`+T(P[0]+bis[0]/lb*d,P[1]+bis[1]/lb*d,ang(t),14)}
function tick(A,B){const m=[(A[0]+B[0])/2,(A[1]+B[1])/2],dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy),n=[-dy/L*6,dx/L*6];
 return `<line x1="${R(m[0]-n[0])}" y1="${R(m[1]-n[1])}" x2="${R(m[0]+n[0])}" y2="${R(m[1]+n[1])}" stroke="#111" stroke-width="1.4"/>`}
const poly=(P,fill)=>`<polygon points="${P.map(p=>p.map(R).join(',')).join(' ')}" fill="${fill||'#f0f4ff'}" stroke="#111" stroke-width="1.7" stroke-linejoin="round"/>`;
const svg=(W,H,b)=>`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;margin:0 auto 6px;max-width:100%">${b}</svg>`;
const name=(P,t,dx,dy)=>T(P[0]+dx,P[1]+dy,t,15,1);
// quadrilateral ABCD with an angle (number or letter) at each corner
const QA=[[40,150],[200,150],[235,70],[110,25]];
function quad(a){const P=QA,nb=i=>[P[(i+3)%4],P[(i+1)%4]];let o=poly(P);
 a.forEach((t,i)=>{o+=mark(P[i],...nb(i),t,22)});
 o+=name(P[0],'A',-10,10)+name(P[1],'B',8,12)+name(P[2],'C',12,0)+name(P[3],'D',-4,-12);return svg(270,175,o)}
// isosceles triangle, equal sides marked, apex at top
function iso(base,apex){const A=[50,150],B=[230,150],C=[140,30];let o=poly([A,B,C])+tick(A,C)+tick(B,C);
 o+=mark(A,B,C,base[0],24)+mark(B,C,A,base[1],24)+mark(C,A,B,apex,20);return svg(280,170,o)}
// like the exam: quadrilateral ABCD and isosceles triangle ADE on side AD
function exdia(b,d){const A=[30,190],B=[220,190],C=[295,120],D=[245,25],E=[80,30];
 let o=poly([A,B,C,D,E])+`<line x1="${A[0]}" y1="${A[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#111" stroke-width="1.7"/>`+tick(E,A)+tick(E,D);
 o+=mark(A,B,D,'x',30)+mark(B,C,A,b,22)+mark(C,D,B,'w',20)+mark(D,A,C,d,22)+mark(D,E,A,'x',26)+mark(E,A,D,'y',22);
 o+=name(A,'A',-10,10)+name(B,'B',4,14)+name(C,'C',12,0)+name(D,'D',8,-10)+name(E,'E',-8,-10);return svg(320,215,o)}
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const S1='Angles in a quadrilateral',S2='Angles in a ratio',S3='Quadrilateral with a ratio',S4='Isosceles triangles',S5='Putting it together';
function build(D){const qs=[];
 D[0].forEach((a,k)=>{const x=360-a.reduce((s,v)=>s+v,0),L=[a[0],a[1],a[2],'x'];
  qs.push(Q(S1,k+1,`The diagram shows a quadrilateral $ABCD$.${quad(L)}Work out the value of $x$.`,[num('$x$ =',x)],[['M','M1',`for $360-(${a.join('+')})$`,'oe'],['A','A1',`$${x}$`,'']],2,`Angles in a quadrilateral add up to $360°$<br>$${a.join('+')}=${360-x}$<br>$x=360-${360-x}=\\mathbf{${x}}$`))});
 D[1].forEach(([kw,kx,sum,ask],k)=>{const part=sum/(kw+kx),w=kw*part,x=kx*part,ans=ask==='w'?w:x;
  qs.push(Q(S2,k+1,`$w$ and $x$ are two angles.<br>$w+x=${sum}°$<br>$w:x=${kw}:${kx}$<br>Work out the value of $${ask}$.`,[num(`$${ask}$ =`,ans)],[['M','M1',`for $${sum}\\div${kw+kx}\\ (=${part})$`,''],['A','A1',`$${ans}$`,'']],2,`There are $${kw}+${kx}=${kw+kx}$ parts<br>One part $=${sum}\\div${kw+kx}=${part}$<br>$${ask}=${ask==='w'?kw:kx}\\times${part}=\\mathbf{${ans}}$`))});
 D[2].forEach(([b,d,kw,kx,ask],k)=>{const sum=360-b-d,part=sum/(kw+kx),w=kw*part,x=kx*part,ans=ask==='w'?w:x;
  qs.push(Q(S3,k+1,`The diagram shows a quadrilateral $ABCD$.${quad(['x',b,'w',d])}$w:x=${kw}:${kx}$<br>Work out the value of $${ask}$.`,[num(`$${ask}$ =`,ans)],[['M','M1',`for $360-${b}-${d}\\ (=${sum})$`,'$w+x$'],['M','M1',`for $${sum}\\div${kw+kx}\\ (=${part})$`,''],['A','A1',`$${ans}$`,'']],3,
   `Angles in a quadrilateral add up to $360°$, so $w+x=360-${b}-${d}=${sum}$<br>One part $=${sum}\\div${kw+kx}=${part}$<br>$${ask}=${ask==='w'?kw:kx}\\times${part}=\\mathbf{${ans}}$`))});
 D[3].forEach(([kind,v],k)=>{let q,a,w,ms;
  if(kind==='base'){a=180-2*v;q=`This triangle is isosceles.${iso([v,''],'y')}Work out the value of $y$.`;ms=[['M','M1',`for $180-2\\times${v}$`,''],['A','A1',`$${a}$`,'']];w=`The base angles of an isosceles triangle are equal: both $${v}°$<br>$y=180-${v}-${v}=\\mathbf{${a}}$`}
  else{a=(180-v)/2;q=`This triangle is isosceles.${iso(['y',''],v)}Work out the value of $y$.`;ms=[['M','M1',`for $(180-${v})\\div2$`,''],['A','A1',`$${a}$`,'']];w=`The two base angles are equal<br>$180-${v}=${180-v}$, shared between two angles<br>$y=${180-v}\\div2=\\mathbf{${a}}$`}
  qs.push(Q(S4,k+1,q,[num('$y$ =',a)],ms,2,w))});
 D[4].forEach(([b,d,kw],k)=>{const sum=360-b-d,x=sum/(kw+1),y=180-2*x;
  qs.push(Q(S5,k+1,`The diagram shows a quadrilateral $ABCD$ and an isosceles triangle $ADE$.${exdia(b,d)}$EA=ED$<br>$w:x=${kw}:1$<br>Work out the value of $y$.`,[num('$y$ =',y)],
   [['P','P1',`for $360-${b}-${d}\\ (=${sum})$`,'$w+x$'],['P','P1',`for $x=${sum}\\div${kw+1}\\ (=${x})$`,''],['P','P1',`for $180-2\\times${x}$`,'angle $EAD=x$'],['A','A1',`$${y}$`,'']],4,
   `$w+x=360-${b}-${d}=${sum}$<br>$w:x=${kw}:1$ is $${kw+1}$ parts, so $x=${sum}\\div${kw+1}=${x}$<br>$EA=ED$, so angle $EAD=$ angle $EDA=${x}°$<br>$y=180-${x}-${x}=\\mathbf{${y}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[[95,110,70],[120,65,100],[88,132,64]],[[3,1,160,'x'],[2,1,141,'w'],[4,1,175,'x']],[[100,80,3,1,'x'],[110,100,2,1,'x'],[130,70,4,1,'w']],[['base',35],['apex',40],['base',48]],[[120,90,5],[100,100,3],[130,95,2]]]);
const exam={parts:[num('$y$ =',120)],marks:4,ms:[['P','P1','for $360-125-85\\ (=150)$','$w+x$'],['P','P1','for $x=150\\div5\\ (=30)$',''],['P','P1','for $180-2\\times30$','angle $EAD=x$'],['A','A1','$120$','']],
 workedAnswer:'$w+x=360-125-85=150$<br>$w:x=4:1$ is $5$ parts, so $x=150\\div5=30$<br>$EA=ED$, so angle $EAD=$ angle $EDA=30°$<br>$y=180-30-30=\\mathbf{120}$'};
const shadowQs=build([[[100,105,80],[115,70,95],[84,126,62]],[[3,1,140,'x'],[2,1,156,'w'],[4,1,165,'x']],[[100,90,3,2,'x'],[115,95,2,1,'w'],[120,60,4,1,'x']],[['base',25],['apex',50],['base',44]],[[110,90,7],[120,105,4],[110,94,2]]]);
const shadowExam={question:'The diagram shows a quadrilateral $ABCD$ and an isosceles triangle $ADE$.'+exdia(125,100)+'$EA=ED$<br>$w:x=8:1$<br>Work out the value of $y$.',parts:[num('$y$ =',150)],marks:4,
 workedAnswer:'$w+x=360-125-100=135$<br>$9$ parts, so $x=135\\div9=15$<br>Angle $EAD=$ angle $EDA=15°$<br>$y=180-15-15=\\mathbf{150}$'};
process.stdout.write(JSON.stringify({title:'Angle facts, ratio and isosceles triangles',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
