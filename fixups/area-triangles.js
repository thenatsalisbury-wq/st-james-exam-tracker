// Upgrade: Paper 1F Q16, area of triangles and rectangles (missing length). node area-triangles.js > exam1-q16-area-triangles.json
const R=x=>Math.round(x*10)/10;
const lab=(x,y,t,anchor)=>`<text x="${R(x)}" y="${R(y)}" text-anchor="${anchor||'middle'}" dominant-baseline="middle" font-family="Outfit,sans-serif" font-size="13" font-weight="600" stroke="white" stroke-width="3" paint-order="stroke" fill="#222">${t}</text>`;
const cm=v=>typeof v==='number'?v+' cm':`<tspan font-style="italic">${v}</tspan> cm`;
// right-angled triangle: vertical side h on the left, base b along the bottom (like the exam drawing)
function tri(b,h,lb,lh){const sc=Math.min(150/Math.max(b,1),110/Math.max(h,1)),w=b*sc,ht=h*sc,W=230,H=ht+50,ox=(W-w)/2+14,oy=ht+16;
 let o=`<svg width="${W}" height="${R(H)}" viewBox="0 0 ${W} ${R(H)}" style="display:block;margin:0 auto 6px">`;
 o+=`<polygon points="${R(ox)},${R(oy-ht)} ${R(ox)},${R(oy)} ${R(ox+w)},${R(oy)}" fill="#f0f4ff" stroke="#222" stroke-width="1.7" stroke-linejoin="round"/>`;
 o+=`<polyline points="${R(ox)},${R(oy-10)} ${R(ox+10)},${R(oy-10)} ${R(ox+10)},${R(oy)}" fill="none" stroke="#222" stroke-width="1.3"/>`;
 o+=lab(ox+w/2,oy+16,cm(lb))+lab(ox-8,oy-ht/2,cm(lh),'end');return o+'</svg>'}
function rect(b,h,lb,lh){const sc=Math.min(150/Math.max(b,1),100/Math.max(h,1)),w=b*sc,ht=h*sc,W=230,H=ht+46,ox=(W-w)/2+14,oy=ht+14;
 let o=`<svg width="${W}" height="${R(H)}" viewBox="0 0 ${W} ${R(H)}" style="display:block;margin:0 auto 6px">`;
 o+=`<rect x="${R(ox)}" y="${R(oy-ht)}" width="${R(w)}" height="${R(ht)}" fill="#f0f4ff" stroke="#222" stroke-width="1.7"/>`;
 o+=lab(ox+w/2,oy+16,cm(lb))+lab(ox-8,oy-ht/2,cm(lh),'end');return o+'</svg>'}
// both shapes side by side, like the exam
function pair(tb,th,rb,rh){return `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:4px;align-items:flex-end">${tri(tb==='x'?th*1.6:tb,th==='x'?tb*0.7:th,tb,th)}${rect(rb,rh,rb,rh)}</div>`}
const num=(label,unit,a)=>({type:'num',label,unit,answer:a,tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const S1='Area of a rectangle',S2='Area of a right-angled triangle',S3='Missing length from a rectangle’s area',S4='Missing length from a triangle’s area',S5='Triangle and rectangle together';
const TIMES={2:'2',3:'3',4:'4',5:'5'};
function build(D){const qs=[];
 D[0].forEach(([b,h],k)=>qs.push(Q(S1,k+1,`Here is a rectangle.${rect(b,h,b,h)}Work out the area of the rectangle.`,[num('Area','cm²',b*h)],[['M','M1',`for $${b}\\times${h}$`,''],['A','A1',`$${b*h}$`,'']],2,`Area of a rectangle $=$ length $\\times$ width<br>$${b}\\times${h}=\\mathbf{${b*h}}$ cm²`)));
 D[1].forEach(([b,h],k)=>qs.push(Q(S2,k+1,`Here is a right-angled triangle.${tri(b,h,b,h)}Work out the area of the triangle.`,[num('Area','cm²',b*h/2)],[['M','M1',`for $\\frac12\\times${b}\\times${h}$`,'oe'],['A','A1',`$${b*h/2}$`,'']],2,`Area of a triangle $=\\frac12\\times$ base $\\times$ height<br>$\\frac12\\times${b}\\times${h}=\\mathbf{${b*h/2}}$ cm²`)));
 D[2].forEach(([A,known,side],k)=>{const x=A/known,b=side==='b'?known:x,h=side==='b'?x:known;
  qs.push(Q(S3,k+1,`The area of this rectangle is $${A}$ cm².${rect(b,h,side==='b'?known:'x',side==='b'?'x':known)}Work out the value of $x$.`,[num('$x$ =','',x)],[['M','M1',`for $${A}\\div${known}$`,''],['A','A1',`$${x}$`,'']],2,`$${known}\\times x=${A}$<br>$x=${A}\\div${known}=\\mathbf{${x}}$`))});
 D[3].forEach(([A,known,side],k)=>{const x=2*A/known,b=side==='b'?known:x,h=side==='b'?x:known;
  qs.push(Q(S4,k+1,`The area of this triangle is $${A}$ cm².${tri(b,h,side==='b'?known:'x',side==='b'?'x':known)}Work out the value of $x$.`,[num('$x$ =','',x)],[['M','M1',`for $\\frac12\\times${known}\\times x=${A}$ or $${A}\\times2\\div${known}$`,'oe'],['A','A1',`$${x}$`,'']],2,`$\\frac12\\times${known}\\times x=${A}$, so $${known/2}x=${A}$<br>$x=${A}\\div${known/2}=\\mathbf{${x}}$`))});
 D[4].forEach(([th,rb,rh,k,rev],j)=>{const ra=rb*rh;let q,worked,ms,x;
  if(!rev){const ta=k*ra;x=2*ta/th;
   q=`Here is a triangle and a rectangle.${pair('x',th,rb,rh)}Area of triangle $=${k}\\times$ area of rectangle<br>Work out the value of $x$.`;
   ms=[['P','P1',`for area of rectangle $${rb}\\times${rh}\\ (=${ra})$`,''],['P','P1',`for $${k}\\times${ra}\\ (=${ta})$`,''],['P','P1',`for $\\frac12\\times${th}\\times x=${ta}$ oe`,''],['A','A1',`$${x}$`,'']];
   worked=`Area of rectangle $=${rb}\\times${rh}=${ra}$<br>Area of triangle $=${k}\\times${ra}=${ta}$<br>$\\frac12\\times${th}\\times x=${ta}$, so $${th/2}x=${ta}$<br>$x=${ta}\\div${th/2}=\\mathbf{${x}}$`}
  else{const [tb,th2]=rev,ta=tb*th2/2,rA=k*ta;x=rA/rh;
   q=`Here is a triangle and a rectangle.<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:4px;align-items:flex-end">${tri(tb,th2,tb,th2)}${rect(x,rh,'x',rh)}</div>Area of rectangle $=${k}\\times$ area of triangle<br>Work out the value of $x$.`;
   ms=[['P','P1',`for area of triangle $\\frac12\\times${tb}\\times${th2}\\ (=${ta})$`,''],['P','P1',`for $${k}\\times${ta}\\ (=${rA})$`,''],['P','P1',`for $${rh}\\times x=${rA}$ oe`,''],['A','A1',`$${x}$`,'']];
   worked=`Area of triangle $=\\frac12\\times${tb}\\times${th2}=${ta}$<br>Area of rectangle $=${k}\\times${ta}=${rA}$<br>$${rh}\\times x=${rA}$, so $x=${rA}\\div${rh}=\\mathbf{${x}}$`}
  qs.push(Q(S5,j+1,q,[num('$x$ =','',x)],ms,4,worked))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[[5,3],[8,4],[7,6]],[[6,7],[10,5],[9,4]],[[24,4,'h'],[35,5,'b'],[54,6,'h']],[[20,5,'h'],[30,12,'b'],[33,6,'h']],
 [[6,5,2,3],[3,4,3,2],[0,0,3,2,[10,6]]]]);
const exam={parts:[num('$x$ =','',12)],marks:4,ms:[['P','P1','for area of rectangle $3\\times2\\ (=6)$',''],['P','P1','for $4\\times6\\ (=24)$',''],['P','P1','for $\\frac12\\times4\\times x=24$ oe','e.g. $24\\times2\\div4$'],['A','A1','$12$','']],
 workedAnswer:'Area of rectangle $=3\\times2=6$<br>Area of triangle $=4\\times6=24$<br>$\\frac12\\times4\\times x=24$, so $2x=24$<br>$x=\\mathbf{12}$'};
const shadowQs=build([[[6,4],[9,3],[8,5]],[[8,3],[10,4],[7,6]],[[28,4,'h'],[45,5,'b'],[39,3,'h']],[[15,5,'h'],[40,10,'b'],[22,4,'h']],
 [[3,3,2,4],[4,5,3,2],[0,0,5,2,[10,5]]]]);
const shadowExam={question:'Here is a triangle and a rectangle.'+pair('x',8,5,2)+'Area of triangle $=2\\times$ area of rectangle<br>Work out the value of $x$.',parts:[num('$x$ =','',5)],marks:4,
 workedAnswer:'Area of rectangle $=5\\times2=10$<br>Area of triangle $=2\\times10=20$<br>$\\frac12\\times8\\times x=20$, so $4x=20$<br>$x=\\mathbf{5}$'};
process.stdout.write(JSON.stringify({title:'Area of triangles and rectangles',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
