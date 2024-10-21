import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import Attractions from './views/Attractions.vue'
import Login from './views/Login.vue'
import SignUp from './views/SignUp.vue'
import User from './views/User.vue'
import Admin from './views/Admin.vue'
import AttractionDetails from './views/attractionDetails.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/attractions', name: 'attractions', component: Attractions },
  { path: '/login', name: 'login', component: Login },
  { path: '/signup', name: 'signup', component: SignUp },
  { path: '/user', name: 'user', component: User },
  { path: '/admin', name: 'admin', component: Admin },
  { path: '/attractions/:id', name: 'attraction-details', component: AttractionDetails }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
