import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)],F=Math.floor,E=c=>({e:c}),e=v=>v?.e,Q=v=>typeof v=='number',S=v=>typeof v=='string',L=v=>typeof v=='boolean',E1=E('#VALUE!'),E2=E('#N/A'),E3=E('#REF!'),E4=E('#NUM!'),E5=E('#DIV/0!'),E6=E('#NAME?'),E7=E('#CIRC!');
const D=(y,m,d)=>{y-=m<=2;const a=F(y/400),o=y-a*400;return a*146097+o*365+F(o/4)-F(o/100)+F((153*(m+(m>2?-3:9))+2)/5)+d-719469;};
function P(s){
 const t=[];let m,i=0;K.lastIndex=0;
 for(;m=K.exec(s);)t.push(m);
 const o=v=>t[i]?.[5]===v,b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;},p=()=>{
  const u=t[i++];
  if(u[1])return['l',+u[1]];
  if(u[2])return['l',u[2].slice(1,-1).replaceAll('""','"')];
  if(u[3]){const a=u[3].replaceAll('$','').split(':'),x=at(a[0]),y=a[1]?at(a[1]):x;return a[1]?['g',x[0]<y[0]?x[0]:y[0],x[1]<y[1]?x[1]:y[1],x[0]>y[0]?x[0]:y[0],x[1]>y[1]?x[1]:y[1]]:['r',x[0],x[1]];}
  if(u[4]){const w=u[4].toUpperCase();
   if(o('(')){const a=[];i++;for(;!o(')');a.push(c()))if(o(','))i++;i++;return['f',w,a];}
   return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w];}
  const q=c();i++;return q;};
 const u=()=>o('-')||o('+')?['n',t[i++][5],u()]:p(),y=()=>{let a=u();for(;o('%');i++)a=['p',a];return a;},c=b(b(b(b(b(y,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
 return c();
}
function W(x){
 const m=new Map();
 for(const l of x.split('\n')){
  if(!l)continue;
  const y=l.split('\t'),[c,r]=at(y[0]),s=y[1],d={c,r,f:y[0]};
  if(s[0]=='=')d.a=P(s.slice(1));
  else d.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
  m.set(r*32+c,d);
 }
 const A=[...m.values()].filter(d=>d.a),G=new Map();
 for(const f of A){
  const o=new Set(),w=n=>{
   if(!Array.isArray(n))return;
   if(n[0]=='r'){const d=m.get(n[2]*32+n[1]);if(d&&d.a)o.add(d);}
   else if(n[0]=='g'){for(const d of A)if(d.c>=n[1]&&d.c<=n[3]&&d.r>=n[2]&&d.r<=n[4])o.add(d);}
   else for(const a of n)if(Array.isArray(a))w(a);
  };
  w(f.a);G.set(f,[...o]);
 }
 const Y=new Set();
 for(const f of A){
  const s=new Set(),q=[...G.get(f)];
  while(q.length){const d=q.pop();if(d===f){Y.add(f);break;}if(!s.has(d)){s.add(d);q.push(...G.get(d));}}
 }
 const $=v=>e(v)?v:Math.trunc(v),n=v=>Number.isFinite(v)?v:E4,N=v=>Q(v)?v:v===null?0:e(v)?v:L(v)?+v:(q=>q?+q[1]/(q[2]?100:1):E1)(/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v)),T=v=>S(v)?v:v===null?'':e(v)?v:L(v)?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15),B=v=>L(v)?v:e(v)?v:v===null?false:Q(v)?v!==0:({TRUE:1,FALSE:0}[v.toUpperCase()]??E1),k=v=>Q(v)?0:S(v)?1:2,p=(a,b)=>{
  if(a===null)a=Q(b)?0:S(b)?'':false;
  if(b===null)b=Q(a)?0:S(a)?'':false;
  const x=k(a),y=k(b);
  if(x!==y)return x<y?-1:1;
  if(x===1){const s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:s>t?1:0;}
  return a<b?-1:a>b?1:0;
 },y=(a,b)=>a!==null&&b!==null&&!e(a)&&!e(b)&&k(a)===k(b),h=s=>s[0]=='r'?[s[1],s[2],s[1],s[2]]:s[0]=='g'?s.slice(1):null;
 const g=(c,r)=>{const d=m.get(r*32+c);return!d?null:!d.a?d.v:Y.has(d)?E7:d.v===undefined?d.v=ev(d.a)??0:d.v;};
 const l=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(g(x,r));return o;},
 w=a=>{const o=[];for(const n of a){const q=h(n);if(q){for(const v of l(q)){if(e(v))return v;if(Q(v))o.push(v);}}else{const v=N(ev(n));if(e(v))return v;o.push(v);}}return o;},
 M=(v,a,t)=>{let f=-1;for(let k=0;k<a.length;k++){const s=a[k];if(!y(s,v))continue;const o=p(s,v);if(!t){if(!o)return k;}else if(o*(t||-1)<=0)f=k;else break;}return f;},
 z=(a,s,t)=>a.length>=s&&a.length<=t;
 const su=s=>s.reduce((t,q)=>t+q,0),ag=(a,f)=>{const s=w(a);return e(s)?s:f(s);},ex=(s,h)=>{let t=s.length?s[0]:0;for(const q of s)if(h?q>t:q<t)t=q;return t;},cv=a=>$(N(ev(a)));
 function j(a,s){
  if(!z(a,1,2))return E1;
  const t=T(ev(a[0]));if(e(t))return t;
  const n=a[1]?cv(a[1]):1;
  if(e(n))return n;
  if(n<0)return E1;
  return s?t.slice(0,n):n===0?'':t.slice(-n);
 }
 function J(a,k){
  if(!z(a,1,1))return E1;
  let n=N(ev(a[0]));if(e(n))return n;
  n=F(n);
  if(n<61||n>2958465)return E4;
  const d=new Date((n-25569)*864e5);
  return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
 }
 const U={
  SUM:a=>ag(a,s=>n(su(s))),
  AVERAGE:a=>ag(a,s=>s.length?n(su(s)/s.length):E5),
  MIN:a=>ag(a,s=>ex(s,0)),
  MAX:a=>ag(a,s=>ex(s,1)),
  COUNT:a=>{let t=0;for(const s of a){const q=h(s),v=q?l(q):[ev(s)];for(const u of v)if(Q(u))t++;else if(!q&&(L(u)||S(u)&&!e(N(u))))t++;}return t;},
  IF:a=>!z(a,2,3)?E1:(c=>e(c)?c:c?ev(a[1]):a[2]?ev(a[2]):false)(B(ev(a[0]))),
  VLOOKUP:a=>{if(!z(a,3,4))return E1;const v=ev(a[0]);if(e(v))return v;if(v===null)return E2;const q=h(a[1]);if(!q)return E1;const c=cv(a[2]);if(e(c))return c;const t=a[3]?B(ev(a[3])):true;if(e(t))return t;if(c<1||c>q[2]-q[0]+1)return c<1?E1:E3;const k=M(v,l([q[0],q[1],q[0],q[3]]),t?1:0);return k<0?E2:g(q[0]+c-1,q[1]+k);},
  INDEX:a=>{if(!z(a,2,3))return E1;const q=h(a[0]);if(!q)return E1;let r=cv(a[1]);if(e(r))return r;let c=1;if(a[2]){c=cv(a[2]);if(e(c))return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return r<1||c<1?E1:E3;return g(q[0]+c-1,q[1]+r-1);},
  MATCH:a=>{if(!z(a,2,3))return E1;const v=ev(a[0]);if(e(v))return v;if(v===null)return E2;const q=h(a[1]);if(!q)return E1;let t=1;if(a[2]){t=cv(a[2]);if(e(t))return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return E2;const k=M(v,l(q),t);return k<0?E2:k+1;},
  CONCAT:a=>{let s='';for(const n of a)for(const v of h(n)?l(h(n)):[ev(n)]){const t=T(v);if(e(t))return t;s+=t;}return s;},
  LEFT:a=>j(a,1),
  RIGHT:a=>j(a,0),
  LEN:a=>!z(a,1,1)?E1:(t=>e(t)?t:t.length)(T(ev(a[0]))),
  DATE:a=>{if(!z(a,3,3))return E1;const q=a.map(cv),w=q.find(e);if(w)return w;if(q[0]<1900||q[0]>9999)return E4;const o=q[0]*12+q[1]-1,s=F(o/12),t=D(s,o-s*12+1,1)+q[2]+25568;return t<61||t>2958465?E4:t;},
  YEAR:a=>J(a,0),
  MONTH:a=>J(a,1),
  DAY:a=>J(a,2),
 };
 function b(o,a,c){
  if(o=='&'){const s=T(a);if(e(s))return s;const t=T(c);return e(t)?t:s+t;}
  if('=<>'.includes(o[0])){
   if(e(a))return a;if(e(c))return c;
   const q=p(a,c);
   return{'=':q===0,'<>':q!==0,'<':q<0,'>':q>0,'<=':q<=0,'>=':q>=0}[o];
  }
  const s=N(a);if(e(s))return s;
  const t=N(c);if(e(t))return t;
  if('+-*'.includes(o))return n(o=='+'?s+t:o=='-'?s-t:s*t);
  if(o==='/')return!t?E5:n(s/t);
  if(!s&&!t)return E4;
  if(!s&&t<0)return E5;
  const q=Math.pow(s,t);
  return q!==q?E4:n(q);
 }
 function ev(n){
  const k=n[0];
  if(k=='l')return n[1];
  if(k=='r')return g(n[1],n[2]);
  if(k=='g')return E1;
  if(k=='m')return E6;
  if(k=='n'){const v=ev(n[2]);if(n[1]==='+')return v;const t=N(v);return e(t)?t:-t||0;}
  if(k=='p'){const t=N(ev(n[1]));return e(t)?t:t/100;}
  if(k=='f')return U[n[1]]?.(n[2])??E6;
  return b(n[1],ev(n[2]),ev(n[3]));
 }
 const f=v=>e(v)?v.e:L(v)?(v?'TRUE':'FALSE'):S(v)?JSON.stringify(v):v===null?'0':''+(v||0);
 return[...m.values()].filter(d=>d.a).map(d=>d.f+'\t'+f(g(d.c,d.r))+'\n').join('');
}
for(const i of fs.readdirSync(I).sort()){const o=O+'/'+i;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',W(fs.readFileSync(I+'/'+i+'/workbook.txt','utf8')));}
