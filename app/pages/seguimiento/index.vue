<template>
  <div class="flex flex-col gap-6 md:gap-8">
    <ClaimCompanyInfo option="seguimiento"/>

    <ClaimSelector activeOption="seguimiento" />

    <ClaimSearch v-if="!route.query.codigo"/>

    <!-- Resultado de busqueda -->
    <div v-if="complaint" class="flex flex-col gap-8">
      
      <ClaimCard>
        <div class="flex flex-col gap-4">
          <h1 class="text-xl font-semibold">Reclamo: {{ complaint?.tracking_code }}</h1>
          <div class="grid md:grid-cols-2 gap-4">
            <!-- <ClaimItemInfo label="Codigo de reclamo" value="ABC123456"/> -->
            <ClaimItemInfo label="Fecha de ingreso" :value="formatDate(complaint.created_at)"/>
            <ClaimItemInfo label="Estado" value="Registrado" class="text-blue-500"/>
          </div>
        </div>
      </ClaimCard>
  
      <ClaimCard class="w-full" title="Datos del consumidor" icon="lucide:user">
        <div class="grid md:grid-cols-2 gap-4">
          <ClaimItemInfo label="Nombres" :value="complaint.first_name"/>
          <ClaimItemInfo label="Apellidos" :value="complaint?.last_name"/>
          <ClaimItemInfo label="Email" :value="complaint.email"/>
          <ClaimItemInfo label="Teléfono" :value="complaint.phone"/>
          <ClaimItemInfo label="DNI" :value="complaint.document_number"/>
        </div>
        <div v-if="complaint.is_minor" class="border rounded-xl p-4 flex flex-col gap-4 mt-6 mb-2">
          <h3 class="text-base font-semibold">Datos del apoderado:</h3>
          <div class="grid md:grid-cols-2 gap-4">
            <ClaimItemInfo label="Nombres" :value="complaint.guardian_first_name"/>
            <ClaimItemInfo label="Apellidos" :value="complaint.guardian_last_name"/>
            <ClaimItemInfo label="DNI" :value="complaint.guardian_document_number"/>
          </div>
        </div>
      </ClaimCard>
  
      <ClaimCard class="w-full" title="Datos del bien contratado" icon="lucide:box">
        <div class="flex flex-col gap-4">
          <ClaimItemInfo label="Producto" :value="complaint.item_type"/>
          <ClaimItemInfo label="Descripción" :value="complaint.item_description"/>
        </div>
      </ClaimCard>
  
      <ClaimCard class="w-full" title="Detalles de la reclamación" icon="lucide:info">
        <div class="flex flex-col gap-4">
          <ClaimItemInfo label="Tipo de reclamo" :value="complaint.claim_type"/>
          <ClaimItemInfo label="Descripción del reclamo" :value="complaint.claim_description"/>
          <ClaimItemInfo label="Pedido" :value="complaint.claim_request"/>
        </div>
      </ClaimCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import ClaimCard from '~/components/claim/ClaimCard.vue';
import ClaimItemInfo from '~/components/claim/ClaimItemInfo.vue';
import type { ComplaintDetail } from '~/types/dto';

definePageMeta({
  layout: 'claim',
})

useSeoMeta({
  title: 'Seguimiento de Reclamo',
  description: 'Consulta el estado de tu reclamo en el Libro de Reclamaciones digital de Arcux.',
  ogTitle: 'Seguimiento de Reclamo | Arcux',
  ogDescription: 'Revisa el estado de tu reclamo de manera sencilla en Resolbu.',
  ogType: 'website'
})


const route = useRoute()

const api = useApi()
const complaint = ref<ComplaintDetail | null >(null)

async function fetchComplaint(trackingCode: string) {
    try {
        complaint.value = await api.get<ComplaintDetail>(`complaints/${trackingCode}/`)
        console.log("Reclamo encontrado:", complaint.value)
    } catch (err) {
        console.log("No se encontro el reclamo: ", err);
    }
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleString('es-PE', {
    dateStyle: 'short',
    timeStyle: 'short'
  })
}

/* onMounted(() => {
  if (route.query.codigo) {
    fetchComplaint(route.query.codigo as string)
  }
}) */

watch(
  () => route.query.codigo,
  (newCode) => {
    if (newCode) {
      fetchComplaint(newCode as string)
    } else {
      complaint.value = null
    }
  },
  { immediate: true }
)

</script>