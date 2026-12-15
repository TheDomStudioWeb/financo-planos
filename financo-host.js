/* FINANCO · Planos 3D — capa propia de FINANCO sobre el editor DOMino Planos 3D.
   Ingreso con PIN (barrera liviana para la comisión directiva), selector de modelos,
   guardado en este dispositivo por modelo y aviso de esquema aproximado.
   Desarrollado por The DOM Studio Web · thedomstudioweb.github.io */
(function () {
  var CFG = window.FINANCO_PLANOS_CFG || {};
  var MOD = window.FINANCO_MODELOS || [];
  var P3D = window.P3D;
  // Plano medido con Cinta Interior (misma dirección thedomstudioweb.github.io: llega por el almacenamiento del navegador)
  var CINTA = null;
  try { CINTA = JSON.parse(localStorage.getItem('cinta-planos3d') || 'null'); } catch (e) { CINTA = null; }
  if (CINTA && CINTA.data && CINTA.data.walls && CINTA.data.walls.length) {
    MOD = [{ id: 'cinta', n: 'Medido con Cinta', d: (CINTA.nombre || 'Plano medido') + ' · medido con Cinta Interior el ' + new Date(CINTA.fecha).toLocaleDateString('es-AR') + (CINTA.superficie ? ' · ' + String(CINTA.superficie.toFixed(2)).replace('.', ',') + ' m² sin paredes' : ''), data: function () { return JSON.parse(JSON.stringify(CINTA.data)); } }].concat(MOD);
    // una medición nueva reemplaza los cambios guardados de la anterior
    try { if (localStorage.getItem('financo-planos-cinta-fecha') !== String(CINTA.fecha)) { localStorage.removeItem('financo-planos-cinta'); localStorage.setItem('financo-planos-cinta-fecha', String(CINTA.fecha)); } } catch (e) {}
  }
  var desdeCinta = location.hash === '#cinta' && !!CINTA;
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  // hash simple (no es criptografía: el repo es público; sirve para que no entre cualquiera)
  function hash(s) { var h = 5381; s = 'financo-planos|' + s; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); }

  // ── cabecera FINANCO ────────────────────────────────────────────────
  var wrap = $('.wrap');
  var head = document.createElement('header');
  head.className = 'fhead';
  head.innerHTML = '<div class="fin"><img src="img/financo-logo-blanco.png" alt="FINANCO Cooperativa de Vivienda Ltda." width="170" height="55"><span>Planos 3D · Comisión directiva</span></div>';
  wrap.insertBefore(head, wrap.firstChild);
  $('h1').textContent = 'Modelos de vivienda';
  $('.sub').style.display = 'none';
  $('#sample').style.display = 'none';
  var nota = document.querySelectorAll('.note'); nota = nota[nota.length - 1];
  if (nota) nota.textContent = 'Esquemas ilustrativos para mostrar la distribución. No reemplazan la documentación de obra.';

  // ── selector de modelos ─────────────────────────────────────────────
  var bar = document.createElement('section');
  bar.className = 'fmods';
  wrap.insertBefore(bar, head.nextSibling);
  var actual = null, timer = null;
  function clave(id) { return 'financo-planos-' + id; }
  function pintarBarra() {
    var m = MOD.find(function (x) { return x.id === actual; });
    var guardado = actual && store.get(clave(actual));
    bar.innerHTML = '<div class="bar" role="group" aria-label="Modelos">' + MOD.map(function (x) {
      return '<button data-m="' + x.id + '" class="' + (x.id === actual ? 'on' : '') + '">' + esc(x.n) + '</button>';
    }).join('') + '</div>' +
      (m ? '<p class="fdesc">' + esc(m.d) + '</p>' : '') +
      (m && m.id === 'cinta' ? '<p class="faviso"><b>Medido con el celular.</b> Paredes de 15 cm por su eje; puertas y ventanas donde se marcaron. Revisá y ajustá con Editar.</p>' : m && m.id !== 'blanco' ? '<p class="faviso"><b>Esquema aproximado.</b> Armado a partir de las láminas ilustrativas de la carpeta de ventas; las medidas se ajustan con los planos de obra.</p>' : '') +
      '<div class="bar"><span class="cloud" id="fst">' + (guardado ? 'Tus cambios se guardan en este dispositivo.' : 'Modelo original.') + '</span>' +
      (guardado ? '<button class="ghost" id="frst">Volver al modelo original</button>' : '') + '</div>';
    bar.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { abrir(b.dataset.m); if (window.__p3dMenu && b.dataset.m !== 'blanco') window.__p3dMenu(false); }; });
    var r = $('#frst');
    if (r) r.onclick = function () {
      if (r.dataset.sure !== '1') { r.dataset.sure = '1'; r.textContent = '¿Seguro? Se pierden tus cambios'; return; }
      store.del(clave(actual)); abrir(actual, true);
    };
  }
  function abrir(id, original) {
    var m = MOD.find(function (x) { return x.id === id; }) || MOD[0];
    actual = m.id; store.set('financo-planos-ultimo', m.id);
    var data = null, g = !original && store.get(clave(m.id));
    if (g) { try { data = JSON.parse(g); } catch (e) { data = null; } }
    if (!data) data = m.data();
    P3D.onChange = null;
    $('h1').textContent = m.n;
    P3D.load(data, { name: m.n });
    P3D.onChange = function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var ok = store.set(clave(actual), JSON.stringify(P3D.data()));
        var s = $('#fst'); if (s) s.textContent = ok ? 'Tus cambios se guardan en este dispositivo.' : 'No se pudo guardar en este dispositivo.';
        if (ok && !$('#frst')) pintarBarra();
      }, 500);
    };
    pintarBarra();
  }

  // ── ingreso con PIN ─────────────────────────────────────────────────
  function entrar() {
    var gate = document.getElementById('fgate'); if (gate) gate.remove();
    document.body.classList.remove('locked');
    var primera = !store.get('financo-planos-ultimo');
    abrir(desdeCinta ? 'cinta' : (store.get('financo-planos-ultimo') || (MOD[0] && MOD[0].id)));
    if (desdeCinta) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
    // la primera vez se abre el menú para que se vean los modelos
    if (primera && window.__p3dMenu) setTimeout(function () { window.__p3dMenu(true); }, 400);
  }
  var ok = false; try { ok = sessionStorage.getItem('financo-planos-ok') === CFG.pinHash; } catch (e) {}
  if (!CFG.pinHash || ok) { entrar(); return; }
  document.body.classList.add('locked');
  var g = document.createElement('div');
  g.id = 'fgate';
  g.innerHTML = '<form class="fcard" autocomplete="off"><img src="img/financo-logo-blanco.png" alt="FINANCO" width="190" height="62">' +
    '<h2>Planos 3D</h2><p>Acceso para la comisión directiva.</p>' +
    '<label for="fpin">PIN</label><input id="fpin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off" required>' +
    '<button type="submit">Ingresar</button><p class="ferr" id="ferr" role="alert"></p></form>';
  document.body.appendChild(g);
  var intentos = 0;
  g.querySelector('form').onsubmit = function (e) {
    e.preventDefault();
    var v = $('#fpin').value.trim();
    if (hash(v) === CFG.pinHash) { try { sessionStorage.setItem('financo-planos-ok', CFG.pinHash); } catch (er) {} entrar(); return; }
    intentos++; $('#ferr').textContent = intentos >= 5 ? 'PIN incorrecto. Consultá el PIN con la gerencia.' : 'PIN incorrecto.'; $('#fpin').value = ''; $('#fpin').focus();
  };
  setTimeout(function () { var i = $('#fpin'); if (i) i.focus(); }, 50);
  window.__financoHash = hash; // para generar un PIN nuevo desde la consola del navegador
})();
