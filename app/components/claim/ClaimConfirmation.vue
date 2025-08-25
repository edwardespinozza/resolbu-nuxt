<template>
  
  <ClaimCard class="border-2 border-green-500 shadow-green-200">
    <div class="py-12 flex flex-col gap-4 items-center justify-center">
      <div class="w-16 h-16 m-auto flex items-center justify-center rounded-full bg-green-100 shrink-0 self-start">
        <Icon icon="fa6-solid:check" class="w-8 h-8 text-green-500" />
      </div>
      <div class="flex flex-col gap-6 w-full text-center">
        <h2 class="text-2xl font-semibold">Reclamo registrado con éxito</h2>
        <hr>
        <p>Hemos enviado una constancia de este reclamo a la dirección de correo electrónico <span class="font-bold">{{ complaintStore.email }}</span></p>
        <!-- <p>Revise su bandeja de entrada para más detalles</p> -->
      </div>
    </div>
  </ClaimCard>
  
  <!-- <div class="px-6 pt-6 pb-6 rounded-lg bg-white border-2 border-green-500 flex flex-row gap-4">
    <div class="w-16 h-16 flex items-center justify-center rounded-full bg-green-100 shrink-0 self-start">
      <Icon icon="fa6-solid:check" class="w-8 h-8 text-green-500" />
    </div>
    <div class="flex flex-col gap-4 w-full">
      <h2 class="text-xl font-semibold">Reclamo registrado con éxito</h2>
      <p>Hemos enviado una constancia de este reclamo a la dirección de correo electrónico <span class="font-bold">edw2503@gmail.com</span></p>
      <p>Revise su bandeja de entrada para más detalles</p>
    </div>
  </div> -->
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'

import { useComplaintStore } from '~/stores/complaint';
const complaintStore = useComplaintStore()
</script>