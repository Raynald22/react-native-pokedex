import { create } from 'zustand'
import { loadFavorites, saveFavorites, loadCache, saveCache } from '../services/storage'

type PokemonCache = Record<string | number, any>
type State = { favorites: Set<number>; cache: PokemonCache }
type Actions = {
  hydrate: () => Promise<void>
  toggleFav: (id: number) => void
  setCache: (key: string | number, data: any) => void
}

const usePokedexStore = create<State & Actions>((set, get) => ({
  favorites: new Set(),
  cache: {},
  hydrate: async () => {
    const [fav, c] = await Promise.all([loadFavorites(), loadCache()])
    set({ favorites: fav, cache: c })
  },
  toggleFav: (id) => {
    const next = new Set(get().favorites)
    next.has(id) ? next.delete(id) : next.add(id)
    set({ favorites: next })
    // persist
    saveFavorites(next)
  },
  setCache: (key, data) => {
    const next = { ...get().cache, [key]: data }
    set({ cache: next })
    saveCache(next)
  },
}))

export default usePokedexStore
