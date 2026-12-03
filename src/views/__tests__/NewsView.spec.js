import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { createVuetify } from 'vuetify'

import { useNews } from '@/composables/useNews'
import NewsView from '@/views/NewsView.vue'

vi.mock('@/composables/useNews', () => ({
  useNews: vi.fn()
}))

const mountView = () =>
  mount(NewsView, {
    global: {
      plugins: [createVuetify()]
    }
  })

describe('NewsView', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders sanitized news cards with safe links', () => {
    useNews.mockReturnValue({
      news: ref([
        {
          guid: '1',
          title: 'Noticia',
          pubDate: '2026-12-03',
          description: '<p>Texto seguro</p>',
          link: 'https://example.com/nota'
        }
      ]),
      isLoading: ref(false),
      error: ref(''),
      load: vi.fn()
    })

    const wrapper = mountView()
    const link = wrapper.get('a')

    expect(wrapper.text()).toContain('Noticia')
    expect(wrapper.text()).toContain('Texto seguro')
    expect(link.attributes('href')).toBe('https://example.com/nota')
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toBe('noopener noreferrer')
  })

  it('shows the error and calls load when retrying', async () => {
    const load = vi.fn()
    useNews.mockReturnValue({
      news: ref([]),
      isLoading: ref(false),
      error: ref('No fue posible cargar las noticias. Intenta nuevamente.'),
      load
    })

    const wrapper = mountView()

    expect(wrapper.text()).toContain('No fue posible cargar')
    await wrapper.get('button').trigger('click')
    expect(load).toHaveBeenCalledTimes(1)
  })

  it('shows an informational message when there are no news items', () => {
    useNews.mockReturnValue({
      news: ref([]),
      isLoading: ref(false),
      error: ref(''),
      load: vi.fn()
    })

    const wrapper = mountView()

    expect(wrapper.text()).toContain('No hay noticias disponibles')
  })
})
