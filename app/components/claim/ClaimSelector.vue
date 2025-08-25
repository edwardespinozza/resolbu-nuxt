<template>
  <div class="flex gap-2 bg-gray-100 p-2 rounded-lg">
    
    <!-- Botón "Nuevo reclamo" -->
    <NuxtLink to="/reclamo" class="flex-1">
      <Button
        :variant="activeOption === 'nuevo' ? 'default' : 'ghost'"
        :class="[
          'w-full rounded-lg px-4 py-2 font-semibold',
          activeOption === 'nuevo'
            ? 'bg-white text-black border border-gray-300 hover:bg-white'
            : 'bg-transparent cursor-pointer  text-gray-400'
        ]"
      >
        Nuevo reclamo
      </Button>
    </NuxtLink>

    <!-- Botón "Seguimiento de reclamo" -->
    <NuxtLink to="/seguimiento" class="flex-1">
      <Button
        :variant="activeOption === 'seguimiento' ? 'default' : 'ghost'"
        :class="[
          'w-full rounded-lg px-4 py-2 font-semibold',
          activeOption === 'seguimiento'
            ? 'bg-white text-black border border-gray-300 hover:bg-white'
            : 'bg-transparent cursor-pointer  text-gray-400'
        ]"
      >
        Seguimiento
      </Button>
    </NuxtLink>

  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  activeOption: 'nuevo' | 'seguimiento'
}>()
</script>
