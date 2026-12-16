export default defineNuxtPlugin(() => {
  if (import.meta.client) {
    window.addEventListener('message', event => {
      if (event.data?.action === 'redirect' && event.data.url) {
        window.location.href = event.data.url
      }
    })
  }
})
