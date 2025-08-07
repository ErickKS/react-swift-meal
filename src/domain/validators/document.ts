export function isValidDocument(document: string): boolean {
  const cleaned = document.replace(/\D/g, '')

  if (cleaned.length !== 11 || /^(\d)\1{10}$/.test(cleaned)) return false

  const calcCheckDigit = (base: string, factor: number) => {
    let sum = 0
    for (let i = 0; i < base.length; i++) {
      sum += parseInt(base[i]) * (factor - i)
    }
    const rest = sum % 11
    return rest < 2 ? 0 : 11 - rest
  }

  const base = cleaned.slice(0, 9)
  const digit1 = calcCheckDigit(base, 10)
  const digit2 = calcCheckDigit(base + digit1, 11)

  return cleaned === base + digit1.toString() + digit2.toString()
}
