import { describe, expect, it } from 'vitest'

import { sanitizeHtml, sanitizeUrl } from '@/utils/sanitize'

describe('sanitizeHtml', () => {
  it('removes scripts and event handlers', () => {
    const dirty =
      '<p onclick="alert(1)">ok</p><script>alert(2)</script><img src="x" onerror="alert(3)" />'

    const clean = sanitizeHtml(dirty)

    expect(clean).not.toContain('<script')
    expect(clean).not.toContain('onerror')
    expect(clean).not.toContain('onclick')
  })

  it('keeps allowed markup and hardens external links', () => {
    const clean = sanitizeHtml(
      '<p><strong>Hola</strong> <a href="https://example.com/nota">ver</a></p>'
    )

    expect(clean).toContain('<strong>Hola</strong>')
    expect(clean).toContain('target="_blank"')
    expect(clean).toContain('rel="noopener noreferrer"')
  })

  it('drops javascript URLs inside links', () => {
    const clean = sanitizeHtml('<a href="javascript:alert(1)">malicioso</a>')

    expect(clean).not.toContain('javascript:')
    expect(clean).toContain('malicioso')
  })
})

describe('sanitizeUrl', () => {
  it.each([
    ['https://example.com/nota', 'https://example.com/nota'],
    ['http://example.com/nota', 'http://example.com/nota']
  ])('accepts %s', (input, expected) => {
    expect(sanitizeUrl(input)).toBe(expected)
  })

  it.each([
    'javascript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'ftp://example.com',
    '/relativa'
  ])('rejects %s', (input) => {
    expect(sanitizeUrl(input)).toBe('')
  })

  it('returns an empty string for missing values', () => {
    expect(sanitizeUrl(undefined)).toBe('')
    expect(sanitizeUrl('')).toBe('')
  })
})
