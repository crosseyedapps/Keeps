import { useEffect, useRef, useState } from 'react';
import { Alert, Animated, Easing, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';
import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from 'expo-audio';
import { File } from 'expo-file-system';
import { Logo } from '../src/components/Logo';
import { KeepButtonArt } from '../src/components/KeepButtonArt';
import { RecordingRing } from '../src/components/RecordingRing';
import { LiveWaveform } from '../src/components/LiveWaveform';
import { KeepCard } from '../src/components/KeepCard';
import { useKeeps } from '../src/context/KeepsContext';
import { captureMomentContext } from '../src/lib/weather';
import { downsampleLevels } from '../src/lib/waveform';
import { hasSeenOnboarding } from '../src/lib/storage';
import { colors, fonts, radius } from '../src/lib/theme';

const WAVEFORM_SAMPLE_COUNT = 32;

const mapGreen = '#9CAB84';
const timelineGreen = colors.sage;
const insightsGreen = colors.sageDark;

const DURATION_MS = 10000;
const TICK_MS = 100;

export default function Home() {
  const router = useRouter();
  const params = useLocalSearchParams<{ autoRecord?: string }>();
  const { keeps, isLoading, setPending, deleteKeep } = useKeeps();
  const recent = keeps.slice(0, 3);

  const recorder = useAudioRecorder({ ...RecordingPresets.HIGH_QUALITY, isMeteringEnabled: true });
  const state = useAudioRecorderState(recorder, TICK_MS);

  const [phase, setPhase] = useState<'idle' | 'recording'>('idle');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [levels, setLevels] = useState<number[]>([]);
  const finishedRef = useRef(false);
  const contextPromiseRef = useRef<ReturnType<typeof captureMomentContext> | null>(null);
  const fullLevelsRef = useRef<number[]>([]);
  const autoRecordHandledRef = useRef(false);
  const morph = useRef(new Animated.Value(0)).current;
  const ringProgress = useRef(new Animated.Value(0)).current;

  const [checkingOnboarding, setCheckingOnboarding] = useState(true);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);

  useEffect(() => {
    hasSeenOnboarding().then((seen) => {
      setNeedsOnboarding(!seen);
      setCheckingOnboarding(false);
    });
  }, []);

  useEffect(() => {
    if (params.autoRecord && !autoRecordHandledRef.current) {
      autoRecordHandledRef.current = true;
      startRecording();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.autoRecord]);

  useEffect(() => {
    if (phase !== 'recording') return;
    const startedAt = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startedAt;
      setElapsedMs(Math.min(elapsed, DURATION_MS));
      if (elapsed >= DURATION_MS) {
        clearInterval(interval);
        finishRecording();
      }
    }, TICK_MS);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  useEffect(() => {
    if (phase !== 'recording') return;
    if (typeof state.metering !== 'number') return;
    const normalized = Math.min(1, Math.max(0, (state.metering + 60) / 60));
    fullLevelsRef.current.push(normalized);
    setLevels((prev) => [...prev.slice(-40), normalized]);
  }, [state.metering, phase]);

  async function startRecording() {
    contextPromiseRef.current = captureMomentContext();
    const permission = await requestRecordingPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        'Microphone access needed',
        'Keeps needs the microphone to capture 10 seconds of ambient sound.'
      );
      return;
    }
    await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
    await recorder.prepareToRecordAsync();
    recorder.record();
    finishedRef.current = false;
    setElapsedMs(0);
    setLevels([]);
    fullLevelsRef.current = [];
    setPhase('recording');
    Animated.timing(morph, { toValue: 1, duration: 280, useNativeDriver: true }).start();
    ringProgress.setValue(0);
    Animated.timing(ringProgress, {
      toValue: 1,
      duration: DURATION_MS,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();
  }

  async function finishRecording() {
    if (finishedRef.current) return;
    finishedRef.current = true;
    await recorder.stop();
    await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
    const uri = recorder.uri;
    const context = await (contextPromiseRef.current ?? captureMomentContext());
    setPhase('idle');
    Animated.timing(morph, { toValue: 0, duration: 280, useNativeDriver: true }).start();
    ringProgress.stopAnimation();
    if (!uri) return;
    const waveform = downsampleLevels(fullLevelsRef.current, WAVEFORM_SAMPLE_COUNT);
    setPending({ audioUri: uri, durationSeconds: 10, waveform, ...context });
    router.push('/feeling');
  }

  async function cancelRecording() {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      if (state.isRecording) {
        await recorder.stop();
      }
      await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
      const uri = recorder.uri;
      if (uri) {
        new File(uri).delete();
      }
    } catch {
      // Best-effort cleanup — nothing to keep here anyway.
    }
    setPhase('idle');
    Animated.timing(morph, { toValue: 0, duration: 280, useNativeDriver: true }).start();
    ringProgress.stopAnimation();
  }

  const idleOpacity = morph.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });
  const idleScale = morph.interpolate({ inputRange: [0, 1], outputRange: [1, 0.85] });
  const recordingScale = morph.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1] });
  const elapsedSeconds = Math.floor(elapsedMs / 1000);

  if (checkingOnboarding) return null;
  if (needsOnboarding) return <Redirect href="/onboarding" />;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerSpacer} />
          <Logo />
          <Pressable onPress={() => router.push('/settings')} hitSlop={10} style={styles.settingsButton}>
            <Feather name="settings" size={16} color={colors.text} />
          </Pressable>
        </View>

        <View style={styles.buttonWrap}>
          <View style={styles.orbitWrap}>
            <Animated.View
              style={[styles.absFill, { opacity: idleOpacity, transform: [{ scale: idleScale }] }]}
              pointerEvents={phase === 'idle' ? 'auto' : 'none'}
            >
              <Pressable
                onPress={startRecording}
                style={({ pressed }) => [styles.keepButton, pressed && styles.keepButtonPressed]}
              >
                <KeepButtonArt size={240} />
              </Pressable>

              <Pressable
                onPress={() => router.push('/map')}
                hitSlop={6}
                style={({ pressed }) => [
                  styles.orbitButton,
                  styles.orbitMap,
                  { backgroundColor: mapGreen },
                  pressed && styles.orbitButtonPressed,
                ]}
              >
                <Feather name="map-pin" size={18} color={colors.surface} />
              </Pressable>

              <Pressable
                onPress={() => router.push('/timeline')}
                hitSlop={6}
                style={({ pressed }) => [
                  styles.orbitButton,
                  styles.orbitTimeline,
                  { backgroundColor: timelineGreen },
                  pressed && styles.orbitButtonPressed,
                ]}
              >
                <Feather name="clock" size={18} color={colors.surface} />
              </Pressable>

              <Pressable
                onPress={() => router.push('/insights')}
                hitSlop={6}
                style={({ pressed }) => [
                  styles.orbitButton,
                  styles.orbitInsights,
                  { backgroundColor: insightsGreen },
                  pressed && styles.orbitButtonPressed,
                ]}
              >
                <Feather name="pie-chart" size={18} color={colors.surface} />
              </Pressable>
            </Animated.View>

            <Animated.View
              style={[styles.absFill, { opacity: morph, transform: [{ scale: recordingScale }] }]}
              pointerEvents={phase === 'recording' ? 'auto' : 'none'}
            >
              <View style={styles.recordingRingWrap}>
                <RecordingRing size={240} progress={ringProgress}>
                  <LiveWaveform levels={levels} />
                  <Text style={styles.timer}>
                    0:{String(Math.min(elapsedSeconds, 9)).padStart(2, '0')}
                  </Text>
                </RecordingRing>
              </View>

              <Pressable
                onPress={cancelRecording}
                hitSlop={6}
                style={({ pressed }) => [styles.orbitButton, styles.cancelButton, pressed && styles.orbitButtonPressed]}
              >
                <Feather name="x" size={18} color={colors.text} />
              </Pressable>
            </Animated.View>
          </View>
          <Text style={styles.hint}>
            {phase === 'recording' ? 'Listening to the world around you' : 'Tap when it matters.'}
          </Text>
        </View>

        {!isLoading && recent.length > 0 ? (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Keeps</Text>
              <Pressable onPress={() => router.push('/timeline')} hitSlop={8}>
                <Text style={styles.sectionLink}>View all ›</Text>
              </Pressable>
            </View>
            <View style={styles.list}>
              {recent.map((keep) => (
                <KeepCard key={keep.id} keep={keep} onDelete={() => deleteKeep(keep.id)} />
              ))}
            </View>
          </View>
        ) : null}

        {!isLoading && keeps.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Some moments find us.{'\n'}Your first Keep will appear here.</Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingHorizontal: 24,
    paddingBottom: 48,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  headerSpacer: {
    width: 36,
    height: 36,
  },
  settingsButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  buttonWrap: {
    alignItems: 'center',
    marginTop: 92,
  },
  orbitWrap: {
    width: 240,
    height: 240,
  },
  absFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  keepButton: {
    width: 240,
    height: 240,
    borderRadius: 120,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.sageDark,
    shadowOpacity: 0.25,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  keepButtonPressed: {
    transform: [{ scale: 0.97 }],
  },
  recordingRingWrap: {
    width: 240,
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timer: {
    marginTop: 14,
    fontFamily: fonts.serif,
    fontSize: 22,
    color: colors.text,
  },
  orbitButton: {
    position: 'absolute',
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.surface,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  orbitButtonPressed: {
    transform: [{ scale: 0.94 }],
  },
  orbitMap: {
    left: 197,
    top: -15,
  },
  orbitTimeline: {
    left: 128,
    top: -50,
  },
  orbitInsights: {
    left: 240,
    top: 51,
  },
  cancelButton: {
    left: 128,
    top: -50,
    backgroundColor: colors.surface,
  },
  hint: {
    marginTop: 18,
    fontFamily: fonts.sans,
    fontSize: 14,
    color: colors.textFaint,
  },
  section: {
    marginTop: 44,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: fonts.serif,
    fontSize: 18,
    color: colors.text,
  },
  sectionLink: {
    fontFamily: fonts.sansMedium,
    fontSize: 13,
    color: colors.sage,
  },
  list: {
    gap: 12,
  },
  empty: {
    marginTop: 44,
    padding: 20,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
  },
  emptyText: {
    fontFamily: fonts.sans,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
