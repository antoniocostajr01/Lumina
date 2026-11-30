import { MapChild } from "@/components/safe_area_map";

/**
 * @rodrigoSandler — BACKEND: substituir por GET de crianças/perfis com localização em tempo real
 * (ex.: /children ou /profiles?include=location,battery). Usado no mapa (marcadores) e no seletor.
 */
export const childrenMarkersMock: MapChild[] = [
  {
    id: "emma",
    name: "Emma",
    batteryPercentage: 45,
    image: require("@/assets/images/mocks/emma.jpg"),
    latitude: -30.0346,
    longitude: -51.2177,
  },
  {
    id: "liam",
    name: "Liam",
    batteryPercentage: 78,
    image: require("@/assets/images/mocks/liam.jpg"),
    latitude: -30.108545759534405,
    longitude: -51.229910030463095,
  },
  {
    id: "sophie",
    name: "Sophie",
    batteryPercentage: 62,
    image: require("@/assets/images/mocks/sophie.jpg"),
    latitude: -30.0328,
    longitude: -51.2154,
  },
];