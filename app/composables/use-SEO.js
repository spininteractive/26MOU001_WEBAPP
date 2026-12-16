// SEO à partir des données Yoast (yoast_head_json) renvoyées par WordPress
export function useSEO(seo) {
  if (!seo) return

  const config = useRuntimeConfig()
  const toFront = url =>
    url?.replace(config.public.apiUrl, config.public.baseUrl) ?? ''

  useHead({
    title: seo.title,
    meta: [
      {
        name: 'robots',
        content: seo.robots ? Object.values(seo.robots).join(', ') : '',
      },
      { name: 'description', content: seo.description || '' },
      { property: 'og:locale', content: seo.og_locale },
      { property: 'og:type', content: seo.og_type },
      { property: 'og:title', content: seo.og_title },
      { property: 'og:description', content: seo.og_description || '' },
      { property: 'og:url', content: toFront(seo.og_url) },
      { property: 'og:site_name', content: seo.og_site_name },
      { property: 'og:image', content: seo.og_image?.[0]?.url || '' },
      { name: 'twitter:card', content: seo.twitter_card },
    ],
    link: seo.canonical
      ? [{ rel: 'canonical', href: toFront(seo.canonical) }]
      : [],
    htmlAttrs: {
      lang: 'fr',
    },
    script: seo.schema
      ? [{ type: 'application/ld+json', innerHTML: JSON.stringify(seo.schema) }]
      : [],
  })
}
