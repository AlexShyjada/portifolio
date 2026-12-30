(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const nav=$("#nav"),menu=$(".menu"),toast=$(".toast");
const abre=v=>{nav.classList.toggle("open",v);menu.setAttribute("aria-expanded",v)};
menu.onclick=()=>abre(!nav.classList.contains("open"));
addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){abre(false);menu.focus();e.preventDefault()}});
let tt;const diz=t=>{toast.textContent=t;toast.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove("on"),3500)};

// Movimento: nada roda com movimento reduzido
const calmo=matchMedia("(prefers-reduced-motion:reduce)");
const parado=()=>calmo.matches;
const move=(el,q,o)=>{if(!parado()&&el.animate)el.animate(q,{duration:280,easing:"cubic-bezier(.2,.8,.2,1)",fill:"backwards",...o})};
const hero=$(".hero");
if("IntersectionObserver" in window){
  const o=new IntersectionObserver(l=>l.forEach(e=>e.target.classList.toggle("fora",!e.isIntersecting)));[hero,$(".fim")].forEach(e=>o.observe(e));
  // Cada seção entra uma vez, quando aparece. Sem movimento, nada fica escondido
  const alvos=[...$$("main[data-view=inicio] section:not(.hero) h2"),...$$("[data-entra]")];
  if(!parado()){
    const r=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){r.unobserve(e.target);e.target.classList.replace("espera","revela")}}),{threshold:.2});
    alvos.forEach(e=>{[...e.children].forEach((f,i)=>f.style.setProperty("--i",i));e.classList.add("espera");r.observe(e)});
  }
}
// A personagem e o céu respondem de leve ao mouse
if(matchMedia("(hover:hover) and (pointer:fine)").matches)hero.addEventListener("pointermove",e=>{if(parado())return;const r=hero.getBoundingClientRect();hero.style.setProperty("--px",((e.clientX-r.left)/r.width*2-1).toFixed(3));hero.style.setProperty("--py",((e.clientY-r.top)/r.height*2-1).toFixed(3))});

// Telas: evento e inscrição ficam neste documento e trocam pelo endereço depois do #
const vistas=$$("[data-view]");let tela="inicio";
function ir(alvo,foco){
  const v=alvo==="inscricao"?"inscricao":"inicio",mudou=v!==tela;tela=v;
  vistas.forEach(m=>m.hidden=m.dataset.view!==v);
  document.title=(v==="inscricao"?"Inscrição | ":"")+"Semcomp SSA 2021";
  if(mudou&&v==="inscricao")limpa();
  const el=v==="inicio"&&alvo&&alvo!=="inicio"&&document.getElementById(alvo);
  if(el)el.scrollIntoView({behavior:mudou?"instant":"auto"});else scrollTo({top:0,behavior:mudou?"instant":"auto"});
  onde();
  if(mudou&&foco){const m=vistas.find(m=>m.dataset.view===v);m.tabIndex=-1;m.focus({preventScroll:true})}
}
document.addEventListener("click",e=>{
  const a=e.target.closest('a[href^="#"]');if(!a||a.classList.contains("skip"))return;
  e.preventDefault();abre(false);
  if("demo" in a.dataset)return diz("Nesta versão de portfólio, este link não abre outro site.");
  if(a.dataset.dia){filtra("");dia(a.dataset.dia)}
  const alvo=a.getAttribute("href").slice(1);
  try{history.pushState(null,"","#"+alvo)}catch{}
  ir(alvo,true);
});
addEventListener("popstate",()=>ir(location.hash.slice(1)));
// Um comentário do portfólio pode apontar para uma tela que está oculta: abre antes de rolar
addEventListener("message",e=>{
  if(window.parent===window||e.source!==window.parent||e.data?.tipo!=="ir")return;
  const id=String(e.data.id);
  if(id==="inscricao")return ir("inscricao");
  if(tela!=="inicio")ir("inicio");
});

// O menu marca a seção que está na tela
const elos=$$("#nav a:not(.btn)").map(a=>[a,document.getElementById(a.hash.slice(1))]);
const onde=()=>{const l=innerHeight*.4,fim=innerHeight+scrollY>=document.documentElement.scrollHeight-2;const v=elos.filter(([,s])=>s.getClientRects().length),n=fim?v.at(-1):v.filter(([,s])=>s.getBoundingClientRect().top<=l).at(-1);const dentro=n&&(n===v.at(-1)||n[1].getBoundingClientRect().bottom>l);elos.forEach(e=>e===n&&dentro?e[0].setAttribute("aria-current","true"):e[0].removeAttribute("aria-current"))};
addEventListener("scroll",onde,{passive:true});addEventListener("resize",onde);

// Abas com setas do teclado (dias e palestrantes)
function abas(lista,muda){
  const b=$$("[role=tab]",lista);
  const sel=x=>{const de=b.find(y=>y.getAttribute("aria-selected")==="true");b.forEach(y=>{const s=y===x;y.setAttribute("aria-selected",s);y.tabIndex=s?0:-1;document.getElementById(y.getAttribute("aria-controls")).hidden=!s});muda?.(x,de,Math.sign(b.indexOf(x)-b.indexOf(de)))};
  b.forEach((x,i)=>{x.onclick=()=>sel(x);x.onkeydown=e=>{
    const n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:b.length-1}[e.key];if(n===undefined)return;
    e.preventDefault();const y=b[(n+b.length)%b.length];sel(y);y.focus()}});
  return sel;
}
const selDia=abas($(".dias"),(x,de,s)=>{
  // A faixa colorida corre até o dia escolhido e a lista entra pelo mesmo lado
  if(s){move(x,[{transform:`translateX(${de.offsetLeft-x.offsetLeft}px)`},{transform:"none"}],{duration:380,pseudoElement:"::after"});
    $$(".lista li:not([hidden]),.vazio:not([hidden])",document.getElementById(x.getAttribute("aria-controls"))).forEach((l,i)=>move(l,[{transform:`translateX(${s*36}px)`,opacity:0},{transform:"none",opacity:1}],{delay:i*40}))}
  const l=$(".dias");if(l.scrollWidth>l.clientWidth)l.scrollTo({left:x.offsetLeft-l.clientWidth/2+x.offsetWidth/2})});
const dia=d=>selDia($("#dia-"+d));
abas($(".gente"),(x,de,s)=>{if(!s)return;
  move($("img",x),[{transform:"scale(.88)"},{transform:"scale(1.05)",offset:.6},{transform:"none"}],{duration:380});
  [...document.getElementById(x.getAttribute("aria-controls")).children].forEach((c,i)=>move(c,[{transform:`translateX(${s*36}px)`,opacity:0},{transform:"none",opacity:1}],{delay:i*70,duration:340}))});

// Filtro por área
function filtra(t){
  const antes=new Map($$(".painel:not([hidden]) .lista li:not([hidden])").map(l=>[l,l.getBoundingClientRect().top]));
  $$(".trilhas button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===t));
  $$(".painel").forEach(p=>{let n=0;$$(".lista li",p).forEach(l=>{const v=!t||l.dataset.t===t;l.hidden=!v;n+=v});
    const z=$(".vazio",p);z.hidden=n>0;
    if(!n){const o=$$(`.lista li[data-t="${t}"]`)[0].closest(".painel");z.innerHTML="";const q=document.createElement("p");q.textContent="Nenhuma palestra dessa área neste dia.";const b=document.createElement("button");b.type="button";b.textContent="Ir para "+o.dataset.nome;b.onclick=()=>{dia(o.dataset.d);$("#dia-"+o.dataset.d).focus()};z.append(q,b)}
  });
  // Com o filtro ligado, cada aba diz quantos itens daquela área o dia tem
  $$(".dias small").forEach(s=>{const n=t&&$$(`#${s.parentNode.getAttribute("aria-controls")} .lista li[data-t="${t}"]`).length;s.dataset.t=t||s.dataset.area;s.textContent=t?n?n+(n>1?" itens":" item"):"Nenhum":s.dataset.tema;s.parentNode.classList.toggle("sem",!!t&&!n)});
  // Quem fica desliza para o novo lugar; quem chega aparece
  $$(".painel:not([hidden]) .lista li:not([hidden])").forEach(l=>{const y=antes.has(l)?antes.get(l)-l.getBoundingClientRect().top:0;
    if(!antes.has(l))move(l,[{opacity:0},{opacity:1}],{delay:80});else if(y)move(l,[{transform:`translateY(${y}px)`},{transform:"none"}],{duration:340})});
  $("#aviso-prog").textContent=t?"Mostrando só "+$(`.trilhas [data-t="${t}"]`).textContent:"Mostrando todas as áreas";
}
$$(".trilhas button").forEach(b=>b.onclick=()=>filtra(b.getAttribute("aria-pressed")==="true"?"":b.dataset.t));

// Minha programação
const salvas=()=>$$(".salvar[aria-pressed=true]");
$$(".salvar").forEach(b=>b.onclick=()=>{
  const v=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",v);$("span",b).textContent=v?"Salva":"Salvar";
  const ul=$("#minha-lista");ul.innerHTML="";
  salvas().forEach(s=>{const l=s.closest("li"),li=document.createElement("li"),h=document.createElement("span"),t=document.createElement("b");h.className="h";const hr=$(".h",l).firstChild;li.dataset.t=l.dataset.t;h.textContent=l.closest(".painel").dataset.curto+(hr.nodeType===3?", "+hr.textContent.trim():"");t.textContent=$("h4",l).textContent;li.append(h,t);ul.append(li);
    if(v&&s===b)move(li,[{transform:"translateX(-24px)",opacity:0},{transform:"none",opacity:1}],{duration:340})});
  if(v)move($(".ic",b),[{transform:"translateY(-10px) scale(1.3)"},{transform:"none"}],{duration:320,easing:"cubic-bezier(.3,1.6,.5,1)"});
  $("#minha-vazia").hidden=salvas().length>0;
  diz(v?"Palestra salva em Minha programação.":"Palestra retirada de Minha programação.");
});

// Inscrição: valida no navegador e não envia nada
const form=$("form"),ok=$(".ok");
const regras={nome:v=>v.trim()?"":"Escreva seu nome completo.",email:v=>!v.trim()?"Escreva seu e-mail.":/^\S+@\S+\.\S+$/.test(v.trim())?"":"Confira o e-mail. Exemplo: nome@email.com.",perfil:v=>v?"":"Escolha como você participa."};
const marca=(n,m)=>{form[n].toggleAttribute("aria-invalid",false);if(m)form[n].setAttribute("aria-invalid","true");$("#"+n+"-e").textContent=m};
const limpa=()=>{form.reset();Object.keys(regras).forEach(n=>marca(n,""));form.hidden=false;ok.hidden=true};
Object.keys(regras).forEach(n=>{form[n].addEventListener("blur",()=>form[n].value&&marca(n,regras[n](form[n].value)));form[n].addEventListener("input",()=>$("#"+n+"-e").textContent&&marca(n,regras[n](form[n].value)))});
form.onsubmit=e=>{e.preventDefault();
  const er=Object.keys(regras).filter(n=>{const m=regras[n](form[n].value);marca(n,m);return m});
  if(er.length)return form[er[0]].focus();
  $("#ok-t").textContent="Tudo certo, "+form.nome.value.trim().split(/\s+/)[0]+". No site real, o link da transmissão chegaria por e-mail.";
  form.hidden=true;ok.hidden=false;ok.focus();scrollTo({top:0});
};
if(location.hash.length>1)ir(location.hash.slice(1));
})();
