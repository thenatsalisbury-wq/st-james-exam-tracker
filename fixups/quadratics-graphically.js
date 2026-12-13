// Upgrade: Paper 3H Q13, solving quadratic equations graphically by drawing a straight line. node quadratics-graphically.js > exam6-q13-quadratics-graphically.json
const {plot}=require('./_plot.js');
const f=x=>String(+(+x).toFixed(2));
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
let ID=0;const P=(g,items)=>plot(Object.assign({},g,{id:'q'+(++ID)}),items);
// roots of x^2 + bx + c = 0
const roots=(b,c)=>{const D=b*b-4*c;return [(-b-Math.sqrt(D))/2,(-b+Math.sqrt(D))/2]};
// a reading from a graph: within 0.06, like the mark scheme
const read=(label,v)=>{const lo=Math.round((v-0.06)*100)/100,hi=Math.round((v+0.06)*100)/100;return {type:'num',label,unit:'',answer:+v.toFixed(2),min:lo,max:hi,show:Math.abs(v-Math.round(v))<1e-9?String(Math.round(v)):`${f(lo)} to ${f(hi)}`}};
const quad=(b,c)=>`x^2${b===0?'':b===1?'+x':b===-1?'-x':(b>0?'+':'')+b+'x'}${c===0?'':(c>0?'+':'')+c}`;
const linT=(m,k)=>`y=${m===0?'':m===1?'x':m===-1?'-x':m+'x'}${k===0?(m===0?'0':''):(m!==0&&k>0?'+':'')+k}`;
const G=(xmin,xmax,ymin,ymax)=>({xmin,xmax,xstep:1,xminor:0.2,ymin,ymax,ystep:2,yminor:0.4,W:300,H:Math.round(300*(ymax-ymin)/(xmax-xmin)*0.55)});
const S1='Solutions where the curve crosses the x-axis',S2='Solving with a horizontal line',S3='Which straight line do you draw?',S4='Reading where the line crosses the curve',S5='Exam-style: draw a suitable line';
// curve y = x^2 + b x + c; equation x^2 + p x + q = 0 is solved by the line y = (b-p) x + (c-q)
function lineFor(b,c,p,q){return [b-p,c-q]}
function build(D){const qs=[];
 D[0].forEach(([b,c,g],i)=>{const r=roots(b,c);qs.push(Q(S1,i+1,`Here is the graph of $y=${quad(b,c)}$`+P(g,[{f:x=>x*x+b*x+c}])+`Use the graph to find estimates for the solutions of $${quad(b,c)}=0$`,[read('Smaller solution $x$ =',r[0]),read('Larger solution $x$ =',r[1])],
  [['M','M1','for reading where the curve crosses the $x$-axis',''],['A','A1',`$${f(r[0])}$ and $${f(r[1])}$`,'']],2,
  `$${quad(b,c)}=0$ means $y=0$: that is the $x$-axis<br>The curve crosses it at $x\\approx\\mathbf{${f(r[0])}}$ and $x\\approx\\mathbf{${f(r[1])}}$`))});
 D[1].forEach(([b,c,k,g],i)=>{const r=roots(b,c-k);qs.push(Q(S2,i+1,`Here is the graph of $y=${quad(b,c)}$`+P(g,[{f:x=>x*x+b*x+c}])+`Use the graph to find estimates for the solutions of $${quad(b,c)}=${k}$`,[read('Smaller solution $x$ =',r[0]),read('Larger solution $x$ =',r[1])],
  [['M','M1',`for drawing the line $y=${k}$`,''],['A','A1',`$${f(r[0])}$ and $${f(r[1])}$`,'']],2,
  `Draw the line $y=${k}$ and read the $x$ values where it crosses the curve:`+P(g,[{f:x=>x*x+b*x+c},{line:[g.xmin,k,g.xmax,k]},{pt:[r[0],k]},{pt:[r[1],k]}])+`$x\\approx\\mathbf{${f(r[0])}}$ and $x\\approx\\mathbf{${f(r[1])}}$`))});
 D[2].forEach(([b,c,p,q,pos],i)=>{const [m,k]=lineFor(b,c,p,q),right=`$${linT(m,k)}$`,w=[`$${linT(-m,k)}$`,`$${linT(m,-k)}$`,`$${linT(-m,-k)}$`];
  qs.push(Q(S3,i+1,`You have the graph of $y=${quad(b,c)}$<br>Which straight line should you draw to solve $${quad(p,q)}=0$?`,[ch('Choose one',[right,...w],pos)],[['B','B1',right,'']],1,
   `Change the equation so its left side is the curve you have, $${quad(b,c)}$:<br>$${quad(p,q)}=0$ is the same as $${quad(b,c)}=${linT(m,k).slice(2)}$<br>(subtract $${linT(m,k).slice(2)}$ from both sides to check you get $${quad(p,q)}=0$)<br>So draw the line $\\mathbf{${linT(m,k)}}$`))});
 D[3].forEach(([b,c,p,q,g],i)=>{const [m,k]=lineFor(b,c,p,q),r=roots(p,q);
  qs.push(Q(S4,i+1,`Here is the graph of $y=${quad(b,c)}$<br>The line $${linT(m,k)}$ has been drawn.`+P(g,[{f:x=>x*x+b*x+c},{line:[g.xmin,m*g.xmin+k,g.xmax,m*g.xmax+k]}])+`Use the graph to find estimates for the solutions of $${quad(p,q)}=0$`,[read('Smaller solution $x$ =',r[0]),read('Larger solution $x$ =',r[1])],
   [['M','M1','for reading the $x$ values where the line crosses the curve',''],['A','A1',`$${f(r[0])}$ and $${f(r[1])}$`,'']],2,
   `$${quad(b,c)}=${linT(m,k).slice(2)}$ rearranges to $${quad(p,q)}=0$, so the solutions are where the line meets the curve:`+P(g,[{f:x=>x*x+b*x+c},{line:[g.xmin,m*g.xmin+k,g.xmax,m*g.xmax+k]},{pt:[r[0],r[0]*r[0]+b*r[0]+c]},{pt:[r[1],r[1]*r[1]+b*r[1]+c]}])+`Read the $x$ values: $x\\approx\\mathbf{${f(r[0])}}$ and $x\\approx\\mathbf{${f(r[1])}}$<br><span style="color:#b71c1c">Give the $x$ values only, not the coordinates</span>`))});
 D[4].forEach(([b,c,p,q,g],i)=>{const [m,k]=lineFor(b,c,p,q),r=roots(p,q);
  qs.push(Q(S5,i+1,`Here is the graph of $y=${quad(b,c)}$`+P(g,[{f:x=>x*x+b*x+c}])+`By drawing a suitable straight line, use the graph to find estimates for the solutions of $${quad(p,q)}=0$`,[read('Smaller solution $x$ =',r[0]),read('Larger solution $x$ =',r[1])],
   [['M','M1',`for $y=${linT(m,k).slice(2)}$`,`or $${quad(b,c)}=${linT(m,k).slice(2)}$`],['M','M1',`for drawing $${linT(m,k)}$ crossing the curve twice`,''],['A','A1',`$${f(r[0])}$ and $${f(r[1])}$`,'']],3,
   `Make the left side match the curve: $${quad(p,q)}=0$ becomes $${quad(b,c)}=${linT(m,k).slice(2)}$<br>Draw $${linT(m,k)}$:`+P(g,[{f:x=>x*x+b*x+c},{line:[g.xmin,m*g.xmin+k,g.xmax,m*g.xmax+k]},{pt:[r[0],r[0]*r[0]+b*r[0]+c]},{pt:[r[1],r[1]*r[1]+b*r[1]+c]}])+`$x\\approx\\mathbf{${f(r[0])}}$ and $x\\approx\\mathbf{${f(r[1])}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const g4=G(-1,5,-6,6);
const qs=build([
 [[-2,-3,G(-2,4,-6,6)],[-1,-6,G(-3,4,-8,8)],[-4,1,G(-1,5,-4,6)]],
 [[-4,0,5,G(-2,6,-6,14)],[-4,0,2,G(-1,5,-6,6)],[-4,0,-3,G(-1,5,-6,6)]],
 [[-4,0,-2,-3,1],[-4,0,-3,-1,2],[-4,0,-5,2,0]],
 [[-4,0,-5,2,G(-1,5,-6,6)],[-4,0,-3,-1,G(-1,5,-6,6)],[-4,0,-6,5,G(-1,6,-6,8)]],
 [[-3,0,-1,-2,G(-2,4,-4,8)],[-2,0,-4,1,G(-1,5,-2,8)],[-4,0,-3,-3,G(-1,5,-6,6)]]]);
const exam={parts:[{type:'num',label:'Smaller solution $x$ =',unit:'',answer:-0.4,min:-0.45,max:-0.35,show:'−0.45 to −0.35'},{type:'num',label:'Larger solution $x$ =',unit:'',answer:2.4,min:2.35,max:2.45,show:'2.35 to 2.45'}],marks:3,
 ms:[['M','M1','for $y=-2x+1$','or $x^2-4x=-2x+1$'],['M','M1','for drawing $y=-2x+1$ crossing the graph twice',''],['A','A1','$-0.35$ to $-0.45$ and $2.35$ to $2.45$','not coordinates']],
 workedAnswer:'Make the left side match the curve: $x^2-2x-1=0$ becomes $x^2-4x=-2x+1$<br>Draw $y=-2x+1$:'+P(G(-1,5,-6,6),[{f:x=>x*x-4*x},{line:[-1,3,5,-9]},{pt:[-0.414,1.828]},{pt:[2.414,-3.828]}])+'$x\\approx\\mathbf{-0.4}$ and $x\\approx\\mathbf{2.4}$'};
const shadowQs=build([
 [[-2,-8,G(-3,5,-10,8)],[1,-6,G(-4,3,-8,8)],[-2,-2,G(-2,4,-4,8)]],
 [[-4,0,-2,G(-1,5,-6,6)],[-4,0,1,G(-1,5,-6,6)],[-4,0,4,G(-2,6,-6,14)]],
 [[-4,0,-6,1,2],[-4,0,-2,-2,0],[-4,0,-3,2,1]],
 [[-4,0,-6,1,G(-1,7,-6,14)],[-4,0,-2,-2,G(-1,5,-6,6)],[-4,0,-3,1,G(-1,5,-6,6)]],
 [[-2,0,-4,2,G(-1,5,-2,8)],[-3,0,-1,-1,G(-2,4,-4,8)],[-4,0,-1,-3,G(-1,5,-6,6)]]]);
const sr=roots(-1,-3);
const shadowExam={question:'Here is the graph of $y=x^2-4x$ for values of $x$ from $-1$ to $5$'+P(G(-1,5,-6,6),[{f:x=>x*x-4*x}])+'By drawing a suitable straight line, use the graph to find estimates for the solutions of $x^2-x-3=0$',
 parts:[read('Smaller solution $x$ =',sr[0]),read('Larger solution $x$ =',sr[1])],marks:3,workedAnswer:'$x^2-4x=-3x+3$, so draw $y=-3x+3$'+P(G(-1,5,-6,6),[{f:x=>x*x-4*x},{line:[-1,6,5,-12]}])+`$x\\approx${f(sr[0])}$ and $x\\approx${f(sr[1])}$`};
process.stdout.write(JSON.stringify({title:'Solving quadratics graphically',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
