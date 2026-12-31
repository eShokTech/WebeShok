(() => {
  'use strict';
  const config = window.ESHOK_SITE_CONFIG || {};
  const toast = document.getElementById('toast');
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 4200);
  }

  function bindDownload(selector, url, noun) {
    document.querySelectorAll(selector).forEach((link) => {
      const value = typeof url === 'string' ? url.trim() : '';
      const isDirectPath =
        value.startsWith('/downloads/') &&
        !value.includes('..') &&
        !value.includes('?') &&
        !value.includes('#');
      const disable = () => {
        link.href = '#descargas';
        link.setAttribute('aria-disabled', 'true');
        link.classList.add('download-unavailable');
      };
      if (isDirectPath) {
        link.href = value;
        link.download = value.split('/').pop();
        link.setAttribute('aria-disabled', 'true');
        link.classList.add('download-unavailable');
        fetch(value, { method: 'HEAD', cache: 'no-store' })
          .then((response) => {
            if (response.ok) {
              link.removeAttribute('aria-disabled');
              link.classList.remove('download-unavailable');
            } else {
              disable();
            }
          })
          .catch(disable);
        link.addEventListener('click', (event) => {
          if (link.getAttribute('aria-disabled') === 'true') {
            event.preventDefault();
            showToast('El instalador de ' + noun + ' todavía no está colocado en la carpeta de descargas de App Manager.');
          }
        });
      } else {
        disable();
        link.addEventListener('click', (event) => {
          event.preventDefault();
          showToast('La descarga directa de ' + noun + ' aún no está configurada.');
        });
      }
    });
  }
  bindDownload('[data-download-link]', config.downloadUrl, 'eShokFix');
  bindDownload('[data-debloater-link]', config.debloaterUrl, 'eShok Debloater');

  function mexicoDate() {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Monterrey', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const values = {};
    parts.forEach((part) => { values[part.type] = part.value; });
    return values.year + '-' + values.month + '-' + values.day;
  }

  const today = mexicoDate();
  const promoState = today < '2027-01-01' ? 'upcoming' : (today <= '2027-01-31' ? 'active' : 'ended');
  const promoVisible = promoState !== 'ended';

  const plans = [
    {key:'monthly',tone:'monthly',symbol:'◈',tag:'LILA',name:'Mensual',duration:'1',unit:'mes',promo:'$99',promoUnit:'/ mes',regular:'$120',regularUnit:'/ mes',summary:'Precio de lanzamiento durante los primeros 3 meses; después aplica la mensualidad regular.',bullets:['Acceso por periodos de 1 mes','Primeros 3 meses: $99 por mes','Después: $120 por mes'],details:['Promoción válida para contrataciones del 1 al 31 de enero de 2027.','La mensualidad promocional es de $99 durante los primeros 3 meses.','A partir del cuarto mes, la mensualidad regular es de $120.','La vigencia de cada periodo mensual es de 1 mes.'],status:'VIGENCIA MENSUAL'},
    {key:'quarterly',tone:'quarterly',symbol:'✧',tag:'LILA PREMIUM',name:'Trimestral',duration:'3',unit:'meses',promo:'$297',promoUnit:'/ 3 meses',regular:'$360',regularUnit:'/ 3 meses',summary:'Tres meses completos con precio promocional durante enero.',bullets:['Acceso por 3 meses','Promoción: $297 total','Precio regular: $360 por periodo'],details:['Promoción válida para contrataciones del 1 al 31 de enero de 2027.','Precio promocional: $297 por 3 meses.','Precio regular después de la promoción: $360 por 3 meses.','La renovación se realiza al terminar la vigencia contratada.'],status:'VIGENCIA DE 3 MESES'},
    {key:'semiannual',tone:'semiannual',symbol:'◇',tag:'PLATA',name:'Semestral',duration:'6',unit:'meses',promo:'$594',promoUnit:'/ 6 meses',regular:'$720',regularUnit:'/ 6 meses',summary:'Seis meses completos con el mismo precio promocional mensual.',bullets:['Acceso por 6 meses','Promoción: $594 total','Precio regular: $720 por periodo'],details:['Promoción válida para contrataciones del 1 al 31 de enero de 2027.','Precio promocional: $594 por 6 meses.','Precio regular después de la promoción: $720 por 6 meses.','La renovación se realiza al terminar la vigencia contratada.'],status:'VIGENCIA DE 6 MESES'},
    {key:'annual',tone:'annual',symbol:'✦',tag:'ORO',name:'Anual',duration:'1',unit:'año',promo:'$1,000',promoUnit:'/ año',regular:'$1,440',regularUnit:'/ año',summary:'Una vigencia de doce meses a precio especial de lanzamiento.',bullets:['Acceso por 1 año','Promoción: $1,000 total','Precio regular: $1,440 por año'],details:['Promoción válida para contrataciones del 1 al 31 de enero de 2027.','Precio promocional: $1,000 por 12 meses.','Precio regular después de la promoción: $1,440 por año.','La renovación se realiza al terminar la vigencia contratada.'],status:'VIGENCIA ANUAL'},
    {key:'lifetime',tone:'lifetime',symbol:'❖',tag:'DIAMANTE',name:'Fundador eShok',duration:'∞',unit:'',promo:'$3,000',promoUnit:'pago único',regular:'Cotización directa',regularUnit:'',summary:'La licencia Fundador eShok: una licencia permanente con precio especial durante enero.',bullets:['Licencia permanente','Promoción de fundador: $3,000','Después de enero: cotización directa'],details:['Promoción válida para contrataciones del 1 al 31 de enero de 2027.','Precio de lanzamiento: $3,000, pago único.','Licencia permanente, sin fecha de vencimiento.','Después de enero, el precio queda sujeto a cotización directa.'],status:'FUNDADOR · SIN VENCIMIENTO',founder:true}
  ];

  const promoLabel = promoState === 'upcoming' ? 'INICIA 1 ENERO 2027' : (promoState === 'active' ? 'PROMOCIÓN ENERO 2027' : 'PRECIO REGULAR');

  function cardMarkup(plan) {
    const duration = plan.unit ? plan.duration + ' <small>' + plan.unit + '</small>' : plan.duration;
    const price = promoVisible ? plan.promo : (plan.key === 'lifetime' ? 'Cotización directa' : plan.regular);
    const unit = promoVisible ? plan.promoUnit : (plan.key === 'lifetime' ? '' : plan.regularUnit);
    const regular = promoVisible
      ? '<div class="price-regular"><del>' + plan.regular + '</del><span>' + (plan.key === 'lifetime' ? 'después: cotización' : 'precio regular') + '</span></div>'
      : '<div class="price-regular"><span>' + (plan.key === 'lifetime' ? 'Consultar condiciones directamente' : 'Tarifa regular vigente') + '</span></div>';
    const founder = plan.founder ? '<span class="founder-ribbon">FUNDADOR ESHOK</span>' : '';
    const items = plan.bullets.map((item) => '<li>' + item + '</li>').join('');
    return '<article class="license-card ' + plan.tone + '">' +
      '<div class="license-shine"></div><span class="firefly ff-a"></span><span class="firefly ff-b"></span><span class="firefly ff-c"></span>' +
      '<div class="license-top"><span class="license-symbol">' + plan.symbol + '</span><span class="license-tag">' + plan.tag + '</span></div>' +
      '<div class="license-name">' + plan.name + '</div><div class="license-duration">' + duration + '</div>' +
      '<div class="license-price"><div class="price-kicker">' + promoLabel + '</div><div class="price-current"><strong>' + price + '</strong>' + (unit ? '<small>' + unit + '</small>' : '') + '</div>' + regular + founder + '</div>' +
      '<p>' + plan.summary + '</p><div class="license-divider"></div><ul>' + items + '</ul>' +
      '<button class="license-more" type="button" data-plan="' + plan.key + '">Ver condiciones <span>↗</span></button>' +
      '<div class="license-status"><i></i>' + plan.status + '</div></article>';
  }

  const grid = document.getElementById('licenseGrid');
  if (grid) {
    grid.innerHTML = plans.map(cardMarkup).join('');
    grid.querySelectorAll('.license-more').forEach((button) => {
      button.addEventListener('click', () => openPlan(button.dataset.plan));
    });
  }

  const note = document.getElementById('licenseNote');
  if (note) {
    note.textContent = promoState === 'upcoming'
      ? '✦ Promoción de inicio de año disponible del 1 al 31 de enero de 2027. Las tarifas regulares aplican al terminar enero. La licencia Fundador eShok queda sujeta a cotización directa después de la promoción.'
      : (promoState === 'active'
        ? '✦ Promoción de inicio de año válida hasta el 31 de enero de 2027. Las tarifas regulares aplican a partir del 1 de febrero. La licencia Fundador eShok queda sujeta a cotización directa después de la promoción.'
        : '✦ Promoción de inicio de año concluida. Los precios mostrados corresponden a las tarifas regulares vigentes; la licencia Fundador eShok se cotiza directamente.');
  }

  const modal = document.getElementById('planModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalIntro = document.getElementById('modalIntro');
  const modalDetails = document.getElementById('modalDetails');
  const modalFootnote = document.getElementById('modalFootnote');
  const modalAction = document.getElementById('modalAction');
  let previousFocus = null;

  function openPlan(key) {
    const plan = plans.find((item) => item.key === key);
    if (!plan || !modal) return;
    previousFocus = document.activeElement;
    modalTitle.textContent = plan.founder ? 'Licencia Fundador eShok' : 'Licencia ' + plan.name;
    modalIntro.textContent = plan.summary;
    modalDetails.innerHTML = plan.details.map((item) => '<div><span>✓</span><p>' + item + '</p></div>').join('');
    modalFootnote.textContent = promoVisible
      ? 'Precios en pesos mexicanos. La promoción termina el 31 de enero de 2027.'
      : 'Precios en pesos mexicanos. La promoción de enero terminó; consulta las condiciones vigentes.';
    const message = 'Hola, me interesa la licencia ' + plan.name + ' de eShokFix.';
    if (config.whatsappNumber) {
      modalAction.href = 'https://wa.me/' + String(config.whatsappNumber).replace(/\D/g, '') + '?text=' + encodeURIComponent(message);
      modalAction.target = '_blank';
      modalAction.rel = 'noopener noreferrer';
    } else if (config.contactEmail) {
      modalAction.href = 'mailto:' + config.contactEmail + '?subject=' + encodeURIComponent('Información sobre ' + plan.name + ' de eShokFix');
      modalAction.removeAttribute('target');
    } else {
      modalAction.href = '#contacto';
      modalAction.removeAttribute('target');
    }
    modal.hidden = false;
    document.body.classList.add('modal-open');
    document.getElementById('modalClose')?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (previousFocus && previousFocus.focus) previousFocus.focus();
  }
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  const contact = document.getElementById('contactButton');
  if (contact && config.whatsappNumber) {
    contact.href = 'https://wa.me/' + String(config.whatsappNumber).replace(/\D/g, '') + '?text=' + encodeURIComponent('Hola, me interesa conocer eShokFix y sus licencias.');
    contact.target = '_blank';
    contact.rel = 'noopener noreferrer';
    contact.textContent = 'Contactar por WhatsApp ↗';
  } else if (contact && config.contactEmail) {
    contact.href = 'mailto:' + config.contactEmail + '?subject=' + encodeURIComponent('Información sobre eShokFix');
    contact.textContent = 'Enviar correo ↗';
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(expanded));
    mainNav?.classList.toggle('is-open', expanded);
  });
  mainNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));

  if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.feature-card,.flow-card,.eco-card,.license-card,.difference-copy,.section-heading');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:0.12});
    targets.forEach((element) => { element.classList.add('reveal'); observer.observe(element); });
  }
})();