import { createRouter, createWebHistory } from 'vue-router'
import HeroSection from '@/components/section/HeroSection.vue'
import NotFound from '@/views/NotFound.vue'
import Signup from '@/views/SignupForm.vue'
import Pricing from '@/components/section/PricingPage.vue'
import About from '@/views/nav/AboutPage.vue'
import Contact from '../views/nav/ContactPage.vue'


const routes = [
  {
    path: '/',
    component: HeroSection
  },

  {
    path: '/pricing',
    component: Pricing
  },

  {
    path: '/signup',
    name: 'Signup',
    component: Signup
  },

  {
    path: '/about',
    component: About
  },
  
  {
    path: '/contact',
    component: Contact
  },
   // catchall 404
  {
    path: '/:catchAll(.*)',
    name: 'NotFound',
    component: NotFound
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
