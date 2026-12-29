(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const nav=$("#nav"),menu=$(".menu"),largo=matchMedia("(min-width:961px)");
const abre=v=>{nav.classList.toggle("open",v);menu.setAttribute("aria-expanded",v)};
menu.onclick=()=>abre(!nav.classList.contains("open"));
addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){abre(false);menu.focus();e.preventDefault()}});

// Navegação: todas as páginas ficam neste documento e trocam pelo endereço depois do #.
const vistas=new Map($$("[data-view]").map(m=>[m.dataset.view,m]));
let tela="home";
function ir(alvo,foco,direto){
  const ancora=vistas.get("home").querySelector("#"+CSS.escape(alvo||"inicio"));
  const t=ancora?"home":vistas.has(alvo)?alvo:"erro-404",mudou=t!==tela,m=vistas.get(t);tela=t;
  vistas.forEach((x,k)=>x.hidden=k!==t);
  const c=document.body.classList;c.toggle("simples",["contato","entrar"].includes(t)||m.classList.contains("aviso"));
  document.title=(m.dataset.titulo?m.dataset.titulo+" | ":"")+"Alfa Consultoria Jurídica";
  $$("#nav a").forEach(l=>{const d=l.getAttribute("href").slice(1);d===t||d===m.dataset.pai?l.setAttribute("aria-current","page"):l.removeAttribute("aria-current")});
  if(ancora&&alvo&&alvo!=="inicio")ancora.scrollIntoView({behavior:mudou?"instant":"smooth"});
  else if(!direto)scrollTo({top:0,behavior:mudou?"instant":"smooth"});
  if(mudou&&foco)$("#conteudo").focus({preventScroll:true});
}
document.addEventListener("click",e=>{
  if(e.target.closest("[data-recarrega]"))return ir("inicio",true);
  const a=e.target.closest('a[href^="#"]');if(!a||a.classList.contains("skip"))return;
  e.preventDefault();const alvo=a.getAttribute("href").slice(1);abre(false);
  if(alvo==="contato"){if(!ok.hidden)limpa();if(a.dataset.servico){form.servico.value=a.dataset.servico;erro(form.servico,"")}}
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

// Serviços por necessidade: um grupo sempre aberto no desktop, sanfona no celular.
const bts=$$(".need button");
const grupo=(b,v)=>{b.setAttribute("aria-expanded",v);document.getElementById(b.getAttribute("aria-controls")).hidden=!v};
bts.forEach(b=>b.onclick=()=>{
  const era=b.getAttribute("aria-expanded")==="true";
  if(era&&largo.matches)return;
  const y=b.getBoundingClientRect().top;
  bts.forEach(x=>grupo(x,x===b&&!era));
  if(!largo.matches)scrollBy({top:b.getBoundingClientRect().top-y,behavior:"instant"});
});
largo.addEventListener("change",()=>{abre(false);if(largo.matches&&!bts.some(b=>b.getAttribute("aria-expanded")==="true"))grupo(bts[0],true)});

$$(".atua .on,.ufs span").forEach(e=>{
  const m=v=>$$(`.atua [data-uf="${e.dataset.uf}"]`).forEach(x=>x.classList.toggle("hi",v));
  e.addEventListener("pointerenter",()=>m(true));e.addEventListener("pointerleave",()=>m(false));
});

// Formulário demonstrativo: valida e simula o envio, sem mandar dados.
const form=$("#pedido"),ok=$(".ok"),bt=$("button[type=submit]",form);
const erro=(c,t)=>{const p=$("#e-"+c.id);if(!p)return;p.textContent=t;t?c.setAttribute("aria-invalid","true"):c.removeAttribute("aria-invalid")};
const regras={
  nome:v=>v.trim()?"":"Informe o seu nome.",
  email:v=>!v.trim()?"Informe o seu e-mail.":/^\S+@\S+\.\S{2,}$/.test(v.trim())?"":"Use um e-mail completo, como nome@empresa.com.",
  tel:v=>{const n=v.replace(/\D/g,"").length;return !n||n===10||n===11?"":"Inclua o DDD e o número, como (71) 91234-5678."},
  servico:v=>v?"":"Selecione um serviço ou “Ainda não sei”."
};
const ver=c=>{const t=regras[c.id](c.value);erro(c,t);return !t};
Object.keys(regras).forEach(k=>{const c=form.elements[k];
  c.addEventListener("blur",()=>{if(c.value)ver(c)});
  c.addEventListener(k==="servico"?"change":"input",()=>{if(c.hasAttribute("aria-invalid"))ver(c)});
});
form.tel.addEventListener("input",e=>{
  const c=e.target;if(c.selectionStart!==c.value.length||e.inputType?.startsWith("delete"))return;
  const n=c.value.replace(/\D/g,"").slice(0,11),m=n.length>10?7:6;
  c.value=n.length<3?n:`(${n.slice(0,2)}) ${n.slice(2,m)}${n.length>m?"-"+n.slice(m):""}`;
});
function limpa(){form.reset();$$("[aria-invalid]",form).forEach(c=>erro(c,""));form.hidden=false;ok.hidden=true}
form.addEventListener("submit",e=>{
  e.preventDefault();if(bt.classList.contains("busy"))return;
  const ruins=Object.keys(regras).map(k=>form.elements[k]).filter(c=>!ver(c));
  if(ruins.length)return ruins[0].focus();
  bt.classList.add("busy");bt.setAttribute("aria-disabled","true");$(".lb",bt).textContent="Enviando pedido";
  setTimeout(()=>{
    bt.classList.remove("busy");bt.removeAttribute("aria-disabled");$(".lb",bt).textContent="Enviar pedido";
    const s=form.servico,n=s.value==="nao-sei"?"":` sobre ${s.selectedOptions[0].text}`;
    $("#resumo").textContent=`${form.nome.value.trim().split(/\s+/)[0]}, a Alfa responderia ao seu pedido${n} pelo e-mail ${form.email.value.trim()}.`;
    form.hidden=true;ok.hidden=false;ok.focus({preventScroll:true});scrollTo({top:0,behavior:"instant"});
  },1100);
});
$("#novo").onclick=()=>{limpa();form.nome.focus()};
$("#login").addEventListener("submit",e=>{e.preventDefault();try{history.pushState(null,"","#em-construcao")}catch{}ir("em-construcao",true)});
$(".olho").onclick=e=>{const c=$("#l-senha"),v=c.type==="password";c.type=v?"text":"password";e.target.textContent=v?"Ocultar":"Mostrar";e.target.setAttribute("aria-pressed",v)};
if(location.hash)ir(location.hash.slice(1));
})();
