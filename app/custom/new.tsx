import { useState } from 'react'
import { View, Text, TextInput, StyleSheet, Pressable, ScrollView } from 'react-native'
import useMyDexStore from '../../src/store/useMyDexStore'
import { router } from 'expo-router'
import ResultDialog from '../../components/ResultDialog'

export default function NewCustom() {
  const create = useMyDexStore(s=>s.create)
  const [name,setName]=useState('')
  const [imageUrl,setImageUrl]=useState('')
  const [types,setTypes]=useState('')
  const [notes,setNotes]=useState('')

  const [dlg, setDlg] = useState<{open:boolean; type:'success'|'error'; title?:string; message?:string}>({open:false, type:'success'})

  const toHome = () => router.replace('/') // menuju Home tab

  const onSave = async () => {
    try {
      if (!name.trim()) throw new Error('Nama wajib diisi')
      await create({
        name: name.trim(),
        imageUrl: imageUrl.trim() || undefined,
        types: types.split(',').map(t=>t.trim().toLowerCase()).filter(Boolean),
        notes: notes.trim() || undefined
      })
      setDlg({ open:true, type:'success', title:'Saved', message:'Custom Pokémon berhasil dibuat.' })
    } catch (e:any) {
      setDlg({ open:true, type:'error', title:'Failed', message: e?.message ?? 'Gagal menyimpan.' })
    }
  }

  return (
    <>
      <ScrollView contentContainerStyle={s.wrap}>
        {/* form input… (sama seperti sebelumnya) */}
        <Text style={s.label}>Name *</Text>
        <TextInput style={s.input} value={name} onChangeText={setName} />

        <Text style={s.label}>Image URL</Text>
        <TextInput style={s.input} value={imageUrl} onChangeText={setImageUrl} autoCapitalize="none" />

        <Text style={s.label}>Types</Text>
        <TextInput style={s.input} value={types} onChangeText={setTypes} autoCapitalize="none" placeholder="fire, flying" />

        <Text style={s.label}>Notes</Text>
        <TextInput style={[s.input, {height:100, textAlignVertical:'top'}]} value={notes} onChangeText={setNotes} multiline />

        <Pressable style={s.btn} onPress={onSave}><Text style={s.btnText}>Save</Text></Pressable>

        <ResultDialog
          visible={dlg.open}
          type={dlg.type}
          title={dlg.title}
          message={dlg.message}
          onClose={() => { setDlg(p=>({ ...p, open:false })); toHome() }}
        />
      </ScrollView>
    </>
  )
}

const s = StyleSheet.create({
  wrap:{ padding:16, gap:10 },
  label:{ fontWeight:'700' },
  input:{ borderWidth:1, borderColor:'#E5E7EB', borderRadius:12, padding:12, backgroundColor:'#fff' },
  btn:{ marginTop:8, backgroundColor:'#EF5350', borderRadius:12, padding:12, alignItems:'center' },
  btnText:{ color:'#fff', fontWeight:'800' }
})
