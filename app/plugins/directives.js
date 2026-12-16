export default defineNuxtPlugin(nuxtApp => {
  // Définition de la directive générique pour la couleur
  const colorDirective = async (el, { value }, prefix) => {
    await nextTick(() => {
      const className = value ? `${prefix}${value}` : ''
      setClass(el, className, prefix)
    })
  }

  /**
   * Enregistrement des directives
   * @param {string} name Le nom de la directive
   * @param {string} prefix Le préfixe de la directive
   * @return {{}}
   */
  const registerColorDirective = (name, prefix) => {
    nuxtApp.vueApp.directive(name, {
      async created(el, binding) {
        await colorDirective(el, binding, prefix)
      },
      async beforeMount(el, binding) {
        await colorDirective(el, binding, prefix)
      },
      async updated(el, binding) {
        await colorDirective(el, binding, prefix)
      },
      getSSRProps() {
        return {}
      },
    })
  }

  // Enregistrement des directives spécifiques
  registerColorDirective('si-color', 'c-') // Pour la couleur
  registerColorDirective('si-background-color', 'b-') // Pour la couleur de fond

  /**
   * Permet de définir une classe pour la couleur
   * @param {HTMLElement} el L'élément Node à modifier
   * @param {String} value La class à ajouter
   * @param {String} start Le début de la class
   */
  const setClass = (el, value, start) => {
    // Si une classe de ce type existe déjà, on la supprime
    if (el.classList) {
      el.classList.forEach(item => {
        if (item.startsWith(start)) el.classList.remove(item)
      })
    }
    if (value) el.classList.add(value)
  }

  /**
   * Permet de faire un v-html custom
   */
  nuxtApp.vueApp.directive('thtml', {
    mounted(el, binding) {
      el.innerHTML = binding.value
    },
    getSSRProps(binding) {
      return {
        innerHTML: binding.value,
      }
    },
  })
})
