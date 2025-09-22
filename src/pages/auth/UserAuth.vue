<template>
    <div>
        <base-dialog
            :show="!!error"
            title="An Error Occurred..."
            @close="handleError"
        >
            <p>{{ error }}</p></base-dialog
        >
        <base-dialog :show="isLoading" title="Authenticating..." fixed>
            <loading-spinner></loading-spinner>
        </base-dialog>
        <base-card>
            <form action="" @submit.prevent="submitForm">
                <div class="form-control">
                    <label for="email">E-Mail</label>
                    <input type="email" id="email" v-model.trim="email" />
                </div>

                <div class="form-control">
                    <label for="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        v-model.trim="password"
                    />
                </div>
                <p v-if="!formIsValid">
                    Please enter the correct email and password
                </p>

                <base-button> {{ switchButton }} </base-button>
                <base-button type="button" mode="flat" @click="switchMode">
                    {{ switchModeCaption }}
                </base-button>
            </form>
        </base-card>
    </div>
</template>

<script>
import loadingSpinner from '../../Components/ui/loadingSpinner.vue';
export default {
    components: { loadingSpinner },
    data() {
        return {
            email: '',
            password: '',
            formIsValid: true,
            mode: 'login',
            isLoading: false,
            error: null,
        };
    },
    computed: {
        switchButton() {
            if (this.mode == 'login') {
                return 'Login';
            }
            return 'Sign Up';
        },
        switchModeCaption() {
            if (this.mode == 'signup') {
                return 'Login Instead';
            }
            return 'Sign Up Instead';
        },
    },
    methods: {
        handleError() {
            this.error = null;
        },
        async submitForm() {
            this.formIsValid = true;

            if (this.email == '' || this.password.length < 6) {
                this.formIsValid = false;
                return;
            }
            try {
                this.isLoading = true;
                if (this.mode == 'login') {
                    await this.$store.dispatch('login', {
                        email: this.email,
                        password: this.password,
                    });
                    console.log('success');
                } else {
                    await this.$store.dispatch('signUp', {
                        email: this.email,
                        password: this.password,
                    });
                }
                const redirectURL =
                    '/' + (this.$route.query.redirect || 'coaches');
                this.$router.replace(redirectURL);
            } catch (err) {
                console.log('error');
                this.error = err.message || 'Failed to Authenticate';
            }
            this.isLoading = false;
        },
        switchMode() {
            if (this.mode == 'login') {
                this.mode = 'signup';
            } else {
                this.mode = 'login';
            }
        },
    },
};
</script>

<style scoped>
form {
    margin: 1rem;

    padding: 1rem;
}

.form-control {
    margin: 0.5rem 0;
}

label {
    font-weight: bold;
    margin-bottom: 0.5rem;
    display: block;
}

input,
textarea {
    display: block;
    width: 100%;
    font: inherit;
    border: 1px solid #ccc;
    padding: 0.15rem;
}

input:focus,
textarea:focus {
    border-color: #3d008d;
    background-color: #faf6ff;
    outline: none;
}
</style>