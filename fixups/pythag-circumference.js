// Upgrade: Paper 3F Q28, Pythagoras with coordinates, then the circumference. node pythag-circumference.js > exam3-q28-pythagoras-circumference.json
const R=x=>Math.round(x*10)/10, f=x=>String(+(+x).toFixed(4));
const sf3=x=>{const d=Math.floor(Math.log10(Math.abs(x)))+1;const p=Math.pow(10,3-d);return Math.round(x*p)/p};
const dp1=x=>Math.round(x*10)/10;
// accept the rounded answer, or the unrounded value to 2 dp
const rng=(v,r)=>({min:+Math.min(r,Math.floor(v*100)/100).toFixed(4),max:+Math.max(r,Math.ceil(v*100)/100).toFixed(4),show:String(r)});
const lab=(x,y,t,a,extra)=>`<text x="${R(x)}" y="${R(y)}" text-anchor="${a||'middle'}" dominant-baseline="middle" font-family="Outfit,sans-serif" font-size="13" font-weight="600" stroke="white" stroke-width="3" paint-order="stroke" fill="#222"${extra||''}>${t}</text>`;
const it=t=>`<tspan font-family="KaTeX_Math,Times New Roman,serif" font-style="italic" font-size="15">${t}</tspan>`;
// right-angled triangle, right angle bottom-left; legs a (horizontal) and b (vertical), hypotenuse labelled
function tri(a,b,la,lb,lc){const W=230,H=170,s=Math.min(150/a,120/b),ox=(W-a*s)/2-5,oy=(H+b*s)/2+5,A=[ox,oy],B=[ox+a*s,oy],C=[ox,oy-b*s];
 let o=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;margin:0 auto 6px"><polygon points="${A} ${B} ${C}" fill="#f0f4ff" stroke="#333" stroke-width="1.7" stroke-linejoin="round"/>`;
 o+=`<polyline points="${A[0]},${A[1]-12} ${A[0]+12},${A[1]-12} ${A[0]+12},${A[1]}" fill="none" stroke="#333" stroke-width="1.3"/>`;
 o+=lab((A[0]+B[0])/2,oy+14,la)+lab(ox-8,(A[1]+C[1])/2,lb,'end')+lab((B[0]+C[0])/2+10,(B[1]+C[1])/2-10,lc,'start');return o+'</svg>'}
// coordinate grid diagram like the exam: axes, two points, optional right angle C and circle on diameter
function coord(P,Q,opt){opt=opt||{};const W=240,H=200;
 const cx=(P[0]+Q[0])/2,cy=(P[1]+Q[1])/2,rr=Math.hypot(P[0]-Q[0],P[1]-Q[1])/2;
 let x0=Math.min(0,P[0],Q[0]),x1=Math.max(P[0],Q[0]),y0=Math.min(0,P[1],Q[1]),y1=Math.max(P[1],Q[1]);
 if(opt.circle){x0=Math.min(x0,cx-rr);x1=Math.max(x1,cx+rr);y0=Math.min(y0,cy-rr);y1=Math.max(y1,cy+rr)}
 const padL=26,padR=62,padT=18,padB=22,s=Math.min((W-padL-padR)/(x1-x0),(H-padT-padB)/(y1-y0));
 const X=x=>padL+(x-x0)*s,Y=y=>H-padB-(y-y0)*s,ox=X(0),oy=Y(0);
 let o=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;margin:0 auto 6px">`;
 o+=`<line x1="${R(X(x0)-6)}" y1="${R(oy)}" x2="${W-6}" y2="${R(oy)}" stroke="#333" stroke-width="1.4"/><line x1="${R(ox)}" y1="${R(Y(y0)+6)}" x2="${R(ox)}" y2="6" stroke="#333" stroke-width="1.4"/>`;
 o+=`<polygon points="${W-6},${R(oy)} ${W-13},${R(oy-4)} ${W-13},${R(oy+4)}" fill="#333"/><polygon points="${R(ox)},6 ${R(ox-4)},13 ${R(ox+4)},13" fill="#333"/>`;
 o+=lab(W-10,oy+12,it('x'))+lab(ox-11,12,it('y'))+lab(ox-9,oy+11,it('O'));
 const C=[P[0],Q[1]];
 if(opt.circle)o+=`<circle cx="${R(X(cx))}" cy="${R(Y(cy))}" r="${R(rr*s)}" fill="none" stroke="#555" stroke-width="1.3"/>`;
 if(opt.tri){o+=`<polygon points="${R(X(P[0]))},${R(Y(P[1]))} ${R(X(C[0]))},${R(Y(C[1]))} ${R(X(Q[0]))},${R(Y(Q[1]))}" fill="rgba(240,244,255,.7)" stroke="#333" stroke-width="1.5"/>`;
  const sx=Q[0]>P[0]?1:-1,sy=P[1]>Q[1]?-1:1;o+=`<polyline points="${R(X(C[0]))},${R(Y(C[1])+sy*9)} ${R(X(C[0])+sx*9)},${R(Y(C[1])+sy*9)} ${R(X(C[0])+sx*9)},${R(Y(C[1]))}" fill="none" stroke="#333" stroke-width="1.2"/>`;
  o+=lab(X(C[0])-sx*8,Y(C[1])-sy*11,it('C'),sx>0?'end':'start')}
 else o+=`<line x1="${R(X(P[0]))}" y1="${R(Y(P[1]))}" x2="${R(X(Q[0]))}" y2="${R(Y(Q[1]))}" stroke="#333" stroke-width="1.6"/>`;
 o+=`<circle cx="${R(X(P[0]))}" cy="${R(Y(P[1]))}" r="3" fill="#222"/><circle cx="${R(X(Q[0]))}" cy="${R(Y(Q[1]))}" r="3" fill="#222"/>`;
 // labels sit to the right of each point, above it so they never sit on the x-axis
 o+=lab(X(P[0])+7,Y(P[1])-9,it('A')+` (${P[0]}, ${P[1]})`,'start')+lab(X(Q[0])+7,Y(Q[1])-10,it('B')+` (${Q[0]}, ${Q[1]})`,'start');
 return o+'</svg>'}
function Q(set,pos,question,part,msr,marks,worked){return {set,pos,question,parts:[part],ms:msr,marks,workedAnswer:worked}}
const S1='Lengths from coordinates',S2='Pythagoras: the longest side',S3='Length between two points',S4='Circumference from the diameter or radius',S5='Circumference when the diameter joins two points';
function build(V){const qs=[];
 V[0].forEach(([P,Qp],k)=>{const hor=P[1]===Qp[1],L=hor?Math.abs(P[0]-Qp[0]):Math.abs(P[1]-Qp[1]);
  qs.push(Q(S1,k+1,`$A$ is the point $(${P[0]},\\ ${P[1]})$<br>$B$ is the point $(${Qp[0]},\\ ${Qp[1]})$<br>Work out the length of $AB$.`,{type:'num',label:'Length',unit:'',answer:L,tol:0},
   [['B','B1',`$${L}$`,'cao']],1,`${hor?'The $y$-coordinates are the same, so $AB$ is horizontal':'The $x$-coordinates are the same, so $AB$ is vertical'}<br>Length $=${Math.max(hor?P[0]:P[1],hor?Qp[0]:Qp[1])}-${Math.min(hor?P[0]:P[1],hor?Qp[0]:Qp[1])}=\\mathbf{${L}}$`))});
 V[1].forEach(([a,b],k)=>{const c=Math.hypot(a,b),r=Number.isInteger(+c.toFixed(9))?Math.round(c):dp1(c),exact=Number.isInteger(+c.toFixed(9));
  qs.push(Q(S2,k+1,tri(a,b,a+' cm',b+' cm','x cm'.replace('x',it('x')))+`Work out the length of the side marked $x$.${exact?'':'<br>Give your answer correct to 1 decimal place.'}`,exact?{type:'num',label:'x =',unit:'cm',answer:r,tol:0}:Object.assign({type:'num',label:'x =',unit:'cm'},rng(c,r)),
   [['M','M1',`for $${a}^2+${b}^2\\ (=${a*a+b*b})$`,''],['M','M1',`for $\\sqrt{${a*a+b*b}}$`,''],['A','A1',`$${r}$`,exact?'cao':`accept $${f(Math.floor(c*1000)/1000)}\\ldots$`]],3,
   `$x^2=${a}^2+${b}^2=${a*a}+${b*b}=${a*a+b*b}$<br>$x=\\sqrt{${a*a+b*b}}=${exact?'\\mathbf{'+r+'\\text{ cm}}':f(Math.floor(c*1000)/1000)+'\\ldots=\\mathbf{'+r+'\\text{ cm}}'}$`))});
 V[2].forEach(([P,Qp],k)=>{const dx=Math.abs(P[0]-Qp[0]),dy=Math.abs(P[1]-Qp[1]),c=Math.hypot(dx,dy);
  qs.push(Q(S3,k+1,coord(P,Qp,{tri:true})+`$A$ is the point $(${P[0]},\\ ${P[1]})$ and $B$ is the point $(${Qp[0]},\\ ${Qp[1]})$<br>Work out the length of $AB$.`,{type:'num',label:'AB =',unit:'',answer:c,tol:0},
   [['M','M1',`for $${dx}$ and $${dy}$ (the lengths of the two shorter sides)`,''],['M','M1',`for $\\sqrt{${dx}^2+${dy}^2}$`,''],['A','A1',`$${c}$`,'cao']],3,
   `Across: $${Math.max(P[0],Qp[0])}-${Math.min(P[0],Qp[0])}=${dx}$. Up: $${Math.max(P[1],Qp[1])}-${Math.min(P[1],Qp[1])}=${dy}$<br>$AB=\\sqrt{${dx}^2+${dy}^2}=\\sqrt{${dx*dx+dy*dy}}=\\mathbf{${c}}$`))});
 V[3].forEach(([kind,v],k)=>{const d=kind==='d'?v:2*v,c=Math.PI*d,r=sf3(c);
  qs.push(Q(S4,k+1,`A circle has a ${kind==='d'?'diameter':'radius'} of $${v}\\text{ cm}$<br>Work out the circumference of the circle.<br>Give your answer correct to 3 significant figures.`,Object.assign({type:'num',label:'Circumference',unit:'cm'},rng(c,r)),
   [['M','M1',`for $\\pi\\times${d}$`,kind==='r'?`or $2\\times\\pi\\times${v}$`:''],['A','A1',`$${r}$`,`accept $${f(Math.floor(c*100)/100)}\\ldots$`]],2,
   `Circumference $=\\pi\\times$ diameter${kind==='r'?`, and the diameter $=2\\times${v}=${d}$`:''}<br>$=\\pi\\times${d}=${f(Math.floor(c*1000)/1000)}\\ldots=\\mathbf{${r}\\text{ cm}}$ (3 s.f.)`))});
 V[4].forEach(([P,Qp],k)=>{const dx=Math.abs(P[0]-Qp[0]),dy=Math.abs(P[1]-Qp[1]),d=Math.hypot(dx,dy),c=Math.PI*d,r=sf3(c);
  qs.push(Q(S5,k+1,coord(P,Qp,{tri:true,circle:true})+`$A(${P[0]},\\ ${P[1]})$ and $B(${Qp[0]},\\ ${Qp[1]})$ lie on a circle. $AB$ is a diameter of the circle.<br>Work out the circumference of the circle.<br>Give your answer correct to 3 significant figures.`,Object.assign({type:'num',label:'Circumference',unit:''},rng(c,r)),
   [['P','P1',`for $${dx}$ and $${dy}$`,''],['P','P1',`for $${dx}^2+${dy}^2$`,''],['P','P1',`for $\\sqrt{${dx*dx+dy*dy}}\\ (=${d})$`,''],['P','P1',`for $\\pi\\times${d}$`,''],['A','A1',`$${r}$`,`accept $${f(Math.floor(c*100)/100)}\\ldots$`]],5,
   `Across $=${dx}$, up $=${dy}$<br>Diameter $AB=\\sqrt{${dx}^2+${dy}^2}=\\sqrt{${dx*dx+dy*dy}}=${d}$<br>Circumference $=\\pi\\times${d}=${f(Math.floor(c*1000)/1000)}\\ldots=\\mathbf{${r}}$ (3 s.f.)`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([
 [[[2,3],[9,3]],[[4,1],[4,13]],[[3,15],[3,6]]],
 [[6,8],[5,12],[7,9]],
 [[[1,6],[4,2]],[[2,13],[14,4]],[[3,12],[8,0]]],
 [['d',12],['r',4],['d',13]],
 [[[1,9],[7,1]],[[2,19],[14,3]],[[3,26],[10,2]]]]);
const examC=Math.PI*17;
const exam={parts:[Object.assign({type:'num',label:'Circumference',unit:''},rng(examC,53.4))],marks:5,
 ms:[['P','P1','for $18-3\\ (=15)$ or $13-5\\ (=8)$',''],['P','P1','for $15^2+8^2\\ (=289)$',''],['P','P1','for $\\sqrt{289}\\ (=17)$','the diameter'],['P','P1','for $\\pi\\times17$','ft their diameter'],['A','A1','$53.4$','accept $53.40\\ldots$ to $53.41$']],
 workedAnswer:'$AC=18-3=15$ and $CB=13-5=8$<br>$AB=\\sqrt{15^2+8^2}=\\sqrt{289}=17$, so the diameter is $17$<br>Circumference $=\\pi\\times17=53.407\\ldots=\\mathbf{53.4}$ (3 s.f.)'};
const shadowQs=build([
 [[[1,5],[8,5]],[[6,2],[6,11]],[[5,14],[5,3]]],
 [[9,12],[8,15],[6,10]],
 [[[2,9],[8,1]],[[1,14],[6,2]],[[4,17],[12,2]]],
 [['d',8],['r',6],['d',9]],
 [[[2,11],[8,3]],[[1,13],[13,4]],[[4,24],[11,0]]]]);
const sP=[3,22],sQ=[15,6],sC=Math.PI*20;
const shadowExam={question:coord(sP,sQ,{tri:true,circle:true})+'The points $A$, $B$ and $C$ lie on a circle. $ABC$ is a right-angled triangle.<br>The coordinates of $A$ are $(3,\\ 22)$. The coordinates of $B$ are $(15,\\ 6)$<br>$AB$ is a diameter of the circle.<br>Work out the circumference of the circle. Give your answer correct to 3 significant figures.',
 parts:[Object.assign({type:'num',label:'Circumference',unit:''},rng(sC,62.8))],marks:5,
 workedAnswer:'$AC=22-6=16$ and $CB=15-3=12$<br>$AB=\\sqrt{16^2+12^2}=\\sqrt{400}=20$<br>Circumference $=\\pi\\times20=62.83\\ldots=\\mathbf{62.8}$ (3 s.f.)'};
process.stdout.write(JSON.stringify({title:'Pythagoras and circumference',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
