import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';
import { colors, fonts, radius } from '../src/lib/theme';

const POINTS = [
  {
    title: 'Recording only happens when you tap',
    body: 'The microphone is never listening in the background. It turns on the moment you tap the button, and off again exactly ten seconds later — always.',
  },
  {
    title: 'Nothing leaves your device',
    body: 'Every recording, feeling, date, and place is stored locally on your phone. Keeps has no account, no server, and no sign-in — there is nowhere for your Keeps to go.',
  },
  {
    title: 'No one reads or listens to your Keeps',
    body: 'There is no AI analysis, transcription, or review of what you record — by us or anyone else. Your recordings are yours alone.',
  },
  {
    title: 'Location and weather are optional',
    body: 'If you allow location access, Keeps attaches an approximate place and the weather at that moment. You can decline the permission entirely and Keeps will still work — a Keep just won\'t have a place attached.',
  },
  {
    title: 'Deleting is permanent, and instant',
    body: 'Reset all Keeps in Settings removes every recording from your device straight away. There\'s no trash, no backup copy, and no way to undo it.',
  },
];

export default function Privacy() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <Pressable onPress={() => router.back()} hitSlop={10} style={styles.backButton}>
        <Feather name="chevron-left" size={22} color={colors.text} />
      </Pressable>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>Privacy</Text>
        <Text style={styles.intro}>Privacy isn't a setting here — it's how Keeps is built.</Text>

        {POINTS.map((point) => (
          <View key={point.title} style={styles.point}>
            <Text style={styles.pointTitle}>{point.title}</Text>
            <Text style={styles.pointBody}>{point.body}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  backButton: {
    width: 44,
    height: 44,
    marginLeft: 20,
    marginTop: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  scroll: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 56,
  },
  pageTitle: {
    fontFamily: fonts.serif,
    fontSize: 28,
    color: colors.text,
  },
  intro: {
    marginTop: 8,
    marginBottom: 28,
    fontFamily: fonts.sans,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textMuted,
  },
  point: {
    marginBottom: 24,
  },
  pointTitle: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 15,
    color: colors.text,
  },
  pointBody: {
    marginTop: 4,
    fontFamily: fonts.sans,
    fontSize: 13,
    lineHeight: 20,
    color: colors.textMuted,
  },
});
