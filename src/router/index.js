import Login from '@/views/auth/Login.vue'
import Register from '@/views/auth/Register.vue'
import Home from '@/views/guest/Home.vue'
import FindJob from '@/views/guest/job/FindJob.vue'
import NoAccount from '@/views/guest/profile/NoAccount.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Home
    },

    //Auth
    {
      path: '/login',
      component:Login
    },
    {
      path: '/register',
      component: Register
    },
    {
      path: '/find-job',
      component: FindJob
    },
    {
      path: '/no-account',
      component: NoAccount
    }
  ],
})

export default router
