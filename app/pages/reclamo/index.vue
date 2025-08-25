<template>
    <div class="flex flex-col gap-6 md:gap-8">
        <ClaimCompanyInfo option="nuevo"/>
        <ClaimSelector activeOption="nuevo" />
        <!-- <div class="flex flex-col gap-2">
            <h2 class="text-lg font-bold">Nuevo reclamo:</h2>
            <p >Conforme a lo establecido por el Código de Protección y Defensa del Consumidor contamos con un Libro de Reclamaciones a su disposición para registrar una queja o un reclamo.</p>
        </div> -->
        <ClaimForm />
        <hr>
        <ClaimInfo />
    </div>

</template>

<script setup lang="ts">
import ClaimSelector from '@/components/claim/ClaimSelector.vue';
definePageMeta({
  layout: 'claim', // referencia a layouts/claim.vue
})

useSeoMeta({
  title: 'Nuevo Reclamo',
  description: 'Registra tu reclamo de manera sencilla en el Libro de Reclamaciones digital de Arcux.',
  ogTitle: 'Registrar Reclamo | Arcux',
  ogDescription: 'Libro de Reclamaciones online para registrar reclamos y quejas según la normativa peruana.',
  ogType: 'website'
})

</script>