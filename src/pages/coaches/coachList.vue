<template>
    <base-dialog :show="!!error" title="Error" @close="handleError">
        <p>{{ error }}</p>
    </base-dialog>
    <section>
        <coach-filter @change-filter="setfilter"></coach-filter>
    </section>
    <section>
        <base-card>
            <div class="controls">
                <base-button mode="outline" @click="loadCoaches"
                    >Refresh</base-button
                >

                <base-button link to="/auth?redirect=register" v-if="!isLoggedIn">Login to Register As a coach</base-button>
                <base-button link to="/register" v-if="isLoggedIn && !isCoach && !isLoading">
                    Coach Registration</base-button
                >
            </div>
            <load-spinner v-if="isLoading"></load-spinner>
            <ul v-else-if="hasCoach">
                <coach-item
                    v-for="coach in filterCoaches"
                    :key="coach.id"
                    :id="coach.id"
                    :firstName="coach.firstName"
                    :lastName="coach.lastName"
                    :rate="coach.hourlyRate"
                    :areas="coach.areas"
                ></coach-item>
            </ul>
            <h3 v-else>No coaches Found</h3>
        </base-card>
    </section>
</template>

<script>
import coachItem from '../../Components/coaches/coachitem.vue';
import coachFilter from '../../Components/coaches/CoachFilter.vue';
import BaseButton from '../../Components/ui/baseButton.vue';
export default {
    components: { coachItem, BaseButton, coachFilter },
    data() {
        return {
            isLoading: false,
            error: null,
            activeFilters: {
                frontend: true,
                backend: true,
                career: true,
            },
        };
    },
    computed: {
        isLoggedIn(){
            return this.$store.getters.isAuthenticated
        },
        filterCoaches() {
            const coaches = this.$store.getters['coaches/coaches'];
            console.log('coaches', coaches);
            return coaches.filter((coach) => {
                if (
                    this.activeFilters.frontend &&
                    coach.areas.includes('frontend')
                ) {
                    return true;
                }
                if (
                    this.activeFilters.career &&
                    coach.areas.includes('career')
                ) {
                    return true;
                }
                if (
                    this.activeFilters.backend &&
                    coach.areas.includes('backend')
                )
                    return true;
                return false;
            });
        },
        hasCoach() {
            return !this.isLoading && this.$store.getters['coaches/hasCoaches'];
        },
        isCoach() {
            return this.$store.getters['coaches/isCoach'];
        },
    },
    created() {
        this.loadCoaches();
    },
    methods: {
        setfilter(updatedFilters) {
            this.activeFilters = updatedFilters;
        },
        async loadCoaches() {
            this.isLoading = true;
            try {
                await this.$store.dispatch('coaches/loadCoaches');
            } catch (error) {
                this.error = error.message || 'Something Went Wrong !!!';
            }
            this.isLoading = false;
        },
        handleError() {
            this.error = null;
        },
    },
};
</script>
<style scoped>
ul {
    list-style: none;
    margin: 0;
    padding: 0;
}

.controls {
    display: flex;
    justify-content: space-between;
}
</style>