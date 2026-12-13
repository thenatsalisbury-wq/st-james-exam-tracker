// Upgrade: Paper 3F Q22a+b / 3H Q2a+b, inequalities on number lines. node number-line-inequalities.js > exam3-q22a-number-line-inequalities.json
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
// options: the first one is right; it is moved to position pos
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const neg=v=>v<0?'−'+(-v):String(v);
const tx=v=>v<0?'-'+(-v):String(v);
// an inequality: lo/hi are numbers or null (no end); loIn/hiIn: end included
const I=(v,lo,loIn,hi,hiIn)=>({v,lo,loIn,hi,hiIn});
function itex(q){const {v,lo,loIn,hi,hiIn}=q;
 if(lo!=null&&hi!=null)return `${tx(lo)}${loIn?'\\leqslant':'\\lt'} ${v}${hiIn?'\\leqslant':'\\lt'} ${tx(hi)}`;
 if(lo!=null)return `${v}${loIn?'\\geqslant':'\\gt'} ${tx(lo)}`;
 return `${v}${hiIn?'\\leqslant':'\\lt'} ${tx(hi)}`}
const T=q=>'$'+itex(q)+'$';
// number line from -4 to 5, like the paper; small: a picture for a multiple choice option
function line(q,small){const W=small?250:330,x0=small?16:22,step=small?24:31,X=n=>x0+(n+4)*step,AY=small?44:56,LY=small?22:28,r=small?5:6.5;
 let s=`<svg viewBox="0 0 ${W} ${small?66:82}" width="${W}" style="max-width:100%;display:block;margin:6px auto" font-family="Times New Roman,serif" font-weight="normal" font-size="${small?13:16}">`;
 s+=`<line x1="${X(-4)-8}" y1="${AY}" x2="${X(5)+18}" y2="${AY}" stroke="#111" stroke-width="1.4"/><polygon points="${X(5)+22},${AY} ${X(5)+13},${AY-4} ${X(5)+13},${AY+4}" fill="#111"/>`;
 for(let n=-4;n<=5;n++)s+=`<line x1="${X(n)}" y1="${AY-6}" x2="${X(n)}" y2="${AY}" stroke="#111" stroke-width="1.2"/><text x="${X(n)}" y="${AY+(small?15:19)}" text-anchor="middle">${neg(n)}</text>`;
 s+=`<text x="${X(5)+20}" y="${AY-9}" font-style="italic">${q?q.v:'x'}</text>`;
 if(q){const a=q.lo!=null?X(q.lo):X(-4)-6,b=q.hi!=null?X(q.hi):X(5)+12;
  s+=`<line x1="${q.lo!=null?a+r:a}" y1="${LY}" x2="${q.hi!=null?b-r:b}" y2="${LY}" stroke="#111" stroke-width="2"/>`;
  if(q.lo==null)s+=`<polygon points="${a-6},${LY} ${a+3},${LY-4.5} ${a+3},${LY+4.5}" fill="#111"/>`;
  if(q.hi==null)s+=`<polygon points="${b+6},${LY} ${b-3},${LY-4.5} ${b-3},${LY+4.5}" fill="#111"/>`;
  if(q.lo!=null)s+=`<circle cx="${a}" cy="${LY}" r="${r}" fill="${q.loIn?'#111':'#fff'}" stroke="#111" stroke-width="1.6"/>`;
  if(q.hi!=null)s+=`<circle cx="${b}" cy="${LY}" r="${r}" fill="${q.hiIn?'#111':'#fff'}" stroke="#111" stroke-width="1.6"/>`}
 return s+'</svg>'}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
// three different wrong versions of an inequality
function wrongs(q){const c=[],add=w=>{if(!same(w,q)&&!c.some(x=>same(x,w)))c.push(w)};
 if(q.lo!=null&&q.hi!=null){add(I(q.v,q.lo,!q.loIn,q.hi,!q.hiIn));add(I(q.v,q.lo,!q.loIn,q.hi,q.hiIn));add(I(q.v,q.lo,q.loIn,q.hi,!q.hiIn));add(I(q.v,q.lo+1,q.loIn,q.hi,q.hiIn))}
 else if(q.lo!=null){add(I(q.v,q.lo,!q.loIn,null,false));add(I(q.v,null,false,q.lo,q.loIn));add(I(q.v,null,false,q.lo,!q.loIn))}
 else{add(I(q.v,null,false,q.hi,!q.hiIn));add(I(q.v,q.hi,q.hiIn,null,false));add(I(q.v,q.hi,!q.hiIn,null,false))}
 return c.slice(0,3)}
const readPart=(q,pos)=>ch('Which inequality is shown?',[q,...wrongs(q)].map(T),pos);
// picture choice: four full-size number lines A to D in the label, then choose the letter (exactly one is right)
const drawPart=(q,pos,label)=>{const o=wrongs(q);o.splice(pos,0,q);
 const pics=o.map((w,i)=>`<div style="display:flex;align-items:center;gap:6px;margin:2px 0"><b style="font-size:17px;width:18px">${'ABCD'[i]}</b><div style="flex:1;min-width:0">${line(w)}</div></div>`).join('');
 return {type:'choice',label:(label||'Which number line shows the inequality?')+pics+'<div style="margin-top:4px">Choose A, B, C or D</div>',options:['A','B','C','D'],answer:pos}};
const readWork=q=>{const e=[];if(q.lo!=null)e.push(`${q.loIn?'Filled':'Open'} circle at $${tx(q.lo)}$: $${tx(q.lo)}$ is ${q.loIn?'':'<b>not</b> '}included, so $${q.loIn?(q.hi!=null?'\\leqslant':'\\geqslant'):(q.hi!=null?'\\lt':'\\gt')}$`);
 if(q.hi!=null)e.push(`${q.hiIn?'Filled':'Open'} circle at $${tx(q.hi)}$: $${tx(q.hi)}$ is ${q.hiIn?'':'<b>not</b> '}included, so $${q.hiIn?'\\leqslant':'\\lt'}$`);
 if(q.lo==null||q.hi==null)e.push(`The arrow points ${q.lo!=null?'right, to bigger numbers':'left, to smaller numbers'}`);
 return e.join('<br>')+`<br>$\\mathbf{${itex(q)}}$`};
const drawWork=q=>`${q.lo!=null?`$${tx(q.lo)}$ ${q.loIn?'is included: <b>filled</b> circle':'is not included: <b>open</b> circle'}`:'No lower end: the line goes on to the left'}<br>${q.hi!=null?`$${tx(q.hi)}$ ${q.hiIn?'is included: <b>filled</b> circle':'is not included: <b>open</b> circle'}`:'No upper end: the line goes on to the right'}`+line(q);
const S1='Reading one-sided inequalities',S2='Reading two-sided inequalities',S3='Integers in an inequality',S4='Showing an inequality',S5='Exam-style: read and show';
function build(D){const qs=[];
 D[0].forEach(([q,pos],k)=>qs.push(Q(S1,k+1,`Write down the inequality shown on the number line.`+line(q),[readPart(q,pos)],[['B','B1',T(q),'oe']],1,readWork(q))));
 D[1].forEach(([q,pos],k)=>qs.push(Q(S2,k+1,`Write down the inequality shown on the number line.`+line(q),[readPart(q,pos)],[['B','B1',T(q),'oe']],1,readWork(q))));
 D[2].forEach(([q,ask],k)=>{let lo=q.lo!=null?(q.loIn?q.lo:q.lo+1):null,hi=q.hi!=null?(q.hiIn?q.hi:q.hi-1):null,a,txt,w;
  if(ask==='min'){a=lo;txt=`Write down the smallest integer that satisfies ${T(q)}`;w=`${q.loIn?`$${tx(q.lo)}$ is included`:`$${tx(q.lo)}$ is not included, so start at the next integer`}<br>Smallest integer: $\\mathbf{${tx(a)}}$`}
  else if(ask==='max'){a=hi;txt=`Write down the largest integer that satisfies ${T(q)}`;w=`${q.hiIn?`$${tx(q.hi)}$ is included`:`$${tx(q.hi)}$ is not included, so stop at the integer before`}<br>Largest integer: $\\mathbf{${tx(a)}}$`}
  else{const L=[];for(let n=lo;n<=hi;n++)L.push(n);a=L.length;txt=`How many integers satisfy ${T(q)}?`;w=`The integers are $${L.map(tx).join(',\\ ')}$<br>${q.loIn?'':`$${tx(q.lo)}$ is not included. `}${q.hiIn?'':`$${tx(q.hi)}$ is not included.`}<br>That is $\\mathbf{${a}}$ integers`}
  qs.push(Q(S3,k+1,txt,[num(ask==='count'?'How many?':'Integer',a)],[['B','B1',`$${tx(a)}$`,'cao']],1,w))});
 D[3].forEach(([q,pos],k)=>qs.push(Q(S4,k+1,`Show the inequality ${T(q)} on a number line.`,[drawPart(q,pos)],q.lo!=null&&q.hi!=null?[['B','B2','fully correct',''],['B','B1','(B1) line between the right numbers, or one circle right','']]:[['B','B1','correct circle and direction','']],q.lo!=null&&q.hi!=null?2:1,drawWork(q))));
 D[4].forEach(([a,pa,b,pb],k)=>qs.push(Q(S5,k+1,`(a) Write down the inequality shown on the number line below.`+line(a)+`(b) Show the inequality ${T(b)} on a number line.`,
  [Object.assign(readPart(a,pa),{label:'(a) Which inequality is shown?'}),drawPart(b,pb,'(b) Which number line shows the inequality?')],
  [['B','B1',`(a) ${T(a)}`,'oe'],['B','B2','(b) fully correct',''],['B','B1','(b) (B1) line between the right numbers, or one circle right','']],3,`(a) ${readWork(a)}<br>(b) ${drawWork(b)}`)));
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([
 [[I('x',2,true,null,false),1],[I('x',null,false,-1,false),2],[I('x',0,false,null,false),0]],
 [[I('x',-2,true,3,false),3],[I('x',-4,false,1,true),1],[I('x',-1,false,4,false),2]],
 [[I('x',-2,false,null,false),'min'],[I('y',null,false,4,true),'max'],[I('y',-2,false,3,true),'count']],
 [[I('x',-2,true,null,false),2],[I('x',null,false,3,false),0],[I('y',-1,false,2,true),1]],
 [[I('x',1,false,null,false),3,I('y',-2,true,3,false),0],[I('x',null,false,2,true),1,I('y',-4,false,1,true),2],[I('x',-3,true,null,false),0,I('y',-1,true,5,false),3]]]);
const ea=I('x',-1,false,null,false),eb=I('y',-3,false,4,true);
const exam={parts:[Object.assign(readPart(ea,2),{label:'(a) Which inequality is shown?'}),drawPart(eb,1,'(b) Which number line shows $-3\\lt y\\leqslant 4$?')],marks:3,
 ms:[['B','B1','(a) $x\\gt -1$','oe eg $-1\\lt x$; a letter must be shown'],['B','B2','(b) fully correct diagram',''],['B','B1','(b) (B1) line from $-3$ to $4$, or open circle at $-3$, or filled circle at $4$','']],
 workedAnswer:`(a) ${readWork(ea)}<br>(b) ${drawWork(eb)}`};
const shadowQs=build([
 [[I('x',-3,true,null,false),2],[I('x',null,false,2,false),0],[I('x',1,false,null,false),1]],
 [[I('x',-1,true,4,false),0],[I('x',-3,false,2,true),2],[I('x',0,false,3,false),1]],
 [[I('x',2,false,null,false),'min'],[I('y',null,false,-1,false),'max'],[I('y',-2,true,3,false),'count']],
 [[I('x',1,true,null,false),1],[I('x',null,false,-2,false),3],[I('y',-3,false,1,true),0]],
 [[I('x',-2,false,null,false),2,I('y',-1,true,4,false),1],[I('x',null,false,3,true),0,I('y',-3,false,2,true),3],[I('x',0,true,null,false),1,I('y',-2,true,1,false),2]]]);
const sa=I('x',2,false,null,false),sb=I('y',-2,false,3,true);
const shadowExam={question:'(a) Write down the inequality shown on the number line below.'+line(sa)+'(b) On the number line below, show the inequality $-2\\lt y\\leqslant 3$'+line(null).replace('>x</text>','>y</text>'),
 parts:[Object.assign(readPart(sa,1),{label:'(a) Which inequality is shown?'}),drawPart(sb,0,'(b) Which number line shows $-2\\lt y\\leqslant 3$?')],marks:3,workedAnswer:`(a) ${readWork(sa)}<br>(b) ${drawWork(sb)}`};
process.stdout.write(JSON.stringify({also:['22b'],title:'Inequalities on number lines',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
