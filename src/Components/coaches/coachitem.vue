<template>
    <li>
        <h3>{{ fullname }}</h3>
        <h4>{{ rate }}/hour</h4>
        <div>
            <base-badge
                v-for="area in areas"
                :key="area"
                :type="area"
                :title="area"
            ></base-badge>
        </div>

        <div class="actions">
            <base-button mode="outline" link :to="contactLinkPath"
                >Contact</base-button
            >
            <base-button link :to="detailsLinkPath"
                >Get more Details</base-button
            >
        </div>
    </li>
</template>

<script>
import baseBadge from '../ui/baseBadge.vue';

export default {
    components: { baseBadge },
    props: ['id', 'firstName', 'lastName', 'rate', 'areas'],
    computed: {
        fullname() {
            return this.firstName + ' ' + this.lastName;
        },
        contactLinkPath() {
            return this.$route.path + '/' + this.id + '/contact';
        },
        detailsLinkPath() {
            return this.$route.path + '/' + this.id;
        },
    },
};
</script>

<style scoped>
li {
    margin: 1rem 0;
    border: 1px solid #424242;
    border-radius: 12px;
    padding: 1rem;
}

h3 {
    font-size: 1.5rem;
}

h3,
h4 {
    margin: 0.5rem 0;
}

div {
    margin: 0.5rem 0;
}

.actions {
    display: flex;
    justify-content: flex-end;
}
</style>