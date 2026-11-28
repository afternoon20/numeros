// つづりの入力欄とアクセント記号のボタン
import { useEffect, useRef, useState } from 'react'

const ACCENTS = ['á', 'é', 'í', 'ó', 'ú', 'ñ']

export default function TypeAnswer({ disabled, onSubmit }) {
  const [value, setValue] = useState('')
  const ref = useRef(null)

  useEffect(() => {
    ref.current?.focus()
  }, [])

  const insert = (c) => {
    const el = ref.current
    if (!el || disabled) return
    el.setRangeText(c, el.selectionStart, el.selectionEnd, 'end')
    setValue(el.value)
    el.focus()
  }

  const submit = (e) => {
    e.preventDefault()
    if (disabled || !value.trim()) return
    onSubmit(value)
  }

  return (
    <>
      <form className="typ" onSubmit={submit}>
        <input
          ref={ref}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          lang="es"
          aria-label="つづり"
        />
        <button disabled={disabled}>答える</button>
      </form>
      <div className="acc">
        {ACCENTS.map((c) => (
          <button key={c} type="button" disabled={disabled} onClick={() => insert(c)}>
            {c}
          </button>
        ))}
      </div>
    </>
  )
}
