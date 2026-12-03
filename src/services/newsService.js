import { sanitizeHtml, sanitizeUrl } from '@/utils/sanitize'

const NEWS_FEED_URL = 'https://elsiglo.cl/feed/'
const NEWS_API_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(NEWS_FEED_URL)}`

/**
 * Normaliza un ítem del feed para que la vista solo reciba datos seguros.
 * @param {Record<string, unknown>} item Ítem crudo de la API.
 * @returns {{ guid: string, title: string, pubDate: string, description: string, link: string }}
 */
export function normalizeNewsItem(item = {}) {
  const title = typeof item.title === 'string' ? item.title.trim() : ''
  const pubDate = typeof item.pubDate === 'string' ? item.pubDate : ''
  const link = sanitizeUrl(item.link)

  return {
    guid: String(item.guid || link || `${title}-${pubDate}`),
    title,
    pubDate,
    description: sanitizeHtml(item.description),
    link
  }
}

/**
 * Obtiene las noticias desde el feed público y valida la respuesta.
 * @param {{ signal?: AbortSignal }} options Opciones de la petición.
 * @returns {Promise<Array<ReturnType<typeof normalizeNewsItem>>>} Noticias normalizadas.
 */
export async function fetchNews({ signal } = {}) {
  const response = await fetch(NEWS_API_URL, {
    signal,
    headers: {
      Accept: 'application/json'
    }
  })

  if (!response.ok) {
    throw new Error(`La API de noticias respondió con estado ${response.status}`)
  }

  const data = await response.json()

  if (!data || !Array.isArray(data.items)) {
    throw new Error('La API de noticias devolvió un payload inválido')
  }

  return data.items.map(normalizeNewsItem).filter((item) => item.title)
}
