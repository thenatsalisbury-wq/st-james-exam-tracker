// Upgrade: Paper 2F Q26, column vectors (reading, adding, subtracting). node vectors.js > exam2-q26-vectors.json
const R=x=>Math.round(x*10)/10;
const V=(a,b)=>`\\begin{pmatrix}${a}\\\\${b}\\end{pmatrix}`;
const num=(label,ans)=>({type:'num',label,unit:'',answer:ans,tol:0});
const two=(a,b)=>[num('Top',a),num('Bottom',b)];
// a squared grid with labelled arrows [{from:[x,y], v:[a,b], name}]; y goes up
function grid(arrows,cols,rows){const S=24,W=cols*S+2,H=rows*S+2;let o=`<svg width="${W}" height="${H}" viewBox="-1 -1 ${W} ${H}" style="display:block;margin:0 auto 6px;max-width:100%">`;
 for(let i=0;i<=cols;i++)o+=`<line x1="${i*S}" y1="0" x2="${i*S}" y2="${rows*S}" stroke="#c9d1db" stroke-width="1"/>`;
 for(let j=0;j<=rows;j++)o+=`<line x1="0" y1="${j*S}" x2="${cols*S}" y2="${j*S}" stroke="#c9d1db" stroke-width="1"/>`;
 arrows.forEach(ar=>{const X=x=>x*S,Y=y=>(rows-y)*S,x1=X(ar.from[0]),y1=Y(ar.from[1]),x2=X(ar.from[0]+ar.v[0]),y2=Y(ar.from[1]+ar.v[1]),mx=(x1+x2)/2,my=(y1+y2)/2,ang=Math.atan2(y2-y1,x2-x1);
  const h=(t)=>[mx+8*Math.cos(ang+t),my+8*Math.sin(ang+t)];const p1=h(Math.PI*0.82),p2=h(-Math.PI*0.82);
  o+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#111" stroke-width="2"/><polyline points="${R(p1[0])},${R(p1[1])} ${R(mx)},${R(my)} ${R(p2[0])},${R(p2[1])}" fill="none" stroke="#111" stroke-width="2"/>`;
  const nx=-Math.sin(ang),ny=Math.cos(ang);o+=`<text x="${R(mx+nx*14)}" y="${R(my+ny*14)}" text-anchor="middle" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="17" font-weight="700" stroke="white" stroke-width="3" paint-order="stroke" fill="#111">${ar.name}</text>`});
 return o+'</svg>'}
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const B=s=>`\\mathbf{${s}}`;
const S1='Reading a vector from a grid',S2='Adding column vectors',S3='Subtracting column vectors',S4='Multiples of vectors',S5='From the grid, then combine';
const rd=(v)=>`${Math.abs(v[0])} ${v[0]>=0?'right':'left'}, ${Math.abs(v[1])} ${v[1]>=0?'up':'down'}`;
function build(Vs){const qs=[];
 Vs[0].forEach(([from,v,nm],k)=>qs.push(Q(S1,k+1,grid([{from,v,name:nm}],9,6)+`The grid shows vector $${B(nm)}$<br>Write $${B(nm)}$ as a column vector.`,two(v[0],v[1]),[['B','B1',`$${V(v[0],v[1])}$`,'']],1,
  `Start at the tail, follow the arrow to the head: ${rd(v)}<br>$${B(nm)}=${V(v[0],v[1])}$`)));
 Vs[1].forEach(([a,b],k)=>{const r=[a[0]+b[0],a[1]+b[1]];qs.push(Q(S2,k+1,`$${B('a')}=${V(a[0],a[1])}$ and $${B('b')}=${V(b[0],b[1])}$<br>Work out $${B('a')}+${B('b')}$ as a column vector.`,two(r[0],r[1]),[['M','M1','for one number correct',''],['A','A1',`$${V(r[0],r[1])}$`,'']],2,
  `Add the tops, then add the bottoms<br>$${V(a[0],a[1])}+${V(b[0],b[1])}=${V(a[0]+'+'+(b[0]<0?'('+b[0]+')':b[0]),a[1]+'+'+(b[1]<0?'('+b[1]+')':b[1]))}=\\mathbf{${V(r[0],r[1])}}$`))});
 Vs[2].forEach(([a,b],k)=>{const r=[a[0]-b[0],a[1]-b[1]];qs.push(Q(S3,k+1,`$${B('a')}=${V(a[0],a[1])}$ and $${B('b')}=${V(b[0],b[1])}$<br>Work out $${B('a')}-${B('b')}$ as a column vector.`,two(r[0],r[1]),[['M','M1','for one number correct',''],['A','A1',`$${V(r[0],r[1])}$`,'']],2,
  `Take away the tops, then the bottoms (careful with negatives)<br>$${V(a[0]+'-'+(b[0]<0?'('+b[0]+')':b[0]),a[1]+'-'+(b[1]<0?'('+b[1]+')':b[1]))}=\\mathbf{${V(r[0],r[1])}}$`))});
 Vs[3].forEach(([p,a,q,b,tex],k)=>{const r=[p*a[0]+q*b[0],p*a[1]+q*b[1]];qs.push(Q(S4,k+1,`$${B('a')}=${V(a[0],a[1])}$${q?` and $${B('b')}=${V(b[0],b[1])}$`:''}<br>Work out $${tex}$ as a column vector.`,two(r[0],r[1]),[['M','M1',p!==1?`for $${V(p*a[0],p*a[1])}$`:`for $${V(q*b[0],q*b[1])}$`,''],['A','A1',`$${V(r[0],r[1])}$`,'']],2,
  `${p!==1?`$${p}${B('a')}=${V(p*a[0],p*a[1])}$ (multiply both numbers by $${p}$)<br>`:''}${q&&q!==1?`$${q}${B('b')}=${V(q*b[0],q*b[1])}$<br>`:''}$${tex}=\\mathbf{${V(r[0],r[1])}}$`))});
 Vs[4].forEach(([fa,a,fb,b,op],k)=>{const r=op==='a+b'?[a[0]+b[0],a[1]+b[1]]:op==='b-a'?[b[0]-a[0],b[1]-a[1]]:[a[0]-b[0],a[1]-b[1]];const tex=op.split('').map(c=>c==='a'||c==='b'?B(c):c).join('');
  qs.push(Q(S5,k+1,grid([{from:fa,v:a,name:'a'},{from:fb,v:b,name:'b'}],12,9)+`The grid shows vector $${B('a')}$ and vector $${B('b')}$<br>Work out $${tex}$. Give your answer as a column vector.`,two(r[0],r[1]),
  [['M','M1',`for $${B('a')}=${V(a[0],a[1])}$ or $${B('b')}=${V(b[0],b[1])}$`,''],['A','A1',`$${V(r[0],r[1])}$`,'']],2,
  `$${B('a')}=${V(a[0],a[1])}$ (${rd(a)}), $${B('b')}=${V(b[0],b[1])}$ (${rd(b)})<br>$${tex}=\\mathbf{${V(r[0],r[1])}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([
 [[[1,1],[3,2],'p'],[[1,5],[4,-3],'q'],[[7,1],[-5,4],'r']],
 [[[3,2],[1,4]],[[5,-1],[-2,3]],[[-4,2],[1,-5]]],
 [[[6,4],[2,1]],[[3,-2],[5,1]],[[-1,4],[-3,-2]]],
 [[3,[2,-1],0,[0,0],`3${B('a')}`],[2,[1,3],1,[4,-2],`2${B('a')}+${B('b')}`],[1,[5,1],-2,[2,-1],`${B('a')}-2${B('b')}`]],
 [[[1,7],[3,-2],[1,1],[5,2],'a+b'],[[1,8],[2,-4],[1,1],[3,2],'b-a'],[[1,2],[4,3],[1,8],[3,-2],'a-b']]]);
const exam={parts:two(2,4),marks:2,ms:[['M','M1','for $\\mathbf{a}=\\begin{pmatrix}2\\\\-3\\end{pmatrix}$ or $\\mathbf{b}=\\begin{pmatrix}4\\\\1\\end{pmatrix}$','or one number correct'],['A','A1','$\\begin{pmatrix}2\\\\4\\end{pmatrix}$','']],
 workedAnswer:'$\\mathbf{a}=\\begin{pmatrix}2\\\\-3\\end{pmatrix}$ (2 right, 3 down), $\\mathbf{b}=\\begin{pmatrix}4\\\\1\\end{pmatrix}$ (4 right, 1 up)<br>$\\mathbf{b}-\\mathbf{a}=\\begin{pmatrix}4-2\\\\1-(-3)\\end{pmatrix}=\\mathbf{\\begin{pmatrix}2\\\\4\\end{pmatrix}}$'};
const shadowQs=build([
 [[[1,1],[4,3],'p'],[[1,5],[3,-4],'q'],[[7,2],[-4,3],'r']],
 [[[2,5],[3,1]],[[4,-3],[-1,2]],[[-2,3],[-3,-4]]],
 [[[7,5],[3,2]],[[2,-1],[4,3]],[[-2,5],[-4,-1]]],
 [[4,[1,-2],0,[0,0],`4${B('a')}`],[3,[2,1],1,[-1,3],`3${B('a')}+${B('b')}`],[1,[6,2],-3,[1,-1],`${B('a')}-3${B('b')}`]],
 [[[1,8],[4,-3],[1,1],[3,1],'a+b'],[[1,7],[3,-2],[1,2],[5,1],'b-a'],[[1,3],[2,4],[1,8],[4,-2],'a-b']]]);
const shadowExam={question:grid([{from:[1,8],v:[3,-2],name:'a'},{from:[1,2],v:[5,3],name:'b'}],12,9)+'The grid shows vector $\\mathbf{a}$ and vector $\\mathbf{b}$<br>Work out $\\mathbf{b}-\\mathbf{a}$<br>Give your answer as a column vector.',parts:two(2,5),marks:2,
 workedAnswer:'$\\mathbf{a}=\\begin{pmatrix}3\\\\-2\\end{pmatrix}$, $\\mathbf{b}=\\begin{pmatrix}5\\\\3\\end{pmatrix}$<br>$\\mathbf{b}-\\mathbf{a}=\\mathbf{\\begin{pmatrix}2\\\\5\\end{pmatrix}}$'};
process.stdout.write(JSON.stringify({title:'Column vectors',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
