// 数字をスペイン語のつづりに変換する（0〜10000、男性形・単独形）

const UNITS = [
  'cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve',
  'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve',
  'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve',
]
const TENS = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa']
export const HUNDREDS = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos']

export function below100(n) {
  if (n < 30) return UNITS[n]
  const t = Math.floor(n / 10)
  const u = n % 10
  return TENS[t] + (u ? ' y ' + UNITS[u] : '')
}

export function below1000(n) {
  if (n < 100) return below100(n)
  if (n === 100) return 'cien'
  const h = Math.floor(n / 100)
  const r = n % 100
  return HUNDREDS[h] + (r ? ' ' + below100(r) : '')
}

export function toSpanish(n) {
  if (n < 1000) return below1000(n)
  const k = Math.floor(n / 1000)
  const r = n % 1000
  return (k === 1 ? 'mil' : below100(k) + ' mil') + (r ? ' ' + below1000(r) : '')
}

// 「千の位」「百の位」「残りの2けた」に分ける（解説の組み立て表示用）
export function splitParts(n) {
  const out = []
  const k = Math.floor(n / 1000)
  const h = Math.floor((n % 1000) / 100)
  const r = n % 100
  if (k) out.push([k * 1000, k === 1 ? 'mil' : below100(k) + ' mil'])
  if (h) out.push([h * 100, h === 1 && r === 0 ? 'cien' : HUNDREDS[h]])
  if (r || !out.length) out.push([r, below100(r)])
  return out
}

// アクセント記号を外す
export const stripAccents = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '')

// 入力の前後の空白・連続する空白・大文字小文字をそろえる
export const normalizeAnswer = (s) => s.trim().toLowerCase().replace(/\s+/g, ' ')
