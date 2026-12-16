<script setup>
  // Prévisualisation d'un contenu depuis le BO WordPress (bouton "Prévisualiser")
  // URL générée par WordPress : /preview?id=123&token=xxx
  const route = useRoute()
  const config = useRuntimeConfig()

  const id = route.query.id?.toString()
  const token = route.query.token?.toString()

  if (!id || !token) {
    throw createError({
      statusCode: 400,
      message: 'Lien de prévisualisation incomplet',
    })
  }

  const { data, error } = await useAsyncData(`preview-${id}`, () =>
    $fetch(`${config.public.apiUrl}/wp-json/custom/v1/preview`, {
      query: { id, token },
    })
  )

  if (error.value) {
    throw createError({
      statusCode: error.value.statusCode || 500,
      message: error.value.data?.message || 'Prévisualisation impossible',
    })
  }

  const content = data.value?.[0]

  useHead({
    title: `Prévisualisation : ${content?.title?.rendered ?? ''}`,
    meta: [{ name: 'robots', content: 'noindex, nofollow' }],
  })
</script>

<template>
  <BaseHeader :content="content?.base?.options" :menus="content?.base?.menus" />
  <TplEdito :content="content" />
  <BaseFooter :content="content?.base?.options" :menus="content?.base?.menus" />
  <div class="preview-banner">Prévisualisation, contenu non publié</div>
</template>

<style scoped lang="scss">
  .preview-banner {
    position: fixed;
    left: 50%;
    bottom: 1rem;
    transform: translateX(-50%);
    padding: 0.4rem 0.8rem;
    border-radius: var(--borderRadius-sm);
    background-color: var(--black-900);
    color: var(--white-100);
    font-size: 0.7rem;
    z-index: 200;
    pointer-events: none;
  }
</style>
