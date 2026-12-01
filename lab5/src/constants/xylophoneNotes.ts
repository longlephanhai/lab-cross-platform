import type { AudioSource } from 'expo-audio';

export interface XylophoneNote {
  id: number;
  noteLabel: string;
  solfege: string;
  color: string;
  textColor: string;
  sound: AudioSource;
}

export const XYLOPHONE_NOTES: XylophoneNote[] = [
  {
    id: 1,
    noteLabel: 'C',
    solfege: 'Do',
    color: '#E53935',
    textColor: '#FFFFFF',
    sound: require('../../assets/sounds/note1.wav'),
  },
  {
    id: 2,
    noteLabel: 'D',
    solfege: 'Re',
    color: '#FB8C00',
    textColor: '#FFFFFF',
    sound: require('../../assets/sounds/note2.wav'),
  },
  {
    id: 3,
    noteLabel: 'E',
    solfege: 'Mi',
    color: '#FDD835',
    textColor: '#263238',
    sound: require('../../assets/sounds/note3.wav'),
  },
  {
    id: 4,
    noteLabel: 'F',
    solfege: 'Fa',
    color: '#43A047',
    textColor: '#FFFFFF',
    sound: require('../../assets/sounds/note4.wav'),
  },
  {
    id: 5,
    noteLabel: 'G',
    solfege: 'Sol',
    color: '#00897B',
    textColor: '#FFFFFF',
    sound: require('../../assets/sounds/note5.wav'),
  },
  {
    id: 6,
    noteLabel: 'A',
    solfege: 'La',
    color: '#1E88E5',
    textColor: '#FFFFFF',
    sound: require('../../assets/sounds/note6.wav'),
  },
  {
    id: 7,
    noteLabel: 'B',
    solfege: 'Si',
    color: '#8E24AA',
    textColor: '#FFFFFF',
    sound: require('../../assets/sounds/note7.wav'),
  },
];

