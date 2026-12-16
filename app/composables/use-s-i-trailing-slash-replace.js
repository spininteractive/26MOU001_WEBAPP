import { useSITrailingSlash } from '~/composables/use-s-i-trailing-slash.js'

/**
 * Modifie le lien en fonction du souhait d'avoir ou non le slash de fin
 * @param {object} path
 * @param {string} path.value
 * @param {boolean} hasTrailingSlash - Avoir un slash de fin
 * @returns {string}
 */
const replaceTrailingSlash = (path, { hasTrailingSlash = true } = {}) => {
  // Vérifie si le lien se termine par un slash
  const isEndWithSlash = useSITrailingSlash(path)
  // Si le lien se termine par un slash et doit contenir un slash de fin
  if (isEndWithSlash.value && hasTrailingSlash) return path.value
  // Si le lien ne se termine pas par un slash et ne doit pas contenir un slash de fin
  if (!isEndWithSlash.value && !hasTrailingSlash) return path.value
  // Si le lien ne se termine pas par un slash et doit contenir un slash de fin
  if (!isEndWithSlash.value && hasTrailingSlash) return `${path.value}/`
  // On supprime le dernier élément du lien
  return path.value.slice(0, -1)
}

/**
 * Modifie le lien en fonction du souhait d'avoir ou non le slash de fin
 * @param {object} path
 * @param {string} path.value
 * @param {boolean} hasTrailingSlash - Avoir un slash de fin
 * @returns {object}
 */
export function useSITrailingSlashReplace(
  path,
  { hasTrailingSlash = true } = {}
) {
  return computed(() => replaceTrailingSlash(path, { hasTrailingSlash }))
}
