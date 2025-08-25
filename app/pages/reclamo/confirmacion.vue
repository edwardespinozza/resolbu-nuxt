<template>
  <div class=" flex flex-col gap-8">
    <ClaimConfirmation />
    <ClaimInfo />
  </div>
</template>

<script setup lang="ts">
import ClaimConfirmation from '~/components/claim/ClaimConfirmation.vue';

definePageMeta({
  layout: 'claim',
})

useSeoMeta({
  title: 'Reclamo Registrado con Éxito',
  description: 'Tu reclamo ha sido registrado correctamente en el Libro de Reclamaciones de Arcux. Hemos enviado una constancia a tu correo electrónico.',
  ogTitle: 'Reclamo Registrado con Éxito | Arcux',
  ogDescription: 'Confirma el registro de tu reclamo en Resolbu y consulta el estado de tu caso en cualquier momento.',
  ogType: 'website'
})
</script>