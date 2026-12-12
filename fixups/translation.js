// Upgrade: Paper 3F Q20b, describing a translation. node translation.js > exam3-q20b-translation.json
const R=x=>Math.round(x*10)/10;
const vec=(a,b)=>`\\begin{pmatrix}${a}\\\\${b}\\end{pmatrix}`;
const T=(x,y,t,a,sz,fill)=>`<text x="${R(x)}" y="${R(y)}" text-anchor="${a||'middle'}" dominant-baseline="middle" font-family="Outfit,sans-serif" font-size="${sz||11}" font-weight="600" stroke="white" stroke-width="3" paint-order="stroke" fill="${fill||'#222'}">${t}</text>`;
// coordinate grid from -n to n with shapes [{pts:[[x,y]..], label, fill}]
function grid(shapes,n){n=n||6;const S=17,W=(2*n+2)*S,H=W,cx=W/2,cy=H/2,X=x=>cx+x*S,Y=y=>cy-y*S;
 let o=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;margin:0 auto 6px;max-width:100%">`;
 for(let i=-n;i<=n;i++){o+=`<line x1="${X(i)}" y1="${Y(-n)}" x2="${X(i)}" y2="${Y(n)}" stroke="#d5dbe3" stroke-width="1"/><line x1="${X(-n)}" y1="${Y(i)}" x2="${X(n)}" y2="${Y(i)}" stroke="#d5dbe3" stroke-width="1"/>`}
 o+=`<line x1="${X(-n)-6}" y1="${cy}" x2="${X(n)+8}" y2="${cy}" stroke="#333" stroke-width="1.6"/><line x1="${cx}" y1="${Y(-n)+6}" x2="${cx}" y2="${Y(n)-8}" stroke="#333" stroke-width="1.6"/>`;
 for(let i=-n;i<=n;i+=2){if(i){o+=T(X(i),cy+10,i,'middle',9,'#555');o+=T(cx-9,Y(i),i,'end',9,'#555')}}
 o+=T(X(n)+10,cy,'x','start',12)+T(cx,Y(n)-12,'y','middle',12)+T(cx-7,cy+10,'O','end',9,'#555');
 shapes.forEach(s=>{o+=`<polygon points="${s.pts.map(p=>X(p[0])+','+Y(p[1])).join(' ')}" fill="${s.fill||'rgba(120,140,170,.28)'}" stroke="#222" stroke-width="1.6" stroke-linejoin="round"/>`;
  if(s.label){const c=s.pts.reduce((a,p)=>[a[0]+p[0]/s.pts.length,a[1]+p[1]/s.pts.length],[0,0]);o+=T(X(c[0]),Y(c[1]),s.label,'middle',13)}
  if(s.dot)o+=`<circle cx="${X(s.pts[0][0])}" cy="${Y(s.pts[0][1])}" r="3.5" fill="#222"/>`+T(X(s.pts[0][0])+6,Y(s.pts[0][1])-9,s.dot,'start',12)});
 return o+'</svg>'}
const move=(pts,a,b)=>pts.map(p=>[p[0]+a,p[1]+b]);
const num=(label,ans)=>({type:'num',label,unit:'',answer:ans,tol:0});
const TYPES=['Reflection','Rotation','Translation','Enlargement'];
const choice=(ans,label)=>({type:'choice',label:label||'Which transformation?',options:TYPES,answer:TYPES.indexOf(ans)});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const words=(a,b)=>[a?`$${Math.abs(a)}$ ${a>0?'right':'left'}`:'',b?`$${Math.abs(b)}$ ${b>0?'up':'down'}`:''].filter(Boolean).join(' and ');
const S1='Moves as a column vector',S2='The vector from one point to another',S3='Translating a point',S4='Which transformation is it?',S5='Describe fully: translation';
function build(V){const qs=[];
 V[0].forEach(([a,b],k)=>qs.push(Q(S1,k+1,`A shape moves ${words(a,b)}.<br>Write this as a column vector.`,[num('Top (across)',a),num('Bottom (up/down)',b)],
  [['B','B1',`$${vec(a,b)}$`,'cao']],1,`${words(a,b)}: $\\mathbf{${vec(a,b)}}$`)));
 V[1].forEach(([P,Qp],k)=>{const a=Qp[0]-P[0],b=Qp[1]-P[1];qs.push(Q(S2,k+1,grid([{pts:[P],dot:'P'},{pts:[Qp],dot:'Q'}],6)+`$P$ is the point $(${P[0]},\\ ${P[1]})$ and $Q$ is the point $(${Qp[0]},\\ ${Qp[1]})$<br>Write down the column vector that moves $P$ to $Q$.`,[num('Top (across)',a),num('Bottom (up/down)',b)],
  [['B','B1',`$${vec(a,b)}$`,'cao']],1,`Across: $${Qp[0]}-(${P[0]})=${a}$<br>Up/down: $${Qp[1]}-(${P[1]})=${b}$<br>Vector $\\mathbf{${vec(a,b)}}$`))});
 V[2].forEach(([P,a,b],k)=>{const x=P[0]+a,y=P[1]+b;qs.push(Q(S3,k+1,`The point $(${P[0]},\\ ${P[1]})$ is translated by the vector $${vec(a,b)}$<br>Write down the coordinates of the new point.`,[num('x =',x),num('y =',y)],
  [['B','B1',`$(${x},\\ ${y})$`,'cao']],1,`Add the top number to $x$: $${P[0]}+(${a})=${x}$<br>Add the bottom number to $y$: $${P[1]}+(${b})=${y}$<br>New point $\\mathbf{(${x},\\ ${y})}$`))});
 V[3].forEach(([A,B,kind,why],k)=>qs.push(Q(S4,k+1,grid([{pts:A,label:'A'},{pts:B,label:'B'}],6)+`Which single transformation maps shape $A$ onto shape $B$?`,[choice(kind)],
  [['B','B1',kind,'']],1,why)));
 V[4].forEach(([A,a,b],k)=>qs.push(Q(S5,k+1,grid([{pts:A,label:'A'},{pts:move(A,a,b),label:'B'}],6)+`Describe fully the single transformation that maps shape $A$ onto shape $B$.`,[choice('Translation','Transformation'),num('Vector: top',a),num('Vector: bottom',b)],
  [['B','B1','Translation',''],['B','B1',`by $${vec(a,b)}$`,'']],2,`$B$ is the same way up and the same size, so it is a <b>translation</b><br>Pick one corner: it moves ${words(a,b)}<br><b>Translation by</b> $\\mathbf{${vec(a,b)}}$`)));
 qs.forEach((q,k)=>q.num=k+1);return qs}
const tri=[[1,1],[3,1],[1,4]],flag=[[0,0],[2,0],[2,1],[1,1],[1,3],[0,3]],L=[[1,1],[2,1],[2,3],[4,3],[4,4],[1,4]];
const qs=build([
 [[3,-2],[-4,1],[-5,-3]],
 [[[1,2],[4,5]],[[2,4],[-1,1]],[[-3,3],[2,-2]]],
 [[[2,3],4,-1],[[-1,4],-3,-5],[[5,-2],-6,3]],
 [[move(tri,-5,0),move(tri,1,-5),'Translation','Same way up, same size, just moved: a <b>translation</b>'],
  [move(tri,1,0),[[-2,1],[-4,1],[-2,4]],'Reflection','$B$ is a mirror image of $A$ in the $y$-axis: a <b>reflection</b>'],
  [move(tri,0,0),[[-1,-1],[-3,-1],[-1,-4]],'Rotation','$B$ is $A$ turned upside down ($180°$ about $O$): a <b>rotation</b>']],
 [[move(tri,0,1),-4,-5],[move(L,-5,0),6,-5],[move(flag,1,-5),-4,7]]]);
const exam={parts:[choice('Translation','Transformation'),num('Vector: top',-5),num('Vector: bottom',-6)],marks:2,
 ms:[['B','B1','Translation',''],['B','B1','by $\\begin{pmatrix}-5\\\\-6\\end{pmatrix}$','']],
 workedAnswer:'$B$ is the same way up and the same size as $A$, so it is a <b>translation</b><br>The corner $(1,\\ 2)$ moves to $(-4,\\ -4)$: $5$ left and $6$ down<br><b>Translation by</b> $\\mathbf{\\begin{pmatrix}-5\\\\-6\\end{pmatrix}}$'};
const shadowQs=build([
 [[2,5],[-3,-1],[-6,4]],
 [[[2,1],[5,3]],[[3,5],[-2,2]],[[-4,2],[1,-3]]],
 [[[1,4],3,-2],[[-2,3],-4,-6],[[4,-3],-5,5]],
 [[move(tri,1,-5),move(tri,-5,1),'Translation','Same way up, same size, just moved: a <b>translation</b>'],
  [move(tri,0,1),[[1,-2],[3,-2],[1,-5]],'Reflection','$B$ is a mirror image of $A$ in the $x$-axis: a <b>reflection</b>'],
  [move(tri,1,0),[[-2,-1],[-4,-1],[-2,-4]],'Rotation','$B$ is $A$ turned upside down ($180°$ about $O$): a <b>rotation</b>']],
 [[move(tri,1,0),-6,-5],[move(L,-5,-5),5,6],[move(flag,-5,1),6,-6]]]);
const sA=move(tri,0,1),shadowExam={question:grid([{pts:sA,label:'A'},{pts:move(sA,-6,-6),label:'B'}],6)+'Describe fully the single transformation that maps triangle $A$ onto triangle $B$.',parts:[choice('Translation','Transformation'),num('Vector: top',-6),num('Vector: bottom',-6)],marks:2,
 workedAnswer:'Same way up, same size: <b>translation</b>, $6$ left and $6$ down, so by $\\mathbf{\\begin{pmatrix}-6\\\\-6\\end{pmatrix}}$'};
process.stdout.write(JSON.stringify({title:'Describing a translation',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
