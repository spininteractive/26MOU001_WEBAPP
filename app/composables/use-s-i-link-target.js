/**
 * Défini la target du lien
 * @param {object} isExternal
 * @param {boolean} isExternal.value
 * @param {object} target
 * @param {string} target.value
 * @returns {string}
 */
const defineLinkTarget = (isExternal, target) => {
  if (isExternal.value && !target.value) return '_blank'
  return target.value
}

/**
 * Défini la target du lien
 * @param {object} isExternal
 * @param {boolean} isExternal.value
 * @param {object} target
 * @param {string} target.value
 * @returns {object}
 */
export function useSILinkTarget(isExternal = {}, target = {}) {
  return computed(() => defineLinkTarget(isExternal, target))
}
