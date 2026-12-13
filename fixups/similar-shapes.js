// Upgrade: Paper 1H Q14, area and volume of similar shapes. node similar-shapes.js > exam4-q14-similar-shapes.json
const f=x=>String(+(+x).toFixed(4));
const num=(label,a,unit)=>({type:'num',label,unit:unit||'',answer:+(+a).toFixed(4),tol:0});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const S1='Length scale factor',S2='Area scale factor',S3='Volume scale factor',S4='From area to volume',S5='Exam-style: similar containers';
const gcd=(a,b)=>b?gcd(b,a%b):a;
// surface areas a1:a2 -> simplest area ratio, then the length ratio p:q
const lens=(a1,a2)=>{const g=gcd(a1,a2),x=a1/g,y=a2/g,p=Math.round(Math.sqrt(x)),q=Math.round(Math.sqrt(y));if(p*p!==x||q*q!==y)throw new Error('not square '+a1+':'+a2);return [p,q,x,y]};

// ---------- simple diagrams: shape A on the left, the similar shape B on the right, drawn to scale (capped so B fits) ----------
const RR=x=>Math.round(x*10)/10;
const TX=(x,y,t,a,sz,b)=>`<text x="${RR(x)}" y="${RR(y)}" text-anchor="${a||'middle'}" dominant-baseline="middle" font-family="Outfit,sans-serif" font-size="${sz||13}" font-weight="${b?700:600}" fill="#222" stroke="white" stroke-width="3" paint-order="stroke">${t}</text>`;
const FILL='#e8efff',ST='stroke="#1f2a44" stroke-width="1.7" stroke-linejoin="round"';
function shape(kind,x,y,s,lab){   // x = left, y = bottom, s = size; returns [svg, width]
 if(kind==='tri'){const w=1.6*s,h=s;return [`<polygon points="${RR(x)},${RR(y)} ${RR(x+w)},${RR(y)} ${RR(x)},${RR(y-h)}" fill="${FILL}" ${ST}/><polyline points="${RR(x)},${RR(y-9)} ${RR(x+9)},${RR(y-9)} ${RR(x+9)},${RR(y)}" fill="none" stroke="#1f2a44" stroke-width="1.2"/>`+
  TX(x+w/2,y+13,lab[0])+TX(x-6,y-h/2,lab[1],'end'),w]}
 if(kind==='rect'){const w=1.5*s,h=s;return [`<rect x="${RR(x)}" y="${RR(y-h)}" width="${RR(w)}" height="${RR(h)}" fill="${FILL}" ${ST}/>`,w]}
 if(kind==='cuboid'){const w=1.3*s,h=0.8*s,d=0.45*s;return [`<polygon points="${RR(x)},${RR(y)} ${RR(x+w)},${RR(y)} ${RR(x+w)},${RR(y-h)} ${RR(x)},${RR(y-h)}" fill="${FILL}" ${ST}/><polygon points="${RR(x)},${RR(y-h)} ${RR(x+d)},${RR(y-h-d*.7)} ${RR(x+w+d)},${RR(y-h-d*.7)} ${RR(x+w)},${RR(y-h)}" fill="#d6e2ff" ${ST}/><polygon points="${RR(x+w)},${RR(y)} ${RR(x+w+d)},${RR(y-d*.7)} ${RR(x+w+d)},${RR(y-h-d*.7)} ${RR(x+w)},${RR(y-h)}" fill="#c3d3fb" ${ST}/>`,w+d]}
 if(kind==='jug'){const w=0.7*s,h=1.3*s,n=0.28*s;return [`<path d="M${RR(x)},${RR(y)} L${RR(x+w)},${RR(y)} L${RR(x+w)},${RR(y-h*.62)} Q${RR(x+w)},${RR(y-h*.8)} ${RR(x+w/2+n/2)},${RR(y-h*.86)} L${RR(x+w/2+n/2)},${RR(y-h)} L${RR(x+w/2-n/2)},${RR(y-h)} L${RR(x+w/2-n/2)},${RR(y-h*.86)} Q${RR(x)},${RR(y-h*.8)} ${RR(x)},${RR(y-h*.62)} Z" fill="${FILL}" ${ST}/>`,w]}
 if(kind==='statue'){const w=0.8*s,h=1.3*s,r=0.2*s;return [`<rect x="${RR(x)}" y="${RR(y-0.18*s)}" width="${RR(w)}" height="${RR(0.18*s)}" fill="#d6e2ff" ${ST}/><path d="M${RR(x+w*.2)},${RR(y-0.18*s)} L${RR(x+w*.35)},${RR(y-h+2*r)} L${RR(x+w*.65)},${RR(y-h+2*r)} L${RR(x+w*.8)},${RR(y-0.18*s)} Z" fill="${FILL}" ${ST}/><circle cx="${RR(x+w/2)}" cy="${RR(y-h+r)}" r="${RR(r)}" fill="${FILL}" ${ST}/>`,w]}
 if(kind==='tank'){const w=0.9*s,h=1.1*s,e=0.14*s;return [`<path d="M${RR(x)},${RR(y-h)} L${RR(x)},${RR(y)} A${RR(w/2)},${RR(e)} 0 0 0 ${RR(x+w)},${RR(y)} L${RR(x+w)},${RR(y-h)}" fill="${FILL}" ${ST}/><ellipse cx="${RR(x+w/2)}" cy="${RR(y-h)}" rx="${RR(w/2)}" ry="${RR(e)}" fill="#d6e2ff" ${ST}/>`,w]}
}
// k = length scale factor from A to B; lines under each shape
function pair(kind,k,labA,labB,note){const s0=46,sA=k>=1?s0:s0*Math.max(k,0.45),sB=k>=1?s0*Math.min(k,2.2):s0,capped=k>2.2||k<0.45;
 const base=(kind==='tri'?1:kind==='rect'?1:kind==='cuboid'?1.15:1.35)*Math.max(sA,sB)+18,top=kind==='cuboid'?14:10,y=top+base;
 // leave room for the labels under each shape (about 160px wide), not just the shapes
 const wA0=shape(kind,0,y,sA,['',''])[1],wB0=shape(kind,0,y,sB,['',''])[1],x0=kind==='tri'?62:Math.max(30,88-wA0/2);
 const [a,wA]=shape(kind,x0,y,sA,kind==='tri'?labA:[]),xB=kind==='tri'?x0+wA+90:Math.max(x0+wA+60,x0+wA/2+170-wB0/2),[b,wB]=shape(kind,xB,y,sB,kind==='tri'?labB:[]),W=Math.max(320,xB+wB/2+90,xB+wB+30);
 let o=a+b;const L=kind==='tri'?[]:[labA,labB],X=[x0+wA/2,xB+wB/2];
 L.forEach((ls,i)=>ls.forEach((t,j)=>{o+=TX(X[i],y+16+j*17,t,'middle',13)}));
 o+=kind==='tri'?TX(x0+wA*0.27,y-sA*0.27,'A','middle',14,1)+TX(xB+wB*0.27,y-sB*0.27,'B','middle',14,1):TX(X[0],y-sA*0.42,'A','middle',15,1)+TX(X[1],y-sB*0.42,'B','middle',15,1);
 const lines=Math.max(kind==='tri'?1:0,...L.map(l=>l.length)),H=Math.round(y+20+lines*17+(note||capped?18:0));
 if(note||capped)o+=TX(W/2,H-9,[note,capped?'not drawn to scale':''].filter(Boolean).join(' · '),'middle',12);
 return `<svg width="${Math.round(W)}" height="${H}" viewBox="0 0 ${Math.round(W)} ${H}" style="display:block;margin:4px auto 8px;max-width:100%">${o}</svg>`}
function build(D){const qs=[];
 D[0].forEach(([a,b,c],k)=>{const sf=b/a,x=c*sf;qs.push(Q(S1,k+1,`Shapes $A$ and $B$ are similar.`+pair('tri',sf,[`${a} cm`,`${c} cm`],[`${b} cm`,'?'])+`A side of $${a}$ cm on $A$ matches a side of $${b}$ cm on $B$.<br>Another side on $A$ is $${c}$ cm. How long is the matching side on $B$?`,[num('',x,'cm')],[['M','M1',`for the scale factor $${b}\\div${a}\\ (=${f(sf)})$`,''],['A','A1',`$${f(x)}$`,'']],2,
  `Length scale factor $=${b}\\div${a}=${f(sf)}$<br>$${c}\\times${f(sf)}=\\mathbf{${f(x)}}$ cm`))});
 D[1].forEach(([kind,p,q,v],k)=>{let ans,qq,w,ms;
  if(kind==='k'){ans=v*p*p;qq=`Shape $B$ is an enlargement of shape $A$ with scale factor $${p}$.<br>The area of $A$ is $${v}$ cm². Work out the area of $B$.`;w=`Lengths are $\\times${p}$, so areas are $\\times${p}^2=${p*p}$<br>$${v}\\times${p*p}=\\mathbf{${f(ans)}}$ cm²`;ms=[['M','M1',`for $${p}^2\\ (=${p*p})$`,''],['A','A1',`$${f(ans)}$`,'']]}
  else if(kind==='up'){ans=v*q*q/(p*p);qq=`Shapes $A$ and $B$ are similar. The ratio of their lengths is $${p}:${q}$.<br>The area of $A$ is $${v}$ cm². Work out the area of $B$.`;w=`Area ratio $=${p}^2:${q}^2=${p*p}:${q*q}$<br>$${v}\\div${p*p}\\times${q*q}=\\mathbf{${f(ans)}}$ cm²`;ms=[['M','M1',`for $${p*p}:${q*q}$`,''],['A','A1',`$${f(ans)}$`,'']]}
  else{ans=v*p*p/(q*q);qq=`Shapes $A$ and $B$ are similar. The ratio of their lengths is $${p}:${q}$.<br>The area of $B$ is $${v}$ cm². Work out the area of $A$.`;w=`Area ratio $=${p*p}:${q*q}$<br>$${v}\\div${q*q}\\times${p*p}=\\mathbf{${f(ans)}}$ cm²`;ms=[['M','M1',`for $${p*p}:${q*q}$`,''],['A','A1',`$${f(ans)}$`,'']]}
  const kk=kind==='k'?p:q/p,dg=pair('rect',kk,[kind==='down'?'Area ?':`Area ${v} cm²`],[kind==='down'?`Area ${v} cm²`:'Area ?'],kind==='k'?`scale factor ${p}`:`lengths ${p} : ${q}`);
  qs.push(Q(S2,k+1,qq.replace('<br>',dg),[num('',ans,'cm²')],ms,2,w))});
 D[2].forEach(([kind,p,q,v],k)=>{let ans,qq,w,ms;const c=x=>x*x*x;
  if(kind==='k'){ans=v*c(p);qq=`Solid $B$ is an enlargement of solid $A$ with scale factor $${p}$.<br>The volume of $A$ is $${v}$ cm³. Work out the volume of $B$.`;w=`Lengths are $\\times${p}$, so volumes are $\\times${p}^3=${c(p)}$<br>$${v}\\times${c(p)}=\\mathbf{${f(ans)}}$ cm³`;ms=[['M','M1',`for $${p}^3\\ (=${c(p)})$`,''],['A','A1',`$${f(ans)}$`,'']]}
  else if(kind==='up'){ans=v*c(q)/c(p);qq=`Solids $A$ and $B$ are similar. The ratio of their lengths is $${p}:${q}$.<br>The volume of $A$ is $${v}$ cm³. Work out the volume of $B$.`;w=`Volume ratio $=${p}^3:${q}^3=${c(p)}:${c(q)}$<br>$${v}\\div${c(p)}\\times${c(q)}=\\mathbf{${f(ans)}}$ cm³`;ms=[['M','M1',`for $${c(p)}:${c(q)}$`,''],['A','A1',`$${f(ans)}$`,'']]}
  else{ans=v*c(p)/c(q);qq=`Solids $A$ and $B$ are similar. The ratio of their lengths is $${p}:${q}$.<br>The volume of $B$ is $${v}$ cm³. Work out the volume of $A$.`;w=`Volume ratio $=${c(p)}:${c(q)}$<br>$${v}\\div${c(q)}\\times${c(p)}=\\mathbf{${f(ans)}}$ cm³`;ms=[['M','M1',`for $${c(p)}:${c(q)}$`,''],['A','A1',`$${f(ans)}$`,'']]}
  const kk=kind==='k'?p:q/p,dg=pair('cuboid',kk,[kind==='down'?'Volume ?':`Volume ${v} cm³`],[kind==='down'?`Volume ${v} cm³`:'Volume ?'],kind==='k'?`scale factor ${p}`:`lengths ${p} : ${q}`);
  qs.push(Q(S3,k+1,qq.replace('<br>',dg),[num('',ans,'cm³')],ms,2,w))});
 D[3].forEach(([a1,a2,v],k)=>{const [p,q,x,y]=lens(a1,a2),ans=v*q**3/p**3;qs.push(Q(S4,k+1,`Solids $A$ and $B$ are similar.`+pair('cuboid',q/p,[`Surface area ${a1} cm²`,`Volume ${v} cm³`],[`Surface area ${a2} cm²`,'Volume ?'])+`The surface area of $A$ is $${a1}$ cm². The surface area of $B$ is $${a2}$ cm².<br>The volume of $A$ is $${v}$ cm³. Work out the volume of $B$.`,[num('',ans,'cm³')],
  [['P','P1',`for the length ratio $\\sqrt{${x}}:\\sqrt{${y}}=${p}:${q}$`,''],['P','P1',`for the volume ratio $${p**3}:${q**3}$`,''],['A','A1',`$${f(ans)}$`,'']],3,
  `Area ratio $${a1}:${a2}${x!==a1?`=${x}:${y}`:''}$<br>Square root for lengths: $${p}:${q}$<br>Cube for volumes: $${p**3}:${q**3}$<br>$${v}\\div${p**3}\\times${q**3}=\\mathbf{${f(ans)}}$ cm³`))});
 D[4].forEach(([a1,a2,v,ctx],k)=>{const [p,q,x,y]=lens(a1,a2),ans=ctx.big?v*q**3/p**3:v*p**3/q**3;
  qs.push(Q(S5,k+1,`${ctx.what} $A$ and $B$ are similar.`+pair(ctx.shape,q/p,[`Surface area ${a1} cm²`,ctx.labA(v)],[`Surface area ${a2} cm²`,ctx.labB(v)])+`${ctx.what.slice(0,-1)} $A$ has a surface area of $${a1}$ cm². ${ctx.what.slice(0,-1)} $B$ has a surface area of $${a2}$ cm².<br>${ctx.text(v)}`,[num('',ans,ctx.unit)],
   [['P','P1',`for the length scale factor, e.g. $\\sqrt{\\frac{${y}}{${x}}}=\\frac{${q}}{${p}}$`,`or $${p}:${q}$`],['P','P1',`for the volume scale factor, e.g. $\\left(\\frac{${q}}{${p}}\\right)^3=\\frac{${q**3}}{${p**3}}$`,`or $${p**3}:${q**3}$`],['P','P1',ctx.big?`for $${v}\\div${p**3}\\times${q**3}$`:`for $${v}\\div${q**3}\\times${p**3}$`,''],['A','A1',`$${f(ans)}$`,'']],4,
   `Surface areas $${a1}:${a2}${x!==a1?`=${x}:${y}`:''}$, so lengths $${p}:${q}$ and volumes $${p**3}:${q**3}$<br>${ctx.why}<br>$${v}${ctx.big?`\\div${p**3}\\times${q**3}`:`\\div${q**3}\\times${p**3}`}=\\mathbf{${f(ans)}}$ ${ctx.unit}`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const jug={shape:'jug',labA:v=>`Holds ${v} ml`,labB:v=>'Holds ?',what:'Jugs',unit:'ml',big:true,text:v=>`Jug $A$ holds $${v}$ ml. How much does jug $B$ hold?`,why:'How much a jug holds depends on its volume'};
const statue={shape:'statue',labA:v=>`Mass ${v} kg`,labB:v=>'Mass ?',what:'Statues',unit:'kg',big:true,text:v=>`Both statues are made of the same metal. Statue $A$ has a mass of $${v}$ kg.<br>Work out the mass of statue $B$.`,why:'The mass depends on the volume (same metal)'};
const tank={shape:'tank',labA:v=>`Fills in ${v} s`,labB:v=>'Fills in ?',what:'Tanks',unit:'seconds',big:true,text:v=>`A tap flows at a constant rate. It takes $${v}$ seconds to fill tank $A$.<br>How long will it take to fill tank $B$?`,why:'The time to fill depends on the volume'};
const statueDown={shape:'statue',labA:v=>'Mass ?',labB:v=>`Mass ${v} kg`,what:'Statues',unit:'kg',big:false,text:v=>`Both statues are made of the same metal. Statue $B$ has a mass of $${v}$ kg.<br>Work out the mass of statue $A$.`,why:'The mass depends on the volume, and $A$ is the smaller one'};
const qs=build([[[4,10,6],[3,12,5],[8,6,12]],[['k',3,0,20],['up',2,5,8],['down',1,3,72]],[['k',2,0,5],['up',2,3,16],['down',1,5,250]],[[9,25,54],[4,9,40],[16,49,128]],
 [[45,80,270,jug],[100,225,2.4,statue],[50,72,25,tank]]]);
const exam={parts:[num('',62.5,'seconds')],marks:4,
 ms:[['P','P1','for the length scale factor, e.g. $\\sqrt{\\frac{250}{160}}=\\frac54$','or $16:25\\ (=4:5)$'],['P','P1','for the volume scale factor, e.g. $\\left(\\frac54\\right)^3=\\frac{125}{64}$','or $64:125$'],['P','P1','for $32\\div64\\times125$',''],['A','A1','$62.5$','cao']],
 workedAnswer:'Surface areas $160:250=16:25$, so lengths $4:5$ and volumes $64:125$<br>The time to fill depends on the volume<br>$32\\div64\\times125=\\mathbf{62.5}$ seconds'};
const shadowQs=build([[[5,15,7],[2,9,4],[10,4,15]],[['k',4,0,15],['up',3,4,27],['down',2,5,125]],[['k',3,0,6],['up',3,4,54],['down',1,4,192]],[[4,25,16],[9,16,81],[25,36,250]],
 [[36,64,135,jug],[49,100,5,statueDown],[16,36,40,tank]]]);
const shadowExam={question:'$A$ and $B$ are two similar containers. Both containers are empty.'+pair('jug',4/3,['Surface area 90 cm²','Fills in 54 s'],['Surface area 160 cm²','Fills in ?'])+'Container $A$ has a surface area of $90$ cm². Container $B$ has a surface area of $160$ cm².<br>A tap is flowing at a constant rate. The tap takes $54$ seconds to fill container $A$.<br>How long will the tap take to fill container $B$?',parts:[num('',128,'seconds')],marks:4,
 workedAnswer:'Areas $90:160=9:16$, lengths $3:4$, volumes $27:64$<br>$54\\div27\\times64=\\mathbf{128}$ seconds'};
process.stdout.write(JSON.stringify({title:'Area and volume of similar shapes',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
