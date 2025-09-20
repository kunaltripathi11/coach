<template>
    <section>
        <base-card>
        
        <h2>Register as coach now!! </h2>
        <coach-form @send-data="sendData"></coach-form>
        </base-card>
    </section>
</template>

<script>
import coachForm from '../../Components/coaches/coachForm.vue'
export default {
    components:{
        coachForm
    },
    methods:{
            sendData(data){
                this.$store.dispatch('coaches/registerCoach',data)
                this.$router.replace('/coaches')

            }
    }
    
}
</script>