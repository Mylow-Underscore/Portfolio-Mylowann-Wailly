const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char])
}

/** Extrait un champ texte du FormData, borné pour limiter la taille des e-mails. */
export function textField(
  data: Record<string, FormDataEntryValue>,
  key: string,
  maxLength: number
): string {
  const value = data[key]
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}
