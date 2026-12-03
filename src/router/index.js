import Login from '@/views/auth/Login.vue'
import Register from '@/views/auth/Register.vue'
import Home from '@/views/guest/Home.vue'
import FindJob from '@/views/guest/job/FindJob.vue'
import NoAccount from '@/views/guest/profile/NoAccount.vue'
import MyApplication from '@/views/job_seeker/application/MyApplication.vue'
import HomeView from '@/views/job_seeker/home/HomeView.vue'
import SavedJob from '@/views/job_seeker/job/SavedJob.vue'
import MyProfile from '@/views/job_seeker/profile/MyProfile.vue'
import MyResume from '@/views/job_seeker/resumes/MyResume.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [

    //public
    {
      path: '/',
      component: Home
    },
    {
      path: '/find-job',
      component: FindJob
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
      path: '/no-account',
      component: NoAccount
    },

    // job seeker
    {
      path: '/home',
      component: HomeView
    },
    {
      path: '/job-seeker/find-job',
     component: () => import('@/views/job_seeker/job/FindJob.vue')
    },
    {
      path: '/my-application',
      component: MyApplication
    }
    ,
    {
      path: '/saved-job',
      component: SavedJob
    },
    {
      path: '/my-resume',
      component: MyResume
    },
    {
      path: '/profile',
      component: MyProfile
    }
  ],
})

export default router
