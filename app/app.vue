<script setup lang="ts">
// Import global CSS
import '~/assets/css/main.css'

// Head configuration for SEO
useHead({
  title: 'Galileo Health - Tecnologia Softgel Premium',
  meta: [
    { name: 'description', content: 'Tecnologia avançada de cápsulas softgel que revoluciona a suplementação alimentar para máxima absorção de nutrientes.' }
  ],
  link: [
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
  ]
})
</script>

<template>
  <div class="min-h-screen bg-white selection:bg-[#8a4baf] selection:text-white">
    <!-- Removido o noise-overlay estranho -->
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<style>
/* Reset básico para garantir que não haja margens sobrando */
html, body {
  margin: 0;
  padding: 0;
}
</style>
