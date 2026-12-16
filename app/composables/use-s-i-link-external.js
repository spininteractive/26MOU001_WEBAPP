/**
 * Vérifie si le lien est externe au site
 * @param {object} path
 * @param {string} path.value
 * @returns {string|boolean}
 */
const defineLinkExternal = path => {
  const config = useRuntimeConfig()
  const url = config.public.baseUrl
  // Si il n'y a pas de lien, on retourne sa valeur
  if (!path.value) return path.value
  // Si le lien commence par le l'url interne du site
  if (path.value.startsWith(url)) return false
  // Si le lien commence par javascript ou http
  return path.value.startsWith('javascript') || path.value.startsWith('http')
}

/**
 * Vérifie si le lien est externe au site
 * @param {object} path
 * @param {string} path.value
 * @param {object} name
 * @param {string} name.value
 * @returns {object}
 */
export function useSILinkExternal(path, name) {
  return computed(() => {
    if (name?.value) return false
    return defineLinkExternal(path)
  })
}
