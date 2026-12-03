import { afterEach, describe, expect, it, vi } from 'vitest'

import { fetchNews, normalizeNewsItem } from '@/services/newsService'

const responseWith = (items, { ok = true, status = 200 } = {}) => ({
  ok,
  status,
  json: async () => ({ items })
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('normalizeNewsItem', () => {
  it('normalizes fields and sanitizes the description', () => {
    const item = normalizeNewsItem({
      title: '  Noticia de prueba  ',
      pubDate: '2026-12-03 10:00:00',
      link: 'https://example.com/nota',
      guid: 'guid-1',
      description: '<p>Contenido</p><script>alert(1)</script>'
    })

    expect(item).toMatchObject({
      guid: 'guid-1',
      title: 'Noticia de prueba',
      pubDate: '2026-12-03 10:00:00',
      link: 'https://example.com/nota'
    })
    expect(item.description).toContain('<p>Contenido</p>')
    expect(item.description).not.toContain('<script')
  })

  it('drops unsafe links but keeps the item', () => {
    const item = normalizeNewsItem({
      title: 'Noticia',
      link: 'javascript:alert(1)'
    })

    expect(item.link).toBe('')
    expect(item.title).toBe('Noticia')
  })
})

describe('fetchNews', () => {
  it('returns normalized items from the API', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        responseWith([
          {
            title: 'Noticia',
            link: 'https://example.com/nota',
            description: '<p>Texto</p>'
          }
        ])
      )
    )

    const news = await fetchNews()

    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('api.rss2json.com'),
      expect.objectContaining({ signal: undefined })
    )
    expect(news).toHaveLength(1)
    expect(news[0].title).toBe('Noticia')
  })

  it('throws when the API responds with an error status', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(responseWith([], { ok: false, status: 503 })))

    await expect(fetchNews()).rejects.toThrow('503')
  })

  it('throws when the payload has no items array', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({ items: null })
      })
    )

    await expect(fetchNews()).rejects.toThrow('inválido')
  })

  it('filters out items without a title', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(responseWith([{ title: '   ' }, { title: 'Válida' }]))
    )

    const news = await fetchNews()

    expect(news).toHaveLength(1)
    expect(news[0].title).toBe('Válida')
  })
})
