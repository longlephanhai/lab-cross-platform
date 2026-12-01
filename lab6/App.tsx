import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QuizzlerScreen } from './src/screens/QuizzlerScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <QuizzlerScreen />
    </SafeAreaProvider>
  );
}
