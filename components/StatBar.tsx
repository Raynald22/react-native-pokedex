import { View, Text, StyleSheet } from 'react-native'

export default function StatBar({ name, value, max=200 }:{
  name:string; value:number; max?:number
}) {
  const pct = Math.min(1, value / max)
  return (
    <View style={s.row}>
      <Text style={s.name}>{name}</Text>
      <View style={s.barWrap}>
        <View style={[s.barFill, { width: `${pct*100}%` }]} />
      </View>
      <Text style={s.val}>{value}</Text>
    </View>
  )
}
const s = StyleSheet.create({
  row:{ flexDirection:'row', alignItems:'center', gap:8, marginVertical:6 },
  name:{ width:90, textTransform:'capitalize', color:'#374151' },
  barWrap:{ flex:1, height:8, backgroundColor:'#E5E7EB', borderRadius:9999, overflow:'hidden' },
  barFill:{ height:'100%', backgroundColor:'#60A5FA' },
  val:{ width:40, textAlign:'right', fontWeight:'700' }
})
