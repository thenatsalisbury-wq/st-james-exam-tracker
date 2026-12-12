// Upgrade: Paper 2F Q13b, reflecting a shape in a mirror line. node reflection.js > exam2-q13b-reflection.json
const {grid,pics,num,choice,pt,cen,place,Q,BLUE,pick}=require('./transform-grid.js');
const G={x0:-6,x1:6,y0:-6,y1:6,axes:true,S:17,optS:12};
// mirror lines: key -> {f: reflect a point, draw: [a,b], name}
const L={
 'x=0':{f:p=>[-p[0],p[1]],a:[0,-6],b:[0,6],name:'the $y$-axis'},'y=0':{f:p=>[p[0],-p[1]],a:[-6,0],b:[6,0],name:'the $x$-axis'},
 'x=1':{f:p=>[2-p[0],p[1]],a:[1,-6],b:[1,6],name:'the line $x=1$'},'x=-1':{f:p=>[-2-p[0],p[1]],a:[-1,-6],b:[-1,6],name:'the line $x=-1$'},
 'y=2':{f:p=>[p[0],4-p[1]],a:[-6,2],b:[6,2],name:'the line $y=2$'},'y=1':{f:p=>[p[0],2-p[1]],a:[-6,1],b:[6,1],name:'the line $y=1$'},
 'y=-1':{f:p=>[p[0],-2-p[1]],a:[-6,-1],b:[6,-1],name:'the line $y=-1$'},
 'y=x':{f:p=>[p[1],p[0]],a:[-6,-6],b:[6,6],name:'the line $y=x$'},'y=-x':{f:p=>[-p[1],-p[0]],a:[-6,6],b:[6,-6],name:'the line $y=-x$'}};
const line=k=>[{a:L[k].a,b:L[k].b,label:k.replace('-','−'),lp:L[k].b[1]===6?[L[k].b[0]+(L[k].b[0]>4?-1.2:1.2),5.6]:[5,L[k].b[1]+0.1]}];
const refl=(pts,k)=>pts.map(L[k].f);
const shift=(pts,a,b)=>pts.map(p=>[p[0]+a,p[1]+b]);
const rot180=pts=>{const c=cen(pts).map(v=>Math.round(v*2)/2);return pts.map(p=>[2*c[0]-p[0],2*c[1]-p[1]])};
// typical wrong answers: slid across without flipping, reflected in the wrong line, turned upside down
const turn=(pts,dir)=>{const c=cen(pts).map(v=>Math.round(v));return pts.map(p=>dir>0?[c[0]+(p[1]-c[1]),c[1]-(p[0]-c[0])]:[c[0]-(p[1]-c[1]),c[1]+(p[0]-c[0])])};
// typical wrong answers: slid across without flipping, reflected in the wrong line, turned upside down or sideways, one square out
function wrongs(orig,img,k,alt){const c0=cen(orig),c1=cen(img);
 const C=[shift(orig,Math.round(c1[0]-c0[0]),Math.round(c1[1]-c0[1])),refl(orig,alt),rot180(img),turn(img,1),turn(img,-1)].concat(Object.keys(L).filter(x=>x!==k&&x!==alt).map(x=>refl(orig,x)),[shift(img,1,0),shift(img,0,1),shift(img,-1,0),shift(img,0,-1)]);
 return pick(G,orig,img,C)}
const S1='Reflecting a point',S2='Reflect in a horizontal or vertical line',S3='Reflecting in a diagonal line',S4='Pick the reflection in a diagonal line',S5='Exam-style: diagonal mirror';
function build(D){const qs=[];
 D[0].forEach(([p,k],j)=>{const r=L[k].f(p);qs.push(Q(S1,j+1,grid(G,[],line(k),[{p,label:'P'}])+`Reflect the point $P$ ${pt(p)} in ${L[k].name}.<br>Write down the coordinates of the new point.`,[num('x =',r[0]),num('y =',r[1])],[['B','B1',pt(r),'']],1,
  `$P$ is $${Math.abs(k[0]==='x'?p[0]-(+k.split('=')[1]):p[1]-(+k.split('=')[1]))}$ square${Math.abs(k[0]==='x'?p[0]-(+k.split('=')[1]):p[1]-(+k.split('=')[1]))===1?'':'s'} from the mirror line, so the image is the same distance on the other side<br>New point: <b>${pt(r)}</b>`))});
 [[D[1],S2],[D[3],S4]].forEach(([list,S])=>list.forEach(([pts,k,alt,pos],j)=>{const img=refl(pts,k);
  qs.push(Q(S,j+1,grid(G,[{pts,label:'A'}],line(k))+`Shape $A$ is reflected in ${L[k].name}.<br>Which picture shows the reflection (in blue)? Check where each coloured corner lands.`,[choice(pics(G,pts,place(img,wrongs(pts,img,k,alt),pos),line(k)),pos)],[['B','B1','correct reflection','']],1,
   `Reflect each corner: it stays the same distance from the mirror line, on the other side${k.includes('x')&&k.length>3?', measured at right angles to the line':''}<br>`+grid(Object.assign({},G,{S:12}),[{pts,label:'A'},{pts:img,fill:BLUE,stroke:'#1565c0'}],line(k))))}));
 D[2].forEach(([p,k],j)=>{const r=L[k].f(p);qs.push(Q(S3,j+1,grid(G,[],line(k),[{p,label:'P'}])+`Reflect the point $P$ ${pt(p)} in ${L[k].name}.<br>Write down the coordinates of the new point.`,[num('x =',r[0]),num('y =',r[1])],[['B','B1',pt(r),'']],1,
  k==='y=x'?`Reflecting in $y=x$ swaps the coordinates<br>${pt(p)} becomes <b>${pt(r)}</b>`:`Reflecting in $y=-x$ swaps the coordinates and changes both signs<br>${pt(p)} becomes <b>${pt(r)}</b>`))});
 D[4].forEach(([pts,pos],j)=>{const ex=exGrid(pts,pos);qs.push(Q(S5,j+1,ex.q,[ex.part],[['B','B2','correct reflection',''],['B','B1','(B1) for 3 corners correct, or a reflection in a line parallel to the mirror','']],2,ex.w))});
 const order=[S1,S2,S3,S4,S5];qs.sort((a,b)=>order.indexOf(a.set)-order.indexOf(b.set)||a.pos-b.pos);
 qs.forEach((q,k)=>q.num=k+1);return qs}
// exam-style: plain squared paper (no axes) with the mirror line y = x - 1, like the exam
const EG={x0:0,x1:12,y0:0,y1:11,axes:false,S:17,optS:12};
const EM=p=>[p[1]+1,p[0]-1],EL=[{a:[1,0],b:[12,11],label:'mirror line',lp:[10.6,11.3]}];
function exGrid(pts,pos){const img=pts.map(EM),c0=cen(pts),c1=cen(img);
 const wrong=pick(EG,pts,img,[pts.map(p=>[p[0]+Math.round(c1[0]-c0[0]),p[1]+Math.round(c1[1]-c0[1])]),(m=>pts.map(p=>[2*m-p[0],p[1]+Math.round(c1[1]-c0[1])]))(Math.round(c0[0]+c1[0])/2),rot180(img),turn(img,1),turn(img,-1),
  (m=>pts.map(p=>[p[0]+Math.round(c1[0]-c0[0]),2*m-p[1]]))(Math.round(c0[1]+c1[1])/2),shift(img,1,0),shift(img,0,1),shift(img,-1,0),shift(img,0,-1)]);
 return {q:grid(EG,[{pts}],EL)+'Reflect the shaded shape in the mirror line.<br>Which picture shows the reflection (in blue)? Check where each coloured corner lands.',part:choice(pics(EG,pts,place(img,wrong,pos),EL),pos),
  w:'Reflect each corner across the mirror line, at right angles to it. Each corner ends up the same distance from the line on the other side.<br>'+grid(Object.assign({},EG,{S:12}),[{pts},{pts:img,fill:BLUE,stroke:'#1565c0'}],EL)}}
const house=[[3,7],[6,7],[6,8],[4.5,10],[3,8]];
const E=exGrid(house,1);
const exam={parts:[E.part],marks:2,ms:[['B','B2','correct reflection','vertices at $(8,2),(8,5),(9,5),(11,3.5),(9,2)$'],['B','B1','(B1) for 3 corners correct, or a reflection in a line parallel to the mirror','']],workedAnswer:E.w};
const tri=[[1,2],[4,2],[1,4]],flag=[[-5,1],[-3,1],[-3,2],[-4,2],[-4,4],[-5,4]],arrow=[[1,1],[4,1],[4,3],[2,3]],Lsh=[[-5,2],[-4,2],[-4,4],[-2,4],[-2,5],[-5,5]];
const qs=build([[[[4,3],'x=0'],[[4,2],'x=1'],[[-3,5],'y=2']],
 [[tri,'x=0','y=0',2],[flag,'y=1','x=-1',0],[arrow,'x=-1','y=-1',3]],
 [[[5,2],'y=x'],[[-3,1],'y=x'],[[4,1],'y=-x']],
 [[[[1,4],[3,4],[1,6]],'y=x','x=0',1],[[[-5,1],[-3,1],[-3,3]],'y=x','y=0',2],[[[2,5],[4,5],[4,6],[2,6]],'y=x','y=0',0]],
 [[[[2,6],[5,6],[2,9]],2],[[[3,8],[5,8],[5,10],[4,10],[4,9],[3,9]],0],[[[1,5],[4,5],[4,6],[1,7]],3]]]);
const shadowQs=build([[[[-5,2],'x=0'],[[3,4],'x=-1'],[[2,-4],'y=-1']],
 [[[[2,1],[5,1],[5,3]],'y=0','x=0',1],[Lsh,'x=-1','y=1',3],[[[1,2],[3,2],[3,5],[1,4]],'y=1','x=1',0]],
 [[[6,1],'y=x'],[[-2,4],'y=x'],[[3,-5],'y=-x']],
 [[[[1,3],[4,3],[4,5]],'y=x','x=0',2],[[[-4,-1],[-2,-1],[-2,1]],'y=x','x=0',0],[[[3,5],[5,5],[5,6],[3,6]],'y=x','y=0',3]],
 [[[[3,6],[6,6],[3,8]],1],[[[2,8],[4,8],[4,9],[3,10],[2,9]],3],[[[1,6],[3,6],[3,9],[2,9]],2]]]);
const SE=exGrid([[2,7],[5,7],[5,9],[3.5,10],[2,9]],2);
const shadowExam={question:SE.q.replace('Which picture shows the reflection (in blue)? Check where each coloured corner lands.','').replace(/<br>$/,''),parts:[SE.part],marks:2,workedAnswer:SE.w};
process.stdout.write(JSON.stringify({title:'Reflection',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
