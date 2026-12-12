// Upgrade: Paper 3F Q26a, converting units of volume. node volume-units.js > exam3-q26a-volume-units.json
const f=x=>String(+(+x).toPrecision(10));
const big=x=>f(x).replace(/\B(?=(\d{3})+(?!\d))/g,'\\,');
const U={mm:'mm',cm:'cm',m:'m'};const sq=u=>`\\text{${u}}^2`,cu=u=>`\\text{${u}}^3`;
const num=(ans,unit)=>({type:'num',label:'',unit,answer:+(+ans).toPrecision(10),tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const L={'cm>mm':10,'mm>cm':0.1,'m>cm':100,'cm>m':0.01};
const S1='Converting lengths',S2='Converting areas',S3='Why it is 1000',S4='cm³ to mm³',S5='Volume units both ways';
const step=(from,to,p)=>{const k=L[from+'>'+to]||1/L[to+'>'+from];const n=Math.round(Math.pow(k>=1?k:1/k,p));return {k:Math.pow(k,p),txt:(k>=1?'\\times':'\\div')+big(n)}};
function build(V){const qs=[];
 V[0].forEach(([v,a,b],k)=>{const s=step(a,b,1),r=v*s.k;qs.push(Q(S1,k+1,`Change $${f(v)}\\text{ ${a}}$ to ${b}`,[num(r,b)],[['B','B1',`$${big(r)}$`,'']],1,
  `$1\\text{ ${a==='m'||b==='m'?'m':'cm'}}=${a==='m'||b==='m'?'100\\text{ cm}':'10\\text{ mm}'}$<br>$${f(v)}${s.txt}=\\mathbf{${big(r)}}$ ${b}`))});
 V[1].forEach(([v,a,b],k)=>{const s=step(a,b,2),r=v*s.k,base=a==='m'||b==='m'?100:10,small=a==='m'||b==='m'?'cm':'mm',bigU=a==='m'||b==='m'?'m':'cm';qs.push(Q(S2,k+1,`Change $${f(v)}\\ ${sq(a)}$ to ${b}²`,[num(r,b+'²')],[['M','M1',`for $${s.txt.replace('\\times','\\times ').replace('\\div','\\div ')}$`,''],['A','A1',`$${big(r)}$`,'']],2,
  `$1\\ ${sq(bigU)}$ is a square $${base}\\text{ ${small}}$ by $${base}\\text{ ${small}}$, so $1\\ ${sq(bigU)}=${big(base*base)}\\ ${sq(small)}$<br>$${f(v)}${s.txt}=\\mathbf{${big(r)}}$`))});
 V[2].forEach((it,k)=>qs.push(Q(S3,k+1,it.q,[num(it.a,it.u)],[['B','B1',`$${big(it.a)}$`,'']],1,it.w)));
 V[3].forEach((v,k)=>{const r=v*1000;qs.push(Q(S4,k+1,`Change $${f(v)}\\ ${cu('cm')}$ to mm³`,[num(r,'mm³')],[['B','B1',`$${big(r)}$`,'']],1,
  `$1\\ ${cu('cm')}=10\\times10\\times10=1000\\ ${cu('mm')}$<br>$${f(v)}\\times1000=\\mathbf{${big(r)}}\\ ${cu('mm')}$`))});
 V[4].forEach(([v,a,b],k)=>{const s=step(a,b,3),r=v*s.k,base=a==='m'||b==='m'?100:10,small=a==='m'||b==='m'?'cm':'mm',bigU=a==='m'||b==='m'?'m':'cm';qs.push(Q(S5,k+1,`Change $${f(v)}\\ ${cu(a)}$ to ${b}³`,[num(r,b+'³')],[['M','M1',`for $${s.txt}$`,''],['A','A1',`$${big(r)}$`,'']],2,
  `$1\\ ${cu(bigU)}=${base}\\times${base}\\times${base}=${big(base**3)}\\ ${cu(small)}$<br>${s.txt.startsWith('\\times')?'Bigger unit to smaller: multiply':'Smaller unit to bigger: divide'}<br>$${big(v)}${s.txt}=\\mathbf{${big(r)}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[[4.5,'cm','mm'],[2.3,'m','cm'],[80,'mm','cm']],[[6,'cm','mm'],[3,'m','cm'],[2500,'mm','cm']],
 [{q:'A cube has sides of $1$ cm.<br>Write down the length of each side in millimetres, then work out the volume of the cube in mm³.',a:1000,u:'mm³',w:'Each side is $10$ mm<br>Volume $=10\\times10\\times10=\\mathbf{1000}\\ \\text{mm}^3$, so $1\\ \\text{cm}^3=1000\\ \\text{mm}^3$'},
  {q:'A cube has sides of $1$ m.<br>Work out the volume of the cube in cm³.',a:1000000,u:'cm³',w:'Each side is $100$ cm<br>Volume $=100\\times100\\times100=\\mathbf{1\\,000\\,000}\\ \\text{cm}^3$'},
  {q:'A cube has sides of $2$ cm.<br>Work out the volume of the cube in mm³.',a:8000,u:'mm³',w:'Each side is $20$ mm<br>Volume $=20\\times20\\times20=\\mathbf{8000}\\ \\text{mm}^3$'}],
 [4,12.5,0.3],[[7000,'mm','cm'],[2,'m','cm'],[450000,'cm','m']]]);
const exam={parts:[num(65000,'mm³')],marks:1,ms:[['B','B1','$65\\,000$','']],workedAnswer:'$1\\ \\text{cm}^3=1000\\ \\text{mm}^3$<br>$65\\times1000=\\mathbf{65\\,000}\\ \\text{mm}^3$'};
const shadowQs=build([[[6.2,'cm','mm'],[1.8,'m','cm'],[45,'mm','cm']],[[9,'cm','mm'],[5,'m','cm'],[700,'mm','cm']],
 [{q:'How many cubes with sides of $1$ mm fit inside a cube with sides of $1$ cm?',a:1000,u:'',w:'$10$ along, $10$ across, $10$ up: $10\\times10\\times10=\\mathbf{1000}$'},
  {q:'A cube has sides of $1$ m.<br>Work out the volume of the cube in cm³.',a:1000000,u:'cm³',w:'$100\\times100\\times100=\\mathbf{1\\,000\\,000}\\ \\text{cm}^3$'},
  {q:'A cube has sides of $3$ cm.<br>Work out the volume of the cube in mm³.',a:27000,u:'mm³',w:'Each side is $30$ mm<br>$30\\times30\\times30=\\mathbf{27\\,000}\\ \\text{mm}^3$'}],
 [7,8.5,0.6],[[3000,'mm','cm'],[4,'m','cm'],[250000,'cm','m']]]);
const shadowExam={question:'Change $48\\ \\text{cm}^3$ to mm³',parts:[num(48000,'mm³')],marks:1,workedAnswer:'$48\\times1000=\\mathbf{48\\,000}\\ \\text{mm}^3$'};
process.stdout.write(JSON.stringify({title:'Converting units of volume',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
