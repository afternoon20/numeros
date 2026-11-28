// 数字を位ごとに分けて、縦の足し算のように並べて見せる
import { Fragment } from 'react'
import { splitParts, toSpanish } from '../lib/spanish.js'

export default function BuildParts({ n, showTotal = false }) {
  const parts = splitParts(n)
  return (
    <div className="build">
      {parts.map(([v, t], i) => (
        <Fragment key={v + '-' + i}>
          <span className="op">{i > 0 && '＋'}</span>
          <span className="num">{v}</span>
          <span className="es">{t}</span>
        </Fragment>
      ))}
      {showTotal && (
        <>
          <span className="line" aria-hidden="true" />
          <span className="op sum">＝</span>
          <span className="num sum">{n}</span>
          <span className="es sum">{toSpanish(n)}</span>
        </>
      )}
    </div>
  )
}
