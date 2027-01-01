/**
 * Entrada da página de estudo. Roda antes da primeira pintura, logo depois da capa no HTML.
 * Do carrossel: a abertura já foi montada no início (StudyLink), então a página aparece pronta, igual ao último quadro.
 * Se a pessoa rolou durante a passagem, a página já abre nesse ponto.
 * Link direto: a sequência em CSS (study.css). Ao voltar pelo navegador, sem animação.
 */
const code = `(function(){var d=document.documentElement,n=performance.getEntriesByType('navigation')[0],t=0,y=0;
try{t=+sessionStorage.getItem('entrada');y=+sessionStorage.getItem('rolagem');sessionStorage.removeItem('entrada');sessionStorage.removeItem('rolagem')}catch(e){}
if(n&&n.type==='back_forward'||location.hash||Date.now()-t<8000)d.dataset.entry='done';
if(y>0&&Date.now()-t<8000&&!(n&&n.type==='back_forward')){d.style.scrollBehavior='auto';d.style.minHeight=y+innerHeight+'px';scrollTo(0,y);var p=scrollY;document.addEventListener('DOMContentLoaded',function(){if(scrollY===p)scrollTo(0,y);d.style.scrollBehavior=d.style.minHeight=''})}})()`;

export function StudyEntry() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
