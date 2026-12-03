import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

function applyEmbedMode(): void {
  const framed = window.self !== window.top
  const requested = new URLSearchParams(window.location.search).has('embed')
  if (framed || requested) {
    document.documentElement.classList.add('embed')
  }
}

applyEmbedMode()
createApp(App).mount('#app')
