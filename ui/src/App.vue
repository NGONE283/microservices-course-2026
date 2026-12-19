<script setup>

import { ref, onMounted } from "vue" ;

import HealthTable from "./components/HealthTable.vue" ;
import {
getStudentHealth,
getCourseHealth
} from "./services/healthService";


const GATEWAY = import.meta.env.VITE_API_GATEWAY_URL;

const student = ref(null);
const course = ref(null);
const error = ref(null);

async function loadHealth() {
  const [studentHealth, courseHealth] = await Promise.all([
    getStudentHealth(),
    getCourseHealth()
  ])


 student.value = studentHealth;
 course.value = courseHealth;

}

onMounted(loadHealth);

</script>

<template>
 <main>
    <h1>Microservice Dashboard</h1>
    <p>VueJS - Foundations</p>

<HealthTable
 title="Microservice Student" 
:health="student" />


<HealthTable
 title="Microservice Course" 
:health="course" />
    <button @click="loadHealth">
     Actualiser
    </button>

    
   
  </main>
</template>

<style>

</style>
