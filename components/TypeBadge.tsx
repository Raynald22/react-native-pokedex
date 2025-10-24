import { View, Text, StyleSheet } from 'react-native'
import { typeColors } from '../constants/theme'

export default function TypeBadge({ type }: { type: string }) {
  const bg = typeColors[type] ?? '#CBD5E1'
  return (
    <View style={[styles.badge, { backgroundColor: bg + '33', borderColor: bg }]}>
      <Text style={[styles.text, { color: bg }]}>{type}</Text>
    </View>
  )
}
const styles = StyleSheet.create({
  badge:{ paddingHorizontal:10, paddingVertical:6, borderRadius:9999, borderWidth:1 },
  text:{ fontWeight:'700', textTransform:'capitalize' }
})
