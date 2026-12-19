<script setup>

defineProps({
    title : String,
    health : Object
})
</script>

<template>
 <section>
    <h2>{{ title }}</h2>

     <table>  
     <thead>  
     <tr>  
     <th>Name </th>
     <th> Status  </th>
     <th> Version  </th>
     </tr>
     </thead>


<tbody> 
     <tr v-if="health">  
     <td>{{ health.name}} </td>
     <td> {{ health.status}}   </td>
     <td> {{ health.version}}   </td>
     </tr>
 </tbody>  
     </table>
  </section>
</template>

