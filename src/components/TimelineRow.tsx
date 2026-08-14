import { StyleSheet, View } from 'react-native';
import { KeepCard } from './KeepCard';
import type { Keep } from '../lib/types';

const GAP = 10;

export function TimelineRow({
  keep,
  isLast,
  onDelete,
}: {
  keep: Keep;
  isLast: boolean;
  onDelete?: () => void;
}) {
  return (
    <View style={!isLast && styles.spacing}>
      <KeepCard keep={keep} onDelete={onDelete} />
    </View>
  );
}

const styles = StyleSheet.create({
  spacing: {
    marginBottom: GAP,
  },
});
