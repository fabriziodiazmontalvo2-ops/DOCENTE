/* DOCENTE UNCP — progreso del alumno.
   Se guarda al instante en el navegador y, cuando la página corre dentro de Claude con sesión
   iniciada, también en la cuenta del alumno (así el avance lo sigue del celular a la PC). */
(function () {
  'use strict';
  const CLAVE = 'docente-uncp-v1';
  const DIA = 86400000;
  const hoy = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const nDia = () => Math.floor(Date.now() / DIA);

  function nuevo() {
    return { v: 1, t: 0, perfil: { nombre: '', area: '', fecha: '', hoja: true }, diag: { hecho: false, cola: null, i: 0, res: {}, fecha: '' }, plan: { inicio: '', semanas: 14 }, ultimo: null, ritmo: {}, temas: {}, ej: {}, sim: [], dias: {} };
  }
  function sanear(d) {
    const b = nuevo();
    if (!d || typeof d !== 'object') return b;
    for (const k of Object.keys(b)) if (d[k] != null && typeof d[k] === typeof b[k]) b[k] = d[k];
    b.perfil = Object.assign(nuevo().perfil, b.perfil); b.diag = Object.assign(nuevo().diag, b.diag); b.plan = Object.assign(nuevo().plan, b.plan);
    if (!Array.isArray(b.sim)) b.sim = [];
    return b;
  }

  const E = {
    d: nuevo(),
    remoto: 'local',          // 'local' | 'conectando' | 'cuenta'
    alCambiar: null,
    _doc: null, _tLocal: 0, _tRemoto: 0, _escribiendo: false, _pendiente: false,

    cargar() {
      try { const s = localStorage.getItem(CLAVE); if (s) E.d = sanear(JSON.parse(s)); } catch (e) { /* sin almacenamiento local */ }
      E.conectar();
    },
    async conectar() {
      if (!window.claude || !window.claude.use) return;
      E.remoto = 'conectando';
      try {
        const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
        const id = user && (await user.id());
        if (!db || !id) { E.remoto = 'local'; E.alCambiar && E.alCambiar('sync'); return; }
        E._doc = db.collection('data/users/' + id).doc('progreso');
        const tope = new Promise((_, no) => setTimeout(() => no(new Error('tiempo')), 10000));
        const snap = await Promise.race([E._doc.get(), tope]);
        const r = snap && snap.exists ? snap.data() : null;
        if (r && r.json && (r.t || 0) > (E.d.t || 0)) {
          E.d = sanear(JSON.parse(r.json));
          try { localStorage.setItem(CLAVE, JSON.stringify(E.d)); } catch (e) { /* nada */ }
          E.remoto = 'cuenta'; E.alCambiar && E.alCambiar('remoto');
        } else {
          E.remoto = 'cuenta'; E.alCambiar && E.alCambiar('sync');
          if ((E.d.t || 0) > ((r && r.t) || 0)) E.subir();
        }
      } catch (e) { E.remoto = 'local'; E._doc = null; E.alCambiar && E.alCambiar('sync'); }
    },
    guardar() {
      E.d.t = Date.now();
      clearTimeout(E._tLocal);
      E._tLocal = setTimeout(() => { try { localStorage.setItem(CLAVE, JSON.stringify(E.d)); } catch (e) { /* nada */ } }, 250);
      if (E._doc) { clearTimeout(E._tRemoto); E._tRemoto = setTimeout(E.subir, 4000); }
    },
    async subir() {
      if (!E._doc) return;
      if (E._escribiendo) { E._pendiente = true; return; }
      E._escribiendo = true;
      try { await E._doc.set({ t: E.d.t, json: JSON.stringify(E.d) }); }
      catch (e) { /* se reintenta con el siguiente cambio */ }
      E._escribiendo = false;
      if (E._pendiente) { E._pendiente = false; E.subir(); }
    },
    reiniciar() { const p = E.d.perfil; E.d = nuevo(); E.d.perfil = p; E.d.plan.inicio = hoy(); E.guardar(); },

    // ── dominio por tema ──
    tema(id) { return E.d.temas[id] || (E.d.temas[id] = { m: null, n: 0, ok: 0, t: 0 }); },
    dominio(id) { const t = E.d.temas[id]; return t && t.m != null ? t.m : null; },
    marcar(id, clave, valor) { E.tema(id)[clave] = valor; E.guardar(); },

    // Registra una respuesta. ayuda = vio la solución antes de responder.
    registrar(ej, correcto, ayuda) {
      const T = E.tema(ej.tema), base = T.m == null ? 0.3 : T.m, nv = ej.nivel || 3;
      if (correcto && !ayuda) T.m = base + (1 - base) * ({ 1: 0.08, 2: 0.11, 3: 0.15, 4: 0.19, 5: 0.24, 6: 0.28 }[nv] || 0.15);
      else if (!correcto) T.m = base * (1 - ({ 1: 0.3, 2: 0.26, 3: 0.22, 4: 0.18, 5: 0.13, 6: 0.09 }[nv] || 0.2));
      else T.m = base;
      T.n++; if (correcto && !ayuda) T.ok++; T.t = Date.now();
      const prev = E.d.ej[ej.id], d = nDia();
      let caja;
      if (correcto && !ayuda) caja = prev ? Math.min((prev[3] || 0) + 1, 4) : 4;
      else caja = 0;
      const due = caja >= 4 ? 0 : d + [1, 3, 7, 16][caja];
      E.d.ej[ej.id] = [correcto ? (ayuda ? 2 : 1) : 0, (prev ? prev[1] : 0) + 1, d, caja, due, ej.tema];
      E.d.dias[hoy()] = (E.d.dias[hoy()] || 0) + 1;
      E.guardar();
    },
    intento(id) { return E.d.ej[id] || null; },
    pendientesRepaso() { const d = nDia(); return Object.keys(E.d.ej).filter((id) => { const e = E.d.ej[id]; return e[4] && e[4] <= d; }); },
    enRepaso() { return Object.keys(E.d.ej).filter((id) => E.d.ej[id][4] > 0).length; },

    racha() {
      let n = 0; const d = new Date();
      if (!E.d.dias[hoy()]) d.setDate(d.getDate() - 1);
      for (;;) {
        const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        if (!E.d.dias[k]) break; n++; d.setDate(d.getDate() - 1);
      }
      return n;
    },
    totales() {
      let n = 0, ok = 0;
      for (const id in E.d.temas) { n += E.d.temas[id].n || 0; ok += E.d.temas[id].ok || 0; }
      return { n, ok, hoy: E.d.dias[hoy()] || 0 };
    },
    hoy,
  };
  window.DocenteEstado = E;
})();
