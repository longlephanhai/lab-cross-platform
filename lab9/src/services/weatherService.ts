import type { Ionicons } from '@expo/vector-icons';
import type { WeatherData } from '../types/weather';
import { getCurrentLocation } from './locationService';

const FORECAST_BASE_URL =
  process.env.EXPO_PUBLIC_FORECAST_BASE_URL
const GEOCODING_BASE_URL =
  process.env.EXPO_PUBLIC_GEOCODING_BASE_URL

interface OpenMeteoForecastResponse {
  current?: {
    temperature_2m?: number;
    relative_humidity_2m?: number;
    weather_code?: number;
    wind_speed_10m?: number;
  };
}

interface OpenMeteoGeocodingResponse {
  results?: Array<{
    name: string;
    country?: string;
    latitude: number;
    longitude: number;
  }>;
}

interface WeatherConditionMeta {
  iconName: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  description: string;
}

function getWeatherConditionMeta(code: number): WeatherConditionMeta {
  if (code === 0) {
    return {
      iconName: 'sunny',
      iconColor: '#FACC15',
      description: 'Trời quang đãng',
    };
  }
  if (code <= 3) {
    return {
      iconName: 'partly-sunny',
      iconColor: '#FDE047',
      description: 'Có mây nhẹ',
    };
  }
  if (code === 45 || code === 48) {
    return {
      iconName: 'cloud',
      iconColor: '#CBD5E1',
      description: 'Có sương mù',
    };
  }
  if (code >= 51 && code <= 67) {
    return {
      iconName: 'rainy',
      iconColor: '#60A5FA',
      description: 'Trời có mưa',
    };
  }
  if (code >= 71 && code <= 77) {
    return {
      iconName: 'snow',
      iconColor: '#E0F2FE',
      description: 'Có tuyết rơi',
    };
  }
  if (code >= 80 && code <= 82) {
    return {
      iconName: 'rainy',
      iconColor: '#38BDF8',
      description: 'Mưa rào',
    };
  }
  if (code >= 95) {
    return {
      iconName: 'thunderstorm',
      iconColor: '#F59E0B',
      description: 'Có dông sét',
    };
  }
  return {
    iconName: 'cloudy',
    iconColor: '#E2E8F0',
    description: 'Nhiều mây',
  };
}

function getTemperatureMessage(temp: number): string {
  if (temp > 28) {
    return "It's 🍦 time";
  }
  if (temp > 20) {
    return 'Time for shorts and 👕';
  }
  if (temp < 10) {
    return "You'll need 🧣 and 🧤";
  }
  return 'Bring a 🧥 just in case';
}

/**
 * Lấy dữ liệu thời tiết hiện tại theo tọa độ lat/lon từ Open-Meteo API.
 */
export async function fetchWeatherByCoords(
  latitude: number,
  longitude: number,
  cityName: string,
  country?: string
): Promise<WeatherData> {
  const url =
    `${FORECAST_BASE_URL}?latitude=${latitude}&longitude=${longitude}` +
    `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Không thể tải dữ liệu thời tiết (${response.status})`);
  }

  const json = (await response.json()) as OpenMeteoForecastResponse;
  const current = json.current;
  if (!current || typeof current.temperature_2m !== 'number') {
    throw new Error('Dữ liệu thời tiết trả về không hợp lệ.');
  }

  const temperature = Math.round(current.temperature_2m);
  const conditionCode = current.weather_code ?? 0;
  const meta = getWeatherConditionMeta(conditionCode);

  return {
    temperature,
    conditionCode,
    cityName,
    country,
    humidity: Math.round(current.relative_humidity_2m ?? 0),
    windSpeed: Math.round(current.wind_speed_10m ?? 0),
    iconName: meta.iconName,
    iconColor: meta.iconColor,
    description: meta.description,
    message: getTemperatureMessage(temperature),
  };
}

/**
 * Lấy thời tiết tại vị trí hiện tại của thiết bị.
 */
export async function getLocationWeather(): Promise<WeatherData> {
  const location = await getCurrentLocation();
  return fetchWeatherByCoords(
    location.latitude,
    location.longitude,
    location.cityName
  );
}

/**
 * Tìm tọa độ thành phố và lấy dữ liệu thời tiết hiện tại theo tên thành phố.
 */
export async function getCityWeather(cityQuery: string): Promise<WeatherData> {
  const trimmed = cityQuery.trim();
  if (!trimmed) {
    throw new Error('Vui lòng nhập tên thành phố.');
  }

  const geoUrl = `${GEOCODING_BASE_URL}?name=${encodeURIComponent(
    trimmed
  )}&count=1&language=en&format=json`;

  const geoRes = await fetch(geoUrl);
  if (!geoRes.ok) {
    throw new Error(`Lỗi tìm kiếm thành phố (${geoRes.status})`);
  }

  const geoJson = (await geoRes.json()) as OpenMeteoGeocodingResponse;
  const match = geoJson.results?.[0];
  if (!match) {
    throw new Error(`Không tìm thấy thành phố "${trimmed}".`);
  }

  return fetchWeatherByCoords(
    match.latitude,
    match.longitude,
    match.name,
    match.country
  );
}

