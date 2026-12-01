import { Ionicons } from '@expo/vector-icons';
import { ImageSourcePropType } from 'react-native';

export interface ContactItem {
  id: string;
  iconName: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  actionUrl?: string;
}

export interface ProfileData {
  name: string;
  role: string;
  location?: string;
  skills?: string[];
  avatar: ImageSourcePropType;
  contacts: ContactItem[];
}


export const PROFILE_DATA: ProfileData = {
  name: 'Le Phan Hai Long',
  role: 'Full-stack developer',
  location: 'Da Nang City, Vietnam',
  skills: ['React Native', 'TypeScript', 'Expo', 'Node.js'],
  avatar: require('../../assets/images/avatar.png'),
  contacts: [
    {
      id: 'phone',
      iconName: 'call',
      label: 'Số điện thoại',
      value: '+84 777 519 548',
      actionUrl: 'tel:+84777519548',
    },
    {
      id: 'email',
      iconName: 'mail',
      label: 'Email',
      value: 'longlph.23it@gmail.com',
      actionUrl: 'mailto:longlph.23it@gmail.com',
    },
    {
      id: 'github',
      iconName: 'logo-github',
      label: 'GitHub',
      value: 'github.com/longlephanhai',
      actionUrl: 'https://github.com/longlephanhai',
    },
    {
      id: 'website',
      iconName: 'globe-outline',
      label: 'Portfolio',
      value: 'longlephanhai-portfolio.vercel.app',
      actionUrl: 'https://longlephanhai-portfolio.vercel.app/',
    },
  ],
};
