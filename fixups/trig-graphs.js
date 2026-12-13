// Upgrade: Paper 1H Q15a+b, the graphs of sin, cos and tan for 0 to 360 degrees. node trig-graphs.js > exam4-q15a-trig-graphs.json
const {plot}=require('./_plot.js');
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
let ID=0;const R=Math.PI/180;
const G={xmin:0,xmax:360,ymin:-2,ymax:2,xstep:90,xminor:30,ystep:1,yminor:0.5,W:300,H:150};
const GT={xmin:0,xmax:360,ymin:-4,ymax:4,xstep:90,xminor:30,ystep:2,yminor:1,W:300,H:170};
// a curve as items for the plotter; tan is drawn in pieces between its asymptotes
const F={sin:x=>Math.sin(x*R),cos:x=>Math.cos(x*R),'-cos':x=>-Math.cos(x*R),tan:x=>Math.tan(x*R),'tan-90':x=>Math.tan((x-90)*R),cos2:x=>Math.cos(2*x*R)};
function curve(k,c){if(!k.startsWith('tan'))return [{f:F[k],color:c||'#1565c0'}];
 const asym=k==='tan'?[90,270]:[0,180,360],pts=[...new Set([0,360,...asym])].sort((a,b)=>a-b),out=asym.map(a=>({line:[a,-4,a,4],color:'#999',dash:1,width:1}));
 for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];out.push({f:F[k],from:asym.includes(a)?a+0.8:a,to:asym.includes(b)?b-0.8:b,color:c||'#1565c0'})}return out}
const P=(k,g)=>plot(Object.assign({},g||(k.startsWith('tan')?GT:G),{id:'tg'+(++ID)}),curve(k));
// four sketches A-D in the label, exactly one right
function pick(right,wrongs,pos,label){const o=wrongs.slice();o.splice(pos,0,right);
 return {type:'choice',label:label+o.map((k,i)=>`<div style="display:flex;align-items:center;gap:6px;margin:2px 0"><b style="font-size:17px;width:18px">${'ABCD'[i]}</b><div style="flex:1;min-width:0">${P(k)}</div></div>`).join('')+'<div style="margin-top:4px">Choose A, B, C or D</div>',options:['A','B','C','D'],answer:pos}}
const S1='Key values',S2='Where the graphs cross and turn',S3='Which graph is which?',S4='Spot the mistake',S5='Exam-style: sketch and explain';
const facts={sin:'$y=\\sin x$ starts at $0$, goes up to $1$ at $90°$, back to $0$ at $180°$, down to $-1$ at $270°$ and back to $0$ at $360°$',cos:'$y=\\cos x$ starts at $1$, goes down to $0$ at $90°$, $-1$ at $180°$, $0$ at $270°$ and back up to $1$ at $360°$',tan:'$y=\\tan x$ goes through $(0,0)$, $(180,0)$ and $(360,0)$, and is undefined at $90°$ and $270°$ (the dashed lines)'};
function build(D){const qs=[];
 D[0].forEach(([fn,x,v],i)=>qs.push(Q(S1,i+1,`Write down the value of $\\${fn} ${x}°$`,[num(`$\\${fn} ${x}°$ =`,v)],[['B','B1',`$${v}$`,'']],1,facts[fn]+`<br>$\\${fn} ${x}°=\\mathbf{${v}}$`+P(fn))));
 D[1].forEach(([q,parts,ans,w,fn],i)=>qs.push(Q(S2,i+1,q,parts.map((l,k)=>num(l,ans[k])),[['B','B1',ans.join(' and '),'']],1,w+P(fn))));
 D[2].forEach(([fn,wr,pos],i)=>qs.push(Q(S3,i+1,`Which sketch shows $y=\\${fn} x$ for $0\\le x\\le360$?`,[pick(fn,wr,pos,'')],[['B','B1','correct graph','']],1,facts[fn]+P(fn))));
 D[3].forEach(([fn,shown,right,wrong,pos],i)=>qs.push(Q(S4,i+1,`Here is a sketch that is meant to show $y=\\${fn} x$ for $0\\le x\\le360$`+P(shown)+`What is wrong with it?`,[ch('Choose one',[right,...wrong],pos)],[['C','C1','a correct reason','']],1,facts[fn]+P(fn))));
 D[4].forEach(([fn,wr,p1,shown,right,wrong,p2],i)=>qs.push(Q(S5,i+1,`(a) Sketch the graph of $y=\\${fn} x$ for $0\\le x\\le360$<br>(b) Here is a sketch that is meant to show $y=\\tan x$. Explain why it is wrong.`+P(shown),
  [pick(fn,wr,p1,'(a) Which sketch shows $y=\\'+fn+' x$?'),ch('(b) Choose one',[right,...wrong],p2)],[['C','C2','(a) fully correct sketch with $1$ and $-1$ labelled',''],['C','C1','(b) a correct explanation','']],3,`(a) ${facts[fn]}`+P(fn)+`(b) <b>${right}</b>`)));
 qs.forEach((q,k)=>q.num=k+1);return qs}
const tanWrong=['$\\tan x$ should be $0$ at $0°$, $180°$ and $360°$, and undefined at $90°$ and $270°$','$\\tan x$ can never be negative','The graph should stop at $1$ and $-1$','$\\tan x$ should be a smooth wave like $\\sin x$'];
const D=[
 [['cos',0,1],['cos',180,-1],['sin',270,-1]],
 [['Where does $y=\\cos x$ cross the $x$-axis for $0\\le x\\le360$?',['Smaller $x$ =','Larger $x$ ='],[90,270],'$\\cos x=0$ at $x=\\mathbf{90}$ and $x=\\mathbf{270}$','cos'],['At what value of $x$ does $y=\\sin x$ reach its maximum, for $0\\le x\\le360$?',['$x$ ='],[90],'$\\sin x$ is biggest ($1$) at $x=\\mathbf{90}$','sin'],['For which two values of $x$ is $\\tan x$ undefined, for $0\\le x\\le360$?',['Smaller $x$ =','Larger $x$ ='],[90,270],'$\\tan x$ is undefined at $x=\\mathbf{90}$ and $x=\\mathbf{270}$ (it goes off to infinity)','tan']],
 [['sin',['cos','-cos','cos2'],1],['tan',['tan-90','sin','cos'],3],['cos',['sin','-cos','cos2'],0]],
 [['cos','sin','It should start at $1$, because $\\cos0°=1$',['It should start at $-1$','It should cross at $45°$','Nothing is wrong'],2],['sin','-cos','It should start at $0$ and go up to $1$ at $90°$',['It should start at $1$','It should go below $-1$','Nothing is wrong'],0],['tan','tan-90',tanWrong[0],tanWrong.slice(1),1]],
 [['cos',['sin','-cos','cos2'],2,'tan-90',tanWrong[0],tanWrong.slice(1),0],['sin',['cos','-cos','cos2'],0,'tan-90',tanWrong[0],tanWrong.slice(1),3],['cos',['-cos','sin','tan'],3,'tan-90',tanWrong[0],tanWrong.slice(1),2]]];
const SD=[
 [['cos',360,1],['sin',90,1],['cos',90,0]],
 [['Where does $y=\\sin x$ cross the $x$-axis, other than at $0$ and $360$?',['$x$ ='],[180],'$\\sin x=0$ at $x=\\mathbf{180}$','sin'],['At what value of $x$ does $y=\\cos x$ reach its minimum, for $0\\le x\\le360$?',['$x$ ='],[180],'$\\cos x=-1$ at $x=\\mathbf{180}$','cos'],['Where does $y=\\tan x$ cross the $x$-axis, other than at $0$ and $360$?',['$x$ ='],[180],'$\\tan180°=0$','tan']],
 [['cos',['sin','-cos','cos2'],2],['sin',['cos','-cos','tan'],0],['tan',['tan-90','sin','cos2'],1]],
 [['sin','cos','It should start at $0$, because $\\sin0°=0$',['It should start at $-1$','It should cross at $45°$','Nothing is wrong'],1],['cos','-cos','It should start at $1$ and go down to $-1$ at $180°$',['It should start at $0$','It should go above $1$','Nothing is wrong'],3],['tan','tan-90',tanWrong[0],tanWrong.slice(1),2]],
 [['cos',['sin','cos2','-cos'],1,'tan-90',tanWrong[0],tanWrong.slice(1),1],['sin',['-cos','cos','tan'],2,'tan-90',tanWrong[0],tanWrong.slice(1),0],['cos',['sin','tan','-cos'],0,'tan-90',tanWrong[0],tanWrong.slice(1),3]]];
const exam={parts:[pick('cos',['sin','-cos','cos2'],3,'(a) Which sketch shows $y=\\cos x$?'),ch('(b) Choose one',['His graph is undefined at $0$, $180$ and $360$, but $\\tan x$ should be $0$ there and undefined at $90$ and $270$','$\\tan x$ can never be negative','The graph should stop at $1$ and $-1$','He should not have drawn the dashed lines'],1)],marks:3,
 ms:[['C','C2','(a) fully correct cos sketch with $1$ at the maximum and $-1$ at the minimum',''],['C','C1','(a) (C1) the right shape',''],['C','C1','(b) eg $\\tan90$ is undefined; the asymptotes should be at $90$ and $270$; it should go through $0$, $180$ and $360$','']],
 workedAnswer:'(a) '+facts.cos+P('cos')+'(b) Akram has drawn $y=\\tan(x-90)$. The real graph goes through $0$, $180$ and $360$, with asymptotes at $90$ and $270$:'+P('tan')};
const shadowExam={question:'(a) Sketch the graph of $y=\\sin x°$ for $0\\le x\\le360$<br><br>(b) Akram\'s sketch of $y=\\tan x°$ is shown. Explain why it is wrong.'+P('tan-90'),
 parts:[pick('sin',['cos','-cos','cos2'],2,'(a) Which sketch shows $y=\\sin x$?'),ch('(b) Choose one',['$\\tan x$ should be $0$ at $0$, $180$ and $360$, and undefined at $90$ and $270$','$\\tan x$ can never be negative','The graph should stop at $1$ and $-1$','He should not have drawn the dashed lines'],0)],marks:3,workedAnswer:facts.sin+P('sin')};
process.stdout.write(JSON.stringify({also:['15b'],title:'Graphs of sin, cos and tan',format:'sets3',sets:[S1,S2,S3,S4,S5],qs:build(D),exam,shadow:{qs:build(SD),exam:shadowExam}}));
