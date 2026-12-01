import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getLocationWeather } from '../services/weatherService';
import type { RootStackParamList } from '../types/weather';

type LoadingScreenProps = NativeStackScreenProps<RootStackParamList, 'Loading'>;

export function LoadingScreen({ navigation }: LoadingScreenProps) {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadWeather = useCallback(async () => {
    setErrorMessage(null);
    try {
      const weatherData = await getLocationWeather();
      navigation.replace('Location', { weatherData });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Không thể kết nối máy chủ thời tiết.';
      setErrorMessage(message);
    }
  }, [navigation]);

  useEffect(() => {
    loadWeather();
  }, [loadWeather]);

  return (
    <SafeAreaView style={styles.container}>
      {errorMessage ? (
        <View style={styles.centerBox}>
          <Text style={styles.errorTitle}>Không tải được thời tiết</Text>
          <Text style={styles.errorText}>{errorMessage}</Text>
          <Pressable
            onPress={loadWeather}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.retryButton,
              pressed && styles.retryPressed,
            ]}
          >
            <Text style={styles.retryText}>Thử lại</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.centerBox}>
          <ActivityIndicator size="large" color="#38BDF8" />
          <Text style={styles.loadingText}>Đang lấy dữ liệu thời tiết...</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  centerBox: {
    alignItems: 'center',
    gap: 14,
  },
  loadingText: {
    color: '#E2E8F0',
    fontSize: 16,
    fontWeight: '500',
  },
  errorTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  errorText: {
    color: '#CBD5E1',
    fontSize: 15,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 8,
    backgroundColor: '#38BDF8',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 24,
  },
  retryPressed: {
    opacity: 0.85,
  },
  retryText: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '700',
  },
});

