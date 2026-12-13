// Upgrade: Paper 2F Q19a+b / 2H Q1a+b, LCM and HCF. node lcm-hcf.js > exam2-q19a-lcm-hcf.json
const num=(label,a)=>({type:'num',label,unit:'',answer:a,tol:0});
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const pf=n=>{const r=[];for(let p=2;n>1;p++)while(n%p===0){r.push(p);n/=p}return r};
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a/gcd(a,b)*b;
// prime factors as a product with powers, eg 2^2 x 3 x 5
const pow=L=>{const c={};L.forEach(p=>c[p]=(c[p]||0)+1);return Object.keys(c).map(Number).sort((a,b)=>a-b).map(p=>c[p]>1?`${p}^{${c[p]}}`:String(p)).join('\\times ')};
const plain=L=>L.join('\\times ');
// shared and leftover prime factors of a and b
function split(a,b){const A=pf(a),B=pf(b).slice(),both=[],onlyA=[];A.forEach(p=>{const i=B.indexOf(p);if(i>=0){both.push(p);B.splice(i,1)}else onlyA.push(p)});return {both,onlyA,onlyB:B}}
// Venn diagram of prime factors
function venn(a,b){const {both,onlyA,onlyB}=split(a,b);
 const col=(L,cx)=>L.map((p,i)=>`<text x="${cx+(L.length>2?(i%2?14:-14):0)}" y="${92+(L.length>2?Math.floor(i/2)*26-13*Math.floor((L.length-1)/2):(i-(L.length-1)/2)*26)}" text-anchor="middle">${p}</text>`).join('');
 return `<svg viewBox="0 0 300 170" width="300" style="max-width:100%;display:block;margin:6px auto" font-family="Times New Roman,serif" font-size="19">`+
  `<circle cx="112" cy="88" r="70" fill="#e3f2fd" fill-opacity=".6" stroke="#1f2a44" stroke-width="1.8"/><circle cx="188" cy="88" r="70" fill="#fff3e0" fill-opacity=".6" stroke="#1f2a44" stroke-width="1.8"/>`+
  `<text x="70" y="20" text-anchor="middle" font-weight="bold">${a}</text><text x="230" y="20" text-anchor="middle" font-weight="bold">${b}</text>`+
  col(onlyA,78)+col(both,150)+col(onlyB,222)+'</svg>'}
// factor tree, always splitting off the smallest prime
function tree2(n){const P=pf(n);let s='',v=n,x=40,y=22;
 for(let i=0;i<P.length-1;i++){const p=P[i],nx=x+40,ny=y+44;s+=`<text x="${x}" y="${y}" text-anchor="middle">${v}</text><line x1="${x-5}" y1="${y+6}" x2="${x-20}" y2="${ny-18}" stroke="#333"/><line x1="${x+5}" y1="${y+6}" x2="${nx-5}" y2="${ny-18}" stroke="#333"/><circle cx="${x-24}" cy="${ny-6}" r="13" fill="#e8f5e9" stroke="#2e7d32"/><text x="${x-24}" y="${ny}" text-anchor="middle">${p}</text>`;v/=p;x=nx;y=ny}
 s+=`<circle cx="${x}" cy="${y-6}" r="13" fill="#e8f5e9" stroke="#2e7d32"/><text x="${x}" y="${y}" text-anchor="middle">${v}</text>`;
 const W=x+30,H=y+16;return `<svg viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%;display:block;margin:6px auto" font-family="Times New Roman,serif" font-size="17">${s}</svg>`}
const S1='LCM and HCF of small numbers',S2='Products of prime factors',S3='HCF from a Venn diagram',S4='LCM from a Venn diagram',S5='Exam-style: LCM and HCF';
const listM=(a,k)=>Array.from({length:k},(_,i)=>a*(i+1)).join(',\\ ');
const facs=n=>{const r=[];for(let i=1;i<=n;i++)if(n%i===0)r.push(i);return r.join(',\\ ')};
const lcmWork=(a,b)=>{const L=lcm(a,b);return `Multiples of $${a}$: $${listM(a,L/a)}$<br>Multiples of $${b}$: $${listM(b,L/b)}$<br>The first one in both lists: $\\mathbf{${L}}$`};
const hcfWork=(a,b)=>`Factors of $${a}$: $${facs(a)}$<br>Factors of $${b}$: $${facs(b)}$<br>The biggest one in both lists: $\\mathbf{${gcd(a,b)}}$`;
const vennHcf=(a,b)=>{const s=split(a,b);return `The HCF is the product of the numbers in the <b>middle</b> (the shared prime factors):<br>$${plain(s.both)}=\\mathbf{${gcd(a,b)}}$`};
const vennLcm=(a,b)=>{const s=split(a,b);return `The LCM is the product of <b>all</b> the numbers in the diagram:<br>$${plain(s.onlyA.concat(s.both,s.onlyB))}=\\mathbf{${lcm(a,b)}}$`};
const lcmMs=(a,b)=>[['M','M1',`for at least $3$ multiples of both $${a}$ and $${b}$`,`or prime factors $${plain(pf(a))}$ and $${plain(pf(b))}$`],['A','A1',`$${lcm(a,b)}$`,'cao']];
const hcfMs=(a,b)=>[['M','M1',`for at least $2$ factors of both $${a}$ and $${b}$ (not $1$)`,`or prime factors $${plain(pf(a))}$ and $${plain(pf(b))}$`],['A','A1',`$${gcd(a,b)}$`,'cao']];
function build(D){const qs=[];
 D[0].forEach(([k,a,b],i)=>qs.push(Q(S1,i+1,`Find the ${k==='L'?'lowest common multiple (LCM)':'highest common factor (HCF)'} of $${a}$ and $${b}$`,[num(k==='L'?'LCM':'HCF',k==='L'?lcm(a,b):gcd(a,b))],k==='L'?lcmMs(a,b):hcfMs(a,b),2,k==='L'?lcmWork(a,b):hcfWork(a,b))));
 D[1].forEach(([n,w,pos],i)=>{const P=pf(n),right=`$${pow(P)}$`;
  w.forEach(x=>{const fs=x.split('\\times ').map(t=>{const m=t.match(/^(\d+)(?:\^\{(\d+)\})?$/);return [+m[1],+(m[2]||1)]});
   if(fs.every(([b])=>pf(b).length===1)&&fs.reduce((v,[b,e])=>v*Math.pow(b,e),1)===n)throw new Error('two right answers for '+n+': '+x)});
  qs.push(Q(S2,i+1,`Write $${n}$ as a product of its prime factors.`,[ch('Choose one',[right,...w.map(x=>`$${x}$`)],pos)],[['M','M1','for a correct method, eg a factor tree with at most one error',''],['A','A1',right,'oe eg $'+plain(P)+'$']],2,
   `Keep splitting off primes:`+tree2(n)+`$${n}=${plain(P)}=\\mathbf{${pow(P)}}$`))});
 D[2].forEach(([a,b],i)=>{const s=split(a,b);qs.push(Q(S3,i+1,`The Venn diagram shows the prime factors of $${a}$ and $${b}$`+venn(a,b)+`Find the highest common factor (HCF) of $${a}$ and $${b}$`,[num('HCF',gcd(a,b))],[['M','M1','for the product of the shared prime factors',`$${plain(s.both)}$`],['A','A1',`$${gcd(a,b)}$`,'cao']],2,vennHcf(a,b)))});
 D[3].forEach(([a,b],i)=>{const s=split(a,b);qs.push(Q(S4,i+1,`The Venn diagram shows the prime factors of $${a}$ and $${b}$`+venn(a,b)+`Find the lowest common multiple (LCM) of $${a}$ and $${b}$`,[num('LCM',lcm(a,b))],[['M','M1','for the product of all the prime factors in the diagram',`$${plain(s.onlyA.concat(s.both,s.onlyB))}$`],['A','A1',`$${lcm(a,b)}$`,'cao']],2,vennLcm(a,b)))});
 D[4].forEach(([a,b,c,d],i)=>qs.push(Q(S5,i+1,`(a) Find the lowest common multiple (LCM) of $${a}$ and $${b}$<br>(b) Find the highest common factor (HCF) of $${c}$ and $${d}$`,[num('(a) LCM',lcm(a,b)),num('(b) HCF',gcd(c,d))],
  lcmMs(a,b).map(r=>[r[0],r[1],'(a) '+r[2],r[3]]).concat(hcfMs(c,d).map(r=>[r[0],r[1],'(b) '+r[2],r[3]])),4,
  `(a) $${a}=${plain(pf(a))}$, $${b}=${plain(pf(b))}$`+venn(a,b)+vennLcm(a,b)+`<br>(b) $${c}=${plain(pf(c))}$, $${d}=${plain(pf(d))}$`+venn(c,d)+vennHcf(c,d))));
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([
 [['L',4,6],['H',12,18],['L',6,8]],
 [[60,['2\\times 3\\times 10','4\\times 3\\times 5','2\\times 3^{2}\\times 5'],0],[84,['2\\times 6\\times 7','2^{2}\\times 21','2\\times 3\\times 7'],2],[90,['2\\times 3\\times 15','2\\times 3\\times 5','9\\times 10'],1]],
 [[36,60],[40,56],[42,70]],
 [[36,60],[40,56],[18,42]],
 [[15,35,72,120],[16,28,84,126],[18,30,60,150]]]);
const exam={parts:[num('(a) LCM',228),num('(b) HCF',22)],marks:4,
 ms:[['M','M1','(a) for at least $3$ multiples of both $12$ and $38$','or prime factors $2,2,3$ and $2,19$'],['A','A1','(a) $228$','cao'],['M','M1','(b) for at least $2$ factors of both $88$ and $198$ (not $1$)','or prime factors $2,2,2,11$ and $2,3,3,11$'],['A','A1','(b) $22$','cao']],
 workedAnswer:`(a) $12=2\\times2\\times3$, $38=2\\times19$`+venn(12,38)+vennLcm(12,38)+`<br>(b) $88=2\\times2\\times2\\times11$, $198=2\\times3\\times3\\times11$`+venn(88,198)+vennHcf(88,198)};
const shadowQs=build([
 [['L',6,9],['H',16,24],['L',4,10]],
 [[72,['2\\times 4\\times 9','2^{2}\\times 3^{3}','2^{3}\\times 9'],1],[63,['7\\times 9','3\\times 21','3^{3}\\times 7'],1],[100,['4\\times 25','2\\times 5\\times 10','2^{2}\\times 5^{3}'],0]],
 [[48,72],[30,75],[70,98]],
 [[48,72],[30,75],[20,36]],
 [[14,21,60,84],[12,20,90,135],[24,40,56,98]]]);
const shadowExam={question:'(a) Find the lowest common multiple (LCM) of $14$ and $34$<br>(b) Find the highest common factor (HCF) of $66$ and $165$',
 parts:[num('(a) LCM',lcm(14,34)),num('(b) HCF',gcd(66,165))],marks:4,workedAnswer:`(a)`+venn(14,34)+vennLcm(14,34)+`<br>(b)`+venn(66,165)+vennHcf(66,165)};
process.stdout.write(JSON.stringify({also:['19b'],title:'LCM and HCF',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
