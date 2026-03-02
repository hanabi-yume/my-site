import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import News from './views/News.vue'
import About from './views/About.vue'
import Contacts from './views/Contacts.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/news', component: News },
  { path: '/about', component: About },
  { path: '/contacts', component: Contacts }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
