// Savoir la taille de ma fenêtre
export function useWindowSize() {
  const width = ref(0)
  const height = ref(0)

  const updateSize = () => {
    width.value = window.innerWidth
    height.value = window.innerHeight
  }

  onMounted(() => {
    updateSize()
    window.addEventListener('resize', updateSize)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', updateSize)
  })

  const isMobile = computed(() => width.value <= 720)
  const isTablet = computed(() => width.value <= 1100)

  return { width, height, isMobile, isTablet }
}
