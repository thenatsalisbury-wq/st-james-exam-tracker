// Upgrade: Paper 3H Q20, equations of perpendicular lines through an intersection point. node perpendicular-lines.js > exam6-q20-perpendicular-lines.json
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const RR=x=>Math.round(x*10)/10;
const fr=(n,d)=>{d=d||1;const g=gcd(n,d)||1;n/=g;d/=g;if(d<0){n=-n;d=-d}return [n,d]};
const fs=([n,d])=>d===1?String(n):n+'/'+d;
const ft=([n,d])=>d===1?String(n):(n<0?'-':'')+`\\frac{${Math.abs(n)}}{${d}}`;
const val=([n,d])=>n/d;
const pt=f=>f[0]<0?`\\left(${ft(f)}\\right)`:ft(f);   // bracket negatives after an operation sign
const frac=(label,f)=>({type:'frac',label,unit:'',answer:fs(f)});
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
// y = m x + c as tex
const mx=(m,c)=>{const [n,d]=m;let s=n===0?'':(d===1?(n===1?'':n===-1?'-':n):ft(m))+'x';if(c[0]!==0)s+=(c[0]<0?'-':(s?'+':''))+ft([Math.abs(c[0]),c[1]]);return 'y='+(s||'0')};
// a grid with lines (given by m, c as numbers, or vertical) and labelled points
function graph(lines,pts,o){o=o||{};const x0=o.x0??-2,x1=o.x1??8,y0=o.y0??-3,y1=o.y1??9,s=o.s||22,pad=24,W=(x1-x0)*s+pad*2,H=(y1-y0)*s+pad*2,X=x=>RR(pad+(x-x0)*s),Y=y=>RR(pad+(y1-y)*s);
  let g='';for(let x=x0;x<=x1;x++)g+=`<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="#dde2e8"/>`;for(let y=y0;y<=y1;y++)g+=`<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="#dde2e8"/>`;
  g+=`<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1)+10}" y2="${Y(0)}" stroke="#111" stroke-width="1.6"/><line x1="${X(0)}" y1="${Y(y0)}" x2="${X(0)}" y2="${Y(y1)-10}" stroke="#111" stroke-width="1.6"/>`;
  const t=(x,y,v,a,c,sz,b)=>`<text x="${x}" y="${y}" text-anchor="${a||'middle'}" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="${sz||12}" fill="${c||'#111'}"${b?' font-weight="bold"':''} stroke="#fff" stroke-width="3" paint-order="stroke">${v}</text>`;
  for(let x=x0;x<=x1;x+=2)if(x)g+=t(X(x),Y(0)+11,x<0?'−'+(-x):x);for(let y=y0;y<=y1;y+=2)if(y)g+=t(X(0)-5,Y(y),y<0?'−'+(-y):y,'end');g+=t(X(0)-5,Y(0)+11,'O','end');
  g+=t(X(x1)+16,Y(0),'x','middle','#111',14)+t(X(0),Y(y1)-16,'y','middle','#111',14);
  lines.forEach(L=>{let A,B;if(L.v!==undefined){A=[L.v,y0];B=[L.v,y1]}else{const f=x=>L.m*x+L.c;const P=[];[x0,x1].forEach(x=>{const y=f(x);if(y>=y0&&y<=y1)P.push([x,y])});if(L.m!==0)[y0,y1].forEach(y=>{const x=(y-L.c)/L.m;if(x>=x0&&x<=x1)P.push([x,y])});P.sort((a,b)=>a[0]-b[0]);if(P.length<2)return;A=P[0];B=P[P.length-1]}
    g+=`<line x1="${X(A[0])}" y1="${Y(A[1])}" x2="${X(B[0])}" y2="${Y(B[1])}" stroke="${L.col||'#1565c0'}" stroke-width="2.4"${L.dash?' stroke-dasharray="7 5"':''}/>`;
    if(L.lab){const lx=L.lx??(B[0]-1),ly=L.v!==undefined?y1-1:L.m*lx+L.c;g+=t(X(lx)+6,Y(ly)-12,L.lab,'start',L.col||'#1565c0',15,true)}});
  pts.forEach(([x,y,lab])=>{g+=`<circle cx="${X(x)}" cy="${Y(y)}" r="4.5" fill="#d32f2f"/>`+t(X(x)+8,Y(y)+14,lab,'start','#d32f2f',14,true)});
  return `<svg width="${W+10}" height="${H}" viewBox="0 0 ${W+10} ${H}" style="display:block;margin:6px auto;max-width:100%">${g}</svg>`}
const S1='Gradient from an equation',S2='Perpendicular gradients',S3='Where two lines meet',S4='A line through a point',S5='Exam-style: perpendicular line through the intersection';
// line px + qy = r  ->  y = (-p/q)x + r/q
const grad=(p,q)=>fr(-p,q),icpt=(q,r)=>fr(r,q);
const eqTx=(p,q,r)=>`${p===1?'':p===-1?'-':p}x${q<0?'-':'+'}${Math.abs(q)===1?'':Math.abs(q)}y=${r}`;
function build(D){const qs=[];
  // Set 1: gradient of px + qy = r
  D[0].forEach(([p,q,r],k)=>{const m=grad(p,q),c=icpt(q,r);
    qs.push(Q(S1,k+1,`The straight line $L$ has equation $${eqTx(p,q,r)}$<br>Work out the gradient of $L$.`+graph([{m:val(m),c:val(c),lab:'L'}],[]),[frac('gradient =',m)],
      [['M','M1',`for rearranging to $y=${ft(m)}x+...$`,''],['A','A1',`$${ft(m)}$`,'oe']],2,
      `Rearrange to $y=mx+c$:<br>$${q===1?'':q}y=${r}${p<0?'+':'-'}${Math.abs(p)===1?'':Math.abs(p)}x$<br>$${mx(m,c)}$<br>The gradient is $\\mathbf{${ft(m)}}$`))});
  // Set 2: perpendicular gradient. [p,q,r] line px+qy=r or [m (frac), c] for y = mx + c
  D[1].forEach((L,k)=>{let m,c,eq;if(L.length===2){m=fr(L[0][0],L[0][1]);c=fr(L[1],1);eq=mx(m,c)}else{m=grad(L[0],L[1]);c=icpt(L[1],L[2]);eq=eqTx(...L)}
    const pm=fr(-m[1],m[0]);
    qs.push(Q(S2,k+1,`The line $M$ has equation $${eq}$<br>Work out the gradient of a line that is <b>perpendicular</b> to $M$.`+graph([{m:val(m),c:val(c),lab:'M'},{m:val(pm),c:1,col:'#e65100',dash:true,lab:'?'}],[]),[frac('gradient =',pm)],
      [['M','M1',`for the gradient of $M$ $(=${ft(m)})$`,''],['A','A1',`$${ft(pm)}$`,'oe']],2,
      (L.length===2?'':`Rearrange: $${mx(m,c)}$, so the gradient of $M$ is $${ft(m)}$<br>`)+`Perpendicular gradients multiply to $-1$: flip the fraction and change the sign.<br>$-1\\div${pt(m)}=\\mathbf{${ft(pm)}}$`))});
  // Set 3: intersection of y = m1 x + c1 and px + qy = r (integer answers)
  D[2].forEach(([m1,c1,p,q,r],k)=>{const x=(r-q*c1)/(p+q*m1),y=m1*x+c1;if(!Number.isInteger(x)||!Number.isInteger(y))throw new Error('S3');
    qs.push(Q(S3,k+1,`The line $L$ has equation $y=${m1===1?'':m1}x${c1<0?'-':'+'}${Math.abs(c1)}$<br>The line $M$ has equation $${eqTx(p,q,r)}$<br>$L$ and $M$ meet at the point $A$. Work out the coordinates of $A$.`+graph([{m:m1,c:c1,lab:'L'},{m:-p/q,c:r/q,lab:'M',col:'#6a1b9a'}],[[x,y,'A']]),[num('$x$ =',x),num('$y$ =',y)],
      [['M','M1',`for substituting, e.g. $${p===1?'':p}x${q<0?'-':'+'}${Math.abs(q)===1?'':Math.abs(q)}(${m1===1?'':m1}x${c1<0?'-':'+'}${Math.abs(c1)})=${r}$`,'or elimination'],['A','A1',`$(${x},\\,${y})$`,'']],2,
      `Substitute $L$ into $M$: $${p===1?'':p}x${q<0?'-':'+'}${Math.abs(q)===1?'':Math.abs(q)}(${m1===1?'':m1}x${c1<0?'-':'+'}${Math.abs(c1)})=${r}$<br>$${p+q*m1}x${q*c1<0?'-':'+'}${Math.abs(q*c1)}=${r}$, so $x=${x}$<br>$y=${m1===1?'':m1}(${x})${c1<0?'-':'+'}${Math.abs(c1)}=${y}$<br>$A$ is $\\mathbf{(${x},\\,${y})}$`))});
  // Set 4: line through (a,b) with gradient m (or perpendicular to y = m0 x + c0): find c
  D[3].forEach(([a,b,m0,perp],k)=>{const m=perp?fr(-m0[1],m0[0]):fr(m0[0],m0[1]);const c=fr(b*m[1]-m[0]*a,m[1]);
    const q=perp?`The line $N$ is perpendicular to the line $y=${ft(fr(m0[0],m0[1]))}x+1$ and passes through the point $(${a},\\,${b})$.<br>Find the equation of $N$ in the form $y=mx+c$.`:`The line $N$ has gradient $${ft(m)}$ and passes through the point $(${a},\\,${b})$.<br>Find the equation of $N$ in the form $y=mx+c$.`;
    const parts=perp?[frac('$m$ =',m),frac('$c$ =',c)]:[frac('$c$ =',c)];
    qs.push(Q(S4,k+1,q+graph([{m:val(m),c:val(c),lab:'N',col:'#e65100'}].concat(perp?[{m:m0[0]/m0[1],c:1,col:'#9e9e9e',dash:true}]:[]),[[a,b,`(${a}, ${b})`]]),parts,
      [['M','M1',`for substituting $(${a},\\,${b})$ into $y=${ft(m)}x+c$`,'or $y-'+b+'='+ft(m)+'(x-'+a+')$'],['A','A1',`$${mx(m,c)}$`,'oe']],2,
      (perp?`Gradient of $N$: $-1\\div${pt(fr(m0[0],m0[1]))}=${ft(m)}$<br>`:'')+`$${b}=${ft(m)}\\times${a}+c$<br>$c=${b}-${pt(fr(m[0]*a,m[1]))}=${ft(c)}$<br>$\\mathbf{${mx(m,c)}}$`))});
  // Set 5: exam-style
  D[4].forEach((d,k)=>qs.push(exQ(S5,k+1,...d)));
  qs.forEach((q,i)=>q.num=String(i+1));return qs}
// L: y = m1 x + c1, M: px + qy = r. Perpendicular to M through A.
function exQ(set,pos,m1,c1,p,q,r){const x=(r-q*c1)/(p+q*m1),y=m1*x+c1;if(!Number.isInteger(x)||!Number.isInteger(y))throw new Error('S5 '+[m1,c1,p,q,r]);
  const mM=grad(p,q),m=fr(-mM[1],mM[0]),c=fr(y*m[1]-m[0]*x,m[1]);
  const Ltx=`y=${m1===1?'':m1}x${c1<0?'-':'+'}${Math.abs(c1)}`;
  const qq=`The straight line $\\mathbf{L}$ has equation $${Ltx}$<br>The straight line $\\mathbf{M}$ has equation $${eqTx(p,q,r)}$<br>$\\mathbf{L}$ and $\\mathbf{M}$ intersect at the point $A$.<br>Find an equation of the straight line that is perpendicular to $\\mathbf{M}$ and passes through $A$.<br>Give it in the form $y=mx+c$.`+graph([{m:m1,c:c1,lab:'L'},{m:-p/q,c:r/q,lab:'M',col:'#6a1b9a'}],[[x,y,'A']]);
  const ms=[['P','P1',`for rearranging $${eqTx(p,q,r)}$, e.g. $${mx(mM,icpt(q,r))}$`,''],['P','P1',`for the perpendicular gradient $-1\\div${pt(mM)}\\,(=${ft(m)})$`,''],['P','P1',`for starting to find $A$, e.g. $${p===1?'':p}x${q<0?'-':'+'}${Math.abs(q)===1?'':Math.abs(q)}(${Ltx.slice(2)})=${r}$`,'implied by one correct coordinate'],['P','P1',`for substituting $A(${x},\\,${y})$ into $y=${ft(m)}x+c$`,''],['A','A1',`$${mx(m,c)}$`,'oe']];
  const w=`Gradient of $\\mathbf{M}$: $${mx(mM,icpt(q,r))}$, so $${ft(mM)}$<br>Perpendicular gradient: $-1\\div${pt(mM)}=${ft(m)}$<br>Find $A$: $${p===1?'':p}x${q<0?'-':'+'}${Math.abs(q)===1?'':Math.abs(q)}(${Ltx.slice(2)})=${r}$ gives $x=${x}$, $y=${y}$<br>$${y}=${ft(m)}\\times${x}+c$ so $c=${ft(c)}$<br>$\\mathbf{${mx(m,c)}}$`;
  return Q(set,pos,qq,[frac('$m$ =',m),frac('$c$ =',c)],ms,5,w)}
const main=build([
  [[2,3,12],[1,4,8],[5,-2,6]],
  [[[4,1],1],[[-2,3],5],[3,5,15]],
  [[2,1,1,1,7],[3,-4,2,1,16],[1,2,3,2,19]],
  [[3,7,[2,1]],[4,5,[1,2]],[6,2,[3,1],true]],
  [[3,1,2,1,6],[1,-1,1,3,9],[2,-7,3,4,16]]]);
const ex=exQ('',1,3,-2,3,2,14);
const exam={parts:ex.parts,marks:5,ms:[['P','P1','for rearranging $3x+2y=14$ to give $y$ in terms of $x$, e.g. $y=-\\frac32x+7$ or $m=-\\frac32$',''],['P','P1','for the gradient of the perpendicular, $-1\\div-\\frac32\\,(=\\frac23)$','allow $0.67$'],['P','P1','for starting to find $A$, e.g. $3x+2(3x-2)=14$','implied by $x=2$ or $y=4$'],['P','P1','for substituting their $A$ into $y=\\frac23x+c$','or $y-4=\\frac23(x-2)$'],['A','A1','$y=\\frac23x+\\frac83$','oe, e.g. $2x-3y+8=0$']],workedAnswer:ex.workedAnswer};
const shadowQs=build([
  [[3,2,10],[1,5,10],[4,-3,9]],
  [[[5,1],2],[[-3,4],6],[2,7,14]],
  [[2,-1,1,1,8],[4,-5,3,1,9],[1,1,2,3,13]],
  [[5,4,[3,1]],[6,1,[1,3]],[4,3,[2,1],true]],
  [[2,1,1,1,4],[1,1,2,3,13],[3,-5,4,5,13]]]);
const sx=exQ('',1,2,-3,2,5,21);
const shadowExam={question:sx.question,parts:sx.parts,marks:5,ms:sx.ms,workedAnswer:sx.workedAnswer};
process.stdout.write(JSON.stringify({title:'Perpendicular lines',format:'sets3',sets:[S1,S2,S3,S4,S5],qs:main,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
