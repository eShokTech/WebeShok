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

  const whatsappDigits = String(config.whatsappNumber || '528992381001').replace(/\\D/g, '');
  document.querySelectorAll('[data-whatsapp="trial"]').forEach((link) => {
    link.href = 'https://wa.me/' + whatsappDigits + '?text=' + encodeURIComponent('Hola, descargué eShokFix y quiero solicitar mi prueba gratuita. ¿Me pueden ayudar con la activación?');
    link.target = '_blank'; link.rel = 'noopener noreferrer';
  });
  document.querySelectorAll('[data-download-link]').forEach((link) => {
    link.addEventListener('click', () => {
      if (link.getAttribute('aria-disabled') === 'true') return;
      const message = 'Hola, estoy descargando eShokFix y quiero solicitar mi prueba gratuita o información para adquirir una licencia. ¿Me pueden apoyar?';
      window.open('https://wa.me/' + whatsappDigits + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
    });
  });
  document.querySelectorAll('[data-mail-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const kind = form.dataset.mailForm;
      const labels = {quote:'Cotización o personalización eShokFix',suggestion:'Sugerencia para eShokFix',support:'Solicitud de soporte eShokFix'};
      const data = new FormData(form);
      const body = Array.from(data.entries()).map(([key, value]) => key + ': ' + String(value).trim()).join('\\n');
      const subject = labels[kind] || 'Contacto eShok';
      window.location.href = 'mailto:' + encodeURIComponent(config.contactEmail || 'salvadorvarelachavez@gmail.com') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  });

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
    {key:'monthly',tone:'monthly',symbol:'◈',tag:'LILA',name:'Mensual',duration:'1',unit:'mes',durationMonths:1,promo:'$99',promoUnit:'/ mes',promoValue:99,regular:'$119',regularUnit:'/ mes',regularValue:119,summary:'Todo eShokFix y Debloater por 1 mes.',bullets:['eShokFix completo para tu taller.','Debloater incluido el mismo mes.','Nuevos módulos y apps incluidos.','Adaptaciones con costo adicional.','Soporte normal, con espera según la carga de trabajo.'],details:['Acceso durante 1 mes a eShokFix completo: órdenes, clientes, servicios, inventario, refacciones, caja, punto de venta, garantías y reportes.','eShok Debloater incluido durante el mismo mes, sin contratar otra licencia.','Nuevos módulos y aplicaciones eShok incluidos mientras tu licencia esté activa.','Las adaptaciones y cambios personalizados para tu negocio tienen costo adicional.','Soporte normal, con tiempos de espera que dependen de la carga de trabajo.','Promoción de enero: $99 por mes. Precio normal: $119 por mes.'],status:'VIGENCIA MENSUAL'},
    {key:'semiannual',tone:'semiannual',symbol:'◇',tag:'PLATA',name:'Semestral',duration:'6',unit:'meses',durationMonths:6,promo:'$299',promoUnit:'/ 6 meses',promoValue:299,regular:'$599',regularUnit:'/ 6 meses',regularValue:599,summary:'Seis meses de eShokFix y todo el ecosistema.',bullets:['eShokFix completo durante 6 meses.','Debloater incluido por 6 meses.','Nuevos módulos y apps incluidos.','Adaptaciones con costo adicional.','Soporte estándar, con atención según la cola de solicitudes.'],details:['Acceso durante 6 meses a eShokFix completo: órdenes, clientes, servicios, inventario, refacciones, caja, punto de venta, garantías y reportes.','eShok Debloater incluido durante los mismos 6 meses, sin contratar otra licencia.','Nuevos módulos y aplicaciones eShok incluidos mientras tu licencia esté activa.','Las adaptaciones y cambios personalizados para tu negocio tienen costo adicional.','Soporte estándar, con atención según la cola de solicitudes.','Promoción de enero: $299 por 6 meses. Precio normal: $599 por 6 meses.'],status:'VIGENCIA DE 6 MESES'},
    {key:'annual',tone:'annual',symbol:'✦',tag:'ORO',name:'Anual',duration:'1',unit:'año',durationMonths:12,promo:'$999',promoUnit:'/ año',promoValue:999,regular:'$1,199',regularUnit:'/ año',regularValue:1199,summary:'Un año completo con personalizaciones incluidas.',bullets:['eShokFix y Debloater por 12 meses.','Nuevos módulos y apps incluidos.','Cambios para tu negocio sin costo.','Actualizaciones durante tu vigencia.','Soporte técnico prioritario.'],details:['Acceso durante 12 meses a eShokFix completo: órdenes, clientes, servicios, inventario, refacciones, caja, punto de venta, garantías y reportes.','eShok Debloater incluido durante los mismos 12 meses.','Nuevos módulos y aplicaciones eShok incluidos durante tu vigencia.','Puedes solicitar cambios y adaptaciones directas en tu aplicación para ajustarla a tu negocio, sin cargos adicionales.','Soporte técnico prioritario durante la vigencia.','Promoción de enero: $999 por 1 año. Precio normal: $1,199 por 1 año.'],status:'VIGENCIA ANUAL'},
    {key:'lifetime',tone:'lifetime',symbol:'⚜',tag:'FUNDADOR',name:'Fundador',duration:'∞',unit:'permanente',promo:'$2,999',promoUnit:'pago único',regular:'Cotización por correo',regularUnit:'',summary:'Acceso permanente y personalizaciones incluidas.',bullets:['eShokFix permanente.','Debloater y futuras apps incluidos.','Cambios para tu negocio sin costo.','Soporte técnico prioritario.','Después de enero: propuesta por correo.'],details:['Licencia permanente de eShokFix, sin fecha de vencimiento.','eShok Debloater y las nuevas aplicaciones del ecosistema eShok también quedan incluidos permanentemente.','Puedes solicitar cambios y adaptaciones directas en tu aplicación para ajustarla a tu negocio, sin cargos adicionales.','Soporte técnico prioritario.','Durante enero de 2027: $2,999, pago único. Después del 31 de enero, la licencia Fundador queda sujeta a cotización y propuesta personalizada por correo.'],status:'FUNDADOR · PERMANENTE',founder:true}
  ];

  const promoLabel = promoState === 'upcoming' ? 'INICIA 1 ENERO 2027' : (promoState === 'active' ? 'PROMOCIÓN HASTA 31 ENE' : 'PRECIO NORMAL');
  const fireflySeeds = [
    [12,14,4,13,-1.2,7,-12],[32,20,3,17,-8,-8,-9],[55,12,4,15,-4,10,-14],[78,18,3,19,-13,-7,-10],
    [88,35,4,12,-6,8,-8],[18,43,3,16,-11,9,-13],[43,38,4,20,-3,-9,-7],[66,48,3,14,-15,8,-12],
    [10,66,3,18,-7,7,-9],[31,76,4,11,-2,-8,-15],[53,67,3,21,-17,9,-10],[82,73,4,16,-10,-7,-11],
    [93,56,3,22,-5,8,-14],[23,91,3,14,-19,-8,-8],[70,88,4,18,-14,9,-12],[47,91,3,23,-9,-7,-10]
  ];

  function cardMarkup(plan, cardIndex) {
    const duration = plan.unit ? plan.duration + ' <small>' + plan.unit + '</small>' : plan.duration;
    const price = promoVisible ? plan.promo : (plan.key === 'lifetime' ? 'Cotización por correo' : plan.regular);
    const unit = promoVisible ? plan.promoUnit : (plan.key === 'lifetime' ? '' : plan.regularUnit);
    const regular = promoVisible && plan.regularValue
      ? '<div class="price-regular"><del>' + plan.regular + '</del><span>precio normal</span></div>'
      : (plan.key === 'lifetime' ? '<div class="price-regular founder-quote-note">Después de enero: cotización por correo</div>' : '<div class="price-regular"><span>Precio normal vigente</span></div>');
    const discountPercent = plan.regularValue ? Math.round(((plan.regularValue - plan.promoValue) / plan.regularValue) * 100) : 0;
    const discountBadge = promoVisible ? '<span class="promo-badge">' + (plan.key === 'lifetime' ? 'SOLO ENERO' : discountPercent + '% DTO.') + '</span>' : '';
    let savingLabel = '';
    let savingText = '';
    if (plan.key === 'lifetime') {
      savingLabel = promoVisible ? 'PRECIO FUNDADOR DE LANZAMIENTO' : 'ACCESO PERMANENTE';
      savingText = promoVisible ? 'Pago único · sin renovaciones' : 'Sin renovaciones ni pagos mensuales';
    } else if (plan.durationMonths === 1) {
      savingLabel = promoVisible ? 'AHORRAS $20' : 'PLAN FLEXIBLE';
      savingText = promoVisible ? 'vs. precio normal de $119' : 'Paga mes a mes, sin plazo forzoso';
    } else {
      const monthlyTotal = 119 * plan.durationMonths;
      const currentPrice = promoVisible ? plan.promoValue : plan.regularValue;
      const saving = monthlyTotal - currentPrice;
      savingLabel = saving > 0 ? 'AHORRAS $' + saving.toLocaleString('es-MX') : 'PRECIO POR PERIODO';
      savingText = 'vs. pagar ' + plan.durationMonths + ' mensualidades de $119';
    }
    const savingMarkup = '<div class="license-saving"><strong>' + savingLabel + '</strong><span>' + savingText + '</span></div>';
    const items = plan.bullets.map((item) => '<li>' + item + '</li>').join('');
    const fireflies = fireflySeeds.map((fly, index) => {
      const delay = fly[4] - (cardIndex * 1.7) - (index * 0.37);
      return '<span class="firefly" aria-hidden="true" style="--x:' + fly[0] + '%;--y:' + fly[1] + '%;--size:' + fly[2] + 'px;--duration:' + fly[3] + 's;--delay:' + delay.toFixed(2) + 's;--dx:' + fly[5] + 'px;--dy:' + fly[6] + 'px"></span>';
    }).join('');
    return '<article class="license-card ' + plan.tone + '">' +
      '<div class="license-shine"></div>' + fireflies +
      '<div class="license-top"><span class="license-symbol">' + plan.symbol + '</span><span class="license-tag">' + plan.tag + '</span></div>' +
      '<div class="license-name">' + plan.name + '</div><div class="license-duration">' + duration + '</div>' +
      '<div class="license-price"><div class="price-topline"><div class="price-kicker">' + promoLabel + '</div>' + discountBadge + '</div><div class="price-current"><strong>' + price + '</strong>' + (unit ? '<small>' + unit + '</small>' : '') + '</div>' + regular + '</div>' +
      savingMarkup + '<p>' + plan.summary + '</p><div class="license-divider"></div><ul>' + items + '</ul>' +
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
      ? '✦ Precios promocionales disponibles del 1 al 31 de enero de 2027. A partir del 1 de febrero aplican los precios normales. La licencia Fundador se cotiza por correo después de enero.'
      : (promoState === 'active'
        ? '✦ Promoción válida hasta el 31 de enero de 2027. A partir del 1 de febrero aplican los precios normales. La licencia Fundador se cotiza por correo después de enero.'
        : '✦ Promoción de enero concluida. Los precios mostrados son los normales vigentes. La licencia Fundador requiere una propuesta personalizada por correo.');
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
    if (plan.key === 'lifetime' && !promoVisible) {
      modalAction.textContent = 'Solicitar propuesta por correo ↗';
      if (config.contactEmail) {
        modalAction.href = 'mailto:' + config.contactEmail + '?subject=' + encodeURIComponent('Propuesta de licencia Fundador eShok');
      } else {
        modalAction.href = '#contacto';
      }
      modalAction.removeAttribute('target');
      modalAction.removeAttribute('rel');
    } else if (config.whatsappNumber) {
      modalAction.href = 'https://wa.me/' + String(config.whatsappNumber).replace(/\D/g, '') + '?text=' + encodeURIComponent(message);
      modalAction.target = '_blank';
      modalAction.rel = 'noopener noreferrer';
      modalAction.textContent = 'Consultar esta licencia ↗';
    } else if (config.contactEmail) {
      modalAction.href = 'mailto:' + config.contactEmail + '?subject=' + encodeURIComponent('Información sobre ' + plan.name + ' de eShokFix');
      modalAction.removeAttribute('target');
      modalAction.textContent = 'Consultar esta licencia ↗';
    } else {
      modalAction.href = '#contacto';
      modalAction.removeAttribute('target');
      modalAction.removeAttribute('rel');
      modalAction.textContent = 'Consultar esta licencia ↗';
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