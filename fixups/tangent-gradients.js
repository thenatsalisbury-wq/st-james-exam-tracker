// Upgrade: Paper 2H Q15a+b, estimating the gradient of a curve with a tangent, and what the gradient means. node tangent-gradients.js > exam5-q15a-tangent-gradients.json
const {plot}=require('./_plot.js');
const f=x=>String(+(+x).toFixed(4));
const num=(label,a)=>({type:'num',label,unit:'',answer:+(+a).toFixed(4),tol:0});
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
let ID=0;const P=(g,items)=>plot(Object.assign({},g,{id:'t'+(++ID)}),items);
const d=(fn,x)=>(fn(x+1e-5)-fn(x-1e-5))/2e-5;
// an estimate read from a hand-drawn tangent: accept within 15% (at least 0.3) of the true gradient, rounded out to 1 d.p.
const est=(label,v)=>{const t=Math.max(0.3,Math.abs(v)*0.15),lo=Math.floor((v-t)*10)/10,hi=Math.ceil((v+t)*10)/10;return {type:'num',label,unit:'',answer:+v.toFixed(2),min:lo,max:hi,show:`${f(lo)} to ${f(hi)}`}};
const tanLine=(fn,a,g)=>{const m=d(fn,a),c=fn(a)-m*a;return {line:[g.xmin,m*g.xmin+c,g.xmax,m*g.xmax+c],color:'#1565c0'}};
const S1='Gradient of a straight line',S2='Gradient from a drawn tangent',S3='What the gradient means',S4='Draw your own tangent',S5='Exam-style: estimate and explain';
function build(D){const qs=[];
 D[0].forEach(([g,p1,p2,ctx],i)=>{const m=(p2[1]-p1[1])/(p2[0]-p1[0]);
  qs.push(Q(S1,i+1,(ctx||'Here is a straight line.')+P(g,[{line:[p1[0],p1[1],p2[0],p2[1]],color:'#111'},{pt:p1,label:`(${p1})`},{pt:p2,label:`(${p2})`}])+`Work out the gradient of the line.`,[num('Gradient',m)],
   [['M','M1',`for $\\frac{${f(p2[1])}-${f(p1[1])}}{${f(p2[0])}-${f(p1[0])}}$`,'change in $y$ over change in $x$'],['A','A1',`$${f(m)}$`,'oe']],2,
   `Gradient $=\\dfrac{\\text{change in }y}{\\text{change in }x}=\\dfrac{${f(p2[1])}-${f(p1[1])}}{${f(p2[0])}-${f(p1[0])}}=\\dfrac{${f(p2[1]-p1[1])}}{${f(p2[0]-p1[0])}}=\\mathbf{${f(m)}}$`+(m<0?'<br><span style="color:#b71c1c">The line goes down, so the gradient is negative</span>':'')))});
 D[1].forEach(([g,fn,tex,a,p1,p2],i)=>{const m=(p2[1]-p1[1])/(p2[0]-p1[0]);
  qs.push(Q(S2,i+1,`Here is the graph of $y=${tex}$<br>A tangent has been drawn at $x=${a}$`+P(g,[{f:fn},{line:[p1[0]-(p2[0]-p1[0]),p1[1]-(p2[1]-p1[1]),p2[0]+(p2[0]-p1[0]),p2[1]+(p2[1]-p1[1])]},{pt:p1,label:`(${p1})`},{pt:p2,label:`(${p2})`}])+`Use the tangent to estimate the gradient of the curve at $x=${a}$`,[num('Gradient',m)],
   [['M','M1','for using two points on the tangent',''],['A','A1',`$${f(m)}$`,'oe']],2,
   `The gradient of the curve at a point is the gradient of the tangent there<br>Use the two marked points on the tangent: $\\dfrac{${f(p2[1])}-${f(p1[1])}}{${f(p2[0])}-${f(p1[0])}}=\\mathbf{${f(m)}}$`))});
 D[2].forEach(([g,fn,ctx,opts,pos],i)=>qs.push(Q(S3,i+1,ctx+P(g,[{f:fn}])+`What does the gradient of the graph represent?`,[ch('Choose one',opts,pos)],[['C','C1',opts[0],'']],1,
  `The gradient is (change in the $y$ quantity) $\\div$ (change in the $x$ quantity), so it is a <b>rate</b>: how fast the $y$ quantity changes<br><b>${opts[0]}</b>`)));
 D[3].forEach(([g,fn,tex,a],i)=>{const m=d(fn,a),e=est('Gradient',m);
  qs.push(Q(S4,i+1,`Here is the graph of $y=${tex}$`+P(g,[{f:fn},{pt:[a,fn(a)]}])+`Estimate the gradient of the curve at the point where $x=${a}$<br>Imagine a ruler touching the curve at the point: use two points on it.`,[e],
   [['M','M1',`for a tangent at $x=${a}$`,''],['M','M1','for change in $y$ over change in $x$ from the tangent',''],['A','A1',`$${e.min}$ to $${e.max}$`,'']],3,
   `Draw a tangent that just touches the curve at $x=${a}$:`+P(g,[{f:fn},tanLine(fn,a,g),{pt:[a,fn(a)]}])+`Its gradient is about $\\mathbf{${f(+m.toFixed(1))}}$ (anything from $${e.min}$ to $${e.max}$)`))});
 D[4].forEach(([g,fn,ctx,a,opts,pos],i)=>{const m=d(fn,a),e=est('(a) Gradient',m);
  qs.push(Q(S5,i+1,ctx+P(g,[{f:fn}])+`(a) Find an estimate for the gradient of the graph when ${g.xvar}$=${a}$<br>(b) What does the gradient of the graph represent?`,[e,ch('(b) Choose one',opts,pos)],
   [['M','M1',`(a) for a tangent at ${g.xvar}$=${a}$`,''],['M','M1','(a) for change in $y$ over change in $x$',''],['A','A1',`(a) $${e.min}$ to $${e.max}$`,''],['C','C1',`(b) ${opts[0]}`,'']],4,
   `(a) Draw the tangent at ${g.xvar}$=${a}$:`+P(g,[{f:fn},tanLine(fn,a,g),{pt:[a,fn(a)]}])+`Gradient about $\\mathbf{${f(+m.toFixed(1))}}$<br>(b) <b>${opts[0]}</b>`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const G=(xmin,xmax,xstep,xminor,ymin,ymax,ystep,yminor,o)=>Object.assign({xmin,xmax,xstep,xminor,ymin,ymax,ystep,yminor},o||{});
const car=G(0,7,1,0.2,0,30,5,1,{xlab:'A',ylab:'',xtitle:'Age (A years)',ytitle:'Value (£ thousands)',xvar:'$A$'});
const tea=G(0,30,5,1,0,100,20,4,{xlab:'t',ylab:'',xtitle:'Time (t minutes)',ytitle:'Temperature (°C)',xvar:'$t$'});
const run=G(0,6,1,0.2,0,80,20,4,{xlab:'t',ylab:'',xtitle:'Time (t seconds)',ytitle:'Distance (metres)',xvar:'$t$'});
const tank=G(0,10,2,0.5,0,60,10,2,{xlab:'t',ylab:'',xtitle:'Time (t minutes)',ytitle:'Volume (litres)',xvar:'$t$'});
const M={
 speed:['The speed of the runner (metres per second)','The distance the runner has run','The time the runner has taken','The total distance divided by $6$'],
 cool:['The rate at which the tea is cooling (°C per minute)','The temperature of the tea','The time the tea has been cooling','The room temperature'],
 depr:['The rate at which the value of the car is going down (£ thousands per year)','The value of the car','The age of the car','How much the car cost when new'],
 fill:['The rate at which water is flowing into the tank (litres per minute)','The volume of water in the tank','How long the tank takes to fill','The size of the tank']};
const qs=build([
 [[G(0,6,1,0.5,0,12,2,1),[0,1],[4,9]],[G(0,6,1,0.5,0,10,2,1),[0,8],[4,2]],[G(0,6,1,0.5,0,50,10,5,{xlab:'t',ylab:'d',xtitle:'Time (t seconds)',ytitle:'Distance (d metres)'}),[0,0],[5,40],'The graph shows the distance travelled by a cyclist.']],
 [[G(0,5,1,0.5,-2,12,2,1),x=>0.5*x*x,'\\tfrac{1}{2}x^2',2,[1,0],[4,6]],[G(0,5,1,0.5,0,12,2,1),x=>10-0.5*x*x,'10-\\tfrac{1}{2}x^2',2,[1,10],[4,4]],[G(0,6,1,0.5,0,14,2,1),x=>12/x,'\\frac{12}{x}',2,[1,9],[4,0]]],
 [[run,t=>2*t*t,'The graph shows the distance a runner has run.',M.speed,1],[tea,t=>20+70*Math.exp(-0.08*t),'The graph shows the temperature of a cup of tea as it cools.',M.cool,2],[tank,t=>60*(1-Math.exp(-0.2*t)),'The graph shows the volume of water in a tank.',M.fill,0]],
 [[G(0,6,1,0.2,0,10,2,0.5),x=>0.25*x*x,'\\tfrac{1}{4}x^2',4],[G(0,6,1,0.2,0,12,2,0.5),x=>10/x,'\\frac{10}{x}',2],[G(0,4,1,0.2,0,16,2,0.5),x=>Math.pow(2,x),'2^x',2]],
 [[car,A=>30*Math.pow(0.7,A),'The graph shows the value of a car, in thousands of pounds, at age $A$ years.',2,M.depr,2],[tea,t=>20+70*Math.exp(-0.08*t),'The graph shows the temperature of a cup of tea, $t$ minutes after it was made.',10,M.cool,1],[run,t=>2*t*t,'The graph shows the distance a runner has run, $t$ seconds after starting.',3,M.speed,3]]]);
const exam={parts:[{type:'num',label:'(a) Gradient',unit:'',answer:-7.5,min:-8,max:-7,show:'−8 to −7'},ch('(b) Choose one',M.depr,1)],marks:4,
 ms:[['M','M1','(a) for drawing a tangent at $A=2$','no tangent scores zero'],['M','M1','(a) for a complete method, eg $-25\\div3.3$','change in $y$ over change in $x$'],['A','A1','(a) $-7$ to $-8$','dependent on a tangent'],['C','C1','(b) the rate of change of the value, eg the rate the value goes down','or the rate of depreciation']],
 workedAnswer:'(a) Draw a tangent that just touches the curve at $A=2$ and read two points on it, eg from about $(0.4,\\ 22)$ to $(3.7,\\ -3)$: change in value $\\approx-25$, change in age $\\approx3.3$<br>Gradient $\\approx-25\\div3.3\\approx\\mathbf{-7.5}$ (accept $-7$ to $-8$)<br>(b) <b>The rate at which the value of the car is going down</b>, in £ thousands per year'};
const shadowQs=build([
 [[G(0,6,1,0.5,0,12,2,1),[0,2],[3,11]],[G(0,6,1,0.5,0,10,2,1),[0,9],[6,0]],[G(0,6,1,0.5,0,50,10,5,{xlab:'t',ylab:'d',xtitle:'Time (t seconds)',ytitle:'Distance (d metres)'}),[0,0],[4,30],'The graph shows the distance travelled by a skater.']],
 [[G(0,5,1,0.5,-2,12,2,1),x=>0.5*x*x,'\\tfrac{1}{2}x^2',3,[2,1.5],[4,7.5]],[G(0,5,1,0.5,0,12,2,1),x=>10-0.5*x*x,'10-\\tfrac{1}{2}x^2',1,[0,10.5],[3,7.5]],[G(0,6,1,0.5,0,14,2,1),x=>8/x,'\\frac{8}{x}',2,[0,8],[4,0]]],
 [[tank,t=>60*(1-Math.exp(-0.2*t)),'The graph shows the volume of water in a tank.',M.fill,2],[run,t=>2*t*t,'The graph shows the distance a runner has run.',M.speed,0],[car,A=>30*Math.pow(0.7,A),'The graph shows the value of a car.',M.depr,1]],
 [[G(0,6,1,0.2,0,10,2,0.5),x=>0.25*x*x,'\\tfrac{1}{4}x^2',2],[G(0,6,1,0.2,0,12,2,0.5),x=>10/x,'\\frac{10}{x}',4],[G(0,4,1,0.2,0,16,2,0.5),x=>Math.pow(2,x),'2^x',3]],
 [[car,A=>30*Math.pow(0.7,A),'The graph shows the value of a car, in thousands of pounds, at age $A$ years.',1,M.depr,0],[tea,t=>20+70*Math.exp(-0.08*t),'The graph shows the temperature of a cup of tea, $t$ minutes after it was made.',5,M.cool,3],[run,t=>2*t*t,'The graph shows the distance a runner has run, $t$ seconds after starting.',4,M.speed,2]]]);
const sm=d(A=>30*Math.pow(0.7,A),3),se=est('(a) Gradient',sm);
const shadowExam={question:'The graph shows the value of a car, in thousands of pounds, at age $A$ years.'+P(car,[{f:A=>30*Math.pow(0.7,A)}])+'(a) Find an estimate for the gradient of the graph when $A=3$<br>You must show how you get your answer.<br>(b) What does the gradient of the graph represent?',
 parts:[se,ch('(b) Choose one',M.depr,2)],marks:4,workedAnswer:'(a)'+P(car,[{f:A=>30*Math.pow(0.7,A)},tanLine(A=>30*Math.pow(0.7,A),3,car),{pt:[3,30*Math.pow(0.7,3)]}])+`Gradient about $\\mathbf{${f(+sm.toFixed(1))}}$<br>(b) <b>${M.depr[0]}</b>`};
process.stdout.write(JSON.stringify({also:['15b'],title:'Gradients of curves using tangents',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
