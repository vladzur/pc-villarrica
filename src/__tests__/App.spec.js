import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import { createVuetify } from 'vuetify'

import App from '@/App.vue'
import { PARTY_CELLS, SERVEL_MILITANCY_URL } from '@/config/party'
import { routes } from '@/router/routes'

const mountApp = async (path) => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes
  })

  await router.push(path)
  await router.isReady()

  return mount(App, {
    global: {
      plugins: [createVuetify(), router]
    }
  })
}

describe('App', () => {
  it('renders the home view, both party cells and the militancy link', async () => {
    const wrapper = await mountApp('/')
    const servelLink = wrapper
      .findAll('a')
      .find((link) => link.attributes('href') === SERVEL_MILITANCY_URL)

    expect(wrapper.text()).toContain('Partido Comunista de Chile')
    expect(wrapper.text()).toContain(PARTY_CELLS.historical)
    expect(wrapper.text()).toContain(PARTY_CELLS.active)
    expect(wrapper.text()).toContain('Inicio')
    expect(wrapper.text()).toContain('Noticias')
    expect(wrapper.text()).toContain('Quienes somos')
    expect(servelLink).toBeTruthy()
    expect(servelLink.attributes('rel')).toBe('noopener noreferrer')
  })

  it('renders both party cells and the militancy card on the about view', async () => {
    const wrapper = await mountApp('/about')

    expect(wrapper.text()).toContain('Acerca de nosotros')
    expect(wrapper.text()).toContain(PARTY_CELLS.historical)
    expect(wrapper.text()).toContain(PARTY_CELLS.active)
    expect(wrapper.text()).toContain('Militancia')
  })
})
