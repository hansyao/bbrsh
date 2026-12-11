import { createApp } from 'vue'
import App from './App.vue'
import reveal from './composables/useReveal'
import './assets/styles/tokens.css'
import './assets/styles/base.css'

createApp(App).directive('reveal', reveal).mount('#app')
