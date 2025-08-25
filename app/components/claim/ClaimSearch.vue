<template>
    <ClaimCard class="">
      <div class="flex flex-col gap-4">
        <div>
          <h2 class="text-lg font-bold mb-2">Consulta tu reclamo</h2>
          <p>Ingresa el código de seguimiento para ver el estado de tu reclamo.</p>
        </div>

        <form  @submit="onSubmit" class="flex flex-row gap-2">
          <BaseField type="text" name="claimCode" label="" />
          <Button type="submit" class="cursor-pointer">
            Buscar
          </Button>
        </form>
      </div>

    </ClaimCard>
</template>

<script setup lang="ts">

import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod';
import * as z from 'zod'
import { useRouter } from 'vue-router'

const router = useRouter()

const formSchema = toTypedSchema(z.object({
  claimCode: z.string().min(10, 'El codigo debe tener 10 caracteres').max(50),
})
)

const form = useForm({
  validationSchema: formSchema,
  initialValues: {
    claimCode: '',
  },
})

const onSubmit = form.handleSubmit((values) => {
  router.push({
    query: {
      codigo: values.claimCode
    }
  })
})
</script>