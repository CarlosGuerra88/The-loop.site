// The Loop • GA4. Only fixed taxonomy, never input values, contact data or link URLs.
(() => {
  'use strict';
  const service = document.body.dataset.tlService;
  const simulator = document.body.dataset.tlSimulator;
  const consentRequired = document.body.hasAttribute('data-tl-consent');
  function emit(name, params = {}) {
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
  document.addEventListener('click', e => {
    if (!e.isTrusted || e.defaultPrevented) return;
    const a = e.target.closest('a[href]');
    if (!a) return;
    if (a.origin === 'https://calendly.com') {
      emit('schedule_click', {placement:a.closest('header,nav')?'navigation':a.closest('footer')?'footer':'content'});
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