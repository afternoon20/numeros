// 出題カード
import { toSpanish } from '../lib/spanish.js'

export default function Ticket({ mode, n, play }) {
  if (mode === 'es') {
    return (
      <div className="ticket">
        <div className="q">スペイン語で何と言いますか</div>
        <div className="big">{n}</div>
      </div>
    )
  }
  if (mode === 'num') {
    return (
      <div className="ticket">
        <div className="q">この数字はいくつですか</div>
        <div className="mid es">{toSpanish(n)}</div>
      </div>
    )
  }
  return (
    <div className="ticket">
      <div className="q">聞こえた数字はいくつですか</div>
      <div className="play">
        <button className="pbtn" onClick={() => play(toSpanish(n))}>
          ▶ 再生
        </button>
        <button className="pbtn lt" onClick={() => play(toSpanish(n), true)}>
          ゆっくり
        </button>
      </div>
    </div>
  )
}
