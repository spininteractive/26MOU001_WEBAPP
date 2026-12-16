<script setup>
  defineProps({
    error: {
      type: Object,
      default: null,
    },
    // Options ACF de la page "Configuration > 404" du BO
    content: {
      type: Object,
      default: null,
    },
  })
</script>

<template>
  <SIMain class="tpl-error">
    <SIWrapper flex-direction="column">
      <h1>
        {{
          content?.title ||
          (error?.statusCode === 404
            ? 'Page introuvable'
            : 'Une erreur est survenue')
        }}
      </h1>
      <SIWys v-if="content?.content" :content="content.content" />
      <SILink path="/" title="Retour à l’accueil" is-btn />
    </SIWrapper>
  </SIMain>
</template>
