<template>
    <div v-if="selectedCoach">
        <section>
            <base-card>
                <h2>{{ fullname }}</h2>
                <h3>${{ rate }}/hour</h3>
            </base-card>
        </section>

        <section>
            <base-card>
                <header>
                    <h2>Interested? Reach Out Now</h2>
                    <base-button link :to="contactLink">Contact</base-button>
                </header>
                <router-view></router-view>
            </base-card>
        </section>

        <section>
            <base-card>
                <base-badge
                    v-for="area in areas"
                    :key="area"
                    :type="area"
                    :title="area"
                ></base-badge>
                <p>{{ description }}</p>
            </base-card>
        </section>
    </div>
    <div v-else>
        <p>Loading coach data...</p>
    </div>
</template>

<script setup>
import { computed, watch, ref } from 'vue';
import { useStore } from 'vuex';
import { useRoute } from 'vue-router';

const store = useStore();
const route = useRoute();
const selectedCoach = ref(null);

// Watch for changes in the Vuex store's data and route params
watch(
    () => store.getters['coaches/coaches'],
    (coaches) => {
        const coachId = route.params.id;
        selectedCoach.value =
            coaches.find((coach) => coach.id === coachId) || null;
    },
    { immediate: true }
);

// Define computed properties safely using optional chaining
const fullname = computed(() => {
    return selectedCoach.value?.firstName + ' ' + selectedCoach.value?.lastName;
});
const rate = computed(() => {
    return selectedCoach.value?.hourlyRate;
});
const description = computed(() => {
    return selectedCoach.value?.description;
});
const areas = computed(() => {
    return selectedCoach.value?.areas;
});
const contactLink = computed(() => {
    return '/coaches/' + route.params.id + '/contact';
});
</script>
