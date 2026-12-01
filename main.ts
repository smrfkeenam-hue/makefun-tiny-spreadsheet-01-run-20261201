import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output',T0=Date.UTC(1899,11,30),D=864e5;
const V='#VALUE!',W='#DIV/0!',F='#REF!',M='#NAME?',H='#N/A',U='#NUM!',J='#CIRC!';
const E=e=>({e}),G=v=>v&&typeof v=='object',Tn=v=>typeof v=='number',Ts=v=>typeof v=='string',Tb=v=>typeof v=='boolean';
const th=v=>{if(G(v))throw v;return v;};
const num=v=>{if(v==null)return 0;if(Tn(v))return v;if(Tb(v))return v?1:0;if(G(v))return v;let t=v.trim(),q=t.endsWith('%');if(q)t=t.slice(0,-1);return t==''||+t!=+t?E(V):q?+t/100:+t;};
const txt=v=>v==null?'':Ts(v)?v:Tb(v)?v?'TRUE':'FALSE':G(v)?v:''+ +v.toPrecision(15);
const boo=v=>Tb(v)?v:v==null?false:Tn(v)?v!==0:G(v)?v:(l=v.toLowerCase())=='true'||l=='false'?l=='true':E(V);
const gi=(A,i)=>{const n=num(ev(A[i]));if(G(n))throw n;return Math.trunc(n);};
const df=(a,b)=>a==null?Tn(b)?0:Ts(b)?'':false:a;
const cmp=(a,b)=>{a=df(a,b);b=df(b,a);const x=Tn(a)?0:Ts(a)?1:2,y=Tn(b)?0:Ts(b)?1:2;if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const K=(r,c)=>(r-1)*26+c,R=k=>(k/26|0)+1,C=k=>k%26;
const dm=g=>{const a=g[1],b=g[2]??g[1];return[Math.min(R(a),R(b)),Math.min(C(a),C(b)),Math.max(R(a),R(b)),Math.max(C(a),C(b))];};
const co=g=>{const[r0,c0,r1,c1]=dm(g),o=[];for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)o.push(K(r,c));return o;};
const rr=g=>g[0]=='c'||g[0]=='r',vs=g=>rr(g)?co(g).map(cell):[ev(g)];
const rf=w=>{const m=/^\$?([A-Z])\$?([0-9]+)$/.exec(w);return m?K(+m[2],m[1].charCodeAt(0)-65):null;};
const RX=/\s*(?:"((?:[^"]|"")*)"|(\d*\.?\d+)|([A-Za-z$][A-Za-z0-9$]*)|(<=|>=|<>|[-+*/^&=<>%(),:]))/y;
let T=[],p=0,RF=[],l;
const pk=()=>T[p],nx=()=>T[p++];
function tk(s){const A=[];let m,i=0;while(i<s.length){RX.lastIndex=i;m=RX.exec(s);if(!m)throw 0;i=RX.lastIndex;const j=m.findIndex((x,i)=>i>0&&x!==undefined)-1;A.push([['s','n','w','o'][j],j<2?(j?+m[2]:m[1].replaceAll('""','"')):m[j+1]]);}return A;}
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const ex=q=>{let a,t=pk();if(t&&t[0]=='o'&&'+-'.includes(t[1])){nx();a=['u',t[1],ex(6)];}else{a=pr();while((t=pk())&&t[1]=='%'){nx();a=['u','%',a];}}for(;;){t=pk();if(!t||t[0]!='o')break;const b=PR[t[1]];if(!(b>=q))break;nx();a=['o',t[1],a,ex(b+1)];}return a;};
function pr(){const t=nx();if(!t)return['e',V];
if(t[0]=='n'||t[0]=='s')return[t[0],t[1]];
if(t[0]=='o'&&t[1]=='('){const a=ex(1);nx();return a;}
if(t[0]=='w'){const w=t[1].toUpperCase();
if(w=='TRUE'||w=='FALSE')return['b',w=='TRUE'];
const k=rf(w);
if(k!=null){if(pk()&&pk()[1]==':'){nx();const k2=rf(nx()[1].toUpperCase());RF.push(...co(['r',k,k2]));return['r',k,k2];}RF.push(k);return['c',k];}
if(pk()&&pk()[1]=='('){nx();const a=[];while(pk()[1]!=')'){a.push(ex(1));if(pk()[1]==',')nx();}nx();return['f',w,a];}
return['e',M];}
return['e',V];}
const ps=s=>{RF=[];T=tk(s.trim());p=0;return ex(1);};
let cells=new Map(),circ=new Set();
function cell(k){const c=cells.get(k);if(!c)return null;if('v' in c)return c.v;if(circ.has(k))return E(J);try{c.v=ev(c.f);}catch(x){c.v=x;}return c.v;}
function bc(){const Q=[...cells].filter(([,c])=>c.f).map(([k])=>k),eg=new Map();
for(const k of Q)eg.set(k,cells.get(k).r);
const dfs=(s,t,v)=>{for(const y of eg.get(s)||[]){if(y===t)return true;if(!v.has(y)&&v.add(y)&&dfs(y,t,v))return true;}return false;};
for(const k of Q)if(dfs(k,k,new Set()))circ.add(k);}
function lk(v,cs,t){const tv=typeof v;let b=-1,i=0;for(const c of cs){if(c!=null&&!G(c)&&typeof c==tv){const d=cmp(c,v);if(t==0){if(d==0)return i;}else{if(t==1?d>0:d<0)break;b=i;}}i++;}return b;}
function ag(n,A){if(!A.length)return E(V);let s=0,c=0,mn=1/0,mx=-1/0;
for(const g of A)for(let v of vs(g)){if(!rr(g))v=num(v);th(v);if(Tn(v)){s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v;}}
return n=='SUM'?isFinite(s)?s:E(U):n=='AVERAGE'?c?isFinite(s)?s/c:E(U):E(W):n=='MIN'?c?mn:0:c?mx:0;}
function cn(A){if(!A.length)return E(V);let c=0;
for(const g of A){if(rr(g)){for(const k of co(g))if(Tn(cell(k)))c++;}else{let v;try{v=ev(g);}catch{v=null;}if(Tn(v)||Tb(v)||Ts(v)&&!G(num(v)))c++;}}
return c;}
function fn(a){const n=a[1],A=a[2];
switch(n){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':return ag(n,A);
case 'COUNT':return cn(A);
case 'IF':if(A.length<2||A.length>3)return E(V);{const c=th(boo(ev(A[0])));return c?ev(A[1]):A.length>2?ev(A[2]):false;}
case 'VLOOKUP':if(A.length<3||A.length>4)return E(V);{const v=th(ev(A[0]));if(v==null)return E(H);const t=A[1];if(!rr(t))return E(V);const col=gi(A,2);const ap=A.length>3?th(boo(ev(A[3]))):true;if(col<1)return E(V);const[r0,c0,r1,c1]=dm(t),w=c1-c0+1;if(col>w)return E(F);const i=lk(v,co(['r',K(r0,c0),K(r1,c0)]).map(cell),ap?1:0);if(i<0)return E(H);return cell(K(r0+i,c0+col-1));}
case 'INDEX':if(A.length<2||A.length>3)return E(V);{const t=A[0];if(!rr(t))return E(V);const[r0,c0,r1,c1]=dm(t),h=r1-r0+1,w=c1-c0+1;let row,col;if(A.length==2){const x=gi(A,1);if(h==1&&w>1){row=1;col=x;}else{row=x;col=1;}}else{row=gi(A,1);col=gi(A,2);}if(row<1||col<1)return E(V);if(row>h||col>w)return E(F);return cell(K(r0+row-1,c0+col-1));}
case 'MATCH':if(A.length<2||A.length>3)return E(V);{const v=th(ev(A[0]));if(v==null)return E(H);const t=A[1];if(!rr(t))return E(V);const ty=A.length>2?gi(A,2):1;const tp=ty>0?1:ty<0?-1:0;const[r0,c0,r1,c1]=dm(t);if(r1-r0>0&&c1-c0>0)return E(H);const i=lk(v,co(t).map(cell),tp);return i<0?E(H):i+1;}
case 'CONCAT':if(!A.length)return E(V);{let s='';for(const g of A)for(const v of vs(g))s+=txt(th(v));return s;}
case 'LEFT':case 'RIGHT':if(!A.length||A.length>2)return E(V);{const s=th(txt(ev(A[0])));const q=A.length>1?gi(A,1):1;if(q<0)return E(V);return n[0]=='L'?s.slice(0,q):q?s.slice(-q):'';}
case 'LEN':if(A.length!=1)return E(V);return th(txt(ev(A[0]))).length;
case 'DATE':if(A.length!=3)return E(V);{const y=gi(A,0),m=gi(A,1),d=gi(A,2);if(y<1900||y>9999)return E(U);const s=(Date.UTC(y,m-1,d)-T0)/D;return s<61||s>2958465||!isFinite(s)?E(U):s;}
case 'YEAR':case 'MONTH':case 'DAY':if(A.length!=1)return E(V);{const s=th(num(ev(A[0])));const f=Math.floor(s);if(f<61||f>2958465)return E(U);const dt=new Date(T0+f*D);return n=='YEAR'?dt.getUTCFullYear():n=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate();}
default:return E(M);}}
function ev(a){switch(a[0]){
case 'e':return E(a[1]);
case 'c':return cell(a[1]);
case 'r':return E(V);
case 'u':if(a[1]=='+')return ev(a[2]);const v=th(num(ev(a[2])));return a[1]=='%'?v/100:-v;
case 'o':{const L=th(ev(a[2])),R=th(ev(a[3])),o=a[1];
if(o=='&')return txt(L)+txt(R);
if('<=>'.includes(o[0])){const c=cmp(L,R);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;}
const x=th(num(L)),y=th(num(R));let v=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?y==0?E(W):x/y:x==0&&y==0?E(U):x==0&&y<0?E(W):Math.pow(x,y);
if(G(v))return v;return isFinite(v)?v:E(U);}
case 'f':return fn(a);}return a[1];}
const refOf=k=>String.fromCharCode(65+C(k))+R(k);
const fmt=v=>v==null?'0':G(v)?v.e:Ts(v)?JSON.stringify(v):Tb(v)?v?'TRUE':'FALSE':''+v;
for(const id of fs.readdirSync(I).sort()){
const lines=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n');
cells.clear();circ.clear();const order=[];
for(const ln of lines){if(!ln)continue;const[ref,ct]=ln.split('\t'),k=K(+ref.slice(1),ref.charCodeAt(0)-65);
if(ct[0]=='='){let f;try{f=ps(ct.slice(1));}catch{f=['e',V];RF=[];}cells.set(k,{f,r:RF});order.push(k);}
else cells.set(k,{v:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct});}
bc();
fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',order.map(k=>refOf(k)+'\t'+fmt(cell(k))+'\n').join(''));}
