// 設定画面のボタン群（1つだけ選べる）。wide にすると1つのボタンの幅を広めにとる
export default function OptionGroup({ options, value, onChange, wide = false }) {
  return (
    <div className={'grp' + (wide ? ' wide' : '')}>
      {options.map((o) => (
        <button key={o.value} className="opt" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          <b>{o.title}</b>
          {o.sub && <span>{o.sub}</span>}
        </button>
      ))}
    </div>
  )
}
