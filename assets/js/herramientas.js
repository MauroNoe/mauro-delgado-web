/*
 * HERRAMIENTAS DE REFLEXIÓN — catálogo de herramientas online
 * ----------------------------------------------------------------
 * Este archivo genera las tarjetas del apartado "Herramientas de reflexión"
 * en la página de Recursos (es/recursos.html y recursos.html).
 *
 * PARA AÑADIR UNA HERRAMIENTA NUEVA:
 *  1. Sube el archivo .html de la herramienta a es/recursos/ (o recursos/ si es en inglés).
 *  2. Copia el bloque de la Brújula de polaridades de abajo, pégalo al final
 *     de la lista (separado por una coma) y cambia los textos.
 *  3. Da siempre crédito claro a los autores de la metodología en "credito".
 *
 * Campos:
 *  - url:        dirección de la herramienta en la web.
 *  - idioma:     idioma en que está hecha ('es' o 'en'). Si no coincide con el
 *                de la página, la tarjeta lo indica.
 *  - nombre, para, duracion: textos en español (es) y en inglés (en).
 *  - credito:    texto del crédito; "autores" y "autoresUrl" convierten el nombre
 *                de los autores en un enlace a su web (opcional).
 *  - icono:      'infinito', 'brujula' o 'ninguno'.
 */
window.HERRAMIENTAS = [
  {
    url: '/es/recursos/brujula-de-polaridades.html',
    idioma: 'es',
    icono: 'infinito',
    nombre: {
      es: 'Brújula de polaridades',
      en: 'Polarity Compass'
    },
    para: {
      es: 'Para pensar con calma una tensión de liderazgo que no se resuelve eligiendo un lado, como estabilidad y cambio, y salir con tu propio mapa y pasos de acción.',
      en: 'To think through a leadership tension you cannot solve by picking one side, such as stability and change, and leave with your own map and action steps.'
    },
    duracion: {
      es: '30 a 45 minutos',
      en: '30 to 45 minutes'
    },
    credito: {
      es: 'Inspirada en Polarity Management®, de Barry Johnson y Polarity Partnerships',
      en: 'Inspired by Polarity Management®, by Barry Johnson and Polarity Partnerships'
    },
    autores: 'Polarity Partnerships',
    autoresUrl: 'https://www.polaritypartnerships.com'
  }

  // , { url: '/es/recursos/siguiente-herramienta.html', idioma: 'es', ... }
];

(function () {
  var lang = (document.documentElement.lang || 'es').slice(0, 2) === 'en' ? 'en' : 'es';
  var T = {
    es: { tag: 'Herramienta interactiva', btn: 'Abrir la herramienta', otro: { en: 'En inglés', es: 'En español' } },
    en: { tag: 'Interactive tool', btn: 'Open the tool', otro: { en: 'In English', es: 'In Spanish' } }
  }[lang];

  var ICONOS = {
    infinito: '<svg viewBox="0 0 200 100" aria-hidden="true"><path d="M100,50 C120,12 178,12 178,50 C178,88 120,88 100,50 C80,12 22,12 22,50 C22,88 80,88 100,50Z" fill="none" stroke="#C4922A" stroke-width="12"/></svg>',
    brujula: '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="none" stroke="#C4922A" stroke-width="7"/><path d="M50 18 62 50 50 82 38 50Z" fill="#1B2D4F"/><path d="M50 18 62 50H38Z" fill="#C4922A"/></svg>'
  };
  var RELOJ = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function txt(v) { return typeof v === 'string' ? v : (v && (v[lang] || v.es || v.en)) || ''; }

  function credito(h) {
    var c = esc(txt(h.credito));
    if (h.autores && h.autoresUrl) {
      var a = esc(h.autores);
      c = c.replace(a, '<a href="' + esc(h.autoresUrl) + '" target="_blank" rel="noopener">' + a + '</a>');
    }
    return c + '.';
  }

  function tarjeta(h) {
    var icono = ICONOS[h.icono] || '';
    var meta = '<li>' + RELOJ + '<span>' + esc(txt(h.duracion)) + '</span></li>';
    if (h.idioma && h.idioma !== lang) meta += '<li><span>' + esc(T.otro[h.idioma] || '') + '</span></li>';
    return '<article class="card tool-card">' +
      '<div class="tool-card-top">' + (icono ? '<span class="tool-icon">' + icono + '</span>' : '') +
      '<span class="card-tag">' + T.tag + '</span></div>' +
      '<h3>' + esc(txt(h.nombre)) + '</h3>' +
      '<p>' + esc(txt(h.para)) + '</p>' +
      '<ul class="tool-meta">' + meta + '</ul>' +
      '<p class="tool-credit">' + credito(h) + '</p>' +
      '<a class="btn tool-btn" href="' + esc(h.url) + '"' + (h.idioma && h.idioma !== lang ? ' hreflang="' + h.idioma + '"' : '') + '>' + T.btn + '</a>' +
      '</article>';
  }

  function pintar() {
    var cont = document.querySelectorAll('[data-herramientas]');
    for (var i = 0; i < cont.length; i++) cont[i].innerHTML = window.HERRAMIENTAS.map(tarjeta).join('');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pintar);
  else pintar();
})();
