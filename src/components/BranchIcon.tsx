import Svg, { Path } from 'react-native-svg';
import { colors } from '../lib/theme';

export function BranchIcon({ size = 22, color = colors.sage }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 20c4-1 7-4 8-8 1-4 0-7-1-10"
        stroke={color}
        strokeWidth={1.4}
        strokeLinecap="round"
      />
      <Path d="M11 8c1.5-1 3-1 4.5 0" stroke={color} strokeWidth={1.2} strokeLinecap="round" />
      <Path d="M9 12c1.5-0.8 3-0.6 4 0.3" stroke={color} strokeWidth={1.2} strokeLinecap="round" />
      <Path d="M6 17c1.4-0.6 2.7-0.4 3.6 0.4" stroke={color} strokeWidth={1.2} strokeLinecap="round" />
    </Svg>
  );
}
