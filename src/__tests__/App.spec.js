import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import { createVuetify } from 'vuetify'

import App from '@/App.vue'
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
  it('renders the home view and the main navigation', async () => {
    const wrapper = await mountApp('/')

    expect(wrapper.text()).toContain('Partido Comunista de Chile')
    expect(wrapper.text()).toContain('Inicio')
    expect(wrapper.text()).toContain('Noticias')
    expect(wrapper.text()).toContain('Quienes somos')
  })

  it('renders the about view when navigating to /about', async () => {
    const wrapper = await mountApp('/about')

    expect(wrapper.text()).toContain('Acerca de nosotros')
  })
})
