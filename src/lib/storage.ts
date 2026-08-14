import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Keep } from './types';

const KEEPS_KEY = 'keeps.v1';
const ONBOARDING_KEY = 'onboarding.seen.v1';

export async function loadKeeps(): Promise<Keep[]> {
  const raw = await AsyncStorage.getItem(KEEPS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as Keep[];
    return parsed.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    return [];
  }
}

export async function saveKeeps(keeps: Keep[]): Promise<void> {
  await AsyncStorage.setItem(KEEPS_KEY, JSON.stringify(keeps));
}

export async function hasSeenOnboarding(): Promise<boolean> {
  const raw = await AsyncStorage.getItem(ONBOARDING_KEY);
  return raw === 'true';
}

export async function markOnboardingSeen(): Promise<void> {
  await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
}
