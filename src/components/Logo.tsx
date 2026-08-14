import { Image } from 'react-native';

const ASPECT_RATIO = 1069 / 382;

export function Logo({ width = 168 }: { width?: number }) {
  return (
    <Image
      source={require('../../assets/logo-wordmark.png')}
      style={{ width, height: width / ASPECT_RATIO }}
      resizeMode="contain"
      accessible
      accessibilityLabel="Keeps"
    />
  );
}
