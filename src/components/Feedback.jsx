// 答えたあとの○×と正しい答え
import { useEffect, useRef } from 'react'
import { toSpanish } from '../lib/spanish.js'
import { STAGES } from '../lib/stages.js'

export default function Feedback({ n, result, stageId, isLast, play, onExplain, onNext }) {
  const nextRef = useRef(null)
  useEffect(() => {
    nextRef.current?.focus({ preventScroll: true })
  }, [])

  const { ok, accentOnly } = result
  const message = ok ? (accentOnly ? '正解です。ただしアクセント記号が抜けています。' : '正解です') : '不正解です。正しい答え'

  return (
    <>
      <div className={'fb ' + (ok ? 'ok' : 'ng')}>
        <div className="mark">{ok ? '○' : '×'}</div>
        <div className="sm">{message}</div>
        <div className="ans">
          <span className="num">{n}</span>　<span className="es">{toSpanish(n)}</span>
        </div>
        <div className="lk">
          <button onClick={() => play(toSpanish(n))}>▶ 読み上げ</button>
          <button onClick={() => onExplain(stageId)}>{STAGES[stageId - 1].label}の解説を見る</button>
        </div>
      </div>
      <button ref={nextRef} className="go" onClick={onNext}>
        {isLast ? '結果を見る' : '次へ'}
      </button>
    </>
  )
}
