// 4択の選択肢を作る
import { toSpanish, stripAccents } from './spanish.js'
import { randInt, shuffle } from './random.js'

// 取り違えやすい数字（6と7の入れ替え、1けた違い、隣のけたの入れ替え、16と60のような組み合わせなど）
export function confusableNumbers(n) {
  const set = new Set()
  const d = String(n).split('')
  d.forEach((c, i) => {
    if (c === '6' || c === '7') {
      const e = d.slice()
      e[i] = c === '6' ? '7' : '6'
      set.add(+e.join(''))
    }
    for (const k of [1, -1]) {
      const v = +c + k
      if (v >= 0 && v <= 9 && !(i === 0 && v === 0 && d.length > 1)) {
        const e = d.slice()
        e[i] = String(v)
        set.add(+e.join(''))
      }
    }
    if (i < d.length - 1 && d[i] !== d[i + 1]) {
      const e = d.slice()
      ;[e[i], e[i + 1]] = [e[i + 1], e[i]]
      if (!(e[0] === '0' && e.length > 1)) set.add(+e.join(''))
    }
  })
  if (n >= 13 && n <= 19) set.add((n - 10) * 10)
  if (n >= 30 && n <= 90 && n % 10 === 0) set.add(n / 10 + 10)
  if (n >= 2 && n <= 9) set.add(n + 10)
  if (n > 0 && n * 10 <= 10000) set.add(n * 10)
  if (n > 0 && n % 10 === 0) set.add(n / 10)
  set.delete(n)
  return [...set].filter((v) => v >= 0 && v <= 10000)
}

// 学習者が間違えやすいつづり
export function wrongSpellings(n) {
  const c = toSpanish(n)
  const out = new Set()
  const rep = (re, to) => {
    const v = c.replace(re, to)
    if (v !== c) out.add(v)
  }
  rep(/quinientos/, 'cincocientos')
  rep(/setecientos/, 'sietecientos')
  rep(/novecientos/, 'nuevecientos')
  rep(/\b(dos|tres|cuatro|seis|ocho)cientos/, '$1 cientos')
  if (c === 'cien') out.add('ciento')
  rep(/ cien$/, ' ciento')
  rep(/ciento /, 'cien ')
  rep(/(cientos|ciento) (\S)/, '$1 y $2')
  rep(/\bdieci/, 'diesi')
  rep(/veinti/, 'venti')
  const teens = { once: 'dieciuno', doce: 'diecidós', trece: 'diecitrés', catorce: 'diecicuatro', quince: 'diecicinco' }
  rep(/\b(once|doce|trece|catorce|quince)\b/, (m) => teens[m])
  rep(/(treint|cuarent|cincuent|sesent|setent|ochent|novent)a y (\S+)/, '$1i$2')
  if (n >= 1000 && n < 2000) out.add('un ' + c)
  rep(/ mil/, ' miles')
  return [...out].filter((v) => stripAccents(v) !== stripAccents(c))
}

// 数字の選択肢（スペイン語→数字、聞き取り）
export function numberChoices(n, stage) {
  const out = [n]
  const inRange = (v) => v >= stage.min && v <= stage.max
  for (const v of shuffle(confusableNumbers(n).filter(inRange))) {
    if (out.length >= 4) break
    if (!out.includes(v)) out.push(v)
  }
  let guard = 0
  while (out.length < 4 && guard++ < 200) {
    const v = randInt(stage.min, stage.max)
    if (!out.includes(v)) out.push(v)
  }
  return shuffle(out).map((v) => ({ value: v, text: String(v) }))
}

// つづりの選択肢（数字→スペイン語）
export function spellingChoices(n, stage) {
  const correct = toSpanish(n)
  const out = [correct]
  const has = (t) => out.some((x) => stripAccents(x) === stripAccents(t))
  for (const w of shuffle(wrongSpellings(n)).slice(0, 2)) if (!has(w)) out.push(w)
  const inRange = (v) => v >= stage.min && v <= stage.max
  for (const v of shuffle(confusableNumbers(n).filter(inRange))) {
    if (out.length >= 4) break
    const t = toSpanish(v)
    if (!has(t)) out.push(t)
  }
  let guard = 0
  while (out.length < 4 && guard++ < 200) {
    const t = toSpanish(randInt(stage.min, stage.max))
    if (!has(t)) out.push(t)
  }
  return shuffle(out).map((t) => ({ value: t, text: t }))
}
