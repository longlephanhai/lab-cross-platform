import { Pacifico_400Regular } from '@expo-google-fonts/pacifico';
import {
  SourceSans3_400Regular,
  SourceSans3_700Bold,
} from '@expo-google-fonts/source-sans-3';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MiCardScreen } from './src/screens/MiCardScreen';

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    Pacifico_400Regular,
    SourceSans3_400Regular,
    SourceSans3_700Bold,
  });

  if (!fontsLoaded && !fontError) {
    return (
      <View style={styles.loaderContainer}>
        <StatusBar style="light" />
        <ActivityIndicator size="large" color="#FFFFFF" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <MiCardScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    backgroundColor: '#009688',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
