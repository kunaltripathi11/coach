<template>
    <form action="" @submit.prevent="submitData" >
     
            <div class="form-control" :class="{invalid:!firstName.isValid}">
                <label for="firstName">First Name: </label>
                <input type="text" id="firstName" v-model.trim="firstName.val"  @blur="clearValidity('firstName')"/>
            </div>

            <div class="form-control" :class="{invalid:!lastName.isValid}">
                <label for="lastName">Last Name: </label>
                <input type="text" id="lastName" v-model.trim="lastName.val" @blur="clearValidity('lastName')"/>
            </div>

            <div class="form-control" :class="{invalid:!description.isValid}">
                <label for="description">Description: </label>
                <textarea type="text" id="description" rows=3 v-model.trim="description.val" @blur="clearValidity('description')"/>
            </div>

            <div class="form-control" :class="{invalid:!rate.isValid}"> 
                <label for="rate">Rate: </label>
                <input type="number" id="rate" v-model.number="rate.val" @blur="clearValidity('rate')"/>
            </div>
            <div class="form-control" :class="{invalid:!areas.isValid}">
                <h3>Areas of Expertise</h3>
                <div>
                    <input type="checkbox" id="frontend" value="frontend" v-model="areas.val " @blur="clearValidity('areas')"/>
                    <label for="frontend">Frontend Development</label>
                </div>
                <div>
                    <input type="checkbox" id="backend" value="backend" v-model="areas.val" @blur="clearValidity('areas')"/>
                    <label for="backend">Backend Development</label>
                </div>

                <div>
                    <input type="checkbox" id="career" value="career" v-model="areas.val" @blur="clearValidity('areas')" />
                    <label for="career">Career Advisory</label>
                </div>
            </div>
        <p v-if="!isFormValid">Please fix</p>
        <base-button> Submit</base-button>
    </form>
</template>
<script>
export default { 
    emits:['send-data'],

    data() {
        return {
            firstName: {
                val:'',
                isValid:true
            },
            lastName: {
                val:'',
                isValid:true
            },
            rate: {
                val:null,
                isValid:true
            },
            description: {
                val:'',
                isValid:true
            },
            areas: {
                val:[],
                isValid:true
            },
            isFormValid:true
        };
    },
    methods:{
        clearValidity(input){
            this[input].isValid=true
        },

        checkValidity(){
            this.isFormValid=true
            if(this.firstName.val==''){
                this.firstName.isValid=false
                this.isFormValid=false
            }
            if(this.lastName.val==''){
                this.lastName.isValid=false
                this.isFormValid=false
            }
            if(!this.rate.val || this.rate.val<=0){
                this.rate.isValid=false
                this.isFormValid=false
            }
            if(this.description.val==''){
                this.description.isValid=false
                this.isFormValid=false
            }
            if(this.areas.val.length==0){
                this.areas.isValid=false
                this.isFormValid=false
            }
        },
        submitData(){
            this.checkValidity();
            if(!this.isFormValid){
                return
            }
            const formData={
                first:this.firstName.val,
                last:this.lastName.val,
                rate:this.rate.val,
                areas:this.areas.val,
                description:this.description.val
            }
            
 this.$emit('send-data',formData)
 },
    }
};
</script>

<style scoped>
.form-control {
    margin: 0.5rem 0;
}

label {
    font-weight: bold;
    display: block;
    margin-bottom: 0.5rem;
}

input[type='checkbox'] + label {
    font-weight: normal;
    display: inline;
    margin: 0 0 0 0.5rem;
}

input,
textarea {
    display: block;
    width: 100%;
    border: 1px solid #ccc;
    font: inherit;
}

input:focus,
textarea:focus {
    background-color: #f0e6fd;
    outline: none;
    border-color: #3d008d;
}

input[type='checkbox'] {
    display: inline;
    width: auto;
    border: none;
}

input[type='checkbox']:focus {
    outline: #3d008d solid 1px;
}

h3 {
    margin: 0.5rem 0;
    font-size: 1rem;
}

.invalid label {
    color: red;
}

.invalid input,
.invalid textarea {
    border: 1px solid red;
}
</style>