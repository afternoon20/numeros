export const STAGES = [
  { id: 1, label: '0〜15', min: 0, max: 15 },
  { id: 2, label: '16〜29', min: 16, max: 29 },
  { id: 3, label: '30〜99', min: 30, max: 99 },
  { id: 4, label: '100〜999', min: 100, max: 999 },
  { id: 5, label: '1000〜10000', min: 1000, max: 10000 },
  // optionLabel は設定画面のボタン用（\n で改行）
  { id: 6, label: '総合（0〜10000）', optionLabel: '総合\n(0〜10000)', min: 0, max: 10000 },
]

export const stageOf = (n) => (n <= 15 ? 1 : n <= 29 ? 2 : n <= 99 ? 3 : n <= 999 ? 4 : 5)

export const MODES = {
  es: '数字→スペイン語',
  num: 'スペイン語→数字',
  listen: '聞き取り',
}

export const QUESTION_COUNT = 10
