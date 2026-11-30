import { useCallback, useEffect, useState } from "react";
import {
  ChildDocumentProfile,
  deleteProfile,
  getProfiles,
  saveProfile,
  seedDefaultProfilesIfEmpty,
} from "@/utils/child-profiles";

export function useChildProfiles() {
  const [profiles, setProfiles] = useState<ChildDocumentProfile[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    await seedDefaultProfilesIfEmpty();
    setProfiles(await getProfiles());
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function upsert(profile: ChildDocumentProfile) {
    await saveProfile(profile);
    await load();
  }

  async function remove(id: string) {
    await deleteProfile(id);
    setProfiles((prev) => prev.filter((p) => p.id !== id));
  }

  return { profiles, loading, upsert, remove, reload: load };
}
