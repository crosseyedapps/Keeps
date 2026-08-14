export const colors = {
  background: '#F6F2E9',
  surface: '#FFFFFF',
  surfaceMuted: '#EFEADC',
  border: '#E4DDCC',
  text: '#2E2E24',
  textMuted: '#6B6858',
  textFaint: '#9B9686',
  sage: '#6E7B54',
  sageDark: '#4B5539',
  danger: '#B4574A',
} as const;

export type FeelingId =
  | 'love'
  | 'family'
  | 'laughter'
  | 'peace'
  | 'wonder'
  | 'adventure'
  | 'growth'
  | 'music'
  | 'faith'
  | 'achievement'
  | 'celebration'
  | 'gratitude';

export const feelingColors: Record<FeelingId, string> = {
  love: '#B45645',
  family: '#7E6E91',
  laughter: '#BD7638',
  peace: '#5A6D53',
  wonder: '#2C4463',
  adventure: '#3F5770',
  growth: '#5A5F44',
  music: '#437378',
  faith: '#924B29',
  achievement: '#7E515A',
  celebration: '#BC5340',
  gratitude: '#A1606B',
};

export const radius = {
  sm: 10,
  md: 16,
  lg: 24,
  pill: 999,
} as const;

export const fonts = {
  serif: 'DMSerifDisplay_400Regular',
  sans: 'Inter_400Regular',
  sansMedium: 'Inter_500Medium',
  sansSemiBold: 'Inter_600SemiBold',
} as const;
