import { useEffect } from 'react'
import { View, Text, FlatList, Pressable, StyleSheet, Image, Dimensions } from 'react-native'
import { router } from 'expo-router'
import useMyDexStore from '../../src/store/useMyDexStore'
import { typeColors } from '../../constants/theme'

const SPACING=12, H=16, COLS=2
const W = Math.floor((Dimensions.get('window').width - H*2 - SPACING*(COLS-1)) / COLS)

export default function CustomTab() {
  const items = useMyDexStore(s => s.items)
  const hydrated = useMyDexStore(s => s.hydrated)
  const hydrate = useMyDexStore.getState().hydrate

  useEffect(() => {
    if (!hydrated) hydrate()
  }, [hydrated])

  return (
    <View style={{ flex:1 }}>
      <Pressable style={styles.addBtn} onPress={()=>router.push('/custom/new')}>
        <Text style={styles.addText}>＋ Add Custom Pokémon</Text>
      </Pressable>

      <FlatList
        data={items}
        keyExtractor={it=>it.id}
        numColumns={COLS}
        contentContainerStyle={{ paddingHorizontal:H, paddingBottom:88, paddingTop:8 }}
        columnWrapperStyle={{ gap:SPACING }}
        renderItem={({item})=>(
          <Pressable
            onPress={()=>router.push({ pathname:'/custom/[id]', params:{ id:item.id } })}
            style={{ width:W, backgroundColor:'#fff', borderRadius:16, borderWidth:1, borderColor:'#eee', padding:12, marginBottom:SPACING }}
          >
            {item.imageUrl ? (
              <Image source={{ uri:item.imageUrl }} style={{ width:'100%', height:100 }} resizeMode="contain"/>
            ) : (
              <View style={{ height:100, alignItems:'center', justifyContent:'center' }}>
                <Text style={{ color:'#9CA3AF' }}>(no image)</Text>
              </View>
            )}
            <Text style={{ fontWeight:'800', marginTop:8 }} numberOfLines={1}>{item.name}</Text>
            <View style={{ flexDirection:'row', gap:6, marginTop:6, flexWrap:'wrap' }}>
              {item.types.map(t=>(
                <View key={t} style={{ borderRadius:9999, paddingHorizontal:8, paddingVertical:4, borderWidth:1, borderColor:(typeColors[t]||'#cbd5e1') }}>
                  <Text style={{ color:(typeColors[t]||'#64748b'), textTransform:'capitalize', fontWeight:'700' }}>{t}</Text>
                </View>
              ))}
            </View>
          </Pressable>
        )}
        ListEmptyComponent={<Text style={{ textAlign:'center', padding:24, color:'#6b7280' }}>Belum ada custom Pokémon.</Text>}
      />
    </View>
  )
}
const styles = StyleSheet.create({
  addBtn:{ margin:16, backgroundColor:'#F3F4F6', borderRadius:12, padding:12, alignItems:'center', borderWidth:1, borderColor:'#E5E7EB' },
  addText:{ fontWeight:'700' }
})
