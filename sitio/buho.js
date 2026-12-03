/* DOCENTE UNCP — el búho profe: mascota animada (SVG + CSS), en guindo granate.
   Estados: quieto, hola (saluda con el ala), feliz (ojos felices y destellos), animo (ladea la cabeza,
   levanta el ala y suelta un corazón), piensa (mira arriba con el foquito encendido), fiesta (salta con
   las alas arriba y el birrete en el aire), lee (lee un libro y pasa la página), guino (guiña el ojo con
   el pulgar arriba), vamos (puño arriba: «¡vamos!»), camina (con mochila y zapatillas) y heroe (capa,
   emblema del rayo, puño arriba y un aura de rayos).
   Siempre: respira, parpadea, mueve las orejas, mira alrededor y sigue con los ojos el dedo o el mouse.
   Las animaciones de una sola vez (saludar, saltar) las activa la clase del contenedor #vista. */
(function () {
  'use strict';
  const TAM = { xs: 44, s: 64, m: 96, l: 140 };
  let serie = 0;
  const estrella = (x, y, r) => `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`;
  const plumas = [[68, 112], [80, 112], [92, 112], [62, 124], [74, 124], [86, 124], [98, 124], [68, 136], [80, 136], [92, 136], [74, 147], [86, 147]]
    .map(([x, y]) => `M${x - 4} ${y}q4 4 8 0`).join('');

  function svg() {
    const k = ++serie, g = (n) => `b${n}${k}`;
    return `<svg class="buho-svg" viewBox="0 0 160 176" focusable="false">
      <defs>
        <radialGradient id="${g('c')}" cx="38%" cy="30%" r="75%"><stop offset="0" style="stop-color:var(--b-cuerpo-luz)"/><stop offset=".6" style="stop-color:var(--b-cuerpo)"/><stop offset="1" style="stop-color:var(--b-cuerpo-sombra)"/></radialGradient>
        <linearGradient id="${g('a')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--b-ala)"/><stop offset="1" style="stop-color:var(--b-cuerpo-sombra)"/></linearGradient>
        <radialGradient id="${g('p')}" cx="50%" cy="35%" r="70%"><stop offset="0" style="stop-color:var(--b-panza-luz)"/><stop offset="1" style="stop-color:var(--b-panza)"/></radialGradient>
        <radialGradient id="${g('i')}" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#ffd970"/><stop offset="1" stop-color="#e3921f"/></radialGradient>
        <radialGradient id="${g('h')}" cx="50%" cy="50%" r="50%"><stop offset=".45" stop-color="#ff3b4e" stop-opacity=".34"/><stop offset="1" stop-color="#ff3b4e" stop-opacity="0"/></radialGradient>
        <linearGradient id="${g('k')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8384b"/><stop offset="1" stop-color="#a8162b"/></linearGradient>
      </defs>
      <ellipse class="b-sombra" cx="80" cy="169" rx="40" ry="5"/>
      <g class="b-todo">
        <g class="b-aura"><ellipse class="b-aura-luz" fill="url(#${g('h')})" cx="80" cy="98" rx="84" ry="90"/><path class="b-rayo" d="M4 64l11 7-7 3 11 9"/><path class="b-rayo" d="M2 118l13-4-4 8 13-3"/><path class="b-rayo" d="M156 62l-11 8 7 2-11 8"/><path class="b-rayo" d="M158 116l-13-3 5 8-13-4"/><path class="b-rayo" d="M30 8l6 11-6 0 6 11"/><path class="b-rayo" d="M131 6l-5 11 6-1-5 11"/><path class="b-rayo" d="M16 158l10-9 1 6 10-8"/><path class="b-rayo" d="M144 158l-10-9-1 6-10-8"/></g>
        <g class="b-patas"><circle cx="58" cy="158" r="4.6"/><circle cx="65" cy="160" r="4.6"/><circle cx="72" cy="158" r="4.6"/><circle cx="88" cy="158" r="4.6"/><circle cx="95" cy="160" r="4.6"/><circle cx="102" cy="158" r="4.6"/></g>
        <g class="b-zapatillas">
          <g class="b-zapa b-zapa-izq"><path class="b-zapa-cuerpo" d="M51 166C51 156 57 151 64 151C71 151 77 156 77 166Z"/><rect class="b-zapa-suela" x="50" y="163" width="28" height="4.4" rx="2.2"/><path class="b-zapa-cordon" d="M59 156.5h10M59.5 160h9"/></g>
          <g class="b-zapa b-zapa-der"><path class="b-zapa-cuerpo" d="M83 166C83 156 89 151 96 151C103 151 109 156 109 166Z"/><rect class="b-zapa-suela" x="82" y="163" width="28" height="4.4" rx="2.2"/><path class="b-zapa-cordon" d="M91 156.5h10M91.5 160h9"/></g>
        </g>
        <g class="b-giro">
          <g class="b-capa"><path fill="url(#${g('k')})" d="M42 74C26 106 16 138 6 166C30 157 52 170 80 163C108 170 130 157 154 166C144 138 134 106 118 74Z"/><path class="b-capa-pliegue" d="M40 150Q44 128 50 110M120 150Q116 128 110 110M80 160V138"/></g>
          <g class="b-mochila"><path class="b-mochila-cuerpo" d="M12 80Q12 64 28 62H132Q148 64 148 80V132Q148 146 134 146H26Q12 146 12 132Z"/><rect class="b-mochila-bolsillo" x="6" y="100" width="16" height="34" rx="6"/><rect class="b-mochila-bolsillo" x="138" y="100" width="16" height="34" rx="6"/></g>
          <path class="b-oreja b-oreja-izq" fill="url(#${g('c')})" d="M40 50C34 38 28 26 24 12C38 18 52 24 62 32Z"/>
          <path class="b-oreja b-oreja-der" fill="url(#${g('c')})" d="M120 50C126 38 132 26 136 12C122 18 108 24 98 32Z"/>
          <path class="b-cuerpo" fill="url(#${g('c')})" d="M80 26C116 26 138 54 138 96C138 136 113 160 80 160C47 160 22 136 22 96C22 54 44 26 80 26Z"/>
          <ellipse class="b-panza" fill="url(#${g('p')})" cx="80" cy="122" rx="38" ry="34"/>
          <path class="b-pluma" d="${plumas}"/>
          <g class="b-emblema"><circle cx="80" cy="124" r="14"/><path d="M84 112L72 126H80L75 137L89 121H81Z"/></g>
          <g class="b-tirantes"><path d="M47 94Q44 118 48 144M113 94Q116 118 112 144"/><rect x="42.5" y="114" width="9" height="6" rx="1.6"/><rect x="108.5" y="114" width="9" height="6" rx="1.6"/></g>
          <g class="b-libro">
            <path class="b-libro-tapa" d="M40 119Q60 113 80 121Q100 113 120 119V149Q100 143 80 151Q60 143 40 149Z"/>
            <path class="b-libro-hoja" d="M80 124C70 118 56 118 45 122V146C56 142 70 142 80 148Z"/>
            <path class="b-libro-hoja" d="M80 124C90 118 104 118 115 122V146C104 142 90 142 80 148Z"/>
            <path class="b-libro-linea" d="M52 127q12-3 22 1M52 133q12-3 22 1M52 139q12-3 22 1M86 128q10-4 22-1M86 134q10-4 22-1M86 140q10-4 22-1"/>
            <path class="b-libro-hoja b-libro-pasa" d="M80 124C90 118 104 118 115 122V146C104 142 90 142 80 148Z"/>
          </g>
          <g class="b-ala b-ala-izq"><path fill="url(#${g('a')})" d="M36 78C22 84 14 102 16 124C17 134 20 142 26 148C28 141 31 140 33 145C35 138 38 137 41 141C44 122 46 98 36 78Z"/><path class="b-ala-linea" d="M29 98Q24 114 27 132M36 102Q34 118 36 134"/></g>
          <g class="b-ala b-ala-der"><path fill="url(#${g('a')})" d="M124 78C138 84 146 102 144 124C143 134 140 142 134 148C132 141 129 140 127 145C125 138 122 137 119 141C116 122 114 98 124 78Z"/><path class="b-ala-linea" d="M131 98Q136 114 133 132M124 102Q126 118 124 134"/></g>
          <g class="b-brazo b-brazo-izq"><path fill="url(#${g('a')})" d="M46 92C38 76 28 62 20 50L8 56C14 72 24 88 36 100Z"/><g class="b-puno"><ellipse cx="12" cy="44" rx="10.5" ry="10"/><path class="b-puno-linea" d="M4.5 40q2.6-3.4 5.2 0M9.7 39q2.6-3.4 5.2 0M14.9 40q2.6-3.4 5.2 0"/></g></g>
          <g class="b-brazo b-brazo-der"><path fill="url(#${g('a')})" d="M114 92C122 76 132 62 140 50L152 56C146 72 136 88 124 100Z"/><g class="b-puno"><ellipse cx="148" cy="46" rx="10.5" ry="9.5"/><path class="b-pulgar" d="M141.5 39C140 30 143 24 147 24.5C151 25 151.5 31 150 39Z"/><path class="b-puno-linea" d="M147 45.5h9M147 50h8.5"/></g></g>
          <path class="b-cara" d="M80 50C90 38 118 36 128 58C136 78 122 98 98 98C90 98 84 96 80 92C76 96 70 98 62 98C38 98 24 78 32 58C42 36 70 38 80 50Z"/>
          <g class="b-ojos">
            <g class="b-ojo b-ojo-izq">
              <circle class="b-blanco" cx="60" cy="70" r="16"/>
              <g class="b-mira"><g class="b-ojeada"><circle fill="url(#${g('i')})" cx="60" cy="70" r="11"/><circle class="b-pupila" cx="60" cy="70" r="6.8"/><circle class="b-brillo" cx="64" cy="65.5" r="3.3"/><circle class="b-brillo" cx="56.5" cy="74" r="1.5"/></g></g>
              <circle class="b-parpado" cx="60" cy="70" r="16.8"/>
            </g>
            <g class="b-ojo b-ojo-der">
              <circle class="b-blanco" cx="100" cy="70" r="16"/>
              <g class="b-mira"><g class="b-ojeada"><circle fill="url(#${g('i')})" cx="100" cy="70" r="11"/><circle class="b-pupila" cx="100" cy="70" r="6.8"/><circle class="b-brillo" cx="104" cy="65.5" r="3.3"/><circle class="b-brillo" cx="96.5" cy="74" r="1.5"/></g></g>
              <circle class="b-parpado" cx="100" cy="70" r="16.8"/>
            </g>
            <path class="b-feliz" d="M46 74Q60 58 74 74M86 74Q100 58 114 74"/>
            <path class="b-guino" d="M86 71Q100 63 114 71M112 66.5l5.5-4.5M108 63.5l3-5.5"/>
          </g>
          <path class="b-ceja b-ceja-izq" d="M47 50Q59 44 71 49"/><path class="b-ceja b-ceja-der" d="M89 49Q101 44 113 50"/>
          <ellipse class="b-mejilla" cx="42" cy="88" rx="7" ry="4"/><ellipse class="b-mejilla" cx="118" cy="88" rx="7" ry="4"/>
          <g class="b-pico">
            <ellipse class="b-boca" cx="80" cy="93" rx="4.2" ry="3.8"/>
            <path class="b-pico-abajo" d="M76 89Q80 91 84 89Q82.5 94 80 96Q77.5 94 76 89Z"/>
            <path class="b-pico-arriba" d="M72 84Q80 79 88 84Q85 91 80 95Q75 91 72 84Z"/>
            <path class="b-pico-luz" d="M76 84.4Q80 82.4 84 84.4"/>
          </g>
          <g class="b-mono"><path d="M80 104L67 97Q64 104 67 111ZM80 104L93 97Q96 104 93 111Z"/><circle cx="80" cy="104" r="3.6"/></g>
          <g class="b-birrete"><g transform="rotate(-6 80 24)">
            <path class="b-birrete-base" d="M54 34Q80 22 106 34L105 43Q80 33 55 43Z"/>
            <path class="b-birrete-top" d="M80 8L126 22L80 36L34 22Z"/>
            <path class="b-birrete-luz" d="M37 21.5L80 8L123 21.5"/>
            <g class="b-borla"><path d="M80 22L117 27L117 41"/><path class="b-borla-fin" d="M113.6 40.5h6.8l1.6 9.5h-10z"/></g>
            <circle class="b-boton" cx="80" cy="22" r="2.6"/>
          </g></g>
        </g>
        <g class="b-foco"><circle class="b-foco-luz" cx="146" cy="16" r="15"/><path class="b-foco-rayos" d="M146-5v4M131 1l3 3M161 1l-3 3M126 16h4M162 16h4"/><path class="b-foco-vidrio" d="M146 5.5a8.5 8.5 0 0 0-5 15.4c1 .8 1.4 1.7 1.4 2.8h7.2c0-1.1.4-2 1.4-2.8A8.5 8.5 0 0 0 146 5.5z"/><rect class="b-foco-base" x="142.4" y="24.5" width="7.2" height="4.4" rx="1.4"/></g>
        <g class="b-destellos"><path d="${estrella(14, 46, 7)}"/><path d="${estrella(148, 58, 6)}"/><path d="${estrella(142, 128, 5)}"/><path d="${estrella(18, 124, 4.5)}"/></g>
        <path class="b-chispa" d="${estrella(128, 50, 6.5)}"/>
        <path class="b-corazon" d="M140 70c-3.4-4.6-10-1.8-8.6 3.4 1 3.6 5.6 6.4 8.6 8.6 3-2.2 7.6-5 8.6-8.6 1.4-5.2-5.2-8-8.6-3.4z"/>
      </g>
    </svg>`;
  }
  // estado: quieto | hola | feliz | animo | piensa | fiesta | lee · tam: xs | s | m | l
  function html(estado, tam, clase) {
    return `<span class="buho buho-${estado || 'quieto'} buho-${tam || 's'}${clase ? ' ' + clase : ''}" style="--buho:${TAM[tam] || TAM.s}px" aria-hidden="true">${svg()}</span>`;
  }

  const quieto = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

  // Los ojos siguen al dedo o al mouse. Si no hay movimiento por un rato, vuelven al centro.
  let px = null, py = null, pend = false, reloj = 0;
  function mirar() {
    pend = false;
    document.querySelectorAll('.buho').forEach((b) => {
      if (px == null) { b.style.removeProperty('--mx'); b.style.removeProperty('--my'); return; }
      const r = b.getBoundingClientRect(); if (!r.width) return;
      const dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height * 0.42), d = Math.hypot(dx, dy) || 1;
      const f = Math.min(1, d / 220);
      b.style.setProperty('--mx', (dx / d * 4.6 * f).toFixed(2) + 'px');
      b.style.setProperty('--my', (dy / d * 3.6 * f).toFixed(2) + 'px');
    });
  }
  function alMover(e) {
    px = e.clientX; py = e.clientY;
    if (!pend) { pend = true; requestAnimationFrame(mirar); }
    clearTimeout(reloj); reloj = setTimeout(() => { px = py = null; mirar(); }, 3500);
  }
  if (!quieto()) { addEventListener('pointermove', alMover, { passive: true }); addEventListener('pointerdown', alMover, { passive: true }); }

  // Lluvia de confeti desde un punto de la pantalla.
  const COLORES = ['--c1', '--c2', '--c3', '--c4', '--c5', '--c6', '--resaltador'];
  function capa(x, y, clase) {
    const c = document.createElement('div');
    c.className = clase; c.setAttribute('aria-hidden', 'true');
    c.style.left = (x == null ? innerWidth / 2 : x) + 'px';
    c.style.top = (y == null ? innerHeight * 0.35 : y) + 'px';
    return c;
  }
  function confeti(n, x, y) {
    if (quieto()) return;
    const cont = capa(x, y, 'confeti');
    let h = '';
    for (let i = 0; i < n; i++) {
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.25, v = 120 + Math.random() * 190;
      const dx = Math.round(Math.cos(ang) * v), dy = Math.round(Math.sin(ang) * v);
      const forma = i % 4 === 0 ? 'border-radius:50%;width:9px;height:9px;' : i % 4 === 1 ? 'width:6px;height:15px;' : '';
      h += `<i style="--dx:${dx}px;--dy:${dy}px;--r:${Math.round((Math.random() - 0.5) * 900)}deg;--d:${Math.round(Math.random() * 120)}ms;--c:var(${COLORES[i % COLORES.length]});${forma}"></i>`;
    }
    cont.innerHTML = h;
    document.body.appendChild(cont);
    setTimeout(() => cont.remove(), 1900);
  }
  // Estrellitas que salen alrededor de un elemento (la alternativa correcta, por ejemplo).
  function estrellas(el, n) {
    if (quieto() || !el) return;
    const r = el.getBoundingClientRect(), cont = capa(r.left + r.width / 2, r.top + r.height / 2, 'estrellas');
    let h = '';
    n = n || 9;
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2 + Math.random() * 0.5;
      const ex = Math.cos(ang) * (r.width / 2 + 14 + Math.random() * 26), ey = Math.sin(ang) * (r.height / 2 + 12 + Math.random() * 18);
      h += `<i style="--dx:${ex.toFixed(0)}px;--dy:${ey.toFixed(0)}px;--d:${Math.round(Math.random() * 140)}ms;--s:${(0.6 + Math.random() * 0.7).toFixed(2)}"><svg viewBox="0 0 20 20"><path d="${estrella(10, 10, 9)}"/></svg></i>`;
    }
    cont.innerHTML = h;
    document.body.appendChild(cont);
    setTimeout(() => cont.remove(), 1300);
  }

  // El globo del búho se escribe letra por letra mientras el búho «habla» (mueve el pico).
  function escribir(globo, buho) {
    if (!globo || quieto()) return;
    const f = globo.querySelector('.dice-f'), t = globo.querySelector('.dice-t');
    if (!f || !t) return;
    const txt = f.textContent;
    let i = 0;
    globo.classList.add('escribiendo'); if (buho) buho.classList.add('habla');
    const paso = () => {
      if (!globo.isConnected) return;
      i = Math.min(txt.length, i + 2);
      t.textContent = txt.slice(0, i);
      if (i < txt.length) setTimeout(paso, 28);
      else { globo.classList.remove('escribiendo'); if (buho) buho.classList.remove('habla'); t.textContent = ''; }
    };
    setTimeout(paso, 380);
  }

  // Los números (ejercicios resueltos, racha…) cuentan desde cero al entrar a la página.
  function contar(raiz) {
    if (quieto()) return;
    raiz.querySelectorAll('.num').forEach((el) => {
      const nodo = el.firstChild;
      if (!nodo || nodo.nodeType !== 3 || !/^\d+$/.test(nodo.nodeValue.trim())) return;
      const fin = +nodo.nodeValue.trim(); if (fin < 2) return;
      const t0 = performance.now(), dur = Math.min(900, 300 + fin * 12);
      const paso = (t) => {
        const x = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - x, 3);
        nodo.nodeValue = String(Math.round(fin * e));
        if (x < 1 && el.isConnected) requestAnimationFrame(paso);
      };
      nodo.nodeValue = '0'; requestAnimationFrame(paso);
    });
  }

  window.DocenteBuho = { html, confeti, estrellas, escribir, contar, mirar };
})();
