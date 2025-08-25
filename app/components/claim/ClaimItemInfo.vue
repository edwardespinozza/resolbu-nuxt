<template>
  <div class="flex flex-col gap-0">
    <span class="text-xs text-gray-500">{{ label }}</span>
    <p v-if="value" class="text-base">{{ value }}</p>
    <p v-else class="text-base">-</p>
  </div>
</template>

<script setup lang="ts">

const props = defineProps<{
  label: string
  value?: string | null | undefined
}>()
</script>