// ==========================================
// HISTORIAL DE SESIONES
// ==========================================
const Historial = {
  _escapar(valor) {
    return String(valor)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  },

  render() {
    const container = document.getElementById("historialContainer");
    if (!container) return;

    const sesiones = STATE.historialEntrenos
      .map((sesion, indice) => ({ sesion, indice }))
      .sort((a, b) => new Date(b.sesion.fecha) - new Date(a.sesion.fecha));
    const totalVolumen = sesiones.reduce(
      (total, { sesion }) => total + this._volumenSesion(sesion),
      0,
    );
    const ultima = sesiones[0]?.sesion;
    const ultimaFecha = ultima ? UI.formatearFecha(ultima.fecha) : "--";

    container.innerHTML = `
      <section class="history-page-header">
        <div><span class="history-page-kicker">ENTRENAMIENTOS</span><h1>Tu historial</h1><p>Cada sesión cuenta para construir tu progreso.</p></div>
        <i class="fa-solid fa-clock-rotate-left history-page-icon"></i>
      </section>
      <section class="card history-summary-card">
        <div class="card-title">Resumen acumulado</div>
        <div class="dash-grid">
          <div class="dash-stat"><div class="num primary">${sesiones.length}</div><div class="label">Sesiones</div></div>
          <div class="dash-stat"><div class="num green">${Math.round(totalVolumen).toLocaleString("es-ES")}</div><div class="label">Volumen total (kg)</div></div>
          <div class="dash-stat"><div class="num orange">${ultimaFecha}</div><div class="label">Última sesión</div></div>
        </div>
      </section>
      <section class="card history-list-card">
        <div class="history-list-heading"><div><span class="history-page-kicker">REGISTRO MANUAL</span><h2>Rellenar o editar una rutina</h2></div></div>
        <p style="font-size:12px;color:var(--text-secondary);margin:0 0 12px;">Elige una fecha y un día para revisar todos sus ejercicios y guardar los que hiciste.</p>
        <button type="button" class="btn btn-primary btn-block" onclick="Historial.abrirEditorSesion(fechaJuevesAnterior(), 'jueves')"><i class="fa-solid fa-pen-to-square"></i> Elegir un día para editar</button>
      </section>
      <section class="card history-list-card">
        <div class="history-list-heading"><div><span class="history-page-kicker">REGISTRO</span><h2>Sesiones guardadas</h2></div><span class="history-list-count">${sesiones.length}</span></div>
        <div id="historialSesiones" class="history-timeline">
          ${sesiones.length ? sesiones.map(({ sesion, indice }) => this._renderSesion(sesion, indice)).join("") : '<div class="agenda-empty">Todavía no hay entrenamientos registrados.</div>'}
        </div>
      </section>
    `;
  },

  abrirEditorSesion(fecha = fechaJuevesAnterior(), dia = "jueves", variante = obtenerVarianteRutinaSeleccionada(dia, fecha)) {
    const sesion = STATE.historialEntrenos.find((item) => item.fecha === fecha && item.dia === dia);
    if (["A", "B"].includes(sesion?.varianteRutina)) variante = sesion.varianteRutina;
    const ejerciciosRutina = this._ejerciciosEditor(dia, fecha, variante);
    const filas = ejerciciosRutina.map((ejercicio) => this._filaEditorSesion(ejercicio, sesion, dia === "jueves" && fecha === fechaJuevesAnterior()));
    const idsRutina = new Set(ejerciciosRutina.map((ejercicio) => ejercicio.id));
    (sesion?.ejercicios || []).filter((ejercicio) => ejercicio.tipo !== "caminata" && !idsRutina.has(ejercicio.exerciseId)).forEach((ejercicio) => {
      filas.push(this._filaEditorSesion(ejercicio, sesion, false));
    });
    const variantes = ROUTINES_B[dia]
      ? `<label>Rutina<select class="input" id="historySessionVariant"><option value="A" ${variante === "A" ? "selected" : ""}>A</option><option value="B" ${variante === "B" ? "selected" : ""}>B</option></select></label>`
      : "";

    Modal.abrir(`
      <h3>Rellenar o editar rutina</h3>
      <p style="font-size:12px;color:var(--text-secondary);margin:8px 0 12px;">Marca cada ejercicio que hiciste. Puedes cambiar el día, la fecha, los ejercicios, los pesos y las repeticiones.</p>
      <form id="historySessionEditForm" novalidate>
        <div class="history-edit-series">
          <label>Fecha<input class="input" type="date" id="historySessionDate" value="${this._escapar(fecha)}" max="${UI.getHoy()}" required></label>
          <label>Día<select class="input" id="historySessionDay">${Object.entries(CONFIG.NOMBRES_DIAS).map(([key, nombre]) => `<option value="${key}" ${dia === key ? "selected" : ""}>${this._escapar(nombre)}</option>`).join("")}</select></label>
          ${variantes}
        </div>
        <datalist id="historyExerciseNames">${getExerciseDatabase().map((ejercicio) => `<option value="${this._escapar(ejercicio.nombre)}"></option>`).join("")}</datalist>
        <div id="historySessionExerciseRows" class="history-edit-series" style="margin-top:12px;max-height:48vh;overflow:auto;">
          ${filas.length ? filas.join("") : '<p class="history-empty-session">Este día no tiene ejercicios de rutina. Puedes añadir uno manualmente.</p>'}
        </div>
        <button type="button" class="btn btn-ghost btn-block" id="historySessionAddExercise" style="margin-top:8px;">+ Añadir ejercicio</button>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px;">
          <button type="button" class="btn btn-ghost" data-session-cancel>Cancelar</button>
          <button type="submit" class="btn btn-primary">Guardar sesión</button>
        </div>
      </form>
    `);

    const contenido = document.getElementById("modalGlobalContent");
    const recargar = () => this.abrirEditorSesion(
      contenido.querySelector("#historySessionDate").value,
      contenido.querySelector("#historySessionDay").value,
      contenido.querySelector("#historySessionVariant")?.value || obtenerVarianteRutinaSeleccionada(contenido.querySelector("#historySessionDay").value, contenido.querySelector("#historySessionDate").value),
    );
    contenido.querySelector("#historySessionDate").addEventListener("change", recargar);
    contenido.querySelector("#historySessionDay").addEventListener("change", recargar);
    contenido.querySelector("#historySessionVariant")?.addEventListener("change", recargar);
    contenido.querySelector("[data-session-cancel]").addEventListener("click", () => Modal.cerrar());
    contenido.querySelector("#historySessionAddExercise").addEventListener("click", () => {
      contenido.querySelector("#historySessionExerciseRows").insertAdjacentHTML("beforeend", this._filaEditorSesion({ nombre: "", series: 3, reps: "" }, null, false, true));
    });
    contenido.querySelector("#historySessionEditForm").addEventListener("submit", (event) => {
      event.preventDefault();
      this._guardarSesionEditor();
    });
  },

  _ejerciciosEditor(dia, fecha, variante) {
    let asignados = getRutinaDelDia(dia, fecha);
    if (variante === "A" && ROUTINES[dia]) asignados = ROUTINES[dia];
    if (variante === "B" && ROUTINES_B[dia]) asignados = ROUTINES_B[dia];
    const base = getExerciseDatabase();
    return asignados.map(([id, series, reps]) => {
      const ejercicio = base.find((item) => item.id === id);
      return ejercicio ? { ...ejercicio, series, reps: String(reps), dia } : null;
    }).filter(Boolean);
  },

  _filaEditorSesion(ejercicio, sesion, preseleccionarTriceps, ejercicioNuevo = false) {
    const ejercicioId = ejercicio.id || ejercicio.exerciseId;
    const registro = (sesion?.ejercicios || []).find((item) =>
      (ejercicioId && item.exerciseId === ejercicioId) || item.nombre === ejercicio.nombre,
    );
    const esTriceps = String(ejercicio.grupo || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes("triceps");
    const marcado = Boolean(registro) || (preseleccionarTriceps && esTriceps && !registro);
    const reps = registro ? parseReps(registro.reps) : null;
    const valoresReps = reps?.valid ? reps.series.join(",") : (preseleccionarTriceps && esTriceps ? "12,12,12" : "");
    let pesos = registro ? obtenerPesosSeries(registro, reps?.series || []) : [];
    if (ejercicioId === "press-banca-barra" && pesos.length) {
      const barraIncluida = Number(registro?.pesoBarraIncluidaKg);
      const pesoBarra = Number.isFinite(barraIncluida) && barraIncluida >= 0
        ? barraIncluida
        : obtenerPesoBarraPressBanca();
      pesos = pesos.map((peso) => Math.max(0, Number(peso) - pesoBarra));
    }
    const valoresPesos = pesos.length
      ? pesos.join(",")
      : preseleccionarTriceps && esTriceps ? "22.5,22.5,22.5" : "";
    const nombre = ejercicio.nombre || "";
    const sugeridos = Number(ejercicio.series) || 3;
    return `<div class="history-edit-series-row" data-session-exercise>
      <label style="grid-column:1/-1;display:flex;align-items:center;gap:8px;"><input type="checkbox" data-session-include ${marcado ? "checked" : ""}><span>Incluir este ejercicio</span></label>
      <label style="grid-column:1/-1;">Ejercicio<input class="input" list="historyExerciseNames" data-session-name value="${this._escapar(nombre)}" placeholder="Busca o escribe un ejercicio" ${ejercicioNuevo ? "required" : ""}></label>
      <label>${ejercicioId === "press-banca-barra" ? "Discos (kg)" : "Peso por serie (kg)"}<input class="input" type="text" inputmode="decimal" data-session-weights value="${this._escapar(valoresPesos.replaceAll(",", ";"))}" placeholder="Ej.: ${ejercicioId === "press-banca-barra" ? "10" : "22,5"}"></label>
      <label>Repeticiones por serie<input class="input" type="text" inputmode="numeric" data-session-reps value="${this._escapar(valoresReps)}" placeholder="Ej.: 12,12,12"></label>
      <small style="grid-column:1/-1;color:var(--text-muted);">Rutina: ${sugeridos} series. Repeticiones separadas por comas; varios pesos, por punto y coma.${ejercicioId === "press-banca-barra" ? ` Se suman ${obtenerPesoBarraPressBanca()} kg de barra.` : ""}</small>
    </div>`;
  },

  _guardarSesionEditor() {
    const contenido = document.getElementById("modalGlobalContent");
    const fecha = contenido.querySelector("#historySessionDate").value;
    const dia = contenido.querySelector("#historySessionDay").value;
    if (!fecha || fecha > UI.getHoy() || !Object.prototype.hasOwnProperty.call(CONFIG.NOMBRES_DIAS, dia)) {
      UI.toast("Revisa la fecha y el día de la sesión", "error");
      return;
    }
    const ejercicios = [];
    let error = false;
    contenido.querySelectorAll("[data-session-exercise]").forEach((fila) => {
      if (!fila.querySelector("[data-session-include]").checked) return;
      const nombre = fila.querySelector("[data-session-name]").value.trim();
      const repText = fila.querySelector("[data-session-reps]").value.trim();
      const weightText = fila.querySelector("[data-session-weights]").value.trim();
      const reps = repText.split(",").map((value) => Number(value.trim()));
      const listaPesos = weightText.includes(";")
        ? weightText.split(";")
        : /^\d+(?:[.,]\d+)?$/.test(weightText) ? [weightText] : weightText.split(",");
      const weights = listaPesos.map((value) => Number(value.trim().replace(",", ".")));
      const itemBase = getExerciseDatabase().find((item) => item.nombre.toLowerCase() === nombre.toLowerCase());
      if (!nombre || !repText || !weightText || !reps.length || reps.some((value) => !Number.isInteger(value) || value < 1 || value > 100) || weights.some((value) => !Number.isFinite(value) || value < 0 || value > 500) || (weights.length !== 1 && weights.length !== reps.length)) {
        error = true;
        return;
      }
      const cargas = weights.length === 1 && reps.length > 1 ? reps.map(() => weights[0]) : weights;
      const tipoCarga = itemBase?.tipoCarga || null;
      const nombreEsPressBanca = itemBase?.id === "press-banca-barra" || nombre.toLowerCase() === "press banca con barra";
      const cargasTotales = nombreEsPressBanca ? cargas.map((peso) => peso + obtenerPesoBarraPressBanca()) : cargas;
      ejercicios.push({
        exerciseId: itemBase?.id || null,
        nombre,
        peso: cargasTotales[cargasTotales.length - 1],
        pesos: cargasTotales,
        reps: reps.join(","),
        series: reps.length,
        repsTotales: reps.reduce((total, value) => total + value, 0),
        unidad: "reps",
        tipoCarga,
        tipo: tipoCarga || "manual",
        ...(nombreEsPressBanca ? { pesoBarraIncluidaKg: obtenerPesoBarraPressBanca() } : {}),
        timestamp: Date.now(),
      });
    });
    if (error || !ejercicios.length) {
      UI.toast("Completa para cada ejercicio el peso y las repeticiones de sus series", "error");
      return;
    }
    const anterior = STATE.historialEntrenos;
    const copia = JSON.parse(JSON.stringify(anterior));
    let sesion = STATE.historialEntrenos.find((item) => item.fecha === fecha && item.dia === dia);
    if (!sesion) {
      sesion = { fecha, dia, tipo: getResumenRutinaDelDia(dia, fecha), ejercicios: [] };
      STATE.historialEntrenos.push(sesion);
    }
    const ejerciciosConOrden = ejercicios.map((ejercicio) => {
      const previo = (sesion.ejercicios || []).find((item) =>
        (ejercicio.exerciseId && item.exerciseId === ejercicio.exerciseId) || item.nombre === ejercicio.nombre,
      );
      if (!previo) return ejercicio;
      return {
        ...ejercicio,
        ...["ordenPrevisto", "ordenReal", "finalizadoAt", "avisosMostrados"].reduce((campos, campo) => {
          if (previo[campo] !== undefined) campos[campo] = previo[campo];
          return campos;
        }, {}),
      };
    });
    const variante = contenido.querySelector("#historySessionVariant")?.value;
    if (["A", "B"].includes(variante)) sesion.varianteRutina = variante;
    const cardio = (sesion.ejercicios || []).filter((item) => item.tipo === "caminata");
    sesion.ejercicios = [...ejerciciosConOrden, ...cardio];
    if (!Storage._save()) {
      STATE.historialEntrenos = copia;
      return;
    }
    Modal.cerrar();
    this.render();
    UI.toast(`Sesión de ${CONFIG.NOMBRES_DIAS[dia]} del ${UI.formatearFecha(fecha)} guardada`, "success");
  },

  _renderSesion(sesion, indiceSesion) {
    const ejercicios = (sesion.ejercicios || []).filter(
      (ejercicio) => ejercicio.tipo !== "caminata",
    );
    const volumen = this._volumenSesion(sesion);
    const notas = sesion.notas?.trim();
    const nombreDia = Object.prototype.hasOwnProperty.call(CONFIG.NOMBRES_DIAS, sesion.dia)
      ? CONFIG.NOMBRES_DIAS[sesion.dia]
      : sesion.dia || "Sesión";

    return `
      <article class="historial-sesion history-timeline-item">
        <div class="history-session-heading">
          <div><strong>${escapeHTML(nombreDia)}</strong><span>${UI.formatearFecha(sesion.fecha)}</span></div>
          <i class="fa-solid fa-dumbbell"></i>
        </div>
        <div class="history-session-metrics">
          <span><strong>${ejercicios.length}</strong> ejercicios</span>
          <span><strong>${ejercicios.reduce((total, ejercicio) => total + (Number(ejercicio.series) || 0), 0)}</strong> series</span>
          <span><strong>${Math.round(volumen).toLocaleString("es-ES")}</strong> kg volumen</span>
        </div>
        <div class="history-exercise-list">
          ${ejercicios.length ? ejercicios.map((ejercicio) => {
            const indiceEjercicio = sesion.ejercicios.indexOf(ejercicio);
            const ordenReal = Number(ejercicio.ordenReal);
            const ordenPrevisto = Number(ejercicio.ordenPrevisto);
            const etiquetaOrden = Number.isInteger(ordenReal) && Number.isInteger(ordenPrevisto) && ordenReal !== ordenPrevisto
              ? `<small class="history-exercise-order">Hecho ${ordenReal}.º</small>`
              : "";
            return `<div class="history-exercise-item">
              <span>${escapeHTML(ejercicio.nombre)}${etiquetaOrden}</span>
              <strong>${this._resumenSeries(ejercicio)}</strong>
              <button type="button" class="btn btn-ghost btn-sm history-edit-button" onclick="Historial.editarEjercicio(${indiceSesion}, ${indiceEjercicio})" aria-label="Editar ${escapeHTML(ejercicio.nombre)}">Editar</button>
            </div>`;
          }).join("") : '<div class="history-empty-session">Solo cardio o sesión sin ejercicios de fuerza.</div>'}
        </div>
        ${notas ? `<div style="margin-top:8px;padding:8px;background:rgba(255,255,255,0.05);border-radius:var(--radius-sm);font-size:12px;"><strong>Nota:</strong> ${this._escapar(notas)}</div>` : ""}
      </article>
    `;
  },

  editarEjercicio(indiceSesion, indiceEjercicio) {
    const sesion = STATE.historialEntrenos[indiceSesion];
    const ejercicio = sesion?.ejercicios?.[indiceEjercicio];
    if (!ejercicio || ejercicio.tipo === "caminata") {
      UI.toast("No se encontró el ejercicio que quieres editar", "error");
      return;
    }

    const parsed = parseReps(ejercicio.reps);
    const cantidadSeries = parsed.valid
      ? parsed.series.length
      : Math.max(1, Number(ejercicio.series) || 1);
    const repeticiones = parsed.valid
      ? parsed.series
      : Array.from({ length: cantidadSeries }, () => 1);
    const pesos = obtenerPesosSeries(ejercicio, repeticiones);
    const unidad = ejercicio.unidad === "segundos" ? "segundos" : "repeticiones";
    const etiquetaPeso = ejercicio.exerciseId === "press-banca-barra" ? "Peso total con barra (kg)" : ejercicio.tipo === "asistencia" ? "Asistencia (kg)" : "Peso (kg)";
    const etiquetaCambios = ejercicio.tipo === "asistencia" ? "la asistencia" : "el peso";

    Modal.abrir(`
      <h3>Editar ${escapeHTML(ejercicio.nombre)}</h3>
      <p style="font-size:12px;color:var(--text-secondary);margin:8px 0 12px;">${escapeHTML(UI.formatearFecha(sesion.fecha))} · Modifica ${etiquetaCambios} y las ${unidad} de cada serie.</p>
      <form id="historyExerciseEditForm" novalidate>
        <div class="history-edit-series">
          ${repeticiones.map((reps, indice) => `
            <div class="history-edit-series-row">
              <strong>Serie ${indice + 1}</strong>
              <label>${etiquetaPeso}<input class="input" type="number" min="0" max="500" step="0.1" inputmode="decimal" data-edit-weight value="${this._escapar(pesos[indice])}" required></label>
              <label>${unidad === "segundos" ? "Segundos" : "Repeticiones"}<input class="input" type="number" min="1" max="100" step="1" inputmode="numeric" data-edit-reps value="${this._escapar(reps)}" required></label>
            </div>
          `).join("")}
        </div>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px;">
          <button type="button" class="btn btn-ghost" data-edit-cancel>Cancelar</button>
          <button type="submit" class="btn btn-primary">Guardar cambios</button>
        </div>
      </form>
    `);

    const contenido = document.getElementById("modalGlobalContent");
    contenido.querySelector("[data-edit-cancel]").addEventListener("click", () => Modal.cerrar());
    contenido.querySelector("#historyExerciseEditForm").addEventListener("submit", (event) => {
      event.preventDefault();
      this._guardarEdicion(indiceSesion, indiceEjercicio);
    });
  },

  _guardarEdicion(indiceSesion, indiceEjercicio) {
    const sesion = STATE.historialEntrenos[indiceSesion];
    const ejercicio = sesion?.ejercicios?.[indiceEjercicio];
    const contenido = document.getElementById("modalGlobalContent");
    if (!ejercicio || !contenido) {
      UI.toast("No se encontró el ejercicio que quieres editar", "error");
      return;
    }

    const textosPeso = [...contenido.querySelectorAll("[data-edit-weight]")].map((input) => input.value.trim());
    const textosReps = [...contenido.querySelectorAll("[data-edit-reps]")].map((input) => input.value.trim());
    const pesos = textosPeso.map(Number);
    const repeticiones = textosReps.map(Number);
    if (
      !pesos.length ||
      pesos.length !== repeticiones.length ||
      textosPeso.some((valor) => valor === "") ||
      textosReps.some((valor) => valor === "") ||
      pesos.some((peso) => !Number.isFinite(peso) || peso < 0 || peso > 500) ||
      repeticiones.some((reps) => !Number.isInteger(reps) || reps < 1 || reps > 100)
    ) {
      UI.toast("Revisa las cargas (0–500 kg) y las repeticiones de cada serie", "error");
      return;
    }

    const original = { ...ejercicio };
    ejercicio.pesos = pesos;
    ejercicio.peso = pesos[pesos.length - 1];
    ejercicio.reps = repeticiones.join(",");
    ejercicio.series = repeticiones.length;
    ejercicio.repsTotales = repeticiones.reduce((total, reps) => total + reps, 0);
    ejercicio.timestamp = Date.now();
    if (ejercicio.tipoCarga && typeof WEIGHTS !== "undefined") {
      const configuracionCarga = WEIGHTS.buscar(ejercicio.peso, ejercicio.tipoCarga);
      ejercicio.configuracionCarga = configuracionCarga ? { ...configuracionCarga } : null;
      ejercicio.discos = configuracionCarga
        ? {
            ...(configuracionCarga.discosPorLado || {}),
            ...(configuracionCarga.discosPorExtremo || {}),
          }
        : {};
    }

    if (!Storage._save()) {
      Object.assign(ejercicio, original);
      return;
    }

    Modal.cerrar();
    this.render();
    UI.toast("Registro del ejercicio actualizado", "success");
  },

  _volumenSesion(sesion) {
    return (sesion.ejercicios || []).reduce((total, ejercicio) => {
      if (ejercicio.tipo === "caminata") return total;
      return total + obtenerVolumenEjercicio(ejercicio);
    }, 0);
  },

  _resumenSeries(ejercicio) {
    return escapeHTML(obtenerResumenSeries(ejercicio));
  },
};
