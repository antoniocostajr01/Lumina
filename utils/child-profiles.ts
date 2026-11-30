import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@lumina/child_profiles";

export type ProfileDocumentFile = {
  name: string;
  uri: string;
};

export type ProfileDocuments = {
  identification: ProfileDocumentFile | null;
  medicalReports: ProfileDocumentFile | null;
  ciptea: ProfileDocumentFile | null;
};

export type ChildDocumentProfile = {
  id: string;
  name: string;
  imageUri: string | null;
  supportLevel: string;
  age: string;
  bloodType: string;
  diagnoses: string;
  sensorySensitivities: string;
  communicationPreferences: string;
  contactName: string;
  contactPhone: string;
  contactRelationship: string;
  medications: string;
  documents: ProfileDocuments;
  createdAt: string;
};

export async function getProfiles(): Promise<ChildDocumentProfile[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const profiles = JSON.parse(raw) as ChildDocumentProfile[];
    const EMPTY_DOCS: ProfileDocuments = { identification: null, medicalReports: null, ciptea: null };
    const migrated = profiles.map((p) => {
      // Migrate array (previous format) back to named slots
      if (Array.isArray(p.documents) || typeof p.documents !== "object" || p.documents === null) {
        return { ...p, documents: EMPTY_DOCS };
      }
      return p;
    });
    return migrated;
  } catch {
    return [];
  }
}

export async function saveProfile(profile: ChildDocumentProfile): Promise<void> {
  const profiles = await getProfiles();
  const idx = profiles.findIndex((p) => p.id === profile.id);
  if (idx >= 0) profiles[idx] = profile;
  else profiles.push(profile);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
}

export async function deleteProfile(id: string): Promise<void> {
  const profiles = await getProfiles();
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(profiles.filter((p) => p.id !== id))
  );
}

export function makeId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

const LIVIA_DEFAULT: ChildDocumentProfile = {
  id: "livia-default",
  name: "Lívia",
  imageUri: null,
  supportLevel: "2",
  age: "8",
  bloodType: "A+",
  diagnoses: "Transtorno do Espectro Autista (TEA)",
  sensorySensitivities: "Sensível a sons altos\nDificuldade com luzes fortes\nAversão a texturas ásperas",
  communicationPreferences: "Comunica-se melhor com frases curtas e diretas\nPreferência por comunicação visual (figuras e cartões)\nEvitar contato visual forçado",
  contactName: "",
  contactPhone: "",
  contactRelationship: "",
  medications: "",
  documents: { identification: null, medicalReports: null, ciptea: null },
  createdAt: new Date("2026-01-01").toISOString(),
};

export async function seedDefaultProfilesIfEmpty(): Promise<void> {
  const existing = await getProfiles();
  if (existing.length === 0) {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([LIVIA_DEFAULT]));
  }
}
