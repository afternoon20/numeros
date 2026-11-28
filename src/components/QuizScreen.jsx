import Ticket from './Ticket.jsx'
import ChoiceAnswer from './ChoiceAnswer.jsx'
import TypeAnswer from './TypeAnswer.jsx'
import Feedback from './Feedback.jsx'
import { MODES, stageOf } from '../lib/stages.js'
import { toSpanish, normalizeAnswer, stripAccents } from '../lib/spanish.js'

export default function QuizScreen({ quiz, play, onAnswer, onNext, onExplain }) {
  const item = quiz.items[quiz.index]
  const total = quiz.items.length
  const answered = item.result !== null
  const correctSpanish = toSpanish(item.n)

  const pick = (k) => {
    const c = item.choices[k]
    const right = quiz.mode === 'es' ? correctSpanish : item.n
    onAnswer({ ok: c.value === right, given: c.text, accentOnly: false, picked: k })
  }

  const submitTyped = (text) => {
    const v = normalizeAnswer(text)
    const exact = v === correctSpanish
    const accentOnly = !exact && stripAccents(v) === stripAccents(correctSpanish)
    onAnswer({ ok: exact || accentOnly, given: text.trim(), accentOnly, picked: null })
  }

  const progress = ((quiz.index + (answered ? 1 : 0)) / total) * 100

  return (
    <main>
      <div className="cnt">
        <span>
          {MODES[quiz.mode]}・{quiz.stage.label}
        </span>
        <span>
          {quiz.index + 1} / {total}
        </span>
      </div>
      <div className="bar">
        <i style={{ width: progress + '%' }} />
      </div>

      <Ticket mode={quiz.mode} n={item.n} play={play} />

      {quiz.input === 'type' ? (
        <TypeAnswer key={quiz.index} disabled={answered} onSubmit={submitTyped} />
      ) : (
        <ChoiceAnswer
          choices={item.choices}
          isNumber={quiz.mode !== 'es'}
          correct={quiz.mode === 'es' ? correctSpanish : item.n}
          picked={item.result?.picked ?? null}
          answered={answered}
          onPick={pick}
        />
      )}

      {answered && (
        <Feedback
          key={quiz.index}
          n={item.n}
          result={item.result}
          stageId={stageOf(item.n)}
          isLast={quiz.index === total - 1}
          play={play}
          onExplain={onExplain}
          onNext={onNext}
        />
      )}
    </main>
  )
}
