// import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'

// import css
import './assets/css/tailwind.css'
// import router
import router from './router'

const app = createApp(App)
app.use(router)
app.mount('#app')
