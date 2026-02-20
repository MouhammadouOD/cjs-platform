<template>
  <section class="relative py-20 bg-cjs-vert overflow-hidden">
    <!-- Decorative Shapes -->
    <div class="absolute -top-12 -left-12 w-64 h-64 bg-white/5 rounded-full blur-3xl opacity-50"></div>
    <div class="absolute -bottom-12 -right-12 w-64 h-64 bg-cjs-jaune/10 rounded-full blur-3xl opacity-50"></div>
    
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
      <h2 class="text-3xl font-extrabold text-white sm:text-4xl mb-6">
        Prêt à rejoindre le mouvement ?
      </h2>
      <p class="text-xl text-white/90 mb-10 leading-relaxed font-medium">
        Inscrivez-vous dès maintenant et commencez votre parcours avec le Consortium Jeunesse Sénégal pour transformer votre avenir.
      </p>
      
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <RouterLink 
          to="/register" 
          class="px-10 py-4 bg-white text-cjs-vert font-bold rounded-2xl shadow-xl hover:bg-gray-50 hover:shadow-2xl transition-all duration-300 w-full sm:w-auto flex items-center justify-center gap-2 group"
        >
          Créer un compte gratuitement
          <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </RouterLink>
        <RouterLink 
          to="/login" 
          class="px-10 py-4 border-2 border-white/40 text-white font-bold rounded-2xl hover:bg-white/10 transition-all duration-300 w-full sm:w-auto flex items-center justify-center"
        >
          Se connecter
        </RouterLink>
      </div>
      
      <div class="mt-12 flex items-center justify-center gap-6">
        <div class="flex -space-x-3">
          <div v-for="i in 4" :key="i" class="w-10 h-10 rounded-full border-2 border-cjs-vert bg-gray-200"></div>
        </div>
        <p class="text-white/80 text-sm font-medium">Rejoignez plus de 500 membres actifs au Sénégal</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
