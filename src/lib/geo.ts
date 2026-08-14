import type { Keep } from './types';

const EARTH_RADIUS_M = 6371000;

function haversineMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (v: number) => (v * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(a));
}

export type LocatedKeep = Keep & { latitude: number; longitude: number };

export type KeepCluster = {
  id: string;
  latitude: number;
  longitude: number;
  keeps: LocatedKeep[];
};

const CLUSTER_RADIUS_METERS = 120;

export function clusterKeeps(keeps: Keep[], radiusMeters = CLUSTER_RADIUS_METERS): KeepCluster[] {
  const located = keeps.filter(
    (k): k is LocatedKeep => k.latitude !== null && k.longitude !== null
  );

  const clusters: KeepCluster[] = [];
  const assigned = new Set<string>();

  for (const keep of located) {
    if (assigned.has(keep.id)) continue;
    const group: LocatedKeep[] = [keep];
    assigned.add(keep.id);

    for (const other of located) {
      if (assigned.has(other.id)) continue;
      if (haversineMeters(keep.latitude, keep.longitude, other.latitude, other.longitude) <= radiusMeters) {
        group.push(other);
        assigned.add(other.id);
      }
    }

    const latitude = group.reduce((sum, k) => sum + k.latitude, 0) / group.length;
    const longitude = group.reduce((sum, k) => sum + k.longitude, 0) / group.length;
    clusters.push({ id: group[0].id, latitude, longitude, keeps: group });
  }

  return clusters;
}

export function regionForClusters(clusters: KeepCluster[]) {
  if (clusters.length === 0) return null;
  let minLat = clusters[0].latitude;
  let maxLat = clusters[0].latitude;
  let minLng = clusters[0].longitude;
  let maxLng = clusters[0].longitude;

  for (const c of clusters) {
    if (c.latitude < minLat) minLat = c.latitude;
    if (c.latitude > maxLat) maxLat = c.latitude;
    if (c.longitude < minLng) minLng = c.longitude;
    if (c.longitude > maxLng) maxLng = c.longitude;
  }

  const latitude = (minLat + maxLat) / 2;
  const longitude = (minLng + maxLng) / 2;
  const latitudeDelta = Math.max((maxLat - minLat) * 1.6, 0.02);
  const longitudeDelta = Math.max((maxLng - minLng) * 1.6, 0.02);

  return { latitude, longitude, latitudeDelta, longitudeDelta };
}
