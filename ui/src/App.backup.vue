<script setup>

import { ref, onMounted } from 'vue';

const GATEWAY = import.meta.env.VITE_API_GATEWAY_URL;

const health = ref(null);
const error = ref(null);

async function checkHealth(serviceName) {

  health.value = null;
  error.value = null;

  try {
    const response = await fetch(
      `${GATEWAY}/${serviceName}/api/health`
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    health.value = await response.json();

  } catch (err) {
    error.value = err.message;
  }
}

onMounted(checkHealth("ms-student"));

</script>

<template>
 <main>
    <h1>Student Management</h1>
    <h2>VueJS - Foundations</h2>

    <button @click="checkHealth">
      Check Health
    </button>

    <p v-if="error">
      Service indisponible : {{ error }}
    </p>

    <pre v-if="health">{{ JSON.stringify(health, null, 2) }}</pre>
  </main>
</template>

<style>

</style>
