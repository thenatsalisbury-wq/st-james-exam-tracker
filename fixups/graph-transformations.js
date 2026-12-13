// Quick upgrade (2 sets): Paper 2H Q17, transforming graphs, eg y = f(-x) - 3. node graph-transformations.js > exam5-q17-graph-transformations.json
const {plot}=require('./_plot.js');
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
let ID=0;const P=(g,items)=>plot(Object.assign({},g,{id:'gt'+(++ID)}),items);
// a parabola y = (x-h)^2 + k, drawn while y <= top
const para=(h,k,top,color,s)=>{s=s||1;const w=Math.sqrt(Math.max(0,(s>0?top-k:k-top)));return {f:x=>s*(x-h)*(x-h)+k,from:h-w,to:h+w,color:color||'#111'}};
const G=(xmin,xmax,ymin,ymax)=>({xmin,xmax,ymin,ymax,xstep:1,ystep:1,xminor:1,yminor:1,W:Math.round((xmax-xmin)*24),H:Math.round((ymax-ymin)*24)});
// what each transformation does to the turning point (h,k)
const T={'f(x)+a':(h,k,a)=>[h,k+a],'f(x+a)':(h,k,a)=>[h-a,k],'f(-x)':(h,k)=>[-h,k],'-f(x)':(h,k)=>[h,-k]};
const say={'f(x)+a':a=>`$+${a}$ outside the bracket moves the graph ${a>0?'up':'down'} ${Math.abs(a)}`,'f(x+a)':a=>`$+${a}$ inside the bracket moves the graph ${a>0?'left':'right'} ${Math.abs(a)}`,'f(-x)':()=>'$-x$ reflects the graph in the $y$-axis','-f(x)':()=>'$-\\mathrm{f}(x)$ reflects the graph in the $x$-axis'};
const S1='Where does the turning point go?',S2='Combining two transformations';
// picture choice: four sketches A-D (exactly one right) in the label
function sketchPart(g,h,k,top,right,wrongs,pos,label){const o=wrongs.slice();o.splice(pos,0,right);
 return {type:'choice',label:label+o.map(([th,tk,sg],i)=>`<div style="display:flex;align-items:center;gap:6px;margin:2px 0"><b style="font-size:17px;width:18px">${'ABCD'[i]}</b><div style="flex:1;min-width:0">${P(Object.assign({},g,{W:Math.round(g.W*0.75),H:Math.round(g.H*0.75)}),[para(h,k,top,'#bbb'),para(th,tk,sg>0?tk+(top-k):tk-(top-k),'#1565c0',sg)])}</div></div>`).join('')+'<div style="margin-top:4px">The grey curve is $y=\\mathrm{f}(x)$. Choose A, B, C or D</div>',options:['A','B','C','D'],answer:pos}}
function build(D){const qs=[];const [h,k,top,g]=D.f;
 const fpic=P(g,[para(h,k,top)]);
 D[0].forEach(([t,a],i)=>{const [x,y]=T[t](h,k,a),lab={'f(x)+a':`\\mathrm{f}(x)${a<0?a:'+'+a}`,'f(x+a)':`\\mathrm{f}(x${a<0?a:'+'+a})`,'f(-x)':'\\mathrm{f}(-x)','-f(x)':'-\\mathrm{f}(x)'}[t];
  qs.push(Q(S1,i+1,`The graph of $y=\\mathrm{f}(x)$ has a turning point at $(${h},\\ ${k})$`+fpic+`Write down the coordinates of the turning point of $y=${lab}$`,[num('$x$ =',x),num('$y$ =',y)],[['B','B1',`$(${x},\\ ${y})$`,'']],1,
   `${say[t](a)}<br>$(${h},\\ ${k})\\to\\mathbf{(${x},\\ ${y})}$`+P(g,[para(h,k,top,'#bbb'),t==='-f(x)'?para(x,y,-top+0,'#1565c0',-1):para(x,y,y+(top-k),'#1565c0')])))});
 D[1].forEach(([desc,steps,res,kind,pos,wr],i)=>{const [x,y]=res;
  if(kind==='num')qs.push(Q(S2,i+1,`The graph of $y=\\mathrm{f}(x)$ has a turning point at $(${h},\\ ${k})$`+fpic+`Write down the coordinates of the turning point of $y=${desc}$`,[num('$x$ =',x),num('$y$ =',y)],[['B','B1',`$(${x},\\ ${y})$`,'']],1,`${steps}<br>Turning point $\\mathbf{(${x},\\ ${y})}$`));
  else qs.push(Q(S2,i+1,`Here is the graph of $y=\\mathrm{f}(x)$`+fpic+`Which sketch shows $y=${desc}$?`,[sketchPart(g,h,k,top,[x,y,1],wr,pos,'')],[['B','B2','fully correct sketch',''],['B','B1','(B1) one of the two transformations right','']],2,`${steps}<br>Turning point $(${x},\\ ${y})$`+P(g,[para(h,k,top,'#bbb'),para(x,y,y+(top-k),'#1565c0')])))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const gp=G(-4,6,-5,6),gx=G(-6,7,-7,7);
const qs=build({f:[1,-3,4,gp],
 [0]:[['f(x)+a',4],['f(-x)',0],['-f(x)',0]],
 [1]:[['\\mathrm{f}(x-3)','$-3$ inside the bracket moves it right $3$: $(1,-3)\\to(4,-3)$',[4,-3],'num'],['\\mathrm{f}(-x)-2','Reflect in the $y$-axis: $(1,-3)\\to(-1,-3)$<br>Then down $2$: $(-1,-3)\\to(-1,-5)$',[-1,-5],'num'],
  ['\\mathrm{f}(-x)+2','Reflect in the $y$-axis: $(1,-3)\\to(-1,-3)$<br>Then up $2$: $(-1,-3)\\to(-1,-1)$',[-1,-1],'pic',2,[[1,-1,1],[-1,-5,1],[3,-3,1]]]]});
const exam={parts:[sketchPart(gx,-2,-2,6,[2,-5,1],[[-2,-5,1],[2,1,1],[-2,-1,-1]],1,'Which sketch shows $y=\\mathrm{f}(-x)-3$?')],marks:2,
 ms:[['B','B2','fully correct sketch through $(0,-1)$, $(2,-5)$, $(4,-1)$',''],['B','B1','(B1) a correct sketch of $\\mathrm{f}(-x)$ or $\\mathrm{f}(x)-3$','or $4$ of the $5$ points right']],
 workedAnswer:'$\\mathrm{f}(-x)$ reflects the graph in the $y$-axis: the turning point $(-2,-2)$ goes to $(2,-2)$<br>$-3$ then moves it down $3$: $(2,-5)$. It passes through $(0,-1)$ and $(4,-1)$'+P(gx,[para(-2,-2,6,'#bbb'),para(2,-5,3,'#1565c0')])};
const shadowQs=build({f:[-1,-2,5,gp],
 [0]:[['f(x)+a',3],['f(-x)',0],['-f(x)',0]],
 [1]:[['\\mathrm{f}(x-1)','$-1$ inside the bracket moves it right $1$: $(-1,-2)\\to(0,-2)$',[0,-2],'num'],['\\mathrm{f}(-x)+3','Reflect in the $y$-axis: $(-1,-2)\\to(1,-2)$<br>Then up $3$: $(1,1)$',[1,1],'num'],
  ['\\mathrm{f}(-x)-1','Reflect in the $y$-axis: $(-1,-2)\\to(1,-2)$<br>Then down $1$: $(1,-3)$',[1,-3],'pic',0,[[-1,-3,1],[1,-1,1],[3,-2,1]]]]});
const shadowExam={question:'The graph of $y=\\mathrm{f}(x)$ is shown on the grid.'+P(gx,[para(-2,-2,6)])+'On the grid, sketch the graph of $y=\\mathrm{f}(-x)+1$',parts:[sketchPart(gx,-2,-2,6,[2,-1,1],[[-2,-1,1],[2,-3,1],[-2,-3,1]],3,'Which sketch shows $y=\\mathrm{f}(-x)+1$?')],marks:2,workedAnswer:'Reflect in the $y$-axis: $(-2,-2)\\to(2,-2)$, then up $1$: $(2,-1)$'+P(gx,[para(-2,-2,6,'#bbb'),para(2,-1,7,'#1565c0')])};
process.stdout.write(JSON.stringify({title:'Transforming graphs',format:'sets3',sets:[S1,S2],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
