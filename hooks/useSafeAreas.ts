import { GeoPoint } from "@/components/safe_area_map";
import {
  createSafeArea,
  fetchSafeAreas,
  removeSafeArea,
} from "@/utils/api";
import { useEffect, useState } from "react";

const LIVIA_ID = "ba14b217-5b6c-47af-a1d3-fafd60afbbf5";

export type SavedSafeArea = {
  id: string;
  title: string;
  polygons: GeoPoint[][];
};

export function useSafeAreas() {
  const [areas, setAreas] = useState<SavedSafeArea[]>([]);

  useEffect(() => {
    fetchSafeAreas(LIVIA_ID).then((list) => {
      setAreas(
        list.map((a) => ({
          id: a.id,
          title: a.name,
          polygons: [a.polygon],
        }))
      );
    });
  }, []);

  // Each drawn polygon ring becomes its own backend record (all share the same name).
  async function saveAreas(name: string, polygons: GeoPoint[][]) {
    const created: SavedSafeArea[] = [];
    for (const polygon of polygons) {
      if (polygon.length < 3) continue;
      try {
        const area = await createSafeArea({ name, childId: LIVIA_ID, polygon });
        created.push({ id: area.id, title: area.name, polygons: [area.polygon] });
      } catch (e) {
        console.error("[useSafeAreas] create error:", e);
      }
    }
    setAreas((prev) => [...prev, ...created]);
  }

  async function deleteArea(id: string) {
    try {
      await removeSafeArea(id);
      setAreas((prev) => prev.filter((a) => a.id !== id));
    } catch (e) {
      console.error("[useSafeAreas] delete error:", e);
    }
  }

  return { areas, saveAreas, deleteArea };
}
