import OptionGroup from './OptionGroup.jsx'
import { STAGES } from '../lib/stages.js'
import { useVoiceNote } from '../hooks/useVoiceNote.js'

const MODE_OPTIONS = [
  { value: 'es', title: '数字→スペイン語', sub: '347 → trescientos…' },
  { value: 'num', title: 'スペイン語→数字', sub: 'つづりを見て数字を選ぶ' },
  { value: 'listen', title: '聞き取り', sub: '音声を聞いて数字を選ぶ' },
]
const INPUT_OPTIONS = [
  { value: 'choice', title: '選択', sub: '4つから選ぶ' },
  { value: 'type', title: '入力', sub: 'つづりを入力する' },
]
const STAGE_OPTIONS = STAGES.map((s) => ({ value: s.id, title: s.optionLabel ?? s.label }))
const REGION_OPTIONS = [
  { value: 'es', title: 'スペイン', sub: 'es-ES' },
  { value: 'latam', title: '中南米', sub: 'es-MX など' },
]

export default function SettingsScreen({ settings, onChange, onStart }) {
  const voiceNote = useVoiceNote(settings.region)
  const set = (key) => (value) => onChange({ ...settings, [key]: value })

  return (
    <main>
      <h1>
        <span className="nb">スペイン語の</span>
        <span className="nb">数字を練習する</span>
      </h1>
      <p className="lead">モードと範囲を選んで始めてください。1回10問です。</p>

      <h3>モード</h3>
      <OptionGroup options={MODE_OPTIONS} value={settings.mode} onChange={set('mode')} wide />

      {settings.mode === 'es' && (
        <>
          <h3>答え方</h3>
          <OptionGroup options={INPUT_OPTIONS} value={settings.input} onChange={set('input')} />
        </>
      )}

      <h3>範囲</h3>
      <OptionGroup options={STAGE_OPTIONS} value={settings.stage} onChange={set('stage')} />

      <h3>読み上げ音声</h3>
      <OptionGroup options={REGION_OPTIONS} value={settings.region} onChange={set('region')} />
      <p className="note">{voiceNote}</p>

      <button className="go" onClick={onStart}>
        始める
      </button>
    </main>
  )
}
