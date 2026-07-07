import { onMounted, onUnmounted, ref } from 'vue'

export function useResize(callback: (width: number, height: number) => void) {
  const container = ref<HTMLDivElement | null>(null)

  const handleResize = () => {
    if (container.value) {
      const { clientWidth, clientHeight } = container.value
      callback(clientWidth, clientHeight)
    }
  }

  onMounted(() => {
    handleResize()
    window.addEventListener('resize', handleResize)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
  })

  return { container, handleResize }
}
