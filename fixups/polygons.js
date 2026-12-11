// Fix-up content for "Angles in polygons" (Paper 2F Q21): 5 sets of 3 questions, then the exam question.
// node polygons.js > polygons.json
const R=(x)=>Math.round(x*10)/10;
const NAMES={3:'equilateral triangle',4:'square',5:'regular pentagon',6:'regular hexagon',8:'regular octagon',9:'regular nonagon',10:'regular decagon',12:'regular 12-sided polygon'};
const lab=(x,y,t,c)=>`<text x="${R(x)}" y="${R(y)}" text-anchor="middle" dominant-baseline="middle" font-family="Outfit,sans-serif" font-size="12" font-weight="700" stroke="white" stroke-width="3" paint-order="stroke" fill="${c||'#b35f00'}">${t}</text>`;
// Regular polygon with the angle at the top vertex marked x: interior (inside) or exterior (side extended, dashed).
function poly(n,kind){const W=230,H=176,cx=115,cy=n%2?94:92,r=n>=10?66:62,pts=[];
 for(let k=0;k<n;k++){const a=-Math.PI/2+(n%2?0:Math.PI/n)+2*Math.PI*k/n;pts.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}
 // marked vertex: the top-most (first) vertex; neighbours
 const V=pts[0],P=pts[n-1],N=pts[1];let s=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;margin:0 auto 4px"><polygon points="${pts.map(p=>R(p[0])+','+R(p[1])).join(' ')}" fill="#f0f4ff" stroke="#999" stroke-width="1.8" stroke-linejoin="round"/>`;
 const ang=(p)=>Math.atan2(p[1]-V[1],p[0]-V[0]),rr=16;
 let a1,a2;
 if(kind==='int'){a1=ang(N);a2=ang(P)}else{ // extend side P->V beyond V
  const d=[V[0]-P[0],V[1]-P[1]],L=Math.hypot(...d),E=[V[0]+d[0]/L*44,V[1]+d[1]/L*44];
  s+=`<line x1="${R(V[0])}" y1="${R(V[1])}" x2="${R(E[0])}" y2="${R(E[1])}" stroke="#999" stroke-width="1.6" stroke-dasharray="4,3"/>`;a1=Math.atan2(d[1],d[0]);a2=ang(N)}
 let sw=a2-a1;while(sw<=0)sw+=2*Math.PI;if(sw>Math.PI){[a1,a2]=[a2,a1];sw=2*Math.PI-sw}
 const p1=[V[0]+rr*Math.cos(a1),V[1]+rr*Math.sin(a1)],p2=[V[0]+rr*Math.cos(a1+sw),V[1]+rr*Math.sin(a1+sw)],mid=a1+sw/2;
 s+=`<path d="M ${R(V[0])} ${R(V[1])} L ${R(p1[0])} ${R(p1[1])} A ${rr} ${rr} 0 0 1 ${R(p2[0])} ${R(p2[1])} Z" fill="rgba(230,140,10,0.17)" stroke="#c07010" stroke-width="1.3"/>`;
 s+=lab(V[0]+(rr+11)*Math.cos(mid),V[1]+(rr+11)*Math.sin(mid),'x');
 return s+'</svg>'}
const MSKEY='';
function Q(set,pos,question,label,unit,answer,m1,worked){return {set,pos,question,parts:[{type:'num',label,unit,answer,tol:0}],ms:[['M','M1',m1,'oe'],['A','A1','$'+answer+(unit?'°':'')+'$','cao']],marks:2,workedAnswer:worked}}
const S1='Interior angle from the number of sides',S2='Exterior angle from the number of sides',S3='Exterior angle from the interior angle',S4='Number of sides from the exterior angle',S5='Number of sides from the interior angle';
function build(V){const qs=[];
V[0].forEach((n,k)=>{const I=(n-2)*180/n;qs.push(Q(S1,k+1,poly(n,'int')+`This is a ${NAMES[n]}.<br>Work out the size of each interior angle, $x$.`,'x =','°',I,`for $\\frac{(${n}-2)\\times180}{${n}}$ or $180-\\frac{360}{${n}}$`,`Sum of interior angles $=(${n}-2)\\times180=${(n-2)*180}°$<br>Each interior angle $=${(n-2)*180}\\div${n}=\\mathbf{${I}°}$`))});
V[1].forEach((n,k)=>{const E=360/n;qs.push(Q(S2,k+1,poly(n,'ext')+`This is a ${NAMES[n]}. One side has been extended.<br>Work out the size of each exterior angle, $x$.`,'x =','°',E,`for $360\\div${n}$`,`The exterior angles of any polygon add up to $360°$<br>Each exterior angle $=360\\div${n}=\\mathbf{${E}°}$`))});
V[2].forEach((I,k)=>{const E=180-I;qs.push(Q(S3,k+1,`Each interior angle of a regular polygon is $${I}°$<br>Work out the size of each exterior angle.`,'Exterior angle','°',E,`for $180-${I}$`,`Interior and exterior angles lie on a straight line, so they add up to $180°$<br>Exterior angle $=180-${I}=\\mathbf{${E}°}$`))});
V[3].forEach((E,k)=>{const n=360/E;qs.push(Q(S4,k+1,`Each exterior angle of a regular polygon is $${E}°$<br>Work out the number of sides of the polygon.`,'Number of sides','',n,`for $360\\div${E}$`,`The exterior angles add up to $360°$<br>Number of sides $=360\\div${E}=\\mathbf{${n}}$`))});
V[4].forEach((I,k)=>{const E=180-I,n=360/E;qs.push(Q(S5,k+1,`Each interior angle of a regular polygon is $${I}°$<br>Work out the number of sides of the polygon.`,'Number of sides','',n,`for $180-${I}\\ (=${E})$ and $360\\div${E}$`,`Exterior angle $=180-${I}=${E}°$<br>Number of sides $=360\\div${E}=\\mathbf{${n}}$`))});
qs.forEach((q,k)=>q.num=k+1);return qs}
// The upgrade questions students answer
const qs=build([[5,6,10],[6,8,12],[140,150,156],[72,40,24],[135,144,160]]);
// Shadow version: same styles and look, different numbers, for the teacher to model on the board first
const shadowQs=build([[8,9,12],[5,10,9],[108,120,165],[60,30,20],[108,150,170]]);
const exam={parts:[{type:'num',label:'Number of sides',unit:'',answer:20,tol:0}],marks:2,
 ms:[['M','M1','for $180-162\\ (=18)$ and $360\\div18$','or $\\frac{(n-2)\\times180}{n}=162$ oe'],['A','A1','$20$','cao']],
 workedAnswer:'Exterior angle $=180-162=18°$<br>Number of sides $=360\\div18=\\mathbf{20}$'};
const shadowExam={question:'The size of each interior angle of a regular polygon is $168°$<br>Work out the number of sides of the polygon.',
 parts:[{type:'num',label:'Number of sides',unit:'',answer:30,tol:0}],marks:2,
 workedAnswer:'Exterior angle $=180-168=12°$<br>Number of sides $=360\\div12=\\mathbf{30}$'};
process.stdout.write(JSON.stringify({title:'Angles in polygons',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
