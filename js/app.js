// ==========================================
// APP
// ==========================================
const APP = {
  _cardioMostrado: false,
  _visibilidadDescansoConfigurada: false,
  pesoSesionEntreno: 0,
  init() {
    this._borrarDatosEntrenadorRetirado();
    const loading = document.getElementById("loadingScreen");
    loading.style.display = "flex";

    Storage.init();
    const reset = Storage.resetearSemana();
    if (reset)
      UI.toast("🔄 Nueva semana. ¡A marcar los ejercicios!", "success");

    this._cargarAjustesBasicos();
    this._cargarDatosCompletos();
    if (!this._visibilidadDescansoConfigurada) {
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState !== "visible" || !finDescanso) return;
        this._actualizarDescanso();
        if (finDescanso) void this._solicitarWakeLock();
      });
      this._visibilidadDescansoConfigurada = true;
    }

    requestAnimationFrame(() => {
      loading.classList.add("fade-out");
      setTimeout(() => {
        loading.style.display = "none";
        document.body.classList.add("app-ready");
      }, 250);
    });

    return this;
  },

  _borrarDatosEntrenadorRetirado() {
    try {
      localStorage.removeItem("nicoGymAiProfileV1");
      sessionStorage.removeItem("nicoGymAiEndpoint");
      sessionStorage.removeItem("nicoGymAiAccessToken");
    } catch (_) {}
  },

  _cargarAjustesBasicos() {
    const a = STATE.ajustes || {};
    if (a.nombre) STATE.nombre = a.nombre;
    if (a.altura) STATE.altura = a.altura;
    CONFIG.PESO_OBJETIVO = Objetivos.obtenerPesoObjetivo();
    // El temporizador de descanso queda activado por defecto en la rutina.
    CONFIG.TEMPORIZADOR_DESCANSO = true;
    if (STATE.config) STATE.config.temporizadorDescanso = true;
    const dia = UI.getDiaNombre();
    diaActivo = dia;
  },

  _renderDashboardInicial() {
    UI.actualizarTopBar();
    Dashboard.render();
  },

  _cargarDatosCompletos() {
    if (STATE.mediciones.length > 0) {
      STATE.evolution.initialWeight = STATE.mediciones[0].peso;
      STATE.evolution.currentWeight =
        STATE.mediciones[STATE.mediciones.length - 1].peso;
      STATE.evolution.initialWaist = STATE.mediciones[0].cintura;
      STATE.evolution.currentWaist =
        STATE.mediciones[STATE.mediciones.length - 1].cintura;
      STATE.evolution.totalWorkouts = STATE.diasEntrenados.length || 0;
    }
    Storage._save();
    this._renderDashboardInicial();
    STATE._cargado = true;
  },

  renderizarTodo() {
    UI.actualizarTopBar();
    Dashboard.render();
  },

  navegar(id) {
    if (modoEntrenoActivo) {
      if (id === "inicio") {
        this._pausarEntreno();
        return;
      }

      UI.toast("⚠️ Termina o pausa el entrenamiento primero", "error");
      return;
    }

    const vistasProgreso = ["estadisticas", "historial", "peso", "fotos", "records", "comparador", "objetivos"];
    const progresoVista = vistasProgreso.includes(id) ? id : null;
    const esPaginaPlan = ["plan", "semana", "agenda"].includes(id);
    const paginaId = progresoVista ? "progreso" : esPaginaPlan ? "plan" : id;

    document
      .querySelectorAll(".page")
      .forEach((p) => p.classList.remove("active"));
    const page = document.getElementById(`page-${paginaId}`);
    if (page) page.classList.add("active");

    if (progresoVista) {
      const vistas = {
        estadisticas: "progresoResumenView",
        historial: "progresoHistorialView",
        peso: "progresoPesoView",
        fotos: "progresoFotosView",
        records: "progresoRecordsView",
        comparador: "progresoComparadorView",
        objetivos: "progresoObjetivosView",
      };
      Object.entries(vistas).forEach(([vista, elementoId]) => {
        document.getElementById(elementoId).hidden = progresoVista !== vista;
      });
      document.querySelectorAll("[data-progress-view]").forEach((tab) => {
        tab.classList.toggle("active", tab.dataset.progressView === progresoVista);
      });
    }
    if (esPaginaPlan) {
      const planVista = id === "agenda" ? "agenda" : "semana";
      document.getElementById("planSemanaView").hidden = planVista !== "semana";
      document.getElementById("planAgendaView").hidden = planVista !== "agenda";
      document.querySelectorAll("[data-plan-view]").forEach((tab) => {
        tab.classList.toggle("active", tab.dataset.planView === planVista);
      });
    }

    document
      .querySelectorAll(".nav-btn")
      .forEach((b) => {
        b.classList.remove("active");
        b.removeAttribute("aria-current");
      });
    const navId = progresoVista ? "estadisticas" : esPaginaPlan ? "semana" : id;
    const map = { inicio: 0, rutinas: 1, semana: 2, estadisticas: 3 };
    const btns = document.querySelectorAll(".nav-btn");
    if (map[navId] !== undefined && btns[map[navId]]) {
      btns[map[navId]].classList.add("active");
      btns[map[navId]].setAttribute("aria-current", "page");
    }

    document
      .querySelectorAll(".side-menu .menu-item")
      .forEach((m) => {
        const activo = m.dataset.page === (esPaginaPlan ? "plan" : id);
        m.classList.toggle("active", activo);
        if (activo) m.setAttribute("aria-current", "page");
        else m.removeAttribute("aria-current");
      });
    const seccionProgreso = document.querySelector('[data-menu-group="progreso"]');
    if (seccionProgreso) {
      seccionProgreso.classList.toggle(
        "active",
        vistasProgreso.includes(id),
      );
      if (seccionProgreso.classList.contains("active")) seccionProgreso.open = true;
    }

    if (document.getElementById("sideMenu").classList.contains("open"))
      UI.toggleMenu();
    window.scrollTo(0, 0);

    switch (id) {
      case "rutinas":
        Rutinas.render();
        break;
      case "biblioteca":
        ExerciseLibrary.render();
        break;
      case "semana":
      case "plan":
        Semana.render();
        break;
      case "peso":
        Peso.render();
        break;
      case "agenda":
        Agenda.render();
        break;
      case "records":
        Records.render();
        break;
      case "historial":
        Historial.render();
        break;
      case "estadisticas":
        Estadisticas.render();
        break;
      case "fotos":
        Fotos.render();
        break;
      case "ajustes":
        Ajustes.render();
        break;
      case "inicio":
      default:
        Dashboard.render();
        break;
      case "comparador":
        Comparador.render();
        break;
      case "objetivos":
        Objetivos.render();
        break;
    }
  },

  confirmarReset() {
    Modal.abrir(`
      <h3>¿Borrar todos los datos?</h3>
      <p style="color:var(--text-secondary);font-size:12px;margin-top:8px;">
        Se eliminarán historial, rutinas, ajustes y fotos de este navegador. Esta acción no se puede deshacer.
      </p>
      <input class="input" id="resetConfirmacion" autocomplete="off" placeholder="BORRAR" style="margin-top:10px;">
      <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">
        <button type="button" class="btn btn-danger" onclick="APP._confirmarResetTexto()">Borrar datos</button>
        <button type="button" class="btn btn-ghost" onclick="Modal.cerrar()">Cancelar</button>
      </div>
    `);
  },

  _confirmarResetTexto() {
    const input = document.getElementById("resetConfirmacion");
    if (input?.value.trim() !== "BORRAR") {
      UI.toast("Escribe BORRAR para confirmar", "error");
      return;
    }
    Modal.cerrar();
    Storage.resetAll();
  },

  // ==========================================
  // MODO ENTRENO GUIADO
  // ==========================================
  abrirSelectorDiaComodin() {
    if (STATE.diasEntrenados.includes(UI.getHoy())) {
      UI.toast("Ya has registrado un entrenamiento hoy", "info");
      return;
    }
    const estado = obtenerEstadoComodinInteligente();
    const opcion = (dia) => {
      const fecha = fechaDeDiaEnSemana(dia);
      const variante = obtenerVarianteRutinaSeleccionada(dia, fecha);
      const pierna = dia === "martes" || dia === "viernes";
      return `<div class="comodin-rutina-opcion"><div><strong>${escapeHTML(CONFIG.NOMBRES_DIAS[dia])} · ${escapeHTML(UI.formatearFecha(fecha))}</strong><small>${escapeHTML(`${pierna ? "" : `Rutina ${variante} · `}${getResumenRutinaDelDia(dia, fecha)}`)}</small></div><div class="comodin-rutina-variantes">${pierna ? `<button class="btn btn-primary" type="button" onclick="APP.iniciarEntrenoComodin('${dia}', 'A')">Pierna</button>` : `<button class="btn btn-ghost" type="button" onclick="APP.iniciarEntrenoComodin('${dia}', 'A')">A</button><button class="btn btn-ghost" type="button" onclick="APP.iniciarEntrenoComodin('${dia}', 'B')">B</button>`}</div></div>`;
    };
    const recomendacion = estado.recomendada
      ? `<p class="modal-description">Te recomendamos la sesión pendiente más compatible con el siguiente entreno.</p>${opcion(estado.recomendada, "btn btn-primary")}`
      : estado.pendientes.length
        ? '<p class="modal-description">Las sesiones pendientes se solapan con el siguiente entreno. Puedes mantener el descanso.</p>'
        : '<p class="modal-description">No tienes sesiones anteriores pendientes. Puedes disfrutar del descanso.</p>';
    const otras = estado.pendientes.filter((dia) => dia !== estado.recomendada);
    Modal.abrir(`
      <h3>Comodín inteligente</h3>
      ${recomendacion}
      <div style="display:grid;gap:8px;margin-top:16px;">
        ${otras.length ? `<details><summary>Ver otras sesiones pendientes</summary><div style="display:grid;gap:8px;margin-top:10px;">${otras.map((dia) => opcion(dia)).join("")}</div></details>` : ""}
      </div>
      <button class="btn btn-ghost btn-block" type="button" onclick="Modal.cerrar()" style="margin-top:8px;">Cancelar</button>
    `);
  },

  iniciarEntrenoComodin(dia, variante) {
    if (!DAY_KEYS_ROUTINE.includes(dia) || !["A", "B"].includes(variante)) return;
    if (dia === "martes" || dia === "viernes") {
      Modal.cerrar();
      return this.iniciarEntreno(dia);
    }
    if (obtenerVarianteRutinaSeleccionada(dia) !== variante) {
      const semana = obtenerSemanaRutina();
      const seleccionSemana = STATE.rutinasSeleccionadas[semana] || {};
      if (variante === obtenerVarianteBaseDeSemana()) delete seleccionSemana[dia];
      else seleccionSemana[dia] = variante;
      if (Object.keys(seleccionSemana).length) STATE.rutinasSeleccionadas[semana] = seleccionSemana;
      else delete STATE.rutinasSeleccionadas[semana];
      Object.keys(STATE.checks).forEach((clave) => {
        if (clave.startsWith(`${dia}-`)) delete STATE.checks[clave];
      });
      Storage._save();
    }
    Modal.cerrar();
    this.iniciarEntreno(dia);
  },

  iniciarEntreno(dia, duplicarUltima = false) {
    const ejercicios = getEjerciciosPorDia(dia);

    if (ejercicios.length === 0) {
      UI.toast("No hay ejercicios para este día", "error");
      return;
    }
    diaActivo = dia;

    const pendiente = STATE.entrenamientoPendiente;
    const semanaActual = Storage._getSemanaKey(new Date());

    if (
      pendiente &&
      pendiente.semana === semanaActual &&
      pendiente.dia === dia
    ) {
      modoEntrenoActivo = true;
      ejerciciosOmitidosEntreno = [...(pendiente.ejerciciosOmitidosEntreno || [])];

      ejerciciosEntreno = ejercicios.map((e, index) => {
        return {
          ...e,
          esSerieCalentamiento: index === 0,
          seriesEntreno: e.esCaminata ? 0 : obtenerSeriesObjetivoEjercicio(e) + (index === 0 ? 1 : 0),
        };
      });

      idxEjercicioActual = Math.min(
        Math.max(Number(pendiente.idxEjercicioActual) || 0, 0),
        Math.max(ejerciciosEntreno.length - 1, 0),
      );

      recordsConseguidos = [...(pendiente.recordsConseguidos || [])];
      cardioCompletado = pendiente.cardioCompletado === true;
      this._cardioMostrado = false;
      this.pesoSesionEntreno = Number(pendiente.pesoSesionEntreno) || 0;
      startTimeEntreno = pendiente.startTimeEntreno || Date.now();
      totalPesoLevantadoEntreno =
        Number(pendiente.totalPesoLevantadoEntreno) || 0;
      totalVolumenEntreno = Number(pendiente.totalVolumenEntreno) || 0;
      totalSeriesEntreno = Number(pendiente.totalSeriesEntreno) || 0;
      totalRepsEntreno = Number(pendiente.totalRepsEntreno) || 0;

      seriesActualesEntreno = [];
      pesosSeriesActualesEntreno = [];
      pesoActualEntreno = 0;

      document.getElementById("modoEntreno").classList.add("open");
      document.getElementById("meTitulo").textContent =
        `🏋️ ${CONFIG.NOMBRES_DIAS[dia]}`;
      document.getElementById("meCompletadoMsg").classList.add("hidden");

      this._mostrarEjercicio();

      UI.toast("▶️ Entrenamiento reanudado", "success");
      return;
    }

    if (STATE.diasEntrenados.includes(UI.getHoy())) {
      UI.toast("✅ Este entrenamiento ya fue completado hoy", "success");
      return;
    }
    if (!duplicarUltima && ejercicios.every((_, indice) => STATE.checks[`${dia}-${indice}`] === true)) {
      UI.toast("Esta rutina ya está completada esta semana", "info");
      return;
    }
   // Ya no hay selector de peso inicial. Empezamos directamente.
      modoEntrenoActivo = true;

      ejerciciosEntreno = ejercicios.map((e, index) => ({
        ...e,
        esSerieCalentamiento: index === 0,
        seriesEntreno: e.esCaminata ? 0 : obtenerSeriesObjetivoEjercicio(e) + (index === 0 ? 1 : 0),
      }));
      ejerciciosOmitidosEntreno = [];

      if (duplicarUltima) {
        const ultimaSesion = [...STATE.historialEntrenos]
          .filter((sesion) => sesion.dia === dia && sesion.ejercicios?.length)
          .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))[0];

        if (ultimaSesion) {
          ejerciciosEntreno = ejerciciosEntreno.map((ejercicio) => {
            const anterior = ultimaSesion.ejercicios.find(
              (registro) => coincideRegistroEjercicio(registro, ejercicio),
            );
            if (!anterior) return ejercicio;
            const reps = parseReps(anterior.reps);
            return {
              ...ejercicio,
              pesoInicial: Number(anterior.peso) || 0,
              pesoInicialBarraIncluidaKg: Number(anterior.pesoBarraIncluidaKg),
              repsSugeridas: reps.valid ? reps.series : [],
            };
          });
        }
      }
      
      idxEjercicioActual = 0;
      recordsConseguidos = [];
      cardioCompletado = false;
      this._cardioMostrado = false;
      startTimeEntreno = Date.now();
      totalPesoLevantadoEntreno = 0;
      totalVolumenEntreno = 0;
      totalSeriesEntreno = 0;
      totalRepsEntreno = 0;
      seriesActualesEntreno = [];
      pesosSeriesActualesEntreno = [];
      pesoActualEntreno = 0;
      
      document.getElementById("modoEntreno").classList.add("open");
      document.getElementById("meTitulo").textContent =
        `🏋️ ${CONFIG.NOMBRES_DIAS[dia]}`;
      document.getElementById("meCompletadoMsg").classList.add("hidden");
      this._mostrarEjercicio();
    },
    
  _renderSelectorCarga(ej, pesoActual) {
    const tipo = ej.tipoCarga;
    const etiquetaCargaManual = ej.etiquetaCargaManual || "Carga adicional";
    const textoCargaManualCero = ej.textoCargaManualCero || "0 = peso corporal";

    if (!tipo || typeof WEIGHTS === "undefined") {
      return `
          <div class="me-input-group">
            <label>${tipo ? "Peso (kg)" : `${etiquetaCargaManual} (kg)`}</label>
            <input
              type="number"
              id="mePeso"
              step="0.5"
              min="${tipo ? "0.5" : "0"}"
              value="${pesoActual || ""}"
              placeholder="${tipo ? "0" : textoCargaManualCero}"
            >
            ${ej.progresionCargaInversa ? "<small>Más asistencia hace las repeticiones más fáciles.</small>" : ""}
          </div>
        `;
    }

    const configuraciones = WEIGHTS.obtenerConfiguraciones(tipo);

    if (!configuraciones.length) {
      return `
          <div class="me-input-group">
            <label>Peso (kg)</label>
            <input
              type="number"
              id="mePeso"
              step="0.5"
              min="0.5"
              value="${pesoActual || ""}"
              placeholder="0"
            >
          </div>
        `;
    }

        const opciones = configuraciones
      .map((config) => {
        let texto = `${config.peso} kg`;

        if (tipo === WEIGHTS.TIPOS.UNA_MANCUERNA) {
          texto += " · 1 mancuerna";
        }

        if (tipo === WEIGHTS.TIPOS.DOS_MANCUERNAS) {
          texto += " por mancuerna";
        }

        if (
          tipo === WEIGHTS.TIPOS.BARRA_LARGA &&
          config.modalidad === "dos_mancuernas_unidas"
        ) {
          texto += " · 2 mancuernas";
        }

        if (
          tipo === WEIGHTS.TIPOS.BARRA_LARGA &&
          config.modalidad === "discos_directos"
        ) {
          texto += " · discos directos";
        }

        return `
            <option
              value="${config.peso}"
              ${Math.abs(Number(config.peso) - Number(pesoActual)) < 0.001 ? "selected" : ""}
            >${texto}</option>
          `;
      })
      .join("");

    return `
        <div class="me-input-group">
          <label>
            ${
              tipo === WEIGHTS.TIPOS.UNA_MANCUERNA
                ? "Mancuerna"
                : tipo === WEIGHTS.TIPOS.DOS_MANCUERNAS
                  ? "Mancuernas"
                  : "Barra"
            }
          </label>

          <select
            id="mePeso"
            onchange="APP._actualizarVisualCarga('${tipo}')"
          >
            ${opciones}
          </select>
          <div id="meCargaVisual">
            ${this._renderVisualCarga(
              this._buscarConfiguracionCarga(tipo, pesoActual),
              tipo,
            )}
          </div>
        </div>
      `;
  },
  _renderVisualCarga(config, tipo) {
    if (!config) return "";

    const discos = config.discosPorLado || config.discosPorExtremo || {};

    const d125 = Number(discos[1.25] || 0);
    const d150 = Number(discos[1.5] || 0);
    const d200 = Number(discos[2] || 0);

    /*
     * Cada disco se representa como un disco grueso de goma.
     * El tamaño visual aumenta ligeramente según su peso.
     */
    const crearDiscos = () => {
      let html = "";

      for (let i = 0; i < d125; i++) {
        html += `
          <span
            class="me-disco-real disco-125"
            title="Disco 1,25 kg"
            aria-label="Disco de 1,25 kg">
            <span class="me-disco-agujero"></span>
          </span>
        `;
      }

      for (let i = 0; i < d150; i++) {
        html += `
          <span
            class="me-disco-real disco-150"
            title="Disco 1,50 kg"
            aria-label="Disco de 1,50 kg">
            <span class="me-disco-agujero"></span>
          </span>
        `;
      }

      for (let i = 0; i < d200; i++) {
        html += `
          <span
            class="me-disco-real disco-200"
            title="Disco 2 kg"
            aria-label="Disco de 2 kg">
            <span class="me-disco-agujero"></span>
          </span>
        `;
      }

      return html;
    };

      const texto = this._textoConfiguracionCarga(config, tipo);
      const peso = Number(config.peso || 0);

    /* ==========================================
      UNA MANCUERNA
      ========================================== */
    if (tipo === WEIGHTS.TIPOS.UNA_MANCUERNA) {
      return `
        <div class="me-carga-visual me-carga-visual-movil">
          <div class="me-carga-dibujo me-dibujo-mancuerna-real">

            <div class="me-mancuerna-real">

              <div class="me-cierre">
                <span></span>
                <span></span>
              </div>

              <div class="me-discos-reales me-discos-izq">
                ${crearDiscos()}
              </div>

              <div class="me-mango">
                <div class="me-mango-metal"></div>
                <div class="me-mango-rojo"></div>
                <div class="me-mango-metal"></div>
              </div>

              <div class="me-discos-reales me-discos-der">
                ${crearDiscos()}
              </div>

              <div class="me-cierre">
                <span></span>
                <span></span>
              </div>

            </div>

          </div>

          <div class="me-carga-detalle">
            ${texto}
          </div>
        </div>
      `;
    }

    /* ==========================================
      DOS MANCUERNAS
      ========================================== */
    if (tipo === WEIGHTS.TIPOS.DOS_MANCUERNAS) {
      return `
        <div class="me-carga-visual me-carga-visual-movil">
          <div class="me-carga-dibujo me-dos-mancuernas-real">

            <div class="me-mancuerna-real">

              <div class="me-cierre">
                <span></span>
                <span></span>
              </div>

              <div class="me-discos-reales me-discos-izq">
                ${crearDiscos()}
              </div>

              <div class="me-mango">
                <div class="me-mango-metal"></div>
                <div class="me-mango-rojo"></div>
                <div class="me-mango-metal"></div>
              </div>

              <div class="me-discos-reales me-discos-der">
                ${crearDiscos()}
              </div>

              <div class="me-cierre">
                <span></span>
                <span></span>
              </div>

            </div>

            <div class="me-mancuerna-real">

              <div class="me-cierre">
                <span></span>
                <span></span>
              </div>

              <div class="me-discos-reales me-discos-izq">
                ${crearDiscos()}
              </div>

              <div class="me-mango">
                <div class="me-mango-metal"></div>
                <div class="me-mango-rojo"></div>
                <div class="me-mango-metal"></div>
              </div>

              <div class="me-discos-reales me-discos-der">
                ${crearDiscos()}
              </div>

              <div class="me-cierre">
                <span></span>
                <span></span>
              </div>

            </div>

          </div>

          <div class="me-carga-detalle">
            ${texto}
          </div>
        </div>
      `;
    }

    /* ==========================================
      BARRA LARGA
      ========================================== */
    if (tipo === WEIGHTS.TIPOS.BARRA_LARGA) {
      if (config.modalidad === "dos_mancuernas_unidas") {
        return `
          <div class="me-carga-visual me-carga-visual-movil">
            <div class="me-carga-dibujo me-barra-real">

              <div class="me-discos-reales me-discos-izq">
                ${crearDiscos()}
              </div>

              <div class="me-cierre">
                <span></span>
                <span></span>
              </div>

              <div class="me-barra-centro-real">
                <div class="me-barra-agarre-rojo"></div>
              </div>

              <div class="me-cierre">
                <span></span>
                <span></span>
              </div>

              <div class="me-discos-reales me-discos-der">
                ${crearDiscos()}
              </div>

            </div>

            <div class="me-carga-detalle">
              ${texto}
            </div>
          </div>
        `;
      }

      return `
        <div class="me-carga-visual me-carga-visual-movil">
          <div class="me-carga-dibujo me-barra-real">

            <div class="me-discos-reales me-discos-izq">
              ${crearDiscos()}
            </div>

            <div class="me-cierre">
              <span></span>
              <span></span>
            </div>

            <div class="me-barra-centro-real">
              <div class="me-barra-agarre-rojo"></div>
            </div>

            <div class="me-cierre">
              <span></span>
              <span></span>
            </div>

            <div class="me-discos-reales me-discos-der">
              ${crearDiscos()}
            </div>

          </div>

          <div class="me-carga-detalle">
            ${texto}
          </div>
        </div>
      `;
    }

    return "";
  },
  _buscarConfiguracionCarga(tipo, peso) {
    if (
      typeof WEIGHTS === "undefined" ||
      !tipo ||
      typeof WEIGHTS.obtenerConfiguraciones !== "function"
    ) {
      return null;
    }

    const configuraciones = WEIGHTS.obtenerConfiguraciones(tipo);

    return (
      configuraciones.find(
        (config) => Math.abs(Number(config.peso) - Number(peso)) < 0.001,
      ) || null
    );
  },

  _actualizarVisualCarga(tipo) {
    const select = document.getElementById("mePeso");
    const contenedor = document.getElementById("meCargaVisual");

    if (!select) return;

    const peso = Number(select.value);

    if (!Number.isFinite(peso) || peso <= 0) {
      UI.toast("Selecciona un peso válido", "error");
      return;
    }

    // Guardamos el peso seleccionado para la sesión.
    this.pesoSesionEntreno = peso;
    pesoActualEntreno = peso;

    // Actualizamos la representación visual de los discos.
    if (contenedor) {
      const config = this._buscarConfiguracionCarga(tipo, peso);
      contenedor.innerHTML = this._renderVisualCarga(config, tipo);
    }
  },
  _obtenerOpcionesCarga(ej) {
    if (
      typeof WEIGHTS === "undefined" ||
      !ej?.tipoCarga ||
      typeof WEIGHTS.obtenerConfiguraciones !== "function"
    ) {
      return [];
    }

    return WEIGHTS.obtenerConfiguraciones(ej.tipoCarga);
  },

  _textoConfiguracionCarga(config, tipo) {
    if (!config) return "";

    const discos = config.discosPorLado || config.discosPorExtremo || {};

    const partes = [];

    if (discos[1.25]) partes.push(`1,25 kg × ${discos[1.25]}`);

    if (discos[1.5]) partes.push(`1,50 kg × ${discos[1.5]}`);

    if (discos[2]) partes.push(`2 kg × ${discos[2]}`);

    if (!partes.length) return "";

    const etiqueta = config.discosPorExtremo ? "por extremo" : "por lado";

    return `${partes.join(" · ")} ${etiqueta}`;
  },
  _mostrarEjercicio() {
    if (idxEjercicioActual >= ejerciciosEntreno.length) {
      this._finalizarEntreno();
      return;
    }

    const ej = ejerciciosEntreno[idxEjercicioActual];
    const parSuperserie = ej.superserieId ? ejerciciosEntreno.filter((item) => item.superserieId === ej.superserieId) : [];
    const total = ejerciciosEntreno.length;
    const rondaSuperserie = ej.superserieId
      ? Math.min(3, (seriesActualesEntreno.length || 0) + 1)
      : 0;
    const usaMancuernas = /mancuerna/i.test(`${ej.tipoCarga || ""} ${(ej.material || []).join(" ")} ${ej.nombre || ""}`);
    const etiquetaCargaManual = ej.etiquetaCargaManual || "Carga adicional";
    const textoCargaManualCero = ej.textoCargaManualCero || "0 = peso corporal";

    // ==========================================
    // CAMINATA
    // ==========================================
    if (ej.esCaminata) {
      const progreso = this._calcularProgresoGlobal();
      this._mostrarCaminataComoEjercicio(ej, total, progreso);
      return;
    }

    // ==========================================
    // DATOS DEL EJERCICIO
    // ==========================================

    const hoy = UI.getHoy();

    const entrenamiento = STATE.historialEntrenos.find(
      (e) => e.fecha === hoy && e.dia === ej.dia,
    );

    const registro = entrenamiento?.ejercicios?.find(
      (e) => e.nombre === ej.nombre,
    );

    const historialEjercicio = ExerciseProgression.historial(ej).filter((sesion) => sesion.fecha !== hoy);
    const registroAnterior = historialEjercicio[historialEjercicio.length - 1]?.registro || null;

    const pesoUltimo = Array.isArray(registroAnterior?.pesos) && registroAnterior.pesos.length
      ? Number(registroAnterior.pesos[registroAnterior.pesos.length - 1])
      : Number(registroAnterior?.peso) || 0;
    if (!ej.pesoInicial && pesoUltimo > 0) {
      ej.pesoInicial = pesoUltimo;
      ej.pesoInicialBarraIncluidaKg = Number(registroAnterior?.pesoBarraIncluidaKg);
    }

    const parsed = registro
      ? parseReps(registro.reps)
      : { valid: true, series: [] };

    seriesActualesEntreno = parsed.valid
      ? [...parsed.series]
      : [];
    pesosSeriesActualesEntreno = Array.isArray(registro?.pesos)
      ? [...registro.pesos].slice(0, seriesActualesEntreno.length).map(Number)
      : seriesActualesEntreno.map(() => Number(registro?.peso) || 0);

    const seriesObjetivoEjercicio = obtenerSeriesEntrenoEjercicio(ej);
    const indiceEnRutina = getEjerciciosPorDia(ej.dia).findIndex((ejercicio) => ejercicio.id === ej.id);
    const claveCheckEjercicio = `${ej.dia}-${indiceEnRutina}`;
    const ejercicioFinalizado = indiceEnRutina >= 0 && STATE.checks[claveCheckEjercicio] === true;
    const puedeCambiarFinalizacion = indiceEnRutina >= 0 && seriesActualesEntreno.length >= seriesObjetivoEjercicio;
    const repsObjetivoEjercicio = obtenerRepsObjetivoEjercicio(ej);
    const usaSegundos = /\b(?:s|seg(?:undos?)?)\b/i.test(String(ej.reps || ""));

    // El peso YA ha sido elegido al iniciar la sesión.
    // Ahora buscamos si hubo un ajuste manual para este ejercicio concreto.
    // Si lo hubo, usamos ese; si no, usamos el peso de la sesión.

    const pesoEspecifico = STATE.pesosAjustados?.[ej.nombre];
    pesoActualEntreno = Number.isFinite(pesosSeriesActualesEntreno[seriesActualesEntreno.length]) && pesosSeriesActualesEntreno[seriesActualesEntreno.length] > 0
      ? pesosSeriesActualesEntreno[seriesActualesEntreno.length]
      : ej.pesoInicial || (Number.isFinite(pesoEspecifico) && pesoEspecifico > 0
      ? pesoEspecifico
      : this.pesoSesionEntreno || Number(registro?.peso) || 0);
    if (ej.id === "press-banca-barra" && pesoActualEntreno > 0) {
      const barraRegistrada = Number(registro?.pesoBarraIncluidaKg);
      const barraAnterior = Number(ej.pesoInicialBarraIncluidaKg);
      const pesoBarraIncluida = Number.isFinite(barraRegistrada) && barraRegistrada >= 0
        ? barraRegistrada
        : Number.isFinite(barraAnterior) && barraAnterior >= 0
          ? barraAnterior
          : obtenerPesoBarraPressBanca();
      pesoActualEntreno = Math.max(0, pesoActualEntreno - pesoBarraIncluida);
    }

    ejercicioIniciadoAt = Date.now();

    // ==========================================
    // PROGRESO
    // ==========================================

    const progreso = this._calcularProgresoGlobal();

    document.getElementById("meTitulo").textContent =
      `${CONFIG.NOMBRES_DIAS[ej.dia]} · ${getResumenRutinaDelDia(ej.dia)}`;

    document.getElementById("meProgresoTexto").textContent =
      `${idxEjercicioActual + 1} / ${total}`;

    document.getElementById("meProgresoFill").style.width =
      `${progreso}%`;

    document.getElementById("meProgresoInfo").textContent =
      `${progreso}% · ${seriesActualesEntreno.length}/${seriesObjetivoEjercicio} series`;

    document
      .getElementById("meCompletadoMsg")
      .classList.add("hidden");

    // ==========================================
    // INFORMACIÓN
    // ==========================================

    // ==========================================
    // SERIES
    // ==========================================

    const seriesHtml = Array.from(
      { length: seriesObjetivoEjercicio },
      (_, i) => {
        const valor = seriesActualesEntreno[i];

        return `
          <div class="me-workout-set-card ${ej.esSerieCalentamiento && i === 0 ? "warmup" : ""} ${valor ? "completed" : ""}">
            
            <div class="me-workout-set-header">
              <span class="me-workout-set-number">
                ${i + 1}
              </span>

              <strong>${ej.esSerieCalentamiento && i === 0 ? "CALENTAMIENTO" : `SERIE ${i + 1 - (ej.esSerieCalentamiento ? 1 : 0)}`}</strong>

              ${
                valor
                  ? `<i class="fa-solid fa-check me-workout-set-check"></i>`
                  : ""
              }
            </div>

            <div class="me-workout-set-value">
              ${valor || "—"}
            </div>

            <div class="me-workout-set-label">
              ${valor ? `${pesosSeriesActualesEntreno[i] || 0} kg · ` : ""}${usaSegundos ? "segundos" : "reps"}
            </div>

          </div>
        `;
      },
    ).join("");

    const consejosBase = ej.superserieId
      ? ["Curl inclinado: banco a 45–60°, brazos colgando detrás del cuerpo; supina al subir, mantén el torso quieto y baja controlado.", "Elevaciones laterales: usa poco peso, codos ligeramente flexionados; guía con los codos hasta la altura del hombro, sin encoger trapecios ni balancearte, y baja despacio.", "Superserie: completa A y pasa inmediatamente a B; descansa 90 segundos entre rondas. Registra el peso de una sola mancuerna en ambos ejercicios."].join("\n")
      : (ej.consejos || "");
    const consejosHtml = consejosBase
      ? consejosBase
          .split("\n")
          .filter((consejo) => consejo.trim())
          .map((consejo) => `<li>${consejo.trim()}</li>`)
          .join("")
      : "<li>No hay consejos disponibles.</li>";

    const erroresHtml = ej.errores
      ? ej.errores
          .split("\n")
          .filter((error) => error.trim())
          .map((error) => `<li>${error.trim()}</li>`)
          .join("")
      : "<li>No hay errores registrados.</li>";

    // ==========================================
    // CONFIGURACIÓN DEL PESO
    // ==========================================

    const configuracionCarga =
      typeof WEIGHTS !== "undefined" && ej.tipoCarga && ej.id !== "press-banca-barra"
        ? this._buscarConfiguracionCarga(
            ej.tipoCarga,
            pesoActualEntreno || this.pesoSesionEntreno,
          )
        : null;

    const textoCarga = configuracionCarga
      ? this._textoConfiguracionCarga(
          configuracionCarga,
          ej.tipoCarga,
        )
      : "";

    let etiquetaCarga = ej.progresionCargaInversa ? "Asistencia seleccionada" : "Carga seleccionada";

    const anteriorHtml = `
      <div class="me-workout-previous">
        <div class="me-workout-previous-label"><i class="fa-solid fa-clock-rotate-left"></i> Progresión de este ejercicio</div>
        ${ExerciseProgression.resumenHTML(ej)}
      </div>
    `;

    const recordActual = Records.getRecord(ej.nombre);
    const recordHtml = recordActual
      ? `<div class="me-workout-record"><i class="fa-solid fa-trophy"></i> Récord: <strong>${recordActual.weight} kg × ${recordActual.reps} reps</strong></div>`
      : "";

    if (
      typeof WEIGHTS !== "undefined" &&
      ej.tipoCarga === WEIGHTS.TIPOS.UNA_MANCUERNA
    ) {
      etiquetaCarga = "Carga seleccionada";
    } else if (
      typeof WEIGHTS !== "undefined" &&
      ej.tipoCarga === WEIGHTS.TIPOS.DOS_MANCUERNAS
    ) {
      etiquetaCarga = "Carga seleccionada";
    }
    if (ej.id === "press-banca-barra") etiquetaCarga = "Carga total (incluye barra)";

    // ==========================================
    // CUERPO PRINCIPAL
    // ==========================================

    const body = document.getElementById("meBody");

    body.innerHTML = `

      <div class="me-workout-redesign">

        <section class="me-workout-navigation">

          <button
            type="button"
            class="me-workout-nav-button"
            onclick="APP._navegarEjercicio(-1)"
            ${idxEjercicioActual === 0 ? "disabled" : ""}
          >
            <i class="fa-solid fa-arrow-left"></i>
            Anterior
          </button>

          <button
            type="button"
            class="me-workout-nav-button next"
            onclick="APP._navegarEjercicio(1)"
            ${
              idxEjercicioActual === ejerciciosEntreno.length - 1
                ? "disabled"
                : ""
            }
          >
            Siguiente
            <i class="fa-solid fa-arrow-right"></i>
          </button>

        </section>

        <div class="me-workout-main-card">

        <!-- =====================================
            CABECERA DEL EJERCICIO
            ===================================== -->

        <section class="me-workout-top-grid">

          <!-- INFORMACIÓN -->
          <div class="me-workout-title-card">

            <div class="me-workout-exercise-number">
              ${ej.superserieId ? `RONDA ${rondaSuperserie}/3 · ${ej.id === "curl-inclinado-alterno-supinacion" ? "A · CURL INCLINADO" : "B · ELEVACIONES LATERALES"}` : `EJERCICIO ${idxEjercicioActual + 1} DE ${total}`}
            </div>

            <h1 class="me-workout-title">
              ${ej.nombre}
            </h1>

            <div class="me-workout-group">
              ${ej.grupo}
            </div>

            <div class="me-workout-progress-panel">
              <div><span>Series completadas</span><strong>${seriesActualesEntreno.length}/${seriesObjetivoEjercicio}</strong></div>
              <div class="me-workout-progress-track"><span style="width:${Math.min(100, Math.round((seriesActualesEntreno.length / seriesObjetivoEjercicio) * 100))}%"></span></div>
            </div>

            <details class="me-workout-tips">
              <summary>
                <i class="fa-solid fa-lightbulb"></i>
                Consejos y material
              </summary>
              <div class="me-workout-tips-content">
                <ul>${consejosHtml}</ul>
                ${ej.superserieId ? "" : `<ul class="me-workout-tips-errors">${erroresHtml}</ul>`}
                <p><strong>Material:</strong> ${ExerciseLibrary._escapar((ej.material || ["No especificado"]).join(", "))}</p>
              </div>
            </details>

            <div class="me-workout-image-card">

              ${
                ej.superserieId && parSuperserie.length === 2
                  ? `<div class="superset-gif-pair">${parSuperserie.map((item, index) => `<figure><img src="${item.urlGif}" alt="GIF ${index ? "B · Elevaciones laterales" : "A · Curl inclinado"}" loading="lazy" onerror="this.onerror=null;this.src='img/logo-nicogym-600.jpg';"><figcaption>${index ? "B · Elevaciones laterales" : "A · Curl inclinado"}</figcaption></figure>`).join("")}</div>`
                  : ej.urlGif
                  ? `
                    <img
                      src="${ej.urlGif}"
                      class="me-workout-exercise-image"
                      onclick="UI.abrirLightbox(this.src)"
                      alt="${ej.nombre}"
                      loading="lazy"
                      onerror="this.onerror=null; this.src='img/logo-nicogym-600.jpg'; this.alt='NicoGym';"
                    >

                    <button
                      type="button"
                      class="me-workout-image-button"
                      onclick="UI.abrirLightbox('${ej.urlGif}')"
                      aria-label="Ampliar imagen del ejercicio"
                    >
                      <i class="fa-solid fa-expand"></i>
                    </button>
                  `
                  : `
                    <div class="me-workout-image-fallback">
                      <i class="fa-solid fa-dumbbell"></i>
                    </div>
                  `
              }

            </div>

          </div>


        </section>


        <!-- =====================================
            ZONA DE ENTRENAMIENTO
            ===================================== -->

              <!-- CARGA AJUSTABLE -->
          <div class="me-workout-load-card">
            <div class="me-workout-load-content">
              <div class="me-workout-load-title">
                <i class="fa-solid fa-dumbbell"></i>
                ${etiquetaCarga}
              </div>
              
              ${ej.esSerieCalentamiento && seriesActualesEntreno.length === 0 ? `
                <label class="me-workout-load-manual-label" for="mePesoCalentamiento">${ej.id === "press-banca-barra" ? "Discos del calentamiento (kg)" : "Peso de calentamiento (kg)"}</label>
                <input class="me-workout-load-manual-input" type="number" id="mePesoCalentamiento" min="0" max="500" step="0.5" value="${ej.id === "press-banca-barra" ? (pesosSeriesActualesEntreno.length ? Math.max(0, Number(pesosSeriesActualesEntreno[0]) - obtenerPesoBarraPressBanca()) : 0) : (pesosSeriesActualesEntreno[0] || 30)}" aria-label="Peso de calentamiento en kilogramos">
                <div class="me-workout-load-hint" style="margin-top:4px;font-size:9px;color:var(--text-muted);">Esta serie queda marcada aparte y no cuenta entre las efectivas.</div>
                ${usaMancuernas ? `<div class="me-workout-load-hint">Registra el peso de una mancuerna.</div>` : ""}
                ${ej.id === "press-banca-barra" ? `<div class="me-workout-load-hint">Introduce solo los discos; se suman ${obtenerPesoBarraPressBanca()} kg de barra.</div>` : ""}
              ` : ej.tipoCarga && ej.id !== "press-banca-barra" ? `
                <div class="me-workout-load-value" style="cursor: pointer;" onclick="APP._abrirSelectorPeso('${ej.nombre}')">
                  <span id="mePesoEjercicioDisplay" style="font-size: 24px; font-weight: 900; color: #d7a126;">
                    ${pesoActualEntreno || '—'}
                  </span> kg
                </div>
                <div class="me-workout-load-subtitle">
                  ${usaMancuernas ? "Peso de una mancuerna" : ej.tipoCarga === WEIGHTS?.TIPOS?.BARRA_LARGA ? "Barra" : "Por mancuerna"}
                </div>
                <div class="me-workout-load-hint" style="margin-top:4px;font-size:9px;color:var(--text-muted);">
                  <i class="fa-solid fa-pen"></i> Toca para elegir el peso
                </div>
                <label class="me-workout-load-manual-label" for="mePesoSerie" style="margin-top:10px;">Peso de esta serie (kg)</label>
                <input class="me-workout-load-manual-input" type="number" id="mePesoSerie" min="0.1" max="500" step="0.5" value="${pesoActualEntreno || ""}" aria-label="Peso de esta serie en kilogramos">
              ` : `
                <label class="me-workout-load-manual-label" for="mePeso">${ej.id === "press-banca-barra" ? "Peso de los discos en total" : ExerciseLibrary._escapar(etiquetaCargaManual)} (kg)</label>
                <input class="me-workout-load-manual-input" type="number" id="mePeso" min="0" max="500" step="0.5" value="${pesoActualEntreno}" placeholder="${ExerciseLibrary._escapar(textoCargaManualCero)}" aria-label="${ExerciseLibrary._escapar(etiquetaCargaManual)} en kilogramos">
                ${ej.id === "press-banca-barra" ? `<div class="me-workout-load-hint">Se añadirán ${obtenerPesoBarraPressBanca()} kg de barra al peso introducido.</div>` : ""}
                ${ej.progresionCargaInversa ? `<div class="me-workout-load-hint">Más kilos de asistencia hacen las repeticiones más fáciles.</div>` : ""}
              `}

              ${ej.id === "press-banca-barra" ? `
                <label class="me-workout-load-manual-label" for="mePesoBarra" style="margin-top:10px;">Peso de la barra (kg)</label>
                <input class="me-workout-load-manual-input" type="number" id="mePesoBarra" min="0" max="50" step="0.5" value="${obtenerPesoBarraPressBanca()}" onchange="APP._actualizarPesoBarraPressBanca(this.value)" aria-label="Peso de la barra en kilogramos">
              ` : ""}

              ${
                textoCarga
                  ? `
                    <div class="me-workout-load-detail">
                      <i class="fa-solid fa-circle"></i>
                      ${textoCarga}
                    </div>
                  `
                  : ""
              }
            </div>

            ${
              configuracionCarga
                ? `
                  <div class="me-workout-load-image">
                    ${this._renderVisualCarga(configuracionCarga, ej.tipoCarga)}
                  </div>
                `
                : ""
            }
          </div>

          <div class="me-workout-context">
            ${anteriorHtml}
            ${recordHtml}
          </div>

          <!-- REPETICIONES -->
          <div class="me-workout-reps-card">

            <div class="me-workout-reps-title">
              ${ej.esSerieCalentamiento && seriesActualesEntreno.length === 0 ? `${usaSegundos ? "DURACIÓN" : "REPETICIONES"} · SERIE DE CALENTAMIENTO` : `${usaSegundos ? "DURACIÓN" : "REPETICIONES"} DE LA SERIE ${Math.max(1, seriesActualesEntreno.length + (ej.esSerieCalentamiento ? 0 : 1))}`}
            </div>

            <div class="me-workout-reps-row">

              <button
                type="button"
                class="me-workout-reps-button"
                onclick="APP._ajustarReps(-1)"
                aria-label="${usaSegundos ? "Restar un segundo" : "Restar repetición"}"
              >
                <i class="fa-solid fa-minus"></i>
              </button>

              <input
                type="number"
                id="meRepsSerie"
                class="me-workout-reps-input"
                min="1"
                max="100"
                step="1"
                value="${ej.repsSugeridas?.[seriesActualesEntreno.length] || repsObjetivoEjercicio}"
              >

              <button
                type="button"
                class="me-workout-reps-button"
                onclick="APP._ajustarReps(1)"
                aria-label="${usaSegundos ? "Añadir un segundo" : "Añadir repetición"}"
              >
                <i class="fa-solid fa-plus"></i>
              </button>

            </div>

            <div class="me-workout-reps-target">
              ${ej.esSerieCalentamiento && seriesActualesEntreno.length === 0 ? "Usa menos peso para calentar; esta serie se guarda aparte de las efectivas." : `Objetivo: ${ej.superserieId ? `3 rondas × ${ej.reps}` : `3 series efectivas × 8–12`} ${usaSegundos ? "segundos" : "reps"}`}
            </div>
            ${!usaSegundos ? `<label class="exercise-technique-check"><input type="checkbox" id="meTecnicaCorrecta" ${registro?.tecnicaCorrecta === true ? "checked" : ""}><span>La técnica ha sido correcta en todas las series</span></label>` : ""}

          </div>

          <!-- GUARDAR -->
          <button
            type="button"
            class="me-workout-save-button"
            onclick="APP._guardarSerie()"
            ${seriesActualesEntreno.length >= seriesObjetivoEjercicio ? "disabled" : ""}
          >

            <span class="me-workout-save-main">
              <i class="fa-solid fa-check"></i>
              ${ej.esSerieCalentamiento && seriesActualesEntreno.length === 0 ? "Guardar serie de calentamiento" : `Guardar serie ${Math.max(1, seriesActualesEntreno.length + (ej.esSerieCalentamiento ? 0 : 1))}`}
            </span>

            <span class="me-workout-save-sub">
              ${ej.esSerieCalentamiento && seriesActualesEntreno.length === 0 ? "Primero, una serie ligera" : `Serie ${Math.max(1, seriesActualesEntreno.length + (ej.esSerieCalentamiento ? 0 : 1))} de ${obtenerSeriesObjetivoEjercicio(ej)}`}
            </span>

          </button>

          ${puedeCambiarFinalizacion ? `<button type="button" class="btn btn-ghost btn-block" onclick="APP._alternarFinalizacionActual()">${ejercicioFinalizado ? "Desmarcar ejercicio" : "Marcar ejercicio como finalizado"}</button>` : ""}

          <button type="button" class="btn btn-ghost btn-block" onclick="APP._omitirEjercicio()">
            Omitir este ejercicio y continuar
          </button>

        </section>

        </div>


        <!-- =====================================
            SERIES
            ===================================== -->

        <section class="me-workout-series-grid">

          ${seriesHtml}

        </section>


      </div>
    `;

    // ==========================================
    // SCROLL ARRIBA
    // ==========================================

    document.getElementById("modoEntreno").scrollTop = 0;

    // No hacemos autofocus para no abrir el teclado
    // accidentalmente en dispositivos táctiles.
  },


  _controlesNavegacion() {
    const esPrimero = idxEjercicioActual === 0;
    const esUltimo = idxEjercicioActual === ejerciciosEntreno.length - 1;

    return `
          <div class="me-navegacion" aria-label="Navegación entre ejercicios">
              <button
                  class="btn btn-ghost me-nav-btn"
                  type="button"
                  onclick="APP._navegarEjercicio(-1)"
                  ${esPrimero ? "disabled" : ""}
                  aria-label="Ejercicio anterior">
                  <i class="fa-solid fa-arrow-left"></i> Anterior
              </button>

              <button
                  class="btn btn-ghost me-nav-btn"
                  type="button"
                  onclick="APP._navegarEjercicio(1)"
                  ${esUltimo ? "disabled" : ""}
                  aria-label="Ejercicio siguiente">
                  Siguiente <i class="fa-solid fa-arrow-right"></i>
              </button>
          </div>`;
  },

  _navegarEjercicio(direccion) {
    const siguienteIndice = idxEjercicioActual + direccion;
    if (siguienteIndice < 0 || siguienteIndice >= ejerciciosEntreno.length)
      return;
    idxEjercicioActual = siguienteIndice;
    document.getElementById("meCompletadoMsg").classList.add("hidden");
    this._mostrarEjercicio();
  },
  _ajustarReps(delta) {
    const input = document.getElementById("meRepsSerie");

    if (!input) return;

    let valor = parseInt(input.value, 10);

    if (!Number.isFinite(valor)) {
      valor = obtenerRepsObjetivoEjercicio(ejerciciosEntreno[idxEjercicioActual]);
    }

    valor += delta;

    valor = Math.max(1, Math.min(100, valor));

    input.value = valor;
  },

  _capturarNotaSesion() {
    // El modo de entrenamiento ya no incluye notas de sesión.
  },

    _abrirSelectorPeso(nombreEjercicio) {
    const ej = ejerciciosEntreno[idxEjercicioActual];
    
    if (!ej || !ej.tipoCarga) {
      UI.toast("Este ejercicio no tiene selector de peso", "error");
      return;
    }

    const tipo = ej.tipoCarga;
    const configuraciones = WEIGHTS.obtenerConfiguraciones(tipo);
    const pesoActual = pesoActualEntreno || this.pesoSesionEntreno;

    // Buscar la configuración actual para seleccionarla en el desplegable
    const configuracionActual = this._buscarConfiguracionCarga(tipo, pesoActual);

    const modalContent = `
      <div class="me-selector-peso-page" style="box-shadow: none; border: none;">
        <div class="me-selector-peso-header">
          <div class="me-selector-peso-kicker">
            🏋️ AJUSTE DE CARGA
          </div>
          <div class="me-selector-peso-title" style="font-size: 18px;">
            ${ej.nombre}
          </div>
          <div class="me-selector-peso-subtitle">
            Cambia el peso para este ejercicio
          </div>
        </div>

        <div class="me-selector-peso-layout" style="grid-template-columns: 1fr; border: none; background: transparent;">
          <div class="me-selector-peso-left" style="padding: 0; background: transparent;">
            <label class="me-peso-selector-wrap" for="mePesoModal">
              <span class="me-peso-selector-label">Peso a utilizar</span>
              <span class="me-peso-selector-control">
                <i class="fa-solid fa-weight-hanging"></i>
                <select id="mePesoModal">
                  ${configuraciones
                    .map((config) => `
                      <option value="${config.peso}" ${Math.abs(Number(config.peso) - Number(pesoActual)) < 0.001 ? "selected" : ""}>
                        ${config.peso} kg
                      </option>
                    `)
                    .join("")}
                </select>
                <i class="fa-solid fa-chevron-down"></i>
              </span>
            </label>

            <div class="me-peso-info">
              <i class="fa-solid fa-circle-info"></i>
              <span>
                El peso se guardará solo para <strong>${ej.nombre}</strong>
              </span>
            </div>
          </div>

          <div class="me-selector-peso-right" style="height: 180px; min-height: 180px; border-top: 1px solid var(--border);">
            <div class="me-preview-header">
              <i class="fa-regular fa-eye"></i>
              VISTA PREVIA
            </div>
            <div id="meCargaVisualModal" class="me-selector-preview" style="height: 130px; min-height: 130px;">
              ${this._renderVisualCarga(configuracionActual || configuraciones[0], tipo)}
            </div>
          </div>
        </div>

        <div class="me-selector-confirmacion" style="border-top: 1px solid var(--border);">
          <button
            type="button"
            class="btn btn-success btn-block me-selector-confirmar"
            id="btnConfirmarPesoModal"
          >
            <i class="fa-solid fa-check"></i>
            Aplicar peso
          </button>
        </div>
      </div>
    `;

    // Abrir el modal con el selector
    Modal.abrir(modalContent);

    // Configurar el desplegable
    const select = document.getElementById("mePesoModal");
    const visual = document.getElementById("meCargaVisualModal");
    const confirmarBtn = document.getElementById("btnConfirmarPesoModal");

    select.addEventListener("change", () => {
      const peso = Number(select.value);
      const config = this._buscarConfiguracionCarga(tipo, peso);
      
      if (visual) {
        visual.innerHTML = this._renderVisualCarga(config, tipo);
      }
    });

    // Configurar el botón de confirmar
    confirmarBtn.addEventListener("click", () => {
      const nuevoPeso = Number(select.value);
      
      if (!Number.isFinite(nuevoPeso) || nuevoPeso <= 0) {
        UI.toast("Introduce un peso válido", "error");
        return;
      }

      // Guardar el peso ajustado
      if (!STATE.pesosAjustados) STATE.pesosAjustados = {};
      STATE.pesosAjustados[nombreEjercicio] = nuevoPeso;
      
      // Actualizar variables globales (SOLO el peso del ejercicio)
      pesoActualEntreno = nuevoPeso;
      
      // Actualizar el registro en el historial
      const hoy = UI.getHoy();
      const dia = ejerciciosEntreno[0]?.dia;
      const entrenamiento = STATE.historialEntrenos.find(
        (e) => e.fecha === hoy && e.dia === dia,
      );

      if (entrenamiento) {
        const registro = entrenamiento.ejercicios.find(
          (e) => e.nombre === nombreEjercicio,
        );

        if (registro) {
          registro.peso = nuevoPeso;
        }
      }

      Storage._save();

      // Cerrar el modal y actualizar la vista
      Modal.cerrar();
      this._mostrarEjercicio();
      
      UI.toast(`⚙️ Peso ajustado a ${nuevoPeso} kg para ${nombreEjercicio}`, "info");
    });
  },

  _guardarSerie() {
    const ej = ejerciciosEntreno[idxEjercicioActual];
    if (!ej || this._guardandoSerie) return;
    const pesoId = ej.esSerieCalentamiento && seriesActualesEntreno.length === 0
      ? "mePesoCalentamiento"
      : ej.tipoCarga && ej.id !== "press-banca-barra" ? "mePesoSerie" : "mePeso";
    const pesoActual = document.getElementById(pesoId)?.value ?? "";
    const repsActuales = document.getElementById("meRepsSerie")?.value ?? "";
    const usaSegundos = /\b(?:s|seg(?:undos?)?)\b/i.test(String(ej.reps || ""));
    Modal.abrir(`
      <div class="me-set-review">
        <h2>Revisar serie</h2>
        <p>${escapeHTML(ej.nombre)} · comprueba los datos antes de guardarlos.</p>
        <label for="meRevisionPeso">${ej.id === "press-banca-barra" ? `Discos (kg; se suman ${obtenerPesoBarraPressBanca()} kg de barra)` : "Peso (kg)"}</label>
        <input id="meRevisionPeso" type="number" min="0" max="500" step="0.5" value="${escapeHTML(String(pesoActual))}" inputmode="decimal">
        <label for="meRevisionReps">${usaSegundos ? "Duración (segundos)" : "Repeticiones"}</label>
        <input id="meRevisionReps" type="number" min="1" max="100" step="1" value="${escapeHTML(String(repsActuales))}" inputmode="numeric">
        <div class="me-set-review-actions">
          <button type="button" class="btn btn-ghost" onclick="Modal.cerrar()">Volver</button>
          <button type="button" class="btn btn-primary" onclick="APP._confirmarGuardarSerie('${pesoId}')">Confirmar serie</button>
        </div>
      </div>`);
  },

  _actualizarPesoBarraPressBanca(valor) {
    const peso = Number(valor);
    if (!Number.isFinite(peso) || peso < 0 || peso > 50) {
      UI.toast("Introduce un peso de barra entre 0 y 50 kg", "error");
      return;
    }
    STATE.config.pesoBarraPressBanca = peso;
    Storage._save();
    this._mostrarEjercicio();
  },

  _confirmarGuardarSerie(pesoId) {
    this._prepararAvisoSonoro();
    const peso = document.getElementById("meRevisionPeso")?.value;
    const reps = document.getElementById("meRevisionReps")?.value;
    const pesoInput = document.getElementById(pesoId);
    const repsInput = document.getElementById("meRepsSerie");
    if (pesoInput) pesoInput.value = peso;
    if (repsInput) repsInput.value = reps;
    Modal.cerrar();
    this._guardarSerieConfirmada();
  },

  _confirmarAvisosRegistro(mensajes) {
    return new Promise((resolve) => {
      Modal.abrir(`
        <div class="me-set-review">
          <h2>Revisa este registro</h2>
          <ul>${mensajes.map((mensaje) => `<li>${escapeHTML(mensaje)}</li>`).join("")}</ul>
          <div class="me-set-review-actions">
            <button type="button" class="btn btn-ghost" id="meAvisoRevisar">Revisar datos</button>
            <button type="button" class="btn btn-primary" id="meAvisoGuardar">Guardar igualmente</button>
          </div>
        </div>`);
      const contenido = document.getElementById("modalGlobalContent");
      const botonCerrar = document.querySelector("#modalGlobal .modal-close");
      const terminar = (guardar) => {
        document.removeEventListener("keydown", alPulsarEscape);
        botonCerrar?.removeEventListener("click", alCerrar);
        Modal.cerrar();
        resolve(guardar);
      };
      const alCerrar = () => terminar(false);
      const alPulsarEscape = (event) => {
        if (event.key === "Escape") terminar(false);
      };
      contenido.querySelector("#meAvisoRevisar").addEventListener("click", () => terminar(false), { once: true });
      contenido.querySelector("#meAvisoGuardar").addEventListener("click", () => terminar(true), { once: true });
      botonCerrar?.addEventListener("click", alCerrar, { once: true });
      document.addEventListener("keydown", alPulsarEscape);
    });
  },

  async _guardarSerieConfirmada() {
    const ej = ejerciciosEntreno[idxEjercicioActual];
    const seriesObjetivo = obtenerSeriesEntrenoEjercicio(ej);
    const usaSegundos = /\b(?:s|seg(?:undos?)?)\b/i.test(String(ej.reps || ""));
    const pesoManual = Number(document.getElementById("mePeso")?.value || 0);
    const pesoSerie = Number(document.getElementById("mePesoSerie")?.value);
    const pesoCalentamiento = Number(document.getElementById("mePesoCalentamiento")?.value);
    const pesoIntroducido = ej.esSerieCalentamiento && seriesActualesEntreno.length === 0
      ? pesoCalentamiento
      : ej.tipoCarga && ej.id !== "press-banca-barra" ? pesoSerie : pesoManual;
    const peso = pesoIntroducido + (ej.id === "press-banca-barra" ? obtenerPesoBarraPressBanca() : 0);
    const reps = parseInt(document.getElementById("meRepsSerie")?.value, 10);

    if (!Number.isFinite(pesoIntroducido) || pesoIntroducido < 0 || (ej.tipoCarga && ej.id !== "press-banca-barra" && peso === 0)) {
      UI.toast(
        ej.tipoCarga
          ? "Introduce un peso válido"
          : ej.progresionCargaInversa
            ? "Introduce una asistencia válida"
            : "Introduce una carga adicional válida",
        "error",
      );
      return;
    }
    if (!Number.isInteger(reps) || reps < 1 || reps > 100) {
      UI.toast(usaSegundos ? "Introduce una duración entre 1 y 100 segundos" : "Introduce entre 1 y 100 repeticiones", "error");
      return;
    }
    if (seriesActualesEntreno.length >= seriesObjetivo) {
      UI.toast("Este ejercicio ya está completado", "info");
      return;
    }
    if (this._guardandoSerie) return;
    this._guardandoSerie = true;
    const hoyAviso = UI.getHoy();
    const sesionAviso = STATE.historialEntrenos.find((sesion) => sesion.fecha === hoyAviso && sesion.dia === ej.dia);
    const registroAviso = sesionAviso?.ejercicios?.find((item) => coincideRegistroEjercicio(item, ej));
    const avisosMostrados = Array.isArray(registroAviso?.avisosMostrados) ? registroAviso.avisosMostrados : [];
    const clavesAviso = [];
    const mensajesAviso = [];
    const completaraEjercicio = seriesActualesEntreno.length + 1 >= seriesObjetivo;
    if (completaraEjercicio) {
      const repsFinales = [...seriesActualesEntreno, reps];
      const pesosFinales = [...pesosSeriesActualesEntreno, peso];
      if (!avisosMostrados.includes("series-incompletas") && (repsFinales.some((valor) => !Number.isInteger(valor) || valor < 1) || pesosFinales.length !== repsFinales.length || pesosFinales.some((valor) => !Number.isFinite(valor) || valor < 0))) {
        mensajesAviso.push("Hay alguna serie sin peso o sin repeticiones. Revisa antes de finalizar.");
        clavesAviso.push("series-incompletas");
      }
    }
    if (completaraEjercicio && !avisosMostrados.includes("salto-peso")) {
      const historialAnterior = typeof ExerciseProgression !== "undefined"
        ? ExerciseProgression.historial(ej).filter((sesion) => sesion.fecha !== hoyAviso)
        : [];
      const pesosAnteriores = historialAnterior.flatMap((sesion) => sesion.pesos || []).map(Number).filter(Number.isFinite);
      const maximoAnterior = Math.max(0, ...pesosAnteriores);
      const maximoHoy = Math.max(peso, ...pesosSeriesActualesEntreno);
      if (maximoAnterior > 0 && maximoHoy > maximoAnterior * 1.3) {
        const porcentaje = Math.round(((maximoHoy / maximoAnterior) - 1) * 100);
        mensajesAviso.push(`Este peso es un ${porcentaje} % más que tu máximo anterior (${maximoAnterior} kg). ¿Seguro?`);
        clavesAviso.push("salto-peso");
      }
    }
    const esUnilateral = /unilateral|por lado|una mano|a una mano|one.?arm|one.?hand/i.test(`${ej.id || ""} ${ej.nombre || ""} ${ej.reps || ""}`);
    if (completaraEjercicio && esUnilateral && !avisosMostrados.includes("unilateral-lados")) {
      mensajesAviso.push("Este ejercicio es unilateral y la app no separa los lados. ¿Has registrado ambos? Si falta uno, revisa antes de guardar.");
      clavesAviso.push("unilateral-lados");
    }
    if (mensajesAviso.length && !await this._confirmarAvisosRegistro(mensajesAviso)) {
      this._guardandoSerie = false;
      return;
    }
    if (CONFIG.TEMPORIZADOR_DESCANSO) void this._solicitarWakeLock(true);

    pesoActualEntreno = peso;
    seriesActualesEntreno.push(reps);
    pesosSeriesActualesEntreno.push(peso);

    const hoy = UI.getHoy();
    const dia = ej.dia;
    let entrenamiento = STATE.historialEntrenos.find(
      (e) => e.fecha === hoy && e.dia === dia,
    );
    if (!entrenamiento) {
      entrenamiento = {
        fecha: hoy,
        dia,
        tipo: getResumenRutinaDelDia(dia),
        ejercicios: [],
      };
      STATE.historialEntrenos.push(entrenamiento);
    }
    if (ROUTINES_B[dia] && !["A", "B"].includes(entrenamiento.varianteRutina)) {
      entrenamiento.varianteRutina = obtenerVarianteRutinaSeleccionada(dia, hoy);
    }
    let registro = entrenamiento.ejercicios.find((e) => coincideRegistroEjercicio(e, ej));

    const configuracionCarga =
      typeof WEIGHTS !== "undefined" && ej.tipoCarga && ej.id !== "press-banca-barra"
        ? WEIGHTS.buscar(peso, ej.tipoCarga)
        : null;

    if (!registro) {
      registro = {
        exerciseId: ej.id,
        nombre: ej.nombre,
        peso,
        reps: "",
        tipoCarga: ej.tipoCarga || null,
        tipo: ej.progresionCargaInversa
          ? "asistencia"
          : ej.tipoCarga || (peso === 0 ? "peso_corporal" : "manual"),
        discos: configuracionCarga
          ? {
              ...(configuracionCarga.discosPorLado || {}),
              ...(configuracionCarga.discosPorExtremo || {}),
            }
          : {},
        configuracionCarga: configuracionCarga
          ? { ...configuracionCarga }
          : null,
        series: 0,
        repsTotales: 0,
      };

      entrenamiento.ejercicios.push(registro);
    }

    if (ej.superserieId) {
      registro.superserieId = ej.superserieId;
      registro.rondas = [...(registro.rondas || []), seriesActualesEntreno.length];
    }

    registro.exerciseId = ej.id;
    registro.peso = peso;
    if (ej.id === "press-banca-barra") registro.pesoBarraIncluidaKg = obtenerPesoBarraPressBanca();
    registro.tipoCarga = ej.tipoCarga || null;
    registro.tipo = ej.progresionCargaInversa
      ? "asistencia"
      : ej.tipoCarga || (peso === 0 ? "peso_corporal" : "manual");
    registro.configuracionCarga = configuracionCarga
      ? { ...configuracionCarga }
      : null;

    registro.reps = seriesActualesEntreno.join(",");
    registro.pesos = [...pesosSeriesActualesEntreno];
    registro.seriesCalentamiento = ej.esSerieCalentamiento ? 1 : 0;
    registro.unidad = usaSegundos ? "segundos" : "reps";
    registro.series = seriesActualesEntreno.length;
    registro.repsTotales = seriesActualesEntreno.reduce((a, b) => a + b, 0);
    registro.tecnicaCorrecta = document.getElementById("meTecnicaCorrecta")?.checked === true;
    registro.timestamp = Date.now();
    if (clavesAviso.length) {
      registro.avisosMostrados = [...new Set([...(registro.avisosMostrados || []), ...clavesAviso])];
    }

    this._recalcularTotalesSesion();
    const ejerciciosDia = getEjerciciosPorDia(dia);
    const idxEjercicio = ejerciciosDia.findIndex((e) => e.id === ej.id);
    if (idxEjercicio >= 0) registro.ordenPrevisto = idxEjercicio + 1;
    if (
      idxEjercicio >= 0 &&
      seriesActualesEntreno.length >= seriesObjetivo
    ) {
      STATE.checks[`${dia}-${idxEjercicio}`] = true;
      registro.finalizadoAt = new Date().toISOString();
      entrenamiento.ejercicios
        .map((item, indice) => ({ item, indice }))
        .filter(({ item }) => item.finalizadoAt)
        .sort((a, b) => {
          const tiempoA = Date.parse(a.item.finalizadoAt);
          const tiempoB = Date.parse(b.item.finalizadoAt);
          return (Number.isFinite(tiempoA) ? tiempoA : 0) - (Number.isFinite(tiempoB) ? tiempoB : 0) || a.indice - b.indice;
        })
        .forEach(({ item }, indice) => { item.ordenReal = indice + 1; });
    }

    if (seriesActualesEntreno.length >= seriesObjetivo) {
      const totalReps = ej.esSerieCalentamiento
        ? seriesActualesEntreno.slice(1).reduce((total, serie) => total + serie, 0)
        : registro.repsTotales;
      const date = new Date().toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
      if (peso > 0 && !ej.progresionCargaInversa && Records.actualizar(ej.nombre, peso, totalReps, date)) {
        recordsConseguidos.push(ej.nombre);
        UI.toast("🏆 ¡Nuevo récord!", "success");
      }
      Storage._save();
      this._mostrarMensajeCompletado(`${ej.nombre} · ${seriesObjetivo} series completadas`);
      seriesActualesEntreno = [];
      pesosSeriesActualesEntreno = [];

      const ejerciciosRutina = getEjerciciosPorDia(dia);
      const rutinaCompleta = ejerciciosRutina.length > 0 && ejerciciosRutina.every((_, indice) => STATE.checks[`${dia}-${indice}`] === true);
      const indiceCardio = ejerciciosEntreno.findIndex((ejercicio) => ejercicio.esCaminata);
      if (rutinaCompleta && indiceCardio >= 0 && !cardioCompletado) {
        idxEjercicioActual = indiceCardio;
        setTimeout(() => this._mostrarEjercicio(), CONFIG.TIEMPO_MSG_COMPLETADO);
      } else if (rutinaCompleta) {
        setTimeout(
          () => this._finalizarEntreno(),
          CONFIG.TIEMPO_MSG_COMPLETADO + 300,
        );
      } else {
        const siguientePendiente = ejerciciosEntreno.findIndex((ejercicio, indice) => {
          if (ejercicio.esCaminata) return false;
          return !STATE.checks[`${dia}-${indice}`];
        });
        const indiceEjercicioAnterior = idxEjercicioActual;
        idxEjercicioActual = siguientePendiente >= 0 ? siguientePendiente : Math.min(idxEjercicioActual + 1, ejerciciosEntreno.length - 1);
        const cambioEjercicio = idxEjercicioActual !== indiceEjercicioAnterior;
        if (ej.superserieId && ej.id === "curl-inclinado-alterno-supinacion") {
          setTimeout(() => this._mostrarEjercicio(), CONFIG.TIEMPO_MSG_COMPLETADO);
        } else if (CONFIG.TEMPORIZADOR_DESCANSO)
        setTimeout(() => this._mostrarDescanso(
          cambioEjercicio ? DESCANSO_ENTRE_EJERCICIOS : ej.descanso || 90,
          cambioEjercicio,
        ), CONFIG.TIEMPO_MSG_COMPLETADO);
        else
        setTimeout(
          () => this._mostrarEjercicio(),
          CONFIG.TIEMPO_MSG_COMPLETADO,
        );
      }
      this._guardandoSerie = false;
    } else {
      Storage._save();
      UI.toast(
        `Serie ${seriesActualesEntreno.length}/${seriesObjetivo} guardada`,
        "success",
      );
      this._guardandoSerie = false;
      if (ej.superserieId) {
        const pareja = ejerciciosEntreno.findIndex((item, indice) => indice !== idxEjercicioActual && item.superserieId === ej.superserieId);
        const siguienteIndice = ej.id === "curl-inclinado-alterno-supinacion"
          ? pareja
          : ejerciciosEntreno.findIndex((item) => item.superserieId === ej.superserieId && item.id === "curl-inclinado-alterno-supinacion");
        if (siguienteIndice >= 0) idxEjercicioActual = siguienteIndice;
        if (ej.id === "elevaciones-laterales" && CONFIG.TEMPORIZADOR_DESCANSO) this._mostrarDescanso(90);
        else this._mostrarEjercicio();
      } else if (CONFIG.TEMPORIZADOR_DESCANSO) this._mostrarDescanso(ej.descanso || 60);
      else this._mostrarEjercicio();
    }
  },

  _alternarFinalizacionActual() {
    const ej = ejerciciosEntreno[idxEjercicioActual];
    if (!ej) return;
    const ejerciciosDia = getEjerciciosPorDia(ej.dia);
    const indice = ejerciciosDia.findIndex((ejercicio) => ejercicio.id === ej.id);
    if (indice < 0) return;
    const clave = `${ej.dia}-${indice}`;
    const sesion = STATE.historialEntrenos.find((item) => item.fecha === UI.getHoy() && item.dia === ej.dia);
    const registro = sesion?.ejercicios?.find((item) => coincideRegistroEjercicio(item, ej));
    if (!registro) return;

    if (STATE.checks[clave] === true) {
      delete STATE.checks[clave];
      delete registro.finalizadoAt;
      delete registro.ordenReal;
    } else {
      const parsed = parseReps(registro.reps);
      const pesos = parsed.valid ? obtenerPesosSeries(registro, parsed.series) : [];
      if (!parsed.valid || parsed.series.length < obtenerSeriesEntrenoEjercicio(ej) || pesos.length !== parsed.series.length || pesos.some((peso) => !Number.isFinite(Number(peso)))) {
        UI.toast("Completa todas las series con peso y repeticiones antes de finalizar", "error");
        return;
      }
      STATE.checks[clave] = true;
      registro.ordenPrevisto = indice + 1;
      registro.finalizadoAt = new Date().toISOString();
    }

    sesion.ejercicios
      .map((item, indiceRegistro) => ({ item, indiceRegistro }))
      .filter(({ item }) => item.finalizadoAt)
      .sort((a, b) => {
        const tiempoA = Date.parse(a.item.finalizadoAt);
        const tiempoB = Date.parse(b.item.finalizadoAt);
        return (Number.isFinite(tiempoA) ? tiempoA : 0) - (Number.isFinite(tiempoB) ? tiempoB : 0) || a.indiceRegistro - b.indiceRegistro;
      })
      .forEach(({ item }, indiceReal) => { item.ordenReal = indiceReal + 1; });

    Storage._save();
    this._mostrarEjercicio();
    const rutinaCompleta = ejerciciosDia.length > 0 && ejerciciosDia.every((_, indiceEjercicio) => STATE.checks[`${ej.dia}-${indiceEjercicio}`] === true);
    if (rutinaCompleta) setTimeout(() => this._finalizarEntreno(), CONFIG.TIEMPO_MSG_COMPLETADO + 200);
  },

  _omitirEjercicio() {
    const ej = ejerciciosEntreno[idxEjercicioActual];
    if (!ej) return;
    const indiceActual = idxEjercicioActual;
    if (STATE.checks[`${ej.dia}-${indiceActual}`] === true) {
      UI.toast("Este ejercicio ya está completado", "info");
      return;
    }
    if (seriesActualesEntreno.length) {
      const confirmar = window.confirm("Este ejercicio tiene series sin completar. ¿Quieres omitirlo y conservar las series que ya registraste?");
      if (!confirmar) return;
    }
    if (!ejerciciosOmitidosEntreno.includes(ej.id)) ejerciciosOmitidosEntreno.push(ej.id);
    seriesActualesEntreno = [];
    pesosSeriesActualesEntreno = [];
    const siguiente = ejerciciosEntreno.findIndex((ejercicio, indice) => {
      if (indice === indiceActual || ejerciciosOmitidosEntreno.includes(ejercicio.id)) return false;
      if (ejercicio.esCaminata) return !cardioCompletado;
      return STATE.checks[`${ejercicio.dia}-${indice}`] !== true;
    });
    if (siguiente >= 0) {
      idxEjercicioActual = siguiente;
      this._mostrarEjercicio();
      return;
    }
    this._finalizarEntreno();
  },

  _recalcularTotalesSesion() {
    totalPesoLevantadoEntreno = 0;
    totalVolumenEntreno = 0;
    totalSeriesEntreno = 0;
    totalRepsEntreno = 0;
    const hoy = UI.getHoy();
    const dia = ejerciciosEntreno[0]?.dia;
    const entrenamiento = STATE.historialEntrenos.find(
      (e) => e.fecha === hoy && e.dia === dia,
    );
    (entrenamiento?.ejercicios || []).forEach((ej) => {
      if (ej.tipo === "caminata" || ej.tipo === "cardio") return;
      const parsed = parseReps(ej.reps);
      if (!parsed.valid) return;
      const pesos = Array.isArray(ej.pesos) ? ej.pesos : parsed.series.map(() => Number(ej.peso) || 0);
      const esAsistencia = ej.tipo === "asistencia"
        || getExerciseDatabase().find((exercise) => exercise.id === ej.exerciseId)?.progresionCargaInversa;
      if (!esAsistencia) {
        totalPesoLevantadoEntreno += pesos.reduce((total, peso) => total + (Number(peso) || 0), 0);
        totalVolumenEntreno += parsed.series.reduce((total, reps, index) => total + (Number(pesos[index]) || 0) * reps, 0);
      }
      totalSeriesEntreno += parsed.series.length;
      totalRepsEntreno += parsed.total;
    });
  },

  _calcularProgresoGlobal() {
    const fuerza = ejerciciosEntreno.filter((e) => !e.esCaminata);
    const seriesObjetivoTotal = fuerza.reduce(
      (total, ejercicio) => total + obtenerSeriesEntrenoEjercicio(ejercicio),
      0,
    );
    const totalObjetivo = Math.max(
      1,
      seriesObjetivoTotal +
        ejerciciosEntreno.filter((e) => e.esCaminata).length,
    );
    const hoy = UI.getHoy();
    const dia = ejerciciosEntreno[0]?.dia;
    const entrenamiento = STATE.historialEntrenos.find(
      (e) => e.fecha === hoy && e.dia === dia,
    );
    let completadas = 0;
    fuerza.forEach((ej) => {
      const r = entrenamiento?.ejercicios?.find((x) => x.nombre === ej.nombre);
      const p = r ? parseReps(r.reps) : { valid: false, series: [] };
      if (p.valid)
        completadas += Math.min(obtenerSeriesEntrenoEjercicio(ej), p.series.length);
    });
    if (cardioCompletado) completadas++;
    return Math.min(100, Math.round((completadas / totalObjetivo) * 100));
  },

  _mostrarMensajeCompletado(nombre) {
    const msg = document.getElementById("meCompletadoMsg");
    msg.textContent = `✔ ${nombre} completado`;
    msg.classList.remove("hidden");
    if (msgCompletadoTimeout) clearTimeout(msgCompletadoTimeout);
  },

  _mostrarDescanso(duracion, entreEjercicios = false) {
    const ej = ejerciciosEntreno[idxEjercicioActual];
    const descanso = Number(duracion) || ej.descanso || 90;
    tiempoDescanso = descanso;
    finDescanso = Date.now() + descanso * 1000;

    const body = document.getElementById("meBody");
    body.innerHTML = `
            <div class="me-descanso me-descanso-modern">
              <div class="me-descanso-kicker"><i class="fa-solid fa-stopwatch"></i> Descanso</div>
              <div class="me-timer" id="meTimer">${tiempoDescanso}</div>
              <div class="me-timer-label">${entreEjercicios ? "Recupera antes del siguiente ejercicio" : "Recupera antes de la siguiente serie"}</div>
              <div class="me-descanso-next"><span>Siguiente</span><strong>${ej.nombre}</strong></div>
              <button class="btn btn-primary me-siguiente" onclick="APP._saltarDescanso()">
                <i class="fa-solid fa-forward"></i> Saltar descanso
              </button>
            </div>
                `;

    if (temporizadorDescanso) clearInterval(temporizadorDescanso);
    void this._solicitarWakeLock();
    temporizadorDescanso = setInterval(() => this._actualizarDescanso(), 1000);
  },

  async _solicitarWakeLock(anticipado = false) {
    if (!("wakeLock" in navigator) || document.visibilityState !== "visible") return;
    if (wakeLockDescanso && !wakeLockDescanso.released) return;
    if (wakeLockSolicitudPendiente) return;
    const solicitud = ++wakeLockSolicitud;
    wakeLockSolicitudPendiente = true;
    try {
      const wakeLock = await navigator.wakeLock.request("screen");
      if (
        solicitud !== wakeLockSolicitud ||
        (!finDescanso && !anticipado) ||
        document.visibilityState !== "visible"
      ) {
        if (solicitud === wakeLockSolicitud) wakeLockSolicitudPendiente = false;
        await wakeLock.release();
        return;
      }
      wakeLockSolicitudPendiente = false;
      wakeLockDescanso = wakeLock;
      wakeLock.addEventListener("release", () => {
        if (wakeLockDescanso === wakeLock) wakeLockDescanso = null;
      });
    } catch (error) {
      if (solicitud === wakeLockSolicitud) wakeLockSolicitudPendiente = false;
      console.warn("No se pudo mantener la pantalla activa durante el descanso:", error);
    }
  },

  _liberarWakeLock() {
    wakeLockSolicitud++;
    wakeLockSolicitudPendiente = false;
    if (!wakeLockDescanso) return;
    const wakeLock = wakeLockDescanso;
    wakeLockDescanso = null;
    if (!wakeLock.released) {
      wakeLock.release().catch((error) => {
        console.warn("No se pudo liberar el bloqueo de pantalla:", error);
      });
    }
  },

  _actualizarDescanso() {
    if (!finDescanso) return;
    tiempoDescanso = Math.max(0, Math.ceil((finDescanso - Date.now()) / 1000));
    const el = document.getElementById("meTimer");
    if (el) el.textContent = tiempoDescanso;
    if (tiempoDescanso > 0) return;

    if (temporizadorDescanso) clearInterval(temporizadorDescanso);
    temporizadorDescanso = null;
    finDescanso = 0;
    this._liberarWakeLock();
    this._avisarFinDescanso();
    document.getElementById("meCompletadoMsg")?.classList.add("hidden");
    this._mostrarEjercicio();
  },

  _prepararAvisoSonoro() {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) return;
    try {
      if (!audioContextDescanso) audioContextDescanso = new AudioContextConstructor();
    } catch (error) {
      console.warn("No se pudo preparar el sonido del temporizador:", error);
      return;
    }
    if (audioContextDescanso.state === "suspended") {
      audioContextDescanso.resume().catch((error) => {
        console.warn("No se pudo activar el sonido del temporizador:", error);
      });
    }
  },

  _avisarFinDescanso() {
    if (typeof navigator.vibrate === "function") {
      try {
        const vibrado = navigator.vibrate([300, 150, 300]);
        if (vibrado === false) console.warn("El dispositivo no permitió la vibración del temporizador.");
      } catch (error) {
        console.warn("No se pudo activar la vibración del temporizador:", error);
      }
    }
    if (!audioContextDescanso) return;
    if (audioContextDescanso.state === "suspended") {
      audioContextDescanso.resume()
        .then(() => this._reproducirAvisoSonoro())
        .catch((error) => console.warn("No se pudo reproducir el aviso sonoro:", error));
      return;
    }
    this._reproducirAvisoSonoro();
  },

  _reproducirAvisoSonoro() {
    if (!audioContextDescanso || audioContextDescanso.state !== "running") return;
    try {
      const ahora = audioContextDescanso.currentTime;
      const tono = audioContextDescanso.createOscillator();
      const volumen = audioContextDescanso.createGain();
      tono.frequency.setValueAtTime(880, ahora);
      volumen.gain.setValueAtTime(0.0001, ahora);
      volumen.gain.exponentialRampToValueAtTime(0.2, ahora + 0.02);
      volumen.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.6);
      tono.connect(volumen);
      volumen.connect(audioContextDescanso.destination);
      tono.start(ahora);
      tono.stop(ahora + 0.61);
    } catch (error) {
      console.warn("No se pudo reproducir el aviso sonoro:", error);
    }
  },

  _saltarDescanso() {
    if (temporizadorDescanso) {
      clearInterval(temporizadorDescanso);
      temporizadorDescanso = null;
    }
    finDescanso = 0;
    this._liberarWakeLock();
    document.getElementById("meCompletadoMsg").classList.add("hidden");
    this._mostrarEjercicio();
  },

  _mostrarCaminataComoEjercicio(ej, total, progreso) {
    const body = document.getElementById("meBody");
    document.getElementById("meProgresoTexto").textContent =
      `${idxEjercicioActual + 1} / ${total}`;
    document.getElementById("meProgresoFill").style.width = `${progreso}%`;
    document.getElementById("meProgresoInfo").textContent =
      `${progreso}% · Último ejercicio`;
    document.getElementById("meCompletadoMsg").classList.add("hidden");
    body.innerHTML = `
                    ${this._controlesNavegacion()}
                    <div class="me-caminata-card">
                        <div class="me-ej-numero">Ejercicio ${idxEjercicioActual + 1} de ${total}</div>
                        <div class="me-caminata-icon"><i class="fa-solid fa-person-walking"></i></div>
                        <div class="me-caminata-tag">Cardio suave</div>
                        <div class="me-caminata-title">${ej.cardio?.maquina || 'Cinta'}</div>
                        <div class="me-caminata-time">${ej.cardio?.min || 10}–${ej.cardio?.max || 15} minutos</div>
                        <div class="me-caminata-note">Hazlo al final del entrenamiento a un ritmo cómodo.${ej.cardio?.opcionalExtra ? ' Si acabas pronto y te encuentras bien, puedes alargarlo un poco.' : ''}</div>
                        <button class="btn btn-primary btn-block" onclick="APP._completarCaminataComoEjercicio()">
                            <i class="fa-solid fa-check"></i> He terminado el cardio
                        </button>
                    </div>`;
    document.getElementById("modoEntreno").scrollTop = 0;
  },

  _completarCaminataComoEjercicio() {
    const ej = ejerciciosEntreno[idxEjercicioActual];
    const hoy = UI.getHoy();
    let entrenamientoExistente = STATE.historialEntrenos.find(
      (e) => e.fecha === hoy && e.dia === ej.dia,
    );
    const registroCardio = {
      nombre: ej.nombre,
      tipo: "cardio",
      minutos: `${ej.cardio?.min || 10}-${ej.cardio?.max || 15}`,
      maquina: ej.cardio?.maquina || 'Cinta',
      notas: "",
    };
    if (entrenamientoExistente) {
      const existente = entrenamientoExistente.ejercicios.find(
        (e) => e.nombre === ej.nombre,
      );
      if (existente) Object.assign(existente, registroCardio);
      else entrenamientoExistente.ejercicios.push(registroCardio);
    } else {
      STATE.historialEntrenos.push({
        fecha: hoy,
        dia: ej.dia,
        tipo: getResumenRutinaDelDia(ej.dia),
        ejercicios: [registroCardio],
      });
    }
    cardioCompletado = true;
    Storage._save();
    this._mostrarMensajeCompletado(ej.nombre);
    idxEjercicioActual++;
    setTimeout(
      () => this._finalizarEntreno(),
      CONFIG.TIEMPO_MSG_COMPLETADO + 200,
    );
  },

  _finalizarEntreno() {
    if (temporizadorDescanso) {
      clearInterval(temporizadorDescanso);
      temporizadorDescanso = null;
    }
    finDescanso = 0;
    this._liberarWakeLock();
    if (msgCompletadoTimeout) clearTimeout(msgCompletadoTimeout);

    const tiempoEmpleado = Math.max(
      1,
      Math.round((Date.now() - startTimeEntreno) / 60000),
    );
    const dia = ejerciciosEntreno[0]?.dia || "";
    const hoyStr = UI.getHoy();
    const ejerciciosDia = getEjerciciosPorDia(dia);
    const entrenamiento = STATE.historialEntrenos.find(
      (e) => e.fecha === hoyStr && e.dia === dia,
    );
    const indicePendiente = ejerciciosEntreno.findIndex((ejercicio) => {
      if (ejerciciosOmitidosEntreno.includes(ejercicio.id)) return false;
      if (ejercicio.esCaminata) return !cardioCompletado;
      const registro = entrenamiento?.ejercicios?.find((item) => coincideRegistroEjercicio(item, ejercicio));
      const repeticiones = registro ? parseReps(registro.reps) : { valid: false, series: [] };
      return !repeticiones.valid || repeticiones.series.length < obtenerSeriesEntrenoEjercicio(ejercicio);
    });
    if (indicePendiente >= 0) {
      idxEjercicioActual = indicePendiente;
      this._mostrarEjercicio();
      UI.toast("Completa las series de todos los ejercicios antes de finalizar", "error");
      return;
    }
    if (!STATE.diasEntrenados.includes(hoyStr))
      STATE.diasEntrenados.push(hoyStr);
    STATE.entrenamientoPendiente = null;
    Storage._save();

    const body = document.getElementById("meBody");
    body.innerHTML = `
                    <div class="me-completado-final">
                        <div class="me-feliz">🏆</div>
                        <div class="me-titulo">¡Entrenamiento completado!</div>
                        <div class="me-sub">${CONFIG.NOMBRES_DIAS[dia]} · ${tiempoEmpleado} min</div>
                        <div class="me-resumen-grid">
                            <div class="me-res-item"><div class="me-res-valor">${ejerciciosDia.length}</div><div class="me-res-label">Ejercicios</div></div>
                            <div class="me-res-item"><div class="me-res-valor">${totalSeriesEntreno}</div><div class="me-res-label">Series</div></div>
                            <div class="me-res-item"><div class="me-res-valor">${totalRepsEntreno}</div><div class="me-res-label">Repeticiones</div></div>
                            <div class="me-res-item"><div class="me-res-valor">${totalPesoLevantadoEntreno.toFixed(1)}</div><div class="me-res-label">Carga × series (kg)</div></div>
                            <div class="me-res-item"><div class="me-res-valor">${Math.round(totalVolumenEntreno)}</div><div class="me-res-label">Volumen (kg)</div></div>
                            <div class="me-res-item"><div class="me-res-valor">${recordsConseguidos.length}</div><div class="me-res-label">Récords</div></div>
                        </div>
                        ${recordsConseguidos.length ? `<div class="me-records"><div class="me-rec-titulo">🏆 Nuevos récords</div><div class="me-rec-item">${recordsConseguidos.map(escapeHTML).join(", ")}</div></div>` : ""}
                        <button class="btn btn-primary btn-block" onclick="APP._salirEntreno()" style="margin-top:10px;"><i class="fa-solid fa-check"></i> Finalizar entrenamiento</button>
                    </div>`;
    document.getElementById("meProgresoTexto").textContent = "¡Completado!";
    document.getElementById("meProgresoFill").style.width = "100%";
    document.getElementById("meProgresoInfo").textContent = "100%";
    document.getElementById("meCompletadoMsg").classList.add("hidden");
    APP.renderizarTodo();
    if (typeof confetti === "function")
      confetti({ particleCount: 120, spread: 70 });
    UI.toast("🎉 ¡Entrenamiento completado!", "success");
  },
  _pausarEntreno() {
    if (!modoEntrenoActivo || !ejerciciosEntreno.length) return;

    if (STATE.diasEntrenados.includes(UI.getHoy())) {
      this._salirEntreno();
      return;
    }

    if (temporizadorDescanso) {
      clearInterval(temporizadorDescanso);
      temporizadorDescanso = null;
    }
    finDescanso = 0;
    this._liberarWakeLock();

    STATE.entrenamientoPendiente = {
      semana: Storage._getSemanaKey(new Date()),
      dia: ejerciciosEntreno[0]?.dia || null,
      idxEjercicioActual,
      pesoSesionEntreno: this.pesoSesionEntreno,
      ejerciciosEntreno: ejerciciosEntreno.map((e) => ({ ...e })),
      ejerciciosOmitidosEntreno: [...ejerciciosOmitidosEntreno],
      cardioCompletado,
      startTimeEntreno,
      recordsConseguidos: [...recordsConseguidos],
      totalPesoLevantadoEntreno,
      totalVolumenEntreno,
      totalSeriesEntreno,
      totalRepsEntreno,
    };

    Storage._save();

    modoEntrenoActivo = false;
    document.getElementById("modoEntreno")?.classList.remove("open");

    this.renderizarTodo();
    this.navegar("inicio");
    UI.toast(
      "💾 Entrenamiento guardado. Puedes reanudarlo después.",
      "success",
    );
  },
  _salirEntreno() {
    modoEntrenoActivo = false;
    this.pesoSesionEntreno = 0;
    ejerciciosEntreno = [];
    ejerciciosOmitidosEntreno = [];
    idxEjercicioActual = 0;
    recordsConseguidos = [];
    cardioCompletado = false;
    this._cardioMostrado = false;
    totalPesoLevantadoEntreno = 0;
    totalVolumenEntreno = 0;
    totalSeriesEntreno = 0;
    totalRepsEntreno = 0;
    seriesActualesEntreno = [];
    pesosSeriesActualesEntreno = [];
    pesoActualEntreno = 0;

    if (temporizadorDescanso) {
      clearInterval(temporizadorDescanso);
      temporizadorDescanso = null;
    }
    finDescanso = 0;
    this._liberarWakeLock();
    if (msgCompletadoTimeout) clearTimeout(msgCompletadoTimeout);
    document.getElementById("modoEntreno").classList.remove("open");
    APP.renderizarTodo();
    APP.navegar("inicio");
  },

};
