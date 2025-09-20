<template>
<base-dialog :show="!!error" title="Error" @close="handleError">
        <p>{{ error }}</p>
    </base-dialog>
    <section>
        
        <base-card>
            <header>
                <h2>Requests Recieved</h2>
            </header>
            <base-spinner v-if="isLoading"></base-spinner>
            <ul v-else-if="hasReq">
                <base-card>
                    <req-item
                        v-for="request in recievedRequests"
                        :key="request.id"
                        :email="request.email"
                        :message="request.message"
                    ></req-item>
                </base-card>
            </ul>
            <h3 v-else>No Requests</h3>
        </base-card>
    </section>
</template>

<script>
import reqItem from '../../Components/requests/reqItem.vue';

export default {
    data() {
        return {
            isLoading: false,
            error: null,
        };
    },
    created(){
this.loadRequests()
    },
    components: {
        reqItem,
    },
    computed: {
        recievedRequests() {
            return this.$store.getters['requests/getReq'];
        },
        hasReq() {
            return this.$store.getters['requests/hasReq'];
        },
    },
    methods: {
        async loadRequests() {
            this.isLoading = true;
            try {
                await this.$store.dispatch('requests/fetchRequests');
            } catch (error) {
                this.error = error.message || 'Something Failed';
            }

            this.isLoading = false;
        },
        handleError(){
            this.error=null
        }
    },
};
</script>

<style scoped>
header {
    text-align: center;
}

ul {
    list-style: none;
    margin: 2rem auto;
    padding: 0;
    max-width: 30rem;
}

h3 {
    text-align: center;
}
</style>