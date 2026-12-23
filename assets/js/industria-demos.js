// The Loop · Demostraciones de las landings automotriz y restaurantes. Todo ocurre en el navegador.
(() => {
  'use strict';
  const en = document.documentElement.lang.startsWith('en');
  const EN = {"Para quién": "Who it’s for", "¿Para quién buscas un auto?": "Who is the car for?", "Para mí": "For me", "Para mi familia": "For my family", "Para mi negocio": "For my business", "Uso": "Use", "¿Cómo lo usarías?": "How would you use it?", "Ciudad": "City driving", "Viajes y familia": "Trips and family", "Trabajo": "Work", "Aventura": "Adventure", "Vehículo": "Vehicle", "¿Qué tipo de auto te imaginas?": "What type of vehicle do you have in mind?", "Sedán": "Sedan", "Camioneta": "Pickup", "Compacto": "Compact", "Aún no lo sé": "Not sure yet", "Prioridad": "Priority", "¿Qué valoras más?": "What matters most to you?", "Seguridad": "Safety", "Consumo": "Fuel economy", "Espacio": "Space", "Tecnología": "Technology", "Precio": "Price", "Compra": "Timing", "¿Cuándo te gustaría comprarlo?": "When would you like to buy?", "Esta semana": "This week", "En 30 días": "Within 30 days", "En 1 a 3 meses": "In 1 to 3 months", "Solo estoy explorando": "Just looking", "Pago": "Payment", "¿Cómo prefieres pagar?": "How would you like to pay?", "Financiamiento": "Financing", "De contado": "Cash", "Entrego mi vehículo": "Trade in my vehicle", "Quiero orientación": "I’d like advice", "Cuota": "Monthly payment", "¿Qué cuota mensual te queda cómoda?": "What monthly payment works for you?", "Entrada": "Down payment", "¿Tienes una entrada prevista?": "Do you have a down payment in mind?", "Hasta $2.000": "Up to $2,000", "$2.001 a $5.000": "$2,001 to $5,000", "Más de $5.000": "More than $5,000", "Prefiero conversarlo": "I’d rather discuss it", "Presupuesto": "Budget", "¿Qué presupuesto total tienes en mente?": "What total budget do you have in mind?", "Hasta $10.000": "Up to $10,000", "$10.001 a $20.000": "$10,001 to $20,000", "$20.001 a $30.000": "$20,001 to $30,000", "Más de $30.000": "More than $30,000", "$450 al mes": "$450 per month", "Llamar hoy y proponer dos horarios para la prueba de manejo.": "Call today and offer two times for a test drive.", "Escribir hoy con dos opciones y agendar la prueba.": "Write today with two options and book the test drive.", "Enviar una comparación y retomar en 15 días.": "Send a comparison and follow up in 15 days.", "Enviar información del modelo, sin llamar todavía.": "Send information about the model and hold off on calling.", "Así le llega a tu vendedor": "What your sales rep receives", "Atrás": "Back", "Editar": "Edit", "Comprador nuevo · ": "New buyer · ", "Tipo por definir": "Type to be decided", " al mes": " per month", "Continuar": "Continue", "Siguiente paso: ": "Next step: ", "Empezar de nuevo": "Start over", "Por confirmar": "To be confirmed", "Frontal": "Front", "Carrocería": "Body type", "Tracción": "Drivetrain", "4 × 2": "Two-wheel drive", "Retrovisores": "Mirrors", "Eléctricos": "Power", "Llantas": "Wheels", "Cabina": "Cabin", "Posterior": "Rear", "Cámara de reversa": "Backup camera", "Sí": "Yes", "Vidrios": "Windows", "Estado de carrocería": "Body condition", "Maletero": "Trunk", "Puertas": "Doors", "Tapicería": "Upholstery", "Tela": "Fabric", "Aire acondicionado": "Air conditioning", "Número de plazas": "Seats", "Interior": "Interior", "Transmisión": "Transmission", "Manual": "Manual", "Bluetooth": "Bluetooth", "Tamaño de pantalla": "Screen size", "Exterior": "Exterior", "Motor": "Engine", "Cilindraje": "Displacement", "2.000 cc": "2,000 cc", "Combustible": "Fuel", "Gasolina": "Gasoline", "Potencia": "Horsepower", "Asientos abatibles": "Folding seats", "Volumen de carga": "Cargo volume", "Medida": "Size", "Desgaste": "Wear", "Requiere inspección": "Needs inspection", "Vistas del vehículo": "Vehicle views", "SUV gris de referencia, vista: ": "Gray reference SUV, view: ", "SUV mediano · ": "Midsize SUV · ", "Tu vendedor podría ver qué partes del auto miró cada comprador.": "Your sales rep could see which parts of the car each buyer looked at.", "Tu vendedor vería que este comprador miró: ": "Your sales rep would see that this buyer looked at: ", "Google Maps": "Google Maps", "WhatsApp y reservas": "WhatsApp and reservations", "Atracción local": "Local reach", "Reseñas": "Reviews", "Recompra": "Repeat visits", "Menú y consumo": "Menu and spend", "Redes sociales": "Social media", "Experiencia en el local": "In-house experience", "Sube cinco fotos de este mes y revisa que el menú y el horario estén al día.": "Upload five photos from this month and check that your menu and hours are up to date.", "Escribe hoy a quienes preguntaron esta semana y no reservaron.": "Write today to everyone who asked this week and didn’t book.", "Escribe en una frase por qué alguien debería ir el martes. Úsala en todo lo que publiques.": "Write one sentence on why someone should come on a Tuesday. Use it in everything you post.", "Pon un código QR en la cuenta que abra tu ficha de Google. Pídela a todos, sin dar nada a cambio.": "Add a QR code to the check that opens your Google listing. Ask everyone, and offer nothing in return.", "Anota nombre, teléfono y cumpleaños de quien acepte que le escribas.": "Record the name, phone number and birthday of anyone who agrees to hear from you.", "Elige un postre y una bebida para que tu equipo los recomiende en cada mesa.": "Choose one dessert and one drink for your team to recommend at every table.", "Publica un motivo para ir, con día, hora y enlace para reservar.": "Post one reason to visit, with a day, a time and a booking link.", "Define un gesto de despedida que invite a volver en una fecha concreta.": "Plan a farewell gesture that invites guests back on a specific date.", "Varias fugas a la vez": "Several leaks at once", "Antes de invertir más en publicaciones, conviene arreglar lo básico.": "Fix the basics before spending more on posts.", "Hay potencial y fugas visibles": "Potential, with visible leaks", "Algo ya funciona. Falta conectar las partes sueltas.": "Something is already working. The loose parts need connecting.", "Buena base para crecer": "A good base for growth", "Tienes varias áreas cubiertas. Toca afinar las que faltan.": "Several areas are covered. Now fine-tune the rest.", "Listo para crecer": "Ready to grow", "La base está. El siguiente paso es medir y repetir lo que llena mesas.": "The base is there. Next, measure and repeat what fills tables.", "Te falta 1 pregunta.": "1 question left.", "Empieza por aquí": "Start here", "Empieza por aquí, en este orden": "Start here, in this order", "Pedir ayuda con mi resultado": "Get help with my result"};
  const t = s => en && EN[s] || s;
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
      top.append(el('b', '', s ? (en ? 'Step ' + (at + 1) + ' of ' : 'Paso ' + (at + 1) + ' de ') + f.length : t('Así le llega a tu vendedor')));
      if (at > 0) top.append(btn('linkb', t(s ? 'Atrás' : 'Editar'), () => { at--; draw(true); }));
      track.style.setProperty('--w', at / f.length * 100 + '%');
      adv.append(top, track);
      const h = el('p', 'adv-q', s ? t(s[2]) : t('Comprador nuevo · ') + t(ans.type === 'Aún no lo sé' ? 'Tipo por definir' : ans.type));
      h.tabIndex = -1;
      if (s) {
        adv.append(img(s[3], 480, 480, ''), h);
        const o = el('div', 'adv-o');
        o.setAttribute('role', 'group'); o.setAttribute('aria-label', t(s[2]));
        if (s[4]) s[4].forEach(v => { const b = btn('', t(v), () => pick(s[0], v)); if (ans[s[0]] === v) b.setAttribute('aria-current', 'true'); o.append(b); });
        else {
          const r = el('input'), v = el('output', 'adv-r');
          r.type = 'range'; r.min = 100; r.max = 1200; r.step = 50; r.value = ans.monthly ? ans.monthly.replace(/\D/g, '') : 400;
          r.setAttribute('aria-label', t(s[2]));
          const show = () => { v.textContent = '$' + Number(r.value).toLocaleString(en ? 'en-US' : 'es-EC') + t(' al mes'); r.setAttribute('aria-valuetext', v.textContent); };
          r.addEventListener('input', show); show();
          o.append(v, r, btn('adv-go', t('Continuar'), () => pick('monthly', v.textContent)));
        }
        adv.append(o);
      } else {
        const dl = el('dl');
        f.forEach(x => { const d = el('div'); d.append(el('dt', '', t(x[1])), el('dd', '', t(ans[x[0]]))); dl.append(d); });
        adv.append(h, dl);
        const ev = el('p', 'ev'); ev.append(el('b', '', t('Siguiente paso: ')), t(next[ans.when]));
        adv.append(ev, btn('linkb', t('Empezar de nuevo'), () => { ans = {}; at = 0; draw(true); }));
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
    thumbs.setAttribute('role', 'group'); thumbs.setAttribute('aria-label', t('Vistas del vehículo')); info.setAttribute('aria-live', 'polite');
    info.append(title, specs, note); stage.append(shot); sr.append(stage, info, thumbs);
    function view(k) {
      const [f, n, w, h, sp, hot] = V[k];
      seen.add(n);
      shot.style.setProperty('--r', w / h);
      const pic = img(f, w, h, t('SUV gris de referencia, vista: ') + t(n).toLowerCase());
      if (seen.size === 1) pic.loading = 'lazy';
      shot.replaceChildren(pic, ...hot.map(([name, go, x, y]) => {
        const b = btn('sr-hot', t(name), () => { view(go); thumbs.children[go].focus({preventScroll: true}); });
        b.style.left = x + '%'; b.style.top = y + '%'; return b;
      }));
      title.textContent = t('SUV mediano · ') + t(n);
      specs.replaceChildren(...sp.map(([a, b]) => { const d = el('div'); d.append(el('dt', '', t(a)), el('dd', b === P || /inspección/.test(b) ? 'pend' : '', t(b))); return d; }));
      note.textContent = seen.size < 2 ? t('Tu vendedor podría ver qué partes del auto miró cada comprador.') : t('Tu vendedor vería que este comprador miró: ') + [...seen].map(t).join(', ').toLowerCase() + '.';
      [...thumbs.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));
    }
    V.forEach(([f, n, w, h], k) => { const b = btn('', '', () => view(k)), i = img(f, w, h, ''); i.loading = 'lazy'; b.append(i, el('span', '', t(n))); thumbs.append(b); });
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
      if (left) { out.replaceChildren(el('p', '', left === 1 ? t('Te falta 1 pregunta.') : en ? left + ' questions left.' : 'Te faltan ' + left + ' preguntas.')); return; }
      const sum = r.reduce((a, x) => a + x[1], 0), lv = levels.find(l => sum <= l[0]);
      const weak = r.filter(x => x[1] < 2).sort((a, b) => a[1] - b[1] || order.indexOf(a[0]) - order.indexOf(b[0])).slice(0, 3);
      out.replaceChildren(el('p', 'score', sum + (en ? ' of 16' : ' de 16')), el('h3', '', t(lv[1])), el('p', '', t(lv[2])));
      if (weak.length) {
        const ol = el('ol');
        weak.forEach(([a]) => { const li = el('li'); li.append(el('b', '', t(a)), el('span', '', t(tip[a]))); ol.append(li); });
        out.append(el('p', 'k', t(weak.length === 1 ? 'Empieza por aquí' : 'Empieza por aquí, en este orden')), ol);
      }
      const go = el('a', 'btn wide', t('Pedir ayuda con mi resultado'));
      go.href = '#contacto';
      go.addEventListener('click', () => send((en ? 'My checklist result: ' + sum + ' of 16.' : 'Mi resultado en la checklist: ' + sum + ' de 16.') + (weak.length ? (en ? ' To improve: ' : ' Por mejorar: ') + weak.map(x => t(x[0])).join(', ') + '.' : ''), 'd'));
      out.append(go);
    });
  }
})();
