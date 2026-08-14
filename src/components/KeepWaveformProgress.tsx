import { useState } from 'react';
import type { DimensionValue, LayoutChangeEvent } from 'react-native';
import { Animated, View } from 'react-native';
import { downsampleLevels } from '../lib/waveform';
import { colors } from '../lib/theme';

const DEFAULT_BAR_COUNT = 32;

function seededBars(seed: string, count: number) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const bars: number[] = [];
  for (let i = 0; i < count; i++) {
    hash = (hash * 1103515245 + 12345) >>> 0;
    bars.push(0.2 + (hash % 1000) / 1000);
  }
  return bars;
}

export function KeepWaveformProgress({
  seed,
  waveform,
  color,
  animatedProgress,
  barCount = DEFAULT_BAR_COUNT,
  height = 22,
  gap = 2,
}: {
  seed: string;
  waveform: number[];
  color: string;
  animatedProgress: Animated.Value;
  barCount?: number;
  height?: number;
  gap?: number;
}) {
  const [width, setWidth] = useState(0);
  const rawBars = waveform && waveform.length > 0 ? waveform : seededBars(seed, barCount);
  const bars = rawBars.length > barCount ? downsampleLevels(rawBars, barCount) : rawBars;

  function onLayout(e: LayoutChangeEvent) {
    setWidth(e.nativeEvent.layout.width);
  }

  function renderBars(barColor: string, boxWidth: DimensionValue) {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', height, gap, width: boxWidth }}>
        {bars.map((h, i) => (
          <View
            key={i}
            style={{
              flex: 1,
              borderRadius: 2,
              height: 3 + Math.min(1, Math.max(0, h)) * (height - 3),
              backgroundColor: barColor,
            }}
          />
        ))}
      </View>
    );
  }

  return (
    <View style={{ height, justifyContent: 'flex-end' }} onLayout={onLayout}>
      {renderBars(colors.surfaceMuted, '100%')}
      {width > 0 ? (
        <Animated.View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            overflow: 'hidden',
            width: animatedProgress.interpolate({
              inputRange: [0, 1],
              outputRange: [0, width],
              extrapolate: 'clamp',
            }),
          }}
        >
          {renderBars(color, width)}
        </Animated.View>
      ) : null}
    </View>
  );
}
