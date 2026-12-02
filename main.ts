import*as f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const e=c=>({e:c}),[V,U,A,R,D,M]=['#VALUE!','#NUM!','#N/A','#REF!','#DIV/0!','#NAME?'].map(e);
const NR=/^\s*([+-]?(\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const num=v=>typeof v=='number'?v:v==null?0:v?.e?v:typeof v=='boolean'?v?1:0:(m=>m?m[3]?+m[1]/100:+m[1]:V)(NR.exec(v));
const txt=v=>typeof v=='string'?v:v==null?'':v?.e?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':String(+v.toPrecision(15));
const bl=v=>typeof v=='boolean'?v:v?.e?v:v==null?false:typeof v=='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,t)=>v??[0,'',false][rk(t)];
const ord=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);return x!=y?x<y?-1:1:x==1?(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0):a<b?-1:a>b?1:0};
const fin=x=>isFinite(x)?x:U;
const w=v=>v?.e?v:Math.trunc(v);
const T=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function ps(s,d){const ts=[];let m;T.lastIndex=0;while(m=T.exec(s))ts.push(m);let i=0;const op=v=>ts[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(o.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,n()];return a};
const pr=()=>{const t=ts[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1)];if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);return['g',d[d.push([Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])])-1],p===q]}if(t[4]){const u=t[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',u,a]}return{TRUE:['l',true],FALSE:['l',false]}[u]||['m',u]}if(t[5]==='('){const x=cm();i++;return x}return['m','']};
const un=()=>op('-')?(i++,['b','-',['l',0],un()]):op('+')?(i++,un()):pr();
const pc=()=>{let a=un();for(;op('%');i++)a=['b','/',a,['l',100]];return a};
const cm=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<>><=>=');
return cm()}
const EP=Date.UTC(1899,11,30);
function wb(text){
const cells=new Map(),ol=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r};
if(s[0]=='='){x.a=ps(s.slice(1),x.d=[]);ol.push([ref,c,r])}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s!==''&&+s==s?+s:s;
cells.set(r*32+c,x)}
const fs=[...cells.values()].filter(x=>x.a);
const dp=new Map();
for(const f of fs){const o=new Set();for(const r of f.d)for(const x of fs)if(x.c>=r[0]&&x.c<=r[2]&&x.r>=r[1]&&x.r<=r[3])o.add(x);dp.set(f,o)}
const cir=new Set();
for(const f of fs){const seen=new Set([f]),st=[...dp.get(f)];let hit=false;while(st.length){const v=st.pop();if(v===f){hit=true;break}if(seen.has(v))continue;seen.add(v);for(const u of dp.get(v))st.push(u)}if(hit)cir.add(f)}
const get=(c,r)=>{const x=cells.get(r*32+c);if(!x||!x.a)return x&&x.v;if(cir.has(x))return e('#CIRC!');if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const rc=n=>n[0]=='g'?n[1]:null;
const cof=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q?cof(q):[ev(n)]){const u=q?v:num(v);if(u?.e)return u;if(typeof u=='number')o.push(u)}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x?.e||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const G=(f,l,h)=>a=>a.length<l||a.length>h?V:f(a);
const Z=a=>w(num(ev(a)));
const ag=(a,f)=>{const x=nums(a);return x?.e?x:f(x)};
const sm=x=>x.reduce((s,v)=>s+v,0);
const vr=a=>{const v=ev(a[0]);if(v?.e)return v;if(v==null)return A;const q=rc(a[1]);return q?[v,q]:V};
const F={
SUM:a=>ag(a,x=>fin(sm(x))),
AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):D),
MIN:a=>ag(a,x=>x.reduce((m,v)=>v<m?v:m,x[0]||0)),
MAX:a=>ag(a,x=>x.reduce((m,v)=>v>m?v:m,x[0]||0)),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)n+=cof(q).filter(v=>typeof v=='number').length;else{const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&!num(v)?.e)n++}}return n},
IF:G(a=>{const c=bl(ev(a[0]));if(c?.e)return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},2,3),
VLOOKUP:G(a=>{const r=vr(a);if(r?.e)return r;const[v,q]=r;const c=Z(a[2]);if(c?.e)return c;const ap=a.length==4?bl(ev(a[3])):true;if(ap?.e)return ap;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=look(v,cof([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?A:get(q[0]+c-1,q[1]+k)},3,4),
INDEX:G(a=>{const q=rc(a[0]);if(!q)return V;let r=Z(a[1]);if(r?.e)return r;let c=1;if(a.length==3){c=Z(a[2]);if(c?.e)return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return get(q[0]+c-1,q[1]+r-1)},2,3),
MATCH:G(a=>{const r=vr(a);if(r?.e)return r;const[v,q]=r;let t=1;if(a.length==3){t=Z(a[2]);if(t?.e)return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=look(v,cof(q),t);return k<0?A:k+1},2,3),
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cof(q):[ev(x)]){const t=txt(v);if(t?.e)return t;s+=t}}return s},
LEFT:G(a=>side(a,1),1,2),RIGHT:G(a=>side(a,0),1,2),
LEN:G(a=>{const t=txt(ev(a[0]));return t?.e?t:t.length},1,1),
DATE:G(a=>{const p=[];for(const x of a){const v=Z(x);if(v?.e)return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return U;const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s<61||s>2958465?U:s},3,3),
YEAR:G(a=>part(a,0),1,1),MONTH:G(a=>part(a,1),1,1),DAY:G(a=>part(a,2),1,1)};
function side(a,l){const t=txt(ev(a[0]));if(t?.e)return t;const n=a.length==2?Z(a[1]):1;if(n?.e)return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function part(a,k){let n=num(ev(a[0]));if(n?.e)return n;n=Math.floor(n);if(n<61||n>2958465)return U;const d=new Date(n*864e5+EP);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const bn=(op,a,b)=>{if(op=='&'){const s=txt(a);if(s?.e)return s;const t=txt(b);return t?.e?t:s+t}if(op[0]=='='||op[0]=='<'||op[0]=='>'){if(a?.e)return a;if(b?.e)return b;const o=ord(a,b);return eval('o'+(op=='='?'==':op=='<>'?'!=':op)+'0')}const x=num(a);if(x?.e)return x;const y=num(b);if(y?.e)return y;if(op!=='^')return op=='/'&&y==0?D:fin(op=='+'?x+y:op=='-'?x-y:op=='*'?x*y:x/y);if(x==0&&y==0)return U;if(x==0&&y<0)return D;const p=Math.pow(x,y);return p!=p?U:fin(p)};
const ev=n=>{const k=n[0];if(k=='l')return n[1];if(k=='g')return n[2]?get(n[1][0],n[1][1]):V;if(k=='m')return M;if(k=='f')return(F[n[1]]||(()=>M))(n[2]);return bn(n[1],ev(n[2]),ev(n[3]))};
const fmt=v=>v?.e?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':String(v||0);
return ol.map(([f,c,r])=>f+'\t'+fmt(get(c,r))+'\n').join('')}
for(const id of f.readdirSync(I))f.mkdirSync(O+'/'+id,{recursive:true}),f.writeFileSync(O+'/'+id+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))
