<template>
  <div class="flex flex-col gap-8 rounded-lg text-gray-500 bg-gray-100 p-6">    
    <div class="flex flex-col gap-4">
      <p class="font-semibold">¿Qué sucede después de enviar su reclamación?</p>

      <ul class="space-y-3 text-xs md:text-[14px]">
        <li class="flex items-center gap-4">
          <Icon icon="lucide:mail" class="w-4 h-4 shrink-0" />
          <span>Usted recibirá un correo de confirmación con un código de seguimiento.</span>
        </li>
        <li class="flex items-center gap-4">
          <Icon icon="lucide:clock" class="w-4 h-4 shrink-0" />
          <span>La empresa rrecibirá su reclamación y le responderá en un máximo de 15 días hábiles, conforme a la Ley N.° 29571.</span>
        </li>
        <li class="flex items-center gap-4">
          <Icon icon="lucide:folder" class="w-4 h-4 shrink-0" />
          <span>Sus datos se conservarán conforme a la normativa vigente.</span>
        </li>
        <li class="flex items-center gap-4">
          <Icon icon="lucide:eye" class="w-4 h-4 shrink-0" />
          <span>Presentar esta reclamación no limita otras vías de solución ni es requisito para acudir a INDECOPI.</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
</script>