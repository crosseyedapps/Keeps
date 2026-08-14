import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Logo } from '../src/components/Logo';
import { PulsingTwig } from '../src/components/PulsingTwig';
import { markOnboardingSeen } from '../src/lib/storage';
import { colors, fonts } from '../src/lib/theme';

export default function Onboarding() {
  const router = useRouter();

  async function begin() {
    await markOnboardingSeen();
    router.replace('/?autoRecord=1');
  }

  async function skip() {
    await markOnboardingSeen();
    router.replace('/');
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.body}>
        <View style={styles.top}>
          <Logo width={150} />
        </View>

        <Text style={styles.tagline}>Feel the moment.{'\n'}Keep the feeling.</Text>

        <View style={styles.artWrap}>
          <PulsingTwig size={220} />
        </View>

        <View style={styles.bottom}>
          <Pressable
            onPress={begin}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
          >
            <Text style={styles.primaryButtonText}>Keep your first moment</Text>
          </Pressable>
          <Pressable onPress={skip} hitSlop={8}>
            <Text style={styles.skipText}>Not yet — take me to Home</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  body: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    paddingVertical: 24,
  },
  top: {
    alignItems: 'center',
    marginTop: 20,
  },
  artWrap: {
    alignItems: 'center',
  },
  tagline: {
    textAlign: 'center',
    fontFamily: fonts.serif,
    fontSize: 32,
    lineHeight: 40,
    color: colors.text,
  },
  bottom: {
    alignItems: 'center',
  },
  primaryButton: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 999,
    backgroundColor: colors.sage,
    alignItems: 'center',
  },
  primaryButtonPressed: {
    backgroundColor: colors.sageDark,
  },
  primaryButtonText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 15,
    color: colors.surface,
  },
  skipText: {
    marginTop: 16,
    fontFamily: fonts.sansMedium,
    fontSize: 14,
    color: colors.textMuted,
  },
});
