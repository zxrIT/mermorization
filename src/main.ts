import {createApp} from 'vue'
import "@/assets/less/reset.less"
import 'element-plus/theme-chalk/dark/css-vars.css'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import router from './router'
import App from './App.vue'

createApp(App).use(router).use(ElementPlus).mount('#app')
