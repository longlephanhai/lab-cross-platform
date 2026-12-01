import * as Location from 'expo-location';

export interface CoordinatesResult {
  latitude: number;
  longitude: number;
  cityName: string;
  isFallback: boolean;
}

const DEFAULT_LOCATION: CoordinatesResult = {
  latitude: 16.0544,
  longitude: 108.2022,
  cityName: 'Da Nang',
  isFallback: true,
};


export async function getCurrentLocation(): Promise<CoordinatesResult> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      return DEFAULT_LOCATION;
    }

    const position = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    const { latitude, longitude } = position.coords;
    let cityName = 'Current Location';

    try {
      const places = await Location.reverseGeocodeAsync({ latitude, longitude });
      if (places.length > 0) {
        const place = places[0];
        cityName =
          place.city ||
          place.subregion ||
          place.region ||
          place.country ||
          'Current Location';
      }
    } catch {
      
    }

    return {
      latitude,
      longitude,
      cityName,
      isFallback: false,
    };
  } catch {
    return DEFAULT_LOCATION;
  }
}

