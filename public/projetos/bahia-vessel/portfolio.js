// Camada do portfólio sobre o código publicado: links abrem os arquivos locais
// e nada (contato, formulário, medição) sai daqui.
(() => {
  self.fetch = () => new Promise(() => {}); navigator.sendBeacon = () => true;
  // Em visualizadores isolados o navegador nega cookie e armazenamento.
  try { void document.cookie; } catch { Object.defineProperty(document, 'cookie', { get: () => '', set() {} }); }
  for (const k of ['localStorage', 'sessionStorage']) try { void self[k]; } catch {
    const m = new Map(); Object.defineProperty(self, k, { value: { getItem: (i) => m.get(i) ?? null, setItem: (i, v) => m.set(i, String(v)), removeItem: (i) => m.delete(i), clear: () => m.clear() } });
  }
  for (const k of ['pushState', 'replaceState']) {
    const f = history[k].bind(history); history[k] = (e, t) => { try { f(e, t); } catch {} };
  }
  const rotas = {"/terminal-trba":"terminal-trba.html","/terminal-da-usiba":"terminal-da-usiba.html","/quem-somos":"quem-somos.html","/rebobinamento-de-motores":"rebobinamento-de-motores.html","/base-naval-de-aratu":"base-naval-de-aratu.html","/itens-para-tripulacao":"itens-para-tripulacao.html","/pecas-e-salvatagem":"pecas-e-salvatagem.html","/terminal-de-cotegipe":"terminal-de-cotegipe.html","/aracaju-barra-dos-coqueiros":"aracaju-barra-dos-coqueiros.html","/":"index.html","/politica-de-privacidade":"politica-de-privacidade.html","/terminal-de-madre-de-deus":"terminal-de-madre-de-deus.html","/cs-porto-aratu":"cs-porto-aratu.html","/tecon-salvador":"tecon-salvador.html","/eletrodomesticos-para-navios":"eletrodomesticos-para-navios.html","/porto-de-ilheus":"porto-de-ilheus.html","/terminal-da-dow":"terminal-da-dow.html","/en":"en.html","/rancho-para-navios":"rancho-para-navios.html","/porto-de-salvador":"porto-de-salvador.html","/terminais-de-aratu":"terminais-de-aratu.html","/rancho-personalizado":"rancho-personalizado.html","/terminal-da-enseada":"terminal-da-enseada.html","/en/port-of-salvador":"en-port-of-salvador.html","/en/ship-provisions":"en-ship-provisions.html","/en/trba-terminal":"en-trba-terminal.html","/en/marine-appliances":"en-marine-appliances.html","/en/technical-stores":"en-technical-stores.html","/en/aratu-terminals":"en-aratu-terminals.html","/en/aracaju-barra-dos-coqueiros":"en-aracaju-barra-dos-coqueiros.html","/en/slop-chest-crew-requests":"en-slop-chest-crew-requests.html","/en/about-us":"en-about-us.html","/en/cotegipe-terminal":"en-cotegipe-terminal.html","/en/dow-terminal":"en-dow-terminal.html","/en/cs-porto-aratu":"en-cs-porto-aratu.html","/en/tecon-salvador":"en-tecon-salvador.html","/en/port-of-ilheus":"en-port-of-ilheus.html","/en/aratu-naval-base":"en-aratu-naval-base.html","/en/privacy-policy":"en-privacy-policy.html","/en/custom-crew-provisions":"en-custom-crew-provisions.html","/en/enseada-terminal":"en-enseada-terminal.html","/en/electric-motor-rewinding":"en-electric-motor-rewinding.html","/en/usiba-terminal":"en-usiba-terminal.html","/en/madre-de-deus-terminal":"en-madre-de-deus-terminal.html"}, en = self.__BV_PATH.startsWith('/en');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const aviso = document.createElement('div'); aviso.className = 'pf-aviso'; aviso.setAttribute('role', 'status');
  let t; const say = () => {
    aviso.textContent = en ? 'Portfolio reproduction: nothing is sent from here.' : 'Reprodução para portfólio: nada é enviado daqui.';
    aviso.classList.add('on'); clearTimeout(t); t = setTimeout(() => aviso.classList.remove('on'), 3500);
  };
  const ir = (id) => {
    const el = id ? document.getElementById(id) : document.body;
    el?.scrollIntoView({ behavior: calm ? 'instant' : 'smooth', block: 'start' });
  };
  // preventDefault na captura: o código do site ainda recebe o clique, mas não navega.
  addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]'); if (!a) return;
    e.preventDefault();
    const [p, id] = a.getAttribute('href').split('#');
    if (!p || p === self.__BV_PATH) return ir(id);
    if (rotas[p]) { (self.__BV_IR || ((u) => { location.href = u; }))(rotas[p] + (id ? '#' + id : '')); return; }
    say();
  }, true);
  addEventListener('auxclick', (e) => e.target.closest?.('a[href]') && e.preventDefault(), true);
  addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); say(); }, true);
  addEventListener('load', () => setTimeout(() => {
    const l = document.createElement('p'); l.className = 'pf-linha';
    l.textContent = en ? 'Reproduction for the portfolio.' : 'Reprodução para portfólio.';
    document.body.append(l, aviso);
  }, 300));
  // Comentário que não é desta página: volta à página inicial.
  addEventListener('message', (e) => {
    if (e.source === parent && e.data?.tipo === 'ir' && self.__BV_PATH !== '/' && !document.querySelector(`[data-nota="${CSS.escape(e.data.id)}"]`))
      (self.__BV_IR || ((u) => { location.href = u; }))('index.html' + (e.data.id === 'hero' ? '' : '#' + e.data.id));
  });
})();
