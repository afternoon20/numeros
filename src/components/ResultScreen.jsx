import { MODES } from '../lib/stages.js'
import { toSpanish } from '../lib/spanish.js'

export default function ResultScreen({ quiz, onAgain, onHome }) {
  const total = quiz.items.length
  const correct = quiz.items.filter((x) => x.result?.ok).length

  return (
    <main>
      <h1>結果</h1>
      <div className="score">
        {correct}
        <small> / {total}</small>
      </div>
      <p className="lead">
        {MODES[quiz.mode]}・{quiz.stage.label}
      </p>
      <ul className="res">
        {quiz.items.map((x) => {
          const ok = x.result?.ok
          return (
            <li key={x.n}>
              <span className={'m ' + (ok ? 'o' : 'x')}>{ok ? '○' : '×'}</span>
              <span className="n">{x.n}</span>
              <span className="es">{toSpanish(x.n)}</span>
              {!ok && <span className="y">あなたの答え：{x.result?.given ?? ''}</span>}
            </li>
          )
        })}
      </ul>
      <button className="go" onClick={onAgain}>
        同じ設定でもう一度
      </button>
      <button className="go sec" onClick={onHome}>
        設定に戻る
      </button>
    </main>
  )
}
