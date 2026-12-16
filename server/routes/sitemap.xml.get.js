// Création d'un sitemap
export default defineEventHandler(async event => {
  try {
    const config = useRuntimeConfig()

    // Basic auth du BO (test / preprod), si renseigné
    const headers = config.wpUser
      ? {
          Authorization:
            'Basic ' +
            Buffer.from(`${config.wpUser}:${config.wpPwd}`).toString('base64'),
        }
      : {}

    // Récupérer l'index des sitemaps Yoast
    const wpSitemap = await $fetch(
      `${config.public.apiUrl}/sitemap_index.xml`,
      { headers }
    )

    const regex = /<loc>(.*?)<\/loc>/g
    const sitemaps = []
    let match

    while ((match = regex.exec(wpSitemap)) !== null) {
      sitemaps.push(match[1])
    }

    const allRoutes = new Set()

    for (const sitemapUrl of sitemaps) {
      try {
        const sitemapContent = await $fetch(sitemapUrl, { headers })

        const urlRegex = /<loc>(.*?)<\/loc>/g
        let urlMatch

        while ((urlMatch = urlRegex.exec(sitemapContent)) !== null) {
          const url = urlMatch[1]
          const route = url.replace(config.public.apiUrl.replace(/\/$/, ''), '')
          if (route && route !== '/') {
            allRoutes.add(route)
          }
        }
      } catch (error) {
        console.error(`Erreur sitemap ${sitemapUrl}:`, error.message)
      }
    }

    allRoutes.add('/')

    const routes = Array.from(allRoutes)
    const hostname = config.public.baseUrl.replace(/\/$/, '')

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    route => `  <url>
    <loc>${hostname}${route}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
  )
  .join('\n')}
</urlset>`

    setHeader(event, 'content-type', 'application/xml; charset=utf-8')
    setHeader(event, 'cache-control', 'public, max-age=3600')

    return sitemap
  } catch (error) {
    console.error('Erreur génération sitemap:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Erreur lors de la génération du sitemap',
    })
  }
})
