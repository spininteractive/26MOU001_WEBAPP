// Plugin gardant en mémoire la route base pour la récupération des routes de l'api et de leurs types
export default defineNuxtPlugin(async () => {
  const config = useRuntimeConfig()
  const baseUrl = `${config.public.apiUrl}/wp-json/custom/v1/base`

  // useState garde la valeur mémorisée entre les appels
  const baseData = useState('wp-base', () => null)

  // Si déjà chargé, on ne refait pas l'appel
  if (!baseData.value) {
    const { data, error } = await useFetch(baseUrl)

    if (error.value) {
      console.error('Erreur de récupération des slugs depuis WP', error.value)
    } else {
      baseData.value = data.value
    }
  }
})
