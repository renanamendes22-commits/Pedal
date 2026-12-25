// Aba Proteína. Fica isolada do resto do Pedal (Shadow DOM) e guarda os dados em chave própria.
'use strict';
{
const casa=document.getElementById('v-prot'),raiz=casa.attachShadow({mode:'open'});
raiz.innerHTML=`<style>

:host{display:block;color-scheme:light;--bg:light-dark(#f3efe9,#171613);--card:light-dark(#fff,#23211c);--ink:light-dark(#111110,#f3efe9);--mut:light-dark(#5f5c54,#bdb8ac);--line:light-dark(#e4ded3,#3d3a33);--edge:light-dark(#a39e92,#79746a);--track:light-dark(#ddd6c9,#3d3a33);--btn:light-dark(#0e0e0c,#f3efe9);--onbtn:light-dark(#fff,#111110);--lime:#c6f24d;--sage:light-dark(#dbe8d6,#33402f);--err:light-dark(#a3261b,#ffaaa0)}
*{box-sizing:border-box;min-width:0}
button,input,textarea{font:inherit;color:inherit}
h2{font-size:22px;line-height:1.15;margin:0 0 12px;font-weight:600;letter-spacing:-.03em}
.card{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:20px;margin-bottom:16px}
.top{display:flex;align-items:flex-end;justify-content:space-between;gap:6px 16px;flex-wrap:wrap}
.big{font-size:min(21vw,88px);font-weight:600;line-height:1;letter-spacing:-.05em;font-variant-numeric:tabular-nums;white-space:nowrap}
.big small{font-size:.36em;letter-spacing:-.02em;font-weight:500;color:var(--mut)}
.left{font-size:17px;font-weight:600;padding-bottom:8px;text-wrap:balance}
.bar{display:flex;gap:4px;height:36px;margin:16px 0 8px}
.bar span{display:block;height:100%;background:var(--track);border-radius:11px;overflow:hidden;flex:var(--w) 1 0}
.bar i{display:block;height:100%;width:0;background:var(--lime);transition:width .6s cubic-bezier(.16,1,.3,1)}
.ends{display:flex;gap:4px;font-size:15px;color:var(--mut);text-align:end;font-variant-numeric:tabular-nums}.ends span{flex:var(--w) 1 0;white-space:nowrap}.ends span+span{min-width:max-content}
.lab{color:var(--mut);font-size:15px}
form label.q{display:block;font-size:22px;line-height:1.15;font-weight:600;letter-spacing:-.03em;margin-bottom:12px}
textarea,input{font-size:17px;width:100%;border:1px solid var(--edge);border-radius:16px;padding:13px 16px;background:var(--card)}
textarea{display:block;resize:vertical;min-height:80px}
textarea::placeholder{color:var(--mut);opacity:1}
.hint{min-height:24px;margin:8px 0 12px;font-size:15px;color:var(--mut)}.hint b{color:var(--ink);font-weight:600}
.row{display:flex;gap:10px;flex-wrap:wrap}.row>*{flex:1 1 130px}
.b{display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--lime);border-radius:99px;min-height:56px;padding:0 20px;font-size:17px;font-weight:600;background:var(--lime);color:#111110;cursor:pointer;transition:transform .18s,background-color .18s}
.b2{background:var(--card);color:var(--ink);border-color:var(--edge);font-weight:500}
.sm{min-height:48px;font-size:16px}
.b:active{transform:scale(.98)}.b:disabled{opacity:.45;cursor:default}
@media(hover:hover){.b:hover{background:#b9e63c}.b2:hover{background:var(--bg)}}
label.b{position:relative}label.b input{position:absolute;opacity:0;width:1px;height:1px;padding:0}
button:focus-visible,input:focus-visible,textarea:focus-visible,summary:focus-visible,label.b:focus-within{outline:3px solid var(--ink);outline-offset:2px}
.msg{margin:0;font-size:15px;font-weight:500}.msg:not(:empty){margin-top:14px;padding:12px 16px;border-radius:16px;background:var(--sage)}
.msg.err:not(:empty){background:none;border:1px solid var(--err);color:var(--err)}
.it{display:flex;justify-content:space-between;align-items:center;gap:10px;border-top:1px solid var(--line);padding:10px 0}.it:first-child{border-top:0;padding-top:0}.it:last-child{padding-bottom:0}
.it p{margin:0;font-weight:500;overflow-wrap:anywhere}.it .g{font-weight:600;font-size:17px;font-variant-numeric:tabular-nums;white-space:nowrap}
.it>div:last-child{display:flex;align-items:center;flex:none}
.x{background:none;border:0;color:var(--mut);width:44px;height:44px;border-radius:50%;font-size:24px;line-height:1;cursor:pointer;flex:none;margin-inline-end:-10px}
.week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;align-items:end}
.week div{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:14px;color:var(--mut);font-variant-numeric:tabular-nums}
.week span{width:100%;max-width:32px;background:var(--track);border-radius:9px}.week span.some{background:light-dark(#8f897c,#8a857a)}.week span.done{background:var(--lime)}
.week .today{color:var(--ink);font-weight:600}
summary{cursor:pointer;font-size:17px;font-weight:600;min-height:28px;letter-spacing:-.01em}
details[open] summary{margin-bottom:16px}
.three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.edit{display:grid;grid-template-columns:minmax(0,1fr) 92px 40px;gap:8px;align-items:center;margin-bottom:8px}.edit .x{margin:0;width:40px}
.note{color:var(--mut);font-size:15px;margin:12px 0 0;text-wrap:pretty}
h3{font-size:17px;font-weight:600;margin:24px 0 4px}
.toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translateX(-50%);background:var(--btn);color:var(--onbtn);font-weight:500;border-radius:24px;padding:14px 22px;width:max-content;max-width:90vw;text-align:center}
[hidden]{display:none!important}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
select{font:inherit;color:inherit;font-size:16px;width:100%;min-height:50px;border:1px solid var(--edge);border-radius:16px;padding:0 10px;background:var(--card)}
.edit{grid-template-columns:minmax(0,1fr) 76px 104px 40px}.three{grid-template-columns:repeat(2,minmax(0,1fr))}
.lidos{list-style:none;margin:0;padding:0}.lidos:not(:empty){margin:4px 0 14px}
.lidos li{border-top:1px solid var(--line);padding:10px 0;font-size:16px}.lidos li:first-child{border-top:0}
.lidos .l{display:flex;justify-content:space-between;gap:12px;font-weight:500}.lidos .l b{font-weight:600;white-space:nowrap;font-variant-numeric:tabular-nums}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.chips button{border:1px solid var(--edge);background:none;border-radius:18px;min-height:44px;padding:8px 14px;font-size:15px;text-align:start;cursor:pointer}
.man{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;margin-top:8px}.man .b{min-height:50px;font-size:16px}
.ck{display:flex;align-items:center;gap:10px;min-height:44px;font-size:15px;grid-column:1/-1}.ck input{width:22px;height:22px;accent-color:#6f9a00;flex:none}
.rep button{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;min-height:52px;padding:8px 0;background:none;border:0;border-top:1px solid var(--line);font-size:16px;text-align:start;cursor:pointer}.rep button:first-child{border-top:0}.rep span{overflow-wrap:anywhere}.rep b{flex:none;font-weight:600;background:var(--sage);border-radius:99px;padding:6px 12px;font-variant-numeric:tabular-nums;white-space:nowrap}
.toast{display:flex;align-items:center;gap:16px;padding:8px 10px 8px 22px;min-height:56px}.toast button{border:0;background:none;color:inherit;font-weight:600;text-decoration:underline;text-underline-offset:3px;min-height:44px;padding:0 12px;cursor:pointer}
</style>
<section class="card" id="primeira" hidden>
<h2>Qual é a sua faixa diária?</h2>
<p class="lab" style="margin:0 0 12px">Em gramas de proteína, a que o seu profissional passou.</p>
<form id="fFaixa"><div class="three"><div><label for="pLo" class="lab">Mínimo</label><input id="pLo" type="number" inputmode="decimal" min="1" max="500" required></div><div><label for="pHi" class="lab">Máximo</label><input id="pHi" type="number" inputmode="decimal" min="1" max="500" required></div></div>
<p class="msg err" id="eFaixa" role="alert"></p>
<button class="b" style="width:100%;margin-top:14px">Salvar faixa</button></form>
</section>

<section class="card" aria-live="polite">
<div class="top"><div class="big"><span id="tot">0</span><small> g</small></div><div class="left" id="left"></div></div>
<div id="medidor"><div class="bar" id="bar" aria-hidden="true"><span><i id="fill"></i></span><span><i id="fill2"></i></span></div>
<div class="ends" id="ends"><span id="eLo"></span><span id="eHi"></span></div></div>
</section>

<section class="card">
<form id="form">
<label for="txt" class="q">O que você comeu?</label>
<textarea id="txt" rows="2" placeholder="150 g de frango, 2 ovos" autocapitalize="sentences"></textarea>
<p class="hint" id="hint"></p>
<ul class="lidos" id="lidos"></ul>
<button class="b" type="submit" id="bAdd" style="width:100%">Somar</button>
</form>
<p class="msg" id="msg" role="status"></p>
<div id="rep" hidden><h3 style="margin-bottom:8px">Repetir</h3><div class="rep" id="repL"></div></div>
</section>

<section class="card"><h2>Hoje</h2><div id="items"></div></section>

<section class="card" id="cPedal" hidden><h2>Atividade de hoje</h2><p id="tPedal" style="margin:0"></p><p id="tAcad" style="margin:0"></p></section>

<section class="card"><h2>Esta semana</h2><div class="week" id="week"></div><p class="note" id="nSem">Em gramas. Verde: chegou ao mínimo do dia.</p></section>

<details class="card" id="aj">
<summary>Ajustes</summary>
<p class="lab" style="margin:0 0 8px">Faixa diária em gramas, a que o seu profissional passou</p>
<div class="three"><div><label for="gLo" class="lab">Mínimo</label><input id="gLo" type="number" inputmode="decimal" min="1" max="500"></div><div><label for="gHi" class="lab">Máximo</label><input id="gHi" type="number" inputmode="decimal" min="1" max="500"></div></div>
<h3>Minhas porções</h3>
<p class="lab" style="margin:0 0 8px">Comidas que você repete ou que não estão na tabela, com a proteína do rótulo.</p>
<div id="editFavs"></div>
<div class="row"><button class="b b2 sm" id="bNewFav" type="button">Nova porção</button><button class="b sm" id="bSaveFavs" type="button">Salvar porções</button></div>
<p class="note">O backup fica na aba Hoje e guarda tudo junto.</p>
</details>
<p class="note" style="text-align:center">Valores da tabela TACO, 4ª edição (Unicamp). “≈” indica peso aproximado.</p>
<div class="toast" id="toast" role="status" hidden><span id="toastT"></span><button type="button" id="bUndo">Desfazer</button></div>`;
const $=id=>raiz.getElementById(id),KEY='proteina.app.v1';
const ds=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const nf=(x,d=1)=>(+x).toLocaleString('pt-BR',{maximumFractionDigits:d});
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const vazio=()=>({v:1,lo:0,hi:0,porcoes:[],escolhas:{},dias:{}});
const num=(x,max=500)=>{x=+x;return isFinite(x)&&x>0&&x<=max?Math.round(x*10)/10:0};
// Aceita só o que tem o formato certo, venha do navegador ou de um backup colado.
function limpar(s){
const r=vazio();if(!s||typeof s!=='object')return r;
r.lo=num(s.lo);r.hi=num(s.hi);if(r.hi<r.lo)r.lo=r.hi=0;
for(const f of Array.isArray(s.porcoes)?s.porcoes:[]){const n=String(f?.n??'').trim().slice(0,40);if(n&&num(f.g,400))r.porcoes.push({n,g:num(f.g,400)});else if(n&&num(f.p,100))r.porcoes.push({n,p:num(f.p,100)})}
for(const [k,v] of Object.entries(s.escolhas||{}))if(Leitor.porId.has(v))r.escolhas[k.slice(0,60)]=v;
for(const [d,L] of Object.entries(s.dias||{}))if(/^\d{4}-\d{2}-\d{2}$/.test(d)&&Array.isArray(L)){const ok=L.filter(x=>x&&isFinite(x.g)&&x.g>=0&&x.g<=400).map(x=>({id:String(x.id||Math.random()).slice(0,40),n:String(x.n||'Item').slice(0,80),q:String(x.q||'').slice(0,60),g:Math.round(x.g*10)/10,src:String(x.src||'').slice(0,20),obs:String(x.obs||'').slice(0,90),...(x.cerca?{cerca:1}:{})}));if(ok.length)r.dias[d]=ok}
return r}
let st=vazio(),semMemoria=false;
const ler=()=>{let t=null;try{t=localStorage.getItem(KEY)}catch{semMemoria=true;return}
if(t)try{st=limpar(JSON.parse(t))}catch{try{localStorage.setItem(KEY+'.quebrado',t)}catch{}}};
function salvar(){try{localStorage.setItem(KEY,JSON.stringify(st));return true}catch{msg('Não consegui salvar neste navegador. Confira se ele não está em modo privado.',1);return false}}
const hoje=()=>ds(new Date()),itens=d=>st.dias[d]||[],soma=d=>Math.round(itens(d).reduce((a,x)=>a+x.g,0)*10)/10;
const msg=(t,err,id='msg')=>{$(id).textContent=t;$(id).className='msg'+(err?' err':'')};
let tT;function toast(t,undo){$('toastT').textContent=t;$('bUndo').hidden=!undo;$('bUndo').onclick=()=>{$('toast').hidden=true;undo()};$('toast').hidden=false;clearTimeout(tT);tT=setTimeout(()=>$('toast').hidden=true,undo?8000:3000)}
function mudarDia(d,L){if(L.length)st.dias[d]=L;else delete st.dias[d];salvar();desenhar()}

// ---- escrever a comida
let manual={};
const lidos=()=>$('txt').value.split('\n').flatMap(l=>Leitor.separar(l)).flatMap(t=>t in manual?[t]:Leitor.expandir(t,st)).map(t=>({t,...(t in manual?manual[t]:Leitor.ler(t,st))}));
const PEDE={peso:'Falta o peso, como “150 g”',qual:'Qual destes?',nada:'Não está na tabela. Quantos gramas de proteína tem?',valor:'Confira a quantidade'};
function conferir(){
const L=lidos(),bons=L.filter(x=>x.ok);
$('hint').textContent=L.length?'':'Escreva a comida com o peso, ou só os gramas de proteína.';$('hint').hidden=!!L.length;
$('bAdd').textContent=bons.length?`Somar ${bons.some(x=>x.cerca)?'≈ ':''}${nf(bons.reduce((a,x)=>a+x.g,0))} g`:'Somar';
$('lidos').replaceChildren(...L.map(x=>{const li=el('li'),l=el('div','l');l.append(el('span','',x.n||x.t));if(x.ok)l.append(el('b','',(x.cerca?'≈ ':'')+nf(x.g)+' g'));li.append(l);
li.append(el('div','lab',x.ok?[x.q,x.obs].filter(Boolean).join(' · ')||'Valor que você escreveu':PEDE[x.tipo]));
if(x.tipo==='qual'){const c=el('div','chips');for(const [id,n] of x.op){const b=el('button','',n);b.type='button';b.onclick=()=>{st.escolhas[x.k]=id;salvar();conferir();$('txt').focus()};c.append(b)}
const b=el('button','','Nenhum destes');b.type='button';b.onclick=()=>{manual[x.t]={...x,tipo:'nada'};conferir()};c.append(b);li.append(c)}
if(x.tipo==='nada'&&x.k){const c=el('div','man'),i=el('input'),b=el('button','b b2','Usar'),ck=el('label','ck'),k=el('input');i.type='number';i.inputMode='decimal';i.min=0;i.max=400;i.step='any';i.placeholder='Proteína (g)';i.setAttribute('aria-label',`Gramas de proteína de ${x.n}`);b.type='button';k.type='checkbox';k.checked=true;
ck.append(k,el('span','','Guardar em Minhas porções'));
const usar=()=>{const v=num(i.value,400);if(!v){i.focus();return}
manual[x.t]={ok:1,n:x.n,q:x.peso?nf(x.peso)+(x.uni||' g'):'',g:v,src:'você'};
if(k.checked){const p=x.peso?{n:x.n,p:num(v/x.peso*100,100)}:{n:x.n,g:num(v/(x.qtd||1),400)};if(p.p||p.g){st.porcoes=[...st.porcoes.filter(f=>Leitor.chave(f.n)!==x.k),p];salvar();mexeu||editar()}}
conferir()};
b.onclick=usar;i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();usar()}};c.append(i,b,ck);li.append(c)}
return li}))}
$('txt').addEventListener('input',()=>{msg('');conferir()});
$('form').addEventListener('submit',e=>{e.preventDefault();const L=lidos(),bons=L.filter(x=>x.ok),resto=L.filter(x=>!x.ok);
if(!bons.length){msg(L.length?'Complete o que falta acima para somar.':'Escreva o que você comeu.',1);return}
const d=hoje(),antes=itens(d),novos=bons.map((x,i)=>({id:Date.now()+'-'+i,n:x.n,q:x.q||'',g:x.g,src:x.src,obs:x.obs||'',...(x.cerca?{cerca:1}:{})}));
mudarDia(d,[...antes,...novos]);const ids=new Set(novos.map(x=>x.id));
$('txt').value=resto.map(x=>x.t).join('\n');if(!resto.length){manual={};$('txt').blur()}conferir();
msg(resto.length?'Somei o que deu. Falta completar o que ficou acima.':'');
toast(`Somei ${nf(novos.reduce((a,x)=>a+x.g,0))} g`,()=>mudarDia(d,itens(d).filter(x=>!ids.has(x.id))))});
$('items').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(!b)return;const d=hoje(),L=itens(d),i=L.findIndex(x=>x.id===b.dataset.del),x=L[i];if(!x)return;mudarDia(d,L.filter(y=>y!==x));toast(`Apaguei ${x.n}`,()=>{const M=[...itens(d)];M.splice(i,0,x);mudarDia(d,M)})});

// ---- repetir: o que foi somado junto conta como uma refeição. Mostra as mais comuns dos últimos 30 dias.
function refeicoes(){const de=new Date();de.setDate(de.getDate()-30);const min=ds(de),M=new Map();
for(const d of Object.keys(st.dias).filter(d=>d>=min&&d<=hoje()).sort()){const G=new Map();for(const x of itens(d)){const k=x.id.split('-')[0];G.has(k)?G.get(k).push(x):G.set(k,[x])}
for(const L of G.values()){const k=L.map(x=>[Leitor.chave(x.n),x.q,x.g].join('|')).sort().join('&'),m=M.get(k)||{c:0};M.delete(k);M.set(k,{L,c:m.c+1})}}
return[...M.values()].reverse().sort((a,b)=>b.c-a.c).slice(0,5)}
function repetir(){const R=refeicoes();$('rep').hidden=!R.length;$('repL').replaceChildren(...R.map(({L})=>{const b=el('button'),g=L.reduce((a,x)=>a+x.g,0),t=L.map(x=>x.n+(x.q?' '+x.q.split(', cerca')[0]:'')).join(' + ');b.type='button';
b.append(el('span','',t),el('b','',(L.some(x=>x.cerca)?'≈ ':'')+'+'+nf(g)+' g'));b.setAttribute('aria-label',`Somar de novo: ${t}, ${nf(g)} gramas`);
b.onclick=()=>{const d=hoje(),t0=Date.now(),novos=L.map((x,i)=>({...x,id:t0+'-'+i})),ids=new Set(novos.map(x=>x.id));mudarDia(d,[...itens(d),...novos]);toast(`Somei ${nf(g)} g`,()=>mudarDia(d,itens(d).filter(x=>!ids.has(x.id))))};return b}))}

// ---- faixa
function faixa(lo,hi){lo=num(lo);hi=num(hi);if(!lo||!hi||hi<lo)return false;st.lo=lo;st.hi=hi;salvar();desenhar();return true}
$('fFaixa').addEventListener('submit',e=>{e.preventDefault();msg(faixa($('pLo').value,$('pHi').value)?'':'O máximo precisa ser igual ou maior que o mínimo.',1,'eFaixa')});
for(const id of ['gLo','gHi'])$(id).addEventListener('change',()=>{if(!$('gLo').value||!$('gHi').value)return;if(!faixa($('gLo').value,$('gHi').value)){toast('O máximo precisa ser igual ou maior que o mínimo');desenhar()}});

// ---- porções
let rasc=[],mexeu=false;
function editar(){if(!mexeu)rasc=st.porcoes.map(f=>({n:f.n,v:f.p??f.g,por:f.p!=null?'p':'g'}));
$('editFavs').replaceChildren(...rasc.map((f,i)=>{const d=el('div','edit'),n=el('input'),v=el('input'),s=el('select'),x=el('button','x','×');
n.value=f.n;n.maxLength=40;n.placeholder='Nome';n.setAttribute('aria-label',`Nome da porção ${i+1}`);n.oninput=()=>{mexeu=true;f.n=n.value};
v.type='number';v.inputMode='decimal';v.step='any';v.value=f.v||'';v.placeholder='g';v.setAttribute('aria-label',`Proteína da porção ${i+1}, em gramas`);v.oninput=()=>{mexeu=true;f.v=v.value};
s.append(new Option('1 porção','g'),new Option('100 g','p'));s.value=f.por;s.setAttribute('aria-label',`Proteína em 1 porção ou em 100 g`);s.onchange=()=>{mexeu=true;f.por=s.value};
x.type='button';x.setAttribute('aria-label',`Remover ${f.n||'porção'}`);x.onclick=()=>{mexeu=true;rasc.splice(i,1);editar()};d.append(n,v,s,x);return d}))}
$('bNewFav').onclick=()=>{mexeu=true;rasc.push({n:'',v:'',por:'g'});editar();$('editFavs').lastChild.firstChild.focus()};
$('bSaveFavs').onclick=()=>{const ruins=rasc.filter(f=>f.n.trim()&&!num(f.v,f.por==='p'?100:400));if(ruins.length){toast(`Confira os gramas de ${ruins[0].n}`);return}
st.porcoes=rasc.filter(f=>f.n.trim()).map(f=>({n:f.n.trim(),[f.por]:num(f.v,400)}));mexeu=false;if(salvar())toast('Porções salvas');editar();conferir()};

// ---- backup: o Pedal chama estas funções. Juntar nunca apaga o que já está aqui.
const dados=()=>({app:'proteina',...st});
function juntar(j){const b=limpar(j);if(b.lo){st.lo=b.lo;st.hi=b.hi}
const ks=new Set(b.porcoes.map(f=>Leitor.chave(f.n)));st.porcoes=[...st.porcoes.filter(f=>!ks.has(Leitor.chave(f.n))),...b.porcoes];st.escolhas={...st.escolhas,...b.escolhas};
for(const [d,L] of Object.entries(b.dias)){const tem=new Set(itens(d).map(x=>x.id)),novos=L.filter(x=>!tem.has(x.id));if(novos.length)st.dias[d]=[...itens(d),...novos]}
mexeu=false;const ok=salvar();desenhar();editar();conferir();return ok}
// ---- desenhar
function desenhar(){
repetir();
const d=hoje(),t=soma(d),{lo,hi}=st;
$('primeira').hidden=!!lo;
$('tot').textContent=nf(t);$('medidor').hidden=!lo;
$('left').textContent=!lo?'':t<lo?`Faltam ${nf(lo-t)} g para o mínimo`:t<=hi?'Dentro da faixa':`${nf(t-hi)} g acima do máximo`;
if(lo){const w=lo/hi*100;[[t/lo,'fill'],[(t-lo)/Math.max(1,hi-lo),'fill2']].forEach(([p,id])=>{$(id).style.width=Math.max(0,Math.min(100,p*100))+'%'});
for(const id of ['bar','ends']){$(id).children[0].style.setProperty('--w',w);$(id).children[1].style.setProperty('--w',100-w);$(id).children[1].hidden=hi<=lo}
$('eLo').textContent=`mínimo ${nf(lo)} g`;$('eHi').textContent=nf(hi)+' g'}
const L=[...itens(d)].reverse();
$('items').replaceChildren(...(L.length?L.map(x=>{const r=el('div','it'),a=el('div'),b=el('div'),k=el('button','x','×');a.append(el('p','',x.n));const q=[x.q,x.obs].filter(Boolean).join(' · ');if(q)a.append(el('div','lab',q));k.type='button';k.dataset.del=x.id;k.setAttribute('aria-label',`Apagar ${x.n}`);b.append(el('span','g',(x.cerca?'≈ ':'')+nf(x.g)+' g'),k);r.append(a,b);return r}):[el('div','lab','Nada por aqui ainda. O que você somar aparece nesta lista.')]));
const seg=new Date();seg.setHours(12,0,0,0);seg.setDate(seg.getDate()-((seg.getDay()+6)%7));
const dias=[...Array(7)].map((_,i)=>{const x=new Date(seg);x.setDate(seg.getDate()+i);return ds(x)}),V=dias.map(soma),mx=Math.max(hi,...V,1);
$('week').replaceChildren(...dias.map((k,i)=>{const c=el('div',k===d?'today':'',V[i]?nf(V[i],0):''),s=el('span',lo&&V[i]>=lo?'done':V[i]?'some':'');s.style.height=Math.max(10,V[i]/mx*110)+'px';c.append(s,'STQQSSD'[i]);return c}));
$('nSem').hidden=!lo;
let P=[];try{P=(JSON.parse(localStorage.getItem('pedal.v1'))?.sessions||[]).filter(s=>s.date===d)}catch{}   // só lê os treinos
let G=[];try{G=Object.values(JSON.parse(localStorage.getItem('academia.v1'))?.log?.[d]||{}).map(w=>[w.t||'treino',Object.values(w.ex||{}).filter(e=>e.ok).length,w.tot]).filter(x=>x[1])}catch{}
$('cPedal').hidden=!P.length&&!G.length;$('tPedal').hidden=!P.length;$('tAcad').hidden=!G.length;$('tAcad').textContent=G.map(x=>`Academia: ${x[0]}, ${x[1]} de ${x[2]} exercícios`).join('. ');const mins=Math.round(P.reduce((x,s)=>x+(+s.sec||0),0)/60);$('tPedal').textContent=`Pedal: ${mins} min · ${nf(P.reduce((x,s)=>x+(+s.kcal||0),0),0)} kcal`;
for(const [id,v] of [['gLo',lo],['gHi',hi]])if(raiz.activeElement!==$(id))$(id).value=v||''}
ler();desenhar();editar();conferir();
if(semMemoria)msg('Este navegador não deixa guardar dados. Abra fora do modo privado.',1);
let dia=hoje();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){dia=hoje();ler();desenhar();if(!mexeu)editar()}});
addEventListener('storage',e=>{if(e.key===KEY){ler();desenhar();if(!mexeu)editar();conferir()}});
window.Proteina={dados,juntar,desenhar};
}
