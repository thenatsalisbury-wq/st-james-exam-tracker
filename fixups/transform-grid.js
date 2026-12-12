// Shared drawing helpers for the reflection and rotation upgrades.
const R=x=>Math.round(x*10)/10;
const T=(x,y,t,a,sz,fill)=>`<text x="${R(x)}" y="${R(y)}" text-anchor="${a||'middle'}" dominant-baseline="middle" font-family="Outfit,sans-serif" font-size="${sz||11}" font-weight="600" stroke="white" stroke-width="3" paint-order="stroke" fill="${fill||'#222'}">${t}</text>`;
let uid=0;
// g: {x0,x1,y0,y1,S,axes}; shapes: [{pts,fill,label,stroke}]; lines: [{a,b,label}] (dashed mirror lines); dots: [{p,label}]
function grid(g,shapes,lines,dots){const S=g.S||17,pad=g.axes?16:8,W=(g.x1-g.x0)*S+2*pad,H=(g.y1-g.y0)*S+2*pad,X=x=>pad+(x-g.x0)*S,Y=y=>pad+(g.y1-y)*S,id='c'+(uid++);
 let o=`<svg width="${R(W)}" height="${R(H)}" viewBox="0 0 ${R(W)} ${R(H)}" style="display:block;margin:0 auto 6px;max-width:100%">`;
 o+=`<clipPath id="${id}"><rect x="${X(g.x0)}" y="${Y(g.y1)}" width="${X(g.x1)-X(g.x0)}" height="${Y(g.y0)-Y(g.y1)}"/></clipPath>`;
 for(let i=g.x0;i<=g.x1;i++)o+=`<line x1="${X(i)}" y1="${Y(g.y0)}" x2="${X(i)}" y2="${Y(g.y1)}" stroke="#d5dbe3" stroke-width="1"/>`;
 for(let j=g.y0;j<=g.y1;j++)o+=`<line x1="${X(g.x0)}" y1="${Y(j)}" x2="${X(g.x1)}" y2="${Y(j)}" stroke="#d5dbe3" stroke-width="1"/>`;
 if(g.axes){o+=`<line x1="${X(g.x0)}" y1="${Y(0)}" x2="${X(g.x1)+6}" y2="${Y(0)}" stroke="#333" stroke-width="1.6"/><line x1="${X(0)}" y1="${Y(g.y0)}" x2="${X(0)}" y2="${Y(g.y1)-6}" stroke="#333" stroke-width="1.6"/>`;
  if(S>=14){for(let i=g.x0;i<=g.x1;i+=2)if(i)o+=T(X(i),Y(0)+10,i,'middle',9,'#555');for(let j=g.y0;j<=g.y1;j+=2)if(j)o+=T(X(0)-7,Y(j),j,'end',9,'#555');
   o+=T(X(g.x1)+9,Y(0),'x','start',12)+T(X(0),Y(g.y1)-10,'y','middle',12)+T(X(0)-6,Y(0)+10,'O','end',9,'#555')}}
 (lines||[]).forEach(l=>{o+=`<line x1="${R(X(l.a[0]))}" y1="${R(Y(l.a[1]))}" x2="${R(X(l.b[0]))}" y2="${R(Y(l.b[1]))}" stroke="#c62828" stroke-width="1.8" stroke-dasharray="6,4" clip-path="url(#${id})"/>`;
  if(l.label)o+=T(X(l.lp?l.lp[0]:l.b[0]),Y(l.lp?l.lp[1]:l.b[1])-9,l.label,'middle',11,'#c62828')});
 (shapes||[]).forEach(s=>{o+=`<polygon points="${s.pts.map(p=>R(X(p[0]))+','+R(Y(p[1]))).join(' ')}" fill="${s.fill||'rgba(120,140,170,.3)'}" stroke="${s.stroke||'#222'}" stroke-width="1.6" stroke-linejoin="round" clip-path="url(#${id})"/>`;
  if(s.vc!==false)s.pts.forEach((p,i)=>{o+=`<circle cx="${R(X(p[0]))}" cy="${R(Y(p[1]))}" r="${S>=14?4.2:3.4}" fill="${VC[i%VC.length]}" stroke="white" stroke-width="1.2"/>`});
  if(s.label){const c=s.pts.reduce((a,p)=>[a[0]+p[0]/s.pts.length,a[1]+p[1]/s.pts.length],[0,0]);o+=T(X(c[0]),Y(c[1]),s.label,'middle',12)}});
 (dots||[]).forEach(d=>{o+=`<circle cx="${R(X(d.p[0]))}" cy="${R(Y(d.p[1]))}" r="3.5" fill="${d.fill||'#222'}"/>`+(d.label?T(X(d.p[0])+6,Y(d.p[1])-9,d.label,'start',12):'')});
 return o+'</svg>'}
const BLUE='rgba(30,110,220,.35)';
// each corner gets its own colour, on the shape and on its image, so you can see where every corner goes
const VC=['#e53935','#fb8c00','#2e7d32','#8e24aa','#00838f','#3949ab'];
const key=pts=>pts.map(p=>p.map(v=>Math.round(v*100)/100).join(',')).sort().join(' ');   // same squares, ignoring which corner is which
const inside=(g,pts)=>pts.every(p=>p[0]>=g.x0&&p[0]<=g.x1&&p[1]>=g.y0&&p[1]<=g.y1);
// pick n wrong answers that look different from the right answer, from the original and from each other, and fit on the grid
function pick(g,orig,img,cands,n){n=n||3;const seen=[key(img),key(orig)],out=[];
 for(const c of cands){const k=key(c);if(!inside(g,c)||seen.includes(k))continue;seen.push(k);out.push(c);if(out.length===n)break}
 if(out.length<n)throw new Error('Not enough different wrong answers for '+JSON.stringify(orig));return out}
// picture options: the original shape (grey) and a candidate image (blue)
function pics(g,orig,cands,lines,dots){const s=Object.assign({},g,{S:g.optS||11});return cands.map(c=>grid(s,[{pts:orig,label:'A'},{pts:c,fill:BLUE,stroke:'#1565c0'}],lines,dots))}
const num=(label,ans)=>({type:'num',label,unit:'',answer:ans,tol:0});
const choice=(options,answer,label)=>({type:'choice',label:label||'Which picture is correct? Look at each one, then choose',options,answer});
const pt=(p)=>`$(${p[0]},\\ ${p[1]})$`;
const cen=pts=>pts.reduce((a,p)=>[a[0]+p[0]/pts.length,a[1]+p[1]/pts.length],[0,0]);
// put the correct picture at position k among the distractors
const place=(right,wrong,k)=>{const L=wrong.slice();L.splice(k,0,right);return L};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
module.exports={R,T,grid,pics,num,choice,pt,cen,place,Q,BLUE,pick,key,inside};
