// Permet de savoir si on est en haut de la page
export function useIsAtTop(threshold = 0) {
  const isAtTop = ref(true)

  const checkScroll = () => {
    isAtTop.value = window.scrollY <= threshold
  }

  onMounted(() => {
    checkScroll()
    window.addEventListener('scroll', checkScroll, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', checkScroll)
  })

  return isAtTop
}
