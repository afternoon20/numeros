// 解説の数字一覧
import { toSpanish } from '../lib/spanish.js'

export default function NumberList({ nums, irregular = [] }) {
  return (
    <div className="grid">
      {nums.map((n) => (
        <div key={n} className={'cell' + (irregular.includes(n) ? ' irr' : '')}>
          <span className="num">{n}</span>
          <span className="es">{toSpanish(n)}</span>
        </div>
      ))}
    </div>
  )
}
