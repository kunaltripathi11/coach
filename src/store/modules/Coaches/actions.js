export default {
    async registerCoach(context, data) {
        const userId = context.rootGetters.userId
        const coachdata = {

            firstName: data.first,
            lastName: data.last,
            hourlyRate: data.rate,
            description: data.description,
            areas: data.areas
        }
        const token = context.rootGetters.token
        const response = await fetch(`https://vue-http-demo-144d7-default-rtdb.firebaseio.com/coaches/${userId}.json?auth=` + token, {
            method: 'PUT',
            body: JSON.stringify(coachdata)

        })
        if (!response.ok) {
            //
        }
        context.commit('registerCoach', {
            ...coachdata,
            id: userId
        })
    },

    async loadCoaches(context) {
        const response = await fetch('https://vue-http-demo-144d7-default-rtdb.firebaseio.com/coaches.json')
        const responseData = await response.json()
        if (!response.ok) {
            throw new Error(responseData.message || "Failed to fetch")
        }
        const coaches = []
        for (const key in responseData) {

            const coach = {
                id: key,
                firstName: responseData[key].firstName,
                lastName: responseData[key].lastName,
                hourlyRate: responseData[key].hourlyRate,
                description: responseData[key].description,
                areas: responseData[key].areas
            }
            coaches.push(coach)
        }

        context.commit('setCoaches', coaches)
    }

}