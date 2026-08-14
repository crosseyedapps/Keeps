import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';

const UPDATE_INTERVAL_MS = 150;

export function useAudioPlayback(uri: string, durationSeconds: number) {
  const player = useAudioPlayer(uri, { updateInterval: UPDATE_INTERVAL_MS });
  const status = useAudioPlayerStatus(player);
  const animatedProgress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (status.didJustFinish) {
      player.seekTo(0);
      animatedProgress.setValue(0);
    }
  }, [status.didJustFinish, player, animatedProgress]);

  function toggle() {
    if (status.playing) {
      player.pause();
    } else {
      if (status.currentTime >= (status.duration || durationSeconds) - 0.1) {
        player.seekTo(0);
        animatedProgress.setValue(0);
      }
      player.play();
    }
  }

  const total = status.duration || durationSeconds;
  const progress = total > 0 ? Math.min(1, Math.max(0, status.currentTime / total)) : 0;
  const elapsedSeconds = status.playing ? Math.min(durationSeconds, Math.floor(status.currentTime)) : 0;

  useEffect(() => {
    if (status.playing) {
      Animated.timing(animatedProgress, {
        toValue: progress,
        duration: UPDATE_INTERVAL_MS,
        easing: Easing.linear,
        useNativeDriver: false,
      }).start();
    } else {
      animatedProgress.setValue(progress);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress, status.playing]);

  return { playing: status.playing, toggle, progress, animatedProgress, elapsedSeconds };
}
