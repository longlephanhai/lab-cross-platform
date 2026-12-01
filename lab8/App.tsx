import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { COLORS } from './src/constants/theme';
import { InputScreen } from './src/screens/InputScreen';
import { ResultScreen } from './src/screens/ResultScreen';
import type { RootStackParamList } from './src/types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

const APP_THEME = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: COLORS.background,
    card: COLORS.appBar,
    text: COLORS.white,
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer theme={APP_THEME}>
        <Stack.Navigator
          initialRouteName="Input"
          screenOptions={{
            headerStyle: { backgroundColor: COLORS.appBar },
            headerTintColor: COLORS.white,
            headerTitleAlign: 'center',
            headerShadowVisible: false,
            headerTitleStyle: {
              fontWeight: '700',
              fontSize: 18,
            },
          }}
        >
          <Stack.Screen
            name="Input"
            component={InputScreen}
            options={{ title: 'BMI CALCULATOR' }}
          />
          <Stack.Screen
            name="Result"
            component={ResultScreen}
            options={{ title: 'BMI CALCULATOR' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
