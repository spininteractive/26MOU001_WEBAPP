// composables/useMenuState.js
const openMenus = ref(new Set())

export const useMenuState = () => {
  const isAnyMenuOpen = computed(() => openMenus.value.size > 0)

  const addOpenMenu = id => {
    openMenus.value.add(id)
  }

  const removeOpenMenu = id => {
    openMenus.value.delete(id)
  }

  return {
    isAnyMenuOpen,
    addOpenMenu,
    removeOpenMenu,
  }
}
