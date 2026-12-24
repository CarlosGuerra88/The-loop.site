// Meta is initialized in GTM only after a marketing opt-in. No form or chat values.
(() => {
  'use strict';
  if (window.tlMarketingBound) return;
  window.tlMarketingBound = true;
  const key = 'tl_marketing_v1';
  const en = document.documentElement.lang.startsWith('en');
  const service = document.body.dataset.tlService;
  const data = service ? {content_name:service, content_category:'service'} : {};
  let choice = null, counted = false;
  try { choice = localStorage.getItem(key); } catch {}
  function send(name) {
    if (!window.tlMarketingAllowed || !window.tlMetaActive || !window.fbq) return;
    const custom = name === 'CalculatorComplete' || name === 'SimulatorViewed';
    window.fbq(custom ? 'trackCustom' : 'track',name,{...data});
  }
  function page() {
    if (counted || !window.tlMarketingAllowed || !window.tlMetaActive) return;
    counted = true;
    send('PageView');
    if (service) send('ViewContent');
    if (location.pathname === '/calculadora-inversion-ventas.html') send('SimulatorViewed');
  }
  window.addEventListener('tl:meta-ready',page);
  window.addEventListener('tl:conversion',e => {
    if (e.detail === 'appointment_confirmed') send('Schedule');
    if (e.detail === 'calculator_complete') send('CalculatorComplete');
  });
  document.addEventListener('click',e=>{
    if (e.isTrusted && e.composedPath().some(a=>a.tagName==='A' && ['wa.me','api.whatsapp.com'].includes(a.hostname))) send('Contact');
  },true);
  function apply(allow) {
    window.tlMarketingAllowed = allow;
    if (window.tlMetaActive) window.fbq('consent',allow?'grant':'revoke');
    if (allow) { window.tlStartMeta?.(); page(); }
  }
  function button(label,action) {
    const b=document.createElement('button');
    b.type='button'; b.textContent=label; b.onclick=action;
    b.style.cssText='font:inherit;color:inherit;background:transparent;border:1px solid #888;border-radius:22px;padding:7px 13px;cursor:pointer;margin:4px';
    return b;
  }
  function settings() {
    if (document.getElementById('tl-marketing')) return;
    const box=document.createElement('aside');
    box.id='tl-marketing';
    box.style.cssText='position:fixed;bottom:86px;left:14px;max-width:390px;width:calc(100% - 28px);box-sizing:border-box;padding:16px;border:1px solid #695489;background:#16131f;color:white;font:14px/1.5 system-ui;border-radius:18px;z-index:10000;box-shadow:0 6px 30px #0005';
    const msg=document.createElement('p');
    msg.style.cssText='margin:0 0 10px;color:white;font:inherit';
    msg.textContent=en?'Can we measure how you use this site? You choose what to allow and can change it in the footer.':'¿Nos permites medir cómo usas el sitio? Tú eliges qué aceptar y puedes cambiarlo al pie de la página.';
    function option(text,checked) {
      const label=document.createElement('label'), input=document.createElement('input');
      label.style.cssText='display:block;margin:0 0 8px;color:white;font:inherit';
      input.type='checkbox'; input.checked=checked; input.style.cssText='width:auto;margin:0 8px 0 0';
      label.append(input,text); box.append(label);
      return input;
    }
    function save(meta,hotjar) {
      choice=meta?'yes':'no';
      try {localStorage.setItem(key,choice);} catch {}
      box.remove(); apply(meta); window.tlHotjar?.save(hotjar);
    }
    box.append(msg);
    const meta=option(en?'Meta: visits, WhatsApp clicks and bookings from our ads.':'Meta: visitas, clics en WhatsApp y reservas de nuestros anuncios.',choice==='yes');
    const hotjar=option(en?'Hotjar: records your clicks, scrolling and movements to improve the site. What you type is hidden.':'Hotjar: graba tus clics, desplazamientos y movimientos para mejorar el sitio. Lo que escribes se oculta.',window.tlHotjar?.choice()==='yes');
    box.append(button(en?'Accept all':'Aceptar todo',()=>save(true,true)),button(en?'Decline all':'Rechazar todo',()=>save(false,false)),button(en?'Save selection':'Guardar selección',()=>save(meta.checked,hotjar.checked)));
    document.body.appendChild(box);
  }
  const edit=button(en?'Cookie preferences':'Preferencias de cookies',settings);
  edit.style.cssText='cursor:pointer;background:none;border:0;text-decoration:underline;color:inherit;font:13px system-ui;margin:12px';
  (document.querySelector('footer')||document.body).appendChild(edit);
  window.addEventListener('storage',e=>{if(e.key===key || e.key===null)apply(e.newValue==='yes')});
  apply(choice==='yes');
  if (!['yes','no'].includes(choice) || (window.tlHotjar && !['yes','no'].includes(window.tlHotjar.choice()))) settings();
})();
