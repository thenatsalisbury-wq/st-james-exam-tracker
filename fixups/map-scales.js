// Upgrade: Paper 2F Q15b, the scale of a map in the form 1 : n. node map-scales.js > exam2-q15b-map-scales.json
const f=x=>String(+(+x).toPrecision(10));
const big=x=>f(x).replace(/\B(?=(\d{3})+(?!\d))/g,'\\,');
const num=(label,ans,unit,extra)=>Object.assign({type:'num',label,unit:unit||'',answer:+(+ans).toPrecision(10),tol:0},extra||{});
function Q(set,pos,question,parts,ms,marks,worked){return {set,pos,question,parts,ms,marks,workedAnswer:worked}}
const KM='$1\\text{ km}=1000\\text{ m}=100\\,000\\text{ cm}$';
const S1='Kilometres to centimetres',S2='Real distance from a map',S3='Map distance from a real distance',S4='"1 cm represents ..." as 1 : n',S5='The scale from two distances';
function build(V){const qs=[];
 V[0].forEach((km,k)=>qs.push(Q(S1,k+1,`Change $${f(km)}$ km into centimetres.`,[num('',km*100000,'cm')],[['M','M1',`for $${f(km)}\\times100\\,000$`,'or $\\times1000$ then $\\times100$'],['A','A1',`$${big(km*100000)}$`,'cao']],2,
  `${KM}<br>$${f(km)}\\times100\\,000=\\mathbf{${big(km*100000)}}$ cm`)));
 V[1].forEach(([n,cm],k)=>{const real=cm*n/100000;qs.push(Q(S2,k+1,`A map has a scale of $1:${big(n)}$<br>Two towns are $${f(cm)}$ cm apart on the map.<br>Work out the real distance between the towns in kilometres.`,[num('',real,'km')],
  [['M','M1',`for $${f(cm)}\\times${big(n)}\\ (=${big(cm*n)})$`,''],['M','M1',`for $\\div100\\,000$`,''],['A','A1',`$${f(real)}$`,'cao']],3,
  `Real distance $=${f(cm)}\\times${big(n)}=${big(cm*n)}$ cm<br>${KM}<br>$${big(cm*n)}\\div100\\,000=\\mathbf{${f(real)}}$ km`))});
 V[2].forEach(([n,km],k)=>{const cm=km*100000/n;qs.push(Q(S3,k+1,`A map has a scale of $1:${big(n)}$<br>The real distance between two villages is $${f(km)}$ km.<br>How far apart are they on the map, in centimetres?`,[num('',cm,'cm')],
  [['M','M1',`for $${f(km)}\\times100\\,000\\ (=${big(km*100000)})$`,''],['M','M1',`for $\\div${big(n)}$`,''],['A','A1',`$${f(cm)}$`,'cao']],3,
  `$${f(km)}$ km $=${big(km*100000)}$ cm<br>$${big(km*100000)}\\div${big(n)}=\\mathbf{${f(cm)}}$ cm`))});
 V[3].forEach((km,k)=>{const n=km*100000;qs.push(Q(S4,k+1,`On a map, $1$ cm represents $${f(km)}$ km.<br>Write the scale of the map in the form $1:n$`,[num('1 :',n,'')],
  [['M','M1',`for $${f(km)}\\times100\\,000$`,''],['A','A1',`$1:${big(n)}$`,'cao']],2,
  `$1$ cm on the map is $${f(km)}$ km $=${big(n)}$ cm in real life<br>Scale $\\mathbf{1:${big(n)}}$`))});
 V[4].forEach(([cm,km],k)=>{const n=km*100000/cm;qs.push(Q(S5,k+1,`On a map, two points are $${f(cm)}$ cm apart.<br>The real distance between them is $${f(km)}$ km.<br>Work out the scale of the map. Give your answer in the form $1:n$`,[num('1 :',n,'')],
  [['P','P1',`for $${f(km)}\\times100\\,000\\ (=${big(km*100000)})$`,''],['P','P1',`for $${big(km*100000)}\\div${f(cm)}$`,'oe'],['A','A1',`$1:${big(n)}$`,'cao']],3,
  `Real distance $=${f(km)}$ km $=${big(km*100000)}$ cm<br>$${f(cm)}$ cm on the map $\\rightarrow$ $${big(km*100000)}$ cm, so $1$ cm $\\rightarrow$ $${big(km*100000)}\\div${f(cm)}=${big(n)}$ cm<br>Scale $\\mathbf{1:${big(n)}}$`))});
 qs.forEach((q,k)=>q.num=k+1);return qs}
const qs=build([[3,0.5,12],[[50000,4],[25000,6],[200000,3.5]],[[100000,5],[50000,3],[250000,10]],[2,0.5,3.5],[[4,8],[6,3],[5,15]]]);
const exam={parts:[num('On the real paper, PQ measures 7.2 cm.<br>1 :',250000,'',{min:240000,max:260000,show:'250000'})],marks:3,
 ms:[['P','P1','for measuring $PQ$ as $7.2$ cm ($\\pm0.2$)',''],['P','P1','for $18\\times100\\,000\\div7.2$','oe'],['A','A1','$1:250\\,000$','accept $1:240\\,000$ to $1:260\\,000$ from a correct measurement']],
 workedAnswer:'$PQ$ on the map $=7.2$ cm<br>$18$ km $=1\\,800\\,000$ cm<br>$1\\,800\\,000\\div7.2=250\\,000$, so the scale is $\\mathbf{1:250\\,000}$'};
const shadowQs=build([[5,0.2,25],[[20000,8],[50000,7],[100000,4.5]],[[200000,6],[25000,2],[50000,4.5]],[4,0.25,1.5],[[3,6],[8,4],[2.5,7.5]]]);
const shadowExam={question:'On a map, the distance between two towns, $A$ and $B$, is $6$ cm.<br>The real distance between $A$ and $B$ is $24$ km.<br>Work out the scale of the map. Give your answer in the form $1:n$',parts:[num('1 :',400000,'')],marks:3,
 workedAnswer:'$24$ km $=2\\,400\\,000$ cm<br>$2\\,400\\,000\\div6=400\\,000$, so $\\mathbf{1:400\\,000}$'};
process.stdout.write(JSON.stringify({title:'Map scales',format:'sets3',sets:[S1,S2,S3,S4,S5],qs,exam,shadow:{qs:shadowQs,exam:shadowExam}}));
