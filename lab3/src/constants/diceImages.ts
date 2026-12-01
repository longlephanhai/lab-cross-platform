import { ImageSourcePropType } from 'react-native';

export type DiceValue = 1 | 2 | 3 | 4 | 5 | 6;

export const DICE_IMAGES: Record<DiceValue, ImageSourcePropType> = {
  1: require('../../assets/images/dice1.png'),
  2: require('../../assets/images/dice2.png'),
  3: require('../../assets/images/dice3.png'),
  4: require('../../assets/images/dice4.png'),
  5: require('../../assets/images/dice5.png'),
  6: require('../../assets/images/dice6.png'),
};


export function rollDie(): DiceValue {
  return (Math.floor(Math.random() * 6) + 1) as DiceValue;
}

