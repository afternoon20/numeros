// ブラウザの読み上げ機能（Web Speech API）で読み上げる

export const hasTTS = typeof window !== 'undefined' && 'speechSynthesis' in window

const isSpain = (v) => /^es[-_]ES/i.test(v.lang)
const LATAM_PREFERENCE = ['es-MX', 'es-US', 'es-419']

// region: 'es'（スペイン） / 'latam'（中南米）
export function pickVoice(region) {
  if (!hasTTS) return { voice: null, exact: false, any: false }
  const voices = speechSynthesis.getVoices().filter((v) => /^es/i.test(v.lang))
  if (region === 'es') {
    const v = voices.find(isSpain)
    return { voice: v || voices[0] || null, exact: !!v, any: voices.length > 0 }
  }
  let v = null
  for (const p of LATAM_PREFERENCE) {
    v = voices.find((x) => x.lang.replace('_', '-').toLowerCase() === p.toLowerCase())
    if (v) break
  }
  if (!v) v = voices.find((x) => !isSpain(x))
  return { voice: v || voices[0] || null, exact: !!v, any: voices.length > 0 }
}

// iPhoneでは、ボタンを押した処理の中から呼ばないと鳴らない場合があります
export function speak(text, region, slow = false) {
  if (!hasTTS) return
  try {
    speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    const p = pickVoice(region)
    u.lang = region === 'es' ? 'es-ES' : 'es-MX'
    if (p.voice) u.voice = p.voice
    u.rate = slow ? 0.65 : 0.95
    speechSynthesis.speak(u)
  } catch {
    // 読み上げに失敗しても画面は止めない
  }
}

export function voiceNoteText(region) {
  if (!hasTTS) return 'このブラウザは読み上げに対応していません。聞き取りモードは使えません。'
  const p = pickVoice(region)
  if (!p.any) return 'この端末ではスペイン語の音声が見つかりません。聞き取りモードは正しく読み上げられない場合があります。'
  if (!p.exact) return `この端末には${region === 'es' ? 'スペイン' : '中南米'}の音声がないため、別のスペイン語の音声で読み上げます。`
  return `使用する音声：${p.voice.name}（${p.voice.lang}）`
}
