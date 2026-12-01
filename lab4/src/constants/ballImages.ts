import { ImageSourcePropType } from 'react-native';

export type BallNumber = 1 | 2 | 3 | 4 | 5;

export const BALL_IMAGES: Record<BallNumber, ImageSourcePropType> = {
  1: require('../../assets/images/ball1.png'),
  2: require('../../assets/images/ball2.png'),
  3: require('../../assets/images/ball3.png'),
  4: require('../../assets/images/ball4.png'),
  5: require('../../assets/images/ball5.png'),
};

export const BALL_LABELS: Record<BallNumber, string> = {
  1: 'Yes',
  2: 'No',
  3: 'Ask Again Later',
  4: 'The Answer is Yes',
  5: 'I Have No Idea',
};


export function getRandomBallNumber(): BallNumber {
  return (Math.floor(Math.random() * 5) + 1) as BallNumber;
}

