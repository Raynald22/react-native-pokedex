import { useLocalSearchParams, router } from 'expo-router'
import { useMemo, useState  } from 'react'
import { View, Text, Image, StyleSheet, ScrollView, Pressable, Alert } from 'react-native'
import useMyDexStore from '../../../src/store/useMyDexStore'
import { typeColors } from '../../../constants/theme'
import ResultDialog from '../../../components/ResultDialog'

export default function CustomDetail() {
  const [dlg, setDlg] = useState<{open:boolean; type:'success'|'error'; title?:string; message?:string}>({open:false, type:'success'})
  const toHome = () => router.replace('/')
  const raw = useLocalSearchParams<{ id?: string | string[] }>()
  const id = useMemo(() => Array.isArray(raw.id) ? raw.id[0] : (raw.id ?? ''), [raw.id])

  const items  = useMyDexStore(s => s.items)
  const remove = useMyDexStore(s => s.remove)
  const item   = useMemo(() => items.find(i => i.id === id), [items, id])

  if (!item) {
    return (
      <View style={s.center}>
        <Text>Not found.</Text>
      </View>
    )
  }

  const onEdit = () => {
    router.push({ pathname: '/custom/[id]', params: { id: item.id } })
  }

  const onDelete = async () => {
    try {
      await remove(item.id)
      setDlg({ open:true, type:'success', title:'Deleted', message:`"${item.name}" telah dihapus.` })
    } catch (e:any) {
      setDlg({ open:true, type:'error', title:'Failed', message: e?.message ?? 'Gagal menghapus.' })
    }
  }

  return (
    <ScrollView contentContainerStyle={{ padding:16, paddingBottom:32 }}>
      {/* Header / Hero */}
      <View style={s.card}>
        {item.imageUrl ? (
          <Image source={{ uri: item.imageUrl }} style={s.art} resizeMode="contain" />
        ) : (
          <View style={[s.art, s.artPlaceholder]}>
            <Text style={{ color:'#9CA3AF' }}>(no image)</Text>
          </View>
        )}
        <Text style={s.title} numberOfLines={2}>{item.name}</Text>

        <View style={s.typesRow}>
          {(item.types ?? []).map(t => {
            const c = typeColors[t] || '#cbd5e1'
            return (
              <View key={t} style={[s.badge, { borderColor: c }]}>
                <Text style={[s.badgeText, { color: c }]}>{t}</Text>
              </View>
            )
          })}
        </View>

        {item.notes ? (
          <>
            <Text style={s.sectionTitle}>Notes</Text>
            <Text style={s.notes}>{item.notes}</Text>
          </>
        ) : null}
      </View>

      {/* Action Card */}
      <View style={[s.card, { marginTop:12 }]}>
        <Text style={s.sectionTitle}>Actions</Text>
        <View style={{ flexDirection:'row', gap:12, marginTop:8 }}>
          <Pressable style={[s.btn, s.btnEdit]} onPress={onEdit}>
            <Text style={s.btnEditText}>Edit</Text>
          </Pressable>
          <Pressable style={[s.btn, s.btnDel]} onPress={onDelete}>
            <Text style={s.btnDelText}>Delete</Text>
          </Pressable>
        </View>
      </View>

      <ResultDialog
        visible={dlg.open}
        type={dlg.type}
        title={dlg.title}
        message={dlg.message}
        onClose={() => { setDlg(p=>({ ...p, open:false })); toHome() }}
      />
    </ScrollView>
  )
}

const s = StyleSheet.create({
  center:{ flex:1, alignItems:'center', justifyContent:'center' },
  card:{
    backgroundColor:'#fff', borderRadius:16, borderWidth:1, borderColor:'#eee', padding:16,
    shadowColor:'#000', shadowOpacity:0.06, shadowRadius:8, shadowOffset:{width:0,height:2}, elevation:2
  },
  art:{ width:'100%', height:220, borderRadius:12 },
  artPlaceholder:{ alignItems:'center', justifyContent:'center', backgroundColor:'#f8fafc' },
  title:{ fontSize:22, fontWeight:'900', marginTop:8 },
  typesRow:{ flexDirection:'row', flexWrap:'wrap', gap:8, marginTop:8 },
  badge:{ borderRadius:9999, paddingHorizontal:10, paddingVertical:6, borderWidth:1 },
  badgeText:{ textTransform:'capitalize', fontWeight:'700' },
  sectionTitle:{ marginTop:12, fontWeight:'800', fontSize:16 },
  notes:{ marginTop:6, color:'#374151', lineHeight:20 },

  btn:{ flex:1, alignItems:'center', paddingVertical:12, borderRadius:12 },
  btnEdit:{ backgroundColor:'#3B82F6' },
  btnDel:{ backgroundColor:'#F43F5E' },
  btnEditText:{ color:'#fff', fontWeight:'800' },
  btnDelText:{ color:'#fff', fontWeight:'800' },
})
