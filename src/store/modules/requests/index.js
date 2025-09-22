

export default {
    namespaced: true,
    state() {
        return {
            requests: []
        }
    },

    mutations: {
        addRequests(state, payload) {
            state.requests.push(payload)
        },
        setRequests(state, payload) {
            state.requests = payload
        }


    },
    getters: {
        getReq(state, _, _2, rootGetters) {
            const coachId = rootGetters.userId
            return state.requests.filter(req => req.coachId == coachId)
        },
        hasReq(_, getters) {
            return (getters.getReq && getters.getReq.length > 0)
        }
    },
    actions: {
        async contactCoachs(context, payload) {
            const newRequest = {


                email: payload.email,
                message: payload.message
            }

            const response = await fetch(`https://vue-http-demo-144d7-default-rtdb.firebaseio.com/requests/${payload.coachId}.json`,
                {

                    method: 'POST',
                    body: JSON.stringify(newRequest)
                }

            )
            const responseData = await response.json();

            if (!response.ok) {
                throw new Error(responseData.message || "Failed to fetch")
            }
            newRequest.id = responseData.name
            newRequest.coachId = payload.coachId

            context.commit('addRequests', newRequest)
        },

        async fetchRequests(context) {
            const token=context.rootGetters.token
            const coachId = context.rootGetters.userId
            const response = await fetch(`https://vue-http-demo-144d7-default-rtdb.firebaseio.com/requests/${coachId}.json?auth=`+token)

            const responseData = await response.json();
          
            if (!response.ok) {
                throw new Error(responseData.message || "Failed to fetch")
            }
            const requests = []
            for (const key in responseData) {
                const request = {
                    id: key,
                    coachId: coachId,
                    email: responseData[key].email,
                    message: responseData[key].message

                }
               
                requests.push(request)
            }
            context.commit('setRequests', requests)
        }
    },

}