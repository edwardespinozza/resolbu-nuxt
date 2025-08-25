<template>
  <client-only>
    <form  @submit="onSubmit" class="flex flex-col gap-8">

        <!-- Formulario bloque 1-->
        <div class="px-6 pt-4 pb-6 shadow-lg rounded-lg bg-white border border-gray-300">
            <h2 class="text-lg font-bold">Información del consumidor</h2>
            <p>Ingrese sus datos personales.</p>  

            <!-- Campos del formulario -->
            <div class="flex flex-col gap-4 mt-8">

                <div class="flex flex-col md:flex-row gap-4 w-full">
                    <BaseField type="text" name="name" label="Nombres" />
                    <BaseField type="text" name="lastname" label="Apellidos" />
                </div>
                <div class="flex flex-col md:flex-row gap-4 w-full">
                    <BaseField type="text" name="email" label="Correo Electrónico" />
                    <BaseField type="text" name="phoneNumber" label="Telefono (Opcional)" />
                </div>

                <!-- DNI -->
                <div class="flex flex-col md:flex-row gap-4 w-full">
                    <BaseField type="select" name="idType" label="Tipo de documento"
                        :options=" [
                            { value: 'dni', label: 'DNI' },
                            { value: 'ce', label: 'CE' },
                            { value: 'passport', label: 'Pasaporte' }
                        ] "
                    />
                    <BaseField type="text" name="idNumber" label="Número de documento" />
                </div>

                <!-- Eres menor de edad -->
                <div class="mt-2 mb-2">
                    <BaseField type="checkbox" name="isUnderage" label="Soy menor de edad."/>
                </div>

                <!-- Datos del apoderado -->
                <div v-if="form.values.isUnderage" class="flex flex-col gap-4 p-4 rounded-md border border-gray-300">
                    <p class="text-md font-semibold">Datos del padre, madre o apoderado:</p>
                    <div class="flex flex-col md:flex-row gap-4 w-full">
                        <BaseField type="text" name="parentName" label="Nombres"/>
                        <BaseField type="text" name="parentLastname" label="Apellidos"/>
                    </div>
                    <!-- DNI -->
                    <div class="flex flex-col md:flex-row gap-4 w-full">
                        <BaseField type="select" name="parentIdType" label="Tipo de documento"
                            :options=" [
                                { value: 'dni', label: 'DNI' },
                                { value: 'ce', label: 'CE' },
                                { value: 'passport', label: 'Pasaporte' }
                            ] "
                        />
                        <BaseField type="text" name="parentIdNumber" label="Número de documento" />
                    </div> 
                </div>
            </div>
        </div>


        <!-- Formulario bloque 2-->
        <div class="px-6 pt-4 pb-6 shadow-lg rounded-lg bg-white border border-gray-300">
            <h2 class="text-lg font-bold">Bien contratado</h2>
            <p>Ingrese los detalles del producto o servicio a reclamar.</p>
            <!-- Campos del formulario -->
            <div class="flex flex-col gap-4 mt-8">
                <BaseField type="select" name="itemType" label="Tipo de bien"
                    :options=" [
                        { value: 'producto', label: 'Producto' },
                        { value: 'servicio', label: 'Servicio' },
                    ] "
                />
                <BaseField 
                    type="textarea" 
                    name="itemDescription" 
                    :label="form.values.itemType === 'producto' 
                                ? 'Descripción del Producto' 
                                : 'Descripción del Servicio'"
                    :placeholder="form.values.itemType === 'producto' 
                                ? 'Describa detalladamente el producto adquirido' 
                                : 'Describa detalladamente el servicio adquirido'"
                />
            </div>
        </div>
        
        <!-- Formulario bloque 3-->
        <div class="px-6 pt-4 pb-6 shadow-lg rounded-lg bg-white border border-gray-300">
            <h2 class="text-lg font-bold">Reclamación y pedido</h2>
            <p>Cuéntenos sobre su reclamación y qué espera como solución.</p>
            <!-- Campos del formulario -->
            <div class="flex flex-col gap-4 mt-8">
                <div>
                    <BaseField type="select" name="claimType" label="Tipo de reclamo"
                        :options=" [
                            { value: 'reclamo', label: 'Reclamo' },
                            { value: 'queja', label: 'Queja' },
                        ] "
                    />
                    <div class="text-xs text-gray-500 mt-4 flex flex-col gap-2">
                        <p><span class="font-bold">Reclamo:</span>Si la disconformidad es con el producto o servicio.</p>
                        <p><span class="font-bold">Queja:</span>Si la disconformidad es con la atención, u otros aspectos no relacionados con el producto o servicio.</p>
                    </div>
                </div>
                <BaseField 
                    type="textarea" 
                    name="claimDescription" 
                    :label="form.values.claimType === 'reclamo' 
                        ? 'Descripción del Reclamo' 
                        : 'Descripción de la Queja'"
                    :placeholder="form.values.claimType === 'reclamo' 
                        ? 'Explique los motivos de su reclamo...' 
                        : 'Explique los motivos de su queja...'"
                />
                <BaseField 
                    type="textarea" 
                    name="claimRequest" 
                    label="Pedido"
                    placeholder="¿Qué solución espera recibir?"
                />
            </div>
        </div>
        
        <div class="flex flex-col gap-4">
            <p class="text-xs text-gray-500">Al enviar este formulario, acepta el uso de sus datos para gestionar su reclamo conforme a la Ley N° 29733. Serán tratados con confidencialidad y seguridad. Sus datos serán tratados con estricta seguridad y confidencialidad.</p>
            <BaseField type="checkbox" name="dataProcessingConsent" label="Acepto el tratamiento de mis datos personales."/>
        </div>

         <Button type="submit" class="w-full cursor-pointer" :disabled="isSubmitting">
            <div v-if="isSubmitting" class="flex items-center gap-2">
                <Icon icon="lucide:loader-2" class="w-4 h-4 animate-spin" />
                <span>Enviando...</span>
            </div>
            <span v-else>Enviar Reclamo</span>
        </Button>

        <!-- Mostrar error global -->
        <div v-if="errorMessage" class="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {{ errorMessage }}
        </div>
    </form>
</client-only>
</template>

<script setup lang="ts">

import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod';
import { Icon } from '@iconify/vue';
import * as z from 'zod'
import type { ComplaintCreateInput, ComplaintCreateOutput } from '~/types/dto';

const formSchema = toTypedSchema(z.object({
    name: z.string().nonempty('Este campo es obligatorio').min(2, 'Ingresa tu nombre completo').max(50),
    lastname: z.string().nonempty('Este campo es obligatorio').min(2, 'Ingresa tu apellido completo').max(50),
    email: z.email({ message: "Correo inválido" }),
    phoneNumber: z.string().optional().refine(
        (val) => !val || /^9\d{8}$/.test(val),
        { message: "El número de celular debe tener 9 dígitos y comenzar con 9" }
    ),
    idType: z.string().nonempty('Este campo es obligatorio'),
    idNumber: z.string().nonempty('Este campo es obligatorio').min(8, 'El número de documento debe tener al menos 8 caracteres').max(20, "El numero no puede tener mas de 20 caracteres"),
    
    isUnderage: z.boolean().default(false).optional(),
    parentName: z.string().max(50).optional(),
    parentLastname: z.string().max(50).optional(),
    parentIdType: z.string().optional(),
    parentIdNumber: z.string().optional(),

    itemType: z.string().nonempty('Este campo es obligatorio'),
    itemDescription: z.string().nonempty('Este campo es obligatorio').max(200, 'La descripción no puede exceder los 200 caracteres'),
    claimType: z.string().nonempty('Este campo es obligatorio'),
    claimDescription: z.string().nonempty('Este campo es obligatorio').max(200, 'La descripción no puede exceder los 200 caracteres'),
    claimRequest: z.string().nonempty('Este campo es obligatorio').max(200, 'El pedido no puede exceder los 200 caracteres'),
    dataProcessingConsent: z.boolean().refine(val => val, {
    message: "Debe aceptar el tratamiento de sus datos personales",
  }),

}).superRefine((data, ctx) => {
  if (data.isUnderage) {
    if (!data.parentName || data.parentName.length < 2) {
      ctx.addIssue({
        path: ["parentName"],
        code: z.ZodIssueCode.custom,
        message: "Ingresa el nombre del apoderado",
      });
    }
    if (!data.parentLastname || data.parentLastname.length < 2) {
      ctx.addIssue({
        path: ["parentLastname"],
        code: z.ZodIssueCode.custom,
        message: "Ingresa el apellido del apoderado",
      });
    }
    if (!data.parentIdType) {
        ctx.addIssue({
            path: ["parentIdType"],
            code: z.ZodIssueCode.custom,
            message: "Selecciona el tipo de documento del apoderado",
        })
    }
        if (!data.parentIdNumber || data.parentIdNumber.length < 8) {
        ctx.addIssue({
            path: ["parentIdNumber"],
            code: z.ZodIssueCode.custom,
            message: "Ingresa un número de documento válido para el apoderado",
        })
    }
  }
})

)

const form = useForm({
  validationSchema: formSchema,
  initialValues: {
    name: '',
    lastname: '',
    email: '',
    phoneNumber: '',
    idType: 'dni',
    idNumber: '',
    
    isUnderage: false,
    parentName: '',
    parentLastname: '',
    parentIdType: 'dni',
    parentIdNumber: '',

    itemType: 'producto',
    itemDescription: '',
    claimType: 'reclamo',
    claimDescription: '',
    claimRequest: '',
    dataProcessingConsent: false,
  },
})

// Estados para manejar la UI
const isSubmitting = ref(false)
const errorMessage = ref('')

const api = useApi()

import { useComplaintStore } from '~/stores/complaint';
const complaintStore = useComplaintStore()

function toComplaintCreateInput(values: any): ComplaintCreateInput {
    return {
        company: 1,
        first_name: values.name,
        last_name: values.lastname,
        email: values.email,
        phone: values.phoneNumber || null,
        document_type: values.idType,
        document_number: values.idNumber,

        is_minor: values.isUnderage,
        guardian_first_name: values.isUnderage ? values.parentName : null,
        guardian_last_name: values.isUnderage ? values.parentLastname : null,
        guardian_document_type: values.isUnderage ? values.parentIdType : null, // ⚠️ si el apoderado debería tener su propio documento, necesitas otro campo en el form
        guardian_document_number: values.isUnderage ? values.parentIdNumber : null, // idem arriba
        
        item_type: values.itemType,
        item_description: values.itemDescription,
        claim_type: values.claimType,
        claim_description: values.claimDescription,
        claim_request: values.claimRequest,
        data_processing_consent: values.dataProcessingConsent,
    }
}

const onSubmit = form.handleSubmit(
  async (values) => {
    isSubmitting.value = true
    errorMessage.value = ''
    try {
        const payload: ComplaintCreateInput = toComplaintCreateInput(values)

        const complaint = await api.post<ComplaintCreateOutput, ComplaintCreateInput>(`complaints/`, payload)

        if (complaint?.tracking_code) {           
            complaintStore.setComplaint(values.email, complaint.tracking_code)
            navigateTo('/reclamo/confirmacion')
        } else {
            errorMessage.value = 'Ocurrio un problema inesperado. Intente nuevamente.'
        }
    } catch (err: any) {
        if (!err?.status || err?.status === 0) {
            errorMessage.value = "No se pudo conectar con el servidor. Verifique su conexión o intente más tarde."
        } else {
            console.error("Error en el backend: ", err?.data || err)
            errorMessage.value = err?.data?.detail || 'No se pudo enviar el reclamo. Verifique sus datos.'
        }
    } finally {
        isSubmitting.value = false
    }
  },
  async ({ errors }) => {
    console.log(errors);
    await nextTick()
    const firstErrorField = Object.keys(errors)[0]
    const el = document.querySelector(`[name="${firstErrorField}"]`) as HTMLElement
    el?.focus()
  }
)

</script>