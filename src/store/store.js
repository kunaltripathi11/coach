import { createStore } from "vuex";
import coachModule from './modules/Coaches/index.js'
import requestsModule from "./modules/requests/index.js";

const store = createStore({

    modules: {
        coaches: coachModule,
        requests:requestsModule

    },
    state() {
        return {
            userId: 'c3'
        }
    },
    mutations: {

    },
    actions: {

    },
    getters: {
        userId(state) {
            return state.userId
        }
    }
})

export default store