import { describe, expect, it } from 'vitest'
import { escapeHtml, textField } from './escapeHtml'

describe('escapeHtml', () => {
  it('escapes HTML special characters', () => {
    expect(escapeHtml(`<img src="x" onerror='alert(1)'> & co`)).toBe(
      '&lt;img src=&quot;x&quot; onerror=&#39;alert(1)&#39;&gt; &amp; co'
    )
  })

  it('leaves plain text unchanged', () => {
    expect(escapeHtml('Bonjour, un projet web ?')).toBe('Bonjour, un projet web ?')
  })
})

describe('textField', () => {
  it('returns an empty string for missing or non-text entries', () => {
    const data = { file: new File(['x'], 'x.txt') }
    expect(textField(data, 'missing', 10)).toBe('')
    expect(textField(data, 'file', 10)).toBe('')
  })

  it('trims and truncates text values', () => {
    expect(textField({ message: '  abcdefgh  ' }, 'message', 5)).toBe('abcde')
  })
})
