import { createRouter, createWebHistory } from 'vue-router'
import Top from './components/Top.vue'
import PetsList from './components/PetsList.vue'
import PetConfirm from './components/PetConfirm.vue'
import PetUpdate from './components/PetUpdate.vue'
import VeterinaryList from './components/VeterinaryList.vue'
import VeterinaryConfirm from './components/VeterinaryConfirm.vue'

export const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'Top',
            component: Top
        },
        {
            path: '/petsList',
            name: 'PetsList',
            component: PetsList
        },
        {
            path: '/petConfirm',
            name: 'PetConfirm',
            component: PetConfirm
        },
        {
            path: '/petUpdate',
            name: 'PetUpdate',
            component: PetUpdate
        },
        {
            path: '/veterinaryList',
            name: 'VeterinaryList',
            component: VeterinaryList
        },
        {
            path: '/veterinaryConfirm',
            name: 'VeterinaryConfirm',
            component: VeterinaryConfirm
        }
    ]
})