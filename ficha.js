// Lê a ficha de treino escrita em texto e cuida dos registros. Sem tela, para dar para testar.
(function(raiz){
const DIAS=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
const txt=(s,n)=>String(s??'').replace(/\s+/g,' ').trim().slice(0,n);
const RD=/^[*#\s]*(domingo|segunda|ter[cç]a|quarta|quinta|sexta|s[aá]bado)(?:[- ]feira)?[*\s]*(?:[:\-–—]\s*(.*)|)$/i,RS=/\d+\s*[x×]\s*\d+(?:\s*(?:[-–—]|a)\s*\d+)?/i;
const chave=(n,h)=>norm(n)+'|'+norm(h);
// "Segunda: título" abre um dia. As linhas seguintes são "Exercício | séries | detalhe".
function ler(t){const plano={},erros=[];let d=null;
for(const l0 of String(t).split(/\r?\n/)){const l=l0.replace(/^\s*[-•*]\s+/,'').trim();if(!l)continue;let m;
if(m=l.normalize('NFC').match(RD)){d=DIAS.findIndex(x=>norm(x)===norm(m[1]));plano[d]={t:txt((m[2]||'').replace(/\*/g,''),40),ex:[]};continue}
if(d===null){erros.push(l);continue}
let n,s='',h='';if(l.includes('|'))[n,s='',h='']=l.split('|');else if((m=l.match(RS))&&m.index>0){n=l.slice(0,m.index);s=m[0];h=l.slice(m.index+m[0].length)}else n=l;
n=txt(n.replace(/[\s,:–-]+$/,''),50);if(!n){erros.push(l);continue}
s=txt(s,24).replace(/(\d)\s*x\s*(?=\d)/i,'$1×').replace(/(\d)\s*(?:-|a)\s*(?=\d)/,'$1–');h=txt(h.replace(/^[\s,()–-]+|[\s)]+$/g,''),40);
if(plano[d].ex.some(e=>chave(e.n,e.h)===chave(n,h))){erros.push(l+' (repetido no mesmo dia)');continue}
plano[d].ex.push({n,s,h})}
for(const k in plano)if(!plano[k].ex.length)delete plano[k];
return{plano,erros}}
const ordem=[1,2,3,4,5,6,0];
const escrever=p=>ordem.filter(d=>p[d]).map(d=>`${DIAS[d]}: ${p[d].t}\n`+p[d].ex.map(e=>[e.n,e.s,e.h].join(' | ').replace(/( \| )+$/,'')).join('\n')).join('\n\n');
const kg=v=>{const x=+String(v??'').trim().replace(',','.');return String(v??'').trim()&&isFinite(x)&&x>0&&x<=999?Math.round(x*100)/100:null};
// Aceita só o que tem o formato certo, venha do navegador ou de um backup.
function limpar(s){const r={v:1,plano:{},log:{}};if(!s||typeof s!=='object')return r;
for(const d of ordem){const p=s.plano?.[d];if(p&&Array.isArray(p.ex)){const ex=p.ex.filter(e=>txt(e?.n,50)).map(e=>({n:txt(e.n,50),s:txt(e.s,24),h:txt(e.h,40)}));if(ex.length)r.plano[d]={t:txt(p.t,40),ex}}}
for(const [dia,W] of Object.entries(s.log||{}))if(/^\d{4}-\d{2}-\d{2}$/.test(dia)&&W&&typeof W==='object')for(const d of ordem){const w=W[d];if(!w||!w.ex||typeof w.ex!=='object')continue;const ex={};
for(const e of Object.values(w.ex)){const n=txt(e?.n,50),k=kg(e?.kg);if(n&&(e.ok||k))ex[chave(n,txt(e.h,40))]={n,h:txt(e.h,40),s:txt(e.s,24),...(e.ok?{ok:1}:{}),...(k?{kg:k}:{})}}
if(Object.keys(ex).length)(r.log[dia]??={})[d]={t:txt(w.t,40),tot:Math.max(1,Math.min(60,Math.round(+w.tot)||Object.keys(ex).length)),ex}}
return r}
// Junta um backup sem apagar nem trocar o que já está no aparelho.
function juntar(a,b0){const b=limpar(b0),r=limpar(a);if(!Object.keys(r.plano).length)r.plano=b.plano;
for(const [dia,W] of Object.entries(b.log))for(const [d,w] of Object.entries(W)){const L=r.log[dia]??={};if(!L[d])L[d]=w;else for(const [k,e] of Object.entries(w.ex))L[d].ex[k]??=e}
return r}
const feitos=w=>w?Object.values(w.ex).filter(e=>e.ok).length:0;
// Cargas anotadas em exercícios marcados como feitos, da mais antiga à mais nova.
function cargas(log,k){const L=[];for(const dia of Object.keys(log).sort()){const v=Object.values(log[dia]).map(w=>w.ex[k]).filter(e=>e&&e.ok&&e.kg).map(e=>e.kg);if(v.length)L.push({dia,kg:Math.max(...v)})}return L}
const api={DIAS,ordem,norm,chave,ler,escrever,kg,limpar,juntar,feitos,cargas};
if(typeof module!=='undefined')module.exports=api;else raiz.Ficha=api;
})(this);
