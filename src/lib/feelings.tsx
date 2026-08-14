import { Image } from 'react-native';
import type { ReactElement } from 'react';
import { feelingColors, type FeelingId } from './theme';

type IconRenderer = (props: { size: number; color: string }) => ReactElement;

const iconSource = {
  love: require('../../assets/feelings/love.png'),
  laughter: require('../../assets/feelings/laughter.png'),
  peace: require('../../assets/feelings/peace.png'),
  family: require('../../assets/feelings/family.png'),
  adventure: require('../../assets/feelings/adventure.png'),
  music: require('../../assets/feelings/music.png'),
  faith: require('../../assets/feelings/faith.png'),
  growth: require('../../assets/feelings/growth.png'),
  achievement: require('../../assets/feelings/achievement.png'),
  wonder: require('../../assets/feelings/wonder.png'),
  gratitude: require('../../assets/feelings/gratitude.png'),
  celebration: require('../../assets/feelings/celebration.png'),
} as const satisfies Record<FeelingId, number>;

const themedIcon =
  (id: FeelingId): IconRenderer =>
  ({ size, color }) => (
    <Image
      source={iconSource[id]}
      style={{ width: size, height: size, tintColor: color }}
      resizeMode="contain"
    />
  );

export type FeelingDefinition = {
  id: FeelingId;
  label: string;
  color: string;
  Icon: IconRenderer;
};

export const feelings: FeelingDefinition[] = [
  { id: 'love', label: 'Love', color: feelingColors.love, Icon: themedIcon('love') },
  { id: 'laughter', label: 'Laughter', color: feelingColors.laughter, Icon: themedIcon('laughter') },
  { id: 'peace', label: 'Peace', color: feelingColors.peace, Icon: themedIcon('peace') },
  { id: 'family', label: 'Family', color: feelingColors.family, Icon: themedIcon('family') },
  { id: 'adventure', label: 'Adventure', color: feelingColors.adventure, Icon: themedIcon('adventure') },
  { id: 'music', label: 'Music', color: feelingColors.music, Icon: themedIcon('music') },
  { id: 'faith', label: 'Faith', color: feelingColors.faith, Icon: themedIcon('faith') },
  { id: 'growth', label: 'Growth', color: feelingColors.growth, Icon: themedIcon('growth') },
  { id: 'achievement', label: 'Achievement', color: feelingColors.achievement, Icon: themedIcon('achievement') },
  { id: 'wonder', label: 'Wonder', color: feelingColors.wonder, Icon: themedIcon('wonder') },
  { id: 'gratitude', label: 'Gratitude', color: feelingColors.gratitude, Icon: themedIcon('gratitude') },
  { id: 'celebration', label: 'Celebration', color: feelingColors.celebration, Icon: themedIcon('celebration') },
];

export const feelingById = (id: FeelingId): FeelingDefinition =>
  feelings.find((f) => f.id === id) ?? feelings[0];
