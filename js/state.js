// ==========================================
// STATE
// ==========================================
const STATE = {
  schemaVersion: 3,
  nombre: "",
  altura: CONFIG.ALTURA,
  mediciones: [],
  historialEntrenos: [],
  cardioRegistros: [],
  diasNoFumar: [],
  diasEntrenados: [],
  checks: {},
  records: [],
  evolution: {
    initialWeight: 0,
    currentWeight: 0,
    initialWaist: 0,
    currentWaist: 0,
    totalWorkouts: 0,
    daysWithoutSmoking: 0,
  },
  ajustes: {},
  config: { temporizadorDescanso: false },
  _cargado: false,
  ultimasMediciones: null,
  entrenamientoPendiente: null,
  pesosAjustados: {},
  diasEspeciales: {}, // Formato: { "2026-08-27": "vacaciones" | "lesionado" }
  objetivos: [],
  rutinasPersonalizadas: {},
  rutinasTemporales: {},
  rutinasSeleccionadas: {},
  materialDisponible: [],
};

let diaActivo = "lunes";
let modoEntrenoActivo = false;
let ejerciciosEntreno = [];
let ejerciciosOmitidosEntreno = [];
let idxEjercicioActual = 0;
let temporizadorDescanso = null;
let tiempoDescanso = 0;
let finDescanso = 0;
let wakeLockDescanso = null;
let wakeLockSolicitud = 0;
let wakeLockSolicitudPendiente = false;
let audioContextDescanso = null;
let startTimeEntreno = null;
let recordsConseguidos = [];
let cardioCompletado = false;
let totalPesoLevantadoEntreno = 0;
let totalVolumenEntreno = 0;
let totalSeriesEntreno = 0;
let totalRepsEntreno = 0;
let msgCompletadoTimeout = null;
let seriesActualesEntreno = [];
let pesosSeriesActualesEntreno = [];
let pesoActualEntreno = 0;
let ejercicioIniciadoAt = null;
