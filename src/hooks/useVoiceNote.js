// 端末の音声一覧は後から読み込まれるので、読み込まれたら表示を更新する
import { useEffect, useState } from 'react'
import { hasTTS, voiceNoteText } from '../lib/speech.js'

export function useVoiceNote(region) {
  const [, setTick] = useState(0)
  useEffect(() => {
    if (!hasTTS) return
    const onChange = () => setTick((t) => t + 1)
    speechSynthesis.addEventListener('voiceschanged', onChange)
    return () => speechSynthesis.removeEventListener('voiceschanged', onChange)
  }, [])
  return voiceNoteText(region)
}
