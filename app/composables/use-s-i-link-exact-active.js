/**
 * Vérifie si l'url du lien est exactement l'url de la page
 * @param {object|null} to
 * @param {object|null} to.value
 * @returns {string|boolean}
 */
const defineLinkExactActive = to => {
  const route = useRoute()
  if (!to.value) return false
  return to?.value?.path === route.path
}

/**
 * Vérifie si le lien est actif
 * @param {object|null} to
 * @param {object|null} to.value
 * @returns {object}
 */
export function useSILinkExactActive(to) {
  return computed(() => defineLinkExactActive(to))
}
