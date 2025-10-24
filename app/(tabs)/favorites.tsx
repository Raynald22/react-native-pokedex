import { View, FlatList, Text, StyleSheet } from 'react-native'
import usePokedexStore from '../../src/store/usePokedexStore'
import PokemonCard from '../../components/PokemonCard'
import { router } from 'expo-router'
import { getSprite } from '../../src/services/pokeapi'

export default function FavoritesScreen() {
  const { favorites } = usePokedexStore()

  const favoriteList = Array.from(favorites).map(id => ({
    id,
    name: `#${String(id).padStart(3,'0')}`,
    image: getSprite(id)
  }))

  return (
    <View style={styles.container}>
      {favoriteList.length === 0 ? (
        <Text style={styles.empty}>Belum ada Pokémon favorit.</Text>
      ) : (
        <FlatList
          data={favoriteList}
          keyExtractor={(item)=>String(item.id)}
          numColumns={2}
          columnWrapperStyle={{ gap:12 }}
          contentContainerStyle={{ paddingHorizontal:16, paddingBottom:16, gap:12 }}
          renderItem={({item})=>(
            <PokemonCard
              id={item.id}
              name={item.name}
              image={item.image}
              onPress={() => router.push({ pathname: '/detail', params: item })}
            />
          )}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container:{ flex:1, backgroundColor:'#fff', paddingTop:8 },
  empty:{ textAlign:'center', padding:24, color:'#6b7280' }
})
