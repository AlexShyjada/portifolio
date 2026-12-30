/**
 * Entrada da página de estudo. Roda antes da primeira pintura, logo depois da capa no HTML.
 * Do carrossel: a abertura já foi montada no início (StudyLink), então a página aparece pronta, igual ao último quadro.
 * Link direto: a sequência em CSS (study.css). Ao voltar pelo navegador, sem animação.
 */
const code = `(function(){var d=document.documentElement,n=performance.getEntriesByType('navigation')[0],t=0;
try{t=+sessionStorage.getItem('entrada');sessionStorage.removeItem('entrada')}catch(e){}
if(n&&n.type==='back_forward'||location.hash||Date.now()-t<8000)d.dataset.entry='done'})()`;

export function StudyEntry() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
