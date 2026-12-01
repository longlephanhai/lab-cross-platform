import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DiceeScreen } from './src/screens/DiceeScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <DiceeScreen />
    </SafeAreaProvider>
  );
}
