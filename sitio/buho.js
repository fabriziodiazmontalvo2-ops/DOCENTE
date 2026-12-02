/* DOCENTE UNCP — el búho profe: mascota animada (SVG + CSS).
   Estados: quieto, hola (saluda con el ala), feliz (salta con ojos felices), animo (inclina la cabeza
   y da ánimo), piensa (mira arriba con un foquito encendido) y fiesta (salta con las alas arriba).
   Las animaciones de una sola vez (saludar, saltar) las activa la clase del contenedor #vista. */
(function () {
  'use strict';
  const TAM = { xs: 44, s: 64, m: 96, l: 136 };
  function svg() {
    return `<svg class="buho-svg" viewBox="0 0 120 132" focusable="false">
      <ellipse class="b-sombra" cx="60" cy="127" rx="28" ry="3.6"/>
      <g class="b-todo">
        <g class="b-foco"><circle class="b-foco-luz" cx="106" cy="20" r="13"/><path class="b-foco-vidrio" d="M106 9a8 8 0 0 0-4.8 14.4c1 .8 1.3 1.6 1.3 2.6h7c0-1 .3-1.8 1.3-2.6A8 8 0 0 0 106 9z"/><rect class="b-foco-base" x="102.5" y="27" width="7" height="4" rx="1.2"/></g>
        <g class="b-patas"><ellipse cx="47" cy="119" rx="8.5" ry="4.6"/><ellipse cx="73" cy="119" rx="8.5" ry="4.6"/></g>
        <path class="b-ala b-ala-izq" d="M27 62c-13 10-15 34-1 45 4-12 6-27 5-44z"/>
        <path class="b-ala b-ala-der" d="M93 62c13 10 15 34 1 45-4-12-6-27-5-44z"/>
        <path class="b-cuerpo" d="M60 24c25 0 40 19 40 46 0 29-17 49-40 49S20 99 20 70c0-27 15-46 40-46z"/>
        <ellipse class="b-panza" cx="60" cy="92" rx="23" ry="22"/>
        <path class="b-pluma" d="M50 86q4 4 8 0M62 86q4 4 8 0M56 98q4 4 8 0"/>
        <path class="b-cara" d="M60 41c14-7 33-1 33 15 0 15-16 21-33 15-17 6-33 0-33-15 0-16 19-22 33-15z"/>
        <g class="b-ojos">
          <circle class="b-blanco" cx="45" cy="56" r="11.5"/><circle class="b-blanco" cx="75" cy="56" r="11.5"/>
          <g class="b-pupilas"><circle cx="46" cy="57" r="5.6"/><circle cx="74" cy="57" r="5.6"/><circle class="b-brillo" cx="48" cy="54.6" r="1.9"/><circle class="b-brillo" cx="76" cy="54.6" r="1.9"/></g>
          <path class="b-feliz" d="M38 59q7-9 14 0M68 59q7-9 14 0"/>
          <g class="b-parpados"><rect x="33" y="44" width="24" height="24" rx="12"/><rect x="63" y="44" width="24" height="24" rx="12"/></g>
          <circle class="b-lente" cx="45" cy="56" r="13"/><circle class="b-lente" cx="75" cy="56" r="13"/><path class="b-lente" d="M58 55q2-2.6 4 0"/>
        </g>
        <path class="b-cejas" d="M35 44l13-4.5M85 44l-13-4.5"/>
        <ellipse class="b-mejilla" cx="33" cy="70" rx="5" ry="3"/><ellipse class="b-mejilla" cx="87" cy="70" rx="5" ry="3"/>
        <path class="b-pico" d="M55 66h10l-5 9z"/>
        <g class="b-birrete">
          <path class="b-birrete-base" d="M44 33v-7q16-6 32 0v7q-16-5-32 0z"/>
          <path class="b-birrete-top" d="M60 9l35 12-35 12-35-12z"/>
          <g class="b-borla"><path d="M60 21l27 5v12"/><circle cx="87" cy="40" r="3.2"/></g>
        </g>
      </g>
    </svg>`;
  }
  // estado: quieto | hola | feliz | animo | piensa | fiesta · tam: xs | s | m | l
  function html(estado, tam, clase) {
    return `<span class="buho buho-${estado || 'quieto'} buho-${tam || 's'}${clase ? ' ' + clase : ''}" style="--buho:${TAM[tam] || TAM.s}px" aria-hidden="true">${svg()}</span>`;
  }

  // Lluvia de confeti desde un punto de la pantalla (no hace nada si el sistema pide menos movimiento).
  function confeti(n, x, y) {
    try { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) { /* nada */ }
    const cont = document.createElement('div');
    cont.className = 'confeti'; cont.setAttribute('aria-hidden', 'true');
    cont.style.left = (x == null ? window.innerWidth / 2 : x) + 'px';
    cont.style.top = (y == null ? window.innerHeight * 0.35 : y) + 'px';
    const colores = ['--c1', '--c2', '--c3', '--c4', '--c5', '--c6', '--resaltador'];
    let h = '';
    for (let i = 0; i < n; i++) {
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.25, v = 120 + Math.random() * 190;
      const dx = Math.round(Math.cos(ang) * v), dy = Math.round(Math.sin(ang) * v);
      h += `<i style="--dx:${dx}px;--dy:${dy}px;--r:${Math.round((Math.random() - 0.5) * 900)}deg;--d:${Math.round(Math.random() * 120)}ms;--c:var(${colores[i % colores.length]});${i % 3 === 0 ? 'border-radius:50%;width:9px;height:9px;' : ''}"></i>`;
    }
    cont.innerHTML = h;
    document.body.appendChild(cont);
    setTimeout(() => cont.remove(), 1900);
  }

  window.DocenteBuho = { html, confeti };
})();
