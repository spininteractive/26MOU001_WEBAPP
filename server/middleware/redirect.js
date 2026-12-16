import redirects from '../utils/redirects'

export default defineEventHandler(event => {
  let path = decodeURIComponent(getRequestURL(event).pathname)

  // Vérifier les redirections
  for (const { from, to, statusCode } of redirects) {
    const regex = new RegExp(from, 'u')

    if (regex.test(path)) {
      // Éviter les boucles de redirection
      if (to !== path && to !== `${path}/` && path !== `${to}/`) {
        return sendRedirect(event, to, statusCode || 301)
      }
    }
  }

  // Si on arrive ici, aucune redirection n'a été effectuée
  return
})
