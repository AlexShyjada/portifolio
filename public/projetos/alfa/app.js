(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const nav=$("#nav"),menu=$(".menu"),largo=matchMedia("(min-width:961px)");
const abre=v=>{nav.classList.toggle("open",v);menu.setAttribute("aria-expanded",v)};
menu.onclick=()=>abre(!nav.classList.contains("open"));
addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){abre(false);menu.focus();e.preventDefault()}});

// Navegação: todas as páginas ficam neste documento e trocam pelo endereço depois do #.
const vistas=new Map($$("[data-view]").map(m=>[m.dataset.view,m]));
let tela="home";
// Na página inicial, o menu fica transparente sobre a abertura até a rolagem começar.
const topo=()=>document.body.classList.toggle("topo",tela==="home"&&scrollY<60);
addEventListener("scroll",topo,{passive:true});
// O botão flutuante de WhatsApp sobe quando ficaria por cima de outro botão.
const zap=$(".zap");let zq=0;
const cede=()=>{zq=0;const l=zap.offsetLeft,t=zap.offsetTop,b=t+zap.offsetHeight;
  const r=$$("main:not([hidden]) .btn,footer .btn").map(x=>x.getBoundingClientRect()).find(r=>r.width&&r.right>l-8&&r.left<l+zap.offsetWidth&&r.top<b+8&&r.bottom>t-8);
  zap.style.setProperty("--sobe",r?Math.max(0,b-r.top+12)+"px":"0px")};
const pede=()=>{zq||(zq=requestAnimationFrame(cede))};
addEventListener("scroll",pede,{passive:true});addEventListener("resize",pede);addEventListener("load",pede);
function ir(alvo,foco,direto){
  const ancora=vistas.get("home").querySelector("#"+CSS.escape(alvo||"inicio"));
  const t=ancora?"home":vistas.has(alvo)?alvo:"erro-404",mudou=t!==tela,m=vistas.get(t);tela=t;
  vistas.forEach((x,k)=>x.hidden=k!==t);
  const c=document.body.classList;c.toggle("simples",["contato","entrar","cliente"].includes(t)||m.classList.contains("aviso"));
  topo();document.title=(m.dataset.titulo?m.dataset.titulo+" | ":"")+"Alfa Consultoria Jurídica";
  $$("#nav a").forEach(l=>{const d=l.getAttribute("href").slice(1);(d==="inicio"&&t==="home")||d===t||d===m.dataset.pai?l.setAttribute("aria-current","page"):l.removeAttribute("aria-current")});
  if(ancora&&alvo&&alvo!=="inicio")ancora.scrollIntoView({behavior:mudou?"instant":"smooth"});
  else if(!direto)scrollTo({top:0,behavior:mudou?"instant":"smooth"});
  if(mudou&&foco)$("#conteudo").focus({preventScroll:true});
}
document.addEventListener("click",e=>{
  if(e.target.closest("[data-recarrega]"))return ir("inicio",true);
  const a=e.target.closest('a[href^="#"]');if(!a||a.classList.contains("skip"))return;
  e.preventDefault();const alvo=a.getAttribute("href").slice(1);abre(false);
  if(alvo==="contato"){if(!ok.hidden)limpa();if(a.dataset.servico)escolhe(a.dataset.servico)}
  if(alvo==="servicos")filtra(a.dataset.filtro||"");
  try{history.pushState(null,"","#"+alvo)}catch{}
  ir(alvo,true);
});
addEventListener("popstate",()=>ir(location.hash.slice(1)));
// Um comentário do portfólio pode apontar para uma seção de outra página: abre a página antes de rolar.
addEventListener("message",e=>{
  if(window.parent===window||e.source!==window.parent||e.data?.tipo!=="ir")return;
  const el=$$(`[data-nota="${CSS.escape(String(e.data.id))}"]`);
  if(!el.length||el.some(x=>x.getClientRects().length))return;
  const v=el[0].closest("[data-view]").dataset.view;ir(v==="home"?"inicio":v);
});

// Serviços: tocar na aba traz a pasta para a frente; o foco pelo teclado faz o mesmo.
const folhas=$$(".folha");
const traz=i=>{const l=$(".leque"),f=folhas[i],e=getComputedStyle(f);if(e.position!=="sticky")return;
  const passo=f.offsetHeight+parseFloat(getComputedStyle(folhas[0]).marginBottom)+parseFloat(getComputedStyle(folhas[1]).marginTop);
  scrollTo({top:l.getBoundingClientRect().top+scrollY+i*passo-parseFloat(e.top)+1,behavior:"instant"})};
let fq=0;
const sombra=()=>{fq=0;const r=folhas.map(f=>f.getBoundingClientRect());if(r[0].top>innerHeight||r[5].bottom<0)return;
  folhas.forEach((f,i)=>{const p=i?Math.min(1,Math.max(0,(r[i-1].bottom-r[i].top)/r[i].height)):0;
    f.style.setProperty("--s",Math.min(1,p*6,(1-p)*8).toFixed(3));if(i)folhas[i-1].style.setProperty("--e",p.toFixed(3))})};
addEventListener("scroll",()=>{fq||(fq=requestAnimationFrame(sombra))},{passive:true});
folhas.forEach((f,i)=>f.addEventListener("focusin",e=>e.target.matches(":focus-visible")&&traz(i)));
largo.addEventListener("change",()=>abre(false));

const fbs=$$(".filtros button");
function filtra(v){fbs.forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===v));$$(".bloco").forEach(b=>b.hidden=v!==""&&b.dataset.g!==v)}
fbs.forEach(b=>b.onclick=()=>filtra(b.dataset.f));

// Depoimentos: o texto completo abre em uma janela por cima; tocar fora dela fecha.
$$("[data-fala]").forEach(b=>b.onclick=()=>$("#fala-"+b.dataset.fala).showModal());
$$(".fala").forEach(d=>d.onclick=e=>{if(e.target===d||e.target.closest(".fecha"))d.close()});

// Mapa: a região escolhida fica acesa, e as linhas partem de Salvador.
const mapa=$(".mapa"),regs=$$(".regioes button");
const acende=u=>{mapa.classList.toggle("filtra",!!u);$$("[data-uf],[data-l]",mapa).forEach(x=>x.classList.toggle("hi",!!u&&u.split(" ").includes(x.dataset.uf||x.dataset.l)))};
const fixa=()=>acende(regs.find(b=>b.getAttribute("aria-pressed")==="true")?.dataset.ufs);
regs.forEach(b=>{b.onclick=()=>{const v=b.getAttribute("aria-pressed")!=="true";regs.forEach(x=>x.setAttribute("aria-pressed",v&&x===b));fixa()};
  b.addEventListener("pointerenter",e=>e.pointerType==="mouse"&&acende(b.dataset.ufs));b.addEventListener("pointerleave",fixa)});

// Movimento: números que sobem, régua e linhas do mapa, uma vez, quando aparecem.
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const conta=e=>{const v=+e.dataset.conta,c=v%1?1:0,f=n=>n.toLocaleString("pt-BR",{minimumFractionDigits:c,maximumFractionDigits:c}),t0=performance.now();
  const p=t=>{const k=Math.min(1,(t-t0)/1300);e.textContent=f(v*(1-(1-k)**4));if(k<1)requestAnimationFrame(p)};requestAnimationFrame(p)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add("viu");if(!calmo)$$("[data-conta]",e.target).forEach(conta)}),{threshold:.3});
$$(".bento>div,.atua").forEach(e=>io.observe(e));

// Entradas: cada elemento aparece uma vez, quando chega à tela. Formulários e texto de leitura ficam sempre visíveis.
if(!calmo){
  const tipos={
    titulo:".num h2,.serv h2,.dep h2,.atua h2,.teaser h2,.cta h2,.pil>h2,.imp h2,.alb h2,.marca h2,.lgpd h2,.assess h2,.qa h1,.ab h1,.blog h1,.lado h1,.cab h1,.art h1",
    foto:".teaser .ft,.qa .wrap>img,.cap>img,.marca .wrap>img,.tela>img,.lado img,.vis>img,.cab img,.art header img,.alb figure>img,.bf",
    "":".abre p,.bento>div,.cabeca .btn,.leque,.falas figure,.tx2>p,.regioes button,.mapa,.pl p,.pl .btn,.cta .btn,.colf>div,.qa p,.pil article,.imp .wrap>p,.imp li,.cap .placa,.bloco li,.mt p,.mt .btn,.passos li,.lgpd p,.inc li,.lgpd .btn,.ck,.assess a,.posts article,.pedido,.lado p,.cli header h1,.agora,.anda li,.docs li,.socorro"};
  const alvos=[];
  for(const[t,s]of Object.entries(tipos))$$(s).forEach(e=>{if(alvos.some(a=>a!==e&&a.contains(e)&&!a.matches(".bf")))return;e.classList.add("ap");if(t)e.classList.add(t);alvos.push(e)});
  const fim=e=>{e.classList.remove("ap","entra-ja","titulo","foto");e.style.removeProperty("--n")};
  const olha=new IntersectionObserver(es=>{const n=new Map;es.forEach(({isIntersecting,target:e})=>{if(!isIntersecting)return;olha.unobserve(e);
    const p=e.parentElement,i=n.get(p)||0;n.set(p,i+1);e.style.setProperty("--n",Math.min(i,6));e.classList.add("entra-ja");
    setTimeout(()=>fim(e),2300)})},{rootMargin:"0px 0px -10% 0px"});
  alvos.forEach(e=>olha.observe(e));
}

// Formulário demonstrativo: valida e simula o envio, sem mandar dados.
const form=$("#pedido"),ok=$(".ok"),bt=$("button[type=submit]",form);
const no=k=>k==="situacao"?$(".sit"):form.elements[k];
const erro=(k,t)=>{const p=$("#e-"+k);if(!p)return;p.textContent=t;const c=no(k);t?c.setAttribute("aria-invalid","true"):c.removeAttribute("aria-invalid")};
const regras={
  nome:v=>v.trim()?"":"Informe o seu nome.",
  email:v=>!v.trim()?"Informe o seu e-mail.":/^\S+@\S+\.\S{2,}$/.test(v.trim())?"":"Use um e-mail completo, como nome@empresa.com.",
  tel:v=>{const n=v.replace(/\D/g,"").length;return !n||n===10||n===11?"":"Inclua o DDD e o número, como (71) 91234-5678."},
  situacao:v=>v?"":"Escolha uma situação ou “Ainda não sei”."
};
const ver=k=>{const t=regras[k](form.elements[k].value);erro(k,t);return !t};
["nome","email","tel"].forEach(k=>{const c=form.elements[k];
  c.addEventListener("blur",()=>{if(c.value)ver(k)});
  c.addEventListener("input",()=>{if(c.hasAttribute("aria-invalid"))ver(k)});
});
// A situação escolhida mostra só os serviços dela.
const svc=$(".svc"),chips=$(".chips");
const situa=v=>{const b=$(`.bloco[data-g="${v}"]`);chips.replaceChildren(...(b?$$("li a",b):[]).map(a=>{const l=document.createElement("label"),i=document.createElement("input"),s=document.createElement("span");i.type="radio";i.name="servico";i.value=a.getAttribute("href").slice(9);s.textContent=$("b",a).textContent;l.append(i,s);return l}));svc.hidden=!b;erro("situacao","")};
$$("[name=situacao]",form).forEach(r=>r.onchange=()=>situa(r.value));
function escolhe(s){const g=$(`.bloco a[href="#servico-${s}"]`)?.closest(".bloco").dataset.g;if(!g)return;form.situacao.value=g;situa(g);$(`[value="${s}"]`,chips).checked=true}
form.tel.addEventListener("input",e=>{
  const c=e.target;if(c.selectionStart!==c.value.length||e.inputType?.startsWith("delete"))return;
  const n=c.value.replace(/\D/g,"").slice(0,11),m=n.length>10?7:6;
  c.value=n.length<3?n:`(${n.slice(0,2)}) ${n.slice(2,m)}${n.length>m?"-"+n.slice(m):""}`;
});
function limpa(){form.reset();Object.keys(regras).forEach(k=>erro(k,""));situa("");form.hidden=false;ok.hidden=true}
form.addEventListener("submit",e=>{
  e.preventDefault();if(bt.classList.contains("busy"))return;
  const ruins=["situacao","nome","email","tel"].filter(k=>!ver(k));
  if(ruins.length)return (ruins[0]==="situacao"?$("[name=situacao]",form):form.elements[ruins[0]]).focus();
  bt.classList.add("busy");bt.setAttribute("aria-disabled","true");$(".lb",bt).textContent="Enviando pedido";
  setTimeout(()=>{
    bt.classList.remove("busy");bt.removeAttribute("aria-disabled");$(".lb",bt).textContent="Enviar pedido";
    const s=$(":checked+span",chips),n=s?` sobre ${s.textContent}`:"";
    $("#resumo").textContent=`${form.nome.value.trim().split(/\s+/)[0]}, a Alfa responderia ao seu pedido${n} pelo e-mail ${form.email.value.trim()}.`;
    form.hidden=true;ok.hidden=false;ok.focus({preventScroll:true});scrollTo({top:0,behavior:"instant"});
  },1100);
});
$("#novo").onclick=()=>{limpa();$("[name=situacao]",form).focus()};
$("#login").addEventListener("submit",e=>{e.preventDefault();try{history.pushState(null,"","#cliente")}catch{}ir("cliente",true)});
// Área do cliente: documentos abrem em uma janela, e a mensagem é só demonstração, sem envio.
$$("[data-papel]").forEach(b=>b.onclick=()=>$("#papel-"+b.dataset.papel).showModal());
const aj=$("#ajuda"),foi=$(".foi"),msg=$("#a-msg"),emsg=$("#e-msg");
const falta=v=>{emsg.textContent=v?"Escreva a sua mensagem.":"";v?msg.setAttribute("aria-invalid","true"):msg.removeAttribute("aria-invalid")};
msg.addEventListener("input",()=>falta(false));
aj.addEventListener("submit",e=>{e.preventDefault();if(!msg.value.trim()){falta(true);return msg.focus()}
  $("p",foi).textContent=`Neste exemplo nada é enviado. No site real, a equipe receberia a sua pergunta sobre ${aj.assunto.value}.`;aj.hidden=true;foi.hidden=false;foi.focus({preventScroll:true})});
$(".btn",foi).onclick=()=>{aj.reset();falta(false);aj.hidden=false;foi.hidden=true;msg.focus()};
$(".olho").onclick=e=>{const c=$("#l-senha"),v=c.type==="password";c.type=v?"text":"password";e.target.textContent=v?"Ocultar":"Mostrar";e.target.setAttribute("aria-pressed",v)};
location.hash?ir(location.hash.slice(1)):ir("inicio",false,true);
})();

// Abertura: entrada única, luz da janela e profundidade com o mouse e a rolagem.
(()=>{const h=document.querySelector(".hx"),f=h.querySelector(".foto"),calmo=matchMedia("(prefers-reduced-motion:reduce)");
// a entrada acontece uma vez só
h.querySelector(".btn").addEventListener("animationend",()=>setTimeout(()=>h.classList.add("visto"),1200),{once:true});
new IntersectionObserver(([e])=>h.classList.toggle("longe",!e.isIntersecting)).observe(h);
let x=0,y=0,r=0,X=0,Y=0,q=0;
const passo=()=>{x+=(X-x)*.07;y+=(Y-y)*.07;r=Math.min(1,Math.max(0,scrollY/h.offsetHeight||0));
 f.style.setProperty("--x",x.toFixed(3));f.style.setProperty("--y",y.toFixed(3));f.style.setProperty("--r",r.toFixed(3));
 q=Math.abs(X-x)+Math.abs(Y-y)>.004?requestAnimationFrame(passo):0};
const vai=()=>{if(!q&&!calmo.matches)q=requestAnimationFrame(passo)};
h.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;const b=h.getBoundingClientRect();X=(e.clientX-b.left)/b.width*2-1;Y=(e.clientY-b.top)/b.height*2-1;vai()});
h.addEventListener("pointerleave",()=>{X=Y=0;vai()});addEventListener("scroll",vai,{passive:true})})();
