import { createStore } from "vuex";
import coachModule from './modules/Coaches/index.js'
import requestsModule from "./modules/requests/index.js";
import authModule from "./modules/auth/index.js";

const store = createStore({

    modules: {
        coaches: coachModule,
        requests: requestsModule,
        auth: authModule
    },
    state() {

    },
    mutations: {
       
    },
    actions: {
        
    },

})

export default store