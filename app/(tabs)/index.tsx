import { useEffect, useMemo, useState } from 'react'
import {
  View, Text, FlatList, Pressable, Image, StyleSheet,
  Dimensions, SafeAreaView
} from 'react-native'
import { router } from 'expo-router'
import useMyDexStore from '../../src/store/useMyDexStore'
import SearchBar from '../../components/SearchBar'
import { typeColors } from '../../constants/theme'

const SPACING = 12
const H_PADDING = 16
const NUM_COLS = 2
const SCREEN_W = Dimensions.get('window').width
const CARD_W = Math.floor((SCREEN_W - H_PADDING*2 - SPACING*(NUM_COLS-1)) / NUM_COLS)

export default function HomeCustomAsMain() {
  // Ambil data dari store CRUD
  const items = useMyDexStore(s => s.items)
  const hydrated = useMyDexStore(s => s.hydrated)
  const hydrate = useMyDexStore.getState().hydrate

  // Hydrate sekali
  useEffect(() => { if (!hydrated) hydrate() }, [hydrated])

  const [query, setQuery] = useState('')

  // Filter by name / types
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(it => {
      const inName = it.name?.toLowerCase().includes(q)
      const inTypes = (it.types ?? []).some(t => t.includes(q))
      return inName || inTypes
    })
  }, [items, query])

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    const isLeft = index % NUM_COLS === 0
    return (
      <Pressable
        onPress={() => router.push({ pathname: '/custom/detail/[id]', params: { id: item.id } })}
        style={[
          styles.card,
          {
            width: CARD_W,
            marginLeft: isLeft ? 0 : SPACING,
            marginBottom: SPACING,
          },
        ]}
      >
        {item.imageUrl ? (
          <Image source={{ uri: item.imageUrl }} style={styles.img} resizeMode="contain" />
        ) : (
          <View style={[styles.img, styles.imgPlaceholder]}>
            <Text style={{ color: '#9CA3AF' }}>(no image)</Text>
          </View>
        )}

        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>

        <View style={styles.typesRow}>
          {(item.types ?? []).map((t: string) => {
            const c = typeColors[t] || '#cbd5e1'
            return (
              <View key={t} style={[styles.badge, { borderColor: c }]}>
                <Text style={[styles.badgeText, { color: c }]}>{t}</Text>
              </View>
            )
          })}
        </View>
      </Pressable>
    )
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* Header: Search + Add */}
      <View style={{ paddingHorizontal: H_PADDING, paddingTop: 8, paddingBottom: 8 }}>
        <SearchBar value={query} onChange={setQuery} />
        <Pressable style={styles.addBtn} onPress={() => router.push('/custom/new')}>
          <Text style={styles.addText}>＋ Add Custom Pokémon</Text>
        </Pressable>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(it) => it.id}
        numColumns={NUM_COLS}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: H_PADDING, paddingBottom: 88 }}
        columnWrapperStyle={{ gap: SPACING }}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {query ? 'Tidak ada hasil untuk pencarianmu.' : 'Belum ada custom Pokémon — tambah dulu yuk!'}
          </Text>
        }
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#eee',
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  img: { width: '100%', height: 100, borderRadius: 12 },
  imgPlaceholder: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc' },
  name: { fontWeight: '800', marginTop: 8 },
  typesRow: { flexDirection: 'row', gap: 6, marginTop: 6, flexWrap: 'wrap' },
  badge: { borderRadius: 9999, paddingHorizontal: 8, paddingVertical: 4, borderWidth: 1 },
  badgeText: { textTransform: 'capitalize', fontWeight: '700' },
  addBtn: {
    marginTop: 8, backgroundColor: '#F3F4F6', borderRadius: 12, padding: 12,
    alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB'
  },
  addText: { fontWeight: '700' },
  empty: { textAlign: 'center', padding: 24, color: '#6b7280' },
})
