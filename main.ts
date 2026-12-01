import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const VE='#VALUE!',D0='#DIV/0!',NU='#NUM!',NA='#N/A',NM='#NAME?';
const K=(c,r)=>String.fromCharCode(65+c)+r;
const G=s=>{s=s.replace(/\$/g,'');return[(s.charCodeAt(0)&31)-1,+s.slice(1)]};
const Z=Math.trunc,EP=Date.UTC(1899,11,30);
const NN=v=>typeof v=='number',BB=v=>typeof v=='boolean',AA=Array.isArray,SS=v=>typeof v=='string';
let P=s=>{RR2=[];let T=[],p=0,k=()=>T[p]||0,x=()=>T[p++],O=v=>k()[1]==v;
for(let m of s.matchAll(/\d+\.?\d*|"([^"]|"")*"|\$?[A-Z]\$?\d+|\w+|<=|>=|<>|[^\s]/gi)){let w=m[0],c=w[0];
T.push(+w==+w?+w:c=='"'?['s',w.slice(1,-1).replace(/""/g,'"')]:c=='$'||/\d/.test(w)?['f',...G(w)]:c>='a'||c<='Z'&&c>='A'?(u=>u=='TRUE'?true:u=='FALSE'?false:['w',u])(w.toUpperCase()):['o',w])}
const OPS='^|*/|+-|&|=<> < ><= >='.split('|');
let PR=()=>{let t=x(),e;
if(!AA(t)||t[0]=='s')e=t;
else if(t[0]=='f'){if(O(':')){x();let u=x();e=['r',t[1]<u[1]?t[1]:u[1],t[2]<u[2]?t[2]:u[2],t[1]>u[1]?t[1]:u[1],t[2]>u[2]?t[2]:u[2]]}else e=t;RR2.push(e)}
else if(t[0]=='w'){if(O('(')){x();let a=[];while(!O(')')){a.push(BL(4));if(O(','))x()}x();e=['c',t[1],a]}else e=['u']}
else if(t[1]=='('){e=BL(4);x()}
else if(t[0]=='o'&&'+-'.includes(t[1]))e=['g',t[1],PR()];
else e=['u'];
while(O('%')){x();e=['p',e]}return e};
let BL=i=>{let n=()=>i?BL(i-1):PR(),e=n();while(k()[0]=='o'&&OPS[i].includes(k()[1]))e=[x()[1],e,n()];return e};
return BL(4)}
let TN=v=>{if(NN(v)||v==null)return v||0;if(BB(v))return+v;if(AA(v))throw VE;let m=v.match(/^\s*([+-]?(?:\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/);if(!m)throw VE;return +m[1]/(m[3]?100:1)}
let TT=v=>{if(SS(v)||v==null)return v||'';if(BB(v))return v?'TRUE':'FALSE';if(NN(v))return''+ +v.toPrecision(15);throw VE}
let TB=v=>{if(BB(v))return v;if(NN(v))return v!==0;if(v==null)return false;if(AA(v))throw VE;let l=v.toLowerCase();if(l=='true'||l=='false')return l=='true';throw VE}
let CV=(a,b)=>{if(a==null)a=NN(b)?0:SS(b)?'':false;if(b==null)b=NN(a)?0:SS(a)?'':false;let A=typeof a,B=typeof b;if(A!=B)return A=='number'||A=='string'&&B=='boolean'?-1:1;if(A=='number'||A=='string'){if(A=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}return a===b?0:a?1:-1}
function*RL([a,b,c,d]){for(let r=b;r<=d;r++)for(let q=a;q<=c;q++)yield K(q,r)}
let LK=(v,rc,t)=>{let L=[...RL(rc)].map(k=>{try{return GV(k)}catch{return null}});let b=-1;for(let i=0;i<L.length;i++){let c=L[i];if(c==null||typeof c!=typeof v)continue;let d=CV(c,v);if(t==0){if(d==0)return i}else if(t*d<=0)b=i;else break}if(b<0)throw NA;return b}
let BD,VL,CE,RR2;
let GV=k=>{let c=BD[k];if(!AA(c))return c??null;let w=VL[k];if(w!==undefined){if(CE[k])throw w;return w}try{let v=EV(c[1]);VL[k]=v;return v}catch(e){CE[k]=1;throw VL[k]=e}}
let EV=n=>{if(!AA(n))return n;switch(n[0]){
case 's':return n[1];
case 'u':throw NM;
case 'f':return GV(K(n[1],n[2]));
case 'r':throw VE;
case 'p':return TN(EV(n[1]))/100;
case 'g':return n[1]=='+'?EV(n[2]):-TN(EV(n[2]))||0
default:{let l=EV(n[1]),r=EV(n[2]),o=n[0];
if(o=='&')return TT(l)+TT(r);
if('<>='.includes(o[0])){if(AA(l)||AA(r))throw VE;let c=CV(l,r);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
let a=TN(l),b=TN(r),y;
if(o=='^'){if(a==0&&b<=0)throw b<0?D0:NU;y=Math.pow(a,b)}else if(o=='/'){if(!b)throw D0;y=a/b}else y=o=='+'?a+b:o=='-'?a-b:a*b;
if(!isFinite(y))throw NU;return y}
case 'c':return FN(n)}}
let FN=n=>{let f=n[1],a=n[2];
let RR=x=>'fr'.includes(x[0]);
let RC=x=>x[0]=='f'?[x[1],x[2],x[1],x[2]]:x.slice(1);
let IA=x=>Z(TN(EV(x)));
let AC=(l,h)=>{if(a.length<l||a.length>h)throw VE};
let WK=(f,k)=>{let T=(t,u)=>{try{f(t(),u)}catch(e){if(!k)throw e}};for(let x of a){if(RR(x))for(let j of RL(RC(x)))T(()=>GV(j));else T(()=>EV(x),1)}};
switch(f){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':{let s=[];WK((v,u)=>{if(u||NN(v))s.push(u?TN(v):v)});let t=s.reduce((a,b)=>a+b,0);if(!isFinite(t))throw NU;if(f=='SUM')return t;if(f=='AVERAGE'){if(!s.length)throw D0;return t/s.length}if(!s.length)return 0;return Math[f=='MIN'?'min':'max'](...s)}
case 'COUNT':{let c=0;WK((v,u)=>{if(u&&v!=null){TN(v);c++}else if(NN(v))c++},1);return c}
case 'IF':{AC(2,3);return EV(TB(EV(a[0]))?a[1]:a.length>2?a[2]:false)}
case 'VLOOKUP':{AC(3,4);let v=EV(a[0]);if(v==null)throw NA;if(!RR(a[1]))throw VE;let rc=RC(a[1]);let col=IA(a[2]),ap=a.length>3?TB(EV(a[3])):true;if(col<1||col>rc[2]-rc[0]+1)throw col<1?VE:'#REF!';return GV(K(rc[0]+col-1,rc[1]+LK(v,[rc[0],rc[1],rc[0],rc[3]],ap?1:0)))}
case 'INDEX':{AC(2,3);if(!RR(a[0]))throw VE;let rc=RC(a[0]),h=rc[3]-rc[1]+1,w=rc[2]-rc[0]+1,row,col;let t=IA(a[1]);if(a.length>2){row=t;col=IA(a[2])}else if(h==1&&w>1){row=1;col=t}else{row=t;col=1}if(row<1||col<1||row>h||col>w)throw row<1||col<1?VE:'#REF!';return GV(K(rc[0]+col-1,rc[1]+row-1))}
case 'MATCH':{AC(2,3);let v=EV(a[0]);if(v==null)throw NA;if(!RR(a[1]))throw VE;let ty=a.length>2?Math.sign(IA(a[2])):1;let rc=RC(a[1]);if(rc[3]>rc[1]&&rc[2]>rc[0])throw NA;return LK(v,rc,ty)+1}
case 'CONCAT':{let s='';WK(v=>s+=TT(v));return s}
case 'LEFT':case 'RIGHT':{AC(1,2);let s=TT(EV(a[0])),m=a.length>1?IA(a[1]):1;if(m<0)throw VE;return f=='LEFT'?s.slice(0,m):m?s.slice(-m):''}
case 'LEN':{AC(1,1);return TT(EV(a[0])).length}
case 'DATE':{AC(3,3);let y=IA(a[0]),m=IA(a[1]),d=IA(a[2]);if(y<1900||y>9999)throw NU;let s=(Date.UTC(y,m-1)+(d-1)*864e5-EP)/864e5;if(!isFinite(s)||s<61||s>2958465)throw NU;return s}
case 'YEAR':case 'MONTH':case 'DAY':{AC(1,1);let s=Z(TN(EV(a[0])));if(s<61||s>2958465)throw NU;let d=new Date(EP+s*864e5);return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
default:throw NM}}
let RB=txt=>{BD={};VL={};CE={};let FK=[],AJ={},RFM={};
for(let ln of txt.split('\n'))if(ln){let[r,c]=ln.split('\t'),v=c[0]=='='?['f',P(c.slice(1))]:c[0]=="'"?c.slice(1):c=='TRUE'||c=='FALSE'?c=='TRUE':/^-?\d+(\.\d+)?$/.test(c)?+c:c;BD[r]=v;if(AA(v))RFM[r]=RR2}
for(let k in BD)if(AA(BD[k]))FK.push([k,...G(k)]);
for(let[k]of FK){let s=new Set;for(let q of RFM[k]){if(q[0]=='f'){let kk=K(q[1],q[2]);if(AA(BD[kk]))s.add(kk)}else for(let[k2,c2,r2]of FK)if(c2>=q[1]&&c2<=q[3]&&r2>=q[2]&&r2<=q[4])s.add(k2)}AJ[k]=s}
let CY=(k,t=k,s=new Set)=>{for(let y of AJ[k]){if(y==t)return 1;if(!s.has(y)&&s.add(y)&&CY(y,t,s))return 1}return 0};
for(let[k]of FK)if(CY(k)){VL[k]='#CIRC!';CE[k]=1}
return FK.map(([r])=>{let v;try{v=GV(r)}catch(e){return r+'\t'+e}return r+'\t'+(NN(v)||v==null?''+ +v:SS(v)?JSON.stringify(v):v?'TRUE':'FALSE')}).join('\n')+'\n'}
for(let id of fs.readdirSync(I)){let u='/'+id,b=I+u,d=O+u;fs.mkdirSync(d,{recursive:!0});fs.writeFileSync(d+'/values.txt',RB(fs.readFileSync(b+'/workbook.txt','utf8')));fs.chmodSync(d+'/values.txt',420)}
