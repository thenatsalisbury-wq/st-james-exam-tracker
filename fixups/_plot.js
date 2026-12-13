// Shared graph drawing for upgrade generators: a squared grid with a curve and optional straight lines and points.
// g: {xmin,xmax,ymin,ymax,xstep,ystep,xminor,yminor,xlab,ylab,W,H}
// items: [{f:x=>y, from, to, color, width}] curves; [{line:[x1,y1,x2,y2], color, dash}] lines; [{pt:[x,y], label}] points
const RR=x=>Math.round(x*10)/10;
function plot(g,items){const W=g.W||300,H=g.H||240,L=46,T=14,B=34,R=22,sx=W/(g.xmax-g.xmin),sy=H/(g.ymax-g.ymin),X=x=>RR(L+(x-g.xmin)*sx),Y=y=>RR(T+(g.ymax-y)*sy);
 const near=(v,s)=>Math.abs(v/s-Math.round(v/s))<1e-6;
 let s=`<svg viewBox="0 0 ${L+W+R} ${T+H+B}" width="${L+W+R}" style="max-width:100%;display:block;margin:6px auto" font-family="Times New Roman,serif" font-size="13"><defs><clipPath id="c${g.id||0}"><rect x="${L}" y="${T}" width="${W}" height="${H}"/></clipPath></defs>`;
 for(let x=g.xmin;x<=g.xmax+1e-9;x+=g.xminor)s+=`<line x1="${X(x)}" y1="${T}" x2="${X(x)}" y2="${T+H}" stroke="${near(x,g.xstep)?'#aab4c2':'#e1e6ed'}"/>`;
 for(let y=g.ymin;y<=g.ymax+1e-9;y+=g.yminor)s+=`<line x1="${L}" y1="${Y(y)}" x2="${L+W}" y2="${Y(y)}" stroke="${near(y,g.ystep)?'#aab4c2':'#e1e6ed'}"/>`;
 const ax=g.ymin<=0&&g.ymax>=0?Y(0):T+H, ay=g.xmin<=0&&g.xmax>=0?X(0):L;
 s+=`<line x1="${L}" y1="${ax}" x2="${L+W+12}" y2="${ax}" stroke="#111" stroke-width="1.6"/><line x1="${ay}" y1="${T+H}" x2="${ay}" y2="${T-8}" stroke="#111" stroke-width="1.6"/>`;
 s+=`<polygon points="${L+W+16},${ax} ${L+W+8},${ax-4} ${L+W+8},${ax+4}" fill="#111"/><polygon points="${ay},${T-12} ${ay-4},${T-4} ${ay+4},${T-4}" fill="#111"/>`;
 for(let x=g.xmin;x<=g.xmax+1e-9;x+=g.xstep){const v=+x.toFixed(4);if(v===0&&ay!==L)continue;s+=`<text x="${X(x)}" y="${ax+15}" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="3">${v<0?'−'+(-v):v}</text>`}
 for(let y=g.ymin;y<=g.ymax+1e-9;y+=g.ystep){const v=+y.toFixed(4);if(v===0&&ax!==T+H)continue;s+=`<text x="${ay-5}" y="${Y(y)+4}" text-anchor="end" paint-order="stroke" stroke="#fff" stroke-width="3">${v<0?'−'+(-v):v}</text>`}
 if(ay!==L&&ax!==T+H)s+=`<text x="${ay-5}" y="${ax+15}" text-anchor="end" font-style="italic">O</text>`;
 s+=`<text x="${L+W+14}" y="${ax-7}" font-style="italic">${g.xlab??'x'}</text><text x="${ay+7}" y="${T-2}" font-style="italic">${g.ylab??'y'}</text>`;
 if(g.xtitle)s+=`<text x="${L+W/2}" y="${T+H+30}" text-anchor="middle" font-size="13">${g.xtitle}</text>`;
 if(g.ytitle)s+=`<text transform="translate(12 ${T+H/2}) rotate(-90)" text-anchor="middle" font-size="13">${g.ytitle}</text>`;
 s+=`<g clip-path="url(#c${g.id||0})">`;
 (items||[]).forEach(it=>{
  if(it.f){const a=it.from??g.xmin,b=it.to??g.xmax,n=240,span=g.ymax-g.ymin;let d='',pen=false;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=it.f(x);if(!isFinite(y)||y>g.ymax+span||y<g.ymin-span){pen=false;continue}d+=(pen?'L':'M')+X(x)+' '+Y(y);pen=true}s+=`<path d="${d}" fill="none" stroke="${it.color||'#111'}" stroke-width="${it.width||1.8}"/>`}
  if(it.line){const [x1,y1,x2,y2]=it.line;s+=`<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="${it.color||'#1565c0'}" stroke-width="${it.width||2}"${it.dash?' stroke-dasharray="5 4"':''}/>`}
 });
 s+='</g>';
 (items||[]).forEach(it=>{if(it.pt){s+=`<circle cx="${X(it.pt[0])}" cy="${Y(it.pt[1])}" r="3.6" fill="${it.color||'#c62828'}"/>`+(it.label?`<text x="${X(it.pt[0])+6}" y="${Y(it.pt[1])-6}" font-size="13" fill="${it.color||'#c62828'}" paint-order="stroke" stroke="#fff" stroke-width="3">${it.label}</text>`:'')}});
 return s+'</svg>'}
module.exports={plot};
