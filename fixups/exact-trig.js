// Quick upgrade (2 sets): exact trig values. One practice set for Paper 1F Q27 (sin 30°) and Paper 1H Q9a (cos 60°); each paper keeps its own exam question.
// node exact-trig.js  -> writes exam1-q27-exact-trig.json and exam4-q9a-exact-trig.json
const fs=require('fs');
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
// the two special triangles, drawn simply
function tri(kind){const s=`<svg viewBox="0 0 230 150" width="230" style="max-width:100%;display:block;margin:6px auto" font-family="Times New Roman,serif" font-size="15">`;
 if(kind==='30')return s+`<polygon points="30,130 200,130 200,32" fill="#f3f7fc" stroke="#1f2a44" stroke-width="1.8"/><path d="M190 130 V120 H200" fill="none" stroke="#1f2a44"/><text x="58" y="124">30°</text><text x="178" y="52">60°</text><text x="112" y="146" text-anchor="middle">√3</text><text x="210" y="86">1</text><text x="100" y="72" text-anchor="end">2</text></svg>`;
 return s+`<polygon points="40,130 170,130 170,20" fill="#f3f7fc" stroke="#1f2a44" stroke-width="1.8"/><path d="M160 130 V120 H170" fill="none" stroke="#1f2a44"/><text x="66" y="124">45°</text><text x="148" y="44">45°</text><text x="105" y="146" text-anchor="middle">1</text><text x="180" y="80">1</text><text x="96" y="70" text-anchor="end">√2</text></svg>`}
const T={sin:{0:'0',30:'\\frac{1}{2}',45:'\\frac{\\sqrt{2}}{2}',60:'\\frac{\\sqrt{3}}{2}',90:'1'},cos:{0:'1',30:'\\frac{\\sqrt{3}}{2}',45:'\\frac{\\sqrt{2}}{2}',60:'\\frac{1}{2}',90:'0'},tan:{0:'0',30:'\\frac{1}{\\sqrt{3}}',45:'1',60:'\\sqrt{3}'}};
const V={sin:{0:0,30:0.5,90:1},cos:{0:1,60:0.5,90:0},tan:{0:0,45:1}};
const why={sin:'opposite over hypotenuse',cos:'adjacent over hypotenuse',tan:'opposite over adjacent'};
const S1='Exact values from the special triangles',S2='Exact values without the triangles';
// numeric answer where the value is a whole number or a half, otherwise pick from four exact values (one is right)
function item(set,pos,fn,ang,showTri,cp){const t=T[fn][ang],q=`Write down the exact value of $\\${fn} ${ang}°$`+(showTri?tri(ang===45?'45':'30'):''),
  w=`$\\${fn}$ is ${why[fn]}`+(showTri?'':' in the special triangle:'+tri(ang===45?'45':'30'))+`<br>$\\${fn} ${ang}°=\\mathbf{${t}}$`;
 if(V[fn]&&V[fn][ang]!==undefined)return Q(set,pos,q,[num(`$\\${fn} ${ang}°$ =`,V[fn][ang])],[['B','B1',`$${t}$`,'oe']],1,w);
 const others=['\\frac{1}{2}','\\frac{\\sqrt{3}}{2}','\\frac{\\sqrt{2}}{2}','\\sqrt{3}','\\frac{1}{\\sqrt{3}}'].filter(x=>x!==t).slice(0,3);
 return Q(set,pos,q,[ch('Choose one',[`$${t}$`,...others.map(x=>`$${x}$`)],cp)],[['B','B1',`$${t}$`,'oe']],1,w)}
const qsFor=(A)=>{const qs=[...A[0].map((x,i)=>item(S1,i+1,x[0],x[1],true,x[2])),...A[1].map((x,i)=>item(S2,i+1,x[0],x[1],false,x[2]))];qs.forEach((q,k)=>q.num=k+1);return qs};
const qsF=qsFor([[['cos',60,0],['tan',45,0],['cos',30,2]],[['sin',60,1],['cos',0,0],['tan',60,3]]]);
const qsH=qsFor([[['sin',30,0],['tan',45,0],['cos',30,2]],[['sin',60,1],['cos',0,0],['tan',60,3]]]);
const shadowQs=qsFor([[['cos',60,0],['sin',45,1],['tan',30,0]],[['cos',45,2],['sin',90,0],['sin',60,1]]]);
const base=qs=>({title:'Exact trig values',format:'sets3',sets:[S1,S2],qs});
const mk=(fn,ang,sfn,sang)=>({exam:{parts:[num(`$\\${fn} ${ang}°$ =`,0.5)],marks:1,ms:[['B','B1','$0.5$','oe eg $\\frac{1}{2}$']],workedAnswer:`$\\${fn}$ is ${why[fn]}:`+tri('30')+`$\\${fn} ${ang}°=\\mathbf{\\frac{1}{2}}$`},
 shadow:{qs:shadowQs,exam:{question:`Write down the value of $\\${sfn} ${sang}°$`,parts:[num(`$\\${sfn} ${sang}°$ =`,V[sfn][sang])],marks:1,workedAnswer:`$\\${sfn} ${sang}°=\\mathbf{${T[sfn][sang]}}$`}}});
fs.writeFileSync(__dirname+'/exam1-q27-exact-trig.json',JSON.stringify(Object.assign({},base(qsF),mk('sin',30,'cos',60))));
fs.writeFileSync(__dirname+'/exam4-q9a-exact-trig.json',JSON.stringify(Object.assign({},base(qsH),mk('cos',60,'sin',30))));
console.log('written');
