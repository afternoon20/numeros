// 好きな数字を入れて、つづりと組み立て方を表示する
import { useState } from 'react'
import BuildParts from './BuildParts.jsx'
import { toSpanish } from '../lib/spanish.js'

export default function Converter({ play }) {
  const [value, setValue] = useState('7384')
  const n = Math.floor(Number(value))
  const valid = value !== '' && !Number.isNaN(n) && n >= 0 && n <= 10000

  return (
    <>
      <div className="conv">
        <input
          type="number"
          inputMode="numeric"
          min="0"
          max="10000"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label="数字"
        />
        <button className="pbtn" onClick={() => valid && play(toSpanish(n))}>
          読み上げ
        </button>
      </div>
      {valid ? (
        <>
          <BuildParts n={n} />
          <div className="convout es">{toSpanish(n)}</div>
        </>
      ) : (
        <div className="convout">0〜10000の数字を入れてください。</div>
      )}
    </>
  )
}
