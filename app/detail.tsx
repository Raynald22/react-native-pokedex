import { useEffect, useMemo, useRef, useState } from 'react'
import { View, Text, Image, ActivityIndicator, StyleSheet, Pressable, ScrollView } from 'react-native'
import { useLocalSearchParams } from 'expo-router'
import { fetchPokemon } from '../src/services/pokeapi'
import usePokedexStore from '../src/store/usePokedexStore'
import TypeBadge from '../components/TypeBadge'
import StatBar from '../components/StatBar'
import { POKE_RED, SURFACE } from '../constants/theme'

export default function DetailScreen() {
  const raw = useLocalSearchParams<{ id?: string | string[]; name?: string; image?: string }>()
  const id = useMemo(() => {
    const v = Array.isArray(raw.id) ? raw.id[0] : raw.id
    return Number(v)
  }, [raw.id])
  const name = useMemo(() => (Array.isArray(raw.name) ? raw.name[0] : raw.name) ?? '', [raw.name])
  const image = useMemo(() => (Array.isArray(raw.image) ? raw.image[0] : raw.image) ?? '', [raw.image])

  const toggleFav = usePokedexStore((s) => s.toggleFav)
  const isFav = usePokedexStore((s) => s.favorites.has(id))

  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const alive = useRef(true)

  // ✅ Daftarkan efek lebih dulu, dan hanya sekali
  useEffect(() => {
    alive.current = true
    async function run() {
      if (!Number.isFinite(id)) return
      try {
        setLoading(true)
        const d = await fetchPokemon(id)
        if (alive.current) setData(d)
      } catch (e) {
        // optional: handle error state di sini
      } finally {
        if (alive.current) setLoading(false)
      }
    }
    run()
    return () => { alive.current = false }
  }, [id])

  // ⬇️ rendering sesudah hooks
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    )
  }

  const types: string[] = data?.types?.map((t:any)=>t.type.name) ?? []
  const stats = data?.stats?.map((s:any)=>({ name: s.stat.name, base: s.base_stat })) ?? []

  return (
    <ScrollView style={{ flex:1, backgroundColor:POKE_RED }}>
      <View style={styles.hero}>
        <Image source={{ uri: image }} style={styles.art} />
        <Text style={styles.heroTitle}>#{String(id).padStart(3,'0')} {name}</Text>
      </View>

      <View style={styles.sheet}>
        <View style={styles.headerRow}>
          <View style={styles.typesRow}>
            {types.map(t => <TypeBadge key={t} type={t} />)}
          </View>
          <Pressable onPress={()=>toggleFav(id)}>
            <Text style={[styles.fav, isFav && styles.favOn]}>{isFav? '★' : '☆'}</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Base Stats</Text>
        {stats.map(s => <StatBar key={s.name} name={s.name} value={s.base} />)}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  center:{ flex:1, justifyContent:'center', alignItems:'center' },
  hero:{ paddingTop:24, paddingBottom:12, alignItems:'center', backgroundColor:POKE_RED },
  art:{ width:240, height:240 },
  heroTitle:{ fontSize:24, fontWeight:'900', color:'#fff', textTransform:'capitalize', marginTop:4 },
  sheet:{
    backgroundColor:SURFACE, marginTop:-16, borderTopLeftRadius:24, borderTopRightRadius:24,
    padding:16, minHeight:400
  },
  headerRow:{ flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:12 },
  typesRow:{ flexDirection:'row', gap:8, flexWrap:'wrap' },
  fav:{ fontSize:26, color:'#9CA3AF' },
  favOn:{ color:'#F59E0B' },
  sectionTitle:{ fontSize:18, fontWeight:'800', marginTop:8, marginBottom:4 }
})
