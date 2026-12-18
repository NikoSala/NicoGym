// ==========================================
// RUTINAS (ENTRENAR)
// ==========================================
function estimarDuracionRutina(dia, ejercicios) {
  const totalSeries = ejercicios.reduce((total, ejercicio) => total + (Number(ejercicio.series) || 0), 0);
  const minutosSeries = totalSeries * 0.65;
  const minutosDescanso = Math.max(0, totalSeries - 1) * 1.5;
  const minutosCambios = ejercicios.length * 1.5;
  const calentamiento = 1;
  const central = Math.ceil((minutosSeries + minutosDescanso + minutosCambios + calentamiento) / 5) * 5;
  return `${Math.max(25, central - 5)}–${central + 5} min`;
}

function htmlTextoAyudaRutina(texto) {
  return ExerciseLibrary._escapar(texto || "").replace(/\n/g, "<br>");
}

function etiquetaVarianteRutina(dia, variante) {
  const actual = obtenerVarianteRutinaSeleccionada(dia);
  const base = obtenerVarianteBaseDeSemana();
  if (actual === variante) return variante === base ? "Plan semanal" : "Elegida para este día";
  return variante === base ? "Volver al plan" : "Elegir para este día";
}

function fechaJuevesAnterior(fecha = UI.getHoy()) {
  const dia = new Date(`${fecha}T12:00:00`);
  const diasDesdeJueves = (dia.getDay() - 4 + 7) % 7 || 7;
  dia.setDate(dia.getDate() - diasDesdeJueves);
  return UI.formatFecha(dia);
}

const Rutinas = {
  seleccionarVariante(dia, variante) {
    if (dia === "martes" || dia === "viernes") return;
    if (!DAY_KEYS_ROUTINE.includes(dia) || !["A", "B"].includes(variante)) return;
    if (STATE.entrenamientoPendiente?.dia === dia) {
      UI.toast("Pausa o termina ese entrenamiento antes de cambiar de rutina", "error");
      return;
    }
    const semana = obtenerSemanaRutina();
    const actual = obtenerVarianteRutinaSeleccionada(dia);
    if (actual === variante) return;
    const seleccionSemana = STATE.rutinasSeleccionadas[semana] || {};
    if (variante === obtenerVarianteBaseDeSemana()) delete seleccionSemana[dia];
    else seleccionSemana[dia] = variante;
    if (Object.keys(seleccionSemana).length) STATE.rutinasSeleccionadas[semana] = seleccionSemana;
    else delete STATE.rutinasSeleccionadas[semana];
    Object.keys(STATE.checks).forEach((clave) => {
      if (clave.startsWith(`${dia}-`)) delete STATE.checks[clave];
    });
    Storage._save();
    this.render();
    this._seleccionarDia(dia);
  },

  render() {
    const tc = document.getElementById("dayTabs");
    const pc = document.getElementById("dayPanelsContainer");
    if (!tc) return;
    const diaSeleccionadoAntes = diaActivo;

    const dias = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"];
    const nombres = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
    const iconos = ["🔵", "🟢", "🟣", "🟠", "🔵", "😌", "🟢"];
    const rutinasCompletadasHoy = new Set(
      STATE.historialEntrenos
        .filter((sesion) => sesion.fecha === UI.getHoy())
        .map((sesion) => sesion.dia),
    );

    tc.innerHTML = "";
    pc.innerHTML = "";

    dias.forEach((dia, idx) => {
      const ejerciciosDelDia = getEjerciciosPorDia(dia);
      const rutinaCompletadaEstaSemana = ejerciciosDelDia.length > 0 && ejerciciosDelDia.every((_, ejercicioIndex) => STATE.checks[`${dia}-${ejercicioIndex}`] === true);
      const btn = document.createElement("button");
      btn.className = "dtab";
      btn.textContent = `${iconos[idx]} ${nombres[idx]}`;
      btn.dataset.dia = dia;

      const esDescanso = esDiaDescansoRutina(dia);
      const completado = rutinasCompletadasHoy.has(dia) || rutinaCompletadaEstaSemana;

      if (esDescanso) btn.classList.add("descanso");
      if (completado) btn.classList.add("completado");

      btn.onclick = () => {
        if (esDescanso) {
          UI.toast("😌 Día de descanso", "info");
          return;
        }
        this._seleccionarDia(dia);
      };
      tc.appendChild(btn);

      const panel = document.createElement("div");
      panel.className = "dia-panel";
      panel.id = `dp-${dia}`;

      const esHoy = dia === UI.getDiaNombre();
      const yaCompletado = rutinasCompletadasHoy.has(dia) || rutinaCompletadaEstaSemana;

      let panelContent = "";

      if (esDescanso) {
        panelContent = `<div class="card" style="text-align:center;padding:24px;color:var(--text-secondary);"><span style="font-size:48px;display:block;margin-bottom:8px;">😌</span><div style="font-size:18px;font-weight:600;color:var(--text);">Día de descanso</div></div>`;
      } else {
        const ejercicios = getEjerciciosPorDia(dia);
        const tieneSesionAnterior = STATE.historialEntrenos.some(
          (sesion) => sesion.dia === dia && sesion.ejercicios?.length,
        );

        panelContent = `
                            <div class="card" style="text-align:center;padding:20px;">
                                <span style="font-size:40px;display:block;margin-bottom:8px;">${iconos[idx]}</span>
                                <div style="font-size:20px;font-weight:700;color:var(--text);">${nombres[idx]}</div>
                                ${["martes", "viernes"].includes(dia) ? "" : `<div class="routine-variant-picker" role="group" aria-label="Elegir rutina para ${nombres[idx]}">
                                  <button type="button" class="routine-variant-btn ${obtenerVarianteRutinaSeleccionada(dia) === "A" ? "active" : ""}" aria-pressed="${obtenerVarianteRutinaSeleccionada(dia) === "A"}" onclick="Rutinas.seleccionarVariante('${dia}', 'A')">Rutina A <small>${etiquetaVarianteRutina(dia, "A")}</small></button>
                                  <button type="button" class="routine-variant-btn ${obtenerVarianteRutinaSeleccionada(dia) === "B" ? "active" : ""}" aria-pressed="${obtenerVarianteRutinaSeleccionada(dia) === "B"}" onclick="Rutinas.seleccionarVariante('${dia}', 'B')">Rutina B <small>${etiquetaVarianteRutina(dia, "B")} · Alternativa</small></button>
                                </div><div class="routine-week-alternation">Alternamos A y B por semanas. Puedes cambiar la rutina solo para este día.</div>`}
                                <div style="font-size:13px;color:var(--text-secondary);margin:4px 0;">
                                ${getResumenRutinaDelDia(dia)}
                               </div>
                                <div style="font-size:12px;color:var(--text-secondary);">
                                    🏋️ ${ejercicios.length} ejercicios
                                </div>
                                <div style="font-size:12px;color:var(--text-secondary);margin:4px 0 10px;">
                                    ⏱️ Duración orientativa: ${estimarDuracionRutina(dia, ejercicios)} · incluye pausas
                                </div>
                                <details class="routine-load-guide">
                                    <summary>Cómo elegir el peso</summary>
                                    <div class="routine-load-guide-content">
                                        <p>Elige una carga con la que completes el rango indicado con buena técnica y te queden unas <strong>2–3 repeticiones en reserva</strong> al acabar cada serie.</p>
                                        <p>El indicador recomienda mantener la carga mientras progresas entre 8 y 12 repeticiones. Solo recomienda subir después de completar 3 × 12 con técnica correcta en dos sesiones seguidas; considera bajar si no alcanzas 8 repeticiones en dos sesiones consecutivas.</p>
                                        <p>Apunta el peso y los ajustes del asiento por máquina. No hace falta probar tu máximo.</p>
                                    </div>
                                </details>
                                <div class="routine-exercise-list" aria-label="Ejercicios de ${nombres[idx]}">
                                  ${ejercicios.filter((ej) => !(ej.superserieId && ej.id === "elevaciones-laterales")).map((ej) => `
                                      <div class="routine-exercise-row">
                                        <div class="routine-exercise-info">
                                          ${ej.urlGif ? `<button class="routine-exercise-gif" type="button" data-routine-gif="${ExerciseLibrary._escapar(ej.urlGif)}" aria-label="Ampliar GIF de ${ExerciseLibrary._escapar(ej.nombre)}" title="Ampliar GIF"><img src="${ExerciseLibrary._escapar(ej.urlGif)}" alt="GIF de ${ExerciseLibrary._escapar(ej.nombre)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='img/logo-nicogym-600.jpg';this.alt='GIF no disponible';"></button>` : ""}
                                          ${ej.superserieId ? `<button class="routine-exercise-gif" type="button" data-routine-gif="${ExerciseLibrary._escapar(ejercicios.find((otro) => otro.id === "elevaciones-laterales")?.urlGif || "")}" aria-label="Ampliar GIF B de elevaciones laterales" title="GIF B · Elevaciones laterales"><img src="${ExerciseLibrary._escapar(ejercicios.find((otro) => otro.id === "elevaciones-laterales")?.urlGif || "img/logo-nicogym-600.jpg")}" alt="GIF B · Elevaciones laterales" loading="lazy"></button>` : ""}
                                          <span class="routine-exercise-copy"><strong>${ej.superserieId ? "Superserie: Curl inclinado alterno + Elevaciones laterales" : ExerciseLibrary._escapar(ej.nombre)}</strong><small>${ej.superserieId ? "3 rondas · A: curl 10-15 · B: laterales 12-20" : ej.id === "bicicleta-estatica" ? "5 min · calentamiento" : `${ExerciseLibrary._escapar(ej.series)} series · ${ExerciseLibrary._escapar(ej.reps)} repeticiones`}</small><details class="routine-exercise-help"><summary>Instrucciones y consejos</summary>${ej.superserieId ? `<ul><li>Curl: banco a 45–60°, brazos retrasados, supina al subir y baja controlado sin balancearte.</li><li>Laterales: carga ligera, codos flexionados, guía hasta el hombro; no encojas trapecios y baja despacio.</li><li>Sin descanso entre A y B; 90 s entre rondas. Registra el peso de una mancuerna.</li></ul><p><strong>Material:</strong> Banco inclinado y mancuernas.</p>` : `<p><strong>Consejos:</strong> ${htmlTextoAyudaRutina(ej.consejos || ej.descripcion)}</p>${ej.errores ? `<p><strong>Evita:</strong> ${htmlTextoAyudaRutina(ej.errores)}</p>` : ""}<p><strong>Material:</strong> ${htmlTextoAyudaRutina((ej.material || []).join(", "))}</p>`}</details></span>
                                        </div>
                                      </div>
                                    `).join("")}
                                </div>
                                ${
                                  yaCompletado
                                    ? `
                                    <button class="dia-entrenar-btn completado" style="margin-top:12px;">
                                        ✅ Entrenamiento completado
                                    </button>
                                `
                                    : `
                                    <button class="dia-entrenar-btn" onclick="APP.iniciarEntreno('${dia}')" style="margin-top:12px;">
                                        <i class="fa-solid fa-play"></i> Comenzar entrenamiento
                                    </button>
                                `
                                }
                                ${
                                  tieneSesionAnterior && !yaCompletado
                                    ? `<button class="btn btn-ghost btn-block" onclick="APP.iniciarEntreno('${dia}', true)" style="margin-top:8px;">
                                        <i class="fa-solid fa-copy"></i> Repetir última sesión
                                      </button>`
                                    : ""
                                }
                            </div>
                        `;
      }

      panel.innerHTML = panelContent;
      pc.appendChild(panel);
    });

    pc.querySelectorAll("[data-routine-gif]").forEach((button) => {
      button.addEventListener("click", () => UI.abrirLightbox(button.dataset.routineGif));
    });

    const diaActual = UI.getDiaNombre();
    diaActivo = DAY_KEYS_ROUTINE.includes(diaSeleccionadoAntes)
      ? diaSeleccionadoAntes
      : diaActual;
    const idxActivo = dias.indexOf(diaActivo);
    if (idxActivo >= 0) {
      const tabs = tc.querySelectorAll(".dtab");
      const panel = document.getElementById(`dp-${diaActivo}`);
      if (panel) panel.classList.add("active");
      if (tabs[idxActivo]) tabs[idxActivo].classList.add("active");
    }

    this._actualizarProgreso();
  },

  abrirSelectorCambio(dia, ejercicioId) {
    if (STATE.entrenamientoPendiente?.dia === dia) {
      UI.toast("Pausa o termina ese entrenamiento antes de editar su rutina", "error");
      return;
    }
    const ejercicioActual = getExerciseDatabase().find((ej) => ej.id === ejercicioId);
    const alternativas = RutinaEditor.alternativas(ejercicioId, dia);
    if (!ejercicioActual || alternativas.length === 0) {
      UI.toast("No hay alternativas disponibles de este grupo muscular", "info");
      return;
    }

    Modal.abrir(`
      <h3>Cambiar ejercicio</h3>
      <p class="routine-replacement-description">${ExerciseLibrary._escapar(ejercicioActual.nombre)} · mismo músculo y movimiento parecido</p>
      <label class="routine-replacement-search-label" for="buscarReemplazo">Buscar alternativa</label>
      <input class="input" id="buscarReemplazo" type="search" placeholder="Nombre o material">
      <div class="routine-replacement-list" id="alternativasEjercicio"></div>
    `);

    const busqueda = document.getElementById("buscarReemplazo");
    const lista = document.getElementById("alternativasEjercicio");
    const renderAlternativas = () => {
      const consulta = busqueda.value.trim().toLocaleLowerCase("es");
      const visibles = alternativas.filter((ej) =>
        `${ej.nombre} ${ej.grupo} ${(ej.material || []).join(" ")}`
          .toLocaleLowerCase("es")
          .includes(consulta),
      );
      lista.innerHTML = visibles.length
        ? visibles.map((ej) => `
            <button type="button" class="routine-replacement-option" data-reemplazo-id="${ExerciseLibrary._escapar(ej.id)}" aria-label="Elegir ${ExerciseLibrary._escapar(ej.nombre)}">
              <span class="routine-replacement-media"><i class="fa-solid fa-dumbbell" aria-hidden="true"></i></span>
              <span><strong>${ExerciseLibrary._escapar(ej.nombre)}</strong><small>${ExerciseLibrary._escapar(ej.grupo)} · ${ExerciseLibrary._escapar(ej.categoria)}${ej.material?.length ? ` · ${ExerciseLibrary._escapar(ej.material.join(", "))}` : ""} · ${ExerciseLibrary.materialDisponible(ej) ? "Disponible" : "No marcado"}</small></span>
              <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </button>
          `).join("")
        : '<p class="routine-replacement-empty">No hay ejercicios que coincidan.</p>';

      lista.querySelectorAll("[data-reemplazo-id]").forEach((button) => {
        button.addEventListener("click", () => {
          const reemplazoId = button.dataset.reemplazoId;
          if (!RutinaEditor.reemplazar(ejercicioId, reemplazoId, dia)) return;
          Modal.cerrar();
          this.render();
          this._seleccionarDia(dia);
          [...document.getElementById(`dp-${dia}`).querySelectorAll("[data-cambiar-ejercicio]")]
            .find((control) => control.dataset.cambiarEjercicio === reemplazoId)
            ?.focus();
          UI.toast("Ejercicio cambiado; se conservaron las series y repeticiones", "success");
        });
      });
    };

    busqueda.addEventListener("input", renderAlternativas);
    renderAlternativas();
  },

  _seleccionarDia(dia) {
    document
      .querySelectorAll(".dia-panel")
      .forEach((p) => p.classList.remove("active"));
    document
      .querySelectorAll(".dtab")
      .forEach((b) => b.classList.remove("active"));

    const panel = document.getElementById(`dp-${dia}`);
    if (panel) panel.classList.add("active");

    const tab = document.querySelector(`.dtab[data-dia="${dia}"]`);
    if (tab) tab.classList.add("active");

    diaActivo = dia;
    this._actualizarProgreso();
  },

  _actualizarProgreso() {
    const c = document.getElementById("progresoRutinaContainer");
    if (!c) return;

    const ejercicios = getEjerciciosPorDia(diaActivo);
    if (ejercicios.length === 0) {
      c.innerHTML = "";
      return;
    }

    let comp = 0;
    ejercicios.forEach((_, idx) => {
      if (STATE.checks[`${diaActivo}-${idx}`]) comp++;
    });
    const pct = Math.round((comp / ejercicios.length) * 100);

    const completado = comp === ejercicios.length || STATE.historialEntrenos.some(
      (sesion) => sesion.fecha === UI.getHoy() && sesion.dia === diaActivo,
    );

    if (completado) {
      c.innerHTML = `<div class="progreso-rutina-bar"><div class="progreso-rutina-completado"><i class="fa-solid fa-circle-check"></i> ¡${CONFIG.NOMBRES_DIAS[diaActivo]} completado!</div></div>`;
    } else if (comp > 0) {
      c.innerHTML = `
                        <div class="progreso-rutina-bar">
                            <div class="progreso-rutina-header">
                                <span>${CONFIG.NOMBRES_DIAS[diaActivo]} - Progreso</span>
                                <span>${pct}%</span>
                            </div>
                            <div class="progreso-rutina-track"><div class="progreso-rutina-fill" style="width:${pct}%;"></div></div>
                            <div class="progreso-rutina-info">${comp}/${ejercicios.length} ejercicios</div>
                        </div>
                    `;
    } else {
      c.innerHTML = "";
    }
  },
};
