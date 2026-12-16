import { useSITrailingSlashReplace } from '~/composables/use-s-i-trailing-slash-replace.js'

/**
 * Normalise le chemin en le rendant relatif à la racine du site
 * @param {object} path
 * @param {string} path.value
 * @returns {string}
 */
const replaceBaseUrl = path => {
  const config = useRuntimeConfig()
  const url = config.public.baseUrl
  if (!path.value || !path.value.startsWith(url)) return path.value
  const baseLink = useSITrailingSlashReplace(toRef(url))
  return path.value.replace(baseLink.value, '/')
}

/**
 * Normalise le chemin en le rendant relatif à la racine du site
 * @param {object} path
 * @param {string} path.value
 * @returns {object}
 */
export function useSILinkPath(path) {
  return computed(() => replaceBaseUrl(path))
}
