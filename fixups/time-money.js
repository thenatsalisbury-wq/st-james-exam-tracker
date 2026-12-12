// Upgrade: Paper 3F Q11, car park charges (time and money). node time-money.js > exam3-q11-time-money.json
const m2=x=>(+x).toFixed(2), r2=x=>Math.round(x*100)/100;
const money=a=>({type:'money',label:'',unit:'',answer:r2(a)});
const num=(label,a,unit)=>({type:'num',label,unit:unit||'',answer:a,tol:0});
const t24=t=>t.slice(0,2)+' '+t.slice(2);           // '0915' -> '09 15'
const mins=t=>+t.slice(0,2)*60+ +t.slice(2);
const hm=m=>`${Math.floor(m/60)} hour${Math.floor(m/60)===1?'':'s'}${m%60?' '+(m%60)+' minutes':''}`;
const per=b=>b===60?'hour':b+' minutes';
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const board=(first,fc,blk,bc)=>`<div style="display:inline-block;border:1.5px solid #333;padding:8px 14px;margin:6px 0;min-width:240px"><div style="text-align:center;font-weight:700">Car park</div><div style="display:flex;justify-content:space-between;gap:24px"><span>First ${first===60?'hour':hm(first)}</span><span>£${m2(fc)}</span></div><div style="display:flex;justify-content:space-between;gap:24px"><span>Each extra ${per(blk)}</span><span>£${m2(bc)}</span></div></div>`;
// how long from a to b, counting up to the next hour then on
const howLong=(a,b)=>{const A=mins(a),B=mins(b),d=B-A,toHour=(60-A%60)%60;
 return toHour&&toHour<d?`${t24(a)} to ${t24(String(Math.floor((A+toHour)/60)).padStart(2,'0')+'00')} is ${toHour} minutes, then on to ${t24(b)} is ${hm(d-toHour).replace(/^0 hours /,'')}<br>Total: <b>${hm(d)}</b>`:`${t24(a)} to ${t24(b)} is <b>${hm(d)}</b>`};
const S1='How long between two times?',S2='How many blocks of time?',S3='Paying for extra time',S4='First hour, then extra',S5='Exam-style: car park charges';
function build(D){const qs=[];
 D[0].forEach(([a,b,who],k)=>{const d=mins(b)-mins(a);qs.push(Q(S1,k+1,`${who} started at ${t24(a)} and finished at ${t24(b)}.<br>How long did that take?`,[num('',Math.floor(d/60),'hours'),num('',d%60,'minutes')],[['B','B1',hm(d),'']],1,howLong(a,b)))});
 D[1].forEach(([m,b],k)=>qs.push(Q(S2,k+1,`How many lots of ${b} minutes are there in ${hm(m).replace(/^0 hours /,'')}?`,[num('',m/b)],[['M','M1',`for ${hm(m).replace(/^0 hours /,'')} $=${m}$ minutes`,''],['A','A1',`$${m/b}$`,'']],2,`${hm(m).replace(/^0 hours /,'')} $=${m}$ minutes<br>$${m}\\div${b}=\\mathbf{${m/b}}$`)));
 D[2].forEach(([b,c,m],k)=>{const n=m/b;qs.push(Q(S3,k+1,`Parking costs £${m2(c)} for each ${per(b)}.<br>How much does it cost to park for ${hm(m).replace(/^0 hours /,'')}?`,[money(n*c)],[['M','M1',`for $${n}\\times${m2(c)}$`,''],['A','A1',`£${m2(n*c)}`,'']],2,`${hm(m).replace(/^0 hours /,'')} $=${m}$ minutes $=${n}$ lots of ${b} minutes<br>$${n}\\times£${m2(c)}=\\mathbf{£${m2(n*c)}}$`))});
 D[3].forEach(([first,fc,b,bc,m],k)=>{const n=(m-first)/b,t=fc+n*bc;qs.push(Q(S4,k+1,board(first,fc,b,bc)+`<br>Jo parks for ${hm(m)}.<br>How much does Jo pay?`,[money(t)],[['M','M1',`for ${n} extra lots of ${b} minutes`,''],['M','M1',`for $${m2(fc)}+${n}\\times${m2(bc)}$`,''],['A','A1',`£${m2(t)}`,'']],3,
  `The first ${first===60?'hour':hm(first)} costs £${m2(fc)}<br>That leaves ${hm(m-first).replace(/^0 hours /,'')} $=${m-first}$ minutes $=${n}$ lots of ${b} minutes: $${n}\\times£${m2(bc)}=£${m2(n*bc)}$<br>Total: $£${m2(fc)}+£${m2(n*bc)}=\\mathbf{£${m2(t)}}$`))});
 D[4].forEach(([first,fc,b,bc,a,e,who,pron],k)=>{const m=mins(e)-mins(a),n=(m-first)/b,t=fc+n*bc;qs.push(Q(S5,k+1,`Here are the charges for a car park.<br>${board(first,fc,b,bc)}<br>${who} drove into the car park at ${t24(a)}<br>${pron} drove out of the car park at ${t24(e)}<br>How much did ${who} have to pay?`,[money(t)],
  [['M','M1',`for the time ${hm(m)} ($${m}$ minutes)`,''],['M','M1',`for $${n}\\times${m2(bc)}\\ (=${m2(n*bc)})$`,`${n} extra lots of ${b} minutes`],['A','A1',`£${m2(t)}`,'']],3,
  howLong(a,e)+`<br>The first ${first===60?'hour':hm(first)} costs £${m2(fc)}<br>Extra time: ${hm(m-first).replace(/^0 hours /,'')} $=${m-first}$ minutes $=${n}$ lots of ${b} minutes<br>$${n}\\times£${m2(bc)}=£${m2(n*bc)}$<br>Total: $£${m2(fc)}+£${m2(n*bc)}=\\mathbf{£${m2(t)}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[['0915','1140','A film'],['1050','1325','A train journey'],['1435','1610','A football match']],[[75,15],[120,20],[45,15]],[[15,0.6,60],[30,1.2,120],[20,0.4,100]],
 [[60,2.5,15,0.4,120],[120,3,30,1.1,210],[60,1.8,20,0.6,140]],
 [[60,2,15,0.4,'0945','1215','Amy','She'],[60,2.4,30,0.75,'1320','1550','Tom','He'],[120,3.5,15,0.35,'0850','1205','Priya','She']]]);
const exam={parts:[money(4.7)],marks:3,ms:[['M','M1','for the time 2 hours 15 minutes ($135$ minutes)',''],['M','M1','for $5\\times0.50\\ (=2.50)$','5 extra lots of 15 minutes'],['A','A1','£4.70','']],
 workedAnswer:'11 30 to 12 00 is 30 minutes, then on to 13 45 is 1 hour 45 minutes<br>Total: <b>2 hours 15 minutes</b><br>The first hour costs £2.20<br>Extra time: 1 hour 15 minutes $=75$ minutes $=5$ lots of 15 minutes<br>$5\\times£0.50=£2.50$<br>Total: $£2.20+£2.50=\\mathbf{£4.70}$'};
const shadowQs=build([[['0840','1110','A concert'],['1155','1420','A coach trip'],['1325','1500','A rugby match']],[[90,15],[100,20],[60,15]],[[15,0.7,60],[30,1.5,90],[20,0.45,120]],
 [[60,2.2,15,0.3,120],[120,4,30,1.2,180],[60,1.6,20,0.5,120]],
 [[60,2.1,15,0.35,'1015','1245','Lena','She'],[60,2.5,30,0.9,'1440','1710','Sam','He'],[120,3.2,15,0.45,'0920','1235','Mr Shah','He']]]);
const shadowExam={question:'Here are the charges for a car park.<br>'+board(60,2.4,15,0.6)+'<br>Ruth drove into the car park at 10 45<br>She drove out of the car park at 13 00<br>How much did Ruth have to pay?',parts:[money(5.4)],marks:3,
 workedAnswer:'10 45 to 13 00 is 2 hours 15 minutes<br>First hour £2.40; extra 75 minutes $=5$ lots of 15 minutes: $5\\times£0.60=£3.00$<br>Total: $\\mathbf{£5.40}$'};
process.stdout.write(JSON.stringify({title:'Time and money: car park charges',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
