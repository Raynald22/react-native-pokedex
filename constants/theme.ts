import { Appearance } from 'react-native'

export const POKE_RED = '#EF5350'
export const POKE_RED_DARK = '#C62828'
export const SURFACE = '#FFFFFF'
export const SURFACE_DARK = '#121212'
export const TEXT = '#111827'
export const TEXT_MUTE = '#6B7280'
export const BORDER = '#E5E7EB'
export const CARD = '#FAFAFA'

export const isDark = () => Appearance.getColorScheme() === 'dark'

export const typeColors: Record<string, string> = {
  normal:'#A8A77A', fire:'#EE8130', water:'#6390F0', electric:'#F7D02C',
  grass:'#7AC74C', ice:'#96D9D6', fighting:'#C22E28', poison:'#A33EA1',
  ground:'#E2BF65', flying:'#A98FF3', psychic:'#F95587', bug:'#A6B91A',
  rock:'#B6A136', ghost:'#735797', dragon:'#6F35FC', dark:'#705746',
  steel:'#B7B7CE', fairy:'#D685AD'
}
