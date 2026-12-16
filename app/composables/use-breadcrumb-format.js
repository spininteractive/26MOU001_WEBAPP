export function useBreadcrumbFormat(content) {
  // Récupère le graph ou tableau vide si absent
  const graph = content?.value?.yoast_head_json?.schema?.['@graph'] ?? []

  if (!graph.length) return []

  const breadcrumbRaw = graph.find(item => item['@type'] === 'BreadcrumbList')
  if (!breadcrumbRaw?.itemListElement?.length) return []

  // helper pour décoder les entités HTML
  const decodeHtml = str => {
    if (!str) return ''
    if (typeof document === 'undefined') return str
    const txt = document.createElement('textarea')
    txt.innerHTML = str
    return txt.value
  }

  return breadcrumbRaw.itemListElement.map(entry => ({
    label: decodeHtml(entry.name),
    path: entry.item ?? null,
  }))
}
