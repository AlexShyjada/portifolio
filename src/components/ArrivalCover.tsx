/**
 * Chegada ao início vindo de um estudo. Antes da primeira pintura, a cortina e a capa já estão no mesmo lugar em que o estudo terminou.
 * Quem tira a capa é `arrive` (StudyExit.tsx).
 */
const code = `(function(){try{var s=JSON.parse(sessionStorage.getItem('saida')),n=performance.getEntriesByType('navigation')[0];
if(!s||Date.now()-s.t>8000||n&&n.type==='back_forward')return;
var b=document.getElementById('chegada'),i=new Image();b.classList.add('is-on');if(s.pagina){b.classList.add('arrival--page');b.innerHTML=s.pagina}else if(s.capa){i.alt='';i.src=s.capa;i.style.cssText='left:'+s.left+'px;top:'+s.top+'px;width:'+s.width+'px';b.append(i)}else b.classList.add('arrival--paper');
var h=document.documentElement;h.style.scrollBehavior='auto';setTimeout(function(){b.classList.remove('is-on','arrival--page');b.replaceChildren();h.style.scrollBehavior=''},5000)}catch(e){}})()`;

export function ArrivalCover() {
  return (
    <>
      <div id="chegada" className="arrival" aria-hidden="true" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: '' }} />
      <script dangerouslySetInnerHTML={{ __html: code }} />
    </>
  );
}
