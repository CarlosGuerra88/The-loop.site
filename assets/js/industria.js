// The Loop · Landings por industria. Los números no salen del navegador salvo que la persona los envíe por WhatsApp.
(() => {
  'use strict';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const burger = $('.burger'), menu = $('#menu');
  function toggle(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  burger.addEventListener('click', () => toggle(!menu.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { toggle(false); burger.focus(); } });
  document.addEventListener('click', e => { if (e.target.closest('#menu a') || !e.target.closest('.bar')) toggle(false); });
  const calc = $('.calc'), brief = $('#brief'), out = calc.querySelector('output');
  const inputs = [...calc.querySelectorAll('input')], names = [...calc.querySelectorAll('.stage span')].map(e => e.textContent);
  const passes = $$('.pass'), leaks = $$('.leak'), check = brief.querySelector('.check');
  const lower = s => s[0].toLowerCase() + s.slice(1);
  const pct = n => (n > 0 && n < 1 ? n.toFixed(1) : Math.round(n)).toString().replace('.', ',') + ' %';
  let touched = false, chosen = false, valid = false;
  function draw() {
    const v = inputs.map(i => i.value.trim() === '' ? NaN : Number(i.value));
    let error = '';
    inputs.forEach((i, k) => {
      const bad = !Number.isInteger(v[k]) || v[k] < 0 || (k > 0 && v[k] > v[k - 1]) || (k === 0 && v[0] === 0);
      i.setAttribute('aria-invalid', String(bad));
      if (bad && !error) error = !Number.isInteger(v[k]) || v[k] < 0 || k === 0
        ? 'Escribe un número entero en «' + names[k] + '».'
        : '«' + names[k] + '» no puede ser mayor que «' + names[k - 1] + '».';
      i.parentElement.querySelector('i').style.setProperty('--w', (v[0] > 0 && v[k] >= 0 ? Math.min(100, v[k] / v[0] * 100) : 0) + '%');
    });
    valid = !error;
    out.dataset.tlValid = valid ? 'yes' : 'no';
    const rates = [0, 1, 2].map(k => valid && v[k] > 0 ? v[k + 1] / v[k] * 100 : null);
    let worst = -1;
    rates.forEach((r, k) => { if (r !== null && r < 100 && (worst < 0 || r < rates[worst])) worst = k; });
    passes.forEach((p, k) => {
      p.textContent = rates[k] === null ? '' : 'Pasa el ' + pct(rates[k]);
      p.classList.toggle('worst', k === worst);
    });
    leaks.forEach((l, k) => l.classList.toggle('on', touched && k === worst));
    if (error) out.textContent = error;
    else if (worst < 0) out.textContent = 'En estos pasos no se pierde nadie. Revisemos cómo atraer más clientes.';
    else out.textContent = (touched ? 'Tu mayor corte' : 'En este ejemplo, el mayor corte') + ' está entre ' + lower(names[worst]) + ' y ' + lower(names[worst + 1]) + ': no avanzan ' + (v[worst] - v[worst + 1]).toLocaleString('es-EC') + ' de ' + v[worst].toLocaleString('es-EC') + '.';
    if (touched && !chosen && worst >= 0) brief.elements.paso.value = String(worst);
    check.hidden = !touched || !valid;
    preview();
  }
  calc.addEventListener('input', () => { touched = true; draw(); });
  calc.addEventListener('submit', e => e.preventDefault());
  const done = brief.querySelector('.done'), service = document.body.dataset.tlService;
  function preview() {
    const f = brief.elements, paso = brief.querySelector('[name=paso]:checked');
    const lines = ['¡Hola, The Loop! Vi su página de ' + lower(service) + '.'];
    if (f.negocio.value.trim() || f.ciudad.value.trim()) lines.push('Soy de ' + [f.negocio.value.trim(), f.ciudad.value.trim()].filter(Boolean).join(', ') + '.');
    if (paso) lines.push((paso.value === 'd' ? 'Lo que busco: ' : 'Lo que me pasa: ') + lower(paso.nextElementSibling.textContent) + '.');
    if (!check.hidden && f.numeros.checked) lines.push('Mis números del mes:', ...inputs.map((i, k) => '• ' + names[k] + ': ' + i.value));
    if (brief.dataset.extra) lines.push(brief.dataset.extra);
    $('#mensaje').textContent = lines.join('\n');
    return lines.join('\n');
  }
  function fault(name, bad) {
    $('#e-' + name).hidden = !bad;
    const field = brief.elements[name];
    if (field.setAttribute) field.setAttribute('aria-invalid', String(bad));
    return bad;
  }
  brief.addEventListener('input', e => {
    if (e.target.name === 'paso') { chosen = true; fault('paso', false); }
    else if (e.target.value.trim() && $('#e-' + e.target.name)) fault(e.target.name, false);
    done.hidden = true;
    preview();
  });
  brief.addEventListener('tl:extra', () => { chosen = true; fault('paso', false); preview(); });
  $$('[data-pick]').forEach(a => a.addEventListener('click', () => {
    chosen = true; brief.elements.paso.value = a.dataset.pick; fault('paso', false); preview();
  }));
  brief.addEventListener('submit', e => {
    e.preventDefault();
    const f = brief.elements;
    const bad = [fault('paso', !brief.querySelector('[name=paso]:checked')), fault('negocio', !f.negocio.value.trim()), fault('ciudad', !f.ciudad.value.trim())];
    if (bad.includes(true)) { [brief.querySelector('[name=paso]'), f.negocio, f.ciudad][bad.indexOf(true)].focus(); return; }
    const url = 'https://wa.me/593984006648?text=' + encodeURIComponent(preview());
    if (typeof window.gtag === 'function') window.gtag('event', 'whatsapp_click', {send_to: 'G-FSK563SVSJ', intent: 'brief', language: 'es', service_name: service});
    if (window.tlMarketingAllowed && window.tlMetaActive && window.fbq) window.fbq('track', 'Contact', {content_name: service, content_category: 'service'});
    done.querySelector('a').href = url;
    done.hidden = false;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
  // Interfaces de ejemplo
  $$('.ui .opts button').forEach(b => b.addEventListener('click', () => {
    const ui = b.closest('.ui'), all = [...b.parentElement.querySelectorAll('button')];
    all.forEach(o => o.setAttribute('aria-pressed', String(o === b)));
    if (ui.classList.contains('chat')) {
      ui.querySelector('.b.in').textContent = b.textContent;
      ui.querySelector('.rep').textContent = b.dataset.r;
      ui.querySelector('.ev').textContent = b.dataset.e;
    } else if (ui.classList.contains('page')) {
      const go = ui.querySelector('.go'); go.textContent = go.dataset.cta + ': ' + b.textContent;
    } else ui.querySelectorAll('.tab').forEach((t, k) => { t.hidden = k !== all.indexOf(b); });
  }));
  $$('.crm').forEach(ui => ui.addEventListener('change', () => {
    const n = ui.querySelectorAll('input:not(:checked)').length;
    ui.querySelector('.n').textContent = n ? n + (n === 1 ? ' pendiente hoy' : ' pendientes hoy') : 'Todo al día';
  }));
  // Movimiento: solo si la persona no pidió reducirlo
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    calc.classList.add('fill');
    const seen = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      seen.unobserve(e.target); e.target.classList.add('play');
    }), {threshold: .45});
    $$('.ui.chat').forEach(c => { c.classList.add('wait'); seen.observe(c); });
    const weeks = $('.weeks');
    if (weeks) {
      const items = [...weeks.children];
      const step = () => {
        const b = weeks.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * .75 - b.top) / b.height));
        weeks.style.setProperty('--p', p.toFixed(3));
        items.forEach((li, k) => li.classList.toggle('hit', p > k / items.length));
      };
      weeks.classList.add('line'); addEventListener('scroll', step, {passive: true}); addEventListener('resize', step); step();
    }
  }
  draw();
})();
