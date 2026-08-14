import type { FeelingId } from './theme';

export type Keep = {
  id: string;
  createdAt: string;
  audioUri: string;
  durationSeconds: number;
  feeling: FeelingId;
  weatherCode: number | null;
  temperatureC: number | null;
  locationLabel: string | null;
  latitude: number | null;
  longitude: number | null;
  waveform: number[];
};

export type PendingRecording = {
  audioUri: string;
  durationSeconds: number;
  weatherCode: number | null;
  temperatureC: number | null;
  locationLabel: string | null;
  latitude: number | null;
  longitude: number | null;
  waveform: number[];
};
