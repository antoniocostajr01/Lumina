export type GeocodePoint = {
  latitude: number;
  longitude: number;
};

export type GeocodeSuggestion = GeocodePoint & {
  id: string;
  label: string;
};

type NominatimResult = {
  place_id: number;
  lat: string;
  lon: string;
  display_name: string;
};

const DEFAULT_LIMIT = 8;

/**
 * Geocodifica texto livre via Nominatim (OpenStreetMap).
 * Uso em produção: respeitar https://operations.osmfoundation.org/policies/nominatim/
 * (User-Agent, volume) ou usar instância própria / provedor pago.
 *
 * @rodrigoSandler — BACKEND (opcional): expor proxy de geocodificação no Lumina (ex.: GET /geocode?q=)
 * para centralizar quotas, cache e política de uso em vez de chamar Nominatim direto do app.
 */
export async function searchAddressSuggestions(
  query: string,
  limit = DEFAULT_LIMIT
): Promise<GeocodeSuggestion[]> {
  const q = query.trim();
  if (!q) {
    return [];
  }

  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=${limit}&q=${encodeURIComponent(q)}`;

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      "Accept-Language": "pt-BR,pt;q=0.9",
      "User-Agent": "LuminaApp/1.0",
    },
  });

  if (!response.ok) {
    return [];
  }

  const data = (await response.json()) as NominatimResult[];

  return data
    .map((item) => {
      const latitude = Number.parseFloat(item.lat);
      const longitude = Number.parseFloat(item.lon);
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
        return null;
      }
      return {
        id: String(item.place_id),
        label: item.display_name,
        latitude,
        longitude,
      } satisfies GeocodeSuggestion;
    })
    .filter((item): item is GeocodeSuggestion => item !== null);
}
