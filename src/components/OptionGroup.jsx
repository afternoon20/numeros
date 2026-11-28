// 設定画面のボタン群（1つだけ選べる）
export default function OptionGroup({ options, value, onChange }) {
  return (
    <div className="grp">
      {options.map((o) => (
        <button key={o.value} className="opt" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          <b>{o.title}</b>
          {o.sub && <span>{o.sub}</span>}
        </button>
      ))}
    </div>
  )
}
