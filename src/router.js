import { createRouter, createWebHistory } from "vue-router";
import coachList from './pages/coaches/coachList.vue'
import coachDetails from './pages/coaches/coachDetails.vue'
import coachRegistration from './pages/coaches/coachRegistration.vue'
import contactCoach from './pages/requests/contactCoach.vue'
import requestRecieved from './pages/requests/requestRecieved.vue'
import NotFound from './pages/NotFound.vue'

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
        { path: '/register', component: coachRegistration },
        { path: '/request', component: requestRecieved },
        { path: '/notFound(.*)', component: NotFound },

    ]

})


export default router