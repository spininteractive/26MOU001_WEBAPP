<script setup>
  const props = defineProps({
    content: {
      type: Object,
      required: true,
    },
  })

  const { content } = toRefs(props)

  const acf = computed(() => content.value?.acf)
  const options = computed(() => content.value?.base?.options)
  const title = computed(
    () => content.value?.title?.rendered ?? content.value?.name
  )
</script>

<template>
  <SIMain class="tpl-edito">
    <!-- TODO Mouv'Enfants : ajouter les héros (HeroHomePage, HeroEdito...) selon la maquette -->
    <SIWrapper flex-direction="column" align-items="flex-start">
      <h1 v-thtml="title" />
      <SIWys
        v-if="content?.content?.rendered"
        :content="content.content.rendered"
      />
    </SIWrapper>

    <!-- Contenu flexible ACF : chaque layout "xxx" affiche le composant Vue du même nom -->
    <PageBuilder
      v-if="Array.isArray(acf?.content)"
      id="tpl-edito"
      :items="acf.content"
      :options="options ?? {}"
    />
  </SIMain>
</template>
