import { useEffect, useRef } from 'react';
import { Animated, Image, StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, RadialGradient, Stop } from 'react-native-svg';
import { colors } from '../lib/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const GAP = 7;
const STROKE_WIDTH = 1.5;
const DISC_RATIO = 0.84;

export function KeepButtonArt({ size = 240 }: { size?: number }) {
  const discSize = size * DISC_RATIO;
  const ringRadius = discSize / 2 + GAP + STROKE_WIDTH / 2;

  const pulse1 = useRef(new Animated.Value(0)).current;
  const pulse2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop1 = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse1, { toValue: 1, duration: 1900, useNativeDriver: false }),
        Animated.timing(pulse1, { toValue: 0, duration: 1900, useNativeDriver: false }),
      ])
    );
    const loop2 = Animated.loop(
      Animated.sequence([
        Animated.delay(950),
        Animated.timing(pulse2, { toValue: 1, duration: 1900, useNativeDriver: false }),
        Animated.timing(pulse2, { toValue: 0, duration: 1900, useNativeDriver: false }),
      ])
    );
    loop1.start();
    loop2.start();
    return () => {
      loop1.stop();
      loop2.stop();
    };
  }, [pulse1, pulse2]);

  const ring1Radius = pulse1.interpolate({ inputRange: [0, 1], outputRange: [ringRadius, ringRadius + 6] });
  const ring1Opacity = pulse1.interpolate({ inputRange: [0, 1], outputRange: [0.6, 0] });
  const ring2Radius = pulse2.interpolate({
    inputRange: [0, 1],
    outputRange: [ringRadius + 4, ringRadius + 10],
  });
  const ring2Opacity = pulse2.interpolate({ inputRange: [0, 1], outputRange: [0.4, 0] });

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={ring2Radius}
          stroke={colors.surface}
          strokeWidth={STROKE_WIDTH}
          strokeOpacity={ring2Opacity}
          fill="none"
        />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={ring1Radius}
          stroke={colors.surface}
          strokeWidth={STROKE_WIDTH}
          strokeOpacity={ring1Opacity}
          fill="none"
        />
      </Svg>
      <Image
        source={require('../../assets/keep-button.png')}
        style={{
          position: 'absolute',
          left: (size - discSize) / 2,
          top: (size - discSize) / 2,
          width: discSize,
          height: discSize,
        }}
        resizeMode="contain"
      />
      <Svg
        width={discSize}
        height={discSize}
        style={{
          position: 'absolute',
          left: (size - discSize) / 2,
          top: (size - discSize) / 2,
        }}
      >
        <Defs>
          <LinearGradient id="keepButtonShade" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="50%" stopColor="#000000" stopOpacity={0} />
            <Stop offset="100%" stopColor="#000000" stopOpacity={0.16} />
          </LinearGradient>
          <RadialGradient id="keepButtonSheen" cx="32%" cy="26%" r="60%">
            <Stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.32} />
            <Stop offset="55%" stopColor="#FFFFFF" stopOpacity={0.08} />
            <Stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={discSize / 2} cy={discSize / 2} r={discSize / 2} fill="url(#keepButtonShade)" />
        <Circle cx={discSize / 2} cy={discSize / 2} r={discSize / 2} fill="url(#keepButtonSheen)" />
      </Svg>
    </View>
  );
}
