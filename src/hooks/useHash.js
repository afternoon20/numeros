// URLの#以降を画面の切り替えに使う（#practice、#explain、#explain-2 など）
import { useEffect, useState } from 'react'

export function useHash() {
  const [hash, setHash] = useState(() => window.location.hash.slice(1))
  useEffect(() => {
    const onChange = () => setHash(window.location.hash.slice(1))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  // replace: true なら履歴を増やさない（モーダルを閉じたあと「戻る」で開き直さないように）
  const navigate = (h, { replace = false } = {}) => {
    if (replace) {
      history.replaceState(null, '', '#' + h)
      setHash(h)
    } else if (window.location.hash.slice(1) === h) setHash(h)
    else window.location.hash = h
  }
  return [hash, navigate]
}
