import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';
import { KeepCard } from '../src/components/KeepCard';
import { useKeeps } from '../src/context/KeepsContext';
import { colors, fonts, radius } from '../src/lib/theme';

export default function Saved() {
  const router = useRouter();
  const { keeps } = useKeeps();
  const latest = keeps[0] ?? null;

  useEffect(() => {
    if (keeps.length === 0) {
      router.replace('/');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!latest) return null;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.replace('/')} hitSlop={10} style={styles.backButton}>
          <Feather name="chevron-left" size={20} color={colors.text} />
        </Pressable>
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>It's a keep!</Text>
        <Text style={styles.subtitle}>Your moment has been saved.</Text>

        <View style={styles.cardWrap}>
          <KeepCard keep={latest} />
        </View>

        <Pressable
          onPress={() => router.replace('/')}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
        >
          <Text style={styles.primaryButtonText}>Back to Home</Text>
        </Pressable>

        <Pressable onPress={() => router.replace('/?autoRecord=1')} hitSlop={8}>
          <Text style={styles.secondaryLink}>Keep another moment</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  title: {
    marginTop: 12,
    fontFamily: fonts.serif,
    fontSize: 26,
    color: colors.text,
  },
  subtitle: {
    marginTop: 4,
    fontFamily: fonts.sans,
    fontSize: 14,
    color: colors.textMuted,
  },
  cardWrap: {
    marginTop: 32,
    width: '100%',
  },
  primaryButton: {
    marginTop: 40,
    width: '100%',
    paddingVertical: 16,
    borderRadius: radius.pill,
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
  secondaryLink: {
    marginTop: 18,
    fontFamily: fonts.sansMedium,
    fontSize: 14,
    color: colors.textMuted,
  },
});
