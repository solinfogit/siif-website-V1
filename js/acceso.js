/* ── Directorio Acceso aplicativo: buscador, filtro y render ── */
(function () {
  const $search = document.getElementById('acc-search');
  const $dep    = document.getElementById('acc-dep');
  const $city   = document.getElementById('acc-city');
  const $dir    = document.getElementById('acc-directory');
  const $empty  = document.getElementById('acc-empty');
  const $reset  = document.getElementById('acc-reset');

  const state = { q: '', dep: '', city: '' };

  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  /* Iniciales para el avatar: dos letras significativas del nombre */
  const STOP = new Set(['de', 'del', 'la', 'las', 'los', 'el', 'y', 'e']);
  function initials(nombre) {
    const pick = txt => {
      const words = txt.split(/[\s—–-]+/).filter(w => /[A-Za-zÁÉÍÓÚÑáéíóúñ]/.test(w) && !/\./.test(w) && !STOP.has(norm(w)));
      if (!words.length) return '?';
      if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
      return (words[0][0] + words[words.length - 1][0]).toUpperCase();
    };
    // Si el nombre trae la abreviatura entre paréntesis, las iniciales salen de ahí
    const abbr = nombre.match(/\(([^)]+)\)\s*$/);
    // Una sigla corta (AMCO, UCEVA) se muestra completa: es como la gente conoce a la entidad
    if (abbr && /^[A-ZÁÉÍÓÚÑ]{2,5}$/.test(abbr[1])) return abbr[1];
    return pick(abbr ? abbr[1] : nombre.replace(/\(.*?\)/g, ' '));
  }

  /* ── Select de departamentos (a partir de los datos) ── */
  [...new Set(ENTIDADES.map(e => e.departamento))]
    .sort((a, b) => a.localeCompare(b, 'es'))
    .forEach(d => {
      const op = document.createElement('option');
      op.value = d;
      op.textContent = d;
      $dep.appendChild(op);
    });

  /* ── Select de ciudades: solo las del departamento elegido (o todas) ── */
  function fillCities() {
    const cities = [...new Set(ENTIDADES
      .filter(e => !state.dep || e.departamento === state.dep)
      .map(e => e.municipio))].sort((a, b) => a.localeCompare(b, 'es'));
    if (!cities.includes(state.city)) state.city = '';
    $city.length = 1;
    cities.forEach(c => {
      const op = document.createElement('option');
      op.value = c;
      op.textContent = c;
      $city.appendChild(op);
    });
    $city.value = state.city;
  }
  fillCities();

  function matches(e) {
    if (state.dep && e.departamento !== state.dep) return false;
    if (state.city && e.municipio !== state.city) return false;
    if (state.q) {
      const hay = norm(e.nombre + ' ' + e.municipio + ' ' + e.departamento);
      if (!hay.includes(norm(state.q))) return false;
    }
    return true;
  }

  function card(e, i) {
    const active = e.estado === 'activo';
    const hasSiif = active && !!e.url;
    const hasSync = active && !!e.urlProcesos;
    const pending = !hasSiif && !hasSync;
    const arrow = '<svg class="acc-go" width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 9.5l7-7M9.5 2.5H4M9.5 2.5v5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const siifName = 'SIIFWEB<span class="plus-chip" aria-hidden="true">+</span>';
    let action = '';
    if (hasSiif) {
      action += '<a class="acc-enter acc-enter--siif" href="' + esc(e.url) + '" target="_blank" rel="noreferrer" aria-label="Ingresar a SIIFWEB+ de ' + esc(e.nombre) + '">' + siifName + arrow + '</a>';
    } else if (hasSync) {
      action += '<span class="acc-enter acc-enter--pending" title="SIIFWEB+ pr&oacute;ximamente">' + siifName + '<span class="acc-soon">Pronto</span></span>';
    }
    if (hasSync) {
      action += '<a class="acc-enter acc-enter--alt" href="' + esc(e.urlProcesos) + '" target="_blank" rel="noreferrer" aria-label="Ingresar a Synchrox de ' + esc(e.nombre) + '">Synchrox' + arrow + '</a>';
    }
    if (pending) action = '<span class="acc-enter acc-enter--pending">Pr&oacute;ximamente</span>';
    const ini = initials(e.nombre);
    return '<article class="acc-card' + (pending ? ' acc-card--pending' : '') + '" style="--i:' + i + '">' +
      '<div class="acc-card-top">' +
        '<div class="acc-avatar' + (ini.length > 2 ? ' acc-avatar--sigla' : '') + '" aria-hidden="true">' + esc(ini) + '</div>' +
        '<div class="acc-card-id">' +
          '<div class="acc-card-name">' + esc(ini.length > 2 ? e.nombre.replace(/\s*\([^)]*\)\s*$/, '') : e.nombre) + '</div>' +
          '<div class="acc-card-muni">' + esc(e.municipio) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="acc-card-foot">' + action + '</div>' +
    '</article>';
  }

  function render() {
    const found = ENTIDADES.filter(matches);

    /* Agrupar por departamento, orden alfabético */
    const groups = new Map();
    found.forEach(e => {
      if (!groups.has(e.departamento)) groups.set(e.departamento, []);
      groups.get(e.departamento).push(e);
    });

    let html = '';
    let n = 0;
    [...groups.keys()].sort((a, b) => a.localeCompare(b, 'es')).forEach(dep => {
      const items = groups.get(dep).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
      html += '<section class="acc-group">' +
        '<div class="acc-group-hd"><h2>' + esc(dep) + '</h2>' +
        '<span class="acc-group-count">' + items.length + '</span></div>' +
        '<div class="acc-grid">' + items.map(e => card(e, n++)).join('') + '</div>' +
      '</section>';
    });

    $dir.innerHTML = html;
    $empty.classList.toggle('show', !found.length);
  }

  $search.addEventListener('input', () => { state.q = $search.value.trim(); render(); });
  $dep.addEventListener('change', () => { state.dep = $dep.value; fillCities(); render(); });
  $city.addEventListener('change', () => { state.city = $city.value; render(); });
  $reset.addEventListener('click', () => {
    state.q = state.dep = state.city = '';
    $search.value = '';
    $dep.value = '';
    fillCities();
    render();
  });

  render();
}());
