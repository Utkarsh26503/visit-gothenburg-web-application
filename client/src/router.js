import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import Attractions from './views/Attractions.vue'
import AttractionDetails from './views/attractionDetails.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/attractions', name: 'attractions', component: Attractions },
  { path: '/attraction/:id', name: 'attraction-details', component: AttractionDetails }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
