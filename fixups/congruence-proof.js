// Upgrade: Paper 3H Q19, geometric proof with congruent triangles in a square. node congruence-proof.js > exam6-q19-congruence-proof.json
const RR=x=>Math.round(x*10)/10;
const num=(label,a)=>({type:'num',label,unit:'°',answer:a,tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const T=(x,y,v,c,sz,it,an)=>`<text x="${RR(x)}" y="${RR(y)}" text-anchor="${an||'middle'}" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="${sz||16}"${it===false?'':' font-style="italic"'} fill="${c||'#111'}" stroke="#fff" stroke-width="3" paint-order="stroke">${v}</text>`;
const choice=(opts,pos,label)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label:label||'Look at each, then choose',options:o,answer:pos}};
// The exam square: S top-left, P top-right, Q bottom-right, R bottom-left; M on PQ, N on QR; RM and SN meet at right angles at T.
// L maps those roles to letters, e.g. {S:'S',P:'P',Q:'Q',R:'R',M:'M',N:'N',T:'T'}
const EX={S:'S',P:'P',Q:'Q',R:'R',M:'M',N:'N',T:'T'};
function square(L,o){o=o||{};const a=200,x0=60,y0=30,f=o.f||0.6;
  const P={S:[x0,y0],P:[x0+a,y0],Q:[x0+a,y0+a],R:[x0,y0+a]};P.M=[x0+a,y0+a-f*a];P.N=[x0+f*a,y0+a];
  // T: intersection of R->M and S->N
  const [x1,y1]=P.R,[x2,y2]=P.M,[x3,y3]=P.S,[x4,y4]=P.N,d=(x1-x2)*(y3-y4)-(y1-y2)*(x3-x4),tt=((x1-x3)*(y3-y4)-(y1-y3)*(x3-x4))/d;P.T=[x1+tt*(x2-x1),y1+tt*(y2-y1)];
  const ln=(a,b,c,w)=>`<line x1="${RR(P[a][0])}" y1="${RR(P[a][1])}" x2="${RR(P[b][0])}" y2="${RR(P[b][1])}" stroke="${c||'#111'}" stroke-width="${w||1.8}"/>`;
  let s='';
  if(o.tri){const fill=(k,c)=>`<polygon points="${k.map(n=>P[n].map(RR).join(',')).join(' ')}" fill="${c}" fill-opacity=".35"/>`;s+=fill(['R','Q','M'],'#90caf9')+fill(['S','R','N'],'#ffcc80')}
  s+=ln('S','P')+ln('P','Q')+ln('Q','R')+ln('R','S')+ln('R','M','#1565c0',2.2)+ln('S','N','#e65100',2.2);
  // right angle at T
  const u=[(P.M[0]-P.T[0]),(P.M[1]-P.T[1])],v=[(P.S[0]-P.T[0]),(P.S[1]-P.T[1])],lu=Math.hypot(...u),lv=Math.hypot(...v),q=9;
  const U=[u[0]/lu*q,u[1]/lu*q],V=[v[0]/lv*q,v[1]/lv*q];s+=`<polyline points="${RR(P.T[0]+U[0])},${RR(P.T[1]+U[1])} ${RR(P.T[0]+U[0]+V[0])},${RR(P.T[1]+U[1]+V[1])} ${RR(P.T[0]+V[0])},${RR(P.T[1]+V[1])}" fill="none" stroke="#c62828" stroke-width="1.4"/>`;
  (o.ang||[]).forEach(([at,txt,dx,dy])=>{s+=T(P[at][0]+dx,P[at][1]+dy,txt,'#c62828',13,false)});
  const off={S:[-12,-10],P:[12,-10],Q:[12,12],R:[-12,12],M:[14,0],N:[0,16],T:[-4,-14]};
  Object.keys(off).forEach(k=>{s+=T(P[k][0]+off[k][0],P[k][1]+off[k][1],L[k])});
  return `<svg width="320" height="270" viewBox="0 0 320 270" style="display:block;margin:6px auto;max-width:100%">${s}</svg>`}
const ang=(a,b,c)=>`\\angle ${a}${b}${c}`;
// the four proof steps for lettering L: [correct, wrong, wrong, wrong]
function steps(L){const {S,P,Q,R,M,N,T:t}=L;return [
  [`$${S}${R}=${Q}${R}$ (sides of a square are equal)`,`$${Q}${M}=${R}${N}$ (given)`,`$${R}${M}=${S}${N}$ (the lines are perpendicular)`,`$${S}${R}=${R}${M}$ (sides of a square are equal)`],
  [`$${ang(R,Q,M)}=${ang(S,R,N)}=90^\\circ$ (angles in a square)`,`$${ang(R,t,N)}=${ang(R,Q,M)}=90^\\circ$ (alternate angles)`,`$${ang(Q,M,R)}=90^\\circ$ (angles in a square)`,`$${ang(S,R,N)}=180^\\circ$ (angles on a straight line)`],
  [`$${ang(M,R,Q)}=${ang(N,S,R)}$ (both are $90^\\circ-${ang(S,R,M)}$: angles in a square, and angles in triangle $${S}${R}${t}$)`,`$${ang(M,R,Q)}=${ang(N,S,R)}$ (vertically opposite angles)`,`$${ang(M,R,Q)}=${ang(N,S,R)}$ (corresponding angles)`,`$${ang(M,R,Q)}=${ang(N,S,R)}=45^\\circ$ (diagonals of a square)`],
  [`Triangles $${R}${Q}${M}$ and $${S}${R}${N}$ are congruent (ASA), so $${Q}${M}=${R}${N}$`,`Triangles $${R}${Q}${M}$ and $${S}${R}${N}$ are congruent (SSS), so $${Q}${M}=${R}${N}$`,`Triangles $${R}${Q}${M}$ and $${S}${R}${N}$ are congruent (RHS), so $${Q}${M}=${R}${N}$`,`Triangles $${R}${Q}${M}$ and $${S}${R}${N}$ are similar, so $${Q}${M}=${R}${N}$`]]}
const LABEL=['Step 1: a pair of equal sides','Step 2: a pair of equal angles','Step 3: another pair of equal angles','Step 4: the conclusion'];
function proofParts(L,pos){return steps(L).map((st,i)=>choice(st,pos[i],LABEL[i]))}
function proofMS(L){const st=steps(L);return [['M','M1',st[0][0],'the reason must be given'],['M','M1',st[1][0],''],['M','M1',st[2][0],'two pairs of angles, with reasons'],['C','C1',st[3][0],'dep on M3; ASA or AAS']]}
function proofWorked(L){const st=steps(L);return st.map((s,i)=>`${i+1}. ${s[0]}`).join('<br>')}
function stem(L){const {S,P,Q,R,M,N,T:t}=L;return `$${S}${P}${Q}${R}$ is a square.<br>$${M}$ is a point on $${P}${Q}$ and $${N}$ is a point on $${Q}${R}$.<br>$${R}${t}${M}$ and $${S}${t}${N}$ are perpendicular lines.`}
const S1='Conditions for congruence',S2='Facts about the square, with reasons',S3='Finding the equal angles',S4='Building the proof',S5='Exam-style: complete the proof';
const COND=['SSS','SAS','ASA (or AAS)','RHS'];
// two triangles described in words and drawn with the given information
function pair(info){const draw=(ox,flip)=>{const rt=info.some(x=>x[0]==='r');const A=[ox,170],B=[ox+120,170],C=[rt?ox:ox+30,60];const P=flip?[[ox+120,170],[ox,170],[rt?ox+120:ox+90,60]]:[A,B,C];
  let s=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="#e3ecf8" stroke="#1f2a44" stroke-width="1.8"/>`;
  info.forEach(([kind,i,txt])=>{if(kind==='s'){const a=P[i],b=P[(i+1)%3];s+=T((a[0]+b[0])/2+(i===0?0:i===1?14:-14),(a[1]+b[1])/2+(i===0?14:0),txt,'#1565c0',14,false)}
    else if(kind==='r'){const p=P[i];s+=`<rect x="${p[0]+(flip?-12:0)}" y="${p[1]-12}" width="12" height="12" fill="none" stroke="#c62828"/>`}
    else {const p=P[i];s+=T(p[0]+(i===2?0:(i===0)!==flip?22:-22),p[1]+(i===2?22:-10),txt,'#c62828',13,false)}});return s};
  return `<svg width="340" height="200" viewBox="0 0 340 200" style="display:block;margin:6px auto;max-width:100%">${draw(15,false)+draw(205,true)}</svg>`}
function build(D,LL){const qs=[];
  // Set 1: which condition? [info, correct index into COND]
  D[0].forEach(([info,c,desc],k)=>{const pos=(k+1)%4,opts=[COND[c]].concat(COND.filter((x,i)=>i!==c));
    qs.push(Q(S1,k+1,`These two triangles have ${desc}.<br>Which condition shows that the triangles are congruent?`+pair(info),[choice(opts,pos,'Which condition?')],[['B','B1',COND[c],'']],1,
      ({0:'Three pairs of equal sides: SSS',1:'Two pairs of equal sides and the angle <b>between</b> them: SAS',2:'Two pairs of equal angles and a pair of corresponding sides: ASA (or AAS)',3:'A right angle, equal hypotenuses and one other pair of equal sides: RHS'})[c]))});
  // Set 2: reasons for facts about the square (exam lettering)
  const L=LL[0];
  D[1].forEach(([stmt,right,wrongs],k)=>{const pos=(k+2)%4;
    qs.push(Q(S2,k+1,stem(L)+square(L)+`<br>Which reason explains this statement?<br><b>${stmt(L)}</b>`,[choice([right].concat(wrongs),pos,'Which reason?')],[['B','B1',right,'']],1,`${stmt(L)} because <b>${right.toLowerCase()}</b>`))});
  // Set 3: given angle MRQ = x: (a) angle MRS (b) angle RSN
  D[2].forEach((x,k)=>{const L2=LL[k%LL.length];const {S,P,Q:Qq,R,M,N,T:t}=L2;
    qs.push(Q(S3,k+1,stem(L2)+`<br>Angle $${M}${R}${Qq}=${x}^\\circ$`+square(L2,{ang:[['R',x+'°',36,-12]]})+`(a) Work out angle $${S}${R}${M}$<br>(b) Work out angle $${R}${S}${N}$`,
      [num(`(a) $\\angle ${S}${R}${M}$ =`,90-x),num(`(b) $\\angle ${R}${S}${N}$ =`,x)],[['B','B1',`$${90-x}^\\circ$ (angle in a square is $90^\\circ$)`,''],['B','B1',`$${x}^\\circ$ (angles in triangle $${S}${R}${t}$ add to $180^\\circ$)`,'']],2,
      `(a) Angle $${S}${R}${Qq}=90^\\circ$, so $\\angle ${S}${R}${M}=90-${x}=\\mathbf{${90-x}}^\\circ$<br>(b) In triangle $${S}${R}${t}$: $\\angle ${R}${S}${N}=180-90-${90-x}=\\mathbf{${x}}^\\circ$<br>So $\\angle ${M}${R}${Qq}=\\angle ${R}${S}${N}$: that is the pair of equal angles the proof needs.`))});
  // Set 4: one step at a time, different lettering
  [0,1,3].forEach((si,k)=>{const L2=LL[(k+1)%LL.length],st=steps(L2)[si],pos=(k+1)%4;
    const ask=['Which statement, with its reason, is a correct first step?','Which statement, with its reason, is correct?','Which conclusion is correct?'][k];
    qs.push(Q(S4,k+1,stem(L2)+`<br>Prove that $${L2.Q}${L2.M}=${L2.R}${L2.N}$.`+square(L2,{tri:true})+ask,[choice(st,pos,LABEL[si])],[['M','M1',st[0],'']],1,
      `${st[0]}`+(k===0?`<br>${'$'+L2.Q+L2.M+'='+L2.R+L2.N+'$'} can't be used: it is what you are trying to prove.`:k===2?'<br>Two angles and a side that match: ASA (or AAS). It is not RHS: the equal sides are not the hypotenuses.':'')))});
  // Set 5: whole proof, different lettering
  D[4].forEach((pos,k)=>{const L2=LL[k%LL.length];qs.push(Q(S5,k+1,stem(L2)+`<br>Prove that $${L2.Q}${L2.M}=${L2.R}${L2.N}$.`+square(L2,{tri:true})+'Choose each step of the proof.',proofParts(L2,pos),proofMS(L2),4,proofWorked(L2)))});
  qs.forEach((q,i)=>q.num=String(i+1));return qs}
const FACTS=[[L=>`$${L.S}${L.R}=${L.Q}${L.R}$`,'Sides of a square are equal',['Opposite angles are equal','The lines are perpendicular','Alternate angles are equal']],
  [L=>`$\\angle ${L.R}${L.Q}${L.M}=90^\\circ$`,'Angles in a square are $90^\\circ$',['Angles on a straight line add to $180^\\circ$','Alternate angles are equal','Angles in a triangle add to $180^\\circ$']],
  [L=>`$\\angle ${L.S}${L.T}${L.R}=90^\\circ$`,`The lines are perpendicular`,['Angles in a square are $90^\\circ$','Vertically opposite angles are equal','Angles on a straight line add to $180^\\circ$']]];
const LETTERS=[EX,{S:'A',P:'B',Q:'C',R:'D',M:'E',N:'F',T:'G'},{S:'W',P:'X',Q:'Y',R:'Z',M:'K',N:'L',T:'O'}];
const INFO=[[[['s',0,'7 cm'],['s',1,'9 cm'],['a',1,'50°']],1,'two pairs of equal sides and the angle between them'],
  [[['s',0,'8 cm'],['a',0,'40°'],['a',1,'65°']],2,'two pairs of equal angles and a pair of equal sides'],
  [[['r',0],['s',1,'13 cm'],['s',0,'5 cm']],3,'a right angle, a pair of equal hypotenuses and another pair of equal sides']];
const main=build([INFO,FACTS,[28,35,22],null,[[0,2,1,3],[3,0,2,1],[1,3,0,2]]],LETTERS);
const exam={parts:proofParts(EX,[2,0,3,1]),marks:4,ms:proofMS(EX),workedAnswer:proofWorked(EX)};
const INFO2=[[[['s',0,'6 cm'],['s',1,'10 cm'],['a',1,'70°']],1,'two pairs of equal sides and the angle between them'],
  [[['s',0,'9 cm'],['a',0,'35°'],['a',1,'80°']],2,'two pairs of equal angles and a pair of equal sides'],
  [[['s',0,'5 cm'],['s',1,'8 cm'],['s',2,'7 cm']],0,'three pairs of equal sides']];
const L3=[{S:'H',P:'J',Q:'K',R:'L',M:'U',N:'V',T:'X'},{S:'A',P:'B',Q:'C',R:'D',M:'E',N:'F',T:'G'},EX];
const shadowQs=build([INFO2,FACTS,[31,26,40],null,[[2,1,3,0],[1,0,2,3],[3,2,1,0]]],L3);
const shadowExam={question:stem(L3[0])+`<br>Prove that $${L3[0].Q}${L3[0].M}=${L3[0].R}${L3[0].N}$.`+square(L3[0],{tri:true}),parts:proofParts(L3[0],[1,3,0,2]),marks:4,ms:proofMS(L3[0]),workedAnswer:proofWorked(L3[0])};
process.stdout.write(JSON.stringify({title:'Congruence proof in a square',format:'sets3',teacherMark:'Proof question: students choose each step here, but the written proof (statements with reasons) is best marked by the teacher.',sets:[S1,S2,S3,S4,S5],qs:main,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
