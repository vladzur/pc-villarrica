import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createVuetify } from 'vuetify'

import FooterComponent from '@/components/FooterComponent.vue'

describe('FooterComponent', () => {
  it('renders safe external social links', () => {
    const wrapper = mount(FooterComponent, {
      global: {
        plugins: [createVuetify()]
      }
    })

    const links = wrapper.findAll('a')

    expect(links).toHaveLength(3)
    for (const link of links) {
      expect(link.attributes('target')).toBe('_blank')
      expect(link.attributes('rel')).toBe('noopener noreferrer')
      expect(link.attributes('aria-label')).toBeTruthy()
    }
  })
})
