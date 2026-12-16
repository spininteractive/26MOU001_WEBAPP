<script setup>
  // Récupération du slug depuis la route
  const route = useRoute()
  const slug = route?.params?.slug
  const slugArray = (Array.isArray(slug) ? slug : [slug]).filter(Boolean)

  // On définit le slug : le dernier segment de l'URL
  const _slug = slugArray[0] === 'search' ? '' : (slugArray.at(-1) ?? '')

  // On récupère le segment qui correspond au type (ex: /produit/xxx)
  const routeType = slugArray.length > 1 ? slugArray[0] : null

  // Conversion via la table de correspondance
  const mappedType = routeType ? typeMapping[routeType] : null

  // Récupération du contenu de la page
  const { contentUrl } = usePageDataUrl(_slug, mappedType)

  const { data } = await useAsyncData(`page-${_slug || 'accueil'}`, () =>
    $fetch(contentUrl)
  )
  const content = data.value?.[0]

  if (!content) {
    throw createError({ statusCode: 404, message: 'Page introuvable' })
  }

  // SEO
  useSEO(content?.yoast_head_json)
</script>

<template>
  <BaseHeader :content="content?.base?.options" :menus="content?.base?.menus" />
  <TplSearch v-if="slugArray[0] === 'search'" />
  <TplEdito v-else :content="content" />
  <BaseFooter :content="content?.base?.options" :menus="content?.base?.menus" />
</template>
