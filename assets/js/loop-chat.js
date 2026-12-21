// The Loop · WhatsApp. No third-party requests until the visitor follows a link.
(() => {
  const en = document.documentElement.lang.startsWith('en');
  const service = document.body.dataset.tlService;
  const topic = service || 'The Loop';
  const url = message => 'https://wa.me/593984006648?text=' + encodeURIComponent(message);
  const choices = service ? [
    ['quote', en ? 'Request a quote' : 'Pedir una cotización',
      en ? 'Could you send me a quote for ' + topic + '?' : '¿Me ayudan con una cotización de ' + topic + '?'],
    ['scope', en ? 'What’s included?' : '¿Qué incluye?',
      en ? 'What’s included in ' + topic + '?' : '¿Qué incluye ' + topic + '?']
  ] : [
    ['sales', en ? 'Get more customers' : 'Conseguir más clientes',
      en ? 'I’d like to attract more customers. Where should I start?' : 'Quiero atraer más clientes. ¿Por dónde empiezo?'],
    ['automation', en ? 'Automate follow-up' : 'Automatizar el seguimiento',
      en ? 'How can I automate lead follow-up?' : '¿Cómo puedo automatizar el seguimiento de mis clientes potenciales?']
  ];
  choices.push(['chat', en ? 'Ask Carlos a question' : 'Hablar con Carlos',
    en ? 'I have a question about ' + topic + '.' : 'Tengo una consulta sobre ' + topic + '.']);
  const greeting = en ? 'Hi Carlos! ' : '¡Hola, Carlos! ';
  document.querySelectorAll('a[href="https://wa.me/593984006648"]').forEach(a => {
    a.href = url(greeting + choices[2][2]);
    a.dataset.waAction = 'direct';
  });
  const host = document.createElement('div');
  host.id = 'loop-whatsapp';
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = `
    <style>
      :host{position:fixed;right:env(safe-area-inset-right,0px);bottom:calc(22px + env(safe-area-inset-bottom,0px));z-index:999;font:15px/1.4 Inter,system-ui,sans-serif;color:#fff;text-align:left}
      *{box-sizing:border-box}
      button,a{font:inherit;cursor:pointer;color:inherit;border:0}
      button{display:grid;place-items:center;width:52px;height:50px;padding:0;background:#25d366;color:white;border-radius:14px 0 0 14px;box-shadow:0 4px 18px #0004}
      button:focus-visible{outline:3px solid white;outline-offset:-5px}
      button:hover,button[aria-expanded="true"]{background:#128c52}
      button[aria-expanded="false"] .close,button[aria-expanded="true"] .mark{display:none}
      section{position:absolute;right:12px;bottom:62px;width:min(334px,calc(100vw - 24px - env(safe-area-inset-right,0px) - env(safe-area-inset-left,0px)));max-height:calc(100dvh - 100px - env(safe-area-inset-bottom));overflow:auto;background:linear-gradient(145deg,#301956,#101018 58%);border:1px solid #695389;border-radius:22px;box-shadow:0 18px 54px #0006;padding:20px}
      strong{font-size:21px;display:block;margin:8px 0 16px;letter-spacing:-.04em}
      small{color:#ded6f3;font-size:13px}
      a{display:flex;align-items:center;justify-content:space-between;background:#ffffff0d;border:1px solid #ffffff32;padding:12px;border-radius:13px;text-decoration:none;margin:8px 0;font-weight:600}
      a:after{content:'↗';color:#b6ff3b}
      a:hover{background:#7c3aed66}
      :focus-visible{outline:3px solid #ab86ff;outline-offset:2px}
      @media(prefers-reduced-motion:no-preference){
        section:not([hidden]){animation:loopOpen .18s ease-out}
        @keyframes loopOpen{from{opacity:0;transform:translateY(8px)}}
      }
    </style>
    <button type="button" aria-controls="options" aria-expanded="false">
      <svg class="mark" width="29" height="29" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3.6 17A10 10 0 1 1 7 20.6L2 22Z"/><path fill="currentColor" stroke="none" d="M8 6.6c.5-.2 1.2-.1 1.4.4l1.1 2.4c.2.5-.5 1.1-1 1.7a8 8 0 0 0 3.8 3.4l1.2-1.4c.3-.3 2.9 1 3.1 1.3.3 1.6-1.2 3-3 2.7-3.7-.6-8.2-5-8-8.5.1-1 .7-1.7 1.4-2Z"/></svg>
      <svg class="close" width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5L19 19M19 5L5 19"/></svg>
    </button>
    <section id="options" hidden>
      <small></small>
      <strong>${en ? 'How can we help?' : '¿En qué te ayudamos?'}</strong>
      <div></div>
      <small>${en ? 'Edit your message in WhatsApp before sending.' : 'Puedes editar el mensaje en WhatsApp antes de enviarlo.'}</small>
    </section>`;
  const button = root.querySelector('button');
  const panel = root.querySelector('section');
  panel.querySelector('small').textContent = topic + ' · WhatsApp';
  for (const [action, label, message] of choices) {
    const a = document.createElement('a');
    a.href = url(greeting + message);
    a.textContent = label;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.dataset.waAction = action;
    panel.querySelector('div').append(a);
  }
  function track(action) {
    if (document.body.hasAttribute('data-tl-consent') && document.body.dataset.tlConsent !== 'yes') return;
    if (typeof window.gtag === 'function') window.gtag('event', action === 'open' ? 'whatsapp_open' : 'whatsapp_click',
      {send_to:'G-FSK563SVSJ', intent:action, language:en ? 'en' : 'es', service_name:service || 'general'});
  }
  function toggle(open) {
    panel.hidden = !open;
    button.setAttribute('aria-expanded',String(open));
    const label = open ? (en ? 'Close' : 'Cerrar') : (en ? 'Let’s chat' : 'Hablemos');
    button.setAttribute('aria-label',label + ' · WhatsApp');
    button.title = label + ' · WhatsApp';
    if (open) track('open');
  }
  toggle(false);
  button.onclick = () => toggle(panel.hidden);
  document.addEventListener('click', e => {
    const link = e.composedPath().find(el => el.dataset?.waAction);
    if (link && e.isTrusted) track(link.dataset.waAction);
    if (!panel.hidden && !e.composedPath().includes(host)) toggle(false);
  },true);
  host.addEventListener('focusout', e => { if (!panel.hidden && e.relatedTarget && e.relatedTarget !== host && !root.contains(e.relatedTarget)) toggle(false); });
  host.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !panel.hidden) { toggle(false); button.focus(); }
  });
  document.body.append(host);
})();