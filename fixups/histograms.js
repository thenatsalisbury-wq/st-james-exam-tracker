// Upgrade: Paper 1H Q19, interpreting histograms. node histograms.js > exam4-q19-histograms.json
const RR=x=>Math.round(x*10)/10, f=x=>String(+(+x).toFixed(4));
const num=(label,a,unit)=>({type:'num',label,unit:unit||'',answer:+(+a).toFixed(4),tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
// ---------- histogram drawing ----------
// cls: class boundaries [0,10,20...]; h: bar heights; o.fd: label the frequency density axis (else no numbers); o.xlab
function hist(cls,h,o){o=o||{};const X0=58,Y0=200,W=300,H=170,xmax=cls[cls.length-1],top=o.top||Math.ceil(Math.max(...h)*1.15),minor=o.fd?0.2:1,
 sx=W/xmax,sy=H/top,X=x=>X0+x*sx,Y=y=>Y0-y*sy;let s='';
 for(let x=0;x<=xmax+1e-9;x+=5)s+=`<line x1="${RR(X(x))}" y1="${Y0}" x2="${RR(X(x))}" y2="${RR(Y(top))}" stroke="${x%10===0?'#b9c2ce':'#e2e7ee'}" stroke-width="1"/>`;
 for(let y=0;y<=top+1e-9;y+=minor)s+=`<line x1="${X0}" y1="${RR(Y(y))}" x2="${RR(X(xmax))}" y2="${RR(Y(y))}" stroke="${Math.abs(y-Math.round(y))<1e-9?'#b9c2ce':'#e2e7ee'}" stroke-width="1"/>`;
 h.forEach((v,i)=>{s+=`<rect x="${RR(X(cls[i]))}" y="${RR(Y(v))}" width="${RR((cls[i+1]-cls[i])*sx)}" height="${RR(v*sy)}" fill="#cfd8e6" stroke="#1f2a44" stroke-width="1.6"/>`});
 s+=`<line x1="${X0}" y1="${Y0}" x2="${RR(X(xmax)+14)}" y2="${Y0}" stroke="#111" stroke-width="1.8"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${RR(Y(top)-10)}" stroke="#111" stroke-width="1.8"/>`;
 const t=(x,y,v,a,sz)=>`<text x="${RR(x)}" y="${RR(y)}" text-anchor="${a||'middle'}" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="${sz||13}" fill="#111">${v}</text>`;
 for(let x=0;x<=xmax;x+=10)s+=t(X(x),Y0+13,x);
 if(o.fd)for(let y=0;y<=top;y+=1)s+=t(X0-7,Y(y),y,'end');else s+=t(X0-7,Y0,0,'end');
 s+=t(X0+W/2,Y0+33,o.xlab||'Age (years)')+`<text x="16" y="${RR(Y0-H/2)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" fill="#111" transform="rotate(-90 16 ${RR(Y0-H/2)})">Frequency density</text>`;
 return `<svg width="380" height="248" viewBox="0 0 380 248" style="display:block;margin:4px auto 8px;max-width:100%">${s}</svg>`}
// one bar for Set 1: class from a to b, frequency written in the bar, '?' for the frequency density
const XL={cm:'Length (cm)',kg:'Mass (kg)',seconds:'Time (seconds)'};
function bar1(a,w,fr,what){const X0=70,Y0=150,AX=280,bx=X0+60,bw=150,by=Y0-105,b=a+w;let s='';
 const t=(x,y,v,an,sz,wt)=>`<text x="${x}" y="${y}" text-anchor="${an||'middle'}" dominant-baseline="middle" font-family="Times New Roman,serif" font-size="${sz||14}"${wt?' font-weight="bold"':''} fill="#111">${v}</text>`;
 s+=`<line x1="${X0}" y1="${by}" x2="${bx}" y2="${by}" stroke="#888" stroke-width="1.2" stroke-dasharray="4 3"/>`;
 s+=`<rect x="${bx}" y="${by}" width="${bw}" height="${Y0-by}" fill="#cfd8e6" stroke="#1f2a44" stroke-width="1.8"/>`;
 s+=t(bx+bw/2,by+(Y0-by)/2,'frequency = '+fr,'middle',15,1);
 s+=`<line x1="${X0}" y1="${Y0}" x2="${X0+AX}" y2="${Y0}" stroke="#111" stroke-width="1.8"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${by-22}" stroke="#111" stroke-width="1.8"/>`;
 s+=`<line x1="${X0-5}" y1="${by}" x2="${X0}" y2="${by}" stroke="#111" stroke-width="1.6"/>`+t(X0-10,by,'?','end',18,1);
 [[bx,a],[bx+bw,b]].forEach(([x,v])=>{s+=`<line x1="${x}" y1="${Y0}" x2="${x}" y2="${Y0+6}" stroke="#111" stroke-width="1.6"/>`+t(x,Y0+16,v)});
 const ay=Y0+38;s+=`<line x1="${bx+3}" y1="${ay}" x2="${bx+bw-3}" y2="${ay}" stroke="#1565c0" stroke-width="1.6"/><path d="M${bx} ${ay} l8 -5 v10z M${bx+bw} ${ay} l-8 -5 v10z" fill="#1565c0"/>`+`<rect x="${bx+bw/2-46}" y="${ay-10}" width="92" height="20" fill="#fff"/>`+t(bx+bw/2,ay,'class width','middle',14);
 s+=t(X0+AX/2,Y0+64,XL[what]||what)+`<text x="20" y="${(by+Y0)/2}" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" fill="#111" transform="rotate(-90 20 ${(by+Y0)/2})">Frequency density</text>`;
 return `<svg width="380" height="228" viewBox="0 0 380 228" style="display:block;margin:6px auto 8px;max-width:100%">${s}</svg>`}
const area=(cls,h,i)=>(cls[i+1]-cls[i])*h[i];
const nm=(cls,i)=>`${cls[i]} to ${cls[i+1]}`;
const S1='Frequency density',S2='Reading a frequency from a histogram',S3='Total frequency',S4='When the axis has no numbers',S5='Exam-style: work out the scale first';
function build(D){const qs=[];
 D[0].forEach(([fr,w,what,a],k)=>qs.push(Q(S1,k+1,`The diagram shows one bar of a histogram. The class goes from $${a}$ to $${a+w}$ ${what} and has a frequency of $${fr}$.`+bar1(a,w,fr,what)+`Work out the frequency density.`,[num('',fr/w)],[['M','M1',`for $${fr}\\div${w}$`,`class width $${a+w}-${a}=${w}$`],['A','A1',`$${f(fr/w)}$`,'']],2,
  `Class width $=${a+w}-${a}=${w}$<br>Frequency density $=$ frequency $\\div$ class width<br>$${fr}\\div${w}=\\mathbf{${f(fr/w)}}$`)));
 const [c2,h2,ask2]=D[1];ask2.forEach((i,k)=>{const a=area(c2,h2,i);qs.push(Q(S2,k+1,'The histogram shows the ages of people at a sports club.'+hist(c2,h2,{fd:true})+`How many people were aged ${nm(c2,i)}?`,[num('',a)],[['M','M1',`for $${c2[i+1]-c2[i]}\\times${h2[i]}$`,''],['A','A1',`$${f(a)}$`,'']],2,
  `Frequency $=$ class width $\\times$ frequency density<br>$${c2[i+1]-c2[i]}\\times${h2[i]}=\\mathbf{${f(a)}}$`))});
 D[2].forEach(([c,h],k)=>{const parts=h.map((v,i)=>area(c,h,i)),tot=parts.reduce((a,b)=>a+b,0);qs.push(Q(S3,k+1,'The histogram shows the ages of some people.'+hist(c,h,{fd:true})+'Work out the total number of people.',[num('',tot)],
  [['M','M1','for frequency $=$ width $\\times$ frequency density for at least one bar',''],['M','M1','for all the frequencies',''],['A','A1',`$${f(tot)}$`,'']],3,
  h.map((v,i)=>`${nm(c,i)}: $${c[i+1]-c[i]}\\times${v}=${f(parts[i])}$`).join('<br>')+`<br>Total: $${parts.map(f).join('+')}=\\mathbf{${f(tot)}}$`))});
 D[3].forEach(([c,h,gi,givenF,ask],k)=>{const per=givenF/area(c,h,gi),units=ask==='all'?h.reduce((a,v,i)=>a+area(c,h,i),0):area(c,h,ask),ans=units*per;
  qs.push(Q(S4,k+1,'The histogram shows the ages of some people. There are no numbers on the frequency density axis.'+hist(c,h)+`There were $${givenF}$ people aged ${nm(c,gi)}.<br>${ask==='all'?'Work out the total number of people.':`How many people were aged ${nm(c,ask)}?`}`,[num('',ans)],
   [['M','M1',`for the scale, e.g. ${f(area(c,h,gi))} units $=${givenF}$ people`,'or a frequency density scale'],['M','M1','for using the scale on the bar(s) asked for',''],['A','A1',`$${f(ans)}$`,'']],3,
   `Use area $=$ width $\\times$ height, counting the height in squares up the grid<br>The ${nm(c,gi)} bar: $${c[gi+1]-c[gi]}\\times${h[gi]}=${f(area(c,h,gi))}$ units, which is $${givenF}$ people<br>So $1$ unit $=${givenF}\\div${f(area(c,h,gi))}=${f(per)}$ people<br>${ask==='all'?`All the bars: $${f(units)}$ units`:`The ${nm(c,ask)} bar: $${c[ask+1]-c[ask]}\\times${h[ask]}=${f(units)}$ units`}<br>$${f(units)}\\times${f(per)}=\\mathbf{${f(ans)}}$`))});
 D[4].forEach(([c,h,big,small,more],k)=>{const ab=area(c,h,big),as=area(c,h,small),per=more/(ab-as),units=h.reduce((a,v,i)=>a+area(c,h,i),0),ans=units*per;
  qs.push(Q(S5,k+1,'The histogram shows information about the ages of all the people at an event.'+hist(c,h)+`The number of people aged ${nm(c,big)} was $${more}$ more than the number aged ${nm(c,small)}.<br>Work out the total number of people at the event.`,[num('',ans)],
   [['M','M1',`for a correct proportion, e.g. $${f(ab)}-${f(as)}=${f(ab-as)}$ units $=${more}$ people`,''],['M','M1','for a frequency for one bar',''],['M','M1','for a complete method for the total',''],['A','A1',`$${f(ans)}$`,'']],4,
   `Area of ${nm(c,big)}: $${f(ab)}$ units. Area of ${nm(c,small)}: $${f(as)}$ units<br>The difference, $${f(ab-as)}$ units, is $${more}$ people, so $1$ unit $=${f(per)}$ people<br>Total area: ${h.map((v,i)=>f(area(c,h,i))).join(' + ')} $=${f(units)}$ units<br>$${f(units)}\\times${f(per)}=\\mathbf{${f(ans)}}$ people`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[[36,12,'cm',24],[45,5,'kg',60],[28,40,'seconds',40]],[[0,10,20,40,50],[1.6,3,2,0.4],[2,0,3]],
 [[[0,5,15,20,30],[4,2.4,6,1]],[[10,20,25,35,50],[1.2,4,2,0.6]],[[0,20,30,40,70],[0.6,2.2,1.8,0.4]]],
 [[[0,10,30,40,60],[6,4,10,3],0,45,1],[[0,20,25,30,50],[2,8,6,1.5],2,60,0],[[0,5,15,30,40],[4,6,2,5],2,18,'all']],
 [[[0,10,25,30,50],[3,4,9,1.5],2,0,15],[[0,20,30,40,60],[1,5,6,2],2,0,20],[[0,15,25,30,50,70],[2,5.5,8,3,1],2,0,20]]]);
const exam={parts:[num('',606)],marks:4,ms:[['M','M1','for working with a correct proportion','e.g. $2$ cm² $=30$ people, or $1$ cm² $=15$ people, or a correct frequency density scale'],['M','M1','for a method to find the frequency for one relevant area','e.g. $3\\times2\\times15\\ (=90)$'],['M','M1','for a complete method',''],['A','A1','$606$','']],
 workedAnswer:'Using big squares: the 25 to 30 bar is $1\\times8=8$ and the 0 to 15 bar is $3\\times2=6$<br>The difference, $2$ squares, is $30$ people, so $1$ square $=15$ people<br>Total area: $6+11.2+8+12+3.2=40.4$ squares<br>$40.4\\times15=\\mathbf{606}$ people'};
const shadowQs=build([[[42,6,'cm',18],[30,20,'kg',40],[64,8,'seconds',16]],[[0,5,15,25,45],[2,3.6,1.6,0.4],[1,0,3]],
 [[[0,10,15,30,40],[1,6,1.4,2.4]],[[20,30,35,40,60],[2.4,5,3,0.8]],[[0,10,20,50,60],[0.8,3.2,1.1,2]]],
 [[[0,10,20,40,50],[5,8,3,4],0,25,2],[[0,5,10,30,40],[6,10,2,3],1,25,2],[[0,10,15,25,45],[3,8,5,1],0,12,'all']],
 [[[0,10,20,25,40],[2,4,10,3],2,0,30],[[0,15,20,30,50],[2,8,4,1],1,0,10],[[0,10,30,35,60],[3,2.5,10,2],2,0,40]]]);
const shadowExam={question:'The histogram shows information about the ages of all the people at a festival.'+hist([0,15,25,30,50,70],[2,5,9,3,0.5])+'The number of people aged 25 to 30 was $45$ more than the number aged 0 to 15.<br>Work out the total number of people at the festival.',parts:[num('',585)],marks:4,
 workedAnswer:'25 to 30: $5\\times9=45$ units; 0 to 15: $15\\times2=30$ units<br>$15$ units $=45$ people, so $1$ unit $=3$ people<br>Total: $30+50+45+60+10=195$ units, $195\\times3=\\mathbf{585}$'};
process.stdout.write(JSON.stringify({title:'Interpreting histograms',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
