import { open, CountryResponse, Reader } from 'maxmind';
import path from 'path';

let reader: Reader<CountryResponse> | null = null;

export async function getCountryFromIP(ip: string): Promise<string | null> {
  if (!reader) {
    try {
      const dbPath = path.join(process.cwd(), 'geolite', 'GeoLite2-Country.mmdb');
      reader = await open<CountryResponse>(dbPath);
    } catch (e) {
      console.error("Failed to open GeoLite2 database", e);
      return null;
    }
  }

  try {
    if (!reader) return null;
    const response = reader.get(ip);
    return response?.country?.iso_code || null;
  } catch {
    // IP might be invalid or not found
    return null;
  }
}
