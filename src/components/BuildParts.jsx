// 数字を位ごとに分けて「＋」でつないで見せる
import { Fragment } from 'react'
import { splitParts, toSpanish } from '../lib/spanish.js'

export default function BuildParts({ n, showTotal = false }) {
  const parts = splitParts(n)
  return (
    <div className="build">
      {parts.map(([v, t], i) => (
        <Fragment key={v + '-' + i}>
          {i > 0 && <span className="plus">＋</span>}
          <span>
            <i>{v}</i>
            <b>{t}</b>
          </span>
        </Fragment>
      ))}
      {showTotal && (
        <span className="plus">
          ＝ <b>{toSpanish(n)}</b>
        </span>
      )}
    </div>
  )
}
