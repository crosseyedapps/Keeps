import { useEffect, useRef } from 'react';
import { Animated, Image, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors } from '../lib/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export function PulsingTwig({
  size = 200,
  twigColor = colors.sageDark,
}: {
  size?: number;
  twigColor?: string;
}) {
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

  const baseRadius = size * 0.34;
  const ring1Radius = pulse1.interpolate({ inputRange: [0, 1], outputRange: [baseRadius, baseRadius + 16] });
  const ring1Opacity = pulse1.interpolate({ inputRange: [0, 1], outputRange: [0.6, 0] });
  const ring2Radius = pulse2.interpolate({
    inputRange: [0, 1],
    outputRange: [baseRadius * 1.26, baseRadius * 1.26 + 20],
  });
  const ring2Opacity = pulse2.interpolate({ inputRange: [0, 1], outputRange: [0.4, 0] });

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={ring2Radius}
          stroke={colors.sage}
          strokeWidth={2}
          strokeOpacity={ring2Opacity}
          fill="none"
        />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={ring1Radius}
          stroke={colors.sage}
          strokeWidth={2}
          strokeOpacity={ring1Opacity}
          fill="none"
        />
      </Svg>
      <Image
        source={require('../../assets/twig.png')}
        style={{ width: size * 0.32, height: size * 0.48, tintColor: twigColor }}
        resizeMode="contain"
      />
    </View>
  );
}
