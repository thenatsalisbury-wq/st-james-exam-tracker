// Upgrade: Paper 2H Q21, trigonometry in 3D shapes (cuboid ABCDEFGH). node trig-3d.js > exam5-q21-trig3d.json
const RR=x=>Math.round(x*10)/10, d1=x=>(Math.round(x*10)/10).toFixed(1);
const DEG=180/Math.PI, sin=d=>Math.sin(d/DEG), cos=d=>Math.cos(d/DEG), tan=d=>Math.tan(d/DEG);
const num=(label,a,unit,tol)=>({type:'num',label,unit:unit||'',answer:+(+a).toFixed(1),tol:tol===undefined?0.1:tol});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
// Cuboid like the exam: front face A B G F (F above A, G above B), back face D C H E (E above D, H above C).
// w = AB, dep = BC (= AD), h = AF. hi: triangle to shade, e.g. ['A','E','C']; lab: edges to label {AB:'8 cm'}; ang: {at:'E',of:['A','D'],text:'30°'}
function cub(w,dep,h,o){o=o||{};const S=Math.min(26,190/Math.max(w+dep*0.55,1),150/Math.max(h+dep*0.45,1)),ox=56,oy=30+(h+dep*0.45)*S;
  const dx=dep*0.55*S,dy=-dep*0.45*S;const P={A:[ox,oy],B:[ox+w*S,oy],G:[ox+w*S,oy-h*S],F:[ox,oy-h*S]};
  P.D=[P.A[0]+dx,P.A[1]+dy];P.C=[P.B[0]+dx,P.B[1]+dy];P.H=[P.G[0]+dx,P.G[1]+dy];P.E=[P.F[0]+dx,P.F[1]+dy];
  Object.keys(P).forEach(k=>{P[k]=[RR(P[k][0]),RR(P[k][1])]});
  const L=(a,b,dash,col,wd)=>`<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke="${col||'#1f2a44'}" stroke-width="${wd||1.8}"${dash?' stroke-dasharray="5 4"':''}/>`;
  let s='';
  if(o.hi)s+=`<polygon points="${o.hi.map(k=>P[k].join(',')).join(' ')}" fill="#ffcc80" fill-opacity=".55" stroke="none"/>`;
  [['A','B'],['B','G'],['G','F'],['F','A'],['B','C'],['C','H'],['H','G'],['F','E'],['E','H']].forEach(([a,b])=>{s+=L(a,b)});
  [['A','D'],['D','C'],['D','E']].forEach(([a,b])=>{s+=L(a,b,true,'#777')});
  if(o.hi){const T=o.hi;for(let i=0;i<T.length;i++)s+=L(T[i],T[(i+1)%T.length],false,'#e65100',2.6)}
  (o.extra||[]).forEach(([a,b])=>{s+=L(a,b,false,'#e65100',2.6)});
  const t=(x,y,v,an,st)=>`<text x="${RR(x)}" y="${RR(y)}" text-anchor="${an||'middle'}" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="15" fill="#111"${st?' font-style="italic"':''} stroke="#fff" stroke-width="3" paint-order="stroke">${v}</text>`;
  const off={A:[-11,8],B:[11,8],C:[12,4],D:[-12,-4],E:[-10,-8],F:[-11,-6],G:[11,8],H:[11,-8]};
  Object.entries(P).forEach(([k,p])=>{s+=t(p[0]+off[k][0],p[1]+off[k][1],k,'middle',true)});
  // edge labels: AB below, BC to the lower right, AF / BG on the side
  const lab=o.lab||{};
  if(lab.AB)s+=t((P.A[0]+P.B[0])/2,P.A[1]+15,lab.AB);
  if(lab.BC)s+=t((P.B[0]+P.C[0])/2+24,(P.B[1]+P.C[1])/2+8,lab.BC,'start');
  if(lab.AD)s+=t((P.A[0]+P.D[0])/2+8,(P.A[1]+P.D[1])/2+10,lab.AD,'start');
  if(lab.BG)s+=t(P.B[0]+8,(P.B[1]+P.G[1])/2,lab.BG,'start');
  if(lab.AF)s+=t(P.A[0]-8,(P.A[1]+P.F[1])/2,lab.AF,'end');
  if(lab.DC)s+=t((P.D[0]+P.C[0])/2,P.D[1]-10,lab.DC);
  if(lab.AE)s+=t((P.A[0]+P.E[0])/2-6,(P.A[1]+P.E[1])/2,lab.AE,'end');
  if(o.ang){const [v,a,b,txt]=o.ang,V=P[v],u=P[a],w2=P[b];const a1=Math.atan2(u[1]-V[1],u[0]-V[0]),a2=Math.atan2(w2[1]-V[1],w2[0]-V[0]);const r=22;
    let da=a2-a1;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;const sweep=da>0?1:0;
    s+=`<path d="M${RR(V[0]+r*Math.cos(a1))} ${RR(V[1]+r*Math.sin(a1))} A${r} ${r} 0 0 ${sweep} ${RR(V[0]+r*Math.cos(a2))} ${RR(V[1]+r*Math.sin(a2))}" fill="none" stroke="#c62828" stroke-width="1.8"/>`;
    const am=a1+da/2;s+=`<text x="${RR(V[0]+(r+14)*Math.cos(am))}" y="${RR(V[1]+(r+14)*Math.sin(am))}" text-anchor="middle" dominant-baseline="middle" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#c62828" stroke="#fff" stroke-width="3" paint-order="stroke">${txt}</text>`}
  const W=Math.ceil(P.C[0]+70),H=Math.ceil(oy+30);
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;margin:6px auto;max-width:100%">${s}</svg>`}
const S1='Diagonal of a face',S2='The longest diagonal',S3='Angle between a line and the base',S4='Using a given angle',S5='Exam-style: angle inside a cuboid';
const intro='The diagram shows the cuboid $ABCDEFGH$.';
function build(D){const qs=[];
  // Set 1: face diagonals. [w,dep,h,which] which: AC (base) or BH (right face B C H G) or AG (front face)
  D[0].forEach(([w,dep,h,which],k)=>{let a,b,nm,v,lab,tri;
    if(which==='AC'){a=w;b=dep;v=Math.hypot(w,dep);lab={AB:w+' cm',BC:dep+' cm',AF:h+' cm'};tri=['A','B','C']}
    else if(which==='BH'){a=dep;b=h;v=Math.hypot(dep,h);lab={AB:w+' cm',BC:dep+' cm',AF:h+' cm'};tri=['B','C','H']}
    else {a=w;b=h;v=Math.hypot(w,h);lab={AB:w+' cm',BC:dep+' cm',AF:h+' cm'};tri=['A','B','G']}
    const [p,q,r]=tri,side=`${p}${r}`;
    qs.push(Q(S1,k+1,`${intro}<br>Work out the length of $${side}$.<br>Give your answer correct to 1 decimal place.`+cub(w,dep,h,{lab,hi:tri}),[num(`$${side}$ =`,v,'cm')],
      [['M','M1',`for $${a}^2+${b}^2$`,`$(=${a*a+b*b})$`],['A','A1',`$${d1(v)}$`,'awrt']],2,
      `Triangle $${tri.join('')}$ has a right angle at $${q}$.<br>$${side}^2=${a}^2+${b}^2=${a*a+b*b}$<br>$${side}=\\sqrt{${a*a+b*b}}=${v.toFixed(3).replace(/\.?0+$/,'')}...=\\mathbf{${d1(v)}}$ cm`))});
  // Set 2: space diagonal AH (A to the opposite top corner H)
  D[1].forEach(([w,dep,h],k)=>{const ac2=w*w+dep*dep,v=Math.sqrt(ac2+h*h);
    qs.push(Q(S2,k+1,`${intro}<br>Work out the length of $AH$.<br>Give your answer correct to 1 decimal place.`+cub(w,dep,h,{lab:{AB:w+' cm',BC:dep+' cm',AF:h+' cm'},hi:['A','C','H']}),[num('$AH$ =',v,'cm')],
      [['M','M1',`for $AC^2=${w}^2+${dep}^2\\,(=${ac2})$`,''],['M','M1',`for $AH^2=${ac2}+${h}^2$`,`or $${w}^2+${dep}^2+${h}^2$`],['A','A1',`$${d1(v)}$`,'awrt']],3,
      `First the base diagonal: $AC^2=${w}^2+${dep}^2=${ac2}$<br>Triangle $ACH$ has a right angle at $C$, and $CH=${h}$<br>$AH^2=${ac2}+${h}^2=${ac2+h*h}$<br>$AH=\\sqrt{${ac2+h*h}}=\\mathbf{${d1(v)}}$ cm`))});
  // Set 3: angle between AH and the base ABCD = angle HAC
  D[2].forEach(([w,dep,h],k)=>{const ac=Math.hypot(w,dep),v=Math.atan(h/ac)*DEG;
    qs.push(Q(S3,k+1,`${intro}<br>Work out the size of the angle between $AH$ and the base $ABCD$.<br>Give your answer correct to 1 decimal place.`+cub(w,dep,h,{lab:{AB:w+' cm',BC:dep+' cm',AF:h+' cm'},hi:['A','C','H'],ang:['A','C','H','?']}),[num('angle =',v,'°')],
      [['M','M1',`for $AC=\\sqrt{${w}^2+${dep}^2}\\,(=${d1(ac)}...)$`,''],['M','M1',`for $\\tan(HAC)=\\frac{${h}}{${d1(ac)}...}$`,'or another complete method'],['A','A1',`$${d1(v)}$`,'awrt']],3,
      `The angle is $HAC$ (between $AH$ and the line $AC$ on the base).<br>$AC=\\sqrt{${w}^2+${dep}^2}=\\sqrt{${w*w+dep*dep}}=${ac.toFixed(4)}...$<br>$\\tan(HAC)=\\frac{${h}}{${ac.toFixed(4)}...}$<br>$HAC=\\tan^{-1}(${(h/ac).toFixed(4)}...)=\\mathbf{${d1(v)}}^\\circ$`))});
  // Set 4: triangle AED, right angle at D (AD on the base, DE upright). [AD, angle AED or AE, find]
  D[3].forEach(([ad,x,find],k)=>{let v,q,ms,w,dep=ad,wid=ad+3,h;
    if(find==='AE'){v=ad/sin(x);h=ad/tan(x);q=`Angle $AED=${x}^\\circ$ and $AD=${ad}$ cm.<br>Work out the length of $AE$.`;ms=[['M','M1',`for $\\sin ${x}=\\frac{${ad}}{AE}$`,''],['A','A1',`$${d1(v)}$`,'awrt']];w=`In triangle $AED$ the right angle is at $D$.<br>$AD$ is opposite the angle at $E$, $AE$ is the hypotenuse.<br>$\\sin ${x}^\\circ=\\frac{${ad}}{AE}$ so $AE=\\frac{${ad}}{\\sin ${x}^\\circ}=\\mathbf{${d1(v)}}$ cm`}
    else if(find==='ED'){v=ad/tan(x);h=v;q=`Angle $AED=${x}^\\circ$ and $AD=${ad}$ cm.<br>Work out the length of $ED$.`;ms=[['M','M1',`for $\\tan ${x}=\\frac{${ad}}{ED}$`,''],['A','A1',`$${d1(v)}$`,'awrt']];w=`In triangle $AED$ the right angle is at $D$.<br>$AD$ is opposite the angle at $E$, $ED$ is adjacent.<br>$\\tan ${x}^\\circ=\\frac{${ad}}{ED}$ so $ED=\\frac{${ad}}{\\tan ${x}^\\circ}=\\mathbf{${d1(v)}}$ cm`}
    else {v=Math.asin(ad/x)*DEG;h=Math.sqrt(x*x-ad*ad);q=`$AD=${ad}$ cm and $AE=${x}$ cm.<br>Work out the size of angle $AED$.`;ms=[['M','M1',`for $\\sin(AED)=\\frac{${ad}}{${x}}$`,''],['A','A1',`$${d1(v)}$`,'awrt']];w=`In triangle $AED$ the right angle is at $D$.<br>$\\sin(AED)=\\frac{${ad}}{${x}}$ so $AED=\\sin^{-1}\\left(\\frac{${ad}}{${x}}\\right)=\\mathbf{${d1(v)}}^\\circ$`}
    const lab={AD:ad+' cm'};if(find==='AN')lab.AE=x+' cm';
    qs.push(Q(S4,k+1,`${intro}<br>`+q+`<br>Give your answer correct to 1 decimal place.`+cub(wid,dep,h,{lab,hi:['A','D','E'],ang:find==='AN'?null:['E','A','D',x+'°']}),[num(find==='AN'?'angle $AED$ =':`$${find}$ =`,v,find==='AN'?'°':'cm')],ms,2,w))});
  // Set 5: exam-style. [AB (=DC), AD (=BC), angle AED] find angle AEC
  D[4].forEach(([w,ad,x],k)=>qs.push(exQ(S5,k+1,w,ad,x)));
  qs.forEach((q,i)=>q.num=String(i+1));return qs}
function exQ(set,pos,w,ad,x){const ae=ad/sin(x),ed=ad/tan(x),ce=Math.hypot(w,ed),ac=Math.hypot(w,ad),c=(ae*ae+ce*ce-ac*ac)/(2*ae*ce),v=Math.acos(c)*DEG;
  const lab={AB:w+' cm',BC:ad+' cm'};
  const q=`${intro}<br>Angle $AED=${x}^\\circ$<br>Calculate the size of angle $AEC$.<br>Give your answer correct to 1 decimal place.`+cub(w,ad,ed,{lab,hi:['A','E','C'],extra:[['E','D']],ang:['E','A','D',x+'°']});
  const ms=[['P','P1',`for $AC=\\sqrt{${w}^2+${ad}^2}\\,(=${d1(ac)}...)$`,''],['P','P1',`for $AE=\\frac{${ad}}{\\sin ${x}}\\,(=${d1(ae)}...)$`,'first two marks in either order'],['P','P1',`for $CE$ ${w===ad?`$=AE$ (by symmetry)`:`$=\\sqrt{${w}^2+ED^2}$`} or starting the cosine rule`,''],['P','P1','for a correct method for angle $AEC$','e.g. $\\cos(AEC)=\\frac{AE^2+CE^2-AC^2}{2\\times AE\\times CE}$'],['A','A1',`$${d1(v)}$`,'awrt']];
  const wk=`$AC=\\sqrt{${w}^2+${ad}^2}=${ac.toFixed(3)}...$<br>Triangle $AED$: $AE=\\frac{${ad}}{\\sin ${x}^\\circ}=${ae.toFixed(3)}...$ and $ED=\\frac{${ad}}{\\tan ${x}^\\circ}=${ed.toFixed(3)}...$<br>`+
    (w===ad?`$CE=AE=${ae.toFixed(3)}...$ (the base is a square)<br>`:`Triangle $EDC$: $CE=\\sqrt{${w}^2+${ed.toFixed(3)}...^2}=${ce.toFixed(3)}...$<br>`)+
    `$\\cos(AEC)=\\frac{AE^2+CE^2-AC^2}{2\\times AE\\times CE}=${c.toFixed(4)}...$<br>$AEC=\\mathbf{${d1(v)}}^\\circ$`;
  return Object.assign(Q(set,pos,q,[num('angle $AEC$ =',v,'°',0.15)],ms,5,wk),{_v:v})}
const main=build([
  [[8,6,5,'AC'],[7,4,3,'AC'],[6,5,12,'BH']],
  [[8,6,5],[4,4,7],[10,3,6]],
  [[8,6,5],[4,4,7],[10,3,6]],
  [[5,40,'AE'],[6,35,'ED'],[3,7,'AN']],
  [[5,5,40],[6,6,35],[6,4,30]]]);
const ex=exQ('',1,4,4,30);
const exam={parts:[{type:'num',label:'angle $AEC$ =',unit:'°',answer:41.4,min:40.9,max:41.5,show:'41.4'}],marks:5,
  ms:[['P','P1','for a process to find $AC$, e.g. $AC^2=4^2+4^2$ or $AC=5.65...$','first two marks in either order'],['P','P1','for a process to find $AE$ or $CE$, e.g. $4\\div\\sin 30\\,(=8)$',''],['P','P1','for starting a process to find angle $AEC$','e.g. $5.656...^2=8^2+8^2-2\\times8\\times8\\cos(AEC)$'],['P','P1','for correct order of operations leading to $\\cos(AEC)=0.75$','or $AEC=2\\sin^{-1}\\left(\\frac{5.656...\\div2}{8}\\right)$'],['A','A1','$41.4$','accept $40.9$ to $41.5$']],
  workedAnswer:ex.workedAnswer};
const shadowQs=build([
  [[12,5,4,'AC'],[9,4,6,'AC'],[5,8,6,'BH']],
  [[6,5,4],[7,3,9],[5,5,5]],
  [[6,5,4],[7,3,9],[5,5,5]],
  [[6,50,'AE'],[4,30,'ED'],[5,9,'AN']],
  [[3,3,35],[7,7,25],[5,3,40]]]);
const sx=exQ('',1,6,6,32);
const shadowExam={question:sx.question,parts:[num('angle $AEC$ =',sx._v,'°',0.15)],marks:5,ms:sx.ms,workedAnswer:sx.workedAnswer};
[...main,...shadowQs].forEach(q=>{delete q._v});delete ex._v;
process.stdout.write(JSON.stringify({title:'Trigonometry in 3D shapes',format:'sets3',sets:[S1,S2,S3,S4,S5],qs:main,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
