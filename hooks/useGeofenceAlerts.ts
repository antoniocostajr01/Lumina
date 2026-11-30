import { GeoPoint } from "@/components/safe_area_map";
import { getSocket } from "@/utils/socket";
import { useEffect, useRef, useState } from "react";
import { SavedSafeArea } from "./useSafeAreas";

export type GeofenceAlert = {
  eventId: string;
  safeAreaName: string;
  occurredAt: string;
};

type SocketGeofencePayload = {
  childPublicId: string;
  event: { id: string; safeAreaId: string; kind: "ENTER" | "EXIT"; occurredAt: string };
};

// Ray-casting point-in-polygon.
function pointInPolygon(point: GeoPoint, polygon: GeoPoint[]): boolean {
  let inside = false;
  const { latitude: py, longitude: px } = point;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const { latitude: iy, longitude: ix } = polygon[i];
    const { latitude: jy, longitude: jx } = polygon[j];
    if (iy > py !== jy > py && px < ((jx - ix) * (py - iy)) / (jy - iy) + ix) {
      inside = !inside;
    }
  }
  return inside;
}

function isInsideArea(point: GeoPoint, area: SavedSafeArea): boolean {
  return area.polygons.some((ring) => pointInPolygon(point, ring));
}

export function useGeofenceAlerts(areas: SavedSafeArea[], position: GeoPoint | null) {
  const [alert, setAlert] = useState<GeofenceAlert | null>(null);

  // Which areas the kid is currently known to be inside.
  const insideRef = useRef(new Set<string>());
  // Deduplicate alerts we've already shown this session.
  const shownRef = useRef(new Set<string>());
  // Track the last position key so we only re-run on actual movement.
  const prevPosKeyRef = useRef<string | null>(null);
  // Stable ref to areas so socket handler doesn't capture stale closure.
  const areasRef = useRef(areas);
  useEffect(() => { areasRef.current = areas; }, [areas]);

  // ── Position-driven check ─────────────────────────────────────────────────
  // Runs whenever position or the areas list changes. On first observation of
  // an area, silently establishes inside/outside state. On subsequent position
  // changes, fires alert on exit.
  useEffect(() => {
    if (!position || areas.length === 0) return;

    const posKey = `${position.latitude.toFixed(6)},${position.longitude.toFixed(6)}`;
    const positionChanged = posKey !== prevPosKeyRef.current;
    prevPosKeyRef.current = posKey;

    for (const area of areas) {
      const inside = isInsideArea(position, area);
      const wasInside = insideRef.current.has(area.id);

      if (inside) {
        insideRef.current.add(area.id);
      } else if (wasInside && positionChanged) {
        // Confirmed exit: was inside this area, now outside with a new position.
        insideRef.current.delete(area.id);
        const key = `client-${area.id}-${posKey}`;
        if (!shownRef.current.has(key)) {
          shownRef.current.add(key);
          setAlert({ eventId: key, safeAreaName: area.title, occurredAt: new Date().toISOString() });
        }
      }
      // If not previously inside and currently outside: baseline is "outside", no alert.
    }
  }, [position, areas]);

  // ── Server-side geofence events (backup / instant when backend fires) ─────
  useEffect(() => {
    const socket = getSocket();
    function handleGeofenceEvent(payload: SocketGeofencePayload) {
      const { event } = payload;
      if (event.kind !== "EXIT") return;
      if (shownRef.current.has(event.id)) return;
      shownRef.current.add(event.id);
      const area = areasRef.current.find((a) => a.id === event.safeAreaId);
      setAlert({ eventId: event.id, safeAreaName: area?.title ?? "Área Segura", occurredAt: event.occurredAt });
    }
    socket.on("child:geofence-event", handleGeofenceEvent);
    return () => { socket.off("child:geofence-event", handleGeofenceEvent); };
  }, []);

  function dismissAlert() {
    setAlert(null);
    // Clear client-side exit keys so the same area can alert again on re-entry+exit.
    for (const key of shownRef.current) {
      if (key.startsWith("client-")) shownRef.current.delete(key);
    }
  }

  return { alert, dismissAlert };
}
