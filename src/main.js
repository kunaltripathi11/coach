import { createApp, defineAsyncComponent } from 'vue';
import router from './router';
import App from './App.vue'
import store from './store/store';
import baseCard from './Components/ui/baseCard.vue'
import baseButton from './Components/ui/baseButton.vue'
import baseBadge from './Components/ui/baseBadge.vue'
import loadingSpinner from './Components/ui/loadingSpinner.vue'
// import baseDialog from './Components/ui/BaseDialog.vue'

const baseDialog =defineAsyncComponent(()=>import('./Components/ui/BaseDialog.vue'))


const app=createApp(App)
app.use(router)
app.use(store)
app.component('base-card',baseCard)
app.component('base-button',baseButton)
app.component('base-badge',baseBadge)
app.component('load-spinner',loadingSpinner)
app.component('base-dialog',baseDialog)

app.mount('#app');
 