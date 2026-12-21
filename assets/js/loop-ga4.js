// The Loop • GA4. Only fixed taxonomy, never input values, contact data or link URLs.
(() => {
  'use strict';
  const service = document.body.dataset.tlService;
  const simulator = document.body.dataset.tlSimulator;
  const consentRequired = document.body.hasAttribute('data-tl-consent');
  function emit(name, params = {}) {
    if (name === 'appointment_confirmed' || name === 'calculator_complete') {
      window.dispatchEvent(new CustomEvent('tl:conversion',{detail:name}));
    }
    if (consentRequired && document.body.dataset.tlConsent !== 'yes') return;
    if (typeof window.gtag !== 'function') return;
    if (service) params.service_name = service;
    window.gtag('event', name, {send_to:'G-FSK563SVSJ', ...params});
  }
  let seen = false, observer, priceTimer;
  const price = document.querySelector('[data-tl-price]');
  function visibility() {
    clearTimeout(priceTimer);
    if (observer) observer.disconnect();
    if (document.visibilityState !== 'visible') return;
    if (service && !seen) {
      seen = true;
      emit('view_service');
    }
    if (observer) observer.observe(price);
  }
  if (price && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      clearTimeout(priceTimer);
      const last = entries[entries.length - 1];
      if (last.intersectionRatio < 0.5 || document.visibilityState !== 'visible') return;
      priceTimer = setTimeout(() => {
        if (document.visibilityState !== 'visible' || !observer) return;
        observer.disconnect();
        observer = null;
        emit('view_price');
      }, 1000);
    }, {threshold:0.5});
  }
  document.addEventListener('visibilitychange', visibility);
  visibility();
  // Only open Calendly on an explicit click. Keep a direct link if the widget fails.
  let widgetReady;
  const confirmed = new Set();
  function loadWidget() {
    if (window.Calendly?.initInlineWidget) return Promise.resolve();
    if (!widgetReady) widgetReady = new Promise((resolve,reject) => {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      script.onload = () => window.Calendly?.initInlineWidget ? resolve() : reject();
      script.onerror = reject;
      document.head.appendChild(script);
    }).catch(() => { widgetReady = null; throw Error('Calendly unavailable'); });
    return widgetReady;
  }
  function openBooking(e, a, placement) {
    if (a.pathname.replace(/\/$/,'') !== '/the-loop-marketing' ||
        e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.button !== 0 ||
        !window.HTMLDialogElement || document.getElementById('tl-agenda')) return;
    const url = new URL(a.href);
    url.pathname = '/the-loop-marketing/30min';
    const slug = location.pathname.split('/').filter(Boolean).pop() || 'inicio';
    if (!url.searchParams.has('utm_content')) {
      url.searchParams.set('utm_source','the-loop.site');
      url.searchParams.set('utm_medium','web');
      url.searchParams.set('utm_campaign','diagnostico');
      url.searchParams.set('utm_content',slug.replace(/\.html$/,'')+'-'+placement);
    }
    const english = document.documentElement.lang.startsWith('en');
    const dialog = document.createElement('dialog');
    dialog.id = 'tl-agenda';
    dialog.setAttribute('aria-label',english ? 'Book a free consultation' : 'Agendar diagnóstico gratuito');
    dialog.style.cssText = 'position:fixed;inset:0;margin:auto;padding:0;border:0;border-radius:16px;width:min(980px,98vw);max-width:100vw;height:min(830px,95dvh);max-height:98vh;background:white;color:#19142b;box-shadow:0 0 0 100vmax #070513b8;overflow:auto';
    dialog.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;background:#171124;padding:12px 16px;gap:8px;font:600 14px system-ui;color:white"><span>${english ? 'Consultation · 30 min' : 'Diagnóstico · 30 min'}</span><a target="_blank" rel="noopener" style="color:#cbff72;text-decoration:underline">${english ? 'Open in Calendly ↗' : 'Abrir en Calendly ↗'}</a><button type="button" autofocus style="color:white;background:transparent;cursor:pointer;padding:8px;border:1px solid #9986b6;border-radius:8px;font:inherit">${english ? 'Close' : 'Cerrar'}</button></div><div role="status" style="padding:12px;font:15px system-ui">${english ? 'Loading times…' : 'Cargando horarios…'}</div><div style="height:calc(100% - 68px);min-height:490px;min-width:310px"></div>`;
    const host = dialog.lastElementChild, status = dialog.querySelector('[role=status]');
    dialog.querySelector('a').href = url.href;
    dialog.querySelector('button').onclick = () => dialog.close();
    document.body.appendChild(dialog);
    try { dialog.showModal(); } catch { dialog.remove(); return; }
    e.preventDefault();
    function receive(msg) {
      const frame = host.querySelector('iframe');
      if (!frame || !msg.source || msg.source !== frame.contentWindow ||
          msg.origin !== 'https://calendly.com' || msg.data?.event !== 'calendly.event_scheduled') return;
      const uri = msg.data.payload?.event?.uri;
      if (typeof uri !== 'string' || !/^https:\/\/api\.calendly\.com\/(?:api\/v2\/)?scheduled_events\/[a-z0-9_-]+$/i.test(uri) || confirmed.has(uri)) return;
      confirmed.add(uri);
      emit('appointment_confirmed',{placement,booking_channel:'calendly_embed'});
    }
    window.addEventListener('message',receive);
    dialog.addEventListener('close', () => {
      window.removeEventListener('message',receive);
      dialog.remove();
      a.focus({preventScroll:true});
    },{once:true});
    loadWidget().then(() => {
      if (!dialog.open) return;
      window.Calendly.initInlineWidget({url:url.href,parentElement:host});
      status.hidden = true;
    }).catch(() => {
      status.textContent = english ? 'Use the Open in Calendly link above to see available times.' : 'Para ver los horarios, usa «Abrir en Calendly» arriba.';
    });
  }
  document.addEventListener('click', e => {
    if (!e.isTrusted || e.defaultPrevented) return;
    const a = e.target.closest('a[href]');
    if (!a) return;
    if (a.origin === 'https://calendly.com') {
      if (a.closest('#tl-agenda')) return;
      const placement = a.closest('header,nav')?'navigation':a.closest('footer')?'footer':'content';
      emit('schedule_click', {placement});
      openBooking(e, a, placement);
    } else if (a.origin === location.origin) {
      const kind = a.pathname === '/blog/ecommerce-moda-infantil-guayaquil/' ? 'ecommerce'
        : ['#caso','#trabajos','#portafolio'].includes(a.hash) ? a.hash.slice(1) : '';
      if (kind) emit('view_case', {case_type:kind});
    }
  });
  // One attempt per page load. Initial calculation and programmatic changes do not count.
  if (!simulator) return;
  let started = false, finished = false, timer;
  document.addEventListener('input', e => {
    if (!e.isTrusted || finished || !e.target.matches('[data-tl-field], .estimate input, [data-tl-simulator="inversion"] input[type="number"], [data-tl-simulator="inversion"] input[type="range"]')) return;
    if (!started) {
      started = true;
      emit('calculator_start', {tool_name:simulator});
    }
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (finished || document.visibilityState !== 'visible') return;
      const result = document.querySelector('[data-tl-valid="yes"]');
      if (!result || !result.getClientRects().length) return;
      finished = true;
      emit('calculator_complete', {tool_name:simulator});
    }, 900);
  }, true);
})();