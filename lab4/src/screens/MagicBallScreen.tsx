import { useRef, useState } from 'react';
import { Animated, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  BALL_IMAGES,
  BALL_LABELS,
  BallNumber,
  getRandomBallNumber,
} from '../constants/ballImages';


export function MagicBallScreen() {
  const [ballNumber, setBallNumber] = useState<BallNumber>(1);
  const shakeAnim = useRef(new Animated.Value(0)).current;

  const handleBallPress = () => {
    setBallNumber(getRandomBallNumber());

    shakeAnim.setValue(0);
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: -10, duration: 55, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 55, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -6, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top', 'left', 'right']} style={styles.headerSafeArea}>
        <View style={styles.appBar}>
          <Text style={styles.appBarTitle}>Ask Me Anything</Text>
        </View>
      </SafeAreaView>

      <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.body}>
        <Pressable
          onPress={handleBallPress}
          accessibilityRole="button"
          accessibilityLabel={`Quả cầu Magic 8 Ball, câu trả lời hiện tại: ${BALL_LABELS[ballNumber]}`}
          style={({ pressed }) => [
            styles.ballPressable,
            pressed && styles.ballPressed,
          ]}
        >
          <Animated.View style={{ transform: [{ translateX: shakeAnim }] }}>
            <Image
              source={BALL_IMAGES[ballNumber]}
              style={styles.ballImage}
              resizeMode="contain"
            />
          </Animated.View>
        </Pressable>

        <Text style={styles.hintText}>Hãy đặt câu hỏi rồi chạm vào quả cầu</Text>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#2196F3',
  },
  headerSafeArea: {
    backgroundColor: '#1565C0',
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
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  ballPressable: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  ballPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.96 }],
  },
  ballImage: {
    width: 300,
    height: 300,
  },
  hintText: {
    marginTop: 24,
    color: '#E3F2FD',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
});

