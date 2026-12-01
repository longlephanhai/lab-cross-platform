import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { XylophoneScreen } from './src/screens/XylophoneScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <XylophoneScreen />
    </SafeAreaProvider>
  );
}
