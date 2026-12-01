import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getLocationWeather } from '../services/weatherService';
import type { RootStackParamList, WeatherData } from '../types/weather';

type LocationScreenProps = NativeStackScreenProps<RootStackParamList, 'Location'>;

const LOCATION_BG = require('../../assets/images/location_background.png');


export function LocationScreen({ route, navigation }: LocationScreenProps) {
  const [weather, setWeather] = useState<WeatherData>(route.params.weatherData);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    setWeather(route.params.weatherData);
  }, [route.params.weatherData]);

  const handleRefreshGps = async () => {
    setRefreshing(true);
    try {
      const updated = await getLocationWeather();
      setWeather(updated);
    } catch (err) {
      Alert.alert(
        'Lỗi cập nhật',
        err instanceof Error ? err.message : 'Không thể lấy thời tiết GPS.'
      );
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <View style={styles.screen}>
      <Image
        source={LOCATION_BG}
        style={[StyleSheet.absoluteFill, styles.bgImage]}
        resizeMode="cover"
      />

      <SafeAreaView style={styles.container}>
        <View style={styles.topBar}>
          <Pressable
            onPress={handleRefreshGps}
            disabled={refreshing}
            accessibilityRole="button"
            accessibilityLabel="Cập nhật thời tiết theo vị trí GPS"
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.iconButtonPressed,
            ]}
          >
            {refreshing ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Ionicons name="navigate" size={28} color="#FFFFFF" />
            )}
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate('City')}
            accessibilityRole="button"
            accessibilityLabel="Tìm thành phố"
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.iconButtonPressed,
            ]}
          >
            <Ionicons name="search" size={28} color="#FFFFFF" />
          </Pressable>
        </View>

        <View style={styles.weatherCenter}>
          <View style={styles.tempRow}>
            <Text style={styles.tempText}>{weather.temperature}°</Text>
            <Ionicons
              name={weather.iconName}
              size={84}
              color={weather.iconColor}
            />
          </View>

          <Text style={styles.cityText}>
            {weather.cityName}
            {weather.country ? `, ${weather.country}` : ''}
          </Text>
          <Text style={styles.descText}>{weather.description}</Text>

          <View style={styles.metricsCard}>
            <View style={styles.metricItem}>
              <Ionicons name="water-outline" size={20} color="#7DD3FC" />
              <Text style={styles.metricValue}>{weather.humidity}%</Text>
              <Text style={styles.metricLabel}>Độ ẩm</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricItem}>
              <Ionicons name="speedometer-outline" size={20} color="#7DD3FC" />
              <Text style={styles.metricValue}>{weather.windSpeed} km/h</Text>
              <Text style={styles.metricLabel}>Gió</Text>
            </View>
          </View>
        </View>

        <View style={styles.messageBox}>
          <Text style={styles.messageText}>
            {weather.message} in {weather.cityName}!
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  bgImage: {
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconButtonPressed: {
    opacity: 0.75,
  },
  weatherCenter: {
    alignItems: 'center',
  },
  tempRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  tempText: {
    color: '#FFFFFF',
    fontSize: 92,
    fontWeight: '800',
  },
  cityText: {
    color: '#F8FAFC',
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 6,
  },
  descText: {
    color: '#BAE6FD',
    fontSize: 18,
    fontWeight: '500',
    marginTop: 4,
  },
  metricsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.3)',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 28,
    marginTop: 24,
    gap: 24,
  },
  metricItem: {
    alignItems: 'center',
    gap: 4,
  },
  metricValue: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  metricLabel: {
    color: '#CBD5E1',
    fontSize: 13,
  },
  metricDivider: {
    width: 1,
    height: 36,
    backgroundColor: 'rgba(148, 163, 184, 0.35)',
  },
  messageBox: {
    paddingBottom: 16,
    paddingHorizontal: 6,
  },
  messageText: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '800',
    textAlign: 'right',
    lineHeight: 44,
  },
});

