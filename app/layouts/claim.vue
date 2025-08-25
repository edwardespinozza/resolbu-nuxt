<!-- <template>
  <div class="flex flex-col w-full">
    <div class="w-full md:max-w-[700px] mx-auto mt-4 md:mt-16 mb-32 p-4 text-sm">
      <slot/>
    </div>
  </div>
</template> -->


<template>
  <div class="flex flex-col w-full">
    <div class="w-full md:max-w-[700px] mx-auto mt-4 md:mt-16 mb-32 p-4 text-sm">

      <NuxtErrorBoundary>
        <!-- Contenido normal -->
        <template #default>
          <slot/>
        </template>

        <!-- Fallback en caso de error -->
        <template #error="{ error }">
          <div class="p-6 text-center bg-red-100 border border-red-400 rounded-lg">
            <h2 class="text-lg font-bold text-red-700">Ocurrió un error inesperado</h2>
            <p class="text-sm text-gray-700 mt-2">
              Por favor recarga la página o intenta más tarde.
            </p>

            <!-- 👇 Esto solo durante desarrollo (puedes quitar en prod) -->
            <!-- <p class="text-xs text-gray-500 mt-4">Detalles: {{ error.message }}</p> -->
          </div>
        </template>
      </NuxtErrorBoundary>

    </div>
  </div>
</template>
