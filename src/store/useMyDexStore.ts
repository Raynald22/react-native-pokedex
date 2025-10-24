import { create } from 'zustand'
import AsyncStorage from '@react-native-async-storage/async-storage'

export type MyMon = {
  id: string
  name: string
  imageUrl?: string
  types: string[]
  notes?: string
  createdAt: number
  updatedAt: number
}

type State = { items: MyMon[]; hydrated: boolean; hydrating: boolean }
type Actions = {
  hydrate: () => Promise<void>
  create: (data: Omit<MyMon, 'id'|'createdAt'|'updatedAt'>) => Promise<string>
  update: (id: string, patch: Partial<Omit<MyMon,'id'|'createdAt'>>) => Promise<void>
  remove: (id: string) => Promise<void>
}

const KEY = '@pokedex/mydex'
const genId = () => `${Date.now()}-${Math.floor(Math.random()*1e6)}`

const useMyDexStore = create<State & Actions>((set, get) => ({
  items: [],
  hydrated: false,
  hydrating: false,

  // ✅ tidak akan jalan berulang-ulang
  hydrate: async () => {
    if (get().hydrated || get().hydrating) return
    set({ hydrating: true })
    try {
      const raw = await AsyncStorage.getItem(KEY)
      const arr: MyMon[] = raw ? JSON.parse(raw) : []
      set({ items: arr, hydrated: true, hydrating: false })
    } catch {
      set({ hydrated: true, hydrating: false })
    }
  },

  create: async (data) => {
    const id = genId()
    const now = Date.now()
    const item: MyMon = { id, ...data, createdAt: now, updatedAt: now }
    const next = [item, ...get().items]
    set({ items: next })
    await AsyncStorage.setItem(KEY, JSON.stringify(next))
    return id
  },

  update: async (id, patch) => {
    const next = get().items.map(it => it.id === id ? { ...it, ...patch, updatedAt: Date.now() } : it)
    set({ items: next })
    await AsyncStorage.setItem(KEY, JSON.stringify(next))
  },

  remove: async (id) => {
    const next = get().items.filter(it => it.id !== id)
    set({ items: next })
    await AsyncStorage.setItem(KEY, JSON.stringify(next))
  },
}))

export default useMyDexStore
