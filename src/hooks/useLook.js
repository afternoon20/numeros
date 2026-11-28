// デザインの切り替え（'es' スペイン風 / 'mx' メキシコ風）。選んだほうをブラウザに記憶する
import { useEffect, useState } from 'react'

const KEY = 'numeros-look'

const load = () => {
  try {
    return localStorage.getItem(KEY) === 'mx' ? 'mx' : 'es'
  } catch {
    return 'es'
  }
}

export function useLook() {
  const [look, setLook] = useState(load)
  useEffect(() => {
    document.documentElement.dataset.look = look
    try {
      localStorage.setItem(KEY, look)
    } catch {
      // 保存できなくても切り替え自体は動かす
    }
  }, [look])
  return [look, setLook]
}
