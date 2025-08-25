  <template>
    <FormField v-slot="{ componentField, value, handleChange }" :name="props.name">

      <!-- Checkbox -->
      <FormItem
        v-if="props.type === 'checkbox'"
        class="flex flex-row items-start gap-x-3 space-y-0 w-full"
      >
        <FormControl>
          <Checkbox :model-value="value" @update:model-value="handleChange" />
        </FormControl>
        <div class="space-y-1 leading-none">
          <FormLabel>{{ props.label }}</FormLabel>
          <FormMessage class="min-h-[20px] text-xs" />
        </div>
      </FormItem>

      <FormItem
        v-else  
        class="flex flex-col justify-start w-full"
      >
        <FormLabel v-if="props.label" class="!text-gray-900">{{ props.label }}</FormLabel>
        <FormControl>
          <Input 
            v-if="props.type === 'text'"
            type="text"
            :placeholder="props.placeholder || ''"
            v-bind="componentField"
          />
          <Input 
            v-else-if="props.type === 'number'"
            type="number"
            :placeholder="props.placeholder || ''"
            v-bind="componentField"
          />

          <Textarea 
            v-else-if="props.type === 'textarea'"
            :placeholder="props.placeholder || ''"
            v-bind="componentField"
          />

          <!-- Select -->
          <Select v-else-if="props.type === 'select'" v-bind="componentField">
            <FormControl class="w-full">
              <SelectTrigger>
                <SelectValue :placeholder="props.placeholder || 'Selecciona una opción'" />
              </SelectTrigger>
            </FormControl>

            <SelectContent>
              <SelectGroup>
                <SelectItem
                  v-for="option in props.options || []"
                  :key="option.value"
                  :value="option.value"
                >
                  {{ option.label }}
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          

        </FormControl>
        <FormMessage class="text-xs"/>
      </FormItem>
    </FormField>
  </template>

  <script setup lang="ts">
  import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form'
  import Input from './ui/input/Input.vue'
  import Textarea from './ui/textarea/Textarea.vue'

  interface Props {
    name: string           // Nombre del campo en el formulario y en el esquema
    label: string          // Texto de la etiqueta
    placeholder?: string
    type?: 'text' | 'number' | 'textarea' | 'select' | "checkbox" // Tipo de campo (input)
    options?: Array<{ value: string; label: string }> // Opciones para select
    props?: Record<string, any> // Props adicionales para el componente
    /* tag?: string | object */  // El tipo de componente a renderizar (input, select, textarea, etc.)
  }

  /* const props = defineProps<Props>() */
  const props = withDefaults(defineProps<Props>(), {
    type: 'text'
  })

  </script>
