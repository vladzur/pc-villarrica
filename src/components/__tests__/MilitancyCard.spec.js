import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createVuetify } from 'vuetify'

import MilitancyCard from '@/components/MilitancyCard.vue'
import { SERVEL_MILITANCY_URL } from '@/config/party'

describe('MilitancyCard', () => {
  it('renders the Servel affiliation link with safe external attributes', () => {
    const wrapper = mount(MilitancyCard, {
      global: {
        plugins: [createVuetify()]
      }
    })

    const links = wrapper.findAll('a')

    expect(links).toHaveLength(1)
    expect(links[0].attributes('href')).toBe(SERVEL_MILITANCY_URL)
    expect(links[0].attributes('target')).toBe('_blank')
    expect(links[0].attributes('rel')).toBe('noopener noreferrer')
    expect(links[0].text()).toContain('Inscribirme en el Servel')
    expect(wrapper.text()).toContain('Partido Comunista de Chile')
    expect(wrapper.text()).toContain('ClaveÚnica')
  })
})
