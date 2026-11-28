// 解説をモーダルで表示する（練習中の画面はうしろにそのまま残る）
import { useEffect, useRef } from 'react'
import ExplainScreen from './ExplainScreen.jsx'

export default function ExplainModal({ open, section, play, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const d = ref.current
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    if (!open) return
    // #explain-2 のように開かれたら、その節まで移動する
    const target = section && document.getElementById('sec-' + section)
    if (target) target.scrollIntoView()
    else d.scrollTop = 0
  }, [open, section])

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="explain-title"
      onClose={onClose}
      // 背景（モーダルの外側）を押したら閉じる
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="modal-hd">
        <button className="close" aria-label="閉じる" onClick={onClose}>
          ×
        </button>
      </div>
      {open && <ExplainScreen play={play} />}
    </dialog>
  )
}
