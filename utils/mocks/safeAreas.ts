import { SafeAreaOption } from "@/components/map_children_selector_card";

/**
 * @rodrigoSandler — BACKEND: mock de referência (não usado na UI atual).
 * Áreas seguras reais vêm do estado local em `app/(tabs)/index.tsx` — integrar GET/POST/DELETE
 * (ex.: /safe-areas) com polígonos e vínculo à criança/responsável.
 */
export const safeAreasMock: SafeAreaOption[] = [
  { id: "home", title: "Casa da Vó" },
  { id: "home-2", title: "Escola" },
  { id: "home-3", title: "Casa do pai" },
];
