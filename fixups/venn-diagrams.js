// Upgrade: Paper 2F Q18b, Venn diagrams and set notation. node venn-diagrams.js > exam2-q18b-venn.json
const R=x=>Math.round(x*10)/10;
const g=(a,b)=>b?g(b,a%b):a;
const fr=(n,d)=>{const k=g(n,d)||1;return (n/k)+'/'+(d/k)};
const tx=(n,d)=>`\\dfrac{${n}}{${d}}`;
const T=(x,y,t,sz,fill,font)=>`<text x="${R(x)}" y="${R(y)}" text-anchor="middle" dominant-baseline="middle" font-family="${font||'Times New Roman,serif'}" font-size="${sz||15}" fill="${fill||'#111'}">${t}</text>`;
// Venn diagram: numbers only in A, in both, only in B, outside both
function venn(a,ab,b,out){const W=300,H=200;let o=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;margin:0 auto 6px;max-width:100%"><rect x="4" y="4" width="${W-8}" height="${H-8}" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
 o+=`<circle cx="112" cy="92" r="66" fill="rgba(120,150,200,.10)" stroke="#111" stroke-width="1.6"/><circle cx="188" cy="92" r="66" fill="rgba(120,150,200,.10)" stroke="#111" stroke-width="1.6"/>`;
 o+=T(20,20,'ℰ',17,'#111','Georgia,serif')+T(64,36,'<tspan font-style="italic">A</tspan>',15)+T(236,36,'<tspan font-style="italic">B</tspan>',15);
 const place=(list,cx,cy,cols,dx,dy)=>list.map((n,i)=>T(cx+((i%cols)-(Math.min(cols,list.length)-1)/2)*dx,cy+(Math.floor(i/cols)-(Math.ceil(list.length/cols)-1)/2)*dy,n)).join('');
 o+=place(a,82,92,2,24,26)+place(ab,150,92,1,0,24)+place(b,218,92,2,24,26)+place(out,150,180,8,28,0);
 return o+'</svg>'}
const frac=(n,d)=>({type:'frac',label:'Probability',unit:'',answer:fr(n,d)});
const num=(label,ans)=>({type:'num',label,unit:'',answer:ans,tol:0});
const ch=(options,answer)=>({type:'choice',label:'Look at each answer, then choose one',options,answer});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const S1='Reading a Venn diagram',S2='What the symbols mean',S3='Counting with set notation',S4='Probability from a Venn diagram',S5='Probability with set notation';
const R1={A:'in $A$',B:'in $B$',AB:'in $A\\cap B$',AuB:'in $A\\cup B$',Ac:"in $A'$",Bc:"in $B'$",E:'in $\\mathscr{E}$',AcB:"in $A'\\cap B$"};
const count=(V,key)=>{const [a,ab,b,out]=V.map(x=>x.length);return {A:a+ab,B:b+ab,AB:ab,AuB:a+ab+b,Ac:b+out,Bc:a+out,E:a+ab+b+out,AcB:b}[key]};
const why={A:'everything inside circle $A$, including the overlap',B:'everything inside circle $B$, including the overlap',AB:'only the overlap (in both)',AuB:'everything inside either circle',Ac:'everything not inside circle $A$ (including outside both circles)',Bc:'everything not inside circle $B$',E:'every number in the rectangle',AcB:'in $B$ but not in $A$'};
function build(D){const qs=[];
 D[0].forEach(([V,key],k)=>{const n=count(V,key);qs.push(Q(S1,k+1,venn(...V)+`How many numbers are ${R1[key]}?`,[num('',n)],[['B','B1',`$${n}$`,'']],1,`${R1[key].replace('in ','')} means ${why[key]}<br>Count them: $\\mathbf{${n}}$`))});
 D[1].forEach(([sym,opts,ans],k)=>qs.push(Q(S2,k+1,`What does $${sym}$ mean?`,[ch(opts,ans)],[['B','B1',opts[ans],'']],1,`$${sym}$ means <b>${opts[ans]}</b>`)));
 D[2].forEach(([V,key],k)=>{const n=count(V,key);qs.push(Q(S3,k+1,venn(...V)+`How many numbers are ${R1[key]}?`,[num('',n)],[['B','B1',`$${n}$`,'']],1,`${R1[key].replace('in ','')} means ${why[key]}<br>$\\mathbf{${n}}$ numbers`))});
 D[3].forEach(([V,key],k)=>{const n=count(V,key),t=count(V,'E');qs.push(Q(S4,k+1,venn(...V)+`A number is chosen at random from $\\mathscr{E}$<br>Find the probability that the number is ${R1[key]}.`,[frac(n,t)],[['M','M1',`for $\\dfrac{a}{${t}}$ or $\\dfrac{${n}}{b}$`,''],['A','A1',`$${tx(n,t)}$`,'oe']],2,
  `There are $${t}$ numbers in $\\mathscr{E}$ and $${n}$ of them are ${R1[key]}<br>P $=\\mathbf{${tx(n,t)}}$`))});
 D[4].forEach(([V,key],k)=>{const n=count(V,key),t=count(V,'E');qs.push(Q(S5,k+1,venn(...V)+`A number is chosen at random from the universal set $\\mathscr{E}$<br>Find the probability that the number is ${R1[key]}.`,[frac(n,t)],[['M','M1',`for $\\dfrac{a}{${t}}$ or $\\dfrac{${n}}{b}$`,''],['A','A1',`$${tx(n,t)}$`,'oe']],2,
  `${R1[key].replace('in ','')}: ${why[key]}, that is $${n}$ numbers<br>Out of $${t}$: $\\mathbf{${tx(n,t)}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const v1=[[1,3,5],[7,9],[2,4,6,8],[10,11]],v2=[[2,6],[4,8,12],[3,9,15],[1,5,7,10]],v3=[[5,10,20],[15],[3,6,9,12],[1,2,4,7,8]];
const SYM=[['A\\cap B',['in $A$ and in $B$ (the overlap)','in $A$ or in $B$ (or both)','not in $A$','in $A$ but not in $B$'],0],
 ['A\\cup B',['in $A$ and in $B$ (the overlap)','not in $A$ or $B$','in $A$ or in $B$ (or both)','only in $B$'],2],
 ["A'",['in $A$','not in $A$','in $A$ and $B$','in $B$ only'],1]];
const qs=build([[[v1,'A'],[v1,'AB'],[v1,'E']],SYM,[[v2,'AuB'],[v2,'Ac'],[v2,'Bc']],[[v1,'A'],[v1,'AB'],[v3,'B']],[[v3,'Ac'],[v2,'AuB'],[v1,'AcB']]]);
const exam={parts:[{type:'choice',label:'(a) Which numbers are in the set $A\\cup B$?',options:['$1, 2, 4, 6, 8, 9, 10, 12, 14$','$4$','$1, 4, 9$','$2, 4, 6, 8, 10, 12, 14$'],answer:0},Object.assign(frac(11,14),{label:'(b) Probability'})],marks:3,ms:[['B','B1','(a) $1, 2, 4, 6, 8, 9, 10, 12, 14$','any order'],['M','M1','for $\\dfrac{a}{14}$ or $\\dfrac{11}{b}$','$a<14$, $b>11$'],['A','A1','$\\dfrac{11}{14}$','oe']],
 workedAnswer:"(a) $A\\cup B$ is everything inside either circle: $\\mathbf{1, 9, 4, 2, 6, 8, 10, 14, 12}$<br>(b) $A'$ is everything not in circle $A$: $2, 6, 8, 10, 12, 14$ and $3, 5, 7, 11, 13$, so $11$ numbers<br>There are $14$ numbers in $\\mathscr{E}$, so P $=\\mathbf{\\dfrac{11}{14}}$"};
const w1=[[2,4],[6,8,10],[3,9],[1,5,7,11]],w2=[[1,4],[9,16],[3,5,7],[2,6,8]],w3=[[12,18],[6],[2,4,8,10],[1,3,5,7,9,11]];
const SYMs=[['A\\cup B',['in $A$ or in $B$ (or both)','in $A$ and in $B$ (the overlap)','not in $B$','only in $A$'],0],
 ["B'",['in $B$','in $A$ and $B$','not in $B$','in $A$ only'],2],
 ['A\\cap B',['not in $A$','in $A$ or in $B$ (or both)','in $A$ but not $B$','in $A$ and in $B$ (the overlap)'],3]];
const shadowQs=build([[[w1,'B'],[w1,'AB'],[w1,'E']],SYMs,[[w2,'AuB'],[w2,'Bc'],[w2,'Ac']],[[w1,'B'],[w1,'AB'],[w3,'A']],[[w3,'Bc'],[w2,'AuB'],[w1,'AcB']]]);
const shadowExam={question:'Here is a Venn diagram.'+venn([3,6,9],[12],[2,4,8,10],[1,5,7,11])+"A number is chosen at random from the universal set $\\mathscr{E}$<br>(a) Which numbers are in the set $A\\cup B$?<br>(b) Find the probability that the number is in the set $A'$",parts:[{type:'choice',label:'(a) Which numbers are in the set $A\\cup B$?',options:['$2, 4, 3, 6, 8, 9, 10, 12$','$12$','$3, 6, 9, 12$','$1, 5, 7, 11$'],answer:0},Object.assign(frac(8,12),{label:'(b) Probability'})],marks:3,
 workedAnswer:"(a) Inside either circle: $\\mathbf{3, 6, 9, 12, 2, 4, 8, 10}$<br>(b) Not in $A$: $2,4,8,10$ and $1,5,7,11$, so $8$ of the $12$ numbers<br>P $=\\mathbf{\\dfrac{8}{12}}=\\dfrac23$"};
process.stdout.write(JSON.stringify({also:['18a'],title:'Venn diagrams',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
