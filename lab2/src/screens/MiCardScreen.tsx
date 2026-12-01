import { Ionicons } from '@expo/vector-icons';
import {
  Alert,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ContactCard } from '../components/ContactCard';
import { ContactItem, PROFILE_DATA } from '../constants/profile';


export function MiCardScreen() {
  const handleContactPress = async (contact: ContactItem) => {
    if (!contact.actionUrl) {
      return;
    }

    try {
      const supported = await Linking.canOpenURL(contact.actionUrl);
      if (supported) {
        await Linking.openURL(contact.actionUrl);
      } else {
        Alert.alert(contact.label, contact.value);
      }
    } catch {
      Alert.alert(contact.label, contact.value);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={PROFILE_DATA.avatar}
          style={styles.avatar}
          accessibilityLabel={`Ảnh đại diện của ${PROFILE_DATA.name}`}
        />

        <Text style={styles.name}>{PROFILE_DATA.name}</Text>
        <Text style={styles.role}>{PROFILE_DATA.role}</Text>

        {PROFILE_DATA.location ? (
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color="#E0F2F1" />
            <Text style={styles.locationText}>{PROFILE_DATA.location}</Text>
          </View>
        ) : null}

        {PROFILE_DATA.skills && PROFILE_DATA.skills.length > 0 ? (
          <View style={styles.skillsContainer}>
            {PROFILE_DATA.skills.map((skill) => (
              <View key={skill} style={styles.skillBadge}>
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
        ) : null}

        <View style={styles.divider} />

        <View style={styles.contactsWrapper}>
          {PROFILE_DATA.contacts.map((contact) => (
            <ContactCard
              key={contact.id}
              iconName={contact.iconName}
              text={contact.value}
              accessibilityLabel={`${contact.label}: ${contact.value}`}
              onPress={() => handleContactPress(contact)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#009688',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 28,
  },
  avatar: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 2,
    borderColor: '#E0F2F1',
    marginBottom: 12,
  },
  name: {
    width: '100%',
    flexShrink: 1,
    fontFamily: 'Pacifico_400Regular',
    fontSize: 32,
    color: '#FFFFFF',
    textAlign: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  role: {
    width: '100%',
    fontFamily: 'SourceSans3_700Bold',
    fontSize: 15,
    color: '#B2DFDB',
    letterSpacing: 1.8,
    textAlign: 'center',
    marginTop: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 4,
  },
  locationText: {
    fontFamily: 'SourceSans3_400Regular',
    fontSize: 14,
    color: '#E0F2F1',
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 14,
  },
  skillBadge: {
    backgroundColor: 'rgba(0, 77, 64, 0.45)',
    borderWidth: 1,
    borderColor: '#80CBC4',
    borderRadius: 16,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  skillText: {
    fontFamily: 'SourceSans3_700Bold',
    fontSize: 12,
    color: '#E0F2F1',
    letterSpacing: 0.5,
  },
  divider: {
    width: 150,
    height: 1,
    backgroundColor: '#80CBC4',
    marginVertical: 18,
  },
  contactsWrapper: {
    width: '100%',
    alignItems: 'center',
  },
});
