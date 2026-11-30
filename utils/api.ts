const BASE_URL = "https://167-99-4-8.nip.io";

const DEV_EMAIL = "REDACTED";
const DEV_PASSWORD = "REDACTED";

// ─── Auth / token management ──────────────────────────────────────────────────

type Session = {
  accessToken: string;
  refreshToken: string;
  expiresAt: number; // ms timestamp — we refresh 60s before actual expiry
};

let session: Session | null = null;

async function doLogin(): Promise<Session> {
  const res = await fetch(`${BASE_URL}/api/auth/token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: DEV_EMAIL, password: DEV_PASSWORD }),
  });
  if (!res.ok) throw new Error(`Login failed: HTTP ${res.status}`);
  const data = (await res.json()) as { accessToken: string; refreshToken: string; expiresIn: number };
  return {
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
    expiresAt: Date.now() + (data.expiresIn - 60) * 1000,
  };
}

async function doRefresh(refreshToken: string): Promise<Session> {
  const res = await fetch(`${BASE_URL}/api/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });
  if (!res.ok) throw new Error(`Refresh failed: HTTP ${res.status}`);
  const data = (await res.json()) as { accessToken: string; refreshToken: string; expiresIn: number };
  return {
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
    expiresAt: Date.now() + (data.expiresIn - 60) * 1000,
  };
}

export async function getAccessToken(): Promise<string> {
  if (session && Date.now() < session.expiresAt) return session.accessToken;

  if (session?.refreshToken) {
    try {
      session = await doRefresh(session.refreshToken);
      return session.accessToken;
    } catch {
      // refresh failed — fall through to full re-login
    }
  }

  session = await doLogin();
  return session.accessToken;
}

// ─── HTTP helpers ─────────────────────────────────────────────────────────────

async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
  retry = true
): Promise<T> {
  const token = await getAccessToken();

  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(init.headers as Record<string, string>),
    },
  });

  if (res.status === 401 && retry) {
    session = null;
    return apiFetch<T>(path, init, false);
  }

  if (!res.ok) throw new Error(`HTTP ${res.status} — ${path}`);
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

function apiGet<T>(path: string) { return apiFetch<T>(path); }
function apiPost<T>(path: string, body: unknown) { return apiFetch<T>(path, { method: "POST", body: JSON.stringify(body) }); }
function apiDelete(path: string) { return apiFetch<void>(path, { method: "DELETE" }); }

function unwrapList<T>(raw: unknown): T[] {
  if (Array.isArray(raw)) return raw as T[];
  const e = raw as { data?: T[]; items?: T[] };
  if (Array.isArray(e.items)) return e.items;
  if (Array.isArray(e.data)) return e.data;
  return [];
}

// ─── Types ────────────────────────────────────────────────────────────────────

export type ApiChild    = { id: string; name: string; [key: string]: unknown };
export type ApiDevice   = { id: string; serial: string; label: string | null; childId: string | null; batteryPercent: number | null; lastSeenAt: string | null };
export type ApiLocation = { id: string; latitude: number; longitude: number; accuracyMeters: number; batteryPercent: number | null; recordedAt: string; receivedAt: string };
export type ApiSafeArea = { id: string; name: string; childId: string; polygon: { latitude: number; longitude: number }[]; createdAt: string; updatedAt: string };
export type ApiGeofenceEvent = { id: string; childId: string; safeAreaId: string; triggerPingId: string; kind: "ENTER" | "EXIT"; occurredAt: string };

// ─── Children ─────────────────────────────────────────────────────────────────

export async function fetchChildren(): Promise<ApiChild[]> {
  return unwrapList(await apiGet<unknown>("/api/children"));
}

// ─── Devices ──────────────────────────────────────────────────────────────────

export async function fetchDevices(): Promise<ApiDevice[]> {
  try { return unwrapList(await apiGet<unknown>("/api/devices?page=1&pageSize=100")); }
  catch { return []; }
}

// ─── Locations ────────────────────────────────────────────────────────────────

export async function fetchLatestLocation(childId: string): Promise<ApiLocation | null> {
  try { return await apiGet<ApiLocation>(`/api/children/${childId}/locations/latest`); }
  catch { return null; }
}

// ─── Safe areas ───────────────────────────────────────────────────────────────

export async function fetchSafeAreas(childId: string): Promise<ApiSafeArea[]> {
  try { return unwrapList(await apiGet<unknown>(`/api/safe-areas?childId=${childId}&pageSize=100`)); }
  catch { return []; }
}

export async function createSafeArea(body: { name: string; childId: string; polygon: { latitude: number; longitude: number }[] }): Promise<ApiSafeArea> {
  return apiPost<ApiSafeArea>("/api/safe-areas", body);
}

export async function removeSafeArea(id: string): Promise<void> {
  await apiDelete(`/api/safe-areas/${id}`);
}

// ─── Geofence events ──────────────────────────────────────────────────────────

export async function fetchGeofenceEvents(childId: string, limit = 10): Promise<ApiGeofenceEvent[]> {
  try {
    const raw = await apiGet<unknown>(`/api/children/${childId}/geofence-events?limit=${limit}`);
    if (Array.isArray(raw)) return raw as ApiGeofenceEvent[];
    return unwrapList<ApiGeofenceEvent>(raw);
  } catch { return []; }
}
