import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';
import { colors, fonts, radius } from '../src/lib/theme';

const PARAGRAPHS = [
  "Some moments have an atmosphere. The hum of a kitchen mid dinner. Rain starting. The kettle before anyone else wakes up. A beach you didn't plan to stop at. Everyone talking at once around a table you didn't want to leave. The particular quiet of a room right after everyone's left. Don't just remember the name of the song, remember where you were when you heard it.",
  "Keeps is a small ritual for capturing that atmosphere, exactly as it sounded. Tap the button, and it records ten seconds of the world around you. Choose the feeling it gave you. That's the whole app.",
  'No filters, no framing, nothing to write. Just the sound of a moment, kept as it actually was.',
  'Over time, your Keeps build into something bigger: a timeline of atmospheres to wander back through, a map of where they happened, a wheel of the feelings that keep showing up.',
  'No account, no streaks, just a small archive of what the air felt like, moment by moment.',
];

export default function About() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <Pressable onPress={() => router.back()} hitSlop={10} style={styles.backButton}>
        <Feather name="chevron-left" size={22} color={colors.text} />
      </Pressable>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>About Keeps</Text>

        <View style={styles.body}>
          {PARAGRAPHS.map((p, i) => (
            <Text key={i} style={styles.paragraph}>
              {p}
            </Text>
          ))}
        </View>

        <Text style={styles.tagline}>Feel the moment. Keep the Feeling.</Text>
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
    marginBottom: 24,
  },
  body: {
    gap: 18,
  },
  paragraph: {
    fontFamily: fonts.sans,
    fontSize: 15,
    lineHeight: 23,
    color: colors.textMuted,
  },
  tagline: {
    marginTop: 32,
    textAlign: 'center',
    fontFamily: fonts.serif,
    fontSize: 17,
    fontStyle: 'italic',
    color: colors.sageDark,
  },
});
