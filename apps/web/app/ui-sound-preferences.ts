const preferenceKey = 'flourish:ui-sounds'

export function areUiSoundsEnabled() {
  if (typeof window === 'undefined') return false
  try {
    return window.localStorage.getItem(preferenceKey) !== 'off'
  } catch {
    return true
  }
}
