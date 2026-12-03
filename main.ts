import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:f='/input',MAKEFUN_OUTPUT_DIR:g='/output'}=process.env;
const er=i=>({e:i}),TF={TRUE:true,FALSE:false};
const Z=v=>v&&typeof v==='object',fl=Math.floor;
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){const t=[];let m,i=0;T.lastIndex=0;while(m=T.exec(s))t.push(m);const o=v=>t[i]?.[5]===v;const n=(x,y)=>()=>{let a=x();while(y.includes(t[i]?.[5]))a=['b',t[i++][5],a,x()];return a;};const r=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(A);return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],p===q];}if(x[4]){const w=x[4].toUpperCase(),v=[];if(!o('('))return['l',TF[w]??er(3)];for(i++;!o(')');o(',')&&i++)v.push(u());i++;return['f',w,v];}const y=u();i++;return y;};const l=()=>(o('-')||o('+')?['n',t[i++][5],l()]:r());const p=()=>{let x=l();for(;o('%');i++)x=['p',x];return x;};const u=n(n(n(n(n(p,'^'),'*/'),'+-'),'&'),'= <> < > <= >=');return u();}
const B0=Date.UTC(1899,11,30),D=(y,m,d)=>(Date.UTC(y,m-1,d)-B0)/864e5;
const C=z=>{const d=new Date(B0+z*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()];};
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
function w(t){
const m={},o=[];
for(const l of t.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),[c,u]=A(r),x={};if(s[0]==='='){x.a=P(s.slice(1));o.push(r);}else x.v=s[0]==="'"?s.slice(1):TF[s]??(/^-?\d+\.?\d*$/.test(s)?+s:s);m[u*32+c]=x;}
const f=Object.values(m).filter(x=>x.a);
const k=(n,g)=>{if(n[0]==='g')g(n[1]);else if(n[0]==='b'){k(n[2],g);k(n[3],g);}else if(n[0]==='n')k(n[2],g);else if(n[0]==='p')k(n[1],g);else if(n[0]==='f')n[2].forEach(a=>k(a,g));};
for(const x of f){const s=[];k(x.a,q=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const y=m[r*32+c];if(y&&y.a)s.push(y);}});x.d=s;}
const Y=new Set();
for(const x of f){const s=new Set(),q=[x];while(q.length){const y=q.pop();for(const z of y.d)if(!s.has(z)){if(z===x){Y.add(x);break;}s.add(z);q.push(z);}}}
const g=(c,u)=>{const x=m[u*32+c];if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return er(6);if(x.v===undefined)x.v=e(x.a);return x.v;};
const F=x=>Number.isFinite(x)?x:er(5);
const n=v=>{if(typeof v!=='string')return typeof v==='number'?v:v===null?0:Z(v)?v:v?1:0;const q=NT.exec(v);return q?+q[1]/(q[4]?100:1):er(1);};
const s=v=>{if(Z(v))return v;if(typeof v!=='number')return v===null?'':typeof v==='string'?v:v?'TRUE':'FALSE';return String(Number(v.toPrecision(15)));};
const b=v=>Z(v)?v:typeof v==='boolean'?v:v===null?false:typeof v==='number'?v!==0:TF[v.toUpperCase()]??er(1);
const h=v=>Z(v)?v:Math.trunc(v);
const R=q=>q[0]==='g'?q[1]:null;
const S=q=>{const o=[];for(let u=q[1];u<=q[3];u++)for(let c=q[0];c<=q[2];c++)o.push(g(c,u));return o;};
const K=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const W=t=>typeof t==='number'?0:typeof t==='string'?'':false;
const y=(a,b)=>{a=a??W(b);b=b??W(a);const p=K(a),j=K(b);if(p!==j)return p<j?-1:1;if(p===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const N=a=>{const o=[];for(const x of a){const q=R(x),vs=q!==null?S(q):[n(e(x))];for(const v of vs){if(Z(v))return v;if(q===null||typeof v==='number')o.push(v);}}return o;};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||Z(x)||typeof x!==typeof v)continue;const o=y(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const v=(a,l)=>{if(a.length<1||a.length>2)return er(1);const t=s(e(a[0]));if(Z(t))return t;const q=a.length===2?h(n(e(a[1]))):1;if(Z(q))return q;if(q<0)return er(1);return l?t.slice(0,q):q===0?'':t.slice(-q);};
const p=(a,k)=>{if(a.length!==1)return er(1);let q=n(e(a[0]));if(Z(q))return q;q=fl(q);if(q<61||q>2958465)return er(5);return C(q)[k];};
const $={
SUM:a=>{const x=N(a);return x.pop?F(x.reduce((s,v)=>s+v,0)):x;},
AVERAGE:a=>{const x=N(a);return x.pop?x.length?F(x.reduce((s,v)=>s+v,0)/x.length):er(0):x;},
MIN:a=>{const x=N(a);return x.pop?x.length?x.reduce((m,v)=>v<m?v:m):0:x;},
MAX:a=>{const x=N(a);return x.pop?x.length?x.reduce((m,v)=>v>m?v:m):0:x;},
COUNT:a=>{let q=0;for(const x of a){const z=R(x);if(z!==null){for(const v of S(z))if(typeof v==='number')q++;continue;}const v=e(x),t=typeof v;if(t==='number'||t==='boolean'||t==='string'&&!Z(n(v)))q++;}return q;},
IF:a=>{if(a.length<2||a.length>3)return er(1);const c=b(e(a[0]));if(Z(c))return c;return c?e(a[1]):a.length===3?e(a[2]):false;},
VLOOKUP:a=>{if(a.length<3||a.length>4)return er(1);const v=e(a[0]);if(Z(v))return v;if(v===null)return er(4);const q=R(a[1]);if(q===null)return er(1);const c=h(n(e(a[2])));if(Z(c))return c;const p=a.length===4?b(e(a[3])):true;if(Z(p))return p;if(c<1)return er(1);if(c>q[2]-q[0]+1)return er(2);const k=L(v,S([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?er(4):g(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(a.length<2||a.length>3)return er(1);const q=R(a[0]);if(q===null)return er(1);let r=h(n(e(a[1])));if(Z(r))return r;let c=1;if(a.length===3){c=h(n(e(a[2])));if(Z(c))return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return er(1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return er(2);return g(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(a.length<2||a.length>3)return er(1);const v=e(a[0]);if(Z(v))return v;if(v===null)return er(4);const q=R(a[1]);if(q===null)return er(1);let t=1;if(a.length===3){t=h(n(e(a[2])));if(Z(t))return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return er(4);const k=L(v,S(q),t);return k<0?er(4):k+1;},
CONCAT:a=>{let q='';for(const x of a){const z=R(x);for(const v of z!==null?S(z):[e(x)]){const t=s(v);if(Z(t))return t;q+=t;}}return q;},
LEFT:a=>v(a,1),RIGHT:a=>v(a,0),
LEN:a=>{if(a.length!==1)return er(1);const t=s(e(a[0]));return Z(t)?t:t.length;},
DATE:a=>{if(a.length!==3)return er(1);const p=a.map(x=>h(n(e(x))));for(const q of p)if(Z(q))return q;const[y,m,d]=p;if(y<1900||y>9999)return er(5);const o=y*12+(m-1),u=fl(o/12),z=D(u,o-u*12+1,1)+(d-1);return z<61||z>2958465?er(5):z;},
YEAR:a=>p(a,0),MONTH:a=>p(a,1),DAY:a=>p(a,2)};
function B(o,a,b){if(o==='&'){const x=s(a),y=s(b);return Z(x)?x:Z(y)?y:x+y;}if('<=>'.includes(o[0])){if(Z(a))return a;if(Z(b))return b;const q=y(a,b);return eval('q'+(o==='='?'==':o==='<>'?'!=':o)+'0');}const x=n(a);if(Z(x))return x;const q=n(b);if(Z(q))return q;if(o==='/')return q===0?er(0):F(x/q);if(o!=='+'&&o!=='-'&&o!=='*'){if(x===0)return q===0?er(5):q<0?er(0):0;const z=Math.pow(x,q);return Number.isNaN(z)?er(5):F(z);}return F({'+':x+q,'-':x-q,'*':x*q}[o]);}
function e(q){const k=q[0];if(k==='l')return q[1];if(k==='g')return q[2]?g(q[1][0],q[1][1]):er(1);if(k==='f')return $[q[1]]?$[q[1]](q[2]):er(3);if(k==='n'){if(q[1]==='+')return e(q[2]);const x=n(e(q[2]));return Z(x)?x:-x;}if(k==='p'){const x=n(e(q[1]));return Z(x)?x:x/100;}return B(q[1],e(q[2]),e(q[3]));}
return o.map(q=>{const[c,u]=A(q),v=g(c,u);return q+'\t'+(Z(v)?['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'][v.e]:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):v===null?'0':String(v))+'\n';}).join('');
}
for(const id of fs.readdirSync(f).sort()){fs.mkdirSync(g+'/'+id,{recursive:true});fs.writeFileSync(g+'/'+id+'/values.txt',w(fs.readFileSync(f+'/'+id+'/workbook.txt','utf8')));}
