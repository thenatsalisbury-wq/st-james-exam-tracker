// Upgrade: Paper 2H Q19, geometric problems with vectors. node geo-vectors.js > exam5-q19-vectors.json
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(n,d)=>{d=d||1;const g=gcd(n,d)||1;n/=g;d/=g;if(d<0){n=-n;d=-d}return{n,d}};
const fstr=f=>f.d===1?String(f.n):f.n+'/'+f.d;
const ftx=f=>f.d===1?String(f.n):(f.n<0?'-':'')+`\\frac{${Math.abs(f.n)}}{${f.d}}`;
const frac=(label,f)=>({type:'frac',label,unit:'',answer:fstr(f)});
const alg=(label,a)=>({type:'alg',label,unit:'',answer:a});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const RR=x=>Math.round(x*10)/10;
const vec=s=>`\\overrightarrow{${s}}`;
// typed answer -> tex: b/2-a -> \frac{1}{2}b - a (letters bold)
const texOf=t=>t.replace(/(\d*)([a-z])\/(\d+)/g,(m,n,v,d)=>`\\frac{${n||1}}{${d}}\\mathbf{${v}}`).replace(/(^|[^{])([a-z])(?![a-z{}])/g,(m,p,v)=>`${p}\\mathbf{${v}}`);
// tex vector -> svg text with bold letters (for the small diagrams)
const svgT=t=>t.replace(/\\frac\{(\d+)\}\{(\d+)\}/g,'$1/$2').replace(/-/g,'−').replace(/\+/g,' + ').replace(/(\S)−/g,'$1 − ').replace(/\\mathbf\{(\w)\}/g,'<tspan font-weight="bold">$1</tspan>');
// p a + q b as tex (fractions allowed), with bold vector letters
function comb(p,q,A,B){const t=(f,v,first)=>{if(f.n===0)return '';const neg=f.n<0,ab={n:Math.abs(f.n),d:f.d};const c=ab.n===1&&ab.d===1?'':ftx(ab);return (neg?'-':first?'':'+')+c+`\\mathbf{${v}}`};
  const s=t(p,A,true)+t(q,B,p.n===0);return s||'\\mathbf{0}'}
// ---------- diagrams ----------
const P0={A:[70,175],B:[330,95],C:[370,240],T:[40,22]};
function arrowMid(a,b,col,lab,off){const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;
  const h=`M${RR(mx+ux*7)} ${RR(my+uy*7)} L${RR(mx-ux*5-uy*6)} ${RR(my-uy*5+ux*6)} L${RR(mx-ux*5+uy*6)} ${RR(my-uy*5-ux*6)}Z`;
  const o=off||14;return `<path d="${h}" fill="${col}"/>`+(lab?`<text x="${RR(mx-uy*o)}" y="${RR(my+ux*o)}" text-anchor="middle" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="17" font-weight="bold" fill="${col}">${lab}</text>`:'')}
function tri(o){const P=Object.assign({},P0),lines=[],marks=[];let s='';
  const L=(a,b,c,w,d)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c||'#1f2a44'}" stroke-width="${w||2}"${d?' stroke-dasharray="6 4"':''}/>`;
  const at=(a,b,t)=>[RR(a[0]+(b[0]-a[0])*t),RR(a[1]+(b[1]-a[1])*t)];
  s+=L(P.A,P.B)+L(P.B,P.C)+L(P.C,P.A);
  if(o.T){s+=L(P.A,P.T)+L(P.T,P.B)}
  const pts={A:P.A,B:P.B,C:P.C};if(o.T)pts.T=P.T;
  if(o.P){const p=at(P.A,P.B,o.P);pts.P=p;if(o.CP)s+=L(P.C,p,o.CP===true?'#1f2a44':o.CP,2)}
  if(o.M){pts[o.M[0]]=at(P.A,P.B,0.5)}
  if(o.D){const d=at(P.C,P.B,o.D);pts.D=d;s+=L(P.A,d,'#1f2a44',2)}
  // the two given vectors, in colour, from C
  s+=L(P.C,P.A,'#1565c0',2.6)+arrowMid(P.C,P.A,'#1565c0',o.va,-16)+L(P.C,P.B,'#c62828',2.6)+arrowMid(P.C,P.B,'#c62828',o.vb,16);
  if(o.T&&o.vt)s+=L(P.A,P.T,'#2e7d32',2.6)+arrowMid(P.A,P.T,'#2e7d32',o.vt,15);
  if(o.hi)o.hi.forEach(([a,b])=>{s+=L(pts[a],pts[b],'#f57c00',4)});
  const off={A:[-14,6],B:[12,-6],C:[12,10],T:[-10,-8],P:[-4,-12],M:[-4,-12],D:[-10,15]};
  Object.entries(pts).forEach(([k,p])=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#111"/><text x="${p[0]+off[k][0]}" y="${p[1]+off[k][1]}" text-anchor="middle" dominant-baseline="middle" font-family="Times New Roman,serif" font-style="italic" font-size="17" fill="#111">${k}</text>`});
  return `<svg width="410" height="${o.T?262:262}" viewBox="0 ${o.T?0:40} 410 ${o.T?262:222}" style="display:block;margin:6px auto;max-width:100%">${s}</svg>`}
// two parallel arrows with labels
function par(l1,l2,k){const s=`<line x1="40" y1="70" x2="170" y2="30" stroke="#1565c0" stroke-width="2.6"/>`+arrowMid([40,70],[170,30],'#1565c0','',0)+
  `<line x1="200" y1="110" x2="${RR(200+130*k)}" y2="${RR(110-40*k)}" stroke="#6a1b9a" stroke-width="2.6"/>`+arrowMid([200,110],[200+130*k,110-40*k],'#6a1b9a','',0)+
  `<text x="105" y="92" text-anchor="middle" font-family="Times New Roman,serif" font-size="17" fill="#1565c0">${l1}</text><text x="${RR(200+65*k-28)}" y="${RR(110-20*k+42)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="17" fill="#6a1b9a">${l2}</text>`;
  return `<svg width="${RR(260+130*k)}" height="160" viewBox="0 0 ${RR(260+130*k)} 160" style="display:block;margin:6px auto;max-width:100%">${s}</svg>`}
const S1='Writing a vector in terms of a and b',S2='Splitting a line in a ratio',S3='Parallel vectors',S4='Using parallel vectors to find m',S5='Exam-style: find m';
function build(D,A,B){const qs=[];const a=`\\mathbf{${A}}`,b=`\\mathbf{${B}}`;
  const give=`$${vec('CA')}=${a}$ and $${vec('CB')}=${b}$`;
  // Set 1: paths (typed as algebra, e.g. b-a)
  D[0].forEach(([kind,n],k)=>{let q,ans,w,o={va:A,vb:B};
    if(kind==='AB'){q=`Write $${vec('AB')}$ in terms of $${a}$ and $${b}$.`;ans=`${B}-${A}`;w=`$${vec('AB')}=${vec('AC')}+${vec('CB')}=-${a}+${b}$<br>So $${vec('AB')}=\\mathbf{${b}-${a}}$`;o.hi=[['A','B']]}
    else if(kind==='BA'){q=`Write $${vec('BA')}$ in terms of $${a}$ and $${b}$.`;ans=`${A}-${B}`;w=`$${vec('BA')}=${vec('BC')}+${vec('CA')}=-${b}+${a}$<br>So $${vec('BA')}=\\mathbf{${a}-${b}}$`;o.hi=[['A','B']]}
    else {q=`$D$ is the point on $CB$ such that $${vec('CD')}=${ftx(fr(n[0],n[1]))}${b}$<br>Write $${vec('AD')}$ in terms of $${a}$ and $${b}$.`;o.D=n[0]/n[1];o.hi=[['A','D']];
      ans=`${n[0]===1?'':n[0]}${B}/${n[1]}-${A}`;w=`$${vec('AD')}=${vec('AC')}+${vec('CD')}=-${a}+${ftx(fr(n[0],n[1]))}${b}$`}
    qs.push(Q(S1,k+1,`${give}<br>`+q+tri(o),[alg(`$${q.match(/overrightarrow\{(\w+)\}\$ in/)[1].replace(/(\w)(\w)/,'\\overrightarrow{$1$2}')}$ =`,ans)],[['M','M1','for a correct path, e.g. via $C$',''],['A','A1',`$${texOf(ans)}$`,'oe']],2,
      w+`<br><span style="color:#666">Type it like ${kind==='AB'?B+'-'+A:kind==='BA'?A+'-'+B:(n[0]===1?'':n[0])+B+'/'+n[1]+'-'+A}</span>`))});
  // Set 2: a point P on AB in a ratio; give p and q
  D[1].forEach(([r,s2,which],k)=>{const t=r/(r+s2);let p,q,w;
    if(which==='AP'){p=fr(-r,r+s2);q=fr(r,r+s2);w=`$${vec('AB')}=-${a}+${b}$<br>$AP$ is $\\frac{${r}}{${r+s2}}$ of $AB$, so $${vec('AP')}=\\frac{${r}}{${r+s2}}(-${a}+${b})=${comb(p,q,A,B)}$`}
    else if(which==='BP'){p=fr(s2,r+s2);q=fr(-s2,r+s2);w=`$${vec('BA')}=${a}-${b}$<br>$BP$ is $\\frac{${s2}}{${r+s2}}$ of $BA$, so $${vec('BP')}=\\frac{${s2}}{${r+s2}}(${a}-${b})=${comb(p,q,A,B)}$`}
    else {p=fr(s2,r+s2);q=fr(r,r+s2);w=`$${vec('CP')}=${vec('CA')}+${vec('AP')}=${a}+\\frac{${r}}{${r+s2}}(-${a}+${b})=${comb(p,q,A,B)}$`}
    qs.push(Q(S2,k+1,`${give}<br>$P$ is the point on $AB$ such that $AP:PB=${r}:${s2}$<br>Write $${vec(which)}$ in the form $p${a}+q${b}$`+tri({va:A,vb:B,P:t,CP:which==='CP',hi:[which==='AP'?['A','P']:which==='BP'?['B','P']:['C','P']]}),
      [frac('$p$ =',p),frac('$q$ =',q)],[['M','M1',`for $${which==='BP'?vec('BA')+'='+a+'-'+b:vec('AB')+'=-'+a+'+'+b}$`,''],['A','A1',`$${comb(p,q,A,B)}$`,'oe']],2,w))});
  // Set 3: parallel vectors, find k. [u = (u1,u2), v = (k?,v2) etc]
  D[2].forEach(([u1,u2,v1,v2,unk],k)=>{let kk,q,w;const ut=comb(fr(u1[0],u1[1]),fr(u2[0],u2[1]),A,B);
    const m=unk==='a'?(v2[0]/v2[1])/(u2[0]/u2[1]):(v1[0]/v1[1])/(u1[0]/u1[1]);
    if(unk==='a'){kk=fr(Math.round(u1[0]*m*u1[1]*1e6)/1e6*1,1);const num=u1[0]*v2[0]*u2[1],den=u1[1]*v2[1]*u2[0];kk=fr(num,den);
      q=`The vectors $${ut}$ and $k${a}${comb(fr(0,1),fr(v2[0],v2[1]),A,B).replace(/^(?!-)/,'+')}$ are parallel.<br>Work out the value of $k$.`;
      w=`Parallel vectors are multiples of each other.<br>The $${b}$ parts: $${ftx(fr(v2[0],v2[1]))}\\div${ftx(fr(u2[0],u2[1]))}=${ftx(fr(v2[0]*u2[1],v2[1]*u2[0]))}$, so the second vector is $${ftx(fr(v2[0]*u2[1],v2[1]*u2[0]))}$ times the first.<br>$k=${ftx(fr(v2[0]*u2[1],v2[1]*u2[0]))}\\times${ftx(fr(u1[0],u1[1]))}=\\mathbf{${ftx(kk)}}$`}
    else{const num=u2[0]*v1[0]*u1[1],den=u2[1]*v1[1]*u1[0];kk=fr(num,den);
      q=`The vectors $${ut}$ and $${ftx(fr(v1[0],v1[1]))==='1'?'':ftx(fr(v1[0],v1[1]))}${a}+k${b}$ are parallel.<br>Work out the value of $k$.`;
      w=`Parallel vectors are multiples of each other.<br>The $${a}$ parts: $${ftx(fr(v1[0],v1[1]))}\\div${ftx(fr(u1[0],u1[1]))}=${ftx(fr(v1[0]*u1[1],v1[1]*u1[0]))}$, so the second vector is $${ftx(fr(v1[0]*u1[1],v1[1]*u1[0]))}$ times the first.<br>$k=${ftx(fr(v1[0]*u1[1],v1[1]*u1[0]))}\\times${ftx(fr(u2[0],u2[1]))}=\\mathbf{${ftx(kk)}}$`}
    const sc=Math.abs(unk==='a'?(v2[0]/v2[1])/(u2[0]/u2[1]):(v1[0]/v1[1])/(u1[0]/u1[1]));
    const v2t=unk==='a'?`k${a}${comb(fr(0,1),fr(v2[0],v2[1]),A,B).replace(/^(?!-)/,'+')}`:`${ftx(fr(v1[0],v1[1]))==='1'?'':ftx(fr(v1[0],v1[1]))}${a}+k${b}`;
    qs.push(Q(S3,k+1,q+par(svgT(ut),svgT(v2t),Math.min(1.6,Math.max(0.5,sc))),[frac('$k$ =',kk)],[['M','M1','for using a scale factor between the vectors','e.g. comparing the coefficients'],['A','A1',`$${ftx(kk)}$`,'oe']],2,w))});
  // Set 4: a + (m+c) b parallel to pa + qb  -> (m+c)/1 = q/p
  D[3].forEach(([c0,cm,p,q],k)=>{// vector: c0 a + (m + cm) b ; parallel to p a + q b
    const ratio=fr(q[0]*p[1]*c0,q[1]*p[0]);const m=fr(ratio.n*1-cm*ratio.d,ratio.d);
    const mterm=cm===0?'m':`(m${cm>0?'+':'-'}${Math.abs(cm)})`;
    const qq=`The vectors $${c0===1?'':c0}${a}+${mterm}${b}$ and $${comb(fr(p[0],p[1]),fr(q[0],q[1]),A,B)}$ are parallel.<br>Work out the value of $m$.`;
    const vt1=`${c0===1?'':c0}${a}+${mterm}${b}`,vt2=comb(fr(p[0],p[1]),fr(q[0],q[1]),A,B);
    const w=`Make the $${a}$ parts match: multiply $${comb(fr(p[0],p[1]),fr(q[0],q[1]),A,B)}$ by $${ftx(fr(c0*p[1],p[0]))}$ to get $${c0===1?'':c0}${a}+${ftx(ratio)}${b}$<br>So $${mterm.replace(/[()]/g,'')}=${ftx(ratio)}$<br>$m=\\mathbf{${ftx(m)}}$`;
    qs.push(Q(S4,k+1,qq+par(svgT(vt1),svgT(vt2),1.2),[frac('$m$ =',m)],[['M','M1','for equating coefficients or using a scale factor',''],['A','A1',`$${ftx(m)}$`,'oe']],2,w))});
  // Set 5: exam-style. AT = m b, AP:PB = r:s, CP parallel to BT -> m = 1 + r/s
  D[4].forEach(([r,s2],k)=>qs.push(exQ(S5,k+1,r,s2,A,B)));
  qs.forEach((q,i)=>q.num=String(i+1));return qs}
function exQ(set,pos,r,s2,A,B){const a=`\\mathbf{${A}}`,b=`\\mathbf{${B}}`,m=fr(r+s2,s2),cp=comb(fr(s2,r+s2),fr(r,r+s2),A,B);
  const q=`The diagram shows triangle $ABC$ and triangle $ABT$.<br>$${vec('CA')}=${a}$, $${vec('CB')}=${b}$, $${vec('AT')}=m${b}$<br>$P$ is the point on $AB$ such that $AP:PB=${r}:${s2}$<br>$CP$ is parallel to $BT$.<br>Use a vector method to find the value of $m$.`+tri({va:A,vb:B,vt:'m'+B,T:true,P:r/(r+s2),CP:true});
  const ms=[['P','P1',`for $${vec('AP')}=\\frac{${r}}{${r+s2}}(${b}-${a})$`,'or $\\overrightarrow{BP}$'],['P','P1',`for $${vec('CP')}=${cp}$`,''],['P','P1',`for $${vec('BT')}=${a}-${b}+m${b}=${a}+(m-1)${b}$`,''],['P','P1',`for equating coefficients, e.g. $m-1=${ftx(fr(r,s2))}$`,''],['A','A1',`$${ftx(m)}$`,'oe']];
  const w=`$${vec('AB')}=${b}-${a}$<br>$${vec('CP')}=${vec('CA')}+${vec('AP')}=${a}+\\frac{${r}}{${r+s2}}(${b}-${a})=${cp}$<br>$${vec('BT')}=${vec('BA')}+${vec('AT')}=${a}-${b}+m${b}=${a}+(m-1)${b}$<br>$CP$ is parallel to $BT$: multiply $${vec('CP')}$ by $${ftx(fr(r+s2,s2))}$ to make the $${a}$ parts match: $${a}+${ftx(fr(r,s2))}${b}$<br>So $m-1=${ftx(fr(r,s2))}$, $m=\\mathbf{${ftx(m)}}$`;
  return Q(set,pos,q,[frac('$m$ =',m)],ms,5,w)}
const main=build([
  [['AB'],['BA'],['AD',[1,2]]],
  [[1,4,'AP'],[1,2,'BP'],[3,1,'CP']],
  [[[2,1],[6,1],[0,1],[9,1],'a'],[[3,1],[-1,1],[12,1],[0,1],'b'],[[4,5],[1,5],[1,1],[0,1],'b']],
  [[1,-1,[2,3],[1,3]],[1,1,[1,4],[3,4]],[2,0,[3,5],[2,5]]],
  [[1,5],[1,3],[2,3]]],'a','b');
const exam={parts:[frac('$m$ =',fr(5,4))],marks:5,
  ms:[['P','P1','for $\\overrightarrow{AP}=\\frac15\\overrightarrow{AB}=\\frac15(\\mathbf{b}-\\mathbf{a})$','or $\\overrightarrow{BP}=\\frac45(\\mathbf{a}-\\mathbf{b})$'],['P','P1','for $\\overrightarrow{CP}=\\frac45\\mathbf{a}+\\frac15\\mathbf{b}$',''],['P','P1','for $\\overrightarrow{BT}=\\mathbf{a}+(m-1)\\mathbf{b}$','or another vector for $\\overrightarrow{AT}$ or $\\overrightarrow{CT}$'],['P','P1','for a suitable equation, e.g. $\\frac45k=1$ and $\\frac15k=m-1$','may be seen as $4(m-1)=1$'],['A','A1','$\\frac54$','oe']],
  workedAnswer:exQ('',1,1,4,'a','b').workedAnswer};
const shadowQs=build([
  [['BA'],['AB'],['AD',[2,3]]],
  [[1,3,'AP'],[2,1,'BP'],[1,1,'CP']],
  [[[3,1],[9,1],[0,1],[6,1],'a'],[[2,1],[-1,1],[10,1],[0,1],'b'],[[2,5],[3,5],[1,1],[0,1],'b']],
  [[1,-1,[3,4],[1,4]],[1,1,[2,5],[3,5]],[3,0,[1,3],[2,3]]],
  [[1,2],[3,5],[3,4]]],'u','v');
const sq=exQ('',1,2,5,'a','b');
const shadowExam={question:sq.question,parts:sq.parts,marks:5,ms:sq.ms,workedAnswer:sq.workedAnswer};
process.stdout.write(JSON.stringify({title:'Vectors: geometric problems',format:'sets3',sets:[S1,S2,S3,S4,S5],qs:main,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
