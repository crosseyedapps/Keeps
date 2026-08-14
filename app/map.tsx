import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';
import MapView, { Marker } from 'react-native-maps';
import { MapClusterMarker } from '../src/components/MapClusterMarker';
import { KeepListSheet } from '../src/components/KeepListSheet';
import { useKeeps } from '../src/context/KeepsContext';
import { clusterKeeps, regionForClusters, type KeepCluster } from '../src/lib/geo';
import { colors, fonts, radius } from '../src/lib/theme';

export default function MapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { keeps } = useKeeps();
  const [selected, setSelected] = useState<KeepCluster | null>(null);

  const clusters = useMemo(() => clusterKeeps(keeps), [keeps]);
  const region = useMemo(() => regionForClusters(clusters), [clusters]);

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      {region ? (
        <MapView style={StyleSheet.absoluteFill} initialRegion={region}>
          {clusters.map((cluster) => (
            <Marker
              key={cluster.id}
              coordinate={{ latitude: cluster.latitude, longitude: cluster.longitude }}
              anchor={{ x: 0.5, y: 1 }}
              onPress={() => setSelected(cluster)}
            >
              <MapClusterMarker cluster={cluster} />
            </Marker>
          ))}
        </MapView>
      ) : (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            Some moments find us.{'\n'}Keeps with a place attached will appear here on a map.
          </Text>
        </View>
      )}

      <Pressable
        onPress={() => router.back()}
        hitSlop={10}
        style={[styles.banner, { top: insets.top + 12 }]}
      >
        <Feather name="chevron-left" size={22} color={colors.text} />
      </Pressable>

      <KeepListSheet cluster={selected} onClose={() => setSelected(null)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  banner: {
    position: 'absolute',
    left: 20,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    textAlign: 'center',
    fontFamily: fonts.sans,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textMuted,
  },
});
