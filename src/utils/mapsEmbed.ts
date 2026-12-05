export interface MapsEmbedOptions {
  apiKey?: string;
  query: string;
  zoom?: number;
  language?: string;
  region?: string;
}

export function buildGoogleMapsEmbedUrl(options: MapsEmbedOptions): string | null {
  const apiKey = options.apiKey?.trim();
  const query = options.query.trim();
  if (!apiKey || !query) {
    return null;
  }

  const params = new URLSearchParams({
    key: apiKey,
    q: query,
    zoom: String(options.zoom ?? 16),
    language: options.language ?? 'ru',
    region: options.region ?? 'KG',
  });

  return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
}

export function buildGoogleMapsExternalUrl(query: string): string {
  const params = new URLSearchParams({
    api: '1',
    query: query.trim(),
  });
  return `https://www.google.com/maps/search/?${params.toString()}`;
}
