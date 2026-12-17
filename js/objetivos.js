// ==========================================
// OBJETIVOS / METAS
// ==========================================
const Objetivos = {
  obtenerPesoObjetivo() {
    if (STATE.ajustes && Object.prototype.hasOwnProperty.call(STATE.ajustes, "objetivo")) {
      const guardado = Number(STATE.ajustes.objetivo);
      return Number.isFinite(guardado) && guardado > 0 && guardado <= 500 ? guardado : null;
    }

    const objetivosAntiguos = Array.isArray(STATE.objetivos) ? STATE.objetivos : [];
    const ultimoObjetivo = [...objetivosAntiguos].reverse().find((objetivo) =>
      objetivo?.tipo === "peso" && Number.isFinite(Number(objetivo.pesoObjetivo)) && Number(objetivo.pesoObjetivo) > 0 && Number(objetivo.pesoObjetivo) <= 500,
    );
    if (!ultimoObjetivo) return null;

    const peso = Number(ultimoObjetivo.pesoObjetivo);
    STATE.ajustes = { ...(STATE.ajustes || {}), objetivo: peso };
    CONFIG.PESO_OBJETIVO = peso;
    return peso;
  },

  establecerPesoObjetivo(peso) {
    const siguiente = peso === null ? null : Number(peso);
    const anterior = this.obtenerPesoObjetivo();
    if (siguiente !== null && (!Number.isFinite(siguiente) || siguiente <= 0 || siguiente > 500)) return false;
    if (!Array.isArray(STATE.objetivos)) STATE.objetivos = [];

    if (anterior !== null && (siguiente === null || Math.abs(anterior - siguiente) >= 0.001)) {
      STATE.objetivos.push({
        nombre: "Objetivo de peso",
        tipo: "peso",
        pesoObjetivo: anterior,
        descripcion: "Objetivo anterior",
        nombreEjercicio: null,
        createdAt: new Date().toISOString(),
      });
    }

    STATE.ajustes = { ...(STATE.ajustes || {}), objetivo: siguiente };
    CONFIG.PESO_OBJETIVO = siguiente;
    return true;
  },

  render() {
    const c = document.getElementById("objetivosContainer");
    if (!c) return;

    const objetivoPeso = this.obtenerPesoObjetivo();
    const progresoPeso = objetivoPeso ? this._progresoPeso({ pesoObjetivo: objetivoPeso }) : null;
    const historialPeso = (STATE.objetivos || []).filter((objetivo) =>
      objetivo?.tipo === "peso" && Number(objetivo.pesoObjetivo) !== objetivoPeso,
    );

    c.innerHTML = `
      <section class="card">
        <div class="card-title"><i class="fa-solid fa-bullseye"></i> Objetivo de peso activo</div>
        ${progresoPeso ? `
          <div class="dash-grid">
            <div class="dash-stat"><div class="num primary">${escapeHTML(String(objetivoPeso))} kg</div><div class="label">Objetivo</div></div>
            <div class="dash-stat"><div class="num green">${escapeHTML(String(progresoPeso.actual))}</div><div class="label">Peso actual</div></div>
            <div class="dash-stat"><div class="num orange">${progresoPeso.pct}%</div><div class="label">Progreso</div></div>
          </div>
          <div style="height:7px;margin:12px 0;background:rgba(255,255,255,.08);border-radius:99px;overflow:hidden;"><div style="height:100%;width:${progresoPeso.pct}%;background:linear-gradient(90deg,var(--primary),var(--success));"></div></div>
        ` : '<p style="color:var(--text-secondary);font-size:12px;">Aún no has definido un objetivo de peso.</p>'}
        <button class="btn btn-primary btn-block" onclick="Objetivos._nuevo('peso')"><i class="fa-solid fa-pen"></i> ${objetivoPeso ? "Cambiar objetivo de peso" : "Definir objetivo de peso"}</button>
      </section>
      ${historialPeso.length ? `
        <details class="card">
          <summary class="card-title">Objetivos de peso anteriores (${historialPeso.length})</summary>
          <div>${historialPeso.map((objetivo) => `<div class="ajustes-item"><span>${escapeHTML(objetivo.nombre || "Objetivo anterior")}</span><strong>${escapeHTML(String(objetivo.pesoObjetivo))} kg</strong></div>`).join("")}</div>
        </details>
      ` : ""}
      <section class="card">
        <div class="card-title"><i class="fa-solid fa-dumbbell"></i> Metas de ejercicio</div>
        <button class="btn btn-ghost btn-block" onclick="Objetivos._nuevo('ejercicio')"><i class="fa-solid fa-plus"></i> Nueva meta de ejercicio</button>
        <div id="listaObjetivos" style="margin-top:10px;">${this._renderLista(STATE.objetivos || [])}</div>
      </section>
    `;
  },

  _renderLista(objetivos) {
    const metas = objetivos.map((objetivo, index) => ({ objetivo, index }))
      .filter(({ objetivo }) => objetivo?.tipo === "ejercicio");
    if (metas.length === 0) {
      return `
        <div style="text-align:center;color:var(--text-secondary);padding:20px;">
          <i class="fa-solid fa-bullseye" style="font-size:36px;display:block;margin-bottom:8px;color:var(--text-muted);"></i>
          <p style="font-size:13px;">Aún no tienes metas creadas</p>
        </div>
      `;
    }

    return metas.map(({ objetivo: obj, index: i }) => {
      const progreso = this._progresoEjercicio(obj);
      return `
        <div style="background:rgba(0,0,0,0.15);border-radius:12px;padding:12px;margin-bottom:8px;border:1px solid var(--border);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <div style="font-weight:700;font-size:13px;">${escapeHTML(obj.nombre)}</div>
            <button class="btn btn-ghost btn-sm" onclick="Objetivos._eliminar(${i})">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
          <div style="font-size:11px;color:var(--text-secondary);margin-bottom:6px;">${escapeHTML(obj.descripcion)}</div>
          <div style="background:rgba(255,255,255,0.08);border-radius:99px;height:6px;overflow:hidden;">
            <div style="height:100%;background:linear-gradient(90deg,var(--primary),var(--success));width:${progreso.pct}%;border-radius:99px;"></div>
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:4px;font-size:10px;color:var(--text-secondary);">
            <span>${progreso.actual}</span>
            <span>${progreso.pct}%</span>
            <span>${progreso.objetivo}</span>
          </div>
        </div>
      `;
    }).join('');
  },

  _progresoPeso(obj) {
    if (STATE.mediciones.length === 0) return { pct: 0, actual: '-- kg', objetivo: `${obj.pesoObjetivo} kg` };
    const actual = STATE.mediciones[STATE.mediciones.length - 1].peso;
    const inicial = STATE.mediciones[0].peso;
    
    // Si la meta es bajar peso
    if (obj.pesoObjetivo < inicial) {
      const total = inicial - obj.pesoObjetivo;
      const recorrido = inicial - actual;
      const pct = total > 0 ? Math.min(100, Math.max(0, Math.round((recorrido / total) * 100))) : 100;
      return { pct, actual: `${actual} kg`, objetivo: `${obj.pesoObjetivo} kg` };
    }
    
    // Si la meta es subir peso
    if (obj.pesoObjetivo > inicial) {
      const total = obj.pesoObjetivo - inicial;
      const recorrido = actual - inicial;
      const pct = total > 0 ? Math.min(100, Math.max(0, Math.round((recorrido / total) * 100))) : 100;
      return { pct, actual: `${actual} kg`, objetivo: `${obj.pesoObjetivo} kg` };
    }
    
    // Si la meta es mantener peso (inicial = objetivo)
    return { pct: 100, actual: `${actual} kg`, objetivo: `${obj.pesoObjetivo} kg` };
  },

  _progresoEjercicio(obj) {
    const registros = [];
    STATE.historialEntrenos.forEach(ent => {
      (ent.ejercicios || []).forEach(ej => {
        if (ej.nombre === obj.nombreEjercicio && ej.peso) {
          const p = parseReps(ej.reps);
          if (p.valid) {
            const pesos = obtenerPesosSeries(ej, p.series);
            const mejorPeso = Math.max(...pesos);
            registros.push({ peso: mejorPeso, reps: p.total });
          }
        }
      });
    });
    const mejor = registros.length > 0 ? Math.max(...registros.map(r => r.peso)) : 0;
    const pct = obj.pesoObjetivo > 0 ? Math.min(100, Math.round((mejor / obj.pesoObjetivo) * 100)) : 0;
    return { pct, actual: `${mejor} kg`, objetivo: `${obj.pesoObjetivo} kg` };
  },

  // ==========================================
  // NUEVA META (CON PREDEFINIDAS)
  // ==========================================
  _nuevo(tipoInicial = "peso") {
    const camposIniciales = tipoInicial === "ejercicio"
      ? `<div class="form-field" style="margin-bottom:8px;"><label>Ejercicio</label><input type="text" id="objNombreEjercicio" class="input" placeholder="Ej: Press de pecho"></div><div class="form-field" style="margin-bottom:8px;"><label>Peso objetivo (kg)</label><input type="number" id="objPesoObjetivo" class="input" min="0.1" max="500" step="0.1" placeholder="Ej: 10"></div>`
      : `<div class="form-field" style="margin-bottom:8px;"><label>Peso objetivo (kg)</label><input type="number" id="objPesoObjetivo" class="input" min="0.1" max="500" step="0.1" placeholder="Ej: 75"></div>`;
    Modal.abrir(`
      <h3>🎯 Nueva meta</h3>
      <div class="form-field" style="margin-bottom:8px;">
        <label>Meta predefinida</label>
        <select id="objPredefinida" class="input" onchange="Objetivos._cargarPredefinida()">
          <option value="">— Personalizada —</option>
          <option value="perder5">Perder 5 kg</option>
          <option value="llegar70">Llegar a 70 kg</option>
          <option value="press10">Press banca 10 kg</option>
          <option value="press12">Press banca 12 kg</option>
          <option value="curl7">Curl martillo 7 kg</option>
          <option value="remo20">Remo con barra 20 kg</option>
          <option value="4x12">Hacer 4x12 en press</option>
        </select>
      </div>
      <div class="form-field" style="margin-bottom:8px;">
        <label>Nombre</label>
        <input type="text" id="objNombre" class="input" placeholder="Ej: Perder 5 kg">
      </div>
      <div class="form-field" style="margin-bottom:8px;">
        <label>Tipo</label>
        <select id="objTipo" class="input" onchange="Objetivos._cambiarTipo()">
          <option value="peso" ${tipoInicial === "peso" ? "selected" : ""}>Peso corporal</option>
          <option value="ejercicio" ${tipoInicial === "ejercicio" ? "selected" : ""}>Ejercicio</option>
        </select>
      </div>
      <div id="camposTipo">${camposIniciales}</div>
      <div class="form-field" style="margin-bottom:8px;">
        <label>Descripción</label>
        <input type="text" id="objDescripcion" class="input" placeholder="Ej: Llegar a mi peso ideal">
      </div>
      <button class="btn btn-primary btn-block" onclick="Objetivos._guardar()">
        <i class="fa-solid fa-check"></i> Crear meta
      </button>
    `);
  },

  _cargarPredefinida() {
    const valor = document.getElementById("objPredefinida").value;
    const nombre = document.getElementById("objNombre");
    const tipo = document.getElementById("objTipo");
    const pesoObjetivo = document.getElementById("objPesoObjetivo");

    if (!valor) return;

    switch (valor) {
      case 'perder5':
        nombre.value = "Perder 5 kg";
        tipo.value = "peso";
        const pesoActual = STATE.mediciones.length > 0 ? STATE.mediciones[STATE.mediciones.length - 1].peso : 80;
        pesoObjetivo.value = Math.round(pesoActual - 5);
        break;
      case 'llegar70':
        nombre.value = "Llegar a 70 kg";
        tipo.value = "peso";
        pesoObjetivo.value = 70;
        break;
      case 'press10':
        nombre.value = "Press banca 10 kg";
        tipo.value = "ejercicio";
        pesoObjetivo.value = 10;
        // Asegurarse de que el campo ejercicio existe
        this._cambiarTipo();
        document.getElementById("objNombreEjercicio").value = "Press de pecho con mancuernas";
        break;
      case 'press12':
        nombre.value = "Press banca 12 kg";
        tipo.value = "ejercicio";
        pesoObjetivo.value = 12;
        this._cambiarTipo();
        document.getElementById("objNombreEjercicio").value = "Press de pecho con mancuernas";
        break;
      case 'curl7':
        nombre.value = "Curl martillo 7 kg";
        tipo.value = "ejercicio";
        pesoObjetivo.value = 7;
        this._cambiarTipo();
        document.getElementById("objNombreEjercicio").value = "Curl martillo";
        break;
      case 'remo20':
        nombre.value = "Remo con barra 20 kg";
        tipo.value = "ejercicio";
        pesoObjetivo.value = 20;
        this._cambiarTipo();
        document.getElementById("objNombreEjercicio").value = "Remo con barra";
        break;
      case '4x12':
        nombre.value = "Hacer 4x12 en press";
        tipo.value = "ejercicio";
        pesoObjetivo.value = 12;
        this._cambiarTipo();
        document.getElementById("objNombreEjercicio").value = "Press de pecho con mancuernas";
        break;
    }
  },

  _cambiarTipo() {
    const tipo = document.getElementById("objTipo").value;
    const campos = document.getElementById("camposTipo");
    if (tipo === 'peso') {
      campos.innerHTML = `
        <div class="form-field" style="margin-bottom:8px;">
          <label>Peso objetivo (kg)</label>
          <input type="number" id="objPesoObjetivo" class="input" placeholder="Ej: 75">
        </div>
      `;
    } else {
      campos.innerHTML = `
        <div class="form-field" style="margin-bottom:8px;">
          <label>Ejercicio</label>
          <input type="text" id="objNombreEjercicio" class="input" placeholder="Ej: Press de pecho">
        </div>
        <div class="form-field" style="margin-bottom:8px;">
          <label>Peso objetivo (kg)</label>
          <input type="number" id="objPesoObjetivo" class="input" min="0.1" max="500" step="0.1" placeholder="Ej: 10">
        </div>
      `;
    }
  },

  _guardar() {
    const nombre = document.getElementById("objNombre").value.trim();
    const tipo = document.getElementById("objTipo").value;
    const pesoObjetivo = Number(document.getElementById("objPesoObjetivo").value);
    const descripcion = document.getElementById("objDescripcion").value.trim();
    const nombreEjercicio = tipo === 'ejercicio' ? document.getElementById("objNombreEjercicio").value.trim() : null;

    if (!nombre || !Number.isFinite(pesoObjetivo) || pesoObjetivo <= 0 || pesoObjetivo > 500) {
      UI.toast("Introduce un nombre y un objetivo entre 0 y 500", "error");
      return;
    }
    if (tipo === "ejercicio" && !nombreEjercicio) {
      UI.toast("Indica el ejercicio de la meta", "error");
      return;
    }

    if (tipo === "peso") {
      if (!this.establecerPesoObjetivo(pesoObjetivo)) {
        UI.toast("Revisa el objetivo de peso", "error");
        return;
      }
    } else {
      if (!Array.isArray(STATE.objetivos)) STATE.objetivos = [];
      STATE.objetivos.push({
        nombre,
        tipo,
        pesoObjetivo,
        descripcion,
        nombreEjercicio,
        createdAt: new Date().toISOString()
      });
    }

    Storage._save();
    Modal.cerrar();
    this.render();
    UI.toast("✅ Meta creada", "success");
  },

  _eliminar(i) {
    UI.confirmar("¿Eliminar esta meta?", () => {
      if (!STATE.objetivos) STATE.objetivos = [];
      STATE.objetivos = STATE.objetivos.filter((_, index) => index !== i);
      Storage._save();
      this.render();
      UI.toast("🗑️ Meta eliminada", "success");
    });
  },
};
