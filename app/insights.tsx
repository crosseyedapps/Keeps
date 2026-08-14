import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';
import { FeelingWheel } from '../src/components/FeelingWheel';
import { feelings } from '../src/lib/feelings';
import { useKeeps } from '../src/context/KeepsContext';
import { colors, fonts, radius } from '../src/lib/theme';
import type { FeelingId } from '../src/lib/theme';

export default function Insights() {
  const router = useRouter();
  const { keeps } = useKeeps();

  const counts = keeps.reduce(
    (acc, keep) => {
      acc[keep.feeling] = (acc[keep.feeling] ?? 0) + 1;
      return acc;
    },
    {} as Record<FeelingId, number>
  );

  const breakdown = feelings
    .map((f) => ({ ...f, count: counts[f.id] ?? 0 }))
    .filter((f) => f.count > 0)
    .sort((a, b) => b.count - a.count);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <Pressable onPress={() => router.back()} hitSlop={10} style={styles.backButton}>
        <Feather name="chevron-left" size={22} color={colors.text} />
      </Pressable>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.wheelWrap}>
          <FeelingWheel counts={counts} size={220} strokeWidth={26} />
        </View>

        {breakdown.length === 0 ? (
          <Text style={styles.empty}>
            Some moments find us.{'\n'}Your wheel will start to take shape with your first Keep.
          </Text>
        ) : (
          <View style={styles.list}>
            {breakdown.map((f) => (
              <View key={f.id} style={styles.row}>
                <View style={styles.rowLeft}>
                  <View style={[styles.dot, { backgroundColor: f.color }]} />
                  <Text style={styles.rowLabel}>{f.label}</Text>
                </View>
                <Text style={styles.rowCount}>{f.count}</Text>
              </View>
            ))}
          </View>
        )}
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
    paddingBottom: 48,
  },
  wheelWrap: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 36,
  },
  empty: {
    marginTop: 20,
    textAlign: 'center',
    fontFamily: fonts.sans,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textMuted,
  },
  list: {
    gap: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  rowLabel: {
    fontFamily: fonts.sansMedium,
    fontSize: 15,
    color: colors.text,
  },
  rowCount: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 15,
    color: colors.textMuted,
  },
});
