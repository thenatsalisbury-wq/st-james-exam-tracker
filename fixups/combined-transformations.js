// Quick upgrade (2 sets): Paper 3H Q21, invariant points and combining two transformations. node combined-transformations.js > exam6-q21-combined-transformations.json
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
// a small coordinate grid with shapes ({pts,labels,fill}) and optional lines ({line:[x1,y1,x2,y2],label})
function grid(shapes,lines,R){R=R||5;const S=20,O=R*S+16,X=x=>O+x*S,Y=y=>O-y*S,N=2*O;let s=`<svg viewBox="0 0 ${N} ${N}" width="${N}" style="max-width:100%;display:block;margin:6px auto" font-family="Times New Roman,serif" font-size="12">`;
 for(let i=-R;i<=R;i++)s+=`<line x1="${X(i)}" y1="${Y(-R)}" x2="${X(i)}" y2="${Y(R)}" stroke="#d5dbe3"/><line x1="${X(-R)}" y1="${Y(i)}" x2="${X(R)}" y2="${Y(i)}" stroke="#d5dbe3"/>`;
 s+=`<line x1="${X(-R)}" y1="${Y(0)}" x2="${X(R)+8}" y2="${Y(0)}" stroke="#111" stroke-width="1.5"/><line x1="${X(0)}" y1="${Y(-R)}" x2="${X(0)}" y2="${Y(R)-8}" stroke="#111" stroke-width="1.5"/>`;
 for(let i=-R;i<=R;i++)if(i){s+=`<text x="${X(i)}" y="${Y(0)+13}" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="3">${i<0?'−'+(-i):i}</text><text x="${X(0)-4}" y="${Y(i)+4}" text-anchor="end" paint-order="stroke" stroke="#fff" stroke-width="3">${i<0?'−'+(-i):i}</text>`}
 s+=`<text x="${X(R)+6}" y="${Y(0)-5}" font-style="italic">x</text><text x="${X(0)+5}" y="${Y(R)-2}" font-style="italic">y</text>`;
 (lines||[]).forEach(l=>{s+=`<line x1="${X(l.line[0])}" y1="${Y(l.line[1])}" x2="${X(l.line[2])}" y2="${Y(l.line[3])}" stroke="#c62828" stroke-width="2" stroke-dasharray="6 4"/>`+(l.label?`<text x="${X(l.line[2])-2}" y="${Y(l.line[3])-5}" text-anchor="end" fill="#c62828" font-size="13" paint-order="stroke" stroke="#fff" stroke-width="3">${l.label}</text>`:'')});
 shapes.forEach(sh=>{s+=`<polygon points="${sh.pts.map(p=>X(p[0])+','+Y(p[1])).join(' ')}" fill="${sh.fill||'#dfe6ee'}" stroke="${sh.stroke||'#1f2a44'}" stroke-width="1.6" fill-opacity=".85"/>`;
  (sh.labels||[]).forEach((L,i)=>{if(L)s+=`<text x="${X(sh.pts[i][0])+(sh.dx?sh.dx[i]:6)}" y="${Y(sh.pts[i][1])+(sh.dy?sh.dy[i]:-5)}" font-style="italic" font-size="14" paint-order="stroke" stroke="#fff" stroke-width="3">${L}</text>`})});
 return s+'</svg>'}
const S1='Invariant points',S2='Combining two transformations';
const col=(a,b)=>`\\begin{pmatrix}${a}\\\\${b}\\end{pmatrix}`;
const n=v=>v<0?'-'+(-v):String(v);
function build(P){const q=[],{m,A,tv,p1,p2,t5,h5,h6}=P;
 // set 1: which points stay where they are
 q.push(Q(S1,1,`Triangle $PQR$ is reflected in the line $x=${n(m)}$`+grid([{pts:[[m,1],[m+3,1],[m,4]],labels:['P','Q','R'],dx:[-14,4,-14],dy:[14,14,-4]}],[{line:[m,-5,m,5],label:`x = ${n(m)}`}])+`Which points of the triangle are invariant (do not move)?`,
  [ch('Choose one',['$P$ and $R$','$Q$ only','$P$, $Q$ and $R$','None of them'],1)],[['B','B1','$P$ and $R$','']],1,`A reflection leaves every point <b>on the mirror line</b> where it is<br>$P$ and $R$ are on $x=${n(m)}$, so <b>$P$ and $R$</b> are invariant; $Q$ moves to $(${n(m-3)},\\ 1)$`));
 q.push(Q(S1,2,`Triangle $ABC$ is rotated $90°$ clockwise about the point $A(${n(A[0])},\\ ${n(A[1])})$`+grid([{pts:[A,[A[0]+2,A[1]],[A[0],A[1]+3]],labels:['A','B','C'],dx:[-14,4,-14],dy:[14,14,-4]}])+`Which points of the triangle are invariant?`,
  [ch('Choose one',['$A$ only','$A$ and $B$','$B$ and $C$','None of them'],0)],[['B','B1','$A$ only','']],1,'Only the <b>centre of rotation</b> stays where it is<br>The centre is $A$, so <b>only $A$</b> is invariant'));
 q.push(Q(S1,3,`Triangle $DEF$ is translated by the vector $${col(tv[0],tv[1])}$`+grid([{pts:[[-3,1],[-1,1],[-3,3]],labels:['D','E','F'],dx:[-14,4,-14],dy:[14,14,-4]}])+`Which points of the triangle are invariant?`,
  [ch('Choose one',['None of them','$D$ only','$D$ and $E$','All of them'],2)],[['B','B1','none','']],1,'A translation moves <b>every</b> point by the same vector, so <b>no point</b> is invariant'));
 // set 2: combining
 const d=2*(p2-p1);
 q.push(Q(S2,1,`A shape is reflected in the line $y=${n(p1)}$, then the image is reflected in the line $y=${n(p2)}$<br>Describe fully the single transformation that has the same effect.`,
  [ch('Choose one',[`Translation by $${col(0,d)}$`,`Translation by $${col(0,d/2)}$`,`Reflection in the line $y=${(p1+p2)/2}$`,`Rotation $180°$ about $(0,\\ ${(p1+p2)/2})$`],2)],[['B','B2',`translation by $${col(0,d)}$`,'']],2,
  `Try a point on the first line: $(0,\\ ${n(p1)})$ stays put, then reflects in $y=${n(p2)}$ to $(0,\\ ${n(2*p2-p1)})$<br>Every point moves up $${d}$ (twice the gap between the lines): <b>translation by $${col(0,d)}$</b>`));
 const c5=h5+t5/2;
 q.push(Q(S2,2,`Triangle $ABC$ has $B$ and $C$ on the line $y=${n(h5)}$<br>It is translated by $${col(0,t5)}$, then the image is reflected in a horizontal line.<br>After both transformations, $B$ and $C$ are back where they started.`+grid([{pts:[[1,h5-2],[1,h5],[3,h5]],labels:['A','B','C'],dx:[-14,-14,4],dy:[14,-4,-4]}])+`The mirror line is $y=c$. Work out $c$.`,
  [num('$c$ =',c5)],[['M','M1',`for the point halfway between $y=${n(h5)}$ and $y=${n(h5+t5)}$`,''],['A','A1',`$${c5}$`,'']],2,
  `$B$ and $C$ are on $y=${n(h5)}$. The translation moves them to $y=${n(h5+t5)}$<br>To bring them back, reflect in the line <b>halfway</b> between: $c=\\frac{${n(h5)}+${h5+t5<0?'('+(h5+t5)+')':h5+t5}}{2}=\\mathbf{${c5}}$<br>$A$ is not on that line, so it does not end up where it started`));
 q.push(Q(S2,3,`Triangle $ABC$ has $B$ and $C$ on the line $y=${n(h6)}$<br>It is translated by $${col(0,'k')}$, where $k$ is an integer, then reflected so that $B$ and $C$ are back where they started.<br>Describe fully the second transformation.`,
  [ch('Choose one',[`Reflection in the line $y=${n(h6)}+\\frac{1}{2}k$`,`Reflection in the line $y=${n(h6)}$`,`Reflection in the line $y=${n(h6)}+k$`,`Reflection in the line $y=\\frac{1}{2}k$`],3)],[['B','B2',`reflection in $y=${n(h6)}+\\frac{1}{2}k$`,'oe']],2,
  `After the translation, $B$ and $C$ are on $y=${n(h6)}+k$<br>The mirror line is halfway between: <b>reflection in the line $y=${n(h6)}+\\frac{1}{2}k$</b>`));
 q.forEach((x,k)=>x.num=k+1);return q}
const qs=build({m:1,A:[2,1],tv:[3,0],p1:2,p2:5,t5:4,h5:3,h6:1});
const exam={parts:[ch('Choose one',['Reflection in the line $y=3+\\frac{1}{2}k$','Reflection in the line $y=3$','Translation by $\\begin{pmatrix}0\\\\-k\\end{pmatrix}$','Reflection in the line $y=3+k$'],2)],marks:2,
 ms:[['B','B2','reflection in $y=\\frac{1}{2}k+3$','oe; no marks if more than one transformation'],['B','B1','(B1) reflection, or $y=\\frac{1}{2}k+3$','']],
 workedAnswer:'$B$ and $C$ are on $y=3$. The translation moves them to $y=3+k$<br>To bring them back while $A$ moves, reflect in the line halfway between: $y=\\frac{3+(3+k)}{2}$<br><b>Reflection in the line $y=3+\\frac{1}{2}k$</b><br>(A translation by $\\begin{pmatrix}0\\\\-k\\end{pmatrix}$ would put $A$ back too, so $A$ would be invariant)'};
const shadowQs=build({m:-1,A:[-2,1],tv:[0,3],p1:-1,p2:3,t5:2,h5:2,h6:2});
const shadowExam={question:'Triangle $PQR$ has $Q$ and $R$ on the line $y=-1$<br>It is transformed by a combination of two single transformations so that $Q$ and $R$ are invariant and $P$ is <b>not</b> invariant.<br>The first transformation is a translation by $\\begin{pmatrix}0\\\\k\\end{pmatrix}$, where $k\\ne0$<br>Describe fully the second transformation.',
 parts:[ch('Choose one',['Reflection in the line $y=-1+\\frac{1}{2}k$','Reflection in the line $y=-1$','Translation by $\\begin{pmatrix}0\\\\-k\\end{pmatrix}$','Reflection in the line $y=-1+k$'],0)],marks:2,workedAnswer:'Halfway between $y=-1$ and $y=-1+k$: <b>reflection in $y=-1+\\frac{1}{2}k$</b>'};
process.stdout.write(JSON.stringify({title:'Invariant points and combined transformations',format:'sets3',sets:[S1,S2],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
