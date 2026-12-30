import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import MudiDokanView from '@/pages/MudiDokanView.vue'
import PoultryView from '@/pages/PoultryView.vue'
import FashionElectronicsView from '@/pages/FashionElectronicsView.vue'
import ProductDetailsView from '@/pages/ProductDetailsView.vue'
import ProductsView from '@/pages/ProductsView.vue'
import Job from '@/Job.vue'

const routes = [
    { path: '/', component: Home },
    { path: '/mudi-dokan', name: 'mudi-dokan', component: MudiDokanView },
    { path: '/poultry', name: 'poultry', component: PoultryView },
    { path: '/fashion-electronics',name: 'fashion-electronics',component: FashionElectronicsView },
    { path: '/product/:id',name: 'product-details',component: ProductDetailsView },
    { path: '/products', name: 'products', component: ProductsView },
    { path: '/jobs', name: 'jobs', component: Job },
  ]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router