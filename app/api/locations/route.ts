import { NextResponse } from 'next/server';

type PhotonFeature = {
  geometry?: { coordinates?: [number, number] };
  properties?: {
    name?: string;
    street?: string;
    housenumber?: string;
    city?: string;
    district?: string;
    county?: string;
    state?: string;
    postcode?: string;
    country?: string;
  };
};

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get('q')?.trim() ?? '';
  if (query.length < 3 || query.length > 120) {
    return NextResponse.json({ locations: [] });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);

  try {
    const photonUrl = new URL('https://photon.komoot.io/api/');
    photonUrl.searchParams.set('q', query);
    photonUrl.searchParams.set('limit', '6');
    photonUrl.searchParams.set('lang', 'en');

    const response = await fetch(photonUrl, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    });
    if (!response.ok) {
      throw new Error(`Global location lookup failed with status ${response.status}`);
    }

    const data = await response.json() as { features?: PhotonFeature[] };
    const locations = (data.features ?? []).flatMap((feature) => {
      const properties = feature.properties;
      const coordinates = feature.geometry?.coordinates;
      if (!properties || !coordinates || coordinates.length < 2) return [];

      const parts = [
        properties.name,
        [properties.housenumber, properties.street].filter(Boolean).join(' '),
        properties.city,
        properties.district,
        properties.county,
        properties.state,
        properties.postcode,
        properties.country,
      ].filter((part): part is string => Boolean(part));
      const uniqueParts = parts.filter((part, index) =>
        parts.findIndex((candidate) => candidate.toLowerCase() === part.toLowerCase()) === index,
      );

      return [{
        label: uniqueParts.join(', '),
        latitude: coordinates[1],
        longitude: coordinates[0],
      }];
    }).filter((location) => location.label);

    return NextResponse.json({ locations }, {
      headers: { 'Cache-Control': 'no-store, max-age=0' },
    });
  } catch (error) {
    console.error('Global location lookup failed', error);
    return NextResponse.json(
      { error: 'Location search is temporarily unavailable.' },
      { status: 502 },
    );
  } finally {
    clearTimeout(timeout);
  }
}
