<script setup>
  // Page /search?s=xxx : utilise la route WordPress /wp-json/custom/v1/search
  const route = useRoute()
  const config = useRuntimeConfig()

  const search = computed(() => route.query.s?.toString() ?? '')
  const page = computed(() => Number(route.query.page) || 1)

  const { data } = await useAsyncData(
    'search',
    () =>
      search.value
        ? $fetch(`${config.public.apiUrl}/wp-json/custom/v1/search`, {
            query: { s: search.value, page: page.value },
          })
        : Promise.resolve(null),
    { watch: [search, page] }
  )
</script>

<template>
  <SIMain class="tpl-search">
    <SIWrapper flex-direction="column" align-items="flex-start">
      <h1>Résultats pour « {{ search }} »</h1>
      <p v-if="!data?.results?.length">Aucun résultat.</p>
      <ul v-else>
        <li v-for="result in data.results" :key="result.id">
          <SILink :path="result.url" :title="result.title" />
        </li>
      </ul>
    </SIWrapper>
  </SIMain>
</template>
