import * as Location from 'expo-location';

export type MomentContext = {
  weatherCode: number | null;
  temperatureC: number | null;
  locationLabel: string | null;
  latitude: number | null;
  longitude: number | null;
};

const EMPTY_CONTEXT: MomentContext = {
  weatherCode: null,
  temperatureC: null,
  locationLabel: null,
  latitude: null,
  longitude: null,
};

export async function captureMomentContext(): Promise<MomentContext> {
  try {
    const { status } = await Location.getForegroundPermissionsAsync();
    let permission = status;
    if (permission !== Location.PermissionStatus.GRANTED) {
      const requested = await Location.requestForegroundPermissionsAsync();
      permission = requested.status;
    }
    if (permission !== Location.PermissionStatus.GRANTED) {
      return EMPTY_CONTEXT;
    }

    const position = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });
    const { latitude, longitude } = position.coords;

    const [place] = await Location.reverseGeocodeAsync({ latitude, longitude });
    const locationLabel = place ? [place.city ?? place.subregion, place.country].filter(Boolean).join(', ') : null;

    let weatherCode: number | null = null;
    let temperatureC: number | null = null;
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`
      );
      if (response.ok) {
        const data = await response.json();
        weatherCode = data?.current?.weather_code ?? null;
        temperatureC = data?.current?.temperature_2m ?? null;
      }
    } catch {
      // Weather is best-effort; a Keep is still worth keeping without it.
    }

    return { weatherCode, temperatureC, locationLabel, latitude, longitude };
  } catch {
    return EMPTY_CONTEXT;
  }
}

const WEATHER_LABELS: Record<number, string> = {
  0: 'Clear sky',
  1: 'Mostly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Fog',
  51: 'Light drizzle',
  53: 'Drizzle',
  55: 'Heavy drizzle',
  61: 'Light rain',
  63: 'Rain',
  65: 'Heavy rain',
  71: 'Light snow',
  73: 'Snow',
  75: 'Heavy snow',
  80: 'Rain showers',
  81: 'Rain showers',
  82: 'Violent showers',
  95: 'Thunderstorm',
};

export function weatherLabel(code: number | null): string | null {
  if (code === null) return null;
  return WEATHER_LABELS[code] ?? 'Weather';
}
