// Aba Academia. Isolada do resto (Shadow DOM), com dados em chave própria. Marcações e cargas ficam só no aparelho.
'use strict';
{
// Ficha que aparece enquanto nenhuma outra foi salva no aparelho. O dono autorizou deixar aqui.
const INICIAL=`Segunda: Peito e tríceps
Supino reto | 4×6–8 | máquina/barra
Supino inclinado | 3×8–10 | halteres
Peck Deck | 3×10–12
Cross over alto | 3×12–15
Tríceps corda | 3×10–12
Tríceps francês | 3×10–12
Paralelas | 2×10–12 | máquina
Abdominal | 3×12–15

Terça: Costas e bíceps
Remada baixa | 3×10–12 | triângulo
Remada cavalinho | 3×8–10
Rosca direta | 3×8–10 | barra na polia
Rosca Scott | 3×10–12
Rosca Bayesian | 3×10–12
Rosca martelo | 2×10–12 | corda na polia
Abdominal | 3×12–15 | máquina

Quarta: Pernas e glúteos
Agachamento | 4×6–8
Leg press 45° | 3×8–12
Búlgaro | 3×8–12 | por perna
Extensora | 3×10–15
Stiff | 3×8–10
Mesa flexora | 3×10–12
Abdutora | 3×12–20
Coice na polia | 3×12–15 | por perna
Panturrilha sentada | 3×12–20

Quinta: Peito e ombros
Supino inclinado | 4×8–10 | máquina
Supino reto | 3×10–12 | máquina
Cross over baixo | 3×12–15
Peck Deck | 3×12–15
Desenvolvimento | 3×8–10 | halteres
Elevação lateral | 4×12–15 | em casa
Crucifixo invertido | 3×12–15
Abdominal | 3×12–15 | polia/máquina

Sexta: Braços e abdômen
Rosca direta | 3×8–10 | barra
Rosca Scott | 3×10–12 | máquina
Rosca Bayesian | 3×10–12
Tríceps corda | 3×10–12
Tríceps francês | 3×10–12 | halteres
Paralelas | 2×10–12 | máquina
Abdominal | 4×12–15 | máquina

Sábado: Peito e costas
Supino inclinado | 3×10–12 | máquina
Supino reto | 3×10–12 | máquina
Cross over médio | 3×12–15
Peck Deck | 3×12–15
Crucifixo invertido | 3×12–15
Remada triângulo | 3×10–12
Pulldown | 3×10–12
Puxada alta | 3×10–12
Abdominal | 3×12–15`;
const casa=document.getElementById('v-acad'),raiz=casa.attachShadow({mode:'open'}),F=Ficha;
raiz.innerHTML=`<style>${document.getElementById('v-prot').shadowRoot?.querySelector('style')?.textContent||''}
.dias{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin-bottom:16px}
.dias button{border:1px solid transparent;background:none;border-radius:14px;min-height:48px;padding:0;font-size:15px;color:var(--mut);cursor:pointer}
.dias button.hoje{border-color:var(--edge);color:var(--ink);font-weight:600}.dias button[aria-pressed=true]{background:var(--btn);color:var(--onbtn);font-weight:600}.dias button:disabled{opacity:.45;cursor:default}
.ex{display:grid;grid-template-columns:44px minmax(0,1fr) 92px;gap:10px;align-items:center;border-top:1px solid var(--line);padding:12px 0}.ex:last-child{padding-bottom:0}
.ok{width:44px;height:44px;border-radius:50%;border:2px solid var(--edge);background:none;cursor:pointer;display:grid;place-items:center;padding:0;color:#111110}.ok svg{width:22px;height:22px;visibility:hidden}
.ok[aria-pressed=true]{background:var(--lime);border-color:var(--lime)}.ok[aria-pressed=true] svg{visibility:visible}
.ex p{margin:0;font-weight:600;overflow-wrap:anywhere}.kg{position:relative}.kg input{padding:12px 32px 12px 12px;min-height:48px;font-variant-numeric:tabular-nums}.kg span{position:absolute;right:12px;top:50%;transform:translateY(-50%);color:var(--mut);font-size:14px;pointer-events:none}
.ev{display:grid;grid-template-columns:48px minmax(0,1fr) 72px;gap:10px;align-items:center;font-size:15px;margin-top:10px;font-variant-numeric:tabular-nums}.ev i{display:block;height:22px;border-radius:7px;background:light-dark(#8f897c,#8a857a)}.ev:last-child i{background:var(--lime)}.ev b{font-weight:600;text-align:end}
#tFicha{min-height:260px;font-size:16px;line-height:1.5}
</style>
<section class="card" id="treino">
<div class="dias" id="dias" role="group" aria-label="Treino de qual dia"></div>
<h2 id="tit" style="margin-bottom:4px"></h2><p class="lab" id="sub" style="margin:0" role="status"></p>
<div class="bar" id="barra" style="height:22px" aria-hidden="true"><span style="--w:1"><i id="enche"></i></span></div>
<div id="lista"></div></section>
<section class="card" id="cSem"><h2>Esta semana</h2><div class="week" id="sem"></div><p class="note" id="nSem"></p></section>
<section class="card" id="cEv" hidden><h2>Evolução da carga</h2><label class="lab" for="qual">Exercício</label><select id="qual" style="margin-top:6px"></select><p id="fEv" style="margin:14px 0 0;font-weight:600"></p><div id="ev"></div></section>
<details class="card" id="aj"><summary>Minha ficha</summary><p class="lab" style="margin:0 0 12px">Mudar a ficha não altera os treinos já marcados.</p><div id="form"><label for="tFicha" class="lab">Texto da ficha</label><textarea id="tFicha" style="margin-top:6px" autocapitalize="sentences" spellcheck="false" placeholder="Segunda: Treino A&#10;Exercício | 3×10–12 | máquina&#10;Outro exercício | 4×8&#10;&#10;Terça: Treino B&#10;Exercício | 3×12"></textarea>
<button class="b" id="bFicha" type="button" style="width:100%;margin-top:12px">Salvar ficha</button><p class="msg" id="mFicha" role="status"></p></div></details>
<p class="note" style="text-align:center">O backup fica na aba Hoje e guarda tudo junto.</p>`;
const $=id=>raiz.getElementById(id),KEY='academia.v1';
const ds=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,hoje=()=>ds(new Date()),dm=k=>k.slice(8)+'/'+k.slice(5,7);
const nf=x=>(+x).toLocaleString('pt-BR',{maximumFractionDigits:2}),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
let st=F.limpar(null),visto=null,editando=false,padrao=false;   // padrao: a ficha na tela é a inicial, ainda não salva
const comFicha=()=>{padrao=!Object.keys(st.plano).length;if(padrao)st.plano=F.ler(INICIAL).plano};
const ler=()=>{let t=null;try{t=localStorage.getItem(KEY)}catch{}
if(t)try{st=F.limpar(JSON.parse(t))}catch{try{localStorage.setItem(KEY+'.quebrado',t)}catch{}}
comFicha()};
const msg=(t,e)=>{$('mFicha').textContent=t;$('mFicha').className='msg'+(e?' err':'')};
const salvar=()=>{try{localStorage.setItem(KEY,JSON.stringify(padrao?{...st,plano:{}}:st));return true}catch{$('sub').textContent='Não consegui salvar neste navegador.';return false}};
// O dia escolhido vale só para hoje; amanhã volta sozinho para o treino do dia.
const dia=()=>visto?.em===hoje()?visto.d:new Date().getDay();
const reg=d=>st.log[hoje()]?.[d];
function anotar(d,e,muda){const h=hoje(),k=F.chave(e.n,e.h),W=st.log[h]??={},w=W[d]??={t:st.plano[d].t,tot:st.plano[d].ex.length,ex:{}},x={n:e.n,h:e.h,s:e.s,...w.ex[k],...muda};
w.t=st.plano[d].t;w.tot=st.plano[d].ex.length;if(!x.ok)delete x.ok;if(!x.kg)delete x.kg;
if(x.ok||x.kg)w.ex[k]=x;else delete w.ex[k];if(!Object.keys(w.ex).length)delete W[d];if(!Object.keys(W).length)delete st.log[h];return salvar()}
function resumo(){const d=dia(),p=st.plano[d];if(!p)return;const w=reg(d),n=p.ex.filter(e=>w?.ex[F.chave(e.n,e.h)]?.ok).length,t=p.ex.length;
$('sub').textContent=n>=t?'Treino completo':n?`${n} de ${t} feitos`:`${t} exercícios`;$('enche').style.width=n/t*100+'%'}
function linha(d,e){const k=F.chave(e.n,e.h),r=el('div','ex'),b=el('button','ok'),m=el('div'),c=el('div','kg'),i=el('input'),x=()=>reg(d)?.ex[k];
b.type='button';b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';b.setAttribute('aria-label',`${e.n} feito`);b.setAttribute('aria-pressed',!!x()?.ok);
b.onclick=()=>{anotar(d,e,{ok:x()?.ok?0:1});b.setAttribute('aria-pressed',!!x()?.ok);resumo();semana();evolucao()};
m.append(el('p','',e.n));const q=[e.s,e.h].filter(Boolean).join(' · ');if(q)m.append(el('div','lab',q));
const ult=F.cargas(st.log,k).filter(c=>c.dia!==hoje()).at(-1);if(ult)m.append(el('div','lab',`Última: ${nf(ult.kg)} kg em ${dm(ult.dia)}`));
i.inputMode='decimal';i.autocomplete='off';i.maxLength=6;i.value=x()?.kg?nf(x().kg):'';i.setAttribute('aria-label',`Carga de ${e.n} em quilos`);
i.oninput=()=>{const v=F.kg(i.value);if(v||!i.value.trim())anotar(d,e,{kg:v});i.setAttribute('aria-invalid',!v&&!!i.value.trim())};
i.onchange=()=>{const g=x()?.kg;i.value=g?nf(g):'';i.setAttribute('aria-invalid',false);evolucao()};i.onkeydown=v=>{if(v.key==='Enter')i.blur()};
c.append(i,el('span','','kg'));r.append(b,m,c);return r}
function treino(){const d=dia(),p=st.plano[d],h=new Date().getDay();
$('dias').replaceChildren(...F.ordem.map(x=>{const b=el('button',x===h?'hoje':'','DSTQQSS'[x]);b.type='button';b.disabled=!st.plano[x]&&x!==h;b.setAttribute('aria-pressed',x===d);b.setAttribute('aria-label',F.DIAS[x]+(x===h?', hoje':''));b.onclick=()=>{visto={em:hoje(),d:x};treino()};return b}));
$('tit').textContent=p?p.t||F.DIAS[d]:'Descanso';$('barra').hidden=!p;
$('lista').replaceChildren(...(p?p.ex.map(e=>linha(d,e)):[]));if(p)resumo();else $('sub').textContent='Sem treino na ficha. Para treinar hoje, escolha um dia acima.'}
function semana(){const s=new Date();s.setHours(12,0,0,0);s.setDate(s.getDate()-((s.getDay()+6)%7));let n=0;
$('sem').replaceChildren(...F.ordem.map((_,i)=>{const x=new Date(s);x.setDate(s.getDate()+i);const k=ds(x),W=Object.values(st.log[k]||{}),f=W.reduce((a,w)=>a+F.feitos(w),0),ch=W.some(w=>F.feitos(w)>=w.tot);if(f)n++;
const c=el('div',k===hoje()?'today':'',f||''),b=el('span',ch?'done':f?'some':'');b.style.height=f?Math.max(16,Math.min(1,f/Math.max(...W.map(w=>w.tot)))*80)+'px':'10px';c.append(b,'STQQSSD'[i]);return c}));
$('nSem').textContent=n?`${n} ${n>1?'dias':'dia'} de treino. O número é de exercícios feitos; verde é treino completo.`:'Os exercícios que você marcar aparecem aqui.'}
function evolucao(){const M=new Map();for(const W of Object.values(st.log))for(const w of Object.values(W))for(const [k,e] of Object.entries(w.ex))if(e.ok&&e.kg)M.set(k,e.n+(e.h?` (${e.h})`:''));
$('cEv').hidden=!M.size;if(!M.size)return;const s=$('qual'),a=s.value;s.replaceChildren(...[...M].sort((x,y)=>x[1].localeCompare(y[1],'pt-BR')).map(([k,n])=>new Option(n,k)));if(M.has(a))s.value=a;
const L=F.cargas(st.log,s.value).slice(-8),mx=Math.max(...L.map(x=>x.kg)),u=L.at(-1),p=L.at(-2),v=p?Math.round((u.kg-p.kg)*100)/100:0;
$('fEv').textContent=!p?'Primeira carga anotada. A comparação aparece no próximo treino.':v>0?`${nf(v)} kg a mais que em ${dm(p.dia)}`:v<0?`${nf(-v)} kg a menos que em ${dm(p.dia)}`:`Mesma carga de ${dm(p.dia)}`;
$('ev').replaceChildren(...L.map(x=>{const r=el('div','ev'),b=el('i');b.style.width=Math.max(4,x.kg/mx*100)+'%';r.append(el('span','lab',dm(x.dia)),b,el('b','',nf(x.kg)+' kg'));return r}))}
function desenhar(){if(!editando)$('tFicha').value=F.escrever(st.plano);if(!raiz.activeElement?.closest?.('#lista'))treino();semana();evolucao()}
$('tFicha').oninput=()=>{editando=true;msg('')};$('qual').onchange=evolucao;
$('bFicha').onclick=()=>{const {plano,erros}=F.ler($('tFicha').value),n=Object.keys(plano).length;
if(erros.length){msg(`Não entendi esta linha: “${erros[0].slice(0,80)}”. Nada foi mudado.`,1);return}
if(!n){msg('Escreva pelo menos um dia com um exercício. Nada foi mudado.',1);return}
st.plano=plano;editando=padrao=false;if(salvar()){$('tFicha').blur();msg(`Ficha salva: ${n} ${n>1?'dias':'dia'} de treino.`);desenhar()}};
ler();desenhar();
let ontem=hoje();document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(ontem!==hoje()){ontem=hoje();ler();desenhar();treino()}else if(!raiz.activeElement){ler();desenhar()}});
addEventListener('storage',e=>{if(e.key===KEY){ler();desenhar()}});
window.Academia={desenhar,plano:()=>st.plano,dados:()=>padrao?{...st,plano:{}}:st,juntar(j){st=F.juntar(padrao?{...st,plano:{}}:st,j);comFicha();editando=false;const ok=salvar();desenhar();return ok}};
}
