<template>

  <div class="shadow-lg rounded-lg bg-white border border-gray-300">
    <!-- Header -->
    <div v-if="title" class="px-6 py-4 border-b border-gray-300">
      <div class="flex flex-row gap-4 align-middle items-center">
        <Icon v-if="icon" :icon="icon" class="w-4 h-4 shrink-0" />
        <h3 class="text-lg font-semibold">{{ title }}</h3>
      </div>
      <p>{{ subtitle }}</p>
    </div>
    <!-- Body -->
    <div class="px-6 py-4">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">

import { Icon } from '@iconify/vue'

const props = defineProps<{
  title?: string
  subtitle?: string
  icon?: string
}>()

</script>