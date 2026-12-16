/**
 * Vérifie si l'url du lien est contenu dans l'url dans la page
 * @param {object|null} to
 * @param {object} to.value
 * @returns {string|boolean}
 */
const defineLinkActive = to => {
  const route = useRoute()
  if (!to.value) return false
  return route.path.includes(to?.value?.path)
}

/**
 * Vérifie si le lien est actif
 * @param {object|null} to
 * @param {object} to.value
 * @returns {object}
 */
export function useSILinkActive(to) {
  return computed(() => defineLinkActive(to))
}
