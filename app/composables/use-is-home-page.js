export function useIsHomePage() {
  const route = useRoute()

  const isHome = computed(() => {
    const { path, name, params } = route

    // Pour savoir si on est sur l'accueil
    return (
      path === '/' ||
      name === 'index' ||
      (params.slug !== undefined && (params.slug === '' || params.slug === '/'))
    )
  })

  return isHome
}
