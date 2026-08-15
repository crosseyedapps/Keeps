import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';
import Constants from 'expo-constants';
import { useKeeps } from '../src/context/KeepsContext';
import { colors, fonts, radius } from '../src/lib/theme';

export default function Settings() {
  const router = useRouter();
  const { keeps, resetAllKeeps } = useKeeps();

  function confirmReset() {
    if (keeps.length === 0) return;
    Alert.alert(
      'Reset all Keeps?',
      `This permanently deletes all ${keeps.length} Keep${keeps.length === 1 ? '' : 's'} and their recordings from this device. This can't be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete everything', style: 'destructive', onPress: () => resetAllKeeps() },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <Pressable onPress={() => router.back()} hitSlop={10} style={styles.backButton}>
        <Feather name="chevron-left" size={22} color={colors.text} />
      </Pressable>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>Settings</Text>

        <View style={styles.group}>
          <Pressable
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
            onPress={() => router.push('/about')}
          >
            <Feather name="feather" size={18} color={colors.sage} />
            <Text style={styles.rowLabel}>About Keeps</Text>
            <Feather name="chevron-right" size={18} color={colors.textFaint} />
          </Pressable>
          <View style={styles.divider} />
          <Pressable
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
            onPress={() => router.push('/how-to-use')}
          >
            <Feather name="compass" size={18} color={colors.sage} />
            <Text style={styles.rowLabel}>How to use Keeps</Text>
            <Feather name="chevron-right" size={18} color={colors.textFaint} />
          </Pressable>
          <View style={styles.divider} />
          <Pressable
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
            onPress={() => router.push('/privacy')}
          >
            <Feather name="shield" size={18} color={colors.sage} />
            <Text style={styles.rowLabel}>Privacy</Text>
            <Feather name="chevron-right" size={18} color={colors.textFaint} />
          </Pressable>
        </View>

        <Text style={styles.groupTitle}>Your data</Text>
        <View style={styles.group}>
          <View style={styles.row}>
            <Feather name="database" size={18} color={colors.sage} />
            <Text style={styles.rowLabel}>
              {keeps.length} Keep{keeps.length === 1 ? '' : 's'} kept
            </Text>
          </View>
          <View style={styles.divider} />
          <Pressable
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
            onPress={confirmReset}
            disabled={keeps.length === 0}
          >
            <Feather name="trash-2" size={18} color={keeps.length === 0 ? colors.textFaint : colors.danger} />
            <Text style={[styles.rowLabel, { color: keeps.length === 0 ? colors.textFaint : colors.danger }]}>
              Reset all Keeps
            </Text>
          </Pressable>
        </View>

        <Text style={styles.footerText}>
          Everything you keep stays on this device.{'\n'}Nothing is uploaded, ever.
        </Text>
        <Text style={styles.version}>Keeps · v{Constants.expoConfig?.version ?? '1.0.0'}</Text>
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
  groupTitle: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 28,
    marginBottom: 8,
    marginLeft: 4,
  },
  group: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  rowPressed: {
    backgroundColor: colors.surfaceMuted,
  },
  rowLabel: {
    flex: 1,
    fontFamily: fonts.sansMedium,
    fontSize: 15,
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginLeft: 48,
  },
  footerText: {
    marginTop: 32,
    textAlign: 'center',
    fontFamily: fonts.sans,
    fontSize: 13,
    lineHeight: 19,
    color: colors.textMuted,
  },
  version: {
    marginTop: 16,
    textAlign: 'center',
    fontFamily: fonts.sans,
    fontSize: 12,
    color: colors.textFaint,
  },
});
