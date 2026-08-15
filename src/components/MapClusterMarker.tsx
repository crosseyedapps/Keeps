import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { feelingById } from '../lib/feelings';
import { colors, fonts } from '../lib/theme';
import type { KeepCluster } from '../lib/geo';

const PIN_VIEWBOX_WIDTH = 32;
const PIN_VIEWBOX_HEIGHT = 40;
const PIN_PATH =
  'M16 0C7.163 0 0 7.163 0 16c0 9.5 12.6 20.8 15.1 22.9a1.4 1.4 0 0 0 1.8 0C19.4 36.8 32 25.5 32 16 32 7.163 24.837 0 16 0z';
const HEAD_CENTER_RATIO_Y = 16 / PIN_VIEWBOX_HEIGHT;

function PinShape({ color, size, children }: { color: string; size: number; children?: ReactNode }) {
  const width = size;
  const height = size * (PIN_VIEWBOX_HEIGHT / PIN_VIEWBOX_WIDTH);
  const contentSize = size * 0.42;

  return (
    <View style={{ width, height }}>
      <Svg width={width} height={height} viewBox={`0 0 ${PIN_VIEWBOX_WIDTH} ${PIN_VIEWBOX_HEIGHT}`} style={styles.svgShadow}>
        <Path d={PIN_PATH} fill={color} stroke={colors.surface} strokeWidth={1.5} />
      </Svg>
      <View
        style={{
          position: 'absolute',
          top: height * HEAD_CENTER_RATIO_Y - contentSize / 2,
          left: width / 2 - contentSize / 2,
          width: contentSize,
          height: contentSize,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </View>
    </View>
  );
}

function majorityFeelingColor(cluster: KeepCluster): string {
  const counts = new Map<string, number>();
  for (const keep of cluster.keeps) {
    counts.set(keep.feeling, (counts.get(keep.feeling) ?? 0) + 1);
  }
  let topFeeling = cluster.keeps[0].feeling;
  let topCount = 0;
  for (const keep of cluster.keeps) {
    const count = counts.get(keep.feeling) ?? 0;
    if (count > topCount) {
      topCount = count;
      topFeeling = keep.feeling;
    }
  }
  return feelingById(topFeeling).color;
}

export function MapClusterMarker({ cluster }: { cluster: KeepCluster }) {
  if (cluster.keeps.length === 1) {
    const feeling = feelingById(cluster.keeps[0].feeling);
    return (
      <PinShape color={feeling.color} size={32}>
        <View style={styles.dotCore} />
      </PinShape>
    );
  }

  return (
    <PinShape color={majorityFeelingColor(cluster)} size={40}>
      <Text style={styles.clusterText}>{cluster.keeps.length}</Text>
    </PinShape>
  );
}

const styles = StyleSheet.create({
  svgShadow: {
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  dotCore: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: colors.surface,
  },
  clusterText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 14,
    color: colors.surface,
  },
});
