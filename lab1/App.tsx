import { StatusBar } from 'expo-status-bar';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

/**
 * Lab 1: I Am Rich
 * Displays a dark slate header bar and a centered diamond image on a blue-grey background.
 */
export default function App() {
  return (
    <SafeAreaProvider>
      <View style={styles.screen}>
        <StatusBar style="light" />
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.headerSafeArea}>
          <View style={styles.appBar}>
            <Text style={styles.appBarTitle}>I Am Rich</Text>
          </View>
        </SafeAreaView>

        <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.body}>
          <Image
            source={require('./assets/diamond.png')}
            style={styles.diamondImage}
            resizeMode="contain"
            accessibilityLabel="Diamond"
          />
        </SafeAreaView>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#607D8B',
  },
  headerSafeArea: {
    backgroundColor: '#263238',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },
  appBar: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  appBarTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  diamondImage: {
    width: 260,
    height: 260,
  },
});
