// Lê "150 g de frango" e devolve quanto tem de proteína. Sem tela e sem internet, para dar para testar.
(function(raiz){
const T=typeof TACO!=='undefined'?TACO:require('./tabela.js');
const porId=new Map(T.map(x=>[x[0],x]));
// Nomes do dia a dia -> item da tabela. O alimento sem "cru" é sempre o pronto.
// Medidas caseiras (em g) são aproximadas e não vêm da TACO: aparecem com "≈" e com o peso usado.
const NOMES=[
[410,'frango|peito de frango|frango grelhado|file de frango|file de peito de frango|peito de frango grelhado|filezinho de frango|frango grelhado sem pele',{file:100}],
[408,'frango cozido|frango desfiado|peito de frango cozido|peito de frango desfiado'],[409,'frango cru|peito de frango cru'],[403,'frango assado'],
[401,'frango a milanesa|frango empanado|file de frango a milanesa',{file:100}],[413,'sobrecoxa|sobrecoxa de frango|sobrecoxa assada'],[396,'coxa de frango|coxa assada'],[395,'coracao de frango|coracao'],
[326,'carne moida|carne moida cozida|carne|carne bovina'],[327,'carne moida crua'],[377,'patinho|patinho grelhado|bife de patinho'],[376,'patinho cru'],[370,'alcatra|bife|bife de alcatra|bife grelhado|carne grelhada',{un:100}],
[344,'contra file|contrafile|bife de contra file'],[381,'picanha'],[358,'file mignon'],[351,'coxao mole'],[349,'coxao duro'],[328,'acem|carne cozida|carne de panela'],[371,'musculo'],[363,'lagarto'],[368,'maminha'],[347,'costela|costela bovina|costela de boi'],[353,'cupim'],[384,'carne seca|carne de sol'],[356,'figado|figado bovino|bife de figado'],
[417,'hamburguer|hamburguer grelhado'],[416,'hamburguer frito'],[331,'almondega|almondega frita'],
[432,'lombo|lombo de porco|carne de porco|porco'],[429,'bisteca|bisteca de porco'],[435,'pernil|pernil de porco'],[430,'costela de porco|costelinha'],[423,'linguica|linguica de porco|linguica toscana'],[420,'linguica de frango'],[425,'peru|peru assado'],
[277,'atum|atum em lata|atum enlatado|atum em conserva'],[319,'sardinha|sardinha em lata|sardinha enlatada'],[318,'sardinha assada'],[317,'salmao|salmao grelhado|file de salmao'],[316,'salmao cru'],[301,'merluza|merluza assada'],[308,'pescada|peixe frito|peixe'],[284,'camarao|camarao cozido'],[280,'bacalhau'],
[488,'ovo|ovo cozido|ovo inteiro',{un:50}],[490,'ovo frito|ovo mexido',{un:50}],[486,'clara|clara de ovo|clara cozida',{un:33}],[487,'gema|gema de ovo',{un:17}],[484,'omelete|omelete de queijo'],[485,'ovo de codorna',{un:10}],
[3,'arroz|arroz branco|arroz cozido',{colher:25}],[1,'arroz integral',{colher:25}],[561,'feijao|feijao carioca|feijao cozido',{colher:25,concha:100}],[567,'feijao preto',{colher:25,concha:100}],[577,'lentilha',{colher:25,concha:100}],[540,'feijoada'],[7,'aveia|aveia em flocos',{colher:15}],
[542,'macarrao a bolonhesa|macarrao bolonhesa|macarrao com carne moida'],[53,'pao frances|pao|pae|pae frances|pae franceses|paozinho',{un:50}],[52,'pao integral|pao de forma integral|pao de forma',{un:25,fatia:25}],[140,'pao de queijo|pae de queijo',{un:40}],[63,'torrada'],[13,'cream cracker|bolacha de agua e sal'],[533,'cuscuz|cuscuz de milho'],[61,'pipoca'],
[88,'batata doce'],[91,'batata|batata cozida|batata inglesa'],[93,'batata frita'],[129,'mandioca|aipim|macaxeira'],[131,'farofa'],[100,'brocolis'],[109,'cenoura cozida'],[110,'cenoura'],[157,'tomate'],[78,'alface'],[45,'milho|milho verde|milho em lata'],[560,'ervilha'],
[182,'banana|banana prata',{un:75}],[179,'banana nanica',{un:90}],[222,'maca',{un:130}],[225,'mamao'],[163,'abacate'],[239,'morango'],[214,'laranja'],
[463,'mussarela|mucarela|muzarela|queijo mussarela|queijo mucarela|queijo',{fatia:20}],[467,'queijo prato',{fatia:20}],[461,'queijo minas|queijo branco|queijo minas frescal|queijo fresco',{fatia:30}],[464,'parmesao|queijo parmesao|queijo ralado'],[469,'ricota|queijo ricota'],[439,'presunto|presunto sem capa',{fatia:15}],[424,'mortadela',{fatia:15}],[443,'salame'],
[448,'iogurte|iogurte natural'],[449,'iogurte desnatado|iogurte natural desnatado'],[456,'leite em po desnatado'],[459,'leite em po|leite em po integral'],
[386,'coxinha|coxinha de frango'],[58,'pastel de queijo'],[56,'pastel de carne|pastel'],[442,'quibe|quibe frito'],[440,'quibe assado'],[538,'estrogonofe de frango|strogonoff de frango'],[537,'estrogonofe|strogonoff|estrogonofe de carne|strogonoff de carne'],[556,'yakisoba'],[547,'salpicao'],
[558,'amendoim|amendoim torrado',{colher:15}],[588,'castanha de caju|castanha'],[589,'castanha do para|castanha do brasil',{un:4}],[587,'amendoa'],[597,'noz|nozes'],[579,'pacoca'],[584,'tofu'],[593,'gergelim'],[594,'linhaca',{colher:10}],[495,'chocolate|chocolate ao leite']];
// A TACO não traz a proteína do leite comum; sem isto, a busca oferecia só leite de coco, de cabra…
const SEM=new Set(['leite','leite integral','leite desnatado','leite semidesnatado','leite vaca']);
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w\s.,/]/g,' ').replace(/\s+/g,' ').trim();
const LIGA=new Set(['de','do','da','dos','das','em','no','na','a','ao']);
const sing=w=>w.length>3?w.replace(/s$/,''):w;
const chave=s=>norm(s).split(' ').map(w=>w.replace(/[.,/]+$/,'')).filter(w=>w&&!LIGA.has(w)).map(sing).join(' ');
const alias=new Map();for(const [id,ns,med] of NOMES)for(const n of ns.split('|'))alias.set(chave(n),{id,med:med||{}});
const medidas=new Map(NOMES.map(([id,,m])=>[id,m||{}]));
const PAL={um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,meio:.5,meia:.5};
const UN={fatia:'fatia',fatias:'fatia',colher:'colher',colheres:'colher',concha:'concha',conchas:'concha',file:'file',files:'file',unidade:'un',unidades:'un',un:'un',ovo:0,scoop:'dose',scoops:'dose',dose:'dose',doses:'dose',porcao:'dose',porcoes:'dose',pote:'dose',potes:'dose',copo:'dose',copos:'dose',lata:'dose',latas:'dose',prato:'dose',pratos:'dose',pedaco:'dose',pedacos:'dose',bife:'bife',bifes:'bife'};
const NOMEUN={un:['unidade','unidades'],fatia:['fatia','fatias'],colher:['colher de sopa','colheres de sopa'],concha:['concha','conchas'],file:['filé','filés']};
const dec=s=>{if(s in PAL)return PAL[s];if(/^\d+\/\d+$/.test(s)){const[a,b]=s.split('/');return b>0?a/b:0}return +s.replace(',','.')};
const N='(\\d+/\\d+|\\d+(?:[.,]\\d+)?|um|uma|dois|duas|tres|quatro|cinco|seis|meio|meia)';
const r1=x=>Math.round(x*10)/10,fmt=x=>r1(x).toLocaleString('pt-BR');
const buscar=(k,max=6)=>{const q=k.split(' ').filter(w=>w.length>2);if(!q.length)return[];
return T.filter(x=>{const w=chave(x[1]).split(' ');return q.every(a=>w.some(b=>b.startsWith(a)))}).sort((a,b)=>/\bcr[ua]s?\b/.test(norm(a[1]))-/\bcr[ua]s?\b/.test(norm(b[1]))||a[1].length-b[1].length).slice(0,max)};
const separar=s=>String(s).split(/[\n;+]+|,(?!\d)|(?<!\d),|\s+e\s+(?=\d|uma?\s|dois\s|duas\s|tr[eê]s\s|mei[oa]\s)/i).map(x=>x.trim()).filter(Boolean);
function ler(txt,{porcoes=[],escolhas={}}={}){
const p=norm(txt),cru=String(txt).trim();let m;
if(m=p.match(/^(\d+(?:[.,]\d+)?)\s*(?:g|gramas?)?$/)){const g=dec(m[1]);return g>0&&g<=300?{ok:1,n:'Proteína',q:'',g:r1(g),src:'você'}:{ok:0,tipo:'valor',n:cru}}
if((m=p.match(/(\d+(?:[.,]\d+)?)\s*(?:g|gramas?)?\s*(?:de\s+)?proteinas?\b/))||(m=p.match(/\bproteinas?\s*:?\s*(\d+(?:[.,]\d+)?)\s*(?:g|gramas?)?/))){const g=dec(m[1]),resto=p.replace(m[0],'').replace(/\b(com|de|tem)\s*$/,'').replace(/^\s*(de|do|da)\b/,'').trim();return g>0&&g<=300?{ok:1,n:resto?resto[0].toUpperCase()+resto.slice(1):'Proteína',q:'',g:r1(g),src:'você'}:{ok:0,tipo:'valor',n:cru}}
let peso=null,qtd=null,un=null,resto=p,uni=' g';
if(m=p.match(/(\d+(?:[.,]\d+)?)\s*(kg|quilos?|g|gr|gramas?|ml)\b/)){peso=dec(m[1])*(/^(k|q)/.test(m[2])?1000:1);if(m[2]==='ml')uni=' ml';resto=p.replace(m[0],' ').replace(/\s+/g,' ').trim()}
if(m=resto.match(new RegExp('^'+N+'\\s*x?\\s+(.+)$'))){qtd=dec(m[1]);resto=m[2]}
// "150 de frango" e "frango 150": de 30 para cima, sem unidade, é peso em gramas
if(peso===null){if(qtd>=30){peso=qtd;qtd=null}else if(qtd===null&&(m=resto.match(/^(.*[a-z].*?)\s+(\d{2,4})$/))&&+m[2]>=30){peso=+m[2];resto=m[1]}}
const w=resto.split(' ');if(w.length>1&&UN[w[0]]&&!(w[0].startsWith('bife')&&alias.has(chave(resto)))){un=UN[w[0]];w.shift();if(un==='colher')while(['de','sopa'].includes(w[0])&&w.length>1)w.shift();resto=w.join(' ')}
if(un==='bife')un=null;
const k=chave(resto),bonito=cru.replace(/^\s*[\d.,/]+\s*/,'')&&resto.replace(/^(de|do|da)\s+/,'');
if(!k)return{ok:0,tipo:'nada',n:cru,k:'',peso,qtd};
// o nome como a pessoa escreveu, com acento
const orig=cru.split(/\s+/),alvo=bonito.split(' '),lim=orig.map(x=>norm(x));let ini=-1;for(let i=0;i<=lim.length-alvo.length;i++)if(alvo.every((a,j)=>lim[i+j]===a)){ini=i;break}
const nome0=ini<0?bonito:orig.slice(ini,ini+alvo.length).join(' '),n=nome0[0].toUpperCase()+nome0.slice(1);
if(peso!==null&&qtd)peso*=qtd;
const total=(g,q,extra)=>g>=0&&g<=400?{ok:1,n,k,q,g:r1(g),...extra,...(uni===' ml'&&extra.src==='TACO'?{cerca:1}:{})}:{ok:0,tipo:'valor',n,k};
const f=porcoes.find(f=>chave(f.n)===k||chave(f.n)===chave((w.length&&un?Object.keys(UN).find(u=>UN[u]===un)+' ':'')+resto));
if(f&&f.p!=null&&peso)return total(peso*f.p/100,fmt(peso)+uni,{src:'sua porção'});
if(f&&f.g!=null&&!peso)return total((qtd??1)*f.g,fmt(qtd??1)+(((qtd??1)>1)?' porções':' porção'),{src:'sua porção'});
const a=k in escolhas&&porId.has(escolhas[k])?{id:escolhas[k],med:medidas.get(escolhas[k])||{}}:alias.get(k);
if(a){const x=porId.get(a.id),obs=x[1];
if(peso)return total(peso*x[2]/100,fmt(peso)+uni,{src:'TACO',obs});
const u=un&&a.med[un]?un:!un&&a.med.un?'un':null;
if(u){const c=qtd??1,g=c*a.med[u];return total(g*x[2]/100,`${fmt(c)} ${NOMEUN[u][c>1?1:0]}, cerca de ${fmt(g)} g`,{src:'TACO',obs,cerca:1})}
return{ok:0,tipo:'peso',n,k}}
if(f)return{ok:0,tipo:'peso',n,k};
const op=SEM.has(k)?[]:buscar(k);return op.length?{ok:0,tipo:'qual',n,k,op,peso,qtd}:{ok:0,tipo:'nada',n,k,peso,qtd,uni}}
// Separa "pão com ovo" e "arroz e feijão", mas só quando o nome inteiro não é conhecido e todas as partes são.
function expandir(s,o){return separar(s).flatMap(t=>{const r=ler(t,o);if(r.ok||r.tipo==='peso'||r.tipo==='valor')return[t];
const L=t.split(/\s+(?:com|e)\s+/i).map(x=>x.trim()).filter(Boolean);if(L.length<2)return[t];const R=L.map(x=>ler(x,o));
return R.every(x=>x.ok||x.tipo==='peso'||x.tipo==='qual')&&R.some(x=>x.ok||x.tipo==='peso')?L:[t]})}
const api={ler,separar,expandir,buscar,chave,norm,NOMES,porId};
if(typeof module!=='undefined')module.exports=api;else raiz.Leitor=api;
})(this);
