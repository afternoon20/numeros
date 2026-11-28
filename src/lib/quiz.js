// 1回分（10問）の問題を作る
import { STAGES, QUESTION_COUNT } from './stages.js'
import { numberChoices, spellingChoices } from './choices.js'
import { randInt } from './random.js'

export function createQuiz(settings) {
  const stage = STAGES[settings.stage - 1]
  const mode = settings.mode
  const input = mode === 'es' ? settings.input : 'choice'
  const nums = new Set()
  while (nums.size < QUESTION_COUNT) nums.add(randInt(stage.min, stage.max))
  const items = [...nums].map((n) => ({
    n,
    choices: input === 'choice' ? (mode === 'es' ? spellingChoices(n, stage) : numberChoices(n, stage)) : null,
    result: null, // { ok, given, accentOnly, picked }
  }))
  return { stage, mode, input, items, index: 0 }
}
