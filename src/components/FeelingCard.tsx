import { Pressable, StyleSheet, Text } from 'react-native';
import { fonts, radius } from '../lib/theme';
import type { FeelingDefinition } from '../lib/feelings';

export function FeelingCard({
  feeling,
  onPress,
  disabled,
}: {
  feeling: FeelingDefinition;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: `${feeling.color}26`, borderColor: `${feeling.color}55` },
        pressed && styles.pressed,
      ]}
    >
      <feeling.Icon size={22} color={feeling.color} />
      <Text style={[styles.label, { color: feeling.color }]}>{feeling.label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  pressed: {
    transform: [{ scale: 0.95 }],
  },
  label: {
    fontFamily: fonts.sansMedium,
    fontSize: 12,
  },
});
