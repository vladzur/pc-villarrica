import DOMPurify from 'dompurify'

const ALLOWED_TAGS = [
  'p',
  'br',
  'strong',
  'b',
  'em',
  'i',
  'ul',
  'ol',
  'li',
  'a',
  'img',
  'blockquote',
  'h2',
  'h3',
  'h4'
]

const ALLOWED_ATTR = ['href', 'src', 'alt', 'title', 'width', 'height']

// Los enlaces del RSS deben abrirse en otra pestaña sin exponer la ventana de origen.
DOMPurify.addHook('afterSanitizeAttributes', (node) => {
  if (node.tagName === 'A') {
    node.setAttribute('target', '_blank')
    node.setAttribute('rel', 'noopener noreferrer')
  }
})

/**
 * Limpia HTML no confiable proveniente del feed RSS.
 * @param {unknown} html Contenido a sanitizar.
 * @returns {string} HTML seguro para renderizar con v-html.
 */
export function sanitizeHtml(html) {
  if (typeof html !== 'string') {
    return ''
  }

  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    FORBID_TAGS: ['style', 'script', 'iframe', 'object', 'embed', 'form', 'input', 'button'],
    FORBID_ATTR: ['style']
  })
}

/**
 * Acepta solo URLs absolutas con protocolo http o https.
 * @param {unknown} value URL a validar.
 * @returns {string} URL normalizada o cadena vacía si no es segura.
 */
export function sanitizeUrl(value) {
  if (typeof value !== 'string' || value.trim() === '') {
    return ''
  }

  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : ''
  } catch {
    return ''
  }
}
