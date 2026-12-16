<script setup>
  const props = defineProps({
    error: {
      type: Object,
      required: true,
    },
  })

  // On récupère la page d'accueil pour avoir les menus et options (header / footer / 404)
  const content = ref(null)
  try {
    const { contentUrl } = usePageDataUrl('')
    const { data } = await useAsyncData('page-error', () => $fetch(contentUrl))
    content.value = data.value?.[0]
  } catch (e) {
    console.error('Impossible de charger la base pour la page d’erreur', e)
  }

  useHead({
    title: props.error?.statusCode === 404 ? 'Page introuvable' : 'Erreur',
  })
</script>

<template>
  <BaseHeader :content="content?.base?.options" :menus="content?.base?.menus" />
  <TplError :error="error" :content="content?.base?.options?.['404']" />
  <BaseFooter :content="content?.base?.options" :menus="content?.base?.menus" />
</template>
