// 4択の答え
export default function ChoiceAnswer({ choices, isNumber, correct, picked, answered, onPick }) {
  return (
    <div className={'choices' + (isNumber ? ' n' : '')}>
      {choices.map((c, k) => {
        let cls = 'ch ' + (isNumber ? 'num' : 'es')
        if (answered && c.value === correct) cls += ' ok'
        if (answered && k === picked && c.value !== correct) cls += ' ng'
        return (
          <button key={k} className={cls} disabled={answered} onClick={() => onPick(k)}>
            {c.text}
          </button>
        )
      })}
    </div>
  )
}
