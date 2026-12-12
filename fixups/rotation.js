// Upgrade: Paper 3F Q20a, rotating a shape about a point. node rotation.js > exam3-q20a-rotation.json
const {grid,pics,num,choice,pt,place,Q,BLUE,pick,cen}=require('./transform-grid.js');
const G={x0:-6,x1:6,y0:-6,y1:6,axes:true,S:17,optS:12};
const z=v=>v===0?0:v;   // no -0
const ROT={cw:(p,c)=>[z(c[0]+(p[1]-c[1])),z(c[1]-(p[0]-c[0]))],acw:(p,c)=>[z(c[0]-(p[1]-c[1])),z(c[1]+(p[0]-c[0]))],half:(p,c)=>[z(2*c[0]-p[0]),z(2*c[1]-p[1])]};
const NAME={cw:'$90°$ clockwise',acw:'$90°$ anticlockwise',half:'$180°$'};
const RULE={cw:'$(x,\\ y)$ becomes $(y,\\ -x)$',acw:'$(x,\\ y)$ becomes $(-y,\\ x)$',half:'$(x,\\ y)$ becomes $(-x,\\ -y)$'};
const rot=(pts,k,c)=>pts.map(p=>ROT[k](p,c||[0,0]));
const O=[0,0];
// more wrong answers: reflected instead of rotated, turned about the wrong point, turned on the spot
const wrongPool=(pts,img)=>{const c=cen(img).map(v=>Math.round(v));return [pts.map(p=>[z(-p[0]),p[1]]),pts.map(p=>[p[0],z(-p[1])]),rot(pts,'cw',[1,0]),rot(pts,'cw',[0,1]),img.map(p=>[2*c[0]-p[0],2*c[1]-p[1]]),img.map(p=>[c[0]+(p[1]-c[1]),c[1]-(p[0]-c[0])])]};
const S1='Rotating a point 90° clockwise',S2='Other turns about the origin',S3='Pick the rotation',S4='Turning about a different point',S5='Exam-style: rotate the triangle';
const tip='Tip: trace the shape, put your pencil on the centre and turn the paper';
function build(D){const qs=[];
 D[0].forEach((p,j)=>{const r=ROT.cw(p,O);qs.push(Q(S1,j+1,grid(G,[],[],[{p,label:'P'},{p:O,fill:'#c62828'}])+`Rotate the point $P$ ${pt(p)} $90°$ clockwise about the origin $(0,\\ 0)$.<br>Write down the coordinates of the new point.`,[num('x =',r[0]),num('y =',r[1])],[['B','B1',pt(r),'']],1,
  `A quarter turn clockwise about $O$: ${RULE.cw}<br>${pt(p)} becomes <b>${pt(r)}</b>`))});
 D[1].forEach(([p,k],j)=>{const r=ROT[k](p,O);qs.push(Q(S2,j+1,grid(G,[],[],[{p,label:'P'},{p:O,fill:'#c62828'}])+`Rotate the point $P$ ${pt(p)} ${NAME[k]} about the origin.<br>Write down the coordinates of the new point.`,[num('x =',r[0]),num('y =',r[1])],[['B','B1',pt(r),'']],1,
  `${NAME[k]} about $O$: ${RULE[k]}<br>${pt(p)} becomes <b>${pt(r)}</b>`))});
 D[2].forEach(([pts,k,pos],j)=>{const img=rot(pts,k),others=pick(G,pts,img,['cw','acw','half'].filter(x=>x!==k).map(x=>rot(pts,x)).concat(wrongPool(pts,img)));
  qs.push(Q(S3,j+1,grid(G,[{pts,label:'A'}],[],[{p:O,fill:'#c62828'}])+`Shape $A$ is rotated ${NAME[k]} about the origin.<br>Which picture shows the rotation (in blue)? Check where each coloured corner lands.`,[choice(pics(G,pts,place(img,others,pos),[],[{p:O,fill:'#c62828'}]),pos)],[['B','B1','correct rotation','']],1,
   `Each corner turns ${NAME[k]} about $O$: ${RULE[k]}<br>${tip}<br>`+grid(Object.assign({},G,{S:12}),[{pts,label:'A'},{pts:img,fill:BLUE,stroke:'#1565c0'}],[],[{p:O,fill:'#c62828'}])))});
 D[3].forEach(([p,k,c],j)=>{const r=ROT[k](p,c),d=[p[0]-c[0],p[1]-c[1]],d2=[r[0]-c[0],r[1]-c[1]];
  qs.push(Q(S4,j+1,grid(G,[],[],[{p,label:'P'},{p:c,label:'C',fill:'#c62828'}])+`Rotate the point $P$ ${pt(p)} ${NAME[k]} about the point $C$ ${pt(c)}.<br>Write down the coordinates of the new point.`,[num('x =',r[0]),num('y =',r[1])],[['M','M1',`for the move from $C$ turned, e.g. ${pt(d)} becomes ${pt(d2)}`,''],['A','A1',pt(r),'']],2,
   `From $C$ to $P$ is $${d[0]}$ across and $${d[1]}$ up<br>Turn that ${NAME[k]}: ${pt(d)} becomes ${pt(d2)} (${RULE[k]})<br>Add it back on to $C$: <b>${pt(r)}</b>`))});
 D[4].forEach(([pts,v,pos],j)=>{const E=exam3(pts,v,pos);qs.push(Q(S5,j+1,E.q,E.parts,E.ms,2,E.w))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
// like the exam: rotate a triangle 90° clockwise about (0, 0); pick the picture and give where one corner goes
function exam3(pts,v,pos){const img=rot(pts,'cw'),r=ROT.cw(pts[v],O),others=pick(G,pts,img,[rot(pts,'acw'),rot(pts,'half'),pts.map(p=>[p[0],z(-p[1])])].concat(wrongPool(pts,img)));
 return {q:grid(G,[{pts,label:'A'}])+`Rotate triangle $\\mathbf{A}$ $90°$ clockwise about $(0,\\ 0)$.<br>Which picture is correct (check each coloured corner)? Then write down where the corner ${pt(pts[v])} ends up.`,
  parts:[choice(pics(G,pts,place(img,others,pos)),pos),num('Corner: x =',r[0]),num('y =',r[1])],ms:[['B','B2','correct rotation',`corner ${pt(pts[v])} goes to ${pt(r)}`],['B','B1','(B1) for a $90°$ clockwise rotation about another point, or $90°$ anticlockwise about $(0,\\ 0)$','']],
  w:`$90°$ clockwise about $(0,\\ 0)$: ${RULE.cw}<br>${pts.map(p=>pt(p)+' → '+pt(ROT.cw(p,O))).join('<br>')}<br>`+grid(Object.assign({},G,{S:12}),[{pts,label:'A'},{pts:img,fill:BLUE,stroke:'#1565c0'}])}}
const qs=build([[[2,5],[-3,4],[4,-1]],[[[3,2],'half'],[[5,1],'acw'],[[-4,3],'half']],
 [[[[1,1],[4,1],[1,3]],'cw',1],[[[2,2],[5,2],[5,4],[2,4]],'half',3],[[[1,1],[1,4],[3,1]],'acw',0]],
 [[[3,2],'cw',[1,1]],[[4,3],'half',[2,0]],[[1,3],'acw',[-1,2]]],
 [[[[2,1],[5,1],[5,3]],2,2],[[[1,3],[1,5],[4,3]],1,0],[[[-4,1],[-1,1],[-1,4]],0,3]]]);
const EX=exam3([[1,2],[3,2],[3,5]],2,1);
const exam={parts:EX.parts,marks:2,ms:EX.ms,workedAnswer:EX.w};
const shadowQs=build([[[4,1],[-2,5],[3,-4]],[[[2,5],'half'],[[4,2],'acw'],[[-1,-5],'half']],
 [[[[1,2],[3,2],[3,5]],'cw',2],[[[1,1],[4,1],[4,2],[1,2]],'half',0],[[[2,1],[2,3],[5,1]],'acw',3]],
 [[[4,1],'cw',[2,2]],[[3,4],'half',[1,1]],[[2,0],'acw',[0,-2]]],
 [[[[1,1],[4,1],[1,4]],1,1],[[[2,2],[5,2],[2,3]],0,3],[[[-5,2],[-2,2],[-2,3]],2,0]]]);
const SX=exam3([[2,1],[2,4],[4,4]],2,3);
const shadowExam={question:SX.q.replace('Which picture is correct (check each coloured corner)? Then write down where the corner $(4,\\ 4)$ ends up.','On the grid, rotate triangle $\\mathbf{A}$ $90°$ clockwise about $(0,\\ 0)$.').replace(/Rotate triangle .*?\$\(0,\\ 0\)\$\.<br>On/,'On'),parts:SX.parts,marks:2,workedAnswer:SX.w};
process.stdout.write(JSON.stringify({title:'Rotation',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
