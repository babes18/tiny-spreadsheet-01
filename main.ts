import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',Q=E.MAKEFUN_OUTPUT_DIR??'/output';
const e=c=>({e:c});
const D={v:'#VALUE!',n:'#NUM!',d:'#DIV/0!',a:'#N/A',r:'#REF!',c:'#CIRC!',m:'#NAME?'};
let m,q;
const K=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
 let t=[],i=0;
 K.lastIndex=0;
 while(m=K.exec(s))t.push(m);
 const o=v=>t[i]?.[5]===v;
 const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=[3,t[i++][5],a,n()];return a};
 const r=()=>{
  const u=t[i++];
  if(u[1])return[0,+u[1]];
  if(u[2])return[0,u[2].slice(1,-1).replace(/""/g,'"')];
  if(u[3]){
   const[p,v=p]=u[3].replace(/\$/g,'').split(':').map(at);
   return[1,{c1:Math.min(p[0],v[0]),r1:Math.min(p[1],v[1]),c2:Math.max(p[0],v[0]),r2:Math.max(p[1],v[1])},p===v];
  }
  if(u[4]){
   const w=u[4].toUpperCase(),a=[];
   if(!o('('))return w==='TRUE'?[0,!0]:w==='FALSE'?[0,!1]:[6,w];
   for(i++;!o(')');o(',')&&i++)a.push(c());
   i++;
   return[2,w,a];
  }
  const x=c();
  i++;
  return x;
 };
 const u=()=>o('-')||o('+')?[4,t[i++][5],u()]:r();
 const p=()=>{let a=u();for(;o('%');i++)a=[5,a];return a};
 const c=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce((n,x)=>b(n,x),p);
 return c();
}
const N=v=>v===+v?v:v==null?0:v?.e?v:v===!!v?+v:(m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?m[2]?+m[1]/100:+m[1]:e(D.v);
const S=v=>v+''===v?v:v==null?'':v?.e?v:v===!!v?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const B=v=>v===!!v?v:v?.e?v:v==null?!1:v===+v?!!v:(q=v.toUpperCase())=='TRUE'?!0:q=='FALSE'?!1:e(D.v);
const T=v=>v===+v?0:v+''===v?1:2;
const H=t=>[0,'',!1][t];
const O=(a,b)=>{
 a??=H(T(b));b??=H(T(a));
 const x=T(a),y=T(b);
 if(x!=y)return x<y?-1:1;
 if(x==1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}
 return a<b?-1:a>b?1:0;
};
const W=x=>isFinite(x)?x:e(D.n);
function G(t){
 const A={},L=[],F=[];
 for(const n of t.trim().split('\n')){
  const[a,s]=n.split('\t'),[c,r]=at(a),x={c,r};
  if(s[0]==='=')(x.a=P(s.slice(1))),x.f=1,L.push(a),F.push(x);
  else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  A[r*32+c]=x;
 }
 for(const f of F){
  const d=[];
  const w=n=>{
   if(n[0]===1){
    if(n[2]){const g=A[n[1].r1*32+n[1].c1];if(g?.f)d.push(g)}
    else for(const g of F)if(g.c>=n[1].c1&&g.c<=n[1].c2&&g.r>=n[1].r1&&g.r<=n[1].r2)d.push(g);
   }else if(n[0]===3){w(n[2]);w(n[3])}
   else if(n[0]===4)w(n[2]);
   else if(n[0]===5)w(n[1]);
   else if(n[0]===2)for(const a of n[2])w(a);
  };
  w(f.a);
  f.d=d;
 }
 {
  let n=0;
  const s=[];
  const v=x=>{
   x.i=x.l=n++;
   s.push(x);x.o=1;
   for(const w of x.d){
    if(w.i===undefined){v(w);x.l=Math.min(x.l,w.l)}
    else if(w.o)x.l=Math.min(x.l,w.i);
   }
   if(x.l===x.i){
    let y,k=0;
    do{y=s.pop();y.o=0;y.y=1;k++}while(y!==x);
    if(k<2&&!x.d.includes(x))x.y=0;
   }
  };
  for(const f of F)if(f.i===undefined)v(f);
 }
 const g=(c,r)=>{
  const x=A[r*32+c];
  if(!x)return null;
  if(!x.f)return x.v;
  if(x.y)return e(D.c);
  if(x.v===undefined&&(x.v=Y(x.a))===null)x.v=0;
  return x.v;
 };
 const Q=n=>n[0]===1?n[1]:null;
 const X=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(g(c,r));return o};
 const M=a=>{
  const o=[];
  for(const n of a){
   const q=Q(n);
   if(q!==null){for(const v of X(q)){if(v?.e)return v;v===+v&&o.push(v)}}
   else{const v=N(Y(n));if(v?.e)return v;o.push(v)}
  }
  return o;
 };
 const U=(v,l,t)=>{
  let f=-1;
  for(let k=0;k<l.length;k++){
   const x=l[k];
   if(x!==null&&!x?.e&&T(x)===T(v)){
    const o=O(x,v);
    if(!t){if(!o)return k}
    else if(t>0?o<1:o>-1)f=k;
    else break;
   }
  }
  return f;
 };
 const J=v=>v?.e?v:Math.trunc(v);
 const K=(a,l,h)=>a.length>=l&&a.length<=h;
 const $=a=>J(N(Y(a)));
 const h=(a,l)=>{
  if(!K(a,1,2))return e(D.v);
  const t=S(Y(a[0]));
  if(t?.e)return t;
  const n=a.length>1?$(a[1]):1;
  if(n?.e)return n;
  if(n<0)return e(D.v);
  return l?t.slice(0,n):n===0?'':t.slice(-n);
 };
 const p=(a,k)=>{
  if(!K(a,1,1))return e(D.v);
  let n=N(Y(a[0]));
  if(n?.e)return n;
  n=Math.floor(n);
  if(n<61||n>2958465)return e(D.n);
  const d=new Date((n-25569)*864e5);
  return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
 };
 const ex=(a,h)=>{const x=M(a);if(x?.e)return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
 const V2=(a,l,h)=>{if(!K(a,l,h))return e(D.v);const v=Y(a[0]);if(v?.e)return v;if(v===null)return e(D.a);const q=Q(a[1]);if(q===null)return e(D.v);return[v,q]};
 const FN={
  SUM:a=>{const x=M(a);return x?.e?x:W(x.reduce((s,y)=>s+y,0))},
  AVERAGE:a=>{const x=M(a);if(x?.e)return x;if(!x.length)return e(D.d);return W(x.reduce((s,y)=>s+y,0)/x.length)},
  MIN:a=>ex(a,0),
  MAX:a=>ex(a,1),
  COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q!==null){for(const v of X(q))if(v===+v)n++;continue}const v=Y(x);if(v===+v)n++;else if(v===!!v||(v+''===v&&!N(v)?.e))n++}return n},
  IF:a=>{
   if(!K(a,2,3))return e(D.v);
   const c=B(Y(a[0]));
   if(c?.e)return c;
   return c?Y(a[1]):a.length===3?Y(a[2]):!1;
  },
  VLOOKUP:a=>{
   const r=V2(a,3,4);
   if(r.e)return r;
   const[v,q]=r;
   const c=$(a[2]);
   if(c?.e)return c;
   const x=a.length===4?B(Y(a[3])):!0;
   if(x?.e)return x;
   if(c<1)return e(D.v);
   if(c>q.c2-q.c1+1)return e(D.r);
   const k=U(v,X({...q,c2:q.c1}),x?1:0);
   if(k<0)return e(D.a);
   return g(q.c1+c-1,q.r1+k);
  },
  INDEX:a=>{
   if(!K(a,2,3))return e(D.v);
   const q=Q(a[0]);
   if(q===null)return e(D.v);
   let r=$(a[1]);
   if(r?.e)return r;
   let c=1;
   if(a.length===3){c=$(a[2]);if(c?.e)return c}
   else if(q.r1===q.r2&&q.c2>q.c1){c=r;r=1}
   if(r<1||c<1)return e(D.v);
   if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return e(D.r);
   return g(q.c1+c-1,q.r1+r-1);
  },
  MATCH:a=>{
   const r=V2(a,2,3);
   if(r.e)return r;
   const[v,q]=r;
   let t=1;
   if(a.length===3){t=$(a[2]);if(t?.e)return t;t=Math.sign(t)}
   if(q.r1!==q.r2&&q.c1!==q.c2)return e(D.a);
   const k=U(v,X(q),t);
   return k<0?e(D.a):k+1;
  },
  CONCAT:a=>{
   let s='';
   for(const x of a){const q=Q(x);for(const v of q!==null?X(q):[Y(x)]){const t=S(v);if(t?.e)return t;s+=t}}
   return s;
  },
  LEFT:a=>h(a,1),
  RIGHT:a=>h(a,0),
  LEN:a=>{
   if(!K(a,1,1))return e(D.v);
   const t=S(Y(a[0]));
   return t?.e?t:t.length;
  },
  DATE:a=>{
   if(!K(a,3,3))return e(D.v);
   const p=a.map($);
   for(const v of p)if(v?.e)return v;
   const[y,m,d]=p;
   if(y<1900||y>9999)return e(D.n);
   const s=Date.UTC(y,m-1,d)/864e5+25569;
   if(!(s>=61&&s<=2958465))return e(D.n);
   return s;
  },
  YEAR:a=>p(a,0),
  MONTH:a=>p(a,1),
  DAY:a=>p(a,2),
 };
 function y(o,a,b){
  if(o==='&'){
   const s=S(a);
   if(s?.e)return s;
   const t=S(b);
   return t?.e?t:s+t;
  }
  if('<>=<='.includes(o)){
   if(a?.e)return a;
   if(b?.e)return b;
   const k=O(a,b);
   return o==='='?k===0:o==='<>'?k!==0:o==='<'?k<0:o==='>'?k>0:o==='<='?k<=0:k>=0;
  }
  const x=N(a);
  if(x?.e)return x;
  const u=N(b);
  if(u?.e)return u;
  if(o==='+')return W(x+u);
  if(o==='-')return W(x-u);
  if(o==='*')return W(x*u);
  if(o==='/')return u===0?e(D.d):W(x/u);
  if(x===0&&u===0)return e(D.n);
  if(x===0&&u<0)return e(D.d);
  const p=x**u;
  return p!==p?e(D.n):W(p);
 }
 function Y(n){
  const[k,a,b,c]=n;
  if(k===0)return a;
  if(k===6)return e(D.m);
  if(k===1)return b?g(a.c1,a.r1):e(D.v);
  if(k===4){
   if(a==='+')return Y(b);
   const x=N(Y(b));
   return x?.e?x:-x||0;
  }
  if(k===5){
   const x=N(Y(a));
   return x?.e?x:x/100;
  }
  if(k===2){
   const f=FN[a];
   return f===undefined?e(D.m):f(b);
  }
  return y(a,Y(b),Y(c));
 }
 const z=v=>v==null?'0':v.e?v.e:v+''===v?JSON.stringify(v):v===!!v?v?'TRUE':'FALSE':String(v||0);
 return L.map(r=>r+'\t'+z(g(...at(r)))+'\n').join('');
}
for(const i of readdirSync(I)){
 mkdirSync(Q+'/'+i,{recursive:!0});
 writeFileSync(Q+'/'+i+'/values.txt',G(readFileSync(I+'/'+i+'/workbook.txt','utf8')));
}
