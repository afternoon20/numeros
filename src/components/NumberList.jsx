// 解説の数字一覧（押すと読み上げる）
import { toSpanish } from '../lib/spanish.js'

export default function NumberList({ nums, irregular = [], play }) {
  return (
    <div className="grid">
      {nums.map((n) => (
        <button key={n} className={'cell' + (irregular.includes(n) ? ' irr' : '')} onClick={() => play(toSpanish(n))}>
          <span className="num">{n}</span>
          <span className="es">{toSpanish(n)}</span>
        </button>
      ))}
    </div>
  )
}
