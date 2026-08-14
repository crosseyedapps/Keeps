import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';
import { FeelingCard } from '../src/components/FeelingCard';
import { feelings } from '../src/lib/feelings';
import { useKeeps } from '../src/context/KeepsContext';
import { colors, fonts } from '../src/lib/theme';
import type { FeelingId } from '../src/lib/theme';

export default function FeelingSelection() {
  const router = useRouter();
  const { pending, commitPending } = useKeeps();
  const [saving, setSaving] = useState<FeelingId | null>(null);

  useEffect(() => {
    if (!pending && !saving) {
      router.replace('/');
    }
  }, [pending, saving, router]);

  async function choose(id: FeelingId) {
    if (saving || !pending) return;
    setSaving(id);
    await commitPending(id);
    router.replace('/saved');
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={10} style={styles.backButton}>
          <Feather name="chevron-left" size={20} color={colors.text} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.captured}>
          <View style={styles.checkCircle}>
            <Feather name="check" size={20} color={colors.surface} />
          </View>
          <Text style={styles.title}>Moment captured</Text>
          <Text style={styles.subtitle}>What made it worth keeping?</Text>
        </View>

        <View style={styles.grid}>
          {chunk(feelings, 3).map((row, i) => (
            <View style={styles.row} key={i}>
              {row.map((f) => (
                <FeelingCard key={f.id} feeling={f} onPress={() => choose(f.id)} disabled={saving !== null} />
              ))}
            </View>
          ))}
        </View>

        <Text style={styles.footer}>You can't change this later.{'\n'}Choose the feeling that fits best.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function chunk<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) rows.push(items.slice(i, i + size));
  return rows;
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
  scroll: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  captured: {
    alignItems: 'center',
    marginTop: 8,
  },
  checkCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.sageDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginTop: 14,
    fontFamily: fonts.serif,
    fontSize: 22,
    color: colors.text,
  },
  subtitle: {
    marginTop: 4,
    fontFamily: fonts.sans,
    fontSize: 14,
    color: colors.textMuted,
  },
  grid: {
    marginTop: 32,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  footer: {
    marginTop: 28,
    textAlign: 'center',
    fontFamily: fonts.sans,
    fontSize: 12,
    color: colors.textFaint,
    lineHeight: 18,
  },
});
