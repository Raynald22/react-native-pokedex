import AsyncStorage from '@react-native-async-storage/async-storage'

// Kunci storage
const KEY_FAVORITES = '@pokedex/favorites'
const KEY_CACHE = '@pokedex/cache' // opsional: cache sederhana per session

// === Favorites (Set<number>) ===
export async function loadFavorites(): Promise<Set<number>> {
  try {
    const raw = await AsyncStorage.getItem(KEY_FAVORITES)
    if (!raw) return new Set()
    const arr: number[] = JSON.parse(raw)
    return new Set(arr)
  } catch { return new Set() }
}

export async function saveFavorites(set: Set<number>) {
  try {
    const arr = Array.from(set.values())
    await AsyncStorage.setItem(KEY_FAVORITES, JSON.stringify(arr))
  } catch { /* noop */ }
}

// === Cache bebas (key -> any) ===
type CacheMap = Record<string, any>

export async function loadCache(): Promise<CacheMap> {
  try {
    const raw = await AsyncStorage.getItem(KEY_CACHE)
    return raw ? JSON.parse(raw) : {}
  } catch { return {} }
}

export async function saveCache(cache: CacheMap) {
  try {
    await AsyncStorage.setItem(KEY_CACHE, JSON.stringify(cache))
  } catch { /* noop */ }
}
