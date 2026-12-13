// Upgrade: Paper 3H Q18, area of a triangle using the sine rule and ½ab sin C. node sine-area-rule.js > exam6-q18-sine-area-rule.json
const RR=x=>Math.round(x*10)/10, D=Math.PI/180;
const sin=d=>Math.sin(d*D), cos=d=>Math.cos(d*D), asin=x=>Math.asin(x)/D;
const p3=x=>x.toPrecision(3), sf3=x=>+x.toPrecision(3), d1=x=>(Math.round(x*10)/10).toFixed(1);
const tol3=x=>Math.pow(10,Math.floor(Math.log10(Math.abs(x)))-2);
const num=(label,a,unit,tol)=>({type:'num',label,unit:unit||'',answer:a,tol:tol||0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
// triangle C (left), B (right, on the base), A (top): from CB, angle B, BA. lab: {CB,BA,CA,B,A,C} text; hi: side to highlight
function tri(CB,Bd,BA,lab,hi){const C=[0,0],B=[CB,0],A=[CB-BA*cos(Bd),BA*sin(Bd)];const xs=[C[0],B[0],A[0]],ys=[0,A[1]];
  const x0=Math.min(...xs),x1=Math.max(...xs),y1=Math.max(...ys),sc=Math.min(300/(x1-x0),170/(y1||1)),pad=40;
  const P=p=>[RR(pad+(p[0]-x0)*sc),RR(pad+(y1-p[1])*sc)];const c=P(C),b=P(B),a=P(A),W=RR((x1-x0)*sc+pad*2),H=RR(y1*sc+pad*2);
  const t=(x,y,v,col,an,sz,it)=>`<text x="${RR(x)}" y="${RR(y)}" text-anchor="${an||'middle'}" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="${sz||15}" fill="${col||'#111'}"${it?' font-style="italic"':''} stroke="#fff" stroke-width="3" paint-order="stroke">${v}</text>`;
  const side=(p,q,key)=>`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${hi===key?'#e65100':'#1f2a44'}" stroke-width="${hi===key?3:1.8}"/>`;
  let s=side(c,b,'CB')+side(b,a,'BA')+side(c,a,'CA');
  const mid=(p,q,dx,dy,v,col)=>t((p[0]+q[0])/2+dx,(p[1]+q[1])/2+dy,v,col||'#1565c0');
  if(lab.CB)s+=mid(c,b,0,16,lab.CB);if(lab.CA)s+=mid(c,a,-14,-12,lab.CA);if(lab.BA)s+=mid(b,a,24,4,lab.BA,undefined);
  const arc=(V,U1,U2,txt,r)=>{r=r||22;const a1=Math.atan2(U1[1]-V[1],U1[0]-V[0]),a2=Math.atan2(U2[1]-V[1],U2[0]-V[0]);let da=a2-a1;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;
    const m=a1+da/2;return `<path d="M${RR(V[0]+r*Math.cos(a1))} ${RR(V[1]+r*Math.sin(a1))} A${r} ${r} 0 0 ${da>0?1:0} ${RR(V[0]+r*Math.cos(a2))} ${RR(V[1]+r*Math.sin(a2))}" fill="none" stroke="#c62828" stroke-width="1.5"/>`+t(V[0]+(r+15)*Math.cos(m),V[1]+(r+15)*Math.sin(m),txt,'#c62828','middle',13)};
  if(lab.B)s+=arc(b,c,a,lab.B);if(lab.A)s+=arc(a,b,c,lab.A,26);if(lab.C)s+=arc(c,b,a,lab.C,30);
  s+=t(c[0]-12,c[1]+4,'C','#111','middle',16,true)+t(b[0]+4,b[1]+16,'B','#111','middle',16,true)+t(a[0]+10,a[1]-8,'A','#111','middle',16,true);
  return `<svg width="${W+30}" height="${H}" viewBox="0 0 ${W+30} ${H}" style="display:block;margin:6px auto;max-width:100%">${s}</svg>`}
// BA from CB, CA and angle B (cosine rule quadratic, positive root)
const baFrom=(CB,CA,Bd)=>{const p=-2*CB*cos(Bd),q=CB*CB-CA*CA;return (-p+Math.sqrt(p*p-4*q))/2};
const S1='Area = ½ab sin C',S2='Sine rule: finding an angle',S3='The angle between the two sides',S4='Cosine rule: finding a side',S5='Exam-style: area when the angle is not between the sides';
function build(Dd){const qs=[];
  // Set 1: [CB, BA, B]
  Dd[0].forEach(([cb,ba,B],k)=>{const A=0.5*cb*ba*sin(B);
    qs.push(Q(S1,k+1,`The diagram shows triangle $ABC$.<br>Work out the area of triangle $ABC$. Give your answer correct to 3 significant figures.`+tri(cb,B,ba,{CB:cb+' cm',BA:ba+' cm',B:B+'°'}),[num('area =',sf3(A),'cm²',tol3(A))],
      [['M','M1',`for $\\frac12\\times${cb}\\times${ba}\\times\\sin ${B}$`,''],['A','A1',`$${p3(A)}$`,'']],2,
      `The ${B}° angle is between the two sides, so use area $=\\frac12ab\\sin C$<br>$\\frac12\\times${cb}\\times${ba}\\times\\sin ${B}^\\circ=${A.toFixed(4)}...=\\mathbf{${p3(A)}}$ cm²`))});
  // Set 2: sine rule for angle A. [CB, CA, B]
  Dd[1].forEach(([cb,ca,B],k)=>{const ba=baFrom(cb,ca,B),Aang=asin(cb*sin(B)/ca);
    qs.push(Q(S2,k+1,`The diagram shows triangle $ABC$.<br>Work out the size of angle $CAB$. Give your answer correct to 1 decimal place.`+tri(cb,B,ba,{CB:cb+' cm',CA:ca+' cm',B:B+'°',A:'?'}),[num('angle $CAB$ =',+d1(Aang),'°',0.1)],
      [['M','M1',`for $\\frac{\\sin A}{${cb}}=\\frac{\\sin ${B}}{${ca}}$`,''],['A','A1',`$${d1(Aang)}$`,'awrt']],2,
      `Sine rule with the pairs (side ${cb}, angle $A$) and (side ${ca}, angle ${B}°): $\\frac{\\sin A}{${cb}}=\\frac{\\sin ${B}^\\circ}{${ca}}$<br>$\\sin A=\\frac{${cb}\\times\\sin ${B}^\\circ}{${ca}}=${(cb*sin(B)/ca).toFixed(4)}...$<br>$A=\\sin^{-1}(${(cb*sin(B)/ca).toFixed(4)}...)=\\mathbf{${d1(Aang)}}^\\circ$`))});
  // Set 3: angles A (sine rule) then C = 180 - B - A
  Dd[2].forEach(([cb,ca,B],k)=>{const ba=baFrom(cb,ca,B),Aang=asin(cb*sin(B)/ca),C=180-B-Aang;
    qs.push(Q(S3,k+1,`The diagram shows triangle $ABC$.<br>(a) Work out angle $CAB$.<br>(b) Work out angle $ACB$, the angle between the sides of length $${cb}$ cm and $${ca}$ cm.<br>Give your answers correct to 1 decimal place.`+tri(cb,B,ba,{CB:cb+' cm',CA:ca+' cm',B:B+'°',C:'?'}),
      [num('(a) angle $CAB$ =',+d1(Aang),'°',0.1),num('(b) angle $ACB$ =',+d1(C),'°',0.15)],
      [['M','M1',`for $\\sin A=\\frac{${cb}\\sin ${B}}{${ca}}$`,''],['M','M1',`for $180-${B}-A$`,''],['A','A1',`$${d1(Aang)}$ and $${d1(C)}$`,'awrt']],3,
      `(a) $\\sin A=\\frac{${cb}\\times\\sin ${B}^\\circ}{${ca}}$, so $A=\\mathbf{${d1(Aang)}}^\\circ$<br>(b) Angles in a triangle: $180-${B}-${Aang.toFixed(3)}...=\\mathbf{${d1(C)}}^\\circ$ <span style="color:#666">(use the unrounded value of $A$)</span><br>This is the angle <b>between</b> the two known sides, so it is the one the area rule needs.`))});
  // Set 4: cosine rule for CA. [CB, BA, B]
  Dd[3].forEach(([cb,ba,B],k)=>{const ca=Math.sqrt(cb*cb+ba*ba-2*cb*ba*cos(B));
    qs.push(Q(S4,k+1,`The diagram shows triangle $ABC$.<br>Work out the length of $AC$. Give your answer correct to 3 significant figures.`+tri(cb,B,ba,{CB:cb+' cm',BA:ba+' cm',B:B+'°',CA:'?'},'CA'),[num('$AC$ =',sf3(ca),'cm',tol3(ca))],
      [['M','M1',`for $${cb}^2+${ba}^2-2\\times${cb}\\times${ba}\\times\\cos ${B}$`,''],['A','A1',`$${p3(ca)}$`,'']],2,
      `Cosine rule: $AC^2=${cb}^2+${ba}^2-2\\times${cb}\\times${ba}\\times\\cos ${B}^\\circ=${(ca*ca).toFixed(3)}...$<br>$AC=\\sqrt{${(ca*ca).toFixed(3)}...}=${ca.toFixed(4)}...=\\mathbf{${p3(ca)}}$ cm`))});
  // Set 5: exam-style. [CB, CA, B]
  Dd[4].forEach(([cb,ca,B],k)=>qs.push(exQ(S5,k+1,cb,ca,B)));
  qs.forEach((q,i)=>q.num=String(i+1));return qs}
function exQ(set,pos,cb,ca,B){const ba=baFrom(cb,ca,B),Aang=asin(cb*sin(B)/ca),C=180-B-Aang,area=0.5*cb*ca*sin(C);
  const q=`The diagram shows triangle $ABC$.`+tri(cb,B,ba,{CB:cb+' cm',CA:ca+' cm',B:B+'°'})+`Work out the area of triangle $ABC$. Give your answer correct to 3 significant figures.`;
  const ms=[['P','P1',`for starting to find angle $CAB$, e.g. $\\frac{\\sin A}{${cb}}=\\frac{\\sin ${B}}{${ca}}$`,'or the cosine rule to find $AB$'],['P','P1',`for angle $CAB$ $(=${Aang.toFixed(2)}...)$`,`or $AB=${ba.toFixed(3)}...$`],['P','P1',`for $\\frac12\\times${cb}\\times${ca}\\times\\sin(180-${B}-${Aang.toFixed(2)}...)$`,`or $\\frac12\\times${cb}\\times AB\\times\\sin ${B}$`],['A','A1',`$${p3(area)}$`,'awrt']];
  const w=`The ${B}° angle is <b>not</b> between the two given sides, so first find the angle that is.<br>Sine rule: $\\sin A=\\frac{${cb}\\times\\sin ${B}^\\circ}{${ca}}$, so $A=${Aang.toFixed(3)}...^\\circ$<br>Angle $ACB=180-${B}-${Aang.toFixed(3)}...=${C.toFixed(3)}...^\\circ$<br>Area $=\\frac12\\times${cb}\\times${ca}\\times\\sin ${C.toFixed(3)}...^\\circ=${area.toFixed(4)}...=\\mathbf{${p3(area)}}$ cm²`;
  return Object.assign(Q(set,pos,q,[num('area =',sf3(area),'cm²',tol3(area))],ms,4,w),{_a:area})}
const main=build([
  [[7,9,50],[6.5,8.2,72],[12,5.5,118]],
  [[6,11,105],[4.5,8.6,120],[7.2,12.5,98]],
  [[5,10,115],[6.4,9.5,100],[3.8,7.1,125]],
  [[8,6,40],[9.5,7.2,105],[11,14,62]],
  [[6.2,11.4,108],[4.8,8.9,124],[7.5,13.6,96]]]);
const ex=exQ('',1,5.4,9.8,110);
const exam={parts:[{type:'num',label:'area =',unit:'cm²',answer:16.6,min:16.5,max:16.6,show:'16.6'}],marks:4,
  ms:[['P','P1','for starting to find angle $CAB$, e.g. $\\frac{\\sin A}{5.4}=\\frac{\\sin110}{9.8}$','or start of the cosine rule for $AB$: $9.8^2=5.4^2+AB^2-2\\times5.4\\times AB\\times\\cos110$'],['P','P1','for a complete process to find angle $CAB$ $(=31.18...)$','or $AB=6.53...$; can be implied by $BCA=38.8...$'],['P','P1','for $\\frac12\\times5.4\\times9.8\\times\\sin(180-110-31.18...)$','or $\\frac12\\times5.4\\times6.53...\\times\\sin110$'],['A','A1','$16.6$','accept $16.5$ to $16.6$']],workedAnswer:ex.workedAnswer};
const shadowQs=build([
  [[8,10,45],[5.5,9.1,64],[11,6.5,122]],
  [[5,10.5,112],[6.8,9.9,95],[4.2,7.6,130]],
  [[6,12,108],[5.2,8.8,115],[7,10.4,102]],
  [[9,7,48],[6.4,8.1,112],[12,10,70]],
  [[5.8,10.2,115],[6.6,12.1,100],[4.4,8.3,128]]]);
const sx=exQ('',1,6.1,10.7,104);
const shadowExam={question:sx.question,parts:sx.parts,marks:4,ms:sx.ms,workedAnswer:sx.workedAnswer};
[...main,...shadowQs].forEach(q=>delete q._a);
process.stdout.write(JSON.stringify({title:'Sine rule and area of a triangle',format:'sets3',sets:[S1,S2,S3,S4,S5],qs:main,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
