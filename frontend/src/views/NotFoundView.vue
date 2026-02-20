<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col items-center justify-center gap-4 px-4">
    <div class="text-8xl font-bold text-cjs-vert">404</div>
    <h1 class="text-2xl font-semibold text-gray-800">Page introuvable</h1>
    <p class="text-gray-500 text-center max-w-sm">
      La page que vous recherchez n'existe pas ou a été déplacée.
    </p>
    <RouterLink
      to="/"
      class="btn btn-primary btn-md mt-2"
    >
      Retour à l'accueil
    </RouterLink>
  </div>
</template>
