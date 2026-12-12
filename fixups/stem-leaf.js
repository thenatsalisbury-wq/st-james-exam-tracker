// Upgrade: Paper 3F Q14, reading and checking stem-and-leaf diagrams. node stem-leaf.js > exam3-q14-stem-leaf.json
const num=(label,a,unit)=>({type:'num',label,unit:unit||'',answer:a,tol:0});
// options: the first one is right; it is moved to position pos so the right answer is not always first
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
// rows: [[stem,[leaves]]]; key: text or '' for no key
function sl(rows,key){let h='<div style="display:flex;flex-wrap:wrap;gap:18px;align-items:flex-start;justify-content:center;margin:8px 0"><table style="border-collapse:collapse;font-family:Times New Roman,serif;font-size:17px">';
 rows.forEach(([s,L],i)=>{h+=`<tr${i<rows.length-1?' style="border-bottom:1px solid #444"':''}><td style="padding:3px 10px 3px 4px;border-right:1.5px solid #222;text-align:right">${s}</td>${L.map(l=>`<td style="padding:3px 8px">${l}</td>`).join('')}</tr>`});
 h+='</table>'+(key?`<div style="border:1.5px solid #333;padding:6px 10px;font-size:15px">Key: ${key}</div>`:'')+'</div>';return h}
const rowsOf=data=>{const m={};data.forEach(v=>{const s=Math.floor(v/10);(m[s]=m[s]||[]).push(v%10)});return Object.keys(m).map(Number).sort((a,b)=>a-b).map(s=>[s,m[s].sort((a,b)=>a-b)])};
const listOf=(data,unit)=>`<div style="text-align:center;letter-spacing:.5px;margin:4px 0">${data.map(v=>`$${v}$`).join('&nbsp;&nbsp;&nbsp; ')}</div>`;
const median=d=>{const s=d.slice().sort((a,b)=>a-b),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2};
const mode=d=>{const c={};d.forEach(v=>c[v]=(c[v]||0)+1);return +Object.keys(c).sort((a,b)=>c[b]-c[a])[0]};
const S1='Reading a stem-and-leaf diagram',S2='Averages and range',S3='Spot the mistake',S4='Reading the key',S5='Exam-style: two things wrong';
function build(D){const qs=[];
 // set 1: one diagram, three questions
 const [d1,k1,u1,what1,ask]=D[0];const r1=rowsOf(d1);
 qs.push(Q(S1,1,`The stem-and-leaf diagram shows the ${what1}.`+sl(r1,k1)+`How many ${ask} are there?`,[num('',d1.length)],[['B','B1',`$${d1.length}$`,'']],1,`Count the leaves: ${r1.map(r=>r[1].length).join(' + ')} $=\\mathbf{${d1.length}}$`));
 qs.push(Q(S1,2,`The stem-and-leaf diagram shows the ${what1}.`+sl(r1,k1)+`Write down the largest value.`,[num('',Math.max(...d1),u1)],[['B','B1',`$${Math.max(...d1)}$`,'']],1,`The last leaf on the bottom row: stem $${r1[r1.length-1][0]}$, leaf $${r1[r1.length-1][1].slice(-1)}$<br>That is $\\mathbf{${Math.max(...d1)}}$ ${u1}`));
 const pick=d1[Math.floor(d1.length/2)];
 qs.push(Q(S1,3,`The stem-and-leaf diagram shows the ${what1}.`+sl(r1,k1)+`What value does $${Math.floor(pick/10)}\\,|\\,${pick%10}$ represent?`,[num('',pick,u1)],[['B','B1',`$${pick}$`,'']],1,`Use the key: stem $${Math.floor(pick/10)}$ is the tens, leaf $${pick%10}$ is the ones<br>$${Math.floor(pick/10)}\\,|\\,${pick%10}$ represents $\\mathbf{${pick}}$ ${u1}`));
 // set 2: mode, median, range
 const [d2,k2,u2,what2]=D[1],r2=rowsOf(d2),s2=d2.slice().sort((a,b)=>a-b),n2=d2.length,mo=mode(d2),me=median(d2),ra=s2[n2-1]-s2[0];
 qs.push(Q(S2,1,`The stem-and-leaf diagram shows the ${what2}.`+sl(r2,k2)+`Write down the mode.`,[num('',mo,u2)],[['B','B1',`$${mo}$`,'']],1,`The mode is the value that appears most often: $\\mathbf{${mo}}$ ${u2}`));
 qs.push(Q(S2,2,`The stem-and-leaf diagram shows the ${what2}.`+sl(r2,k2)+`Work out the median.`,[num('',me,u2)],[['M','M1',`for the $${(n2+1)/2}$th value`,''],['A','A1',`$${me}$`,'']],2,`There are $${n2}$ values, so the median is the $\\frac{${n2}+1}{2}=${(n2+1)/2}$th value<br>Count along the leaves: $\\mathbf{${me}}$ ${u2}`));
 qs.push(Q(S2,3,`The stem-and-leaf diagram shows the ${what2}.`+sl(r2,k2)+`Work out the range.`,[num('',ra,u2)],[['M','M1',`for $${s2[n2-1]}-${s2[0]}$`,''],['A','A1',`$${ra}$`,'']],2,`Range $=$ largest $-$ smallest<br>$${s2[n2-1]}-${s2[0]}=\\mathbf{${ra}}$ ${u2}`));
 // set 3: one mistake each
 D[2].forEach(([data,rows,key,what,opts,pos,why],k)=>qs.push(Q(S3,k+1,`Here are the ${what}.`+listOf(data)+`This stem-and-leaf diagram is meant to show the information.`+sl(rows,key)+`What is wrong with the diagram?`,[ch('What is wrong?',opts,pos)],[['B','B1',opts[0],'']],1,why)));
 // set 4: keys
 D[3].forEach(([kind,data,key,what,a,extra],k)=>{const rows=kind==='dec'?rowsOf(data.map(v=>Math.round(v*10))):rowsOf(data);
  if(kind==='dec')qs.push(Q(S4,k+1,`The stem-and-leaf diagram shows the ${what}.`+sl(rows,key)+`Write down the smallest value.`,[num('',a,extra)],[['B','B1',`$${a}$`,'']],1,`The key shows ${key}, so the stem is the units and the leaf is the tenths<br>Smallest: $${rows[0][0]}\\,|\\,${rows[0][1][0]}$ represents $\\mathbf{${a}}$ ${extra}`));
  else if(kind==='read')qs.push(Q(S4,k+1,`The stem-and-leaf diagram shows the ${what}.`+sl(rows,key)+`Write down the value shown by $${extra}$`,[num('',a)],[['B','B1',`$${a}$`,'']],1,`Use the key in the same way: $${extra}$ represents $\\mathbf{${a}}$`));
  else qs.push(Q(S4,k+1,`The stem-and-leaf diagram shows the ${what}.`+sl(rows,key)+`What is wrong with the key?`,[ch('What is wrong?',a,extra)],[['B','B1',a[0],'']],1,`The diagram shows the ${what}, so the key must give the right units<br><b>${a[0]}</b>`))});
 // set 5: two mistakes
 D[4].forEach(([data,rows,key,what,o1,p1,o2,p2,why],k)=>qs.push(Q(S5,k+1,`Here are the ${what}.`+listOf(data)+`Sam drew this stem-and-leaf diagram to show the information.`+sl(rows,key)+`Write down <b>two</b> things that are wrong with the diagram.`,
  [ch('(1) What is wrong with the leaves?',o1,p1),ch('(2) What else is wrong?',o2,p2)],[['B','B1',o1[0],''],['B','B1',o2[0],'']],2,why)));
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([
 [[12,15,18,21,21,24,27,30,33,36,36,36,41,45],'$2\\,|\\,4$ represents $24$ kg','kg','weights, in kg, of some parcels','parcels'],
 [[8,13,15,15,15,19,22,24,26,31,33],'$1\\,|\\,5$ represents $15$ minutes','minutes','times, in minutes, some students took to get to school'],
 [[[23,27,31,35,38,42,44,49],[[2,[3,7]],[3,[5,1,8]],[4,[2,4,9]]],'$2\\,|\\,3$ represents $23$ cm','lengths, in cm, of some ribbons',['The leaves in the 3 row are not in order','There is no key','A value is missing','The stems are in the wrong order'],2,'The leaves in each row must go from smallest to largest. The 3 row shows $5,\\ 1,\\ 8$ but should be <b>$1,\\ 5,\\ 8$</b>'],
  [[11,14,16,20,25,25,29,33,37],[[1,[1,4,6]],[2,[0,5,9]],[3,[3,7]]],'$1\\,|\\,1$ represents $11$ marks','test marks of some students',['A value is missing from the 2 row','The leaves in the 2 row are not in order','There is no key','The key is wrong'],0,'There are $9$ marks but only $8$ leaves. $25$ appears twice, so the 2 row should be <b>$0,\\ 5,\\ 5,\\ 9$</b>'],
  [[52,56,61,63,63,68,70,74],[[5,[2,6]],[6,[1,3,3,8]],[7,[0,4]]],'','heights, in cm, of some plants',['There is no key','A value is missing','The leaves are not in order','There should be a stem of 8'],3,'Every leaf is there and in order, but <b>there is no key</b> to say what $5\\,|\\,2$ means']],
 [['dec',[1.3,1.8,2.2,2.6,2.6,3.1,3.5,4.0],'$2\\,|\\,6$ represents $2.6$ cm','lengths, in cm, of some worms',1.3,'cm'],
  ['read',[53,58,61,64,64,67,70,72],'$5\\,|\\,3$ represents $53$ g','masses, in grams, of some apples',70,'7\\,|\\,0'],
  ['key',[41,45,47,52,53,58,60,62],'$4\\,|\\,1$ represents $41$ people','heights, in cm, of some sunflowers',['The key should say $41$ cm, not $41$ people','The key should say $4.1$','The key should be $1\\,|\\,4$','Nothing is wrong with the key'],1]],
 [[[17,19,22,24,24,28,31,36,39,40,43],[[1,[7,9]],[2,[4,2,8,4]],[3,[1,6,9]],[4,[0,3]]],'$3\\,|\\,1$ represents $31$ goals','times, in seconds, of some runners',
   ['The leaves in the 2 row are not in order','The value $43$ is missing','There should be a stem of $5$','The leaves in the 1 row are not in order'],1,['The key should say $31$ seconds, not $31$ goals','The key should say $3.1$','There is no key','The stems should go up in $5$s'],0,
   '(1) The 2 row shows $4,\\ 2,\\ 8,\\ 4$ but should be $2,\\ 4,\\ 4,\\ 8$<br>(2) The data are times, so the key should say <b>$31$ seconds</b>'],
  [[52,55,58,61,63,63,67,70,72,75],[[5,[2,5,8]],[6,[1,3,3]],[7,[0,2,5]]],'$5\\,|\\,2$ represents $5.2$ kg','masses, in kg, of some dogs',
   ['The value $67$ is missing','The leaves in the 6 row are not in order','The value $52$ is missing','There should be a stem of $8$'],3,['The key should say $52$ kg, not $5.2$ kg','There is no key','The key should say $25$ kg','The stems should start at $0$'],2,
   '(1) There are $10$ values but only $9$ leaves: <b>$67$ is missing</b> from the 6 row<br>(2) $5\\,|\\,2$ is $52$ kg, not $5.2$ kg'],
  [[30,34,36,41,41,45,49,53,58],[[3,[0,4,6]],[4,[1,5,1,9]],[5,[3,8]]],'','scores of some players in a game',
   ['The leaves in the 4 row are not in order','The value $36$ is missing','The leaves in the 3 row are not in order','There should be a stem of $6$'],2,['There is no key','The key is wrong','The stems are in the wrong order','A stem is missing'],1,
   '(1) The 4 row shows $1,\\ 5,\\ 1,\\ 9$ but should be $1,\\ 1,\\ 5,\\ 9$<br>(2) <b>There is no key</b>']]]);
const exam={parts:[ch('(1) What is wrong with the leaves?',['The leaves in the 2 row are not in order','The value $45$ is missing','There should be a stem of $7$','The leaves in the 4 row are not in order'],2),ch('(2) What else is wrong?',['The key should say $62$ cm, not $62$ posts','The key should say $6\\,|\\,2$ represents $6.2$','There is no key','The stems should go up in $5$s'],1)],marks:2,
 ms:[['B','B1','leaves in the first row (2 row) not in order','$8,\\ 5$ should be $5,\\ 8$'],['B','B1','key is wrong: should be $62$ cm (not posts)','']],
 workedAnswer:'(1) The 2 row shows $8,\\ 5$ but the leaves should be in order: <b>$5,\\ 8$</b><br>(2) The posts are measured in cm, so the key should say <b>$6\\,|\\,2$ represents $62$ cm</b>'};
const shadowQs=build([
 [[11,14,19,22,25,25,28,31,34,37,37,42,46],'$2\\,|\\,5$ represents $25$ kg','kg','weights, in kg, of some suitcases','suitcases'],
 [[6,12,14,14,14,17,23,25,27,32,35],'$1\\,|\\,4$ represents $14$ minutes','minutes','times, in minutes, some people waited for a bus'],
 [[[24,28,32,36,39,41,43,48],[[2,[4,8]],[3,[6,2,9]],[4,[1,3,8]]],'$2\\,|\\,4$ represents $24$ cm','lengths, in cm, of some leaves',['The leaves in the 3 row are not in order','There is no key','A value is missing','The stems are in the wrong order'],1,'The 3 row shows $6,\\ 2,\\ 9$ but should be <b>$2,\\ 6,\\ 9$</b>'],
  [[13,15,17,21,26,26,28,34,36],[[1,[3,5,7]],[2,[1,6,8]],[3,[4,6]]],'$1\\,|\\,3$ represents $13$ marks','quiz marks of some students',['A value is missing from the 2 row','The leaves in the 2 row are not in order','There is no key','The key is wrong'],3,'There are $9$ marks but only $8$ leaves: the 2 row should be <b>$1,\\ 6,\\ 6,\\ 8$</b>'],
  [[51,57,62,64,64,69,71,75],[[5,[1,7]],[6,[2,4,4,9]],[7,[1,5]]],'','heights, in cm, of some seedlings',['There is no key','A value is missing','The leaves are not in order','There should be a stem of 8'],0,'All the leaves are right, but <b>there is no key</b>']],
 [['dec',[1.4,1.9,2.3,2.7,2.7,3.2,3.6,4.1],'$2\\,|\\,7$ represents $2.7$ cm','lengths, in cm, of some shells',1.4,'cm'],
  ['read',[54,59,62,65,65,68,71,73],'$5\\,|\\,4$ represents $54$ g','masses, in grams, of some eggs',71,'7\\,|\\,1'],
  ['key',[42,46,48,51,54,57,61,63],'$4\\,|\\,2$ represents $42$ trees','heights, in cm, of some saplings',['The key should say $42$ cm, not $42$ trees','The key should say $4.2$','The key should be $2\\,|\\,4$','Nothing is wrong with the key'],2]],
 [[[16,18,23,25,25,27,32,35,38,41,44],[[1,[6,8]],[2,[5,3,7,5]],[3,[2,5,8]],[4,[1,4]]],'$3\\,|\\,2$ represents $32$ cars','times, in seconds, of some swimmers',
   ['The leaves in the 2 row are not in order','The value $44$ is missing','There should be a stem of $5$','The leaves in the 1 row are not in order'],0,['The key should say $32$ seconds, not $32$ cars','The key should say $3.2$','There is no key','The stems should go up in $5$s'],3,'(1) The 2 row should be $3,\\ 5,\\ 5,\\ 7$<br>(2) The key should say <b>$32$ seconds</b>'],
  [[51,54,57,62,64,64,68,71,73,76],[[5,[1,4,7]],[6,[2,4,4]],[7,[1,3,6]]],'$5\\,|\\,1$ represents $5.1$ kg','masses, in kg, of some sacks',
   ['The value $68$ is missing','The leaves in the 6 row are not in order','The value $51$ is missing','There should be a stem of $8$'],1,['The key should say $51$ kg, not $5.1$ kg','There is no key','The key should say $15$ kg','The stems should start at $0$'],0,'(1) <b>$68$ is missing</b><br>(2) $5\\,|\\,1$ is $51$ kg'],
  [[31,33,37,42,42,46,48,54,59],[[3,[1,3,7]],[4,[2,6,2,8]],[5,[4,9]]],'','points scored by some teams',
   ['The leaves in the 4 row are not in order','The value $37$ is missing','The leaves in the 3 row are not in order','There should be a stem of $6$'],3,['There is no key','The key is wrong','The stems are in the wrong order','A stem is missing'],2,'(1) The 4 row should be $2,\\ 2,\\ 6,\\ 8$<br>(2) <b>There is no key</b>']]]);
const shadowExam={question:'Here are the heights, in centimetres, of 14 fence posts.'+listOf([26,29,31,33,36,36,39,42,47,47,51,54,63,66])+'Alex drew this stem-and-leaf diagram to show the information.'+sl([[2,[9,6]],[3,[1,3,6,6,9]],[4,[2,7,7]],[5,[1,4]],[6,[3,6]]],'$6\\,|\\,3$ represents $63$ posts')+'Write down <b>two</b> things that are wrong with the stem-and-leaf diagram.',
 parts:[ch('(1) What is wrong with the leaves?',['The leaves in the 2 row are not in order','The value $47$ is missing','There should be a stem of $7$','The leaves in the 4 row are not in order'],0),ch('(2) What else is wrong?',['The key should say $63$ cm, not $63$ posts','The key should say $6.3$','There is no key','The stems should go up in $5$s'],2)],marks:2,
 workedAnswer:'(1) The 2 row should be $6,\\ 9$<br>(2) The key should say <b>$63$ cm</b>'};
process.stdout.write(JSON.stringify({title:'Stem-and-leaf diagrams',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
