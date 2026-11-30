import { MapChild } from "@/components/safe_area_map";
import { ChildOption } from "@/components/map_children_selector_card";
import { fetchChildren, fetchDevices, fetchLatestLocation } from "@/utils/api";
import { getSocket } from "@/utils/socket";
import { useEffect, useRef, useState } from "react";

const PLACEHOLDER_IMAGE = require("@/assets/images/mocks/liam.jpg");

type ChildData = { id: string; name: string };
type LocationData = { latitude: number; longitude: number; batteryPercent: number | null };

type SocketLocationPayload = {
  childPublicId: string;
  ping: { latitude: number; longitude: number; batteryPercent: number | null };
};

export function useMapData() {
  const [children, setChildren] = useState<ChildData[]>([]);
  const [locations, setLocations] = useState<Record<string, LocationData>>({});
  const [batteryMap, setBatteryMap] = useState<Record<string, number>>({});
  const [error, setError] = useState<string | null>(null);

  // ── Initial load ─────────────────────────────────────────────────────────
  useEffect(() => {
    async function load() {
      try {
        const list = await fetchChildren();
        const childData = list.map((c) => ({ id: c.id, name: c.name }));
        setChildren(childData);

        // Seed initial locations and battery from REST
        const [locs, devices] = await Promise.all([
          Promise.all(childData.map(async (c) => {
            const loc = await fetchLatestLocation(c.id);
            return loc ? ([c.id, { latitude: loc.latitude, longitude: loc.longitude, batteryPercent: loc.batteryPercent }] as const) : null;
          })),
          fetchDevices(),
        ]);

        const locMap: Record<string, LocationData> = {};
        for (const entry of locs) { if (entry) locMap[entry[0]] = entry[1]; }
        setLocations(locMap);

        const batMap: Record<string, number> = {};
        for (const d of devices) {
          if (d.childId && d.batteryPercent != null) batMap[d.childId] = d.batteryPercent;
        }
        setBatteryMap(batMap);

        setError(null);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Erro ao carregar dados");
        console.error("[useMapData] load error:", e);
      }
    }
    load();
  }, []);

  // ── Live location via socket ──────────────────────────────────────────────
  useEffect(() => {
    const socket = getSocket();

    function handleLocation(payload: SocketLocationPayload) {
      const { childPublicId, ping } = payload;
      setLocations((prev) => ({
        ...prev,
        [childPublicId]: { latitude: ping.latitude, longitude: ping.longitude, batteryPercent: ping.batteryPercent },
      }));
    }

    socket.on("child:location", handleLocation);
    return () => { socket.off("child:location", handleLocation); };
  }, []);

  // ── Derived shapes ────────────────────────────────────────────────────────
  const childrenOptions: ChildOption[] = children.map((c) => ({
    id: c.id, name: c.name, image: PLACEHOLDER_IMAGE,
  }));

  const childrenMarkers: MapChild[] = children
    .filter((c) => locations[c.id] != null)
    .map((c) => {
      const loc = locations[c.id];
      return {
        id: c.id,
        name: c.name,
        batteryPercentage: batteryMap[c.id] ?? loc.batteryPercent ?? 0,
        image: PLACEHOLDER_IMAGE,
        latitude: loc.latitude,
        longitude: loc.longitude,
      };
    });

  return { childrenMarkers, childrenOptions, error };
}
