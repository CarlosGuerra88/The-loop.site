// The Loop · Demostraciones de las landings automotriz y restaurantes. Todo ocurre en el navegador.
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
  const btn = (cls, text, fn) => { const b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; };
  // Lleva un texto al formulario solo cuando la persona lo pide
  const send = (text, pick) => {
    const brief = $('#brief');
    brief.dataset.extra = text; brief.elements.paso.value = pick;
    brief.dispatchEvent(new Event('tl:extra'));
  };
  const A = 'assets/demo/', base = $('link[href*="industria.css"]').getAttribute('href').replace('assets/industria.css', '');
  const img = (name, w, h, alt) => { const i = el('img'); i.src = base + A + name + '.webp'; i.width = w; i.height = h; i.alt = alt; i.decoding = 'async'; return i; };

  const adv = $('#asesor');
  if (adv) {
    const steps = [
      ['buyer', 'Para quién', '¿Para quién buscas un auto?', 'familia', ['Para mí', 'Para mi familia', 'Para mi negocio']],
      ['use', 'Uso', '¿Cómo lo usarías?', 'ciudad', ['Ciudad', 'Viajes y familia', 'Trabajo', 'Aventura']],
      ['type', 'Vehículo', '¿Qué tipo de auto te imaginas?', 'ciudad', ['SUV', 'Sedán', 'Camioneta', 'Compacto', 'Aún no lo sé']],
      ['priority', 'Prioridad', '¿Qué valoras más?', 'lista', ['Seguridad', 'Consumo', 'Espacio', 'Tecnología', 'Precio']],
      ['when', 'Compra', '¿Cuándo te gustaría comprarlo?', 'calendario', ['Esta semana', 'En 30 días', 'En 1 a 3 meses', 'Solo estoy explorando']],
      ['payment', 'Pago', '¿Cómo prefieres pagar?', 'pago', ['Financiamiento', 'De contado', 'Entrego mi vehículo', 'Quiero orientación']],
      ['monthly', 'Cuota', '¿Qué cuota mensual te queda cómoda?', 'pago', null],
      ['entry', 'Entrada', '¿Tienes una entrada prevista?', 'pago', ['Hasta $2.000', '$2.001 a $5.000', 'Más de $5.000', 'Prefiero conversarlo']],
      ['budget', 'Presupuesto', '¿Qué presupuesto total tienes en mente?', 'pago', ['Hasta $10.000', '$10.001 a $20.000', '$20.001 a $30.000', 'Más de $30.000', 'Aún no lo sé']]
    ];
    const next = {
      'Esta semana': 'Llamar hoy y proponer dos horarios para la prueba de manejo.',
      'En 30 días': 'Escribir hoy con dos opciones y agendar la prueba.',
      'En 1 a 3 meses': 'Enviar una comparación y retomar en 15 días.',
      'Solo estoy explorando': 'Enviar información del modelo, sin llamar todavía.'
    };
    let ans = {}, at = 0;
    const flow = () => steps.filter(s => !(ans.payment === 'De contado' && (s[0] === 'monthly' || s[0] === 'entry')));
    const pick = (id, v) => { ans[id] = v; at++; draw(true); };
    function draw(focus) {
      const f = flow(), s = f[at];
      adv.replaceChildren();
      const top = el('div', 'adv-top'), track = el('i', 'adv-bar');
      top.append(el('b', '', s ? 'Paso ' + (at + 1) + ' de ' + f.length : 'Así le llega a tu vendedor'));
      if (at > 0) top.append(btn('linkb', s ? 'Atrás' : 'Editar', () => { at--; draw(true); }));
      track.style.setProperty('--w', at / f.length * 100 + '%');
      adv.append(top, track);
      const h = el('p', 'adv-q', s ? s[2] : 'Comprador nuevo · ' + (ans.type === 'Aún no lo sé' ? 'Tipo por definir' : ans.type));
      h.tabIndex = -1;
      if (s) {
        adv.append(img(s[3], 480, 480, ''), h);
        const o = el('div', 'adv-o');
        o.setAttribute('role', 'group'); o.setAttribute('aria-label', s[2]);
        if (s[4]) s[4].forEach(v => { const b = btn('', v, () => pick(s[0], v)); if (ans[s[0]] === v) b.setAttribute('aria-current', 'true'); o.append(b); });
        else {
          const r = el('input'), v = el('output', 'adv-r');
          r.type = 'range'; r.min = 100; r.max = 1200; r.step = 50; r.value = ans.monthly ? ans.monthly.replace(/\D/g, '') : 400;
          r.setAttribute('aria-label', s[2]);
          const show = () => { v.textContent = '$' + Number(r.value).toLocaleString('es-EC') + ' al mes'; r.setAttribute('aria-valuetext', v.textContent); };
          r.addEventListener('input', show); show();
          o.append(v, r, btn('adv-go', 'Continuar', () => pick('monthly', v.textContent)));
        }
        adv.append(o);
      } else {
        const dl = el('dl');
        f.forEach(x => { const d = el('div'); d.append(el('dt', '', x[1]), el('dd', '', ans[x[0]])); dl.append(d); });
        adv.append(h, dl);
        const ev = el('p', 'ev'); ev.append(el('b', '', 'Siguiente paso: '), next[ans.when]);
        adv.append(ev, btn('linkb', 'Empezar de nuevo', () => { ans = {}; at = 0; draw(true); }));
      }
      if (focus) h.focus({preventScroll: true});
    }
    $('#ejemplo').addEventListener('click', () => {
      ans = {buyer: 'Para mi familia', use: 'Viajes y familia', type: 'SUV', priority: 'Espacio', when: 'En 30 días', payment: 'Entrego mi vehículo', monthly: '$450 al mes', entry: '$2.001 a $5.000', budget: '$20.001 a $30.000'};
      at = flow().length; draw(true);
      adv.scrollIntoView({block: 'nearest'});
    });
    draw(false);
  }

  const sr = $('#showroom');
  if (sr) {
    const P = 'Por confirmar';
    const V = [
      ['frontal', 'Frontal', 1200, 675, [['Carrocería', 'SUV'], ['Tracción', '4 × 2'], ['Retrovisores', 'Eléctricos']], [['Llantas', 6, 57, 76], ['Cabina', 3, 58, 22]]],
      ['posterior', 'Posterior', 835, 313, [['Cámara de reversa', 'Sí'], ['Vidrios', 'Eléctricos'], ['Estado de carrocería', P]], [['Maletero', 5, 70, 38]]],
      ['puertas', 'Puertas', 833, 305, [['Tapicería', 'Tela'], ['Aire acondicionado', 'Sí'], ['Número de plazas', P]], [['Interior', 3, 46, 52]]],
      ['interior', 'Interior', 835, 305, [['Transmisión', 'Manual'], ['Bluetooth', 'Sí'], ['Tamaño de pantalla', P]], [['Exterior', 0, 86, 30]]],
      ['motor', 'Motor', 512, 282, [['Cilindraje', '2.000 cc'], ['Combustible', 'Gasolina'], ['Potencia', P]], [['Exterior', 0, 50, 22]]],
      ['maletero', 'Maletero', 512, 512, [['Asientos abatibles', P], ['Volumen de carga', P]], [['Interior', 3, 50, 34]]],
      ['llanta', 'Llantas', 582, 306, [['Medida', P], ['Desgaste', 'Requiere inspección']], [['Exterior', 0, 18, 24]]]
    ];
    const seen = new Set();
    const stage = el('div', 'sr-stage'), shot = el('div', 'sr-shot'), thumbs = el('div', 'sr-th'), info = el('div', 'sr-in');
    const title = el('strong'), specs = el('dl'), note = el('p', 'ev');
    thumbs.setAttribute('role', 'group'); thumbs.setAttribute('aria-label', 'Vistas del vehículo'); info.setAttribute('aria-live', 'polite');
    info.append(title, specs, note); stage.append(shot); sr.append(stage, info, thumbs);
    function view(k) {
      const [f, n, w, h, sp, hot] = V[k];
      seen.add(n);
      shot.style.setProperty('--r', w / h);
      const pic = img(f, w, h, 'SUV gris de referencia, vista: ' + n.toLowerCase());
      if (seen.size === 1) pic.loading = 'lazy';
      shot.replaceChildren(pic, ...hot.map(([t, go, x, y]) => {
        const b = btn('sr-hot', t, () => { view(go); thumbs.children[go].focus({preventScroll: true}); });
        b.style.left = x + '%'; b.style.top = y + '%'; return b;
      }));
      title.textContent = 'SUV mediano · ' + n;
      specs.replaceChildren(...sp.map(([a, b]) => { const d = el('div'); d.append(el('dt', '', a), el('dd', b === P || /inspección/.test(b) ? 'pend' : '', b)); return d; }));
      note.textContent = seen.size < 2 ? 'Tu vendedor podría ver qué partes del auto miró cada comprador.' : 'Tu vendedor vería que este comprador miró: ' + [...seen].join(', ').toLowerCase() + '.';
      [...thumbs.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));
    }
    V.forEach(([f, n, w, h], k) => { const b = btn('', '', () => view(k)), i = img(f, w, h, ''); i.loading = 'lazy'; b.append(i, el('span', '', n)); thumbs.append(b); });
    view(0);
  }

  const mesa = $('#mesa');
  if (mesa) {
    const tip = {
      'Google Maps': 'Sube cinco fotos de este mes y revisa que el menú y el horario estén al día.',
      'WhatsApp y reservas': 'Escribe hoy a quienes preguntaron esta semana y no reservaron.',
      'Atracción local': 'Escribe en una frase por qué alguien debería ir el martes. Úsala en todo lo que publiques.',
      'Reseñas': 'Pon un código QR en la cuenta que abra tu ficha de Google. Pídela a todos, sin dar nada a cambio.',
      'Recompra': 'Anota nombre, teléfono y cumpleaños de quien acepte que le escribas.',
      'Menú y consumo': 'Elige un postre y una bebida para que tu equipo los recomiende en cada mesa.',
      'Redes sociales': 'Publica un motivo para ir, con día, hora y enlace para reservar.',
      'Experiencia en el local': 'Define un gesto de despedida que invite a volver en una fecha concreta.'
    };
    const order = Object.keys(tip), out = $('#mesa-res'), qs = [...mesa.querySelectorAll('.q')];
    const levels = [[5, 'Varias fugas a la vez', 'Antes de invertir más en publicaciones, conviene arreglar lo básico.'], [9, 'Hay potencial y fugas visibles', 'Algo ya funciona. Falta conectar las partes sueltas.'], [13, 'Buena base para crecer', 'Tienes varias áreas cubiertas. Toca afinar las que faltan.'], [16, 'Listo para crecer', 'La base está. El siguiente paso es medir y repetir lo que llena mesas.']];
    mesa.addEventListener('submit', e => e.preventDefault());
    mesa.addEventListener('change', () => {
      const r = qs.map(q => { const c = q.querySelector(':checked'); return [q.dataset.area, c ? Number(c.value) : null]; });
      const left = r.filter(x => x[1] === null).length;
      if (left) { out.replaceChildren(el('p', '', left === 1 ? 'Te falta 1 pregunta.' : 'Te faltan ' + left + ' preguntas.')); return; }
      const sum = r.reduce((a, x) => a + x[1], 0), lv = levels.find(l => sum <= l[0]);
      const weak = r.filter(x => x[1] < 2).sort((a, b) => a[1] - b[1] || order.indexOf(a[0]) - order.indexOf(b[0])).slice(0, 3);
      out.replaceChildren(el('p', 'score', sum + ' de 16'), el('h3', '', lv[1]), el('p', '', lv[2]));
      if (weak.length) {
        const ol = el('ol');
        weak.forEach(([a]) => { const li = el('li'); li.append(el('b', '', a), el('span', '', tip[a])); ol.append(li); });
        out.append(el('p', 'k', weak.length === 1 ? 'Empieza por aquí' : 'Empieza por aquí, en este orden'), ol);
      }
      const go = el('a', 'btn wide', 'Pedir ayuda con mi resultado');
      go.href = '#contacto';
      go.addEventListener('click', () => send('Mi resultado en la checklist: ' + sum + ' de 16.' + (weak.length ? ' Por mejorar: ' + weak.map(x => x[0]).join(', ') + '.' : ''), 'd'));
      out.append(go);
    });
  }
})();
