// Tela Hoje: junta bike, academia e proteína. Só lê os dados guardados; nunca grava nada.
'use strict';
{
const raiz=document.getElementById('hojeBox').attachShadow({mode:'open'});
const ds=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,mais=(k,n)=>{const d=new Date(k+'T12:00');d.setDate(d.getDate()+n);return ds(d)},segunda=k=>mais(k,-((new Date(k+'T12:00').getDay()+6)%7));
const nf=(x,d=0)=>(+x).toLocaleString('pt-BR',{maximumFractionDigits:d}),dias=n=>n===1?'1 dia':n+' dias',el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const abre=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return{}}};
raiz.innerHTML=`<style>${document.getElementById('v-prot').shadowRoot?.querySelector('style')?.textContent||''}
.vai{display:grid;grid-template-columns:minmax(0,1fr) 24px;gap:4px 12px;align-items:center;width:100%;text-align:start;font:inherit;color:inherit;cursor:pointer}
.vai>svg{width:20px;height:20px;color:var(--mut);grid-row:1/3;grid-column:2}.vai .n{font-size:15px;color:var(--mut);font-weight:500}.vai .v{font-size:22px;line-height:1.2;font-weight:600;letter-spacing:-.03em;overflow-wrap:anywhere}
.vai .bar{grid-column:1/-1;height:16px;margin:10px 0 2px}.vai .bar span{border-radius:8px}.vai .d{grid-column:1/-1;font-size:15px;color:var(--mut)}
.seq{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.seq b{font-size:52px;line-height:1;font-weight:600;letter-spacing:-.05em}.seq span{font-size:17px;font-weight:600}
table{width:100%;border-collapse:collapse;table-layout:fixed;margin-top:18px}th{font-weight:500;font-size:15px;color:var(--mut);padding:0;height:36px}th[scope=row]{text-align:start;color:var(--ink)}col.p{width:84px}
th.h{color:var(--ink);font-weight:600}td{padding:0;text-align:center}td i{display:inline-block;width:20px;height:20px;border-radius:50%;background:var(--track);vertical-align:middle}td i.on{background:var(--lime);box-shadow:inset 0 0 0 2px #111110}td i.fut{background:none;box-shadow:inset 0 0 0 1.500px var(--track)}
.so{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
</style>
<h2 id="data" style="margin:4px 0 14px"></h2><div id="cards"></div>
<section class="card"><h2>Sequência</h2><div class="seq"><b id="n"></b><span id="nT"></span></div><p class="lab" id="txt" style="margin:8px 0 0"></p>
<table><caption class="so">O que foi feito em cada dia desta semana</caption><colgroup><col class="p"></colgroup><thead><tr id="cab"></tr></thead><tbody id="corpo"></tbody></table><p class="note" id="nota"></p></section>`;
const $=id=>raiz.getElementById(id);
// Uma semana conta quando os dias com bike ou academia chegam à quantidade escolhida em Metas. Bike e academia no mesmo dia valem um dia.
function sequencia(ativos,precisa,h){const c={};for(const k of ativos){const w=segunda(k);c[w]=(c[w]||0)+1}
const ok=w=>(c[w]||0)>=precisa,w0=segunda(h),feitos=c[w0]||0;let w=ok(w0)?w0:mais(w0,-7),n=0;while(ok(w)){n++;w=mais(w,-7)}return{n,feitos,garantida:ok(w0)}}
function cartao(aba,nome,valor,partes,det){const b=el('button','card vai');b.type='button';b.append(el('span','n',nome));b.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>');b.append(el('span','v',valor));
if(partes){const r=el('span','bar');for(const [w,p] of partes){const s=el('span'),i=el('i');s.style.setProperty('--w',w);i.style.width=Math.max(0,Math.min(100,p*100))+'%';s.append(i);r.append(s)}b.append(r)}
if(det)b.append(el('span','d',det));b.onclick=()=>window.abrirAba?.(aba);return b}
function desenhar(){const h=ds(new Date()),dw=new Date().getDay(),P=abre('pedal.v1'),L=Array.isArray(P.sessions)?P.sessions:[],G=abre('academia.v1').log||{},R=abre('proteina.app.v1'),precisa=Math.min(7,Math.max(1,P.goals?.wk||3));
const feitosEm=k=>Object.values(G[k]||{}).map(w=>({t:w.t,tot:w.tot,n:Object.values(w.ex||{}).filter(e=>e.ok).length})).filter(w=>w.n),bike=new Set(L.map(s=>s.date)),prot=k=>Math.round((R.dias?.[k]||[]).reduce((a,x)=>a+(+x.g||0),0)*10)/10;
$('data').textContent=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}).replace(/^./,c=>c.toUpperCase());
const S=L.filter(s=>s.date===h),aberto=abre('pedal.v1.andamento').ses,C=[];
const min=Math.round(S.reduce((a,s)=>a+(+s.sec||0),0)/60),kc=S.reduce((a,s)=>a+(+s.kcal||0),0);
C.push(cartao('pedal','Pedal',S.length?`${nf(min)} min · ${nf(kc)} kcal`:aberto?'Treino em andamento':'Ainda não pedalou',null,S.length&&aberto?'Há outro treino em andamento.':aberto?'Toque para continuar ou salvar.':''));
const W=feitosEm(h),pl=window.Academia?.plano()[dw];
if(W.length)for(const w of W)C.push(cartao('acad','Academia',w.t||'Treino',[[1,w.n/w.tot]],w.n>=w.tot?'Treino completo':`${w.n} de ${w.tot} exercícios feitos`));
else C.push(cartao('acad','Academia',pl?pl.t||'Treino do dia':'Descanso',pl?[[1,0]]:null,pl?`${pl.ex.length} exercícios`:'Sem treino na ficha hoje.'));
const g=prot(h),lo=+R.lo||0,hi=+R.hi||0;
C.push(cartao('prot','Proteína',`${nf(g,1)} g`,lo?[[lo/hi*100,g/lo],...(hi>lo?[[100-lo/hi*100,(g-lo)/(hi-lo)]]:[])]:null,!lo?'Toque para colocar sua faixa diária.':g<lo?`Faltam ${nf(lo-g,1)} g para o mínimo`:g<=hi?'Dentro da faixa':`${nf(g-hi,1)} g acima do máximo`));
$('cards').replaceChildren(...C);
const acad=new Set(Object.keys(G).filter(k=>feitosEm(k).length)),q=sequencia(new Set([...bike,...acad]),precisa,h);
$('n').textContent=q.n;$('nT').textContent=q.n===1?'semana seguida':'semanas seguidas';
$('txt').textContent=q.garantida?`Semana garantida: ${dias(q.feitos)} de treino.`:`Esta semana: ${q.feitos} de ${dias(precisa)} de treino.`;
$('nota').textContent=`A semana conta com ${dias(precisa)} de bike ou academia. Proteína: dia em que chegou ao mínimo.`;
const s0=segunda(h),K=[...Array(7)].map((_,i)=>mais(s0,i)),D=['segunda','terça','quarta','quinta','sexta','sábado','domingo'];
$('cab').replaceChildren(el('td'),...K.map((k,i)=>{const t=el('th',k===h?'h':'','STQQSSD'[i]);t.scope='col';t.setAttribute('aria-label',D[i]);return t}));
$('corpo').replaceChildren(...[['Pedal',k=>bike.has(k)],['Academia',k=>acad.has(k)],['Proteína',k=>lo>0&&prot(k)>=lo]].map(([n,f])=>{const r=el('tr'),t=el('th','',n);t.scope='row';r.append(t,...K.map(k=>{const c=el('td'),on=f(k);c.append(el('i',on?'on':k>h?'fut':''),el('span','so',on?'feito':k>h?'ainda não chegou':'não'));return c}));return r}))}
desenhar();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)desenhar()});addEventListener('storage',desenhar);
window.Hoje={desenhar,sequencia};
}
