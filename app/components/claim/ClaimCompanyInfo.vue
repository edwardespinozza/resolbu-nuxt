

<template>
  <div class="flex flex-col gap-6 p-6 shadow-lg rounded-lg bg-white border border-gray-300 text-sm text-gray-700">
    <div class="flex flex-col">
      <h1 class="text-2xl font-bold m-auto">Libro de Reclamaciones</h1>
      <p class="m-auto">Powered by Resolbu.com</p>
    </div>
    <hr>
    <div class="flex flex-row gap-4 md:gap-6">
      <div class="w-20 h-20 md:w-24 md:h-24 aspect-1/1 bg-gray-200 rounded-md overflow-hidden flex items-center justify-center border border-gray-300">
        <img
        src="/logo-arcux-black.png"
        alt="logo arcux"
        class="w-full h-full object-cover object-center"
        >
      </div>
      <div class="flex flex-col gap-1">
        <p><span class="font-bold">Razon social: </span>Arcux SAC</p>
        <p><span class="font-bold">RUC: </span>20603215371</p>
        <p><span class="font-bold">Página web: </span>www.arcux.net</p>
      </div>
    </div>

    <!-- <p >Conforme a lo establecido por el Código de Protección y Defensa del Consumidor contamos con un Libro de Reclamaciones a su disposición para registrar una queja o un reclamo.</p> -->
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  option: "nuevo" | "seguimiento"
}>()
</script>