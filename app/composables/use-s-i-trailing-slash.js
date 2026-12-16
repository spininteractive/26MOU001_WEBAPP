/**
 * Vérifie si le lien se termine par un slash
 * @param {object} path
 * @param {string} path.value
 * @returns {object}
 */
export function useSITrailingSlash(path) {
  return computed(() => path.value.endsWith('/'))
}
