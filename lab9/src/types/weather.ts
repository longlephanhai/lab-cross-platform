import type { Ionicons } from '@expo/vector-icons';

export interface WeatherData {
  temperature: number;
  conditionCode: number;
  cityName: string;
  country?: string;
  humidity: number;
  windSpeed: number;
  iconName: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  description: string;
  message: string;
}

export type RootStackParamList = {
  Loading: undefined;
  Location: {
    weatherData: WeatherData;
  };
  City: undefined;
};

