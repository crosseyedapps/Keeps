import { useMemo } from 'react';
import { Pressable, SectionList, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';
import { TimelineRow } from '../src/components/TimelineRow';
import { useKeeps } from '../src/context/KeepsContext';
import { timelineGroupTitle } from '../src/lib/format';
import { colors, fonts, radius } from '../src/lib/theme';
import type { Keep } from '../src/lib/types';

type Section = { title: string; data: Keep[] };

export default function Timeline() {
  const router = useRouter();
  const { keeps, deleteKeep } = useKeeps();

  const sections = useMemo<Section[]>(() => {
    const groups: Section[] = [];
    for (const keep of keeps) {
      const title = timelineGroupTitle(keep.createdAt);
      const last = groups[groups.length - 1];
      if (last && last.title === title) {
        last.data.push(keep);
      } else {
        groups.push({ title, data: [keep] });
      }
    }
    return groups;
  }, [keeps]);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <Pressable onPress={() => router.back()} hitSlop={10} style={styles.backButton}>
        <Feather name="chevron-left" size={22} color={colors.text} />
      </Pressable>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionTitle}>{section.title}</Text>
        )}
        renderItem={({ item, index, section }) => (
          <TimelineRow
            keep={item}
            isLast={index === section.data.length - 1}
            onDelete={() => deleteKeep(item.id)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Some moments find us.{'\n'}Your timeline will grow from here.</Text>
        }
      />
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
  list: {
    paddingHorizontal: 20,
    paddingBottom: 48,
  },
  sectionTitle: {
    fontFamily: fonts.serif,
    fontSize: 20,
    color: colors.text,
    marginTop: 28,
    marginBottom: 16,
  },
  empty: {
    marginTop: 60,
    textAlign: 'center',
    fontFamily: fonts.sans,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textMuted,
  },
});
