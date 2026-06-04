import AsyncStorage from '@react-native-async-storage/async-storage';

/** In-memory fallback when native AsyncStorage is unavailable (e.g. wrong package version). */
const memory = new Map<string, string>();

let nativeAvailable: boolean | null = null;

async function checkNative(): Promise<boolean> {
  if (nativeAvailable !== null) return nativeAvailable;
  try {
    await AsyncStorage.setItem('__bookeasy_probe__', '1');
    await AsyncStorage.removeItem('__bookeasy_probe__');
    nativeAvailable = true;
  } catch {
    nativeAvailable = false;
    console.warn('[BookEasy] AsyncStorage unavailable — using in-memory storage for this session.');
  }
  return nativeAvailable;
}

export async function getItem(key: string): Promise<string | null> {
  if (await checkNative()) {
    return AsyncStorage.getItem(key);
  }
  return memory.get(key) ?? null;
}

export async function setItem(key: string, value: string): Promise<void> {
  if (await checkNative()) {
    await AsyncStorage.setItem(key, value);
    return;
  }
  memory.set(key, value);
}

export async function removeItem(key: string): Promise<void> {
  if (await checkNative()) {
    await AsyncStorage.removeItem(key);
    return;
  }
  memory.delete(key);
}
