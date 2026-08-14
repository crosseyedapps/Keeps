import { Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { feelings } from '../lib/feelings';
import { hexToHue } from '../lib/color';
import { colors, fonts, type FeelingId } from '../lib/theme';

const GAP = 3;

const feelingsByHue = [...feelings].sort((a, b) => hexToHue(a.color) - hexToHue(b.color));

export function FeelingWheel({
  counts,
  size = 220,
  strokeWidth = 26,
}: {
  counts: Record<FeelingId, number>;
  size?: number;
  strokeWidth?: number;
}) {
  const total = feelings.reduce((sum, f) => sum + (counts[f.id] ?? 0), 0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const active = feelingsByHue.filter((f) => (counts[f.id] ?? 0) > 0);

  let cumulative = 0;

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={radius} stroke={colors.border} strokeWidth={strokeWidth} fill="none" />
        {total > 0
          ? active.map((f) => {
              const count = counts[f.id] ?? 0;
              const rawLength = (count / total) * circumference;
              const gap = active.length > 1 ? GAP : 0;
              const drawLength = Math.max(0, rawLength - gap);
              const offset = -cumulative;
              cumulative += rawLength;
              return (
                <Circle
                  key={f.id}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  stroke={f.color}
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${drawLength} ${circumference - drawLength}`}
                  strokeDashoffset={offset}
                  strokeLinecap="butt"
                  fill="none"
                />
              );
            })
          : null}
      </Svg>
      <Text style={{ fontFamily: fonts.serif, fontSize: 32, color: colors.text }}>{total}</Text>
      <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.textMuted, marginTop: 2 }}>
        {total === 1 ? 'Keep' : 'Keeps'}
      </Text>
    </View>
  );
}
