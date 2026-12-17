// NicoGym → Muse sync usando SOLO GitHub (repo privado de datos)
// La app sube el backup ligero (sin fotos) a un archivo JSON de un repositorio
// PRIVADO mediante la API de contenidos de GitHub. Cada sincronización crea un
// commit, así que el historial de backups queda en el propio Git.
// El token se introduce en Ajustes y se guarda en localStorage del móvil;
// nunca se escribe en el código ni en el repositorio.

const GH_KEYS = {
  owner: "nicogymGhOwner",
  repo: "nicogymGhRepo",
  branch: "nicogymGhBranch",
  path: "nicogymGhPath",
  token: "nicogymGhToken",
  lastSyncAt: "nicogymGhLastSyncAt",
  lastHash: "nicogymGhLastHash",
};
function inicioSemanaActualDomingo(ahora = new Date()) {
  const domingo = new Date(ahora);
  domingo.setHours(0, 0, 0, 0);
  domingo.setDate(domingo.getDate() - domingo.getDay()); // 0 = domingo
  return domingo;
}

function tocaSincronizarDomingo(lastSyncAt) {
  if (!lastSyncAt) return true;
  const ultima = Date.parse(lastSyncAt);
  if (Number.isNaN(ultima)) return true;
  // Toca si aún no se ha sincronizado desde el domingo de esta semana.
  // Si el domingo no se abre la app, se sincroniza en la siguiente apertura.
  return ultima < inicioSemanaActualDomingo().getTime();
}

function saveGitHubSyncConfig({ owner, repo, branch = "main", path = "backup/latest.json", token }) {
  localStorage.setItem(GH_KEYS.owner, owner.trim());
  localStorage.setItem(GH_KEYS.repo, repo.trim());
  localStorage.setItem(GH_KEYS.branch, branch.trim() || "main");
  localStorage.setItem(GH_KEYS.path, path.trim() || "backup/latest.json");
  localStorage.setItem(GH_KEYS.token, token.trim());
}

function getGitHubSyncConfig() {
  return {
    owner: localStorage.getItem(GH_KEYS.owner) || "",
    repo: localStorage.getItem(GH_KEYS.repo) || "",
    branch: localStorage.getItem(GH_KEYS.branch) || "main",
    path: localStorage.getItem(GH_KEYS.path) || "backup/latest.json",
    token: localStorage.getItem(GH_KEYS.token) || "",
    lastSyncAt: localStorage.getItem(GH_KEYS.lastSyncAt) || "",
  };
}

function ghHeaders(token) {
  return {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token}`,
    "X-GitHub-Api-Version": "2022-11-28",
  };
}

function toBase64Utf8(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function syncToGitHub(state, { force = false } = {}) {
  const cfg = getGitHubSyncConfig();
  if (!cfg.owner || !cfg.repo || !cfg.token) return { ok: false, reason: "not_configured" };
  if (!force && !tocaSincronizarDomingo(cfg.lastSyncAt)) {
    return { ok: true, reason: "not_due_yet", lastSyncAt: cfg.lastSyncAt };
  }

  // Mismo formato que el backup exportado, pero SIN fotos de progreso.
  const payload = { version: 3, app: "NicoGym", createdAt: new Date().toISOString(), state };
  const text = JSON.stringify(payload);
  const hash = await sha256Hex(text);
  if (!force && hash === localStorage.getItem(GH_KEYS.lastHash)) {
    return { ok: true, reason: "unchanged" };
  }

  const api = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/${cfg.path}`;
  try {
    // Crear/actualizar con reintento: si GitHub devuelve 409 (el archivo
    // cambió entre la lectura y la escritura), se relee el SHA y se reintenta.
    // La lectura lleva no-store y marca de tiempo para que ninguna caché
    // (service worker o navegador) devuelva un SHA antiguo.
    let putRes;
    for (let intento = 0; intento < 3; intento++) {
      let sha;
      const getRes = await fetch(
        `${api}?ref=${encodeURIComponent(cfg.branch)}&t=${Date.now()}`,
        { headers: ghHeaders(cfg.token), cache: "no-store" },
      );
      if (getRes.ok) sha = (await getRes.json()).sha;
      else if (getRes.status !== 404) return { ok: false, reason: `http_${getRes.status}` };

      putRes = await fetch(api, {
        method: "PUT",
        headers: { ...ghHeaders(cfg.token), "Content-Type": "application/json" },
        cache: "no-store",
        body: JSON.stringify({
          message: `NicoGym backup ${new Date().toISOString().slice(0, 10)}`,
          content: toBase64Utf8(text),
          branch: cfg.branch,
          ...(sha ? { sha } : {}),
        }),
      });
      if (putRes.ok || putRes.status !== 409) break;
    }
    if (!putRes.ok) return { ok: false, reason: `http_${putRes.status}` };

    const now = new Date().toISOString();
    localStorage.setItem(GH_KEYS.lastSyncAt, now);
    localStorage.setItem(GH_KEYS.lastHash, hash);
    return { ok: true, reason: "synced", receivedAt: now };
  } catch {
    return { ok: false, reason: "network_error" };
  }
}

function maybeSyncOnOpen(state) {
  return syncToGitHub(state, { force: false }); // una vez por semana
}

function syncAfterWorkout(state) {
  return syncToGitHub(state, { force: true }); // opcional: un commit por entreno
}

window.NicoGymGitHubSync = {
  saveGitHubSyncConfig,
  getGitHubSyncConfig,
  syncToGitHub,
  maybeSyncOnOpen,
  syncAfterWorkout,
};