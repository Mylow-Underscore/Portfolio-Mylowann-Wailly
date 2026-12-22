/** Calcule le prochain code à partir du plus grand suffixe numérique existant. */
export function nextClientCode(prefix: string, existingCodes: string[]): string {
  const lastNumber = existingCodes.reduce((max, code) => {
    const match = code.match(/\d+$/)
    return match ? Math.max(max, parseInt(match[0], 10)) : max
  }, 0)

  return `${prefix}${(lastNumber + 1).toString().padStart(3, '0')}`
}
