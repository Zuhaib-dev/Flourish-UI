import type { UiSound } from './ui-sounds'
import { areUiSoundsEnabled } from './ui-sound-preferences'

export function playUiSound(sound: UiSound) {
  if (!areUiSoundsEnabled()) return
  void import('./ui-sounds').then(({ playUiSound: play }) => play(sound))
}
