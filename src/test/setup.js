import { afterAll, beforeAll } from 'vitest'

// jsdom no implementa APIs de navegador que Vuetify necesita para montar componentes.
class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeAll(() => {
  globalThis.ResizeObserver = ResizeObserverMock
  globalThis.matchMedia = () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {}
  })
  globalThis.scrollTo = () => {}
})

afterAll(() => {
  delete globalThis.ResizeObserver
  delete globalThis.matchMedia
  delete globalThis.scrollTo
})
