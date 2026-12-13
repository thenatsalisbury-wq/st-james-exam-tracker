// Upgrade: Paper 3H Q16, volume of a cylinder and hemisphere, then the surface area of the hemisphere, in terms of pi. node hemisphere-cylinder.js > exam6-q16-hemisphere-cylinder.json
const RR=x=>Math.round(x*10)/10;
const num=(label,a,unit)=>({type:'num',label,unit:unit||'',answer:a,tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const t=(x,y,v,a,c,sz,it)=>`<text x="${RR(x)}" y="${RR(y)}" text-anchor="${a||'middle'}" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="${sz||15}" fill="${c||'#111'}"${it?' font-style="italic"':''} stroke="#fff" stroke-width="3" paint-order="stroke">${v}</text>`;
function cyl(x,y,w,h,lab){const rx=w/2,ry=w*0.16;let s=`<path d="M${x} ${y} L${x} ${y+h} A${rx} ${ry} 0 0 0 ${x+w} ${y+h} L${x+w} ${y}" fill="#e3ecf8" stroke="#1f2a44" stroke-width="1.8"/>`+
  `<ellipse cx="${x+rx}" cy="${y}" rx="${rx}" ry="${ry}" fill="#f2f6fc" stroke="#1f2a44" stroke-width="1.8"/>`+`<path d="M${x} ${y+h} A${rx} ${ry} 0 0 1 ${x+w} ${y+h}" fill="none" stroke="#1f2a44" stroke-width="1.2" stroke-dasharray="4 3"/>`;
  if(lab.h)s+=`<line x1="${x+w+14}" y1="${y}" x2="${x+w+14}" y2="${y+h}" stroke="#555"/>`+t(x+w+20,y+h/2,lab.h,'start');
  if(lab.d)s+=`<line x1="${x}" y1="${y+h+ry+14}" x2="${x+w}" y2="${y+h+ry+14}" stroke="#555"/>`+t(x+rx,y+h+ry+26,lab.d);
  if(lab.r)s+=`<line x1="${x+rx}" y1="${y}" x2="${x+w}" y2="${y}" stroke="#c62828" stroke-width="1.6"/>`+t(x+rx*1.5,y-12,lab.r,'middle','#c62828');
  return s}
function hemi(x,y,w,lab){const rx=w/2,ry=w*0.16;let s=`<path d="M${x} ${y} A${rx} ${rx} 0 0 0 ${x+w} ${y}" fill="#ffe0b2" stroke="#1f2a44" stroke-width="1.8"/><ellipse cx="${x+rx}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff3e0" stroke="#1f2a44" stroke-width="1.8"/>`;
  if(lab.r)s+=`<line x1="${x+rx}" y1="${y}" x2="${x+w}" y2="${y}" stroke="#c62828" stroke-width="1.6"/>`+t(x+rx*1.5,y-12,lab.r,'middle','#c62828');
  return s}
function sph(cx,cy,R,lab){let s=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#ffe0b2" stroke="#1f2a44" stroke-width="1.8"/><path d="M${cx-R} ${cy} A${R} ${R*0.28} 0 0 0 ${cx+R} ${cy}" fill="none" stroke="#1f2a44" stroke-width="1.2"/><path d="M${cx-R} ${cy} A${R} ${R*0.28} 0 0 1 ${cx+R} ${cy}" fill="none" stroke="#1f2a44" stroke-width="1" stroke-dasharray="4 3"/>`;
  if(lab.r)s+=`<circle cx="${cx}" cy="${cy}" r="2.5" fill="#111"/><line x1="${cx}" y1="${cy}" x2="${cx+R}" y2="${cy}" stroke="#c62828" stroke-width="1.6"/>`+t(cx+R/2,cy-12,lab.r,'middle','#c62828');return s}
const box=`<rect x="0" y="0" width="0" height="0"/>`;
function fig(o){let s='',W=420,H=200;
  if(o.sphere){s+=sph(210,95,75,o.sphere);H=190}else if(o.cyl&&o.hemi){s+=hemi(30,110,90,o.hemi)+cyl(170,40,110,110,o.cyl)}else if(o.cyl){s+=cyl(150,40,120,110,o.cyl)}else{s+=hemi(130,80,160,o.hemi);H=180}
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;margin:6px auto;max-width:100%">${s}</svg>`}
const FORM='<div style="display:inline-block;border:1px solid #999;padding:4px 10px;margin:4px 0;font-size:14px">Volume of sphere $=\\frac43\\pi r^3$ &nbsp;&nbsp; Surface area of sphere $=4\\pi r^2$</div>';
const S1='Volume of a cylinder in terms of π',S2='Volume of a hemisphere',S3='Radius from a volume',S4='Total surface area of a hemisphere',S5='Exam-style: hemisphere and cylinder';
function build(D){const qs=[];
  // Set 1: cylinder radius r (or diameter), height h -> k pi
  D[0].forEach(([r,h,useD],k)=>{const v=r*r*h;
    qs.push(Q(S1,k+1,`A cylinder has ${useD?`a diameter of $${2*r}$ cm`:`a radius of $${r}$ cm`} and a height of $${h}$ cm.<br>Work out the volume of the cylinder. Give your answer as a multiple of $\\pi$.`+fig({cyl:useD?{d:2*r+' cm',h:h+' cm'}:{r:r+' cm',h:h+' cm'}}),[num('volume = ',v,'π cm³')],
      [['M','M1',`for $\\pi\\times${r}^2\\times${h}$`,useD?`radius is half the diameter: $${r}$`:''],['A','A1',`$${v}\\pi$`,'']],2,
      (useD?`Radius $=${2*r}\\div2=${r}$<br>`:'')+`Volume $=\\pi r^2h=\\pi\\times${r}^2\\times${h}=\\mathbf{${v}\\pi}$ cm³`))});
  // Set 2: hemisphere volume = 2/3 pi r^3
  D[1].forEach(([r],k)=>{const v=2*r*r*r/3;
    qs.push(Q(S2,k+1,FORM+`<br>A solid hemisphere has a radius of $${r}$ cm.<br>Work out the volume of the hemisphere. Give your answer as a multiple of $\\pi$.`+fig({hemi:{r:r+' cm'}}),[num('volume = ',v,'π cm³')],
      [['M','M1',`for $\\frac12\\times\\frac43\\times\\pi\\times${r}^3$`,'or $\\frac23\\pi r^3$'],['A','A1',`$${v}\\pi$`,'']],2,
      `A hemisphere is half a sphere: $\\frac12\\times\\frac43\\pi r^3=\\frac23\\pi r^3$<br>$\\frac23\\times\\pi\\times${r}^3=\\frac23\\times${r**3}\\pi=\\mathbf{${v}\\pi}$ cm³`))});
  // Set 3: radius from volume. [kind sphere|hemi, r]
  D[2].forEach(([kind,r],k)=>{const v=kind==='sphere'?4*r**3/3:2*r**3/3;
    qs.push(Q(S3,k+1,FORM+`<br>A solid ${kind==='sphere'?'sphere':'hemisphere'} has a volume of $${v}\\pi$ cm³.<br>Work out the radius.`+fig(kind==='sphere'?{sphere:{r:'r'}}:{hemi:{r:'r'}}),[num('radius =',r,'cm')],
      [['M','M1',`for $${kind==='sphere'?'\\frac43':'\\frac23'}\\pi r^3=${v}\\pi$`,''],['M','M1',`for $r^3=${r**3}$`,''],['A','A1',`$${r}$`,'']],3,
      `$${kind==='sphere'?'\\frac43':'\\frac23'}\\pi r^3=${v}\\pi$<br>Divide by $\\pi$: $${kind==='sphere'?'\\frac43':'\\frac23'}r^3=${v}$<br>$r^3=${v}\\times${kind==='sphere'?'\\frac34':'\\frac32'}=${r**3}$<br>$r=\\sqrt[3]{${r**3}}=\\mathbf{${r}}$ cm`))});
  // Set 4: total surface area = 2 pi r^2 + pi r^2 = 3 pi r^2
  D[3].forEach(([r],k)=>{const a=3*r*r;
    qs.push(Q(S4,k+1,FORM+`<br>A solid hemisphere has a radius of $${r}$ cm.<br>Work out the <b>total</b> surface area of the hemisphere (the curved surface and the flat circle). Give your answer as a multiple of $\\pi$.`+fig({hemi:{r:r+' cm'}}),[num('surface area = ',a,'π cm²')],
      [['M','M1',`for the curved surface $\\frac12\\times4\\pi\\times${r}^2\\,(=${2*r*r}\\pi)$`,''],['M','M1',`for adding the flat circle $\\pi\\times${r}^2\\,(=${r*r}\\pi)$`,''],['A','A1',`$${a}\\pi$`,'']],3,
      `Curved surface: half of $4\\pi r^2$, so $2\\pi\\times${r}^2=${2*r*r}\\pi$<br>Flat circle: $\\pi\\times${r}^2=${r*r}\\pi$<br>Total $=${2*r*r}\\pi+${r*r}\\pi=\\mathbf{${a}\\pi}$ cm²`))});
  // Set 5: exam-style [rc, h, k] hemisphere volume = cylinder volume / k
  D[4].forEach(([rc,h,kk],k)=>qs.push(exQ(S5,k+1,rc,h,kk)));
  qs.forEach((q,i)=>q.num=String(i+1));return qs}
function exQ(set,pos,rc,h,kk){const vc=rc*rc*h,r3=vc*3/(2*kk),r=Math.round(Math.cbrt(r3));if(r**3!==r3)throw new Error('bad '+[rc,h,kk]);const a=3*r*r;
  const vh=vc%kk===0?String(vc/kk):`\\frac{${vc}}{${kk}}`;
  const q=`The diagram shows a solid hemisphere and a solid cylinder.`+fig({hemi:{},cyl:{d:2*rc+' cm',h:h+' cm'}})+FORM+`<br>The cylinder has a diameter of $${2*rc}$ cm and a height of $${h}$ cm.<br>volume of hemisphere : volume of cylinder $=1:${kk}$<br>Work out the total surface area of the hemisphere. Give your answer as a multiple of $\\pi$.`;
  const ms=[['P','P1',`for the volume of the cylinder, $\\pi\\times${rc}^2\\times${h}\\,(=${vc}\\pi)$`,''],['P','P1',`for starting to find the radius, e.g. $\\frac23\\pi r^3=${vc}\\pi\\div${kk}$`,''],['P','P1',`for isolating $r$, e.g. $r=\\sqrt[3]{${r3}}\\,(=${r})$`,''],['P','P1',`for the total surface area, $2\\pi r^2+\\pi r^2$`,''],['A','A1',`$${a}\\pi$`,'']];
  const w=`Cylinder: radius $${rc}$, volume $=\\pi\\times${rc}^2\\times${h}=${vc}\\pi$<br>Hemisphere volume $=${vc}\\pi\\div${kk}=${vh}\\pi$<br>$\\frac23\\pi r^3=${vh}\\pi$ so $r^3=${vh}\\times\\frac32=${r3}$, $r=${r}$<br>Total surface area $=2\\pi r^2+\\pi r^2=3\\pi\\times${r}^2=\\mathbf{${a}\\pi}$ cm²`;
  return Q(set,pos,q,[num('surface area = ',a,'π cm²')],ms,5,w)}
const main=build([
  [[5,8],[3,10,true],[6,7,true]],
  [[3],[6],[9]],
  [['sphere',3],['hemi',9],['sphere',6]],
  [[2],[5],[7]],
  [[6,8,2],[9,18,3],[4,8,3]]]);
const ex=exQ('',1,12,24,3);
const exam={parts:ex.parts,marks:5,ms:[['P','P1','for a process to find the volume of the cylinder, e.g. $\\pi\\times12^2\\times24\\,(=3456\\pi)$',''],['P','P1','for starting to find the radius of the hemisphere, e.g. $\\frac23\\pi r^3=3456\\pi\\div3$','allow consistent omission of $\\pi$'],['P','P1','for isolating $r$, e.g. $r=\\sqrt[3]{1728}=12$',''],['P','P1','for a process to find the total surface area, e.g. $2\\pi\\times12^2+\\pi\\times12^2$',''],['A','A1','$432\\pi$','']],workedAnswer:ex.workedAnswer};
const shadowQs=build([
  [[4,9],[5,6,true],[7,4,true]],
  [[3],[9],[12]],
  [['hemi',6],['sphere',9],['hemi',3]],
  [[3],[4],[8]],
  [[6,12,3],[9,12,2],[8,16,3]]]);
const sx=exQ('',1,3,4,2);
const shadowExam={question:sx.question,parts:sx.parts,marks:5,ms:sx.ms,workedAnswer:sx.workedAnswer};
process.stdout.write(JSON.stringify({title:'Hemisphere and cylinder',format:'sets3',sets:[S1,S2,S3,S4,S5],qs:main,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
