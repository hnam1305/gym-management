import Vue from 'vue'
import Router from 'vue-router'
import Member from './views/Member.vue'
import Staff from './views/Staff.vue'
import Plan from './views/Plan.vue'
import PlanPT from './views/PlanPT.vue'
import Login from './views/Login.vue'
import AddplanPT from './views/AddplanPT.vue'

Vue.use(Router)


const router = new Router({
    mode: 'history',
    base: process.env.BASE_URL,
    linkActiveClass: 'active',

    routes: [
        {
        path: '/',
        redirect: '/login',
        },
        {
        path: '/login',
        name: 'login',
        component: Login,
        meta: { title: 'Login | Run Your Gym' },
        },
        {
        path: '/member',
        name: 'member',
        component: Member,
        meta: { title: 'Member | Run Your Gym' },
        },
        {
        path: '/staff',
        name: 'staff',
        component: Staff,
        meta: { title: 'Staff | Run Your Gym' },
        },
        {
        path: '/plan',
        name: 'plan',
        component: Plan,
        meta: { title: 'Plans | Run Your Gym' },
        },
        {
        path: '/addplanpt/:id',
        name: 'addplanpt',
        component: AddplanPT,
        meta: { title: 'Add plan PT | Run Your Gym'}
        }
    ],
    })

    
    router.afterEach((to) => {
    document.title = to.meta.title || 'Run Your Gym'
    })

export default router
