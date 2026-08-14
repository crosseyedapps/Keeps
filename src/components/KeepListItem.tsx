import { Pressable, StyleSheet, Text, View } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { KeepWaveformProgress } from './KeepWaveformProgress';
import { useAudioPlayback } from '../hooks/useAudioPlayback';
import { feelingById } from '../lib/feelings';
import { formatKeepDate, formatKeepTime } from '../lib/format';
import { colors, fonts } from '../lib/theme';
import type { Keep } from '../lib/types';

export function KeepListItem({ keep, showDivider }: { keep: Keep; showDivider: boolean }) {
  const feeling = feelingById(keep.feeling);
  const { playing, toggle, animatedProgress } = useAudioPlayback(keep.audioUri, keep.durationSeconds);

  return (
    <View style={[styles.row, showDivider && styles.rowDivider]}>
      <View style={[styles.iconWrap, { backgroundColor: `${feeling.color}26` }]}>
        <feeling.Icon size={18} color={feeling.color} />
      </View>
      <View style={styles.rowBody}>
        <Text style={styles.rowLabel}>{feeling.label}</Text>
        <Text style={styles.rowDate}>
          {formatKeepDate(keep.createdAt)} · {formatKeepTime(keep.createdAt)}
        </Text>
      </View>
      <Pressable onPress={toggle} hitSlop={8} style={styles.playIcon}>
        <Feather name={playing ? 'pause' : 'play'} size={14} color={feeling.color} />
      </Pressable>
      <View style={styles.miniWave}>
        <KeepWaveformProgress
          seed={keep.id}
          waveform={keep.waveform}
          color={feeling.color}
          animatedProgress={animatedProgress}
          barCount={14}
          height={18}
          gap={2}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 14,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowBody: {
    flex: 1,
  },
  rowLabel: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 14,
    color: colors.text,
  },
  rowDate: {
    marginTop: 2,
    fontFamily: fonts.sans,
    fontSize: 12,
    color: colors.textMuted,
  },
  playIcon: {
    width: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniWave: {
    width: 64,
  },
});
