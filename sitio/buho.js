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

  function svg() {
    const k = ++serie, g = (n) => `b${n}${k}`, u = (n) => `url(#${g(n)})`;
    const st = (v) => `style="stop-color:var(${v})"`;
    return `<svg class="buho-svg" viewBox="0 0 160 176" focusable="false">
      <defs>
        <radialGradient id="${g('c')}" cx="36%" cy="26%" r="82%"><stop offset="0" ${st('--b-cuerpo-luz')}/><stop offset=".52" ${st('--b-cuerpo')}/><stop offset="1" ${st('--b-cuerpo-sombra')}/></radialGradient>
        <radialGradient id="${g('b')}" cx="40%" cy="20%" r="90%"><stop offset="0" ${st('--b-cuerpo-luz')}/><stop offset=".45" ${st('--b-cuerpo')}/><stop offset="1" ${st('--b-cuerpo-sombra')}/></radialGradient>
        <linearGradient id="${g('a')}" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" ${st('--b-cuerpo-luz')}/><stop offset=".45" ${st('--b-ala')}/><stop offset="1" ${st('--b-cuerpo-sombra')}/></linearGradient>
        <radialGradient id="${g('m')}" gradientUnits="userSpaceOnUse" cx="80" cy="56" r="52"><stop offset="0" ${st('--b-cara-luz')}/><stop offset=".62" ${st('--b-cara')}/><stop offset="1" ${st('--b-cara-sombra')}/></radialGradient>
        <radialGradient id="${g('o')}" cx="42%" cy="38%" r="62%"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#fbf8f9"/><stop offset="1" stop-color="#e6dbe0"/></radialGradient>
        <radialGradient id="${g('i')}" cx="42%" cy="32%" r="70%"><stop offset="0" ${st('--b-iris-luz')}/><stop offset="1" ${st('--b-iris')}/></radialGradient>
        <radialGradient id="${g('p')}" cx="50%" cy="30%" r="72%"><stop offset="0" ${st('--b-panza-luz')}/><stop offset="1" ${st('--b-panza')}/></radialGradient>
        <linearGradient id="${g('q')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe066"/><stop offset=".55" stop-color="#ffb52e"/><stop offset="1" stop-color="#e98a12"/></linearGradient>
        <radialGradient id="${g('s')}"><stop offset="0" style="stop-color:var(--b-suelo)" stop-opacity=".55"/><stop offset=".6" style="stop-color:var(--b-suelo)" stop-opacity=".22"/><stop offset="1" style="stop-color:var(--b-suelo)" stop-opacity="0"/></radialGradient>
        <radialGradient id="${g('n')}" cx="50%" cy="0%" r="100%"><stop offset="0" stop-color="#2a0010" stop-opacity=".42"/><stop offset="1" stop-color="#2a0010" stop-opacity="0"/></radialGradient>
        <radialGradient id="${g('r')}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#3a0014" stop-opacity=".05"/><stop offset="1" stop-color="#3a0014" stop-opacity=".34"/></radialGradient>
        <radialGradient id="${g('l')}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <radialGradient id="${g('h')}" cx="50%" cy="50%" r="50%"><stop offset=".35" stop-color="#ff2a3d" stop-opacity=".4"/><stop offset="1" stop-color="#ff2a3d" stop-opacity="0"/></radialGradient>
        <linearGradient id="${g('k')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8384b"/><stop offset="1" stop-color="#a8162b"/></linearGradient>
        <radialGradient id="${g('t')}" cx="38%" cy="24%" r="85%"><stop offset="0" stop-color="#ff6a6a"/><stop offset=".5" stop-color="#e01b2a"/><stop offset="1" stop-color="#8e0a16"/></radialGradient>
        <linearGradient id="${g('d')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2a8"/><stop offset=".45" stop-color="#f6c33c"/><stop offset="1" stop-color="#c58612"/></linearGradient>
        <linearGradient id="${g('z')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#f1edf1"/><stop offset="1" stop-color="#cfc7cf"/></linearGradient>
        <linearGradient id="${g('w')}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(--b-mochila-sombra)"/><stop offset=".5" style="stop-color:var(--b-mochila)"/><stop offset="1" style="stop-color:var(--b-mochila-sombra)"/></linearGradient>
        <pattern id="${g('y')}" patternUnits="userSpaceOnUse" width="20" height="9"><rect width="20" height="9" style="fill:var(--b-raya-2)"/><rect width="20" height="4.5" style="fill:var(--b-raya)"/></pattern>
        <clipPath id="${g('x')}"><path d="M51 92C44 108 42 128 46 142C57 151 103 151 114 142C118 128 116 108 109 92Z"/></clipPath>
      </defs>
      <ellipse class="b-sombra" fill="${u('s')}" cx="80" cy="170" rx="46" ry="7"/>
      <g class="b-todo">
        <g class="b-aura"><ellipse class="b-aura-luz" fill="${u('h')}" cx="80" cy="92" rx="88" ry="94"/>
          <g class="b-rayo"><path d="M2 70l12 6-7 4 12 8-5 3 9 6"/><path d="M2 70l12 6-7 4 12 8-5 3 9 6"/></g>
          <g class="b-rayo"><path d="M4 128l12-6-3 8 12-5-1 7 9-4"/><path d="M4 128l12-6-3 8 12-5-1 7 9-4"/></g>
          <g class="b-rayo"><path d="M158 66l-12 7 7 3-12 8 5 3-9 7"/><path d="M158 66l-12 7 7 3-12 8 5 3-9 7"/></g>
          <g class="b-rayo"><path d="M157 126l-12-5 4 8-12-4 2 7-9-3"/><path d="M157 126l-12-5 4 8-12-4 2 7-9-3"/></g>
          <g class="b-rayo"><path d="M18 2l6 10-6 1 7 10-5 1 6 8"/><path d="M18 2l6 10-6 1 7 10-5 1 6 8"/></g>
          <g class="b-rayo"><path d="M143 0l-6 10 6 1-7 10 5 1-6 8"/><path d="M143 0l-6 10 6 1-7 10 5 1-6 8"/></g>
          <g class="b-rayo"><path d="M14 166l9-10 1 6 9-9 1 6 7-6"/><path d="M14 166l9-10 1 6 9-9 1 6 7-6"/></g>
          <g class="b-rayo"><path d="M146 166l-9-10-1 6-9-9-1 6-7-6"/><path d="M146 166l-9-10-1 6-9-9-1 6-7-6"/></g>
        </g>
        <g class="b-capa"><path fill="${u('k')}" d="M46 96C32 120 22 144 12 166C34 158 56 170 80 164C104 170 126 158 148 166C138 144 128 120 114 96Z"/><path class="b-capa-pliegue" d="M40 154Q45 136 52 120M120 154Q115 136 108 120M80 160V142"/></g>
        <g class="b-mochila"><path fill="${u('w')}" d="M31 100Q31 91 41 91H119Q129 91 129 100V139Q129 149 119 149H41Q31 149 31 139Z"/><path class="b-mochila-franja" d="M31 110H129M31 120H129M31 130H129"/><rect class="b-mochila-bolsillo" x="25" y="114" width="12" height="28" rx="5.5"/><rect class="b-mochila-bolsillo" x="123" y="114" width="12" height="28" rx="5.5"/></g>
        <g class="b-piernas"><rect x="59.5" y="136" width="14" height="27" rx="6.5" fill="${u('a')}"/><rect x="86.5" y="136" width="14" height="27" rx="6.5" fill="${u('a')}"/></g>
        <g class="b-patas"><circle cx="59.5" cy="163.5" r="4.6"/><circle cx="66.5" cy="165.5" r="4.6"/><circle cx="73.5" cy="163.5" r="4.6"/><circle cx="86.5" cy="163.5" r="4.6"/><circle cx="93.5" cy="165.5" r="4.6"/><circle cx="100.5" cy="163.5" r="4.6"/></g>
        <g class="b-zapatillas">
          <g class="b-zapa b-zapa-izq"><path fill="${u('z')}" class="b-zapa-cuerpo" d="M39 167C38 156 47 149 58 149C68 149 77 154 78 167Z"/><path class="b-zapa-punta" d="M39 167C39 160 44 156.5 50.5 156.5C56 156.5 58.5 161 58.5 167Z"/><path class="b-zapa-acento" d="M60 157Q69 154.5 75 162"/><path class="b-zapa-cordon" d="M55 152.5h10M56 156.5h9"/><rect class="b-zapa-suela" x="37" y="164" width="43" height="7" rx="3.5"/></g>
          <g class="b-zapa b-zapa-der"><path fill="${u('z')}" class="b-zapa-cuerpo" d="M121 167C122 156 113 149 102 149C92 149 83 154 82 167Z"/><path class="b-zapa-punta" d="M121 167C121 160 116 156.5 109.5 156.5C104 156.5 101.5 161 101.5 167Z"/><path class="b-zapa-acento" d="M100 157Q91 154.5 85 162"/><path class="b-zapa-cordon" d="M95 152.5h10M95 156.5h9"/><rect class="b-zapa-suela" x="80" y="164" width="43" height="7" rx="3.5"/></g>
        </g>
        <g class="b-giro">
          <path class="b-cuerpo" fill="${u('b')}" d="M51 92C44 108 42 128 46 142C57 151 103 151 114 142C118 128 116 108 109 92Z"/>
          <g clip-path="${u('x')}">
            <g class="b-panza"><ellipse fill="${u('p')}" cx="80" cy="126" rx="26" ry="22"/><path class="b-pluma" d="M64 114q4 4 8 0M76 114q4 4 8 0M88 114q4 4 8 0M58 124q4 4 8 0M70 124q4 4 8 0M82 124q4 4 8 0M94 124q4 4 8 0M64 134q4 4 8 0M76 134q4 4 8 0M88 134q4 4 8 0"/></g>
            <g class="b-polera"><rect fill="${u('y')}" x="38" y="88" width="84" height="66"/><path class="b-polera-cuello" d="M64 101Q80 112 96 101"/></g>
            <g class="b-traje"><rect fill="${u('t')}" x="38" y="88" width="84" height="66"/><path class="b-traje-placa" d="M57 108Q80 119 103 108M59 121Q80 130 101 121"/><path fill="${u('d')}" class="b-cinto" d="M38 132Q80 144 122 132V141Q80 153 38 141Z"/><path fill="${u('d')}" class="b-hebilla" d="M72 135h16l-2 11h-12z"/></g>
            <rect fill="${u('r')}" x="38" y="88" width="84" height="66"/>
            <ellipse fill="${u('n')}" cx="80" cy="96" rx="46" ry="15"/>
          </g>
          <g class="b-emblema"><circle fill="${u('d')}" cx="80" cy="118" r="11.5"/><path d="M83.5 108L73 120H80L76 129L88 116H81Z"/></g>
          <g class="b-tirantes"><path d="M57 96Q53 116 56 142M103 96Q107 116 104 142"/><rect x="50.5" y="116" width="9" height="6" rx="1.8"/><rect x="100.5" y="116" width="9" height="6" rx="1.8"/></g>
          <g class="b-libro" transform="translate(0 -9)">
            <path class="b-libro-tapa" d="M40 121Q60 115 80 123Q100 115 120 121V151Q100 145 80 153Q60 145 40 151Z"/>
            <path class="b-libro-hoja" d="M80 126C70 120 56 120 45 124V148C56 144 70 144 80 150Z"/>
            <path class="b-libro-hoja" d="M80 126C90 120 104 120 115 124V148C104 144 90 144 80 150Z"/>
            <path class="b-libro-linea" d="M52 129q12-3 22 1M52 135q12-3 22 1M52 141q12-3 22 1M86 130q10-4 22-1M86 136q10-4 22-1M86 142q10-4 22-1"/>
            <path class="b-libro-hoja b-libro-pasa" d="M80 126C90 120 104 120 115 124V148C104 144 90 144 80 150Z"/>
          </g>
          <g class="b-ala b-ala-izq"><path class="b-ala-sombra" d="M55 99C44 104 38 118 38 133C38 141 46 144 50 137C53 127 56 116 61 107Z"/><path fill="${u('a')}" d="M52 96C41 101 34 115 34 130C34 138.5 42.5 141.5 47 134C50 124 53 113 58 104Z"/><path class="b-manga" fill="${u('y')}" d="M52 96C44.5 100 39.5 107 37 116Q43.5 120.5 50.5 118C52.5 112.5 54.5 108 58 104Z"/><path class="b-ala-linea" d="M41 118Q38 126 38.5 133M46.5 114Q44 122 44.5 130"/></g>
          <g class="b-ala b-ala-der"><path class="b-ala-sombra" d="M105 99C116 104 122 118 122 133C122 141 114 144 110 137C107 127 104 116 99 107Z"/><path fill="${u('a')}" d="M108 96C119 101 126 115 126 130C126 138.5 117.5 141.5 113 134C110 124 107 113 102 104Z"/><path class="b-manga" fill="${u('y')}" d="M108 96C115.5 100 120.5 107 123 116Q116.5 120.5 109.5 118C107.5 112.5 105.5 108 102 104Z"/><path class="b-ala-linea" d="M119 118Q122 126 121.5 133M113.5 114Q116 122 115.5 130"/></g>
          <g transform="translate(80 7) scale(.87) translate(-80 -7)"><g class="b-cabeza">
            <path class="b-oreja b-oreja-izq" fill="${u('c')}" d="M48 30C38 24 30 16 25 6C24 18 22 30 19 42Z"/>
            <path class="b-oreja b-oreja-der" fill="${u('c')}" d="M112 30C122 24 130 16 135 6C136 18 138 30 141 42Z"/>
            <path class="b-cara-forma" fill="${u('c')}" d="M80 25C64 25 44 20 26 9C27 22 23 33 20 45C14 72 20 98 40 108C52 114 66 116 80 116C94 116 108 114 120 108C140 98 146 72 140 45C137 33 133 22 134 9C116 20 96 25 80 25Z"/>
            <path class="b-oreja-dentro" d="M29 16C33 24 39 29 46 32L31 40C32 32 31 24 29 16ZM131 16C127 24 121 29 114 32L129 40C128 32 129 24 131 16Z"/>
            <path class="b-frente" d="M70 30l5 4.5 5-4.5 5 4.5 5-4.5"/>
            <ellipse class="b-luz" fill="${u('l')}" cx="54" cy="36" rx="22" ry="10" transform="rotate(-14 54 36)"/>
            <g class="b-mascara-sombra"><circle cx="57" cy="70.5" r="27.5"/><circle cx="103" cy="70.5" r="27.5"/></g>
            <g class="b-mascara" fill="${u('m')}"><circle cx="57" cy="68" r="27.5"/><circle cx="103" cy="68" r="27.5"/></g>
            <g class="b-ojos">
              <g class="b-ojo b-ojo-izq">
                <circle class="b-blanco" fill="${u('o')}" cx="57" cy="68" r="19.5"/>
                <g class="b-mira"><g class="b-ojeada"><circle fill="${u('i')}" cx="59.5" cy="69.5" r="12"/><circle class="b-pupila" cx="59.5" cy="69.5" r="7.4"/><ellipse class="b-brillo" cx="64.5" cy="64" rx="4.2" ry="3.8"/><circle class="b-brillo" cx="55" cy="74.5" r="1.9"/></g></g>
                <path class="b-ojo-sombra" d="M37.6 66.5A19.5 19.5 0 0 1 76.4 66.5Q57 55 37.6 66.5Z"/>
                <circle class="b-parpado" cx="57" cy="68" r="20.3"/>
              </g>
              <g class="b-ojo b-ojo-der">
                <circle class="b-blanco" fill="${u('o')}" cx="103" cy="68" r="19.5"/>
                <g class="b-mira"><g class="b-ojeada"><circle fill="${u('i')}" cx="100.5" cy="69.5" r="12"/><circle class="b-pupila" cx="100.5" cy="69.5" r="7.4"/><ellipse class="b-brillo" cx="105.5" cy="64" rx="4.2" ry="3.8"/><circle class="b-brillo" cx="96" cy="74.5" r="1.9"/></g></g>
                <path class="b-ojo-sombra" d="M83.6 66.5A19.5 19.5 0 0 1 122.4 66.5Q103 55 83.6 66.5Z"/>
                <circle class="b-parpado" cx="103" cy="68" r="20.3"/>
              </g>
              <path class="b-feliz" d="M42 72Q57 56 72 72M88 72Q103 56 118 72"/>
              <g class="b-guino"><path d="M88 71Q103 59 118 71M116 66.5l5-4.5M112 62.5l2.5-5.5"/></g>
            </g>
            <path class="b-ceja b-ceja-izq" d="M42 41Q56 33 70 39"/><path class="b-ceja b-ceja-der" d="M90 39Q104 33 118 41"/>
            <ellipse class="b-mejilla" cx="33" cy="90" rx="7.5" ry="4.4"/><ellipse class="b-mejilla" cx="127" cy="90" rx="7.5" ry="4.4"/>
            <g class="b-pico">
              <ellipse class="b-pico-sombra" cx="80.5" cy="96" rx="6" ry="2.6"/>
              <ellipse class="b-boca" cx="80" cy="96" rx="4.4" ry="4"/>
              <path class="b-pico-abajo" d="M75.5 90Q80 92.5 84.5 90Q83 95.5 80 98Q77 95.5 75.5 90Z"/>
              <path class="b-pico-arriba" fill="${u('q')}" d="M72.5 83Q80 77.5 87.5 83Q85.5 91 80 97Q74.5 91 72.5 83Z"/>
              <path class="b-pico-luz" d="M76 83.2Q80 81 84 83.2"/>
            </g>
            <g class="b-birrete"><g transform="rotate(-6 80 24)">
              <path class="b-birrete-base" d="M56 33Q80 22 104 33L103 42Q80 32 57 42Z"/>
              <path class="b-birrete-top" d="M80 8L124 21L80 35L36 21Z"/>
              <path class="b-birrete-luz" d="M39 20.5L80 8L121 20.5"/>
              <g class="b-borla"><path d="M80 21L115 26L115 40"/><path class="b-borla-fin" d="M111.6 39.5h6.8l1.6 9.5h-10z"/></g>
              <circle class="b-boton" cx="80" cy="21" r="2.6"/>
            </g></g>
          </g></g>
          <g class="b-mono"><path d="M80 105L67 98Q64 105 67 112ZM80 105L93 98Q96 105 93 112Z"/><circle cx="80" cy="105" r="3.6"/></g>
          <g class="b-brazo b-brazo-izq"><path fill="${u('a')}" d="M58 97C48 95 38 93 30 89L25 101C35 106 47 110 58 110Z"/><path class="b-manga" fill="${u('y')}" d="M58 97C52 96.5 47 95.5 42.5 94L39 106C45 108 51.5 109.5 58 110Z"/><g class="b-puno"><path class="b-pulgar" fill="${u('a')}" d="M16.5 88C15 77 18.5 70.5 23 71C27.5 71.5 28.5 78 27 88Z"/><ellipse fill="${u('a')}" cx="22" cy="95" rx="11.5" ry="12"/><path class="b-puno-linea" d="M15 92.5h11M15.5 97.5h10.5M16.5 102.5h9"/></g></g>
          <g class="b-brazo b-brazo-der"><path fill="${u('a')}" d="M102 98C114 95 125 88 133 79L143 88C134 100 118 109 104 111Z"/><path class="b-manga" fill="${u('y')}" d="M102 98C107.5 97 112.5 95 117.5 92.5L123 103C117 106.5 110.5 109 104 111Z"/><g class="b-puno"><ellipse fill="${u('a')}" cx="141" cy="78" rx="12" ry="11.5"/><path class="b-puno-linea" d="M131.5 74q2.8-3.6 5.6 0M137.1 73q2.8-3.6 5.6 0M142.7 73q2.8-3.6 5.6 0M148.3 74.5q2.2-3 4.4 0"/></g></g>
        </g>
        <g class="b-foco"><circle class="b-foco-luz" cx="148" cy="10" r="15"/><path class="b-foco-rayos" d="M148-11v4M133-5l3 3M163-5l-3 3M128 10h4M164 10h4"/><path class="b-foco-vidrio" d="M148-.5a8.5 8.5 0 0 0-5 15.4c1 .8 1.4 1.7 1.4 2.8h7.2c0-1.1.4-2 1.4-2.8A8.5 8.5 0 0 0 148-.5z"/><rect class="b-foco-base" x="144.4" y="18.5" width="7.2" height="4.4" rx="1.4"/></g>
        <g class="b-destellos"><path d="${estrella(10, 52, 7)}"/><path d="${estrella(152, 60, 6)}"/><path d="${estrella(146, 134, 5)}"/><path d="${estrella(14, 132, 4.5)}"/></g>
        <path class="b-chispa" d="${estrella(126, 36, 6.5)}"/>
        <path class="b-corazon" d="M144 84c-3.4-4.6-10-1.8-8.6 3.4 1 3.6 5.6 6.4 8.6 8.6 3-2.2 7.6-5 8.6-8.6 1.4-5.2-5.2-8-8.6-3.4z"/>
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

  // Tocar un búho: salta, da una vuelta y suelta estrellitas (el de Hoy tiene sus propios trucos).
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('.buho');
    if (!b || quieto() || b.closest('.buho-btn')) return;
    b.classList.remove('b-toque'); void b.getBoundingClientRect(); b.classList.add('b-toque');
    estrellas(b, 7);
    clearTimeout(b._toque); b._toque = setTimeout(() => b.classList.remove('b-toque'), 1250);
  });

  // Sorpresas: cada tanto, uno de los búhos que se ven hace algo por su cuenta (salta, saluda, gira, mira o se estira).
  const SORPRESAS = ['salta', 'saluda', 'gira', 'mira', 'estira', 'mira'];
  function sorpresa() {
    setTimeout(sorpresa, 6500 + Math.random() * 5500);
    if (document.hidden || quieto()) return;
    const vistos = Array.from(document.querySelectorAll('.buho')).filter((b) => {
      const r = b.getBoundingClientRect();
      return r.width > 40 && r.bottom > 0 && r.top < innerHeight && !b.dataset.s && !b.classList.contains('b-toque') && !b.closest('#portada');
    });
    if (!vistos.length) return;
    const b = vistos[Math.floor(Math.random() * vistos.length)];
    b.dataset.s = SORPRESAS[Math.floor(Math.random() * SORPRESAS.length)];
    setTimeout(() => { delete b.dataset.s; }, 1800);
  }
  setTimeout(sorpresa, 4500);

  window.DocenteBuho = { html, confeti, estrellas, escribir, contar, mirar };
})();
