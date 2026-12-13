// Upgrade: Paper 2H Q22, pressure with surds (rationalising the denominator). node pressure-surds.js > exam5-q22-pressure-surds.json
const RR=x=>Math.round(x*10)/10;
const num=(label,a,unit,tol)=>({type:'num',label,unit:unit||'',answer:a,tol:tol||0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const sx=(k,v)=>`${k===1?'':k}\\sqrt{${v}}`;
// a cuboid sitting on a table, with the force arrow and labels
function block(o){const W=200,H=o.tall?110:80,D=46,x0=90,y0=150;let s='';
  s+=`<rect x="20" y="${y0}" width="360" height="12" fill="#d7ccc8" stroke="#8d6e63"/>`;
  s+=`<polygon points="${x0},${y0} ${x0+W},${y0} ${x0+W+D},${y0-D*0.6} ${x0+D},${y0-D*0.6}" fill="#ffe0b2" stroke="#1f2a44" stroke-width="1.6"/>`;
  s+=`<rect x="${x0}" y="${y0-H}" width="${W}" height="${H}" fill="#cfd8e6" stroke="#1f2a44" stroke-width="1.8"/>`;
  s+=`<polygon points="${x0},${y0-H} ${x0+W},${y0-H} ${x0+W+D},${y0-H-D*0.6} ${x0+D},${y0-H-D*0.6}" fill="#e3e9f3" stroke="#1f2a44" stroke-width="1.8"/>`;
  s+=`<polygon points="${x0+W},${y0} ${x0+W+D},${y0-D*0.6} ${x0+W+D},${y0-H-D*0.6} ${x0+W},${y0-H}" fill="#b8c4d6" stroke="#1f2a44" stroke-width="1.8"/>`;
  const t=(x,y,v,a,c)=>`<text x="${x}" y="${y}" text-anchor="${a||'middle'}" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="15" fill="${c||'#111'}">${v}</text>`;
  if(o.h)s+=`<line x1="${x0-12}" y1="${y0}" x2="${x0-12}" y2="${y0-H}" stroke="#555" stroke-width="1.2"/>`+t(x0-18,y0-H/2,o.h,'end');
  if(o.vol)s+=t(x0+W/2,y0-H/2,o.vol);
  if(o.force){const fx=x0+W/2+D/2;s+=`<line x1="${fx}" y1="${y0-H-D*0.6-46}" x2="${fx}" y2="${y0-H-D*0.3}" stroke="#c62828" stroke-width="3"/><path d="M${fx-7} ${y0-H-D*0.3-12} L${fx} ${y0-H-D*0.3} L${fx+7} ${y0-H-D*0.3-12}Z" fill="#c62828"/>`+t(fx+10,y0-H-D*0.6-36,o.force,'start','#c62828')}
  if(o.base)s+=t(x0+W/2+D/2,y0+28,o.base,'middle','#8a5a00');
  const top=y0-H-D*0.6-(o.force?60:14);
  return `<svg width="400" height="${y0+(o.base?44:22)-top}" viewBox="0 ${top} 400 ${y0+(o.base?44:22)-top}" style="display:block;margin:6px auto;max-width:100%">${s}</svg>`}
const box='<div style="display:inline-block;border:1px solid #999;padding:3px 10px;margin:4px 0">pressure $=\\dfrac{\\text{force}}{\\text{area}}$</div>';
const S1='Pressure = force ÷ area',S2='Base area from the volume',S3='Rationalising: one-term denominator',S4='Rationalising: two-term denominator',S5='Exam-style: pressure in surd form';
function build(D){const qs=[];
  // Set 1: [find, force, area, pressure]
  D[0].forEach(([find,F,A,P],k)=>{let q,ans,unit,w,lab;
    if(find==='P'){q=`A box exerts a force of $${F}$ newtons on a table. The area of the box in contact with the table is $${A}$ cm².<br>Work out the pressure on the table.`;ans=F/A;unit='N/cm²';w=`pressure $=\\frac{${F}}{${A}}=\\mathbf{${ans}}$ N/cm²`;lab={force:F+' N',base:'area = '+A+' cm²'}}
    else if(find==='A'){q=`A box exerts a force of $${F}$ newtons on a table. The pressure on the table is $${P}$ N/cm².<br>Work out the area of the box in contact with the table.`;ans=F/P;unit='cm²';w=`area $=\\frac{\\text{force}}{\\text{pressure}}=\\frac{${F}}{${P}}=\\mathbf{${ans}}$ cm²`;lab={force:F+' N',base:'area = ? cm²'}}
    else {q=`The area of a box in contact with a table is $${A}$ cm². The pressure on the table is $${P}$ N/cm².<br>Work out the force the box exerts on the table.`;ans=A*P;unit='N';w=`force $=$ pressure $\\times$ area $=${P}\\times${A}=\\mathbf{${ans}}$ N`;lab={force:'? N',base:'area = '+A+' cm²'}}
    qs.push(Q(S1,k+1,box+'<br>'+q+block(lab),[num('',ans,unit)],[['M','M1',find==='P'?`for $${F}\\div${A}$`:find==='A'?`for $${F}\\div${P}$`:`for $${P}\\times${A}$`,''],['A','A1',`$${ans}$`,'']],2,w))});
  // Set 2: base area = volume / height. [V0, V1, sign, h, letter]
  D[1].forEach(([v0,v1,sg,h],k)=>{const a=v0/h,b=v1/h,vol=`(${v0}${sg}${v1}\\sqrt{x})`;
    qs.push(Q(S2,k+1,`A cuboid has a volume of $${vol}$ cm³.<br>The height of the cuboid is $${h}$ cm.<br>The area of its base is $(a${sg}b\\sqrt{x})$ cm². Work out $a$ and $b$.`+block({h:h+' cm',vol:`volume = (${v0} ${sg==='-'?'−':'+'} ${v1}√x) cm³`,base:'base area = ?',tall:true}),
      [num('$a$ =',a),num('$b$ =',b)],[['M','M1',`for $${vol}\\div${h}$`,''],['A','A1',`$${a}${sg}${b}\\sqrt{x}$`,'']],2,
      `volume $=$ base area $\\times$ height<br>base area $=\\frac{${v0}${sg}${v1}\\sqrt{x}}{${h}}=\\frac{${v0}}{${h}}${sg}\\frac{${v1}}{${h}}\\sqrt{x}=\\mathbf{${a}${sg}${b}\\sqrt{x}}$<br>So $a=${a}$, $b=${b}$`))});
  // Set 3: n / sqrt(r) = k sqrt(r)
  D[2].forEach(([n,r],k)=>{const kk=n/r;
    qs.push(Q(S3,k+1,`Rationalise the denominator of $\\dfrac{${n}}{\\sqrt{${r}}}$<br>Give your answer in the form $k\\sqrt{${r}}$`,[num('$k$ =',kk)],[['M','M1',`for $\\frac{${n}}{\\sqrt{${r}}}\\times\\frac{\\sqrt{${r}}}{\\sqrt{${r}}}$`,''],['A','A1',`$${sx(kk,r)}$`,'']],2,
      `Multiply the top and bottom by $\\sqrt{${r}}$:<br>$\\frac{${n}}{\\sqrt{${r}}}\\times\\frac{\\sqrt{${r}}}{\\sqrt{${r}}}=\\frac{${n}\\sqrt{${r}}}{${r}}=\\mathbf{${sx(kk,r)}}$`))});
  // Set 4: n/(p ± sqrt(r)) ; r numeric or 'x'
  D[3].forEach(([n,p,sg,r],k)=>{const conj=sg==='-'?'+':'-',isx=r==='x';
    if(!isx){const den=p*p-r,a=n*p/den,b=n/den*(conj==='+'?1:-1);
      qs.push(Q(S4,k+1,`Rationalise the denominator of $\\dfrac{${n}}{${p}${sg}\\sqrt{${r}}}$<br>Give your answer in the form $a+b\\sqrt{${r}}$ where $a$ and $b$ are integers.`,[num('$a$ =',a),num('$b$ =',b)],
        [['M','M1',`for $\\times\\frac{${p}${conj}\\sqrt{${r}}}{${p}${conj}\\sqrt{${r}}}$`,''],['M','M1',`for the denominator $${p}^2-${r}=${den}$`,''],['A','A1',`$${a}${b<0?'-':'+'}${sx(Math.abs(b),r)}$`,'']],3,
        `Multiply the top and bottom by $${p}${conj}\\sqrt{${r}}$ (change the sign in the middle):<br>Top: $${n}(${p}${conj}\\sqrt{${r}})=${n*p}${conj}${n}\\sqrt{${r}}$<br>Bottom: $(${p}${sg}\\sqrt{${r}})(${p}${conj}\\sqrt{${r}})=${p*p}-${r}=${den}$<br>$\\frac{${n*p}${conj}${n}\\sqrt{${r}}}{${den}}=\\mathbf{${a}${b<0?'-':'+'}${sx(Math.abs(b),r)}}$`))}
    else{const a=n*p,b=n*(conj==='+'?1:-1),c=p*p;
      qs.push(Q(S4,k+1,`Show that $\\dfrac{${n}}{${p}${sg}\\sqrt{x}}$ can be written in the form $\\dfrac{a+b\\sqrt{x}}{c-x}$<br>Work out $a$, $b$ and $c$.`,[num('$a$ =',a),num('$b$ =',b),num('$c$ =',c)],
        [['M','M1',`for $\\times\\frac{${p}${conj}\\sqrt{x}}{${p}${conj}\\sqrt{x}}$`,''],['M','M1',`for the denominator $${c}-x$`,''],['A','A1',`$\\frac{${a}${b<0?'-':'+'}${sx(Math.abs(b),'x')}}{${c}-x}$`,'']],3,
        `Multiply the top and bottom by $${p}${conj}\\sqrt{x}$:<br>Top: $${n}(${p}${conj}\\sqrt{x})=${a}${conj}${Math.abs(b)}\\sqrt{x}$<br>Bottom: $(${p}${sg}\\sqrt{x})(${p}${conj}\\sqrt{x})=${c}-x$<br>So $a=${a}$, $b=${b}$, $c=${c}$`))}});
  // Set 5: exam-style. [V0, V1, h, F] with V0/h = k*m, V1/h = k, F = k*n
  D[4].forEach(([v0,v1,h,F],k)=>qs.push(exQ(S5,k+1,v0,v1,h,F)));
  qs.forEach((q,i)=>q.num=String(i+1));return qs}
function exQ(set,pos,v0,v1,h,F){const A0=v0/h,A1=v1/h,kk=A1,m=A0/kk,n=F/kk,a=n*m,b=n,c=m*m;
  if(![A0,A1,m,n].every(Number.isInteger))throw new Error('bad exam numbers '+[v0,v1,h,F]);
  const q=`A solid cuboid is placed on a horizontal table.<br>The cuboid has a volume of $(${v0}-${v1}\\sqrt{x})$ cm³<br>The cuboid has a height of $${h}$ cm.<br>The cuboid exerts a force of $${F}$ newtons on the table.<br>`+box+`<br>Show that the pressure on the table can be written in the form $\\dfrac{a+b\\sqrt{x}}{c-x}$ newtons/cm², where $a$, $b$ and $c$ are integers.<br>Work out $a$, $b$ and $c$.`+block({h:h+' cm',vol:`volume = (${v0} − ${v1}√x) cm³`,force:F+' N',tall:true});
  const ms=[['M','M1',`for the base area: $(${v0}-${v1}\\sqrt{x})\\div${h}\\,(=${A0}-${A1}\\sqrt{x})$`,''],['M','M1',`for a method to rationalise, e.g. $\\frac{${n}}{${m}-\\sqrt{x}}\\times\\frac{${m}+\\sqrt{x}}{${m}+\\sqrt{x}}$`,'ft their area'],['M','M1',`for expanding to the form $\\frac{a+b\\sqrt{x}}{c-dx}$`,''],['C','C1',`$\\frac{${a}+${b}\\sqrt{x}}{${c}-x}$`,'']];
  const w=`Base area $=\\frac{${v0}-${v1}\\sqrt{x}}{${h}}=${A0}-${A1}\\sqrt{x}$<br>Pressure $=\\frac{${F}}{${A0}-${A1}\\sqrt{x}}=\\frac{${n}}{${m}-\\sqrt{x}}$ (divide top and bottom by $${kk}$)<br>$\\frac{${n}}{${m}-\\sqrt{x}}\\times\\frac{${m}+\\sqrt{x}}{${m}+\\sqrt{x}}=\\frac{${a}+${b}\\sqrt{x}}{${c}-x}$<br>So $a=\\mathbf{${a}}$, $b=\\mathbf{${b}}$, $c=\\mathbf{${c}}$`;
  return Q(set,pos,q,[num('$a$ =',a),num('$b$ =',b),num('$c$ =',c)],ms,4,w)}
const main=build([
  [['P',30,12],['A',45,0,2.5],['F',0,16,3.5]],
  [[180,36,'-',12],[240,48,'-',8],[150,25,'+',5]],
  [[15,5],[14,7],[20,2]],
  [[4,3,'-',5],[6,2,'+',3],[6,3,'+','x']],
  [[160,40,10,24],[252,42,7,18],[90,18,6,21]]]);
const ex=exQ('',1,180,36,12,30);
const exam={parts:ex.parts,marks:4,ms:[['M','M1','for a method to find the area of the base, e.g. $(180-36\\sqrt{x})\\div12\\,(=15-3\\sqrt{x})$',''],['M','M1','for a method to rationalise the denominator, e.g. $\\frac{30}{15-3\\sqrt{x}}\\times\\frac{15+3\\sqrt{x}}{15+3\\sqrt{x}}$','or $\\frac{10}{5-\\sqrt{x}}\\times\\frac{5+\\sqrt{x}}{5+\\sqrt{x}}$'],['M','M1','for a full method to expand and reduce, e.g. $\\frac{450+90\\sqrt{x}}{225-9x}$',''],['C','C1','for $\\frac{50+10\\sqrt{x}}{25-x}$','fully accurate working']],workedAnswer:ex.workedAnswer};
const shadowQs=build([
  [['P',36,16],['A',42,0,3.5],['F',0,24,1.5]],
  [[120,30,'-',10],[210,42,'-',6],[104,24,'+',8]],
  [[18,3],[22,11],[30,6]],
  [[6,3,'-',7],[5,4,'+',11],[8,2,'+','x']],
  [[200,50,10,40],[270,45,9,25],[84,28,7,20]]]);
const sxq=exQ('',1,120,30,10,27);
const shadowExam={question:sxq.question,parts:sxq.parts,marks:4,ms:sxq.ms,workedAnswer:sxq.workedAnswer};
process.stdout.write(JSON.stringify({title:'Pressure with surds',format:'sets3',sets:[S1,S2,S3,S4,S5],qs:main,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
