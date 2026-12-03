import { onMounted, onUnmounted, ref } from 'vue'

import { fetchNews } from '@/services/newsService'

const ERROR_MESSAGE = 'No fue posible cargar las noticias. Intenta nuevamente.'

/**
 * Gestiona el ciclo de vida de la carga de noticias.
 * @returns {{ news: import('vue').Ref<Array<object>>, isLoading: import('vue').Ref<boolean>, error: import('vue').Ref<string>, load: () => Promise<void> }}
 */
export function useNews() {
  const news = ref([])
  const isLoading = ref(false)
  const error = ref('')
  let activeController = null

  async function load() {
    // Cancela una carga anterior para evitar respuestas fuera de orden.
    activeController?.abort()
    const controller = new AbortController()
    activeController = controller
    isLoading.value = true
    error.value = ''

    try {
      news.value = await fetchNews({ signal: controller.signal })
    } catch (cause) {
      if (cause?.name !== 'AbortError') {
        error.value = ERROR_MESSAGE
      }
    } finally {
      if (activeController === controller) {
        isLoading.value = false
      }
    }
  }

  onMounted(load)
  onUnmounted(() => activeController?.abort())

  return { news, isLoading, error, load }
}
