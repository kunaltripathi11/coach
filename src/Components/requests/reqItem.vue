<template>
    <li>
        <div>
            <a :href="emailLink"> Email: {{email}} </a>
        </div>
        <p> Message: {{message}}</p>
    </li>
</template>

<script>
export default {
    props:['message','email']
,
computed:{
    emailLink(){
        return 'mailto:'+this.email
    },
    
}
}
</script>

<style scoped>
li{
    border:1px solid rgb(129, 124, 124);
    margin: 2px;
    text-align: center;
    padding-top: 13px;
    border-radius: 13px;
}
</style>