// Upgrade: Paper 1H Q12, regions from linear inequalities. node region-inequalities.js > exam4-q12-regions.json
const RR=x=>Math.round(x*10)/10;
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
// an inequality: tex, and the side kept: p*x + q*y + r > 0 (strict: dashed line)
const I=(tex,p,q,r,strict)=>({tex,p,q,r,strict:strict!==false});
const flip=i=>({tex:i.tex.replace(/\\lt/g,'#').replace(/\\gt/g,'\\lt').replace(/#/g,'\\gt'),p:-i.p,q:-i.q,r:-i.r,strict:i.strict});
const val=(i,x,y)=>i.p*x+i.q*y+i.r;
// keep the part of a polygon on the kept side of an inequality (Sutherland–Hodgman)
function clip(poly,i){const out=[];for(let k=0;k<poly.length;k++){const A=poly[k],B=poly[(k+1)%poly.length],a=val(i,...A),b=val(i,...B);
  if(a>=0)out.push(A);if((a>=0)!==(b>=0)){const t=a/(a-b);out.push([A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])])}}return out}
const areaOf=P=>Math.abs(P.reduce((s,p,k)=>{const q=P[(k+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0))/2;
// the grid: x from x0 to x1, y from y0 to y1, s pixels per unit
function grid(o){const {x0,x1,y0,y1}=o,s=o.s||20,pad=26,W=(x1-x0)*s+pad*2,H=(y1-y0)*s+pad*2,X=x=>RR(pad+(x-x0)*s),Y=y=>RR(pad+(y1-y)*s);
  let g='';const rect=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
  for(let x=x0;x<=x1;x++)g+=`<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="#c9ced6" stroke-width="1"/>`;
  for(let y=y0;y<=y1;y++)g+=`<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="#c9ced6" stroke-width="1"/>`;
  if(o.region){let P=rect;o.region.forEach(i=>{P=clip(P,i)});if(P.length>2){g+=`<polygon points="${P.map(p=>X(p[0])+','+Y(p[1])).join(' ')}" fill="#9ec5f0" fill-opacity=".6"/>`;
    const cx=P.reduce((a,p)=>a+p[0],0)/P.length,cy=P.reduce((a,p)=>a+p[1],0)/P.length;g+=`<text x="${X(cx)}" y="${Y(cy)}" text-anchor="middle" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="${Math.max(15,s*0.9)}" font-weight="bold" fill="#0d3c75">R</text>`}}
  const t=(x,y,v,a,sz)=>`<text x="${x}" y="${y}" text-anchor="${a||'middle'}" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="${sz||Math.min(13,s*0.62)}" fill="#111" stroke="#fff" stroke-width="3" paint-order="stroke">${v}</text>`;
  g+=`<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1)+12}" y2="${Y(0)}" stroke="#111" stroke-width="1.8"/><line x1="${X(0)}" y1="${Y(y0)}" x2="${X(0)}" y2="${Y(y1)-12}" stroke="#111" stroke-width="1.8"/>`;
  g+=t(X(x1)+18,Y(0),'<tspan font-style="italic">x</tspan>')+t(X(0),Y(y1)-18,'<tspan font-style="italic">y</tspan>');
  const step=o.step||1;
  for(let x=x0;x<=x1;x+=step)if(x)g+=t(X(x),Y(0)+11,x<0?'−'+(-x):x);for(let y=y0;y<=y1;y+=step)if(y)g+=t(X(0)-5,Y(y),y<0?'−'+(-y):y,'end');g+=t(X(0)-3,Y(0)+11,'O','end');
  // boundary lines across the grid (dashed for < and >)
  (o.lines||[]).forEach(i=>{const pts=[];[[x0,null],[x1,null],[null,y0],[null,y1]].forEach(([fx,fy])=>{if(fx!==null&&i.q!==0){const y=-(i.p*fx+i.r)/i.q;if(y>=y0-1e-9&&y<=y1+1e-9)pts.push([fx,y])}if(fy!==null&&i.p!==0){const x=-(i.q*fy+i.r)/i.p;if(x>=x0-1e-9&&x<=x1+1e-9)pts.push([x,fy])}});
    if(pts.length<2)return;pts.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const A=pts[0],B=pts[pts.length-1];
    g+=`<line x1="${X(A[0])}" y1="${Y(A[1])}" x2="${X(B[0])}" y2="${Y(B[1])}" stroke="#1f2a44" stroke-width="2.2"${i.strict?' stroke-dasharray="7 5"':''}/>`});
  (o.points||[]).forEach(([x,y,lab,c])=>{g+=`<circle cx="${X(x)}" cy="${Y(y)}" r="4.5" fill="${c||'#d32f2f'}"/>`+(lab?`<text x="${X(x)+7}" y="${Y(y)-8}" font-family="Arial,sans-serif" font-size="14" font-weight="bold" fill="${c||'#d32f2f'}" stroke="#fff" stroke-width="3.5" paint-order="stroke">${lab}</text>`:'')});
  return `<svg width="${W+14}" height="${H+6}" viewBox="0 0 ${W+14} ${H+6}" style="display:block;margin:6px auto;max-width:100%">${g}</svg>`}
const G={x0:-2,x1:8,y0:-4,y1:6,s:25};
const S1='Drawing the boundary lines',S2='Which side of the line?',S3='Which inequality is shaded?',S4='Points inside a region',S5='Exam-style: which grid shows the region?';
// put the right answer at position pos among the options
const place=(opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return o};
function build(D){const qs=[];
  // Set 1: where a line crosses the axes. [line tex, line as inequality form, y-intercept, x-intercept]
  D[0].forEach(([tex,ln,yi,xi],k)=>qs.push(Q(S1,k+1,`To draw the line $${tex}$ you need two points on it.<br>Work out where it crosses each axis.`+grid(Object.assign({},G,{lines:[ln],points:[[0,yi,'(0, ?)','#1565c0'],[xi,0,'(?, 0)','#1565c0']]})),
    [num('crosses the $y$-axis at $y$ =',yi),num('crosses the $x$-axis at $x$ =',xi)],[['B','B1',`$y=${yi}$ (put $x=0$)`,''],['B','B1',`$x=${xi}$ (put $y=0$)`,'']],2,
    `Put $x=0$: $${tex.replace(/x/g,'(0)')}$ gives $y=${yi}$<br>Put $y=0$: $${tex.replace(/y/g,'(0)')}$ gives $x=${xi}$<br>So the line goes through $(0,\\,${yi})$ and $(${xi},\\,0)$`)));
  // Set 2: which point satisfies the inequality (points plotted)
  D[1].forEach(([ineq,pts,ok],k)=>{const labs='ABCD';const sat=pts.filter(p=>val(ineq,p[0],p[1])>1e-9);if(sat.length!==1||val(ineq,...pts[ok])<=1e-9)throw new Error('S2 needs exactly one point: '+ineq.tex);
    const pos=(k+1)%4,order=place([ok].concat([0,1,2,3].filter(j=>j!==ok)),pos);
    qs.push(Q(S2,k+1,`The line on the grid is the boundary of $${ineq.tex}$<br>Which of the points A, B, C, D satisfies $${ineq.tex}$?`+grid(Object.assign({},G,{lines:[ineq],points:pts.map((p,j)=>[p[0],p[1],labs[j]])})),
      [{type:'choice',label:'Which point? Look at each, then choose',options:order.map(j=>`${labs[j]} $(${pts[j][0]},\\,${pts[j][1]})$`),answer:pos}],
      [['M','M1','for substituting a point into the inequality',''],['A','A1',`${labs[ok]} $(${pts[ok][0]},\\,${pts[ok][1]})$`,'']],2,
      pts.map((p,j)=>`${labs[j]} $(${p[0]},\\,${p[1]})$: ${j===ok?'✓ true':'✗ not true'+(Math.abs(val(ineq,p[0],p[1]))<1e-9?' (it is ON the line, and $\\lt$ / $\\gt$ do not include the line)':'')}`).join('<br>')+`<br>So the answer is <b>${labs[ok]}</b>`))});
  // Set 3: which inequality is shaded
  D[2].forEach(([right,wrongs],k)=>{const pos=(k+2)%4;
    qs.push(Q(S3,k+1,`The region R is shaded. The line is dashed.<br>Which inequality describes R?`+grid(Object.assign({},G,{lines:[right],region:[right]})),
      [{type:'choice',label:'Which inequality? Look at each, then choose',options:place([right.tex].concat(wrongs),pos).map(t=>`$${t}$`),answer:pos}],
      [['B','B1','for the correct line',''],['B','B1',`$${right.tex}$`,'']],2,
      `The line is $${right.tex.replace(/\\[lg]t/,'=')}$. It is dashed, so the inequality is $\\lt$ or $\\gt$ (not $\\le$ or $\\ge$).<br>Test a point in R, then pick the sign that makes it true: <b>$${right.tex}$</b>`))});
  // Set 4: count integer points strictly inside R
  D[3].forEach((ins,k)=>{const P=[];for(let x=G.x0;x<=G.x1;x++)for(let y=G.y0;y<=G.y1;y++)if(ins.every(i=>val(i,x,y)>1e-9))P.push([x,y]);
    qs.push(Q(S4,k+1,`The region R satisfies all of these inequalities:<br>${ins.map(i=>`$${i.tex}$`).join('&nbsp;&nbsp;&nbsp;&nbsp;')}<br>How many points with whole-number coordinates are inside R? (Points on a dashed line do not count.)`+grid(Object.assign({},G,{lines:ins,region:ins})),
      [num('number of points =',P.length)],[['M','M1','for at least two correct points identified',''],['A','A1',`$${P.length}$`,'']],2,
      `The points inside R are<br>${P.map(p=>`$(${p[0]},\\,${p[1]})$`).join(', ')}<br>That is <b>${P.length}</b> points. Points on the dashed lines are not counted.`))});
  // Set 5: which grid shows the region (one correct, the others flip one inequality or use a wrong line)
  D[4].forEach(([ins,wrongLine],k)=>qs.push(Q(S5,k+1,`Which grid shows the region R that satisfies all of these inequalities?<br>${ins.map(i=>`$${i.tex}$`).join('&nbsp;&nbsp;&nbsp;&nbsp;')}`,[pickGrid(ins,wrongLine,(k+3)%4,G)],
    [['M','M1','for two of the lines correct',''],['M','M1','for all three lines correct',''],['A','A1','for the correct region','']],3,regionWork(ins))));
  qs.forEach((q,i)=>q.num=String(i+1));return qs}
function regionWork(ins){return `Draw each line (dashed, because each sign is $\\lt$ or $\\gt$):<br>`+ins.map(i=>`$${i.tex.replace(/\\[lg]t/,'=')}$`).join(', ')+`<br>Then use a test point such as $(0,\\,0)$ to choose the correct side of each line. R is where all three are true.`}
// options: the right region, two with one inequality flipped, one with a wrong line
function pickGrid(ins,wrongLine,pos,g){const o=Object.assign({},g,{s:g.s===25?19:(g.s||17)});
  const variants=[ins,[flip(ins[0]),ins[1],ins[2]],[ins[0],flip(ins[1]),ins[2]],[ins[0],ins[1],flip(ins[2])],[wrongLine,ins[1],ins[2]]];
  const rect=[[g.x0,g.y0],[g.x1,g.y0],[g.x1,g.y1],[g.x0,g.y1]];
  const shape=v=>{let P=rect;v.forEach(i=>{P=clip(P,i)});return P};
  const key=v=>{const P=shape(v);return areaOf(P).toFixed(2)+'|'+P.map(p=>p.map(z=>z.toFixed(1)).join(',')).sort().join(';')};
  const good=[ins];const seen=new Set([key(ins)]);
  [variants[4],variants[1],variants[2],variants[3]].forEach(v=>{if(good.length<4&&areaOf(shape(v))>1.5&&!seen.has(key(v))){seen.add(key(v));good.push(v)}});
  if(good.length<4)throw new Error('not enough distinct options');
  // the correct region must be the only one where all three inequalities hold
  if(areaOf(shape(ins))<1)throw new Error('empty region');
  const opts=good.map(v=>grid(Object.assign({},o,{lines:v,region:v})));
  return {type:'choice',label:'Which grid? Look at each, then choose',options:place(opts,pos),answer:pos}}
const L=(tex,p,q,r)=>I(tex,p,q,r,false);   // solid line: just the line itself
const main=build([
  [['y=2x-4',L('',2,-1,-4),-4,2],['x+2y=6',L('',1,2,-6),3,6],['3x+2y=12',L('',3,2,-12),6,4]],
  [[I('y\\lt 2x-4',2,-1,-4),[[1,1],[4,1],[0,-2],[2,3]],1],[I('x+y\\gt 5',1,1,-5),[[1,2],[2,3],[4,3],[0,4]],2],[I('2y+x\\lt 2',-1,-2,2),[[2,1],[-1,2],[4,-1],[1,0]],3]],
  [[I('y\\lt x+1',1,-1,1),['y\\gt x+1','y\\lt x-1','x\\lt 1']],[I('x\\gt 3',1,0,-3),['x\\lt 3','y\\gt 3','y\\lt 3']],[I('x+y\\gt 4',1,1,-4),['x+y\\lt 4','x-y\\gt 4','y\\gt 4']]],
  [[I('x\\gt 0',1,0,0),I('y\\gt 0',0,1,0),I('x+y\\lt 4',-1,-1,4)],[I('y\\gt 1',0,1,-1),I('x\\lt 6',-1,0,6),I('y\\lt x',1,-1,0)],[I('y\\gt -2',0,1,2),I('y\\lt 2x',2,-1,0),I('x+y\\lt 4',-1,-1,4)]],
  [[[I('y\\gt 1',0,1,-1),I('x\\lt 4',-1,0,4),I('y\\lt x+2',1,-1,2)],I('y\\lt x-2',1,-1,-2)],
   [[I('y\\lt 2x',2,-1,0),I('x+y\\lt 6',-1,-1,6),I('y\\gt 0',0,1,0)],I('y\\lt x',1,-1,0)],
   [[I('y\\gt x-3',-1,1,3),I('2y+x\\lt 8',-1,-2,8),I('x\\gt 0',1,0,0)],I('y\\gt x+3',-1,1,-3)]]]);
const EG={x0:-2,x1:12,y0:-6,y1:6,s:15,step:2};
const exIns=[I('y\\lt 2x-4',2,-1,-4),I('2y+x\\lt 2',-1,-2,2),I('y\\gt -4',0,1,4)];
const exam={parts:[pickGrid(exIns,I('y\\lt 2x+4',2,-1,4),2,EG)],marks:3,
  ms:[['M','M1','for two of the lines $y=2x-4$, $2y+x=2$, $y=-4$ correctly drawn','accept full or broken lines'],['M','M1','for all three correct lines drawn',''],['A','A1','for a fully correct region indicated with all lines correct','region can be shown by shading in or out; the letter R is needed if the region is not otherwise clear']],
  workedAnswer:`$y=2x-4$ goes through $(0,\\,-4)$ and $(2,\\,0)$<br>$2y+x=2$ goes through $(0,\\,1)$ and $(2,\\,0)$<br>$y=-4$ is a horizontal line<br>Test $(0,\\,0)$: $0\\lt -4$ is false, so R is on the other side of $y=2x-4$ from $(0,\\,0)$; $0\\lt 2$ is true, so R is on the same side of $2y+x=2$ as $(0,\\,0)$<br>R is the triangle with corners $(2,\\,0)$, $(0,\\,-4)$ and $(10,\\,-4)$`};
const shadowQs=build([
  [['y=3x-6',L('',3,-1,-6),-6,2],['x+3y=6',L('',1,3,-6),2,6],['2x+y=8',L('',2,1,-8),8,4]],
  [[I('y\\lt x-2',1,-1,-2),[[1,0],[0,3],[5,1],[3,4]],2],[I('2x+y\\gt 6',2,1,-6),[[1,2],[2,2],[-1,5],[3,1]],3],[I('y+x\\lt 3',-1,-1,3),[[2,1],[0,2],[3,3],[4,0]],1]],
  [[I('y\\gt 2x',-2,1,0),['y\\lt 2x','y\\gt 2','x\\gt 2']],[I('y\\lt 2',0,-1,2),['y\\gt 2','x\\lt 2','x\\gt 2']],[I('x+y\\lt 5',-1,-1,5),['x+y\\gt 5','y-x\\lt 5','x\\lt 5']]],
  [[I('x\\gt 1',1,0,-1),I('y\\gt 0',0,1,0),I('x+y\\lt 5',-1,-1,5)],[I('y\\gt 0',0,1,0),I('x\\lt 5',-1,0,5),I('y\\lt x',1,-1,0)],[I('y\\gt -1',0,1,1),I('y\\lt x',1,-1,0),I('x+y\\lt 5',-1,-1,5)]],
  [[[I('y\\gt 0',0,1,0),I('x\\lt 5',-1,0,5),I('y\\lt x+1',1,-1,1)],I('y\\lt x-1',1,-1,-1)],
   [[I('y\\lt 3x',3,-1,0),I('x+y\\lt 4',-1,-1,4),I('y\\gt 0',0,1,0)],I('y\\lt x',1,-1,0)],
   [[I('y\\gt x-4',-1,1,4),I('x+2y\\lt 6',-1,-2,6),I('x\\gt 1',1,0,-1)],I('y\\gt x+4',-1,1,-4)]]]);
const sIns=[I('y\\lt x-3',1,-1,-3),I('x+y\\lt 5',-1,-1,5),I('y\\gt -3',0,1,3)];
const shadowExam={question:`On the grid, show by shading the region that satisfies all of these inequalities.<br>${sIns.map(i=>`$${i.tex}$`).join('&nbsp;&nbsp;&nbsp;&nbsp;')}<br>Label the region R.`,parts:[pickGrid(sIns,I('y\\lt x+3',1,-1,3),1,EG)],marks:3,ms:exam.ms,
  workedAnswer:`$y=x-3$ goes through $(0,\\,-3)$ and $(3,\\,0)$<br>$x+y=5$ goes through $(0,\\,5)$ and $(5,\\,0)$<br>$y=-3$ is a horizontal line<br>R is the triangle with corners $(4,\\,1)$, $(0,\\,-3)$ and $(8,\\,-3)$`};
process.stdout.write(JSON.stringify({title:'Regions from inequalities',format:'sets3',sets:[S1,S2,S3,S4,S5],qs:main,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
