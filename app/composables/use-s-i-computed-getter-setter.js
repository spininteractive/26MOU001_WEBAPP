/**
 * Permet de définir une computed utilisant à la fois une valeur readonly et une valeur dynamique
 * @param {*} readonlyValue La valeur readonly
 * @returns {object}
 */
export function useSIComputedGetterSetter(readonlyValue) {
  // On force une ref privée
  const _readonlyValue = ref(readonlyValue)
  // On définit notre valeur de base
  const value = ref(null)
  // On définit notre computed privée
  const _value = computed({
    get: () => {
      // Si on n'a pas de valeur interne, alors on retourne la valeur readonly
      if (value.value === null) return _readonlyValue.value
      // Sinon, on retourne la valeur interne
      return value.value
    },
    set: val => {
      // On set notre valeur interne
      value.value = val
    },
  })
  // On vérifie les modifications de la valeur readonly
  watch(_readonlyValue, nV => {
    // On set la nouvelle valeur
    _value.value = nV
  })
  // On retourne la computed
  return _value
}
