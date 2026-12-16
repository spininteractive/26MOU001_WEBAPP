/**
 * Vérifie si le lien est une ancre
 * @param {object|null} to
 * @param {object} to.value
 * @returns {object}
 */
export function useSILinkAnchor(to) {
  return computed(() => !!to?.value?.hash)
}
