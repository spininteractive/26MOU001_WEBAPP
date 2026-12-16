/**
 * Défini les paramètres du to dans le NuxtLink
 * @param {object} path
 * @param {string} path.value
 * @param {object} name
 * @param {string} name.value
 * @param {object} params
 * @param {object} params.value
 * @returns {object|null}
 */
const defineLinkTo = (path, name, params) => {
  // Vérifie si le lien est défini
  const isPathDefine = path?.value && path.value !== '#'
  // Si le lien n'est pas défini et n'a pas de nom
  if (!isPathDefine && !name.value) return null
  // Si le lien est défini
  if (isPathDefine) {
    // Si le lien n'a pas un #
    if (!path.value.includes('#')) return { path: path.value }
    // Séparer mon path en 2 à partir de mon #
    const [basePath, anchor] = path.value.split('#')
    return { path: basePath, hash: `#${anchor}` }
  }
  return { name: name?.value, params: params?.value }
}

/**
 * Défini les paramètres du "to" dans le NuxtLink
 * @param {object} path
 * @param {string} path.value
 * @param {object} name
 * @param {string} name.value
 * @param {object} isExternal
 * @param {boolean} isExternal.value
 * @param {object} params
 * @param {object} params.value
 * @returns {object}
 */
export function useSILinkTo(path, name, isExternal = {}, params = {}) {
  return computed(() => {
    // Si il n'y a ni path, ni name, on ne retourne aucune valeur
    if (!path.value && !name.value) return null
    // Si c'est un lien externe, on retourne le lien directement
    if (isExternal.value) return path
    // Sinon, on le fait passer dans le router
    const router = useRouter()
    const to = defineLinkTo(path, name, params)
    if (!to) return null
    return router.resolve(to)
  })
}
