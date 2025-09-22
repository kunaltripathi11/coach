import { createRouter, createWebHistory } from "vue-router";
import {  defineAsyncComponent } from 'vue';

import coachList from './pages/coaches/coachList.vue'
// import coachDetails from './pages/coaches/coachDetails.vue'
// import coachRegistration from './pages/coaches/coachRegistration.vue'
import contactCoach from './pages/requests/contactCoach.vue'
// import requestRecieved from './pages/requests/requestRecieved.vue'
import NotFound from './pages/NotFound.vue'
import UserAuth from './pages/auth/UserAuth.vue'
import store from "./store/store";

const coachDetails = defineAsyncComponent(()=> import('./pages/coaches/coachDetails.vue'))

const requestRecieved=defineAsyncComponent(()=>import('./pages/requests/requestRecieved.vue'))
const coachRegistration=defineAsyncComponent(()=>import('./pages/coaches/coachRegistration.vue'))


const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', redirect: '/coaches' },
        { path: '/coaches', component: coachList },
        {
            path: '/coaches/:id', component: coachDetails, children:
                [
                    { path: 'contact', component: contactCoach, },
                ], props: true
        },
        { path: '/register', component: coachRegistration, meta:{requieresAuth:true} },
        { path: '/request', component: requestRecieved, meta:{requieresAuth:true} },
        { path: '/auth', component: UserAuth ,meta:{requieresUnAuth:true} },
        { path: '/:notFound(.*)', component: NotFound },

    ],
    // to and from are both route objects. must call `next`.
})
router.beforeEach((to, _, next) => {
    if(to.meta.requieresAuth && !store.getters.isAuthenticated){
        next('/auth')
    }
    else if(to.meta.requieresUnAuth && store.getters.isAuthenticated) {
        next('/coaches')
    }
    else{
        next()
    }
})


export default router