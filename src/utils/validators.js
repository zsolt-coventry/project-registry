export function isPositiveNumber(v) {
  const n = Number(v)
  return !Number.isNaN(n) && isFinite(n) && n > 0
}
