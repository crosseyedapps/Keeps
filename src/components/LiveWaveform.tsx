import { StyleSheet, View } from 'react-native';
import { colors } from '../lib/theme';

const BAR_COUNT = 21;

export function LiveWaveform({ levels }: { levels: number[] }) {
  const recent = levels.slice(-BAR_COUNT);
  const padded = Array.from({ length: BAR_COUNT - recent.length }, () => 0.08).concat(recent);

  return (
    <View style={styles.row}>
      {padded.map((level, i) => (
        <View
          key={i}
          style={[
            styles.bar,
            {
              height: 6 + level * 54,
              opacity: 0.35 + (i / BAR_COUNT) * 0.65,
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    height: 60,
  },
  bar: {
    width: 3,
    borderRadius: 2,
    backgroundColor: colors.sageDark,
  },
});
