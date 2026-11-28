import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import SettingsScreen from './components/SettingsScreen.jsx'
import QuizScreen from './components/QuizScreen.jsx'
import ResultScreen from './components/ResultScreen.jsx'
import ExplainModal from './components/ExplainModal.jsx'
import { createQuiz } from './lib/quiz.js'
import { toSpanish } from './lib/spanish.js'
import { speak } from './lib/speech.js'
import { useHash } from './hooks/useHash.js'
import { useLook } from './hooks/useLook.js'

const DEFAULT_SETTINGS = { mode: 'es', input: 'choice', stage: 1, region: 'es' }

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [quiz, setQuiz] = useState(null)
  // 表示中の画面（解説はこの上にモーダルで重ねる）
  const [practiceView, setPracticeView] = useState('home') // 'home' | 'quiz' | 'result'
  const [hash, navigate] = useHash()
  const [look, setLook] = useLook()

  const isExplain = hash.startsWith('explain')
  const section = hash.match(/^explain-(\d)$/)?.[1] ?? null

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [practiceView])

  // Escキーで閉じたときにも呼ばれるので、解説を開いているときだけURLを戻す
  const closeExplain = () => {
    if (isExplain) navigate('practice', { replace: true })
  }

  const play = (text, slow = false) => speak(text, settings.region, slow)

  // 聞き取りモードでは、ボタンを押した処理の中で読み上げを始める
  const speakIfListening = (q, i) => {
    if (q.mode === 'listen') play(toSpanish(q.items[i].n))
  }

  const start = () => {
    const q = createQuiz(settings)
    setQuiz(q)
    setPracticeView('quiz')
    speakIfListening(q, 0)
  }

  const answer = (result) => {
    setQuiz((q) => ({
      ...q,
      items: q.items.map((it, k) => (k === q.index ? { ...it, result } : it)),
    }))
  }

  const next = () => {
    if (quiz.index === quiz.items.length - 1) {
      setPracticeView('result')
      return
    }
    const i = quiz.index + 1
    setQuiz({ ...quiz, index: i })
    speakIfListening(quiz, i)
  }

  const backHome = () => {
    setQuiz(null)
    setPracticeView('home')
  }

  // タイトルを押したら、解説も閉じて設定画面に戻る
  const goHome = () => {
    backHome()
    if (isExplain) navigate('practice', { replace: true })
  }

  return (
    <>
      <Header onHome={goHome} onExplain={() => navigate('explain')} look={look} onLookChange={setLook} />
      {practiceView === 'quiz' && quiz ? (
        <QuizScreen
          quiz={quiz}
          play={play}
          onAnswer={answer}
          onNext={next}
          onExplain={(stageId) => navigate('explain-' + stageId)}
        />
      ) : practiceView === 'result' && quiz ? (
        <ResultScreen quiz={quiz} onAgain={start} onHome={backHome} />
      ) : (
        <SettingsScreen settings={settings} onChange={setSettings} onStart={start} />
      )}
      <ExplainModal open={isExplain} section={section} play={play} onClose={closeExplain} />
    </>
  )
}
