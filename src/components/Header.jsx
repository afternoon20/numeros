export default function Header({ onHome, onExplain, look, onLookChange }) {
  const isMx = look === 'mx'
  return (
    <header>
      <div className="hd">
        <button className="logo" onClick={onHome}>
          Números<small>0〜10000</small>
        </button>
        <nav>
          <button onClick={onExplain}>解説</button>
        </nav>
        <button
          className="look"
          role="switch"
          aria-checked={isMx}
          aria-label="メキシコ風のデザインにする"
          title={isMx ? 'メキシコ風' : 'スペイン風'}
          onClick={() => onLookChange(isMx ? 'es' : 'mx')}
        >
          <span aria-hidden="true">🇪🇸</span>
          <i aria-hidden="true" />
          <span aria-hidden="true">🇲🇽</span>
        </button>
      </div>
    </header>
  )
}
