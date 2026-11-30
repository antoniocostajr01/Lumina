// Local in-memory data source. The app does not talk to any backend:
// every function below resolves with mock data so the screens work offline.

// ─── Types ────────────────────────────────────────────────────────────────────

export type ApiChild    = { id: string; name: string; [key: string]: unknown };
export type ApiDevice   = { id: string; serial: string; label: string | null; childId: string | null; batteryPercent: number | null; lastSeenAt: string | null };
export type ApiLocation = { id: string; latitude: number; longitude: number; accuracyMeters: number; batteryPercent: number | null; recordedAt: string; receivedAt: string };
export type ApiSafeArea = { id: string; name: string; childId: string; polygon: { latitude: number; longitude: number }[]; createdAt: string; updatedAt: string };
export type ApiGeofenceEvent = { id: string; childId: string; safeAreaId: string; triggerPingId: string; kind: "ENTER" | "EXIT"; occurredAt: string };

// ─── Mock data ────────────────────────────────────────────────────────────────

export const MOCK_CHILD_ID = "ba14b217-5b6c-47af-a1d3-fafd60afbbf5";

const children: ApiChild[] = [{ id: MOCK_CHILD_ID, name: "Lívia" }];

const devices: ApiDevice[] = [
  {
    id: "device-1",
    serial: "LUM-0001",
    label: "Pulseira da Lívia",
    childId: MOCK_CHILD_ID,
    batteryPercent: 82,
    lastSeenAt: new Date().toISOString(),
  },
];

const latestLocations: Record<string, Omit<ApiLocation, "recordedAt" | "receivedAt">> = {
  [MOCK_CHILD_ID]: {
    id: "loc-1",
    latitude: -30.108545759534405,
    longitude: -51.229910030463095,
    accuracyMeters: 10,
    batteryPercent: 82,
  },
};

let safeAreas: ApiSafeArea[] = [];

function newId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

// ─── Children ─────────────────────────────────────────────────────────────────

export async function fetchChildren(): Promise<ApiChild[]> {
  return [...children];
}

// ─── Devices ──────────────────────────────────────────────────────────────────

export async function fetchDevices(): Promise<ApiDevice[]> {
  return [...devices];
}

// ─── Locations ────────────────────────────────────────────────────────────────

export async function fetchLatestLocation(childId: string): Promise<ApiLocation | null> {
  const loc = latestLocations[childId];
  if (!loc) return null;
  const now = new Date().toISOString();
  return { ...loc, recordedAt: now, receivedAt: now };
}

// ─── Safe areas ───────────────────────────────────────────────────────────────

export async function fetchSafeAreas(childId: string): Promise<ApiSafeArea[]> {
  return safeAreas.filter((a) => a.childId === childId);
}

export async function createSafeArea(body: { name: string; childId: string; polygon: { latitude: number; longitude: number }[] }): Promise<ApiSafeArea> {
  const now = new Date().toISOString();
  const area: ApiSafeArea = { id: newId("area"), ...body, createdAt: now, updatedAt: now };
  safeAreas = [...safeAreas, area];
  return area;
}

export async function removeSafeArea(id: string): Promise<void> {
  safeAreas = safeAreas.filter((a) => a.id !== id);
}

// ─── Geofence events ──────────────────────────────────────────────────────────

export async function fetchGeofenceEvents(_childId: string, _limit = 10): Promise<ApiGeofenceEvent[]> {
  return [];
}
