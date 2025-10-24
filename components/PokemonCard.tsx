import { Pressable, View, Image, Text, StyleSheet, Animated, StyleProp, ViewStyle } from 'react-native'
import { useRef } from 'react'
import usePokedexStore from '../src/store/usePokedexStore'
import { CARD, BORDER } from '../constants/theme'

type Props = { id:number; name:string; image:string; onPress:()=>void; style?: StyleProp<ViewStyle> }

export default function PokemonCard({ id, name, image, onPress, style }: Props) {
  const isFav = usePokedexStore(s => s.favorites.has(id))
  const scale = useRef(new Animated.Value(1)).current
  const pressIn = () => Animated.spring(scale, { toValue:0.98, useNativeDriver:true }).start()
  const pressOut = () => Animated.spring(scale, { toValue:1, friction:6, useNativeDriver:true }).start()

  return (
    <Animated.View style={[{ transform:[{ scale }] }, style]}>
      <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut} style={styles.card}>
        <Image source={{ uri: image }} style={styles.img} resizeMode="contain" />
        <View style={styles.row}>
          <Text style={styles.name}>#{String(id).padStart(3,'0')} {name}</Text>
          <Text style={[styles.star, isFav && styles.starOn]}>{isFav? '★' : '☆'}</Text>
        </View>
      </Pressable>
    </Animated.View>
  )
}
const CARD_HEIGHT = 164

const styles = StyleSheet.create({
  card:{
    backgroundColor: CARD, borderRadius:18, padding:12, borderWidth:1, borderColor:BORDER, flex:1,
    shadowColor:'#000', shadowOpacity:0.08, shadowRadius:8, shadowOffset:{width:0,height:2}, elevation:2,
    height: CARD_HEIGHT
  },
  img:{ width:'100%', height:100 },
  row:{ flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:8 },
  name:{ fontWeight:'800', fontSize:16, textTransform:'capitalize' },
  star:{ fontSize:18, color:'#9CA3AF' },
  starOn:{ color:'#F59E0B' }
})
