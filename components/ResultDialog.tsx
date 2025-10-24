import { Modal, View, Text, StyleSheet, Animated, Easing } from 'react-native'
import { useEffect, useRef } from 'react'
import { Ionicons } from '@expo/vector-icons'

type Props = {
  visible: boolean
  type: 'success' | 'error'
  title?: string
  message?: string
  autoCloseMs?: number        // default 900ms
  onClose?: () => void        // dipanggil saat auto-close
}

export default function ResultDialog({
  visible, type, title, message, autoCloseMs = 900, onClose
}: Props) {
  const scale = useRef(new Animated.Value(0.9)).current
  const opacity = useRef(new Animated.Value(0)).current

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(scale, { toValue: 1, duration: 160, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 160, useNativeDriver: true }),
      ]).start()

      const t = setTimeout(() => {
        onClose?.()
      }, autoCloseMs)
      return () => clearTimeout(t)
    } else {
      scale.setValue(0.9); opacity.setValue(0)
    }
  }, [visible])

  const iconName = type === 'success' ? 'checkmark-circle' : 'close-circle'
  const iconColor = type === 'success' ? '#10B981' : '#EF4444'

  return (
    <Modal transparent visible={visible} animationType="fade" statusBarTranslucent>
      <View style={s.backdrop}>
        <Animated.View style={[s.card, { transform: [{ scale }], opacity }]}>
          <Ionicons name={iconName} size={56} color={iconColor} />
          <Text style={s.title}>{title ?? (type === 'success' ? 'Success' : 'Failed')}</Text>
          {message ? <Text style={s.msg}>{message}</Text> : null}
        </Animated.View>
      </View>
    </Modal>
  )
}

const s = StyleSheet.create({
  backdrop:{ flex:1, backgroundColor:'rgba(0,0,0,0.35)', alignItems:'center', justifyContent:'center', padding:24 },
  card:{
    width:'100%', maxWidth:360, backgroundColor:'#fff', borderRadius:16, paddingVertical:20, paddingHorizontal:16,
    alignItems:'center', gap:8,
    shadowColor:'#000', shadowOpacity:0.15, shadowRadius:12, shadowOffset:{width:0,height:4}, elevation:6
  },
  title:{ fontSize:18, fontWeight:'800', textAlign:'center' },
  msg:{ textAlign:'center', color:'#374151' }
})
