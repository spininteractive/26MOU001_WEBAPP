export function useMerge(...sources) {
  const isObject = obj => obj && typeof obj === 'object' && !Array.isArray(obj)

  const target = {}

  for (const source of sources) {
    mergeDeep(target, source)
  }

  return target

  function mergeDeep(target, source) {
    for (const key in source) {
      if (isObject(source[key])) {
        if (!target[key]) target[key] = {}
        mergeDeep(target[key], source[key])
      } else {
        target[key] = source[key]
      }
    }
  }
}
