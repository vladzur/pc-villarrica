import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent } from 'vue'

import { useNews } from '@/composables/useNews'
import { fetchNews } from '@/services/newsService'

vi.mock('@/services/newsService', () => ({
  fetchNews: vi.fn()
}))

const Harness = defineComponent({
  setup() {
    return useNews()
  },
  template: `
    <div>
      <span data-test="loading">{{ isLoading }}</span>
      <span data-test="error">{{ error }}</span>
      <span data-test="count">{{ news.length }}</span>
    </div>
  `
})

describe('useNews', () => {
  beforeEach(() => {
    vi.mocked(fetchNews).mockReset()
  })

  it('loads news when mounted', async () => {
    vi.mocked(fetchNews).mockResolvedValue([{ title: 'Noticia' }])

    const wrapper = mount(Harness)
    await flushPromises()

    expect(wrapper.get('[data-test="loading"]').text()).toBe('false')
    expect(wrapper.get('[data-test="error"]').text()).toBe('')
    expect(wrapper.get('[data-test="count"]').text()).toBe('1')
  })

  it('exposes an error when the request fails', async () => {
    vi.mocked(fetchNews).mockRejectedValue(new Error('fallo de red'))

    const wrapper = mount(Harness)
    await flushPromises()

    expect(wrapper.get('[data-test="loading"]').text()).toBe('false')
    expect(wrapper.get('[data-test="error"]').text()).toContain('No fue posible cargar')
  })

  it('clears the error and reloads on retry', async () => {
    vi.mocked(fetchNews)
      .mockRejectedValueOnce(new Error('fallo de red'))
      .mockResolvedValueOnce([{ title: 'Noticia recuperada' }])

    const wrapper = mount(Harness)
    await flushPromises()
    expect(wrapper.get('[data-test="error"]').text()).not.toBe('')

    await wrapper.vm.load()
    await flushPromises()

    expect(wrapper.get('[data-test="error"]').text()).toBe('')
    expect(wrapper.get('[data-test="count"]').text()).toBe('1')
  })
})
