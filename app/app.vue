<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <!-- <NuxtWelcome /> -->
  </div>
</template>

<script setup lang="ts">

useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} | Arcux` : 'Libro de Reclamaciones | Arcux'
  },
  meta: [
    { name: 'description', content: 'Libro de Reclamaciones digital de Arcux.' },
    { property: 'og:site_name', content: 'Arcux' },
    { property: 'og:type', content: 'website' },
    { property: 'og:image', content: '/logo-arcux-black.png' }, // ponlo en /public
    { name: 'theme-color', content: '#1a73e8' } // color de la barra superior del navegador en mobile
  ],
  link: [
    { rel: 'icon', type: 'image/png', href: '/logo-arcux-black.png' }
  ]
})

</script>
