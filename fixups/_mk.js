// Shared helpers for upgrade generators: answer types, questions, and writing the file.
const fs=require('fs');
const f=x=>String(+(+x).toFixed(6));
const num=(label,a,unit)=>({type:'num',label,unit:unit||'',answer:+(+a).toFixed(6),tol:0});
const rng=(label,a,min,max,unit)=>({type:'num',label,unit:unit||'',answer:a,min,max,show:String(a)});
const frac=(label,a)=>({type:'frac',label,unit:'',answer:a});
const alg=(label,a,o)=>Object.assign({type:'alg',label,unit:'',answer:a,show:a.replace(/\^2/g,'²').replace(/\^3/g,'³')},o||{});
const money=(label,a)=>({type:'money',label,answer:+(+a).toFixed(2)});
// options: the first is right; it is moved to position pos
const ch=(label,opts,pos)=>{const o=opts.slice(1);o.splice(pos,0,opts[0]);return {type:'choice',label,options:o,answer:pos}};
// one set: [ [question, parts, ms, marks, worked], ... ]
function sets(names,data){const qs=[];data.forEach((set,si)=>set.forEach((q,k)=>qs.push({set:names[si],pos:k+1,question:q[0],parts:q[1],ms:q[2],marks:q[3],workedAnswer:q[4]})));qs.forEach((q,k)=>q.num=k+1);return qs}
function write(file,o){fs.writeFileSync(__dirname+'/'+file,JSON.stringify(Object.assign({format:'sets3'},o)));console.log(file,o.qs.map(q=>q.parts.map(p=>p.type==='choice'?'c'+p.answer:p.answer).join('/')).join(' '))}
module.exports={f,num,rng,frac,alg,money,ch,sets,write};
