import type { ComponentProps } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';
import { colors, fonts, radius } from '../src/lib/theme';

type FeatherName = ComponentProps<typeof Feather>['name'];

const STEPS: { icon: FeatherName; title: string; body: string }[] = [
  {
    icon: 'circle',
    title: 'Tap when it matters',
    body: 'When something feels worth keeping, tap the button on the Home screen. There\'s nothing to set up first.',
  },
  {
    icon: 'mic',
    title: 'Ten seconds, no more',
    body: 'Keeps records exactly ten seconds of the sound around you, then stops on its own. You can cancel any time while it\'s listening.',
  },
  {
    icon: 'heart',
    title: 'Choose a feeling',
    body: 'Pick the one feeling that fits. There\'s no note to write and no editing afterwards — just your first instinct.',
  },
  {
    icon: 'check',
    title: "That's it — it's kept",
    body: 'The moment saves itself the instant you choose a feeling. No save button, nothing else to do.',
  },
];

const PLACES: { icon: FeatherName; title: string; body: string }[] = [
  {
    icon: 'clock',
    title: 'Timeline',
    body: 'Every Keep, grouped into Today, This Week, and by month — a quiet scroll through everything you\'ve kept.',
  },
  {
    icon: 'map-pin',
    title: 'Map',
    body: 'Keeps recorded near each other cluster into a single pin. Tap a pin to see everything kept there.',
  },
  {
    icon: 'pie-chart',
    title: 'Wheel',
    body: 'A portrait of your moments — built from the feelings you\'ve chosen, one Keep at a time.',
  },
];

export default function HowToUse() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <Pressable onPress={() => router.back()} hitSlop={10} style={styles.backButton}>
        <Feather name="chevron-left" size={22} color={colors.text} />
      </Pressable>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>How to use Keeps</Text>
        <Text style={styles.intro}>
          The whole ritual takes about fifteen seconds. That's the point.
        </Text>

        {STEPS.map((step, i) => (
          <View key={step.title} style={styles.stepRow}>
            <View style={styles.iconWrap}>
              <Feather name={step.icon} size={18} color={colors.sage} />
            </View>
            <View style={styles.stepBody}>
              <Text style={styles.stepTitle}>
                {i + 1}. {step.title}
              </Text>
              <Text style={styles.stepText}>{step.body}</Text>
            </View>
          </View>
        ))}

        <Text style={styles.groupTitle}>Around the button</Text>
        {PLACES.map((place) => (
          <View key={place.title} style={styles.stepRow}>
            <View style={styles.iconWrap}>
              <Feather name={place.icon} size={18} color={colors.sage} />
            </View>
            <View style={styles.stepBody}>
              <Text style={styles.stepTitle}>{place.title}</Text>
              <Text style={styles.stepText}>{place.body}</Text>
            </View>
          </View>
        ))}

        <Text style={styles.footerText}>Some moments find us. That's all this is for.</Text>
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
  groupTitle: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 12,
    marginBottom: 16,
  },
  stepRow: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 22,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceMuted,
  },
  stepBody: {
    flex: 1,
  },
  stepTitle: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 15,
    color: colors.text,
  },
  stepText: {
    marginTop: 3,
    fontFamily: fonts.sans,
    fontSize: 13,
    lineHeight: 19,
    color: colors.textMuted,
  },
  footerText: {
    marginTop: 20,
    textAlign: 'center',
    fontFamily: fonts.sans,
    fontSize: 13,
    fontStyle: 'italic',
    color: colors.textFaint,
  },
});
