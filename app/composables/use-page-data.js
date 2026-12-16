// Récupération de l'URL de l'API WordPress pour un slug donné
export function usePageDataUrl(slug, forcedType) {
  const config = useRuntimeConfig()
  const baseData = useState('wp-base')
  if (!slug) slug = 'accueil'

  if (!baseData.value) {
    throw createError({
      statusCode: 500,
      message: 'La base WP n’a pas été chargée',
    })
  }

  const found = baseData.value.find(
    entry => entry.slug === slug && (!forcedType || entry.type === forcedType)
  )

  if (!found) {
    throw createError({
      statusCode: 404,
      message: `Aucune correspondance pour le slug "${slug}"`,
    })
  }

  // La page d'accueil peut avoir un autre slug que "accueil" dans WordPress
  const realSlug = found.real_slug ?? slug
  const contentType = found.type
  const contentUrl = `${config.public.apiUrl}/wp-json/wp/v2/${contentType}?slug=${realSlug}&acf_format=standard&_embed`

  return { contentUrl, contentType }
}
