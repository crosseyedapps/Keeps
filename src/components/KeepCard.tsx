import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { KeepWaveformProgress } from './KeepWaveformProgress';
import { useAudioPlayback } from '../hooks/useAudioPlayback';
import { feelingById } from '../lib/feelings';
import { formatKeepDate, formatKeepTime } from '../lib/format';
import { weatherLabel } from '../lib/weather';
import { colors, fonts, radius } from '../lib/theme';
import type { Keep } from '../lib/types';

export function KeepCard({ keep, onDelete }: { keep: Keep; onDelete?: () => void }) {
  const feeling = feelingById(keep.feeling);
  const weather = weatherLabel(keep.weatherCode);
  const { playing, toggle, animatedProgress } = useAudioPlayback(keep.audioUri, keep.durationSeconds);

  function handleDelete() {
    Alert.alert('Delete this Keep?', "This recording will be removed for good. This can't be undone.", [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: onDelete },
    ]);
  }

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Pressable
          onPress={toggle}
          hitSlop={6}
          style={[styles.playThumb, { backgroundColor: `${feeling.color}26` }]}
        >
          <Feather name={playing ? 'pause' : 'play'} size={22} color={feeling.color} />
        </Pressable>
        <View style={styles.body}>
          <View style={styles.headerRow}>
            <View style={[styles.dot, { backgroundColor: feeling.color }]} />
            <Text style={styles.dateText}>
              {formatKeepDate(keep.createdAt)} · {formatKeepTime(keep.createdAt)}
            </Text>
          </View>
          <View style={styles.metaRow}>
            {weather && keep.temperatureC !== null ? (
              <View style={styles.metaItem}>
                <Feather name="cloud" size={12} color={colors.textMuted} />
                <Text style={styles.metaText}>
                  {Math.round(keep.temperatureC)}°C · {weather}
                </Text>
              </View>
            ) : null}
            {keep.locationLabel ? (
              <View style={styles.metaItem}>
                <Feather name="map-pin" size={12} color={colors.textMuted} />
                <Text style={styles.metaText}>{keep.locationLabel}</Text>
              </View>
            ) : null}
          </View>
        </View>
        <View style={styles.feelingBadge}>
          <feeling.Icon size={28} color={feeling.color} />
        </View>
      </View>

      <KeepWaveformProgress
        seed={keep.id}
        waveform={keep.waveform}
        color={feeling.color}
        animatedProgress={animatedProgress}
      />

      {onDelete ? (
        <Pressable onPress={handleDelete} hitSlop={10} style={styles.deleteButton}>
          <Feather name="x" size={13} color={colors.textFaint} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  topRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  playThumb: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  dateText: {
    fontFamily: fonts.sansMedium,
    fontSize: 12,
    color: colors.textMuted,
  },
  metaRow: {
    marginTop: 6,
    gap: 3,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaText: {
    fontFamily: fonts.sans,
    fontSize: 12,
    color: colors.textMuted,
  },
  feelingBadge: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    marginRight: 16,
  },
  deleteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
});
