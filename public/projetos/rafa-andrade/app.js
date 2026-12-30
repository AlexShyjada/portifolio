const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const temas=JSON.parse($('#dados').textContent),dlg=$('dialog');
function abre(rot,tit,txt,itens=[],on){$('.dt small').textContent=rot;$('.dt h3').textContent=tit;$('dialog p').textContent=txt;$('dialog ol').replaceChildren(...itens.map((p,i)=>{const li=document.createElement('li'),n=document.createElement('i'),s=document.createElement('small');n.textContent=i+1;s.textContent='pág. '+p[1];li.append(n,p[0],s);if(p[0]===on)li.className='on';return li}));dlg.showModal();$('dialog ol').scrollTop=0;$('.on',dlg)?.scrollIntoView({block:'nearest'})}
const tema=(t,on)=>abre('Nosso programa',t.nome,`${t.itens.length} propostas em ${t.paginas} páginas. No site no ar, este botão abre o caderno em PDF.`,t.itens,on);
$$('[data-t]').forEach(b=>b.onclick=()=>tema(temas[b.dataset.t]));
$('.tick .v').onclick=e=>{const n=e.target.closest('[data-p]')?.dataset.p,t=n&&temas.find(t=>t.itens.some(p=>p[0]===n));if(t)tema(t,n)};
$('.x').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
const menu=o=>{$('header').classList.toggle('open',o);$('#mb').setAttribute('aria-expanded',o)};$('#mb').onclick=()=>menu(!$('header').classList.contains('open'));$('header nav').onclick=()=>menu(false);
const g=$('.grade'),pts=$$('.pts button'),passo=()=>g.children[1].offsetLeft-g.children[0].offsetLeft,vai=i=>g.scrollTo({left:i*passo(),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
const pos=()=>{const fim=g.scrollLeft+g.clientWidth>=g.scrollWidth-4,i=fim?pts.length-1:Math.round(g.scrollLeft/passo());g.toggleAttribute('data-fim',fim);pts.forEach((p,k)=>k===i?p.setAttribute('aria-current','true'):p.removeAttribute('aria-current'));$('.ant').disabled=i===0;$('.prox').disabled=fim;return i};
g.onscroll=pos;addEventListener('resize',pos);pos();pts.forEach((p,i)=>p.onclick=()=>vai(i));$('.ant').onclick=()=>vai(pos()-1);$('.prox').onclick=()=>vai(pos()+1);
const dig=v=>v.replace(/\D/g,'').length;
$$('form').forEach(f=>{const ok=()=>f.nome.value.trim().length>2&&dig(f.tel.value)>=10&&(f.cidade?!!f.cidade.value:/.+@.+\..+/.test(f.email.value)&&dig(f.cep.value)===8);
 f.oninput=()=>{$('.env',f).disabled=!ok();if(f.cidade){const s=f.cidade.previousElementSibling.previousElementSibling;s.textContent=f.cidade.value||'Selecione a cidade';s.style.color=f.cidade.value?'#fff':''}};
 f.onsubmit=e=>{e.preventDefault();if(ok())abre('Versão para portfólio','Cadastro conferido','Nenhum dado foi enviado nem guardado.')}});
$('#doar').onclick=()=>abre('Versão para portfólio','Vaquinha eleitoral','No site no ar, este botão abre a plataforma oficial de doação.');
$('.ck button').onclick=()=>$('.ck').remove();
$('.ps').onclick=e=>{const p=$('.tick').classList.toggle('off'),b=e.currentTarget;b.setAttribute('aria-pressed',p);b.setAttribute('aria-label',p?'Continuar':'Pausar')};
