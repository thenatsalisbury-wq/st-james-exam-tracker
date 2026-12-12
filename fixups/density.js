// Upgrade: Paper 3F Q25, calculating with density. node density.js > exam3-q25-density.json
const f=x=>String(+(+x).toFixed(4));
const ms=(rows)=>rows;
function Q(set,pos,question,label,unit,answer,msr,marks,worked){return {set,pos,question,parts:[{type:'num',label,unit,answer:+(+answer).toFixed(4),tol:0}],ms:msr,marks,workedAnswer:worked}}
const TRI='Density $=\\dfrac{\\text{mass}}{\\text{volume}}$, so mass $=$ density $\\times$ volume and volume $=$ mass $\\div$ density';
const S1='Mass from density and volume',S2='Density from mass and volume',S3='Volume from mass and density',S4='Using a link between two masses',S5='Volume of a second object';
const things=['A block of metal','A piece of stone','A wooden plank','A glass marble','A brass weight','A plastic tile'];
function build(V,names){const qs=[];let n=0;const nm=()=>names[(n++)%names.length];
 V[0].forEach(([d,v],k)=>qs.push(Q(S1,k+1,`${nm()} has a volume of $${f(v)}\\text{ cm}^3$<br>Its density is $${f(d)}\\text{ g/cm}^3$<br>Work out its mass.`,'Mass','g',d*v,
  [['M','M1',`for $${f(d)}\\times${f(v)}$`,'oe'],['A','A1',`$${f(d*v)}$`,'cao']],2,`Mass $=$ density $\\times$ volume<br>$=${f(d)}\\times${f(v)}=\\mathbf{${f(d*v)}\\text{ g}}$`)));
 V[1].forEach(([m,v],k)=>qs.push(Q(S2,k+1,`${nm()} has a mass of $${f(m)}\\text{ g}$ and a volume of $${f(v)}\\text{ cm}^3$<br>Work out its density.`,'Density','g/cm³',m/v,
  [['M','M1',`for $${f(m)}\\div${f(v)}$`,'oe'],['A','A1',`$${f(m/v)}$`,'cao']],2,`Density $=$ mass $\\div$ volume<br>$=${f(m)}\\div${f(v)}=\\mathbf{${f(m/v)}\\text{ g/cm}^3}$`)));
 V[2].forEach(([m,d],k)=>qs.push(Q(S3,k+1,`${nm()} has a mass of $${f(m)}\\text{ g}$<br>Its density is $${f(d)}\\text{ g/cm}^3$<br>Work out its volume.`,'Volume','cm³',m/d,
  [['M','M1',`for $${f(m)}\\div${f(d)}$`,'oe'],['A','A1',`$${f(m/d)}$`,'cao']],2,`Volume $=$ mass $\\div$ density<br>$=${f(m)}\\div${f(d)}=\\mathbf{${f(m/d)}\\text{ cm}^3}$`)));
 // Set 4: mass of A from density and volume, then a link to the mass of B
 V[3].forEach(([v,d,link],k)=>{const mA=d*v;let rel,mB,step;
  if(link[0]==='A'){const r=link[1];rel=`mass of A $=${r}\\times$ mass of B`;mB=mA/r;step=`Mass of B $=${f(mA)}\\div${r}=\\mathbf{${f(mB)}\\text{ g}}$`}
  else{const r=link[1];rel=`mass of B $=${r}\\times$ mass of A`;mB=mA*r;step=`Mass of B $=${r}\\times${f(mA)}=\\mathbf{${f(mB)}\\text{ g}}$`}
  qs.push(Q(S4,k+1,`Object A has a volume of $${f(v)}\\text{ cm}^3$ and a density of $${f(d)}\\text{ g/cm}^3$<br><div style="margin:6px 0 6px 24px">${rel}</div>Work out the mass of object B.`,'Mass of B','g',mB,
   [['M','M1',`for $${f(d)}\\times${f(v)}\\ (=${f(mA)})$`,''],['A','A1',`$${f(mB)}$`,'cao']],2,`Mass of A $=${f(d)}\\times${f(v)}=${f(mA)}\\text{ g}$<br>${step}`))});
 // Set 5: the whole method - mass of A, link, then volume of B
 V[4].forEach(([v,d,r,dB],k)=>{const mA=d*v,mB=mA/r,vB=mB/dB;
  qs.push(Q(S5,k+1,`Object A has a volume of $${f(v)}\\text{ cm}^3$ and a density of $${f(d)}\\text{ g/cm}^3$<br>Object B has a density of $${f(dB)}\\text{ g/cm}^3$<br><div style="margin:6px 0 6px 24px">mass of A $=${r}\\times$ mass of B</div>Work out the volume of object B.`,'Volume of B','cm³',vB,
   [['P','P1',`for $${f(d)}\\times${f(v)}\\ (=${f(mA)})$`,''],['P','P1',`for $${f(mA)}\\div${r}\\div${f(dB)}$`,'oe'],['A','A1',`$${f(vB)}$`,'cao']],3,
   `Mass of A $=${f(d)}\\times${f(v)}=${f(mA)}\\text{ g}$<br>Mass of B $=${f(mA)}\\div${r}=${f(mB)}\\text{ g}$<br>Volume of B $=${f(mB)}\\div${f(dB)}=\\mathbf{${f(vB)}\\text{ cm}^3}$`))});
 qs.forEach((q,k)=>{q.num=k+1;if(k%3===0&&k<9)q.workedAnswer=TRI+'<br>'+q.workedAnswer});return qs}
const qs=build([
 [[3,50],[2.5,24],[0.6,160]],
 [[200,40],[90,36],[72,90]],
 [[60,3],[140,3.5],[180,0.9]],
 [[30,6,['A',3]],[80,2.5,['A',2]],[45,8,['B',1.5]]],
 [[50,4,2,5],[90,2,3,1.5],[75,8,4,0.6]]],['A block of metal','A piece of stone','A wooden plank']);
const exam={parts:[{type:'num',label:'Volume',unit:'cm³',answer:300,tol:0}],marks:3,
 ms:[['P','P1','for $120\\times4\\ (=480)$',''],['P','P1','for $480\\div2\\div0.8$','oe, e.g. $240\\div0.8$'],['A','A1','$300$','cao']],
 workedAnswer:'Mass of the metal bar $=4\\times120=480\\text{ g}$<br>Mass of the sphere $=480\\div2=240\\text{ g}$<br>Volume of the sphere $=240\\div0.8=\\mathbf{300\\text{ cm}^3}$'};
const shadowQs=build([
 [[4,30],[1.5,48],[0.8,250]],
 [[150,30],[84,24],[45,75]],
 [[96,4],[175,2.5],[63,0.7]],
 [[40,5,['A',4]],[60,3.5,['A',2]],[25,6,['B',2.5]]],
 [[40,6,3,4],[100,3,2,2.5],[60,7,5,0.8]]],['A copper block','A concrete slab','A cork tile']);
const shadowExam={question:'A solid stone block has a volume of $150\\text{ cm}^3$<br>The density of the stone is $2\\text{ g/cm}^3$<br><br>A solid cylinder is made from plastic.<br>The density of the plastic is $1.2\\text{ g/cm}^3$<br><div style="margin:8px 0 8px 40px">mass of stone block $=2\\times$ mass of cylinder</div>Work out the volume of the cylinder.',
 parts:[{type:'num',label:'Volume',unit:'cm³',answer:125,tol:0}],marks:3,
 workedAnswer:'Mass of the stone block $=2\\times150=300\\text{ g}$<br>Mass of the cylinder $=300\\div2=150\\text{ g}$<br>Volume of the cylinder $=150\\div1.2=\\mathbf{125\\text{ cm}^3}$'};
process.stdout.write(JSON.stringify({title:'Calculating with density',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
