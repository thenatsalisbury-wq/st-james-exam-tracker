// Upgrade content for "Volume and surface area of cuboids" (Paper 1F Q25): 5 sets of 3, then the exam question.
// node cuboids.js > cuboids.json
const R=x=>Math.round(x*10)/10;
const fmt=x=>String(+x.toFixed(2));
const lab=(x,y,t,anchor)=>`<text x="${R(x)}" y="${R(y)}" text-anchor="${anchor||'middle'}" dominant-baseline="middle" font-family="Outfit,sans-serif" font-size="13" font-weight="600" stroke="white" stroke-width="3" paint-order="stroke" fill="#222">${t}</text>`;
// Oblique cuboid like the exam drawing: front face w x h, depth d going back and up to the right.
// Labels: w under the front bottom edge, d along the right bottom receding edge, h beside the front left edge.
function cuboid(w,h,d,L){
 const W=250,H=170,maxF=Math.max(w,h,d*0.55);
 let s=150/Math.max(w+d*0.6, (h+d*0.35)*1.25);   // pixels per cm
 const fw=w*s,fh=h*s,dx=d*s*0.6,dy=d*s*0.35;
 const ox=(W-(fw+dx))/2+12,oy=(H+(fh+dy))/2+2-12;   // front-bottom-left corner
 const A=[ox,oy],B=[ox+fw,oy],C=[ox+fw,oy-fh],D=[ox,oy-fh],P=v=>[v[0]+dx,v[1]-dy];
 const ln=(a,b,dash)=>`<line x1="${R(a[0])}" y1="${R(a[1])}" x2="${R(b[0])}" y2="${R(b[1])}" stroke="${dash?'#9aa3ad':'#333'}" stroke-width="${dash?1.3:1.7}"${dash?' stroke-dasharray="4,3"':''}/>`;
 let o=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;margin:0 auto 6px">`;
 o+=`<polygon points="${[A,B,C,D].map(p=>R(p[0])+','+R(p[1])).join(' ')}" fill="#f0f4ff"/>`;
 o+=`<polygon points="${[D,C,P(C),P(D)].map(p=>R(p[0])+','+R(p[1])).join(' ')}" fill="#e3eaf7"/>`;
 o+=`<polygon points="${[B,P(B),P(C),C].map(p=>R(p[0])+','+R(p[1])).join(' ')}" fill="#d7e0f0"/>`;
 // hidden edges
 o+=ln(A,P(A),1)+ln(P(A),P(B),1)+ln(P(A),P(D),1);
 // visible edges
 o+=ln(A,B)+ln(B,C)+ln(C,D)+ln(D,A)+ln(D,P(D))+ln(C,P(C))+ln(B,P(B))+ln(P(D),P(C))+ln(P(C),P(B));
 o+=lab((A[0]+B[0])/2,oy+13,L[0]);
 o+=lab((B[0]+P(B)[0])/2+8,(B[1]+P(B)[1])/2+10,L[2],'start');
 o+=lab(A[0]-7,(A[1]+D[1])/2,L[1],'end');
 return o+'</svg>'}
const cm=v=>typeof v==='number'?fmt(v)+' cm':v;
function Q(set,pos,question,label,unit,answer,ms,marks,worked){return {set,pos,question,parts:[{type:'num',label,unit,answer,tol:0}],ms,marks,workedAnswer:worked}}
const S1='Volume of a cuboid',S2='Surface area of a cuboid',S3='Missing length from the volume',S4='Area of the faces you don’t know yet',S5='Missing length from the surface area';
function build(V){const qs=[];
 // Set 1: volume from three lengths
 V[0].forEach(([w,h,d],k)=>{const v=w*h*d;qs.push(Q(S1,k+1,cuboid(w,h,d,[cm(w),cm(h),cm(d)])+'The diagram shows a cuboid.<br>Work out the volume of the cuboid.','Volume','cm³',+v.toFixed(2),
  [['M','M1',`for $${fmt(w)}\\times${fmt(h)}\\times${fmt(d)}$`,'oe'],['A','A1',`$${fmt(v)}$`,'cao']],2,
  `Volume $=$ length $\\times$ width $\\times$ height<br>$=${fmt(w)}\\times${fmt(h)}\\times${fmt(d)}=\\mathbf{${fmt(v)}\\text{ cm}^3}$`))});
 // Set 2: total surface area
 V[1].forEach(([w,h,d],k)=>{const a=w*h,b=w*d,c=h*d,t=2*(a+b+c);qs.push(Q(S2,k+1,cuboid(w,h,d,[cm(w),cm(h),cm(d)])+'The diagram shows a cuboid.<br>Work out the total surface area of the cuboid.','Surface area','cm²',+t.toFixed(2),
  [['M','M1',`for the area of two different faces, e.g. $${fmt(w)}\\times${fmt(h)}$ and $${fmt(w)}\\times${fmt(d)}$`,''],['M','M1',`for $2\\times${fmt(a)}+2\\times${fmt(b)}+2\\times${fmt(c)}$`,'oe'],['A','A1',`$${fmt(t)}$`,'cao']],3,
  `A cuboid has 6 faces, in 3 matching pairs.<br>Front and back: $2\\times${fmt(w)}\\times${fmt(h)}=${fmt(2*a)}$<br>Top and bottom: $2\\times${fmt(w)}\\times${fmt(d)}=${fmt(2*b)}$<br>The two sides: $2\\times${fmt(h)}\\times${fmt(d)}=${fmt(2*c)}$<br>Total $=${fmt(2*a)}+${fmt(2*b)}+${fmt(2*c)}=\\mathbf{${fmt(t)}\\text{ cm}^2}$`))});
 // Set 3: missing height from the volume
 V[2].forEach(([w,h,d],k)=>{const v=w*h*d;qs.push(Q(S3,k+1,cuboid(w,h,d,[cm(w),'<tspan font-family="KaTeX_Math,Times New Roman,serif" font-style="italic" font-size="15">h</tspan> cm',cm(d)])+`The volume of this cuboid is $${fmt(v)}\\text{ cm}^3$<br>Work out the height, $h$.`,'h =','cm',+h.toFixed(2),
  [['M','M1',`for $${fmt(v)}\\div(${fmt(w)}\\times${fmt(d)})$`,'oe'],['A','A1',`$${fmt(h)}$`,'cao']],2,
  `Volume $=${fmt(w)}\\times${fmt(d)}\\times h=${fmt(w*d)}h$<br>So $${fmt(w*d)}h=${fmt(v)}$<br>$h=${fmt(v)}\\div${fmt(w*d)}=\\mathbf{${fmt(h)}\\text{ cm}}$`))});
 // Set 4: total surface area take away the top and bottom = area of the four faces round the side
 V[3].forEach(([w,h,d],k)=>{const tb=2*w*d,side=2*(w+d)*h,t=tb+side;qs.push(Q(S4,k+1,cuboid(w,h,d,[cm(w),'<tspan font-family="KaTeX_Math,Times New Roman,serif" font-style="italic" font-size="15">h</tspan> cm',cm(d)])+`The total surface area of this cuboid is $${fmt(t)}\\text{ cm}^2$<br>The top and bottom faces are each $${fmt(w)}$ cm by $${fmt(d)}$ cm.<br>Work out the total area of the other four faces.`,'Area','cm²',+side.toFixed(2),
  [['M','M1',`for $2\\times${fmt(w)}\\times${fmt(d)}\\ (=${fmt(tb)})$`,''],['A','A1',`$${fmt(side)}$`,'cao']],2,
  `Top and bottom: $2\\times${fmt(w)}\\times${fmt(d)}=${fmt(tb)}$<br>The other four faces: $${fmt(t)}-${fmt(tb)}=\\mathbf{${fmt(side)}\\text{ cm}^2}$`))});
 // Set 5: missing height from the total surface area
 V[4].forEach(([w,h,d],k)=>{const tb=2*w*d,per=2*(w+d),t=tb+per*h;qs.push(Q(S5,k+1,cuboid(w,h,d,[cm(w),'<tspan font-family="KaTeX_Math,Times New Roman,serif" font-style="italic" font-size="15">h</tspan> cm',cm(d)])+`The total surface area of this cuboid is $${fmt(t)}\\text{ cm}^2$<br>Work out the height, $h$.`,'h =','cm',+h.toFixed(2),
  [['P','P1',`for $2\\times${fmt(w)}\\times${fmt(d)}\\ (=${fmt(tb)})$`,''],['P','P1',`for $${fmt(t)}-${fmt(tb)}\\ (=${fmt(t-tb)})$`,''],['P','P1',`for $${fmt(t-tb)}\\div(2\\times${fmt(w)}+2\\times${fmt(d)})$`,'oe'],['A','A1',`$${fmt(h)}$`,'cao']],4,
  `Top and bottom: $2\\times${fmt(w)}\\times${fmt(d)}=${fmt(tb)}$<br>The other four faces: $${fmt(t)}-${fmt(tb)}=${fmt(t-tb)}$<br>Those four faces are each $h$ cm tall, and go round $${fmt(w)}+${fmt(d)}+${fmt(w)}+${fmt(d)}=${fmt(per)}$ cm<br>So $${fmt(per)}h=${fmt(t-tb)}$, $h=${fmt(t-tb)}\\div${fmt(per)}=\\mathbf{${fmt(h)}\\text{ cm}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
// [width, height, depth] for each question
const qs=build([
 [[5,3,2],[8,6,4],[12,2.5,5]],
 [[5,3,2],[8,6,4],[10,2.5,4]],
 [[5,3,4],[7,6,5],[12,2.5,6]],
 [[4,3,6],[5,4,10],[3,5,8]],
 [[2,3,5],[6,2,10],[4,6,9]]]);
const exam={parts:[{type:'num',label:'Volume',unit:'cm³',answer:240,tol:0}],marks:5,
 ms:[['P','P1','for $2\\times5\\times12\\ (=120)$ or the area of one $5\\times12$ face','or $10h+24h$ seen'],['P','P1','for $256-120\\ (=136)$','or $120+34h=256$ oe'],['P','P1','for $136\\div34\\ (=4)$','height $=4$'],['P','P1','for $5\\times12\\times4$','ft their height'],['A','A1','$240$','cao']],
 workedAnswer:'Top and bottom: $2\\times5\\times12=120$<br>The other four faces: $256-120=136$<br>They go round $5+12+5+12=34$ cm, so the height $=136\\div34=4$ cm<br>Volume $=5\\times12\\times4=\\mathbf{240\\text{ cm}^3}$'};
// Shadow version for the teacher's board: same styles and look, different numbers
const shadowQs=build([
 [[4,3,2],[6,5,3],[10,1.5,4]],
 [[4,3,2],[6,5,3],[8,2.5,5]],
 [[6,3,4],[9,4,6],[10,1.5,8]],
 [[5,2,6],[4,6,10],[2,7,9]],
 [[3,2,4],[5,3,8],[6,5,10]]]);
const shadowExam={question:cuboid(4,3,10,['4 cm','','10 cm'])+'The diagram shows a solid cuboid.<br>The cuboid has a total surface area of $164\\text{ cm}^2$<br>Work out the volume of the cuboid.',
 parts:[{type:'num',label:'Volume',unit:'cm³',answer:120,tol:0}],marks:5,
 workedAnswer:'Top and bottom: $2\\times4\\times10=80$<br>The other four faces: $164-80=84$<br>They go round $4+10+4+10=28$ cm, so the height $=84\\div28=3$ cm<br>Volume $=4\\times10\\times3=\\mathbf{120\\text{ cm}^3}$'};
process.stdout.write(JSON.stringify({title:'Volume and surface area of cuboids',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
