// Upgrade: Paper 1H Q22, proving a circle theorem (angle between tangent and chord). node circle-proof.js > exam4-q22-circle-proof.json
const RR=x=>Math.round(x*10)/10, rad=d=>d*Math.PI/180;
const num=(label,a)=>({type:'num',label,unit:'°',answer:a,tol:0});
const alg=(label,a)=>({type:'alg',label,unit:'°',answer:a});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
// ---------- circle diagrams ----------
const C=[160,128],Rr=88;
const at=d=>[C[0]+Rr*Math.cos(rad(d)),C[1]-Rr*Math.sin(rad(d))];
const T=(x,y,t,sz,it,col)=>`<text x="${RR(x)}" y="${RR(y)}" text-anchor="middle" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="${sz||15}"${it===false?'':' font-style="italic"'} fill="${col||'#111'}" stroke="white" stroke-width="3" paint-order="stroke">${t}</text>`;
const ln=(a,b,dash)=>`<line x1="${RR(a[0])}" y1="${RR(a[1])}" x2="${RR(b[0])}" y2="${RR(b[1])}" stroke="${dash?'#555':'#111'}" stroke-width="1.6"${dash?' stroke-dasharray="5,4"':''}/>`;
const dot=p=>`<circle cx="${RR(p[0])}" cy="${RR(p[1])}" r="2.6" fill="#111"/>`;
// angle mark at P between rays to A and B, with label
function mark(P,A,B,t,r){r=r||24;const u=[A[0]-P[0],A[1]-P[1]],v=[B[0]-P[0],B[1]-P[1]],lu=Math.hypot(...u),lv=Math.hypot(...v),U=[u[0]/lu,u[1]/lu],V=[v[0]/lv,v[1]/lv],cr=U[0]*V[1]-U[1]*V[0],bis=[U[0]+V[0],U[1]+V[1]],lb=Math.hypot(...bis)||1;
 const s=[P[0]+U[0]*r,P[1]+U[1]*r],e=[P[0]+V[0]*r,P[1]+V[1]*r];
 if(t==='right'){const q=10;return `<polyline points="${RR(P[0]+U[0]*q)},${RR(P[1]+U[1]*q)} ${RR(P[0]+U[0]*q+V[0]*q)},${RR(P[1]+U[1]*q+V[1]*q)} ${RR(P[0]+V[0]*q)},${RR(P[1]+V[1]*q)}" fill="none" stroke="#c62828" stroke-width="1.4"/>`}
 return `<path d="M${RR(s[0])},${RR(s[1])} A${r},${r} 0 0 ${cr>0?1:0} ${RR(e[0])},${RR(e[1])}" fill="none" stroke="#c62828" stroke-width="1.5"/>`+T(P[0]+bis[0]/lb*(r+13),P[1]+bis[1]/lb*(r+13),t,14,false,'#c62828')}
// pts: {name:[deg | 'O' | [x,y]]}, lines: [['A','B',dash?]], tangent: [atName, leftName, rightName], marks: [[at,a,b,label]]
function circ(o){const P={},lab=[];Object.entries(o.pts).forEach(([n,d])=>{P[n]=d==='O'?C:Array.isArray(d)?d:at(d)});
 let s=`<circle cx="${C[0]}" cy="${C[1]}" r="${Rr}" fill="none" stroke="#111" stroke-width="1.6"/>`;
 if(o.tangent){const [q,l,r]=o.tangent,Qp=P[q],dx=-(Qp[1]-C[1]),dy=Qp[0]-C[0],L=Math.hypot(dx,dy),D=[dx/L*120,dy/L*120];P[l]=[Qp[0]+D[0],Qp[1]+D[1]];P[r]=[Qp[0]-D[0],Qp[1]-D[1]]; /* l on the left, like the exam P */s+=ln(P[l],P[r])}
 (o.lines||[]).forEach(([a,b,d])=>s+=ln(P[a],P[b],d));
 (o.marks||[]).forEach(([p,a,b,t,r])=>s+=mark(P[p],P[a],P[b],t,r));
 Object.entries(P).forEach(([n,p])=>{if(n==='O'&&o.pts.O!=='O')return;s+=dot(p);const out=n==='O'?[-12,-10]:(o.tangent&&(n===o.tangent[1]||n===o.tangent[2]))?[0,16]:(()=>{const v=[p[0]-C[0],p[1]-C[1]],l=Math.hypot(...v)||1;return [v[0]/l*15,v[1]/l*15]})();s+=T(p[0]+out[0],p[1]+out[1],n)});
 return `<svg width="320" height="262" viewBox="0 0 320 262" style="display:block;margin:4px auto 8px;max-width:100%">${s}</svg>`}
// ---------- reasons ----------
const REASON={tan:'A tangent is perpendicular to the radius',centre:'The angle at the centre is twice the angle at the circumference',segment:'Angles in the same segment are equal',semi:'The angle in a semicircle is 90°',iso:'Triangle is isosceles because two sides are radii, and angles in a triangle add up to 180°',alt:'The alternate segment theorem'};
const reasons=(right,pos)=>{const o=['tan','centre','segment','iso','semi','alt'].filter(k=>k!==right).filter(k=>!(right==='iso'&&k==='semi')).slice(0,3).map(k=>REASON[k]);o.splice(pos,0,REASON[right]);return {type:'choice',label:'Reason',options:o,answer:pos}};
const S1='Using one circle theorem',S2='Which theorem?',S3='Isosceles triangles from radii',S4='Angles in terms of x',S5='Exam-style: complete the proof';
function build(D){const qs=[];
 // set 1: find an angle with one theorem
 const d1=D[0];
 qs.push(Q(S1,1,circ({pts:{O:'O',T:270},tangent:['T','A','P'],lines:[['O','T'],['O','P']],marks:[['O','T','P',d1[0]+'°'],['T','O','P','right']]})+`$PT$ is a tangent to the circle at $T$. $O$ is the centre.<br>Angle $TOP=${d1[0]}°$. Work out the size of angle $OPT$.`,[num('Angle $OPT$ =',90-d1[0])],[['M','M1','for angle $OTP=90°$',''],['A','A1',`$${90-d1[0]}°$`,'']],2,
  `A tangent is perpendicular to the radius, so angle $OTP=90°$<br>Angles in a triangle add up to $180°$: $180-90-${d1[0]}=\\mathbf{${90-d1[0]}°}$`));
 qs.push(Q(S1,2,circ({pts:{O:'O',A:200,B:340,C:95},lines:[['A','C'],['B','C'],['O','A'],['O','B']],marks:[['C','A','B',d1[1]+'°',30]]})+`$A$, $B$ and $C$ are points on the circle. $O$ is the centre.<br>Angle $ACB=${d1[1]}°$. Work out the size of angle $AOB$.`,[num('Angle $AOB$ =',2*d1[1])],[['M','M1',`for $2\\times${d1[1]}$`,''],['A','A1',`$${2*d1[1]}°$`,'']],2,
  `The angle at the centre is twice the angle at the circumference<br>$2\\times${d1[1]}=\\mathbf{${2*d1[1]}°}$`));
 qs.push(Q(S1,3,circ({pts:{O:'O',A:180,B:0,C:120},lines:[['A','B'],['A','C'],['B','C']],marks:[['A','B','C',d1[2]+'°',34],['C','A','B','right']]})+`$AB$ is a diameter of the circle. $C$ is a point on the circle.<br>Angle $CAB=${d1[2]}°$. Work out the size of angle $ABC$.`,[num('Angle $ABC$ =',90-d1[2])],[['M','M1','for angle $ACB=90°$',''],['A','A1',`$${90-d1[2]}°$`,'']],2,
  `The angle in a semicircle is $90°$, so angle $ACB=90°$<br>$180-90-${d1[2]}=\\mathbf{${90-d1[2]}°}$`));
 // set 2: which theorem
 const p2=D[1];
 qs.push(Q(S2,1,circ({pts:{O:'O',A:210,B:330,C:90},lines:[['A','C'],['B','C'],['O','A'],['O','B']]})+`Kai writes: “Angle $AOB=2\\times$ angle $ACB$”.<br>Which reason should he give?`,[reasons('centre',p2[0])],[['B','B1',REASON.centre,'']],1,`Angle $AOB$ is at the centre and angle $ACB$ is at the circumference, both standing on arc $AB$<br><b>${REASON.centre}</b>`));
 qs.push(Q(S2,2,circ({pts:{O:'O',T:270},tangent:['T','A','P'],lines:[['O','T']],marks:[['T','O','P','right']]})+`$PT$ is a tangent at $T$. Mia writes: “Angle $OTP=90°$”.<br>Which reason should she give?`,[reasons('tan',p2[1])],[['B','B1',REASON.tan,'']],1,`$OT$ is a radius and $PT$ is a tangent<br><b>${REASON.tan}</b>`));
 qs.push(Q(S2,3,circ({pts:{A:200,B:340,C:110,D:70},lines:[['A','C'],['B','C'],['A','D'],['B','D']],marks:[['C','A','B','x',28],['D','A','B','x',28]]})+`Ben writes: “Angle $ADB=$ angle $ACB$”.<br>Which reason should he give?`,[reasons('segment',p2[2])],[['B','B1',REASON.segment,'']],1,`Both angles stand on the same chord $AB$, on the same side of it<br><b>${REASON.segment}</b>`));
 // set 3: isosceles triangles from radii (answers in terms of x or y)
 qs.push(Q(S3,1,circ({pts:{O:'O',A:210,B:330},lines:[['O','A'],['O','B'],['A','B']],marks:[['O','A','B','2x',22]]})+`$O$ is the centre. $A$ and $B$ are on the circle. Angle $AOB=2x$.<br>Find angle $OAB$ in terms of $x$.`,[alg('Angle $OAB$ =','90-x')],[['M','M1','for $OA=OB$ (radii), so angles $OAB$ and $OBA$ are equal',''],['A','A1','$90-x$','oe e.g. $\\frac{180-2x}{2}$']],2,
  `$OA=OB$ (radii), so triangle $OAB$ is isosceles<br>The two base angles share $180-2x$: each is $\\frac{180-2x}{2}=\\mathbf{90-x}$`));
 qs.push(Q(S3,2,circ({pts:{O:'O',A:220,B:320},lines:[['O','A'],['O','B'],['A','B']],marks:[['A','O','B','y',26]]})+`$O$ is the centre. Angle $OAB=y$.<br>Find angle $AOB$ in terms of $y$.`,[alg('Angle $AOB$ =','180-2y')],[['M','M1','for angle $OBA=y$',''],['A','A1','$180-2y$','']],2,
  `$OA=OB$ (radii), so angle $OBA=y$ too<br>Angle $AOB=\\mathbf{180-2y}$`));
 qs.push(Q(S3,3,circ({pts:{O:'O',Q:270,R:160},lines:[['O','Q'],['O','R'],['Q','R']],marks:[['Q','O','R','90 − x',30]]})+`$O$ is the centre. Angle $OQR=90-x$.<br>Find angle $QOR$ in terms of $x$.`,[alg('Angle $QOR$ =','2x')],[['M','M1','for angle $ORQ=90-x$',''],['A','A1','$2x$','']],2,
  `$OQ=OR$ (radii), so angle $ORQ=90-x$ too<br>Angle $QOR=180-2(90-x)=180-180+2x=\\mathbf{2x}$`));
 // set 4: tangent + chord, in terms of x
 qs.push(Q(S4,1,circ({pts:{O:'O',Q:270,R:160},tangent:['Q','P','T'],lines:[['Q','R'],['O','Q',1]],marks:[['Q','P','R','x',30]]})+`$PQT$ is a tangent at $Q$. $O$ is the centre. Angle $PQR=x$.<br>Find angle $OQR$ in terms of $x$.`,[alg('Angle $OQR$ =','90-x')],[['M','M1','for angle $OQP=90°$',''],['A','A1','$90-x$','']],2,
  `A tangent is perpendicular to the radius, so angle $OQP=90°$<br>Angle $OQR=\\mathbf{90-x}$`));
 qs.push(Q(S4,2,circ({pts:{O:'O',Q:270,R:150},tangent:['Q','P','T'],lines:[['Q','R'],['O','Q'],['O','R']],marks:[['Q','O','R',D[3][0]+'°',22]]})+`$PQT$ is a tangent at $Q$. $O$ is the centre. Angle $OQR=${D[3][0]}°$.<br>Work out angle $PQR$.`,[num('Angle $PQR$ =',90-D[3][0])],[['M','M1','for angle $OQP=90°$',''],['A','A1',`$${90-D[3][0]}°$`,'']],2,
  `Angle $OQP=90°$ (tangent ⟂ radius)<br>$90-${D[3][0]}=\\mathbf{${90-D[3][0]}°}$`));
 qs.push(Q(S4,3,circ({pts:{O:'O',Q:270,R:160,S:30},lines:[['Q','R'],['Q','S'],['R','S'],['O','Q'],['O','R']],marks:[['O','Q','R','2x',20]]})+`$O$ is the centre. $Q$, $R$ and $S$ are on the circle. Angle $QOR=2x$.<br>Find angle $QSR$ in terms of $x$.`,[alg('Angle $QSR$ =','x')],[['M','M1','for halving $2x$',''],['A','A1','$x$','']],2,
  `The angle at the centre is twice the angle at the circumference<br>Angle $QSR=2x\\div2=\\mathbf{x}$`));
 // set 5: the full proof with different letters
 D[4].forEach(([L,pos],k)=>{const [q,r,s,p,t]=L;qs.push(proofQ(S5,k+1,L,pos,`$${q}$, $${r}$ and $${s}$ are points on a circle, centre $O$. $${p}${q}${t}$ is the tangent to the circle at $${q}$.<br>Prove that angle $${p}${q}${r}=$ angle $${q}${s}${r}$.<br>Fill in each step. Let angle $${p}${q}${r}=x$.`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
function proofQ(set,pos,[q,r,s,p,t],ps,text){const dg=circ({pts:{O:'O',[q]:270,[r]:160,[s]:30},tangent:[q,p,t],lines:[[q,r],[q,s],[r,s],['O',q,1],['O',r,1]],marks:[[q,p,r,'x',30]]});
 return Q(set,pos,dg+text,proofParts([q,r,s,p,t],ps),proofMS([q,r,s,p,t]),4,proofWorked([q,r,s,p,t]))}
function proofParts([q,r,s,p,t],ps){return [alg(`Angle $O${q}${r}$ =`,'90-x'),reasons('tan',ps[0]),alg(`Angle ${'$'}${q}O${r}$ =`,'2x'),reasons('iso',ps[1]),alg(`Angle $${q}${s}${r}$ =`,'x'),reasons('centre',ps[2])]}
function proofMS([q,r,s,p,t]){return [['M','M1',`for angle $O${q}${r}=90-x$ (tangent ⟂ radius)`,''],['M','M1',`for angle $${q}O${r}=180-2(90-x)=2x$`,`$O${q}=O${r}$`],['M','M1',`for angle $${q}${s}${r}=x$`,''],['C','C1','complete proof with all reasons','tangent ⟂ radius; isosceles triangle / angles in a triangle; angle at centre is twice angle at circumference']]}
function proofWorked([q,r,s,p,t]){return `Draw radii $O${q}$ and $O${r}$. Let angle $${p}${q}${r}=x$.<br>1. Angle $O${q}${p}=90°$ because <b>a tangent is perpendicular to the radius</b>, so angle $O${q}${r}=90-x$<br>2. $O${q}=O${r}$ (radii), so triangle $O${q}${r}$ is isosceles: angle $O${r}${q}=90-x$, and <b>angles in a triangle add up to 180°</b>, so angle $${q}O${r}=180-2(90-x)=2x$<br>3. <b>The angle at the centre is twice the angle at the circumference</b>, so angle $${q}${s}${r}=2x\\div2=x$<br>So angle $${p}${q}${r}=$ angle $${q}${s}${r}$ ✓`}
const qs=build([[52,35,28],[1,3,0],[0],[38],[[['Q','R','S','P','T'],[2,0,1]],[['B','A','C','D','E'],[0,3,2]],[['M','L','N','K','J'],[1,2,3]]]]);
const exam={parts:proofParts(['Q','R','S','P','T'],[1,3,0]),marks:4,ms:proofMS(['Q','R','S','P','T']),workedAnswer:proofWorked(['Q','R','S','P','T'])};
const shadowQs=build([[47,42,33],[2,0,3],[0],[34],[[['X','Y','Z','W','V'],[3,1,0]],[['T','U','V','R','S'],[1,2,1]],[['F','G','H','E','D'],[0,0,3]]]]);
const SX=['A','B','C','D','E'];
const shadowExam={question:circ({pts:{A:270,B:160,C:30},tangent:['A','D','E'],lines:[['A','B'],['A','C'],['B','C']]})+'$A$, $B$ and $C$ are points on a circle. $DAE$ is the tangent to the circle at $A$.<br>Prove that angle $DAB=$ angle $ACB$.<br>You may use any circle theorem except the alternate segment theorem.',parts:proofParts(SX,[2,1,0]),marks:4,workedAnswer:proofWorked(SX)};
process.stdout.write(JSON.stringify({title:'Proving a circle theorem',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
