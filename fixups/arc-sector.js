// Upgrade: Paper 2H Q16, arc length of a sector, then the area of the circle. node arc-sector.js > exam5-q16-arc-sector.json
const RR=x=>Math.round(x*10)/10, PI=Math.PI;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const sf3=x=>{const p=Math.pow(10,2-Math.floor(Math.log10(Math.abs(x))));return Math.round(x*p)/p};
const num=(label,a,unit,tol)=>({type:'num',label,unit:unit||'',answer:a,tol:tol===undefined?0:tol});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const ftx=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):`\\frac{${n}}{${d}}`};
const piTx=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?`${n===1?'':n}\\pi`:`\\frac{${n===1?'':n}\\pi}{${d}}`};
// a sector OPQ: centre O at the bottom, angle th; labels for radius / arc / angle
function sector(th,o){const R=120,cx=170,cy=180,a0=(-90-th/2)*PI/180,a1=(-90+th/2)*PI/180;
  const P=[cx+R*Math.cos(a0),cy+R*Math.sin(a0)],Qp=[cx+R*Math.cos(a1),cy+R*Math.sin(a1)];
  let s=`<path d="M${cx} ${cy} L${RR(P[0])} ${RR(P[1])} A${R} ${R} 0 ${th>180?1:0} 1 ${RR(Qp[0])} ${RR(Qp[1])} Z" fill="#e3ecf8" stroke="#1f2a44" stroke-width="2"/>`;
  if(o.arcHi)s+=`<path d="M${RR(P[0])} ${RR(P[1])} A${R} ${R} 0 ${th>180?1:0} 1 ${RR(Qp[0])} ${RR(Qp[1])}" fill="none" stroke="#e65100" stroke-width="4"/>`;
  const r=26;s+=`<path d="M${RR(cx+r*Math.cos(a0))} ${RR(cy+r*Math.sin(a0))} A${r} ${r} 0 0 1 ${RR(cx+r*Math.cos(a1))} ${RR(cy+r*Math.sin(a1))}" fill="none" stroke="#c62828" stroke-width="1.6"/>`;
  const t=(x,y,v,an,c,sz,it)=>`<text x="${RR(x)}" y="${RR(y)}" text-anchor="${an||'middle'}" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="${sz||15}" fill="${c||'#111'}"${it?' font-style="italic"':''} stroke="#fff" stroke-width="3" paint-order="stroke">${v}</text>`;
  s+=t(cx,cy-r-12,o.ang||th+'°','middle','#c62828',14);
  s+=t(cx,cy+16,'O','middle','#111',16,true)+t(P[0]-12,P[1]-6,'P','middle','#111',16,true)+t(Qp[0]+12,Qp[1]-6,'Q','middle','#111',16,true);
  if(o.r){const m=[(cx+Qp[0])/2,(cy+Qp[1])/2];s+=t(m[0]+14,m[1]+6,o.r,'start')}
  if(o.arc)s+=t(cx,cy-R-16,o.arc,'middle','#e65100',15);
  return `<svg width="340" height="215" viewBox="0 ${o.arc?28:40} 340 ${o.arc?215:203}" style="display:block;margin:6px auto;max-width:100%">${s}</svg>`}
const S1='Arc length',S2='Area of a sector',S3='Radius from an arc length in terms of π',S4='From the arc to the area of the circle',S5='Exam-style: area of the circle';
function build(D){const qs=[];
  // Set 1: arc length = th/360 * 2 pi r, to 1 dp
  D[0].forEach(([r,th],k)=>{const v=th/360*2*PI*r;
    qs.push(Q(S1,k+1,`$OPQ$ is a sector of a circle with centre $O$ and radius $${r}$ cm.<br>Work out the length of the arc $PQ$.<br>Give your answer correct to 1 decimal place.`+sector(th,{r:r+' cm',arcHi:true,arc:'arc = ?'}),[num('arc =',RR(v),'cm',0.1)],
      [['M','M1',`for $\\frac{${th}}{360}\\times2\\times\\pi\\times${r}$`,''],['A','A1',`$${RR(v).toFixed(1)}$`,'awrt']],2,
      `Arc length $=\\frac{\\text{angle}}{360}\\times2\\pi r$<br>$=\\frac{${th}}{360}\\times2\\times\\pi\\times${r}=${piTx(th*2*r,360)}=${v.toFixed(3)}...$<br>$=\\mathbf{${RR(v).toFixed(1)}}$ cm`))});
  // Set 2: sector area = th/360 * pi r^2
  D[1].forEach(([r,th],k)=>{const v=th/360*PI*r*r;
    qs.push(Q(S2,k+1,`$OPQ$ is a sector of a circle with centre $O$ and radius $${r}$ cm.<br>Work out the area of the sector.<br>Give your answer correct to 1 decimal place.`+sector(th,{r:r+' cm'}),[num('area =',RR(v),'cm²',0.1)],
      [['M','M1',`for $\\frac{${th}}{360}\\times\\pi\\times${r}^2$`,''],['A','A1',`$${RR(v).toFixed(1)}$`,'awrt']],2,
      `Sector area $=\\frac{\\text{angle}}{360}\\times\\pi r^2$<br>$=\\frac{${th}}{360}\\times\\pi\\times${r}^2=${piTx(th*r*r,360)}=${v.toFixed(3)}...$<br>$=\\mathbf{${RR(v).toFixed(1)}}$ cm²`))});
  // Set 3: arc = (n/d) pi, angle th -> radius (exact)
  D[2].forEach(([n,d,th],k)=>{const r=(n/d)/(2*th/360);
    qs.push(Q(S3,k+1,`$OPQ$ is a sector of a circle with centre $O$.<br>The length of the arc $PQ$ is $${piTx(n,d)}$ cm.<br>Work out the radius of the circle.`+sector(th,{arcHi:true,arc:'arc = '+(d===1?`${n===1?'':n}π`:`${n}π/${d}`)+' cm',r:'r'}),[num('radius =',+r.toFixed(4),'cm',0.01)],
      [['M','M1',`for $\\frac{${th}}{360}\\times2\\pi r=${piTx(n,d)}$`,''],['A','A1',`$${+r.toFixed(4)}$`,'']],2,
      `$\\frac{${th}}{360}\\times2\\pi r=${piTx(n,d)}$<br>Divide both sides by $\\pi$: $${ftx(th,180)}\\,r=${ftx(n,d)}$<br>$r=${ftx(n,d)}\\div${ftx(th,180)}=\\mathbf{${+r.toFixed(4)}}$ cm`))});
  // Set 4: arc (decimal) and angle -> (a) radius (b) area of the circle, 3 sf
  D[3].forEach(([arc,th],k)=>{const r=arc/(th/360*2*PI),A=PI*r*r;
    qs.push(Q(S4,k+1,`$OPQ$ is a sector of a circle with centre $O$.<br>The length of the arc $PQ$ is $${arc}$ cm.<br>(a) Work out the radius, correct to 3 significant figures.<br>(b) Work out the area of the whole circle, correct to 3 significant figures.`+sector(th,{arcHi:true,arc:'arc = '+arc+' cm',r:'r'}),
      [num('(a) radius =',sf3(r),'cm',Math.pow(10,Math.floor(Math.log10(r))-2)),num('(b) area =',sf3(A),'cm²',Math.pow(10,Math.floor(Math.log10(A))-2))],
      [['M','M1',`for $\\frac{${th}}{360}\\times2\\pi r=${arc}$`,''],['M','M1',`for $\\pi\\times r^2$ with their $r$`,''],['A','A1',`$${r.toPrecision(3)}$ and $${A.toPrecision(3)}$`,'awrt']],3,
      `(a) $\\frac{${th}}{360}\\times2\\pi r=${arc}$ so $r=\\frac{${arc}}{${ftx(th,180)}\\pi}=${r.toFixed(4)}...=\\mathbf{${r.toPrecision(3)}}$ cm<br>(b) Area $=\\pi r^2=\\pi\\times${r.toFixed(4)}...^2=${A.toFixed(3)}...=\\mathbf{${A.toPrecision(3)}}$ cm² <span style="color:#666">(use the full value of $r$, not the rounded one)</span>`))});
  // Set 5: exam-style. arc = (n/d) pi, angle th -> area of the circle, 3 sf
  D[4].forEach(([n,d,th],k)=>qs.push(exQ(S5,k+1,n,d,th)));
  qs.forEach((q,i)=>q.num=String(i+1));return qs}
function exQ(set,pos,n,d,th){const r=(n/d)/(2*th/360),A=PI*r*r;
  const q=`$OPQ$ is a sector of a circle with centre $O$.<br>The length of the arc $PQ$ is $${piTx(n,d)}$ cm.<br>Work out the area of the circle.<br>Give your answer correct to 3 significant figures.`+sector(th,{arcHi:true});
  const ms=[['P','P1',`for forming an equation, e.g. $\\frac{${th}}{360}\\times2\\pi r=${piTx(n,d)}$`,''],['P','P1',`for finding the radius $(=${+r.toFixed(4)})$`,'or the diameter'],['P','P1','for the area of the circle, $\\pi\\times r^2$',''],['A','A1',`$${sf3(A)}$`,'awrt']];
  const w=`$\\frac{${th}}{360}\\times2\\pi r=${piTx(n,d)}$<br>Divide both sides by $\\pi$: $${ftx(th,180)}\\,r=${ftx(n,d)}$, so $r=${+r.toFixed(4)}$<br>Area of the circle $=\\pi r^2=\\pi\\times${+r.toFixed(4)}^2=${A.toFixed(3)}...$<br>$=\\mathbf{${sf3(A)}}$ cm²`;
  return Q(set,pos,q,[num('area =',sf3(A),'cm²',Math.pow(10,Math.floor(Math.log10(A))-2))],ms,4,w)}
const main=build([
  [[6,60],[9,50],[5,150]],
  [[5,72],[8,45],[12,110]],
  [[3,1,90],[4,1,60],[5,2,45]],
  [[8.4,45],[12.6,120],[9.42,80]],
  [[7,5,72],[9,4,90],[5,3,100]]]);
const ex=exQ('',1,17,10,72);
const exam={parts:[{type:'num',label:'area =',unit:'cm²',answer:56.7,min:56.7,max:56.8,show:'56.7'}],marks:4,
  ms:[['P','P1','for a process to form an equation, e.g. $\\frac{72}{360}\\times2\\pi r=\\frac{17\\pi}{10}$','or $0.2\\times2\\pi r=1.7\\pi$'],['P','P1','for a process to find the radius, e.g. $r=\\frac{1.7\\pi}{0.2\\times2\\pi}\\,(=4.25)$','or diameter $8.5$'],['P','P1','for a full process to find the area of the circle, e.g. $\\pi\\times4.25^2$',''],['A','A1','$56.7$','accept $56.7$ to $56.8$, or $\\frac{289\\pi}{16}$']],workedAnswer:ex.workedAnswer};
const shadowQs=build([
  [[8,50],[10,72],[4,135]],
  [[6,60],[9,80],[10,135]],
  [[2,1,60],[6,1,120],[7,3,70]],
  [[11.5,60],[16.4,150],[7.1,40]],
  [[9,5,108],[11,6,120],[13,4,150]]]);
const sxq=exQ('',1,13,5,52);
const shadowExam={question:sxq.question,parts:sxq.parts,marks:4,ms:sxq.ms,workedAnswer:sxq.workedAnswer};
process.stdout.write(JSON.stringify({title:'Arc length and sector area',format:'sets3',sets:[S1,S2,S3,S4,S5],qs:main,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
