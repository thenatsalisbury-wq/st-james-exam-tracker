// Upgrade: Paper 2F Q27b, solving quadratic equations from a graph. node quadratic-graphs.js > exam2-q27b-quadratic-graphs.json
const R=x=>Math.round(x*10)/10, f=x=>String(+(+x).toFixed(2));
const T=(x,y,t,a,sz,fill)=>`<text x="${R(x)}" y="${R(y)}" text-anchor="${a||'middle'}" dominant-baseline="middle" font-family="Outfit,sans-serif" font-size="${sz||11}" font-weight="600" stroke="white" stroke-width="3" paint-order="stroke" fill="${fill||'#333'}">${t}</text>`;
// graph of y = x^2 + b x + c on a grid, x from x0 to x1 and y from y0 to y1, with an optional horizontal line y = k
function graph(b,c,x0,x1,y0,y1,k){const S=Math.min(260/(x1-x0),26),W=(x1-x0)*S+56,H=(y1-y0)*S+30,ox=26,X=x=>ox+(x-x0)*S,Y=y=>12+(y1-y)*S;
 let o=`<svg width="${R(W)}" height="${R(H)}" viewBox="0 0 ${R(W)} ${R(H)}" style="display:block;margin:0 auto 6px;max-width:100%">`;
 for(let x=x0;x<=x1+1e-9;x+=0.5)o+=`<line x1="${R(X(x))}" y1="${R(Y(y0))}" x2="${R(X(x))}" y2="${R(Y(y1))}" stroke="${Number.isInteger(x)?'#c3cbd6':'#e6eaf0'}" stroke-width="1"/>`;
 for(let y=y0;y<=y1+1e-9;y+=0.5)o+=`<line x1="${R(X(x0))}" y1="${R(Y(y))}" x2="${R(X(x1))}" y2="${R(Y(y))}" stroke="${Number.isInteger(y)?'#c3cbd6':'#e6eaf0'}" stroke-width="1"/>`;
 o+=`<line x1="${R(X(x0))}" y1="${R(Y(0))}" x2="${R(X(x1)+8)}" y2="${R(Y(0))}" stroke="#222" stroke-width="1.6"/><line x1="${R(X(0))}" y1="${R(Y(y0))}" x2="${R(X(0))}" y2="${R(Y(y1)-6)}" stroke="#222" stroke-width="1.6"/>`;
 o+=T(X(x1)+12,Y(0),'x','start',13,'#111')+T(X(0),Y(y1)-8,'y','middle',13,'#111');
 for(let x=x0;x<=x1;x++)if(x&&x%1===0)o+=T(X(x),Y(0)+10,x,'middle',10);
 for(let y=y0;y<=y1;y++)if(y&&(y1-y0>10?y%2===0:true))o+=T(X(0)-5,Y(y),y,'end',10);
 o+=T(X(0)-5,Y(0)+10,'0','end',10);
 let d='';for(let i=0;i<=200;i++){const x=x0+(x1-x0)*i/200,y=x*x+b*x+c;if(y>y1+0.6||y<y0-0.6){d+=' M';continue}d+=(d.endsWith('M')||!d?'':' L')+`${R(X(x))},${R(Y(y))}`}
 d=('M'+d.replace(/^ ?M ?/,'').replace(/ M ?L/g,' M').replace(/ M$/,'')).replace(/M\s*M/g,'M');
 o+=`<clipPath id="cp${b}${c}${x0}"><rect x="${R(X(x0))}" y="${R(Y(y1))}" width="${R(X(x1)-X(x0))}" height="${R(Y(y0)-Y(y1))}"/></clipPath>`;
 let pts=[];for(let i=0;i<=240;i++){const x=x0+(x1-x0)*i/240;pts.push(`${R(X(x))},${R(Y(x*x+b*x+c))}`)}
 o+=`<polyline points="${pts.join(' ')}" fill="none" stroke="#111" stroke-width="1.8" clip-path="url(#cp${b}${c}${x0})"/>`;
 if(k!=null)o+=`<line x1="${R(X(x0))}" y1="${R(Y(k))}" x2="${R(X(x1))}" y2="${R(Y(k))}" stroke="#1565c0" stroke-width="1.6" stroke-dasharray="5,4"/>`+T(X(x1)-4,Y(k)-9,'y = '+k,'end',11,'#1565c0');
 return o+'</svg>'}
const eq=(b,c)=>`x^2${b?(b>0?'+':'-')+(Math.abs(b)===1?'':Math.abs(b))+'x':''}${c?(c>0?'+':'-')+Math.abs(c):''}`;
const roots=(b,c)=>{const D=b*b-4*c;return[(-b-Math.sqrt(D))/2,(-b+Math.sqrt(D))/2]};
const num=(label,ans,extra)=>Object.assign({type:'num',label,unit:'',answer:+(+ans).toFixed(4),tol:0},extra||{});
const est=(label,r,w)=>num(label,r,{min:+(r-(w||0.1)).toFixed(2),max:+(r+(w||0.1)).toFixed(2),show:f(Math.round(r*10)/10)});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const S1='Reading y from a graph',S2='Where the graph crosses the x-axis',S3='The turning point',S4='Estimating solutions',S5='Solving with a line y = k';
function build(V){const qs=[];
 V[0].forEach(([b,c,box,x],k)=>{const y=x*x+b*x+c;qs.push(Q(S1,k+1,`Here is the graph of $y=${eq(b,c)}$`+graph(b,c,...box)+`Use the graph to find the value of $y$ when $x=${x}$`,[num('y =',y)],[['B','B1',`$${y}$`,'']],1,
  `Go up (or down) from $x=${x}$ to the curve, then across to the $y$-axis: $\\mathbf{y=${y}}$`))});
 V[1].forEach(([b,c,box],k)=>{const r=roots(b,c);qs.push(Q(S2,k+1,`Here is the graph of $y=${eq(b,c)}$`+graph(b,c,...box)+`Use the graph to find the solutions of $${eq(b,c)}=0$`,[num('Smaller x =',r[0]),num('Larger x =',r[1])],
  [['B','B1',`$${f(r[0])}$`,''],['B','B1',`$${f(r[1])}$`,'']],2,`$${eq(b,c)}=0$ where $y=0$: where the curve crosses the $x$-axis<br>$\\mathbf{x=${f(r[0])}}$ and $\\mathbf{x=${f(r[1])}}$`))});
 V[2].forEach(([b,c,box],k)=>{const tx=-b/2,ty=tx*tx+b*tx+c;qs.push(Q(S3,k+1,`Here is the graph of $y=${eq(b,c)}$`+graph(b,c,...box)+`Write down the coordinates of the turning point of the graph.`,[num('x =',tx),num('y =',ty)],
  [['B','B1',`$(${f(tx)},\\ ${f(ty)})$`,'']],1,`The turning point is the lowest point of the curve, halfway between where it crosses the $x$-axis<br>$\\mathbf{(${f(tx)},\\ ${f(ty)})}$`))});
 V[3].forEach(([b,c,box],k)=>{const r=roots(b,c);qs.push(Q(S4,k+1,`Here is the graph of $y=${eq(b,c)}$`+graph(b,c,...box)+`Use the graph to find estimates for the solutions of $${eq(b,c)}=0$`,[est('Smaller x ≈',r[0]),est('Larger x ≈',r[1])],
  [['B','B1',`$${f(r[0]-0.1)}$ to $${f(r[0]+0.1)}$`,''],['B','B1',`$${f(r[1]-0.1)}$ to $${f(r[1]+0.1)}$`,'']],2,
  `Read where the curve crosses the $x$-axis as accurately as you can (each small square is $0.5$)<br>$x\\approx\\mathbf{${f(Math.round(r[0]*10)/10)}}$ and $x\\approx\\mathbf{${f(Math.round(r[1]*10)/10)}}$`))});
 V[4].forEach(([b,c,kk,box],k)=>{const r=roots(b,c-kk),exact=r.every(v=>Math.abs(v-Math.round(v))<1e-9);qs.push(Q(S5,k+1,`Here is the graph of $y=${eq(b,c)}$`+graph(b,c,...box,kk)+`Use the graph to find ${exact?'the solutions':'estimates for the solutions'} of $${eq(b,c)}=${kk}$`,exact?[num('Smaller x =',r[0]),num('Larger x =',r[1])]:[est('Smaller x ≈',r[0]),est('Larger x ≈',r[1])],
  [['M','M1',`for the line $y=${kk}$ drawn or used`,''],['A','A1',exact?`$${f(r[0])}$ and $${f(r[1])}$`:`$${f(r[0]-0.1)}$ to $${f(r[0]+0.1)}$ and $${f(r[1]-0.1)}$ to $${f(r[1]+0.1)}$`,'']],2,
  `$${eq(b,c)}=${kk}$ where the curve meets the line $y=${kk}$<br>$x${exact?'=':'\\approx'}\\mathbf{${f(Math.round(r[0]*10)/10)}}$ and $x${exact?'=':'\\approx'}\\mathbf{${f(Math.round(r[1]*10)/10)}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const B1=[-2,4,-5,6],B2=[-3,5,-6,6];
const qs=build([
 [[-2,-3,B1,4],[-2,-3,B1,-1],[-2,-3,B1,1]],
 [[-2,-3,B1],[-4,0,[-1,5,-5,6]],[1,-6,[-4,3,-7,6]]],
 [[-4,3,[-1,5,-2,8]],[2,-3,[-4,2,-5,5]],[-6,5,[0,6,-5,6]]],
 [[-2,-1,B1],[0,-3,[-3,3,-4,6]],[-6,4,[-1,7,-6,6]]],
 [[-2,-3,5,B1],[-4,0,-2,[-1,5,-5,6]],[2,-2,1,[-4,2,-4,6]]]]);
const exam={parts:[num('Smaller x ≈',0.27,{min:0.2,max:0.4,show:'0.3'}),num('Larger x ≈',3.73,{min:3.6,max:3.8,show:'3.7'})],marks:2,
 ms:[['B','B1','$0.2$ to $0.4$',''],['B','B1','$3.6$ to $3.8$','']],
 workedAnswer:'$x^2-4x+1=0$ where the curve crosses the $x$-axis<br>$x\\approx\\mathbf{0.3}$ and $x\\approx\\mathbf{3.7}$'};
const shadowQs=build([
 [[-2,-3,B1,3],[-2,-3,B1,-2],[-2,-3,B1,2]],
 [[2,-3,[-4,2,-5,6]],[-4,3,[-1,5,-2,8]],[-1,-6,[-3,4,-7,6]]],
 [[-2,-3,B1],[4,3,[-5,1,-2,8]],[-4,0,[-1,5,-5,6]]],
 [[-4,2,[-1,5,-3,7]],[0,-5,[-3,3,-6,5]],[2,-1,[-4,2,-3,7]]],
 [[-2,-3,-3,B1],[-4,3,3,[-1,5,-2,8]],[-2,-3,-2,B1]]]);
const shadowExam={question:'Here is the graph of $y=x^2-6x+7$'+graph(-6,7,-1,7,-3,8)+'Use the graph to find estimates for the solutions of the equation $x^2-6x+7=0$',
 parts:[est('Smaller x ≈',3-Math.sqrt(2)),est('Larger x ≈',3+Math.sqrt(2))],marks:2,workedAnswer:'Where the curve crosses the $x$-axis: $x\\approx\\mathbf{1.6}$ and $x\\approx\\mathbf{4.4}$'};
process.stdout.write(JSON.stringify({title:'Solving quadratics from a graph',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
