import { useLocalSearchParams, router } from 'expo-router'
import { View, Text, TextInput, StyleSheet, Pressable, Alert, ScrollView } from 'react-native'
import useMyDexStore from '../../src/store/useMyDexStore'
import { useEffect, useMemo, useState } from 'react'
import ResultDialog from '../../components/ResultDialog'

export default function EditCustom() {
  const [dlg, setDlg] = useState<{open:boolean; type:'success'|'error'; title?:string; message?:string}>({open:false, type:'success'})
  const toHome = () => router.replace('/')
  const raw = useLocalSearchParams<{ id?: string | string[] }>()
  const id = useMemo(() => Array.isArray(raw.id) ? raw.id[0] : (raw.id ?? ''), [raw.id])

  const items   = useMyDexStore(s => s.items)
  const update  = useMyDexStore(s => s.update)
  const remove  = useMyDexStore(s => s.remove)

  const item = useMemo(() => items.find(i => i.id === id), [items, id])

  const [name, setName]         = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [types, setTypes]       = useState('')
  const [notes, setNotes]       = useState('')

  useEffect(() => {
    if (!item) return
    setName(item.name ?? '')
    setImageUrl(item.imageUrl ?? '')
    setTypes((item.types ?? []).join(', '))
    setNotes(item.notes ?? '')
  }, [item?.id])

  if (!item) {
    return (
      <View style={{flex:1,alignItems:'center',justifyContent:'center', padding:24}}>
        <Text>Not found.</Text>
      </View>
    )
  }

  const onSave = async () => {
    try {
      if (!name.trim()) throw new Error('Nama wajib diisi')
      await update(item.id, {
        name: name.trim(),
        imageUrl: imageUrl.trim() || undefined,
        types: types.split(',').map(t=>t.trim().toLowerCase()).filter(Boolean),
        notes: notes.trim() || undefined,
      })
      setDlg({ open:true, type:'success', title:'Saved', message:'Perubahan disimpan.' })
    } catch (e:any) {
      setDlg({ open:true, type:'error', title:'Failed', message:e?.message ?? 'Gagal menyimpan.' })
    }
  }

  const onDelete = () => {
    Alert.alert('Delete', 'Yakin hapus?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => { await remove(item.id); router.back() } }
    ])
  }

  return (
    <ScrollView contentContainerStyle={s.wrap}>
      <Text style={s.label}>Name *</Text>
      <TextInput style={s.input} value={name} onChangeText={setName} />

      <Text style={s.label}>Image URL</Text>
      <TextInput style={s.input} value={imageUrl} onChangeText={setImageUrl} autoCapitalize="none" />

      <Text style={s.label}>Types</Text>
      <TextInput style={s.input} value={types} onChangeText={setTypes} autoCapitalize="none" placeholder="fire, flying" />

      <Text style={s.label}>Notes</Text>
      <TextInput style={[s.input, {height:100, textAlignVertical:'top'}]} value={notes} onChangeText={setNotes} multiline />

      <View style={{ flexDirection:'row', gap:10, marginTop:8 }}>
        <Pressable style={[s.btn,{flex:1}]} onPress={onSave}><Text style={s.btnText}>Save</Text></Pressable>
        <Pressable style={[s.btnDel,{flex:1}]} onPress={onDelete}><Text style={s.btnDelText}>Delete</Text></Pressable>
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
  wrap:{ padding:16, gap:10 },
  label:{ fontWeight:'700' },
  input:{ borderWidth:1, borderColor:'#E5E7EB', borderRadius:12, padding:12, backgroundColor:'#fff' },
  btn:{ backgroundColor:'#10B981', borderRadius:12, padding:12, alignItems:'center' },
  btnText:{ color:'#fff', fontWeight:'800' },
  btnDel:{ backgroundColor:'#F43F5E', borderRadius:12, padding:12, alignItems:'center' },
  btnDelText:{ color:'#fff', fontWeight:'800' },
})
