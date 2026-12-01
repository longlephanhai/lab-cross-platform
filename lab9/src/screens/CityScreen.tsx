import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getCityWeather } from '../services/weatherService';
import type { RootStackParamList } from '../types/weather';

type CityScreenProps = NativeStackScreenProps<RootStackParamList, 'City'>;

const CITY_BG = require('../../assets/images/city_background.png');
const QUICK_CITIES = ['Da Nang', 'Hanoi', 'Ho Chi Minh', 'Tokyo', 'London'];


export function CityScreen({ navigation }: CityScreenProps) {
  const [cityName, setCityName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSearch = async (queryOverride?: string) => {
    const query = (queryOverride ?? cityName).trim();
    if (!query) {
      setErrorMessage('Vui lòng nhập tên thành phố.');
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    try {
      const weatherData = await getCityWeather(query);
      navigation.popTo('Location', { weatherData });
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Không thể tìm thấy thành phố.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.screen}>
      <Image
        source={CITY_BG}
        style={[StyleSheet.absoluteFill, styles.bgImage]}
        resizeMode="cover"
      />

      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.topBar}>
            <Pressable
              onPress={() => navigation.goBack()}
              accessibilityRole="button"
              accessibilityLabel="Quay lại"
              style={({ pressed }) => [
                styles.backButton,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons name="arrow-back" size={26} color="#FFFFFF" />
            </Pressable>
          </View>

          <View style={styles.formContainer}>
            <Text style={styles.title}>Tìm kiếm thành phố</Text>

            <View style={styles.inputRow}>
              <Ionicons
                name="business-outline"
                size={22}
                color="#334155"
                style={styles.inputIcon}
              />
              <TextInput
                value={cityName}
                onChangeText={(text) => {
                  setCityName(text);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="Nhập tên thành phố (VD: Da Nang)"
                placeholderTextColor="#64748B"
                style={styles.input}
                returnKeyType="search"
                autoCapitalize="words"
                onSubmitEditing={() => handleSearch()}
              />
            </View>

            {errorMessage ? (
              <Text style={styles.errorText}>{errorMessage}</Text>
            ) : null}

            <View style={styles.chipsRow}>
              {QUICK_CITIES.map((city) => (
                <Pressable
                  key={city}
                  onPress={() => {
                    setCityName(city);
                    handleSearch(city);
                  }}
                  style={({ pressed }) => [
                    styles.chip,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={styles.chipText}>{city}</Text>
                </Pressable>
              ))}
            </View>

            <Pressable
              onPress={() => handleSearch()}
              disabled={loading}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.submitButton,
                pressed && !loading && styles.pressed,
              ]}
            >
              {loading ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <Text style={styles.submitText}>Get Weather</Text>
              )}
            </Pressable>
          </View>
        </KeyboardAvoidingView>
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
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  flex: {
    flex: 1,
  },
  topBar: {
    alignItems: 'flex-start',
  },
  backButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.8,
  },
  formContainer: {
    marginTop: 32,
    gap: 14,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 4,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 54,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '500',
  },
  errorText: {
    color: '#FCA5A5',
    fontSize: 14,
    fontWeight: '600',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.45)',
    borderRadius: 18,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  chipText: {
    color: '#E2E8F0',
    fontSize: 13,
    fontWeight: '600',
  },
  submitButton: {
    marginTop: 8,
    backgroundColor: '#0284C7',
    height: 54,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});

