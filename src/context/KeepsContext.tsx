import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { File } from 'expo-file-system';
import { loadKeeps, saveKeeps } from '../lib/storage';
import type { Keep, PendingRecording } from '../lib/types';
import type { FeelingId } from '../lib/theme';

type KeepsContextValue = {
  keeps: Keep[];
  isLoading: boolean;
  pending: PendingRecording | null;
  setPending: (pending: PendingRecording | null) => void;
  commitPending: (feeling: FeelingId) => Promise<Keep | null>;
  resetAllKeeps: () => Promise<void>;
  deleteKeep: (id: string) => Promise<void>;
};

const KeepsContext = createContext<KeepsContextValue | null>(null);

export function KeepsProvider({ children }: { children: ReactNode }) {
  const [keeps, setKeeps] = useState<Keep[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pending, setPending] = useState<PendingRecording | null>(null);

  useEffect(() => {
    loadKeeps()
      .then(setKeeps)
      .finally(() => setIsLoading(false));
  }, []);

  const commitPending = useCallback(
    async (feeling: FeelingId) => {
      if (!pending) return null;
      const keep: Keep = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        createdAt: new Date().toISOString(),
        audioUri: pending.audioUri,
        durationSeconds: pending.durationSeconds,
        feeling,
        weatherCode: pending.weatherCode,
        temperatureC: pending.temperatureC,
        locationLabel: pending.locationLabel,
        latitude: pending.latitude,
        longitude: pending.longitude,
        waveform: pending.waveform,
      };
      const next = [keep, ...keeps];
      setKeeps(next);
      setPending(null);
      await saveKeeps(next);
      return keep;
    },
    [pending, keeps]
  );

  const resetAllKeeps = useCallback(async () => {
    for (const keep of keeps) {
      try {
        new File(keep.audioUri).delete();
      } catch {
        // Best-effort — a missing file just means there's nothing to clean up.
      }
    }
    setKeeps([]);
    await saveKeeps([]);
  }, [keeps]);

  const deleteKeep = useCallback(
    async (id: string) => {
      const keep = keeps.find((k) => k.id === id);
      if (!keep) return;
      try {
        new File(keep.audioUri).delete();
      } catch {
        // Best-effort — a missing file just means there's nothing to clean up.
      }
      const next = keeps.filter((k) => k.id !== id);
      setKeeps(next);
      await saveKeeps(next);
    },
    [keeps]
  );

  const value = useMemo(
    () => ({ keeps, isLoading, pending, setPending, commitPending, resetAllKeeps, deleteKeep }),
    [keeps, isLoading, pending, commitPending, resetAllKeeps, deleteKeep]
  );

  return <KeepsContext.Provider value={value}>{children}</KeepsContext.Provider>;
}

export function useKeeps(): KeepsContextValue {
  const ctx = useContext(KeepsContext);
  if (!ctx) throw new Error('useKeeps must be used within a KeepsProvider');
  return ctx;
}
